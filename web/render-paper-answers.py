"""Bundle readable answer pages from the indexed edition of the exam archive."""

import argparse
from contextlib import closing
import hashlib
import importlib
import json
from pathlib import Path
import re


source = importlib.import_module("render-paper-questions")
HEADING = re.compile(r"^\s*(?:参考)?(?:答案|解答)[：:]?[ \t\r]*$", re.M)


def read_index(path, name):
    contents = path.read_text(encoding="utf-8").strip()
    return json.loads(contents.removeprefix(f"globalThis.{name} = ").removesuffix(";"))


def answer_top(page, number):
    with closing(page.get_textpage()) as text_page:
        text = "".join(
            chr(source.raw.FPDFText_GetUnicode(text_page, index) or 0xFFFD)
            for index in range(text_page.count_chars())
        )
        # Volume 20 starts with the first blank's answer on the same page as the questions.
        pattern = re.compile(r"^一、[ \t]*1\.[ \t]*−", re.M) if number == 64 else HEADING
        matches = list(pattern.finditer(text))
        if len(matches) != 1:
            raise ValueError(f"Expected one answer heading on PDF page {number}")
        start = matches[0].start() + len(matches[0][0]) - len(matches[0][0].lstrip())
        return text_page.get_charbox(start)[3] + 12


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--dist", type=Path, default=Path(__file__).resolve().parent / "dist")
    args = parser.parse_args()
    with args.pdf.open("rb") as file:
        if hashlib.file_digest(file, "sha256").hexdigest() != source.SHA256:
            parser.error("Expected the official BUMP 1.5.0 PDF.")

    papers = read_index(args.dist / "papers-index.js", "papersIndex")
    papers += read_index(args.dist / "exam-archive-linalg.js", "archiveExamPapers_linalg")
    folder = args.dist / "paper-answers"
    folder.mkdir(parents=True, exist_ok=True)
    assets = {}
    with source.PdfDocument(args.pdf) as document:
        for paper in papers:
            for number in range(paper["answer"], paper["last"] + 1):
                if number in assets:
                    raise ValueError(f"Overlapping answer pages at PDF page {number}")
                with closing(document[number - 1]) as page:
                    height = page.get_height()
                    top = answer_top(page, number) if number == paper["answer"] else height - 47
                    with closing(page.render(scale=2.6, crop=(48, 43, 48, height - top))) as bitmap:
                        image = bitmap.to_pil().convert("RGB")
                        image.save(folder / f"{number}.webp", "WEBP", quality=88)
                        assets[number] = [f"paper-answers/{number}.webp", image.width, image.height]

    (args.dist / "paper-answer-pages.js").write_text(
        "globalThis.paperAnswerPages = " + json.dumps(assets, separators=(",", ":")) + ";\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"Bundled {len(assets)} answer pages for {len(papers)} archive papers.")


if __name__ == "__main__":
    main()
