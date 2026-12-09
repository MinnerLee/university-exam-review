"""Build standalone exam cards from the 2025–2026 sheets in BUMP 1.5.0."""

import argparse
import hashlib
import json
from pathlib import Path
import re

from PIL import Image

# Reuse the archive hash, PDF coordinate handling, and image cropper.
import importlib

source = importlib.import_module("render-paper-questions")

PAPERS = {
    # Volume: points per numbered card in each original section.
    "1": [5, 5, 14, 12, 8, 6],
    "2": [5, 5, 14, 14, 12, 6],
    "5": [5, 5, 15, 15, 10],
    "6": [5, 5, (12, 12, 10, 6)],
    "41": [5],
    "42": [5],
    "43": [1],  # The source explicitly marks the original scoring unknown.
    "61": [3, 5, 7, 10, 10, 10, 10, 6],
    "62": [3, 8, 10, 10, 10, 12, 12, 8, 10],
    "63": [3, 10, 7, 10, 10, (7, 3), 6],
}

TOKEN = re.compile(
    rf"^[ \t]*(?:(?P<section>[{source.SECTIONS}]+)、[ \t]*"
    r"(?:(?P<leading>\d{1,2})[.．、](?!\d))?|"
    r"(?P<number>\d{1,2})[.．、](?!\d)|"
    r"(?P<answer>(?:参考)?答案[ \t\r]*$)|(?P<footer>©|[ivx]+\)))",
    re.M,
)
CHOICE_OVERRIDES = {"41": {"一-2", "一-8"}, "42": {"一-4"}}


def markers(text_page, text):
    for match in TOKEN.finditer(text, text.find("\n") + 1):
        position = match.start(next(name for name in ("section", "number", "answer", "footer") if match[name]))
        x, *_ = text_page.get_charbox(position)
        if 52 < x < 104:
            yield match


def locate(paper, pages, *, require_answers=True):
    """Walk each question and answer in source order, including continuations."""
    expected = [item["id"] for item in paper["questions"]]
    numbered = {key.split("-")[0] for key in expected if "-" in key}
    found = {key: {"prompt": [], "answer": []} for key in expected}
    side = "prompt"
    section = ""
    active = None
    next_index = 0

    for page_number, (text_page, text) in pages.items():
        start = text.find("\n") + 1
        stop = len(text)
        for mark in markers(text_page, text):
            if mark["footer"]:
                stop = mark.start()
                break
            unlabelled = (side == "prompt" and paper["id"] == "20" and page_number == 64
                          and mark["section"] == "一" and mark["leading"] == "1")
            if mark["answer"] or unlabelled:
                if active:
                    found[active][side].append(source.Bounds(page_number, start, mark.start()))
                if next_index != len(expected):
                    raise ValueError(f'Volume {paper["id"]}: missing prompts {expected[next_index:]}')
                side, section, active, next_index = "answer", "", None, 0
                if not unlabelled:
                    continue
            if mark["section"]:
                section = mark["section"]
            number = mark["leading"] or mark["number"]
            key = section if mark["section"] and section not in numbered else f"{section}-{number}" if number else None
            if key and next_index < len(expected) and key == expected[next_index]:
                if active:
                    found[active][side].append(source.Bounds(page_number, start, mark.start()))
                active, start = key, mark.start()
                next_index += 1
            elif mark["section"] and section in numbered and number is None and active:
                found[active][side].append(source.Bounds(page_number, start, mark.start()))
                active = None
        if active and start < stop:
            found[active][side].append(source.Bounds(page_number, start, stop))
    if side != "answer" or (require_answers and next_index != len(expected)):
        raise ValueError(f'Volume {paper["id"]}: missing answers {expected[next_index:]}')
    return found


