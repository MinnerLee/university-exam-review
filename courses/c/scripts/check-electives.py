"""Build and exercise the C course's elective examples directly from the notes."""
import argparse
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import zipfile

SOURCE = Path(__file__).resolve().parents[1] / "notes/c-study-notes.md"
CC = os.environ.get("CC", "gcc")
SUFFIX = ".exe" if os.name == "nt" else ""
FLAGS = ["-Wall", "-Wextra", "-pedantic", "-Werror"]


def extract(root, text):
    projects = {}
    for name, code in re.findall(
        r"^\*\*[^*\n]+\*\* `(\d\d_\w+/(?:\w+\.[ch]|Makefile))`\n\n```(?:c|makefile)\n(.*?)^```$", text, re.M | re.S
    ):
        path = root / name
        path.parent.mkdir(exist_ok=True)
        if path.exists():
            raise ValueError(f"Duplicate file {name}")
        path.write_text(code, encoding="utf8", newline="\n")
        projects[path.parent.name] = path.parent
    return projects


def build(folder, standard="c11"):
    exe = folder / ("demo" + SUFFIX)
    subprocess.run([CC, "-std=" + standard, *FLAGS, *sorted(folder.glob("*.c")), "-o", exe],
                   cwd=folder, check=True, timeout=30)
    return exe


def check(exe, data="", expected="", success=True, args=()):
    result = subprocess.run([exe, *args], cwd=exe.parent, input=data, text=True,
                            capture_output=True, timeout=6)
    if (result.returncode == 0) != success or result.stdout != expected:
        raise AssertionError((exe, data, result.returncode, result.stdout, result.stderr, expected))


def validate_modules(proj, programs):
    check(programs["01_state"], expected="1 1\n1 2\n1 3\n3 6\n9 6\n18 2\n")
    check(programs["02_box"], expected="60 94\n1 6\n")
    check(programs["03_grade"], expected="1\n0\n")
    pairs = "10 = 3 + 7\n10 = 5 + 5\n3 1 0 3\n"
    check(programs["04_prime"], expected=pairs)
    make = shutil.which("mingw32-make") or shutil.which("make")
    if make:
        folder = proj["04_prime"]
        subprocess.run([make, "CC=" + CC], check=True, cwd=folder, timeout=30)
        check(folder / ("pairs" + SUFFIX), expected=pairs)
        for changes, expected in [([], 0), (["-W", "mylib.h"], 3), (["-W", "mylib.c"], 2)]:
            run = subprocess.run([make, "-n", "CC=" + CC, *changes], cwd=folder,
                                 capture_output=True, text=True, check=True, timeout=30)
            if sum(line.startswith(CC + " ") for line in run.stdout.splitlines()) != expected:
                raise AssertionError(f"Unexpected incremental build: {run.stdout}")
    car = programs["05_traffic"]
    check(car, "G R G", "MOVE 1 0\nSTOP 1 0\nMOVE 2 0\n")
    check(car, "GG", "MOVE 1 0\nMOVE 2 0\n")
    check(car, "R\nR\n", "STOP 0 0\nSTOP 0 0\n")
    check(car, "G X", "MOVE 1 0\n", False)
    check(programs["06_comment"], expected="1\n0\n1\n0\n")
    ring = programs["07_ring"]
    check(ring, "0", success=False)
    for n in [1, 2, 6, 9, 31, 100]:
        live, pos, order = list(range(1, n + 1)), 0, []
        while len(live) > 1:
            pos = (pos + 3) % len(live)
            order.append(live.pop(pos))
        check(ring, str(n), "".join(f"{i}\n" for i in order) + f"winner {live[0]}\n")


SPLIT_CASES = [
    ("a c 3 b a d 6 , & j m 8 7 2 V -1\n",
     "The list A is: V a a b c d j m\nThe list B is: 2 3 6 7 8\nThe list C is: & ,\n"),
    ("z m v 1 a K 2 m p 9 a 0 a d -1\n",
     "The list A is: K a a a d m m p v z\nThe list B is: 0 1 2 9\nThere is no item in C list.\n"),
    ("-1\n", "".join(f"There is no item in {name} list.\n" for name in "ABC")),
]


