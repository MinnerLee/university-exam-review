"""Compile only repository-authored reference programs from a trusted local build."""
import json
from math import comb
import os
from random import Random
from pathlib import Path
import subprocess
import tempfile

site = Path(__file__).resolve().parent / "site"
data = (site / "learn-c.js").read_text(encoding="utf8").split("reviewData.c=", 1)[1]
programs = json.JSONDecoder().raw_decode(data)[0]
cc = os.environ.get("CC", "gcc")


def compile_c(source, *args):
    return subprocess.run([cc, "-x", "c", "-std=c11", *args, "-"], input=source,
                          text=True, capture_output=True, timeout=20)


with tempfile.TemporaryDirectory() as folder:
    for key, item in programs.items():
        if not item.get("judge"):
            continue
        source = item["code"]
        if "main(" not in source:
            source = item["judge"] + "\n" + source
        binary = str(Path(folder) / (key + ".exe"))
        result = compile_c(source, "-o", binary)
        assert result.returncode == 0, (key, result.stderr)
        if key != "exercise-closest-ceiling":
            continue
        cases = [("0 1 7", None), ("1 0 5\n5", "5"), ("1 5 12\n3", "-1"),
                 ("20 5 55\n" + "1 " * 20, "55"), ("21 0 10", None),
                 ("1 6 20\n1", None), ("1 0 200\n101", None)]
        for stdin, expected in cases:
            run = subprocess.run([binary], input=stdin, text=True, capture_output=True, timeout=5)
            if expected is None:
                assert run.returncode == 1 and not run.stdout, stdin
            else:
                assert run.returncode == 0 and run.stdout.strip() == expected, stdin
        print("best_score boundary checks passed", len(cases))

# Large cases stay out of the public samples and the browser's input field.
triangle = "\n".join(" ".join(str(comb(m, n)) for n in range(m + 1)) for m in range(25))
snake = "\n".join(" ".join(map(str, range(i * 100 + 1, i * 100 + 101)[::1 if i % 2 == 0 else -1]))
                  for i in range(100))
lab_cases = {
    "lab3-6-1": ("25", triangle),
    "lab3-6-2": ("F" * 4999 + "B" * 4999 + "LL", "LL"),
    "lab3-7-1": ("100 100\n" + snake, "10000"),
    "lab3-7-2": ("200000\n" + "200000 " * 200000, "200017"),
    "lab3-7-3": ("100000 1000000000\n" + "0 " * 99998 + "-500000000 -500000000", "1000000000"),
}
extra_cases = {
    "lab3-6-1": [("1", "1")],
    "lab3-6-2": [("FLRBL", "L"), ("BFRLF", "F")],
    "lab3-7-1": [("1 1\n1", "1"), ("2 2\n1 3\n4 2", "1"), ("1 4\n4 3 2 1", "4")],
    "lab3-7-2": [("3\n1 1 2", "3"), ("4\n1 1 1 1", "3"), ("1\n200000", "200000")],
    "lab3-7-3": [("1 20\n-4", "8"), ("1 20\n-5", "10"), ("1 20\n-11", "11"),
                 ("2 20\n30 -20", "0"), ("2 20\n-1 20", "2")],
}
with tempfile.TemporaryDirectory() as folder:
    checked = 0
    for key, maximum in lab_cases.items():
        item = programs[key]
        for version, code in enumerate((item["code"], item["alternative"]["code"])):
            binary = str(Path(folder) / f"{key}-{version}.exe")
            source = item.get("judge", "") + "\n" + code
            result = compile_c(source, "-O2", "-Wall", "-Wextra", "-Werror", "-o", binary)
            assert result.returncode == 0, (key, version, result.stderr)
            for stdin, expected in [*item["samples"], *extra_cases[key], maximum]:
                run = subprocess.run([binary], input=stdin.rstrip("\n") + "\n", text=True,
                                     capture_output=True, timeout=5)
                assert run.returncode == 0 and run.stdout == expected.rstrip("\n") + "\n", (
                    key, version, stdin[:60], run.stdout[:80], run.stderr)
                checked += 1
    print("Third machine exam original and alternate programs passed", checked, "cases")

# Independent forward simulation for small capacities checks both reverse recurrences.
def forward_minimum(cap, target, changes, drone):
    for initial in range(cap + 1):
        amount = initial
        for day, delta in enumerate(changes):
            if drone and amount >= cap // 2:
                amount *= 2
            amount = min(cap, amount + delta)
            if amount < 0:
                break
            if not drone and day + 1 < len(changes) and amount > target:
                amount = target + (amount - target) // 2
        else:
            if not drone or amount >= target:
                return initial
    return -1


def final_cases(number):
    rng = Random(101)
    for _ in range(60):
        drone = number == "7-3"
        cap = 2 * rng.randint(1, 10) if drone else rng.randint(1, 20)
        target = rng.randint(0, cap)
        n = rng.randint(1, 6)
        values = [rng.randint(0 if drone else -cap, cap) for _ in range(n)]
        changes = [-v for v in values] if drone else values
        yield (f"{n} {cap} {target}\n" + " ".join(map(str, values)),
               str(forward_minimum(cap, target, changes, drone)))