def render_parts(document, pages, bounds, target, relative):
    images = [source.crop(document, pages, part) for part in bounds]
    images = [image for image in images if image is not None]
    if not images:
        raise ValueError(f"Missing crop for {relative}")
    width, height = max(image.width for image in images), sum(image.height for image in images)
    combined = Image.new("RGB", (width, height), "white")
    top = 0
    for image in images:
        combined.paste(image, (0, top))
        top += image.height
    combined.save(target / relative, "WEBP", quality=88)
    return [relative.as_posix(), width, height]


def build(document, paper, dist):
    page_map = {}
    for number in range(paper["first"], paper["last"] + 1):
        page = document[number - 1]
        text_page = page.get_textpage()
        text = "".join(
            chr(source.raw.FPDFText_GetUnicode(text_page, index) or 0xFFFD)
            for index in range(text_page.count_chars())
        )
        page_map[number] = text_page, text
    found = locate(paper, page_map)
    folder = Path("exam-archive") / paper["id"]
    (dist / folder).mkdir(parents=True, exist_ok=True)

    groups = {}
    questions = []
    for index, item in enumerate(paper["questions"], 1):
        key = item["id"]
        section = key.split("-")[0]
        part = source.SECTIONS.index(section)
        value = PAPERS[paper["id"]][part]
        points = value[item["number"] - 1] if isinstance(value, tuple) else value
        kind = item.get("kind") or "written"
        if key in CHOICE_OVERRIDES.get(paper["id"], ()):
            kind = "choice"
        if paper["id"] == "43" and key == "一-17":
            kind = "written"
        group = groups.setdefault(section, [f"第{section}大题", 0, 0])
        group[1] += 1
        group[2] += points
        bounds = found[key]
        question = {
            "id": str(index),
            "label": item["label"],
            "group": group[0],
            "source": f'《大邮数学集》卷 {paper["id"]} · PDF 第 {item["page"]} 页',
            "points": points,
            "kind": kind,
            "topic": item.get("topic", "other"),
            "promptImage": render_parts(document, page_map, bounds["prompt"], dist, folder / f"{index}-q.webp"),
            "answerImage": render_parts(document, page_map, bounds["answer"], dist, folder / f"{index}-a.webp"),
        }
        if kind == "choice":
            part = bounds["answer"][0]
            answer_line = page_map[part.page][1][part.start:part.end]
            correct = re.match(r"^[^\r\n]*?\d{1,2}[.．、]\s*([A-E])\b", answer_line)
            if not correct:
                raise ValueError(f'Volume {paper["id"]} {key}: missing choice key')
            question["accepted"] = correct[1]
            question["options"] = item.get("options", list("ABCD"))
        questions.append(question)

    return {
        "id": "archive-" + paper["id"],
        "title": paper["title"],
        "archive": True,
        "term": paper["term"],
        "unofficialScoring": paper["id"] == "43",
        "groups": list(groups.values()),
        "questions": questions,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--dist", type=Path, default=Path(__file__).parent / "dist")
    args = parser.parse_args()
    if hashlib.sha256(args.pdf.read_bytes()).hexdigest() != source.SHA256:
        parser.error("Expected the official BUMP 1.5.0 PDF.")
    payload = (args.dist / "papers-index.js").read_text(encoding="utf-8").strip()
    index = json.loads(payload.removeprefix("globalThis.papersIndex = ").removesuffix(";"))
    selected = [paper for paper in index if paper["id"] in PAPERS]
    if {paper["id"] for paper in selected} != PAPERS.keys():
        parser.error("The archive index is missing a configured volume.")
    document = source.PdfDocument(args.pdf)
    result = []
    for paper in selected:
        print(f'Building volume {paper["id"]}', flush=True)
        result.append(build(document, paper, args.dist))
    output = "globalThis.archiveExamPapers = " + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (args.dist / "exam-archive.js").write_text(output, encoding="utf-8")
    print(f'Built {len(result)} papers, {sum(len(paper["questions"]) for paper in result)} questions.')


if __name__ == "__main__":
    main()