def validate_files(proj, programs):
    check(programs["08_five"], "10 20 30 40 50\n", "10 20 30 40 50\n")
    check(programs["08_five"], "1 2 3 4", success=False)
    check(programs["09_sample"], "ABCDEFGHI", "ADG")
    check(programs["09_sample"], "AB\nCDE", "AC")
    check(programs["09_sample"])
    rows = programs["10_rows"]
    check(rows, "1001 zhou 102\n1002 yang 103.5", "1001 zhou 102.00\n1002 yang 103.50\n")
    for bad in ["1001 zhou\n1002 yang 103.00", "1001 zhou 102 extra", "oops a 12", "1x 1",
                "1001 " + "a" * 29 + "3", "1 a 12" + " " * 249 + "\n"]:
        check(rows, bad, success=False)
    check(rows, "1 " + "a" * 29 + " 3", "1 " + "a" * 29 + " 3.00\n")
    folder = proj["11_copy"]
    check(programs["11_copy"], success=False)
    for size in [0, 10, 4096, 4097, 9000]:
        data = (bytes(range(256)) * 36)[:size]
        (folder / "input.bin").write_bytes(data)
        check(programs["11_copy"])
        if (folder / "output.bin").read_bytes() != data:
            raise AssertionError(f"Incorrect copy at {size} bytes")
    client = programs["12_client"]
    check(client, success=False)
    check(client, args=["init"])
    check(client, expected="3 Zhou Li 102.00\n")
    check(client, expected="3 Zhou Li 102.00\n")
    for data, out in SPLIT_CASES:
        check(programs["13_split"], data, out)
    check(programs["13_split"], "a - -1", "The list A is: a\nThere is no item in B list.\nThe list C is: -\n")
    for bad in ["a b", "a -1x", "abc -1"]:
        check(programs["13_split"], bad, success=False)


def harness(root, project, body, extra=()):
    # Reuse the exact static functions from the notes, without changing their visibility.
    folder = root / ("test-" + project.name)
    folder.mkdir()
    (folder / "test.c").write_text(body, encoding="utf8")
    exe = folder / ("test" + SUFFIX)
    subprocess.run([CC, "-std=c11", *FLAGS, "-I", project, "test.c", *extra, "-o", exe],
                   cwd=folder, check=True, timeout=30)
    check(exe)


def boundaries(root, proj):
    harness(root, proj["04_prime"], r"""
#include <assert.h>
#include "mylib.h"
int main(void) {
    assert(!is_prime(-1) && !is_prime(0) && !is_prime(1));
    assert(is_prime(2) && is_prime(47) && !is_prime(49));
    for (int n = 1; n <= 100; ++n) {
        int count = 0;
        for (int a = 2; a <= n - a; ++a) {
            if (is_prime(a) && is_prime(n - a)) ++count;
        }
        assert(count_pairs(n) == count);
    }
    return 0;
}
""", [proj["04_prime"] / "mylib.c"])
    harness(root, proj["07_ring"], r"""
#include <assert.h>
#include <stdlib.h>
static int allocs, frees;
static void *test_malloc(size_t n) { return ++allocs == 3 ? NULL : malloc(n); }
static void test_free(void *p) { ++frees; free(p); }
#define malloc test_malloc
#define free test_free
#include "link.c"
int main(void) {
    assert(ring_create(0) == NULL);
    assert(ring_create(6) == NULL && allocs == 3 && frees == 2);
    Node *p = ring_create(1);
    assert(ring_remove_after(&p) == 1 && !p && frees == 3);
    assert(!ring_remove_after(&p));
    return 0;
}
""")
    harness(root, proj["12_client"], r"""
#include <assert.h>
#define main example
#include "main.c"
#undef main
int main(void) {
    assert(init_file());
    FILE *fp = fopen("client.dat", "rb+");
    assert(fp);
    Client a = {0}, b;
    assert(load_client(fp, 3, &b) == 0);
    assert(!save_client(fp, &a));
    a.number = 101;
    assert(!save_client(fp, &a));
    int ids[] = {1, 3, 100, 3};
    for (int i = 0; i < 4; ++i) {
        a.number = ids[i];
        a.balance = i + 10;
        assert(save_client(fp, &a));
    }
    assert(!fclose(fp));
    fp = fopen("client.dat", "rb");
    assert(fp);
    for (int k = 1; k <= SLOTS; ++k) {
        int state = load_client(fp, k, &b);
        if (k == 1 || k == 3 || k == 100) {
            assert(state == 1 && b.balance == (k == 1 ? 10 : k == 3 ? 13 : 12));
        } else {
            assert(state == 0);
        }
    }
    assert(!fclose(fp));
    fp = fopen("partial.dat", "wb+");
    assert(fp && fwrite(&a, 1, sizeof a - 1, fp) == sizeof a - 1);
    assert(load_client(fp, 1, &b) == -1);
    assert(!fclose(fp));
    return 0;
}
""")