def weight_cases():
    # Exchange in arbitrary order to check the low-to-high sweep independently.
    rng = Random(702)
    for _ in range(30):
        first = rng.choice([1, 2, 199995])
        pieces = [rng.randint(first, first + 5) for _ in range(rng.randint(1, 80))]
        stdin = f"{len(pieces)}\n" + " ".join(map(str, pieces))
        while True:
            ready = [x for x in set(pieces) if pieces.count(x) >= 3 - x % 2]
            if not ready:
                break
            level = rng.choice(sorted(ready))
            for _ in range(3 - level % 2):
                pieces.remove(level)
            pieces.append(level + 1)
        yield stdin, f"{max(pieces)} {len(pieces)}"


final_limits = {
    "6-1": ("a" + "@" * 9999, "a" * 10000),
    "6-2": ("A" * 10000, "A"),
    "6-3": ("25 1", "46368"),
    "6-4": ("30 536870913", "1"),
    "7-1": ("100 100 1 1\n" + "\n".join(("R" * 99 + "D") if i % 2 == 0
                                           else ("D" + "L" * 99) for i in range(100)), "10000 OUT"),
    "7-2": ("200000\n" + "200000 " * 200000, "200013 12"),
    "7-3": ("100000 1000000000 1000000000\n" + "1000000000 " * 100000, "1000000000"),
    "7-4": ("200000\n" + "4 " * 200000, "200000"),
    "7-5": ("100000 1000000000 0\n" + "0 " * 99999 + "-1000000000", "-1"),
    "7-6": ("100 100\n" + ("1 " * 100 + "\n") * 100, "400"),
}
with tempfile.TemporaryDirectory() as folder:
    checked = 0
    for number, maximum in final_limits.items():
        item = programs["final01-" + number]
        versions = [item["code"]]
        comparisons = []
        if number == "7-2":
            versions.append(item["alternative"]["code"])
            comparisons = list(weight_cases())
        elif number in ("7-3", "7-5"):
            comparisons = list(final_cases(number))
        for version, code in enumerate(versions):
            binary = str(Path(folder) / f"final01-{number}-{version}.exe")
            source = item.get("judge", "") + "\n" + code
            result = compile_c(source, "-O2", "-Wall", "-Wextra", "-Werror", "-o", binary)
            assert result.returncode == 0, (number, version, result.stderr)
            for stdin, expected in [*item["samples"], maximum, *comparisons]:
                run = subprocess.run([binary], input=stdin.rstrip("\n") + "\n", text=True,
                                     capture_output=True, timeout=5)
                assert run.returncode == 0 and run.stdout == expected.rstrip("\n") + "\n", (
                    number, version, stdin[:60], expected[:80], run.stdout[:80], run.stderr)
                checked += 1
    print("Final practice 01 passed", checked, "cases")

# These six recalled paper questions have reference solutions in the original
# exam view, but are outside the lab's public sample suite.
paper = (site / "c/assets/generated/exam-bank.js").read_text(encoding="utf8")
questions = json.JSONDecoder().raw_decode(paper.split("const compiledExamBank = ", 1)[1])[0]
solutions = {q["id"]: q["referenceCode"] for q in questions if q.get("referenceCode")}
paper_cases = {
    "byr25cs-dedup": [("abacba\n", "3\nabc\n"), ("xx\n", "1\nx\n")],
    "byr25cs-blackjack": [("3\nA1B3C1\n", "15\n"), ("4\nB2B3B4B5\n", "19\n")],
    "byr25cs-votes": [("3\n1 1\n2 0 2\n0\n", "1\n2\n0\n2\n1\n0\n")],
    "byr25cs-total": [("3\n2 5 1\n6 3 9\n", "36\n")],
    "byr25cs-pool": [("2\n-4 -2\n-3 -9\n", "-2\n"),
                     ("4\n1 2 3 4\n5 4 3 2\n0 -1 -2 -3\n-5 -6 -7 -8\n", "5 4\n0 -2\n")],
    # The sample main checks a zero-initialized class record via its exit code.
    "byr25cs-chat": [("", "")],
}
with tempfile.TemporaryDirectory() as folder:
    for key, inputs in paper_cases.items():
        binary = str(Path(folder) / (key + ".exe"))
        result = compile_c(solutions[key], "-o", binary)
        assert result.returncode == 0, (key, result.stderr)
        for stdin, expected in inputs:
            run = subprocess.run([binary], input=stdin, text=True, capture_output=True, timeout=5)
            assert run.returncode == 0 and run.stdout == expected, (key, run.stdout, run.stderr)
    print("Recalled paper programs passed", len(paper_cases), "programs",
          sum(map(len, paper_cases.values())), "cases")

for qualifier in ("", "const "):
    code = "struct T{" + qualifier + "int n;}; void test(void){struct T a={1},b={2}; a=b;}"
    assert (compile_c(code, "-fsyntax-only").returncode == 0) == (not qualifier)
print("C11 struct assignment controls passed")
