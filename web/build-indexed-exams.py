"""Add full practice sheets for mathematical analysis papers in the archive index."""

import argparse
import hashlib
import importlib
import json
from pathlib import Path
import re


archive = importlib.import_module("build-exam-archive")
answers = importlib.import_module("render-paper-answers")
source = archive.source
ITEM_POINTS = re.compile(r"[（(][ \t]*(\d+(?:\.\d+)?)\s*分[ \t]*[）)]")
EACH_POINTS = re.compile(r"每(?:小)?题\s*(\d+(?:\.\d+)?)\s*分")
CHOICE = re.compile(
    r"^(?:[一二三四五六七八九十]+、\s*)?(\d{1,2})[.．、]\s*"
    r"([A-E]{1,5}|(?:[（(][A-E][）)]){1,5})(?=\s|$)"
)


def text_for(pages, bounds):
    return "\n".join(pages[span.page][1][span.start:span.end] for span in bounds)


def section_headers(paper, pages):
    for number, (text_page, text) in pages.items():
        for mark in archive.markers(text_page, text):
            if mark["answer"] or (paper["id"] == "20" and number == 64
                                 and mark["section"] == "一" and mark["leading"] == "1"):
                return
            if mark["section"]:
                yield mark["section"], text[mark.start():].splitlines()[0]


def points_for(key, prompt, header):
    if "-" not in key:
        value = ITEM_POINTS.search(header)
    else:
        first_line = prompt.splitlines()[0]
        value = EACH_POINTS.search(header) or ITEM_POINTS.match(
            re.sub(r"^(?:[一二三四五六七八九十]+、\s*)?\d+[.．、]\s*", "", first_line)
        )
    return float(value[1]) if value else None


def make_paper(document, dist, paper):
    pages = {n: (tp, text) for n, tp, text in source.source_pages(document, {**paper, "answer": paper["last"]})}
    bounds = archive.locate(paper, pages, require_answers=False)
    headers = dict(section_headers(paper, pages))
    groups = {}
    questions = []
    unofficial = False
    volume = paper["id"]
    table_keys = []
    if volume == "75":
        answer_text = pages[paper["answer"]][1]
        table = re.search(r"^答案[ \t]+((?:[A-E][ \t]+){29}[A-E])\s*$", answer_text, re.M)
        if not table:
            raise ValueError("Expected 30 choice answers in volume 75")
        table_keys = table[1].split()
    folder = Path("paper-written") / volume
    for index, entry in enumerate(paper["questions"], 1):
        key = entry["id"]
        section = key.split("-")[0]
        prompt_bounds = bounds[key]["prompt"]
        prompt = text_for(pages, prompt_bounds)
        if not prompt:
            raise ValueError(f"Missing prompt for volume {volume}, {key}")
        header = headers[section]
        points = points_for(key, prompt, header)
        if points is None:
            unofficial = True
            points = 1
        group = groups.setdefault(section, [f"第{section}大题", 0, 0])
        group[1] += 1
        group[2] += points

        options = entry.get("options") or list(dict.fromkeys(
            re.findall(r"(?<![A-Za-z])([A-E])[.．、](?![A-Za-z])", prompt)
        ))
        is_choice = entry.get("kind") == "choice" or options in (list("ABCD"), list("ABCDE"))
        kind = "choice" if is_choice else entry.get("kind", "written")
        preview = entry.get("preview")
        if not preview:
            (dist / folder).mkdir(parents=True, exist_ok=True)
            preview = archive.render_parts(document, pages, prompt_bounds, dist, folder / f"{index}.webp")
        question = {
            "id": str(index), "key": key, "label": entry["label"], "group": group[0],
            "source": f"《大邮数学集》卷 {volume} · PDF 第 {entry['page']} 页",
            "points": points, "kind": kind, "promptImage": preview,
            "originalRoute": f"paper/{volume}/{key}",
        }
        if is_choice:
            options = options if options in (list("ABCD"), list("ABCDE")) else list("ABCD")
            question["options"] = options
            raw_answer = text_for(pages, bounds[key]["answer"])
            match = CHOICE.match(raw_answer)
            correct = ""
            if table_keys and section == "一":
                correct = table_keys[entry["number"] - 1]
            elif match and int(match[1]) == entry.get("number"):
                correct = "".join(sorted(set(re.findall(r"[A-E]", match[2]))))
            if correct and set(correct) <= set(options):
                question["accepted"] = correct
                if len(correct) > 1:
                    question["multiple"] = True
        questions.append(question)
    return {**{key: paper[key] for key in ("title", "year", "term", "first", "last", "answer")},
            "id": "archive-" + volume, "archive": True, "indexedVolume": volume,
            "unofficialScoring": unofficial, "groups": list(groups.values()), "questions": questions}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--dist", type=Path, default=Path(__file__).resolve().parent / "dist")
    args = parser.parse_args()
    with args.pdf.open("rb") as file:
        if hashlib.file_digest(file, "sha256").hexdigest() != source.SHA256:
            parser.error("Expected the official BUMP 1.5.0 PDF.")

    papers = answers.read_index(args.dist / "papers-index.js", "papersIndex")
    existing = answers.read_index(args.dist / "exam-archive.js", "archiveExamPapers")
    existing_ids = {paper["id"] for paper in existing}
    with source.PdfDocument(args.pdf) as document:
        output = [make_paper(document, args.dist, paper) for paper in papers
                  if "archive-" + paper["id"] not in existing_ids]
    (args.dist / "indexed-exam-papers.js").write_text(
        "globalThis.indexedExamPapers = " + json.dumps(output, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8", newline="\n",
    )
    print(f"Built {len(output)} additional papers with {sum(len(paper['questions']) for paper in output)} answer fields.")


if __name__ == "__main__":
    main()
