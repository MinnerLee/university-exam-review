"""Crop BUMP 1.5.0 linear algebra questions and reference answers for offline use."""

import argparse
import hashlib
import importlib
import json
from pathlib import Path
import re
import unicodedata

from pypdf import PdfReader

source = importlib.import_module("render-paper-questions")
render_parts = importlib.import_module("build-exam-archive").render_parts
ROOT = Path(__file__).resolve().parent
TOPICS = ROOT.parent / "exams/linalg/topics.json"
DIST = ROOT / "dist"
EXAMS = TOPICS.parent

MARKER = re.compile(
    rf"^[ \t]*(?:(?P<group>(?:附加[ \t]*)?[{source.SECTIONS}]+)、|"
    r"(?P<number>\d{1,2})[.．、](?!\d)|(?P<answer>答案[ \t\r]*$)|"
    r"(?P<end>©|[ivx]+\)|以下的附加题))",
    re.M,
)
POINTS = re.compile(r"[（(](\d+)\s*分[）)]")
OBJECTIVE_POINTS = re.compile(r"每(?:空|小题|题)\s*(\d+)\s*分")


def locate(document, first, next_page):
    pages = {}
    sections = []
    key = section = kind = None
    answers = False
    spans = [{}, {}]
    for page in range(first, next_page):
        page_text = document[page - 1].get_textpage()
        text = "".join(
            chr(source.raw.FPDFText_GetUnicode(page_text, index) or 0xFFFD)
            for index in range(page_text.count_chars())
        )
        pages[page] = page_text, text
        start = text.find("\n") + 1

        def save(stop):
            if key and text[start:stop].strip():
                spans[answers].setdefault(key, []).append(source.Bounds(page, start, stop))

        for mark in MARKER.finditer(text, start):
            x, *_ = page_text.get_charbox(mark.start(mark.lastgroup))
            if x >= 105:
                continue
            at = mark.start(mark.lastgroup)
            if mark["end"]:
                save(at)
                if mark["end"] == "以下的附加题":
                    key = None
                    start = mark.end()
                    continue
                break
            if mark["answer"]:
                save(at)
                key = section = kind = None
                answers = True
                start = mark.end()
                continue
            if mark["group"]:
                save(at)
                section = mark["group"].replace(" ", "").replace("\t", "")
                line = text[at:text.find("\n", at)]
                if answers:
                    kind = next(entry["kind"] for entry in sections if entry["id"] == section)
                else:
                    kind = "choice" if "选择" in line or "单选" in line else "fill" if "填空" in line else "written"
                    value = (POINTS if kind == "written" else OBJECTIVE_POINTS).search(line)
                    if section == "三" and first == 322:
                        points = 14
                    elif value:
                        points = int(value[1])
                    else:
                        raise ValueError(f"Missing points for PDF {page}, {line}")
                    sections.append({"id": section, "kind": kind, "points": points})
                if kind == "written":
                    key, start = section, at
                elif (inline := re.match(r"[ \t]*1[.．、]", text[mark.end():])):
                    key, start = f"{section}-1", at
                else:
                    key, start = None, mark.end()
            elif mark["number"] and kind in ("choice", "fill"):
                save(at)
                key, start = f'{section}-{mark["number"]}', at
        else:
            save(len(text))
    return pages, sections, spans


def combine_text(pages, bounds):
    return " ".join(pages[item.page][1][item.start:item.end] for item in bounds)


def compact(text):
    text = text.encode("utf-16", "surrogatepass").decode("utf-16", "replace")
    return " ".join(unicodedata.normalize("NFKC", text).split())


