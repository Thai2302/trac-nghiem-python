"""Sinh data/questions.js tu cac file trong tools/lessons (chay that moi cau hoi de kiem tra dap an).

Chay:  python tools/build_data.py
"""
import importlib
import json
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import qlib  # noqa: E402

out_items = []
for n, _, _ in qlib.LESSONS:
    qlib.reset()
    mod = importlib.import_module(f"lessons.l{n}")
    mod.build()
    for i, it in enumerate(qlib.items(), 1):
        it["id"] = f"L{n}-{i:02d}"
        out_items.append(it)

lessons = [dict(id=n, title=t, desc=d) for n, t, d in qlib.LESSONS]
js = ("// FILE SINH TỰ ĐỘNG bởi tools/build_data.py — đừng sửa tay\n"
      "window.LESSONS = " + json.dumps(lessons, ensure_ascii=False, indent=1) + ";\n"
      "window.QUESTIONS = " + json.dumps(out_items, ensure_ascii=False, indent=1) + ";\n")
(HERE.parent / "data" / "questions.js").write_text(js, encoding="utf-8")

import theory_src  # noqa: E402  (chay that cac khoi ma ly thuyet)
theory = {str(k): v for k, v in theory_src.THEORY.items()}
tjs = ("// FILE SINH TỰ ĐỘNG bởi tools/build_data.py (từ tools/theory_src.py) — đừng sửa tay\n"
       "window.THEORY = " + json.dumps(theory, ensure_ascii=False, indent=1) + ";\n")
(HERE.parent / "data" / "theory.js").write_text(tjs, encoding="utf-8")
print("Ly thuyet:", {k: len(v) for k, v in theory.items()})

print(f"OK: {len(out_items)} cau hoi")
c = Counter((q["lesson"], q["type"]) for q in out_items)
for n, t, _ in qlib.LESSONS:
    print(f"  Bai {n}: ly thuyet={c[(n,'theory')]:2d}  doan ket qua={c[(n,'output')]:2d}  dien cho trong={c[(n,'fill')]:2d}  | {t}")