def package(projects, dest):
    """Only ship lesson sources and examples, never compiler output or test databases."""
    files = {
        "05_traffic/lights.txt": "G R G\n",
        "05_traffic/expected.txt": "MOVE 1 0\nSTOP 1 0\nMOVE 2 0\n",
        "07_ring/input.txt": "6\n",
        "07_ring/expected.txt": "4\n2\n1\n3\n6\nwinner 5\n",
        "08_five/input.txt": "10 20 30 40 50\n",
        "08_five/expected.txt": "10 20 30 40 50\n",
        "09_sample/input.txt": "ABCDEFGHI",
        "09_sample/expected.txt": "ADG",
        "10_rows/input.txt": "1001 zhou 102\n1002 yang 103.5\n",
        "10_rows/expected.txt": "1001 zhou 102.00\n1002 yang 103.50\n",
        "10_rows/incomplete.txt": "1001 zhou\n1002 yang 103.00\n",
        "11_copy/input.bin": bytes(range(256)) * 16 + b"X",
    }
    for i, (data, out) in enumerate(SPLIT_CASES):
        suffix = str(i + 1) if i else ""
        files[f"13_split/input{suffix}.txt"] = data
        files[f"13_split/expected{suffix}.txt"] = out
    guide = [
        "# C 语言选学实训", "",
        "先把整个压缩包解压到独立的练习目录。进入下表中的一个目录，只编译该目录的源文件。每个目录都有自己的 main。", "",
        "| 目录 | 编译命令 | 运行与核对 |", "| --- | --- | --- |",
    ]
    notes = [
        "连续调用后，最后三行是 3 6、9 6、18 2。",
        "两行分别是 60 94 和 1 6。",
        "同一分数在两条及格线下分别输出 1 和 0。",
        "也可以运行 `make` 或 `mingw32-make` 生成 pairs。两对素数是 3+7 和 5+5，计数为 3 1 0 3。",
        "用 lights.txt 重放三个灯色，再输入 G X 测试非法灯色。",
        "依次判断四段块注释，输出依次是 1、0、1、0。",
        "输入 6，出列顺序见 expected.txt。再试 1 和 2。",
        "输入五个整数。少一个时应报错，正常结果见 expected.txt。",
        "每三个字符取第一个。换行也参与计数。",
        "按行检查账户。incomplete.txt 缺少一个余额，程序应返回非零。",
        "直接运行会用 input.bin 覆盖同目录的 output.bin。复制后两个文件应逐字节相同。",
        "仅首次执行 `./demo init` 创建或清空 client.dat。再执行 `./demo`，应输出 3 Zhou Li 102.00。",
        "分别用 input.txt、input2.txt、input3.txt 检查普通、部分空表和全空表。",
    ]
    for key, note in zip(sorted(projects), notes, strict=True):
        sources = " ".join(sorted(p.name for p in projects[key].glob("*.c")))
        guide.append(f"| `{key}` | `gcc -std=c11 -Wall -Wextra {sources} -o demo` | {note} |")
    guide.extend([
        "", "## 怎样用样例", "",
        "前四个目录及第六个目录不需要输入。Bash 运行 `./demo`，PowerShell 运行 `.\\demo.exe`。", "",
        "用第 13 题练习重定向。先进入 13_split 并编译。选择当前终端对应的一组命令。", "",
        "```powershell", 'cmd /c ".\\demo.exe < input.txt > result.txt"', "fc.exe /L expected.txt result.txt", "```",
        "", "```sh", "./demo < input.txt > result.txt", "diff -u expected.txt result.txt", "```",
        "", "交通灯输入文件为 lights.txt。重定向会覆盖结果文件，输入、预期结果和实际结果请使用不同的文件名。", "",
    ])
    files["README.md"] = "\n".join(guide)
    with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for key, folder in sorted(projects.items()):
            for path in sorted(folder.iterdir()):
                if path.name == "Makefile" or path.suffix in (".h", ".c"):
                    archive.write(path, f"c-electives/{key}/{path.name}")
        for name, contents in files.items():
            archive.writestr("c-electives/" + name, contents)
    print(f"Source archive: {dest}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--zip", type=Path, help="Optional output ZIP for all lesson sources and test inputs")
    args = parser.parse_args()
    if args.zip and args.zip.suffix.lower() != ".zip":
        parser.error("--zip must name a .zip file")
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        projects = extract(root, SOURCE.read_text(encoding="utf8"))
        if len(projects) != 13:
            raise ValueError(f"Expected 13 C projects, found {sorted(projects)}")
        for folder in projects.values():
            build(folder, "c99")
        programs = {k: build(folder) for k, folder in projects.items()}
        validate_modules(projects, programs)
        validate_files(projects, programs)
        boundaries(root, projects)
        print("13 elective projects compiled in C99 and C11. Output and boundary checks passed.")
        if args.zip:
            package(projects, args.zip)


if __name__ == "__main__":
    main()
