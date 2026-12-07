"""Chay thu mot bai: python -X utf8 tools/check.py 3"""
import sys, importlib
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import qlib
n = sys.argv[1]
qlib.reset()
importlib.import_module(f'lessons.l{n}').build()
its = qlib.items()
print(len(its), 'cau OK')
for it in its:
    if it['type'] == 'output': print('O:', repr(it['options'][0]))
    if it['type'] == 'fill': print('F:', repr(it['expect']))