def write_markdown(papers, methods):
    solutions_text = (EXAMS / "solutions.md").read_text(encoding="utf8")
    pieces = re.split(r"^## (\d+/[^\n]+)\s*$", solutions_text, flags=re.M)
    solutions = dict(zip(pieces[1::2], pieces[2::2]))
    contents = [
        "# 线性代数历年真题",
        "题源为 fa_555 等编《大邮数学集》v1.5.0。页码使用 PDF 阅读器显示的页码。"
        "保留原题题号，含小问的解答题合在同一条。参考答案为原集内容，部分题另有本站补写的详细推导。",
        "原集的 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 仅涵盖编者在排版设计、勘误、答案和汇编工作中的独创性内容。原始试题（包括截图中的题面）不在许可范围内。[查看授权说明](../../README.md#数学真题来源与授权范围)",
        "[返回线性代数考点笔记](../../notes/linear-algebra-review.md) · "
        "[单独查看补写解析](solutions.md) · "
        "[原集发布页](https://github.com/ArtveFlinaInBupt/bump-archive/releases/tag/v1.5.0)",
        "| 卷号 | 试卷 | PDF 页码 | 题目条目 |",
        "| --- | --- | --- | ---: |",
    ]
    for paper in papers:
        volume = paper["volume"]
        filename = paper["id"] + ".md"
        contents.append(f'| {volume} | [{paper["title"]}]({filename}) | {paper["first"]}–{paper["last"]} | {len(paper["questions"])} |')
        parts = [
            f'# 卷 {volume} {paper["title"]}',
            "[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/" + paper["id"] + ")",
            f'《大邮数学集》v1.5.0 · PDF 第 {paper["first"]}–{paper["last"]} 页',
            "[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。",
        ]
        if volume == "112":
            parts.append("原集将两份不完整试卷合编。附加四至六题是另一份试卷的重叠题号，单列保留。")
        group = None
        for question in paper["questions"]:
            if question["group"] != group:
                group = question["group"]
                parts.append(f"## {group}")
            method = methods[question["method"]]
            key = f'{volume}/{question["key"]}'
            answer = solutions.pop(key, "").strip()
            parts += [
                f'### {question["label"]} · {method["title"]}',
                f'<a id="q-{question["id"]}"></a>',
                f'{question["points"]} 分 · PDF 题面第 {question["page"]} 页 / 参考答案第 {question["answerPage"]} 页 · '
                f'[回看对应考点](../../notes/linear-algebra-review.md#{method["topic"]})',
                f'![{question["label"]}原题](../../web/dist/{question["promptImage"][0]})',
                '<details>\n<summary>查看破题提示</summary>\n\n' + method["steps"] +
                '\n\n> ⚠️ 易错点\n>\n> ' + method["pitfall"] + '\n\n</details>',
            ]
            details = '<details>\n<summary>查看参考答案' + ('与分步解析' if answer else '') + '</summary>\n\n'
            if answer:
                details += answer + "\n\n"
            details += f'![{question["label"]}原参考答案](../../web/dist/{question["answerImage"][0]})\n\n</details>'
            parts.append(details)
        (EXAMS / filename).write_text("\n\n".join(parts) + "\n", encoding="utf8")
    if solutions:
        raise ValueError("Unmatched solution references: " + ", ".join(solutions))
    (EXAMS / "README.md").write_text("\n\n".join(contents[:4]) + "\n\n" + "\n".join(contents[4:]) + "\n", encoding="utf8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--inspect", action="store_true", help="List question boundaries without writing assets")
    args = parser.parse_args()
    if hashlib.sha256(args.pdf.read_bytes()).hexdigest() != source.SHA256:
        parser.error("Expected the official BUMP 1.5.0 PDF.")
    reader = PdfReader(args.pdf)
    document = source.PdfDocument(args.pdf)
    outline = [(reader.get_destination_page_number(entry) + 1, entry.title)
               for entry in reader.outline if not isinstance(entry, list)]
    metadata = json.loads(TOPICS.read_text(encoding="utf8")) if not args.inspect else None
    papers = []
    for (first, title), (following, _) in zip(outline, outline[1:]):
        if "[线代期末]" not in title:
            continue
        volume, title = title.split(" [线代期末] ", 1)
        year = int(title[:4] if title[0].isdigit() else re.search(r"\b20\d{2}", title)[0])
        pages, sections, (prompts, answers) = locate(document, first, following)
        if set(prompts) != set(answers):
            raise ValueError(f"Volume {volume}: mismatched keys, {set(prompts) ^ set(answers)}")
        if args.inspect:
            for key, bounds in prompts.items():
                print(volume, key, compact(combine_text(pages, bounds))[:155])
            continue
        topics = metadata["volumes"][volume]
        if len(topics) != len(prompts):
            raise ValueError(f"Volume {volume}: expected {len(prompts)} topic entries, got {len(topics)}")
        folder = Path("linalg-archive") / volume
        (DIST / folder).mkdir(parents=True, exist_ok=True)
        by_section = {entry["id"]: entry for entry in sections}
        groups = {}
        questions = []
        for number, ((key, bounds), topic_code) in enumerate(zip(prompts.items(), topics), 1):
            section, _, sub = key.partition("-")
            kind = by_section[section]["kind"]
            if volume == "115" and key in ("一-9", "一-10"):
                kind = "choice"
            title_prefix = f"第{section}大题" if not section.startswith("附加") else f"附加{section[2:]}题"
            label = f"{section}、第 {sub} 小题" if sub else title_prefix
            group_name = f'{title_prefix} · {"选择题" if kind == "choice" else "填空题"}' if sub else "解答题"
            if volume == "115" and key in ("一-9", "一-10"):
                group_name = f"{title_prefix} · 填空题"
            if section.startswith("附加"):
                group_name = "附加题"
            points = by_section[section]["points"]
            group = groups.setdefault(group_name, [group_name, 0, 0])
            group[1] += 1
            group[2] += points
            topic = metadata["methods"][topic_code]
            answer_text = combine_text(pages, answers[key]).strip()
            correct = re.match(r"^(?:[一二三四五六七八九十]+、\s*)?\d+[.．、]\s*([A-E])\b", answer_text) if kind == "choice" else None
            if kind == "choice" and not correct:
                raise ValueError(f"Volume {volume}, {key}: missing choice key")
            question = {
                "id": str(number), "key": key, "label": label, "kind": kind, "points": points,
                "group": group_name, "topic": topic["topic"], "method": topic_code,
                "page": bounds[0].page, "answerPage": answers[key][0].page,
                "source": f"《大邮数学集》卷 {volume} · PDF 第 {bounds[0].page} 页",
                "promptImage": render_parts(document, pages, bounds, DIST, folder / f"{number}-q.webp"),
                "answerImage": render_parts(document, pages, answers[key], DIST, folder / f"{number}-a.webp"),
            }
            if re.match(r"^(?:附加\s*)?[一二三四五六七八九十]+、\s*(?:\(1\)\s*)?(?:证明)?略", compact(answer_text)):
                question["partialAnswer"] = True
            if correct:
                question.update(accepted=correct[1], options=list("ABCD"))
            questions.append(question)
        if sum(group[2] for name, group in groups.items() if name != "附加题") != 100:
            raise ValueError(f"Volume {volume}: unexpected main paper total {groups}")
        papers.append({
            "id": f"linalg-{volume}", "volume": volume, "title": title, "year": year, "term": "上",
            "exam": "期末", "course": "线性代数", "archive": True, "first": first, "last": following - 1,
            "answer": next(iter(answers.values()))[0].page, "groups": list(groups.values()), "questions": questions,
        })
    if args.inspect:
        return
    if [paper["volume"] for paper in papers] != [str(i) for i in range(98, 119)]:
        raise ValueError("Unexpected volumes in the linear algebra section")
    write_markdown(papers, metadata["methods"])
    payload = json.dumps(papers, ensure_ascii=False, separators=(",", ":"))
    (DIST / "exam-archive-linalg.js").write_text(f"globalThis.archiveExamPapers_linalg = {payload};\n", encoding="utf8")
    print(f'Rendered {len(papers)} papers, {sum(len(p["questions"]) for p in papers)} question entries.')


if __name__ == "__main__":
    main()
