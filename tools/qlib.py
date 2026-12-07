"""Thu vien nho de soan cau hoi trac nghiem.

Diem manh: voi cau "doan ket qua" (output) va cau "dien vao cho trong" (fill),
dap an KHONG viet tay ma duoc CHAY THAT bang Python khi build, nen khong the sai.
"""
import contextlib
import io
import os
import textwrap
import warnings
from pathlib import Path

os.environ.setdefault("MPLBACKEND", "Agg")
warnings.filterwarnings("ignore")

ROOT = Path(__file__).resolve().parent.parent.parent  # D:\Lecture Notes

LESSONS = [
    (1, "Python cơ bản", "Cú pháp, kiểu dữ liệu, list/tuple/dict, hàm, lambda, map/filter/reduce, zip"),
    (2, "NumPy & đại số tuyến tính", "ndarray, indexing, view/copy, vector hóa, axis, ma trận"),
    (3, "Pandas & nhập/xuất dữ liệu", "Series, DataFrame, loc/iloc, NaN, apply, chuẩn hóa, CSV/JSON"),
    (4, "Đánh giá mô hình", "Overfitting, train/test, cross-validation, confusion matrix, ROC, kappa"),
    (5, "Matplotlib & Seaborn", "Line/scatter/heatmap, colorbar, boxplot, violin, barplot, kde"),
    (6, "Thống kê & xác suất", "CLT, SEM, tương quan, phân phối, Bayes, p-value, t-test"),
    (7, "Xử lý âm thanh & hình ảnh", "Lấy mẫu, WAV, ma trận ảnh, phép toán điểm, tích chập"),
]

_items = []  # cac cau hoi cua file bai hoc dang nap


def reset():
    _items.clear()


def items():
    return list(_items)


def code(s):
    return textwrap.dedent(s).strip("\n")


def run(src, cwd=None):
    """Chay doan ma, tra ve (stdout, exception|None)."""
    buf = io.StringIO()
    old = os.getcwd()
    if cwd:
        os.chdir(ROOT / cwd)
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(src, "<cau-hoi>", "exec"), {"__name__": "__main__"})
        return buf.getvalue().rstrip(), None
    except BaseException as e:  # noqa
        return buf.getvalue().rstrip(), e
    finally:
        os.chdir(old)
        try:
            import matplotlib.pyplot as plt
            plt.close("all")
        except Exception:
            pass


# ---------------------------------------------------------------- cau hoi
def theory(lesson, q, correct, wrong, explain, code_=None, trap=None):
    """Cau ly thuyet: correct la dap an dung, wrong la cac phuong an nhieu."""
    assert len(wrong) >= 3, q
    _items.append(dict(lesson=lesson, type="theory", q=q, code=code(code_) if code_ else None,
                       options=[correct] + list(wrong), answer=0, explain=explain, trap=trap))


def output(lesson, src, wrong, explain, error=None, q=None, trap=None, cwd=None):
    """Cau doan ket qua. Dap an dung = ket qua chay that. error='TypeError' neu mong doi loi."""
    assert len(wrong) >= 3, src
    src = code(src)
    out, exc = run(src, cwd)
    if error:
        assert exc is not None and type(exc).__name__ == error, (src, out, repr(exc))
        correct = f"Báo lỗi {error}"
    else:
        assert exc is None, (src, repr(exc))
        assert out != "", src
        correct = out
    for w in wrong:
        assert w.strip() != correct.strip(), ("dap an nhieu trung dap an dung", src, w)
    assert len({w.strip() for w in wrong}) == len(wrong), ("nhieu trung nhau", src)
    _items.append(dict(lesson=lesson, type="output",
                       q=q or "Đoạn mã sau in ra kết quả gì?", code=src,
                       options=[correct] + list(wrong), answer=0, explain=explain, trap=trap))


def fill(lesson, src, answers, explain, expect="auto", q=None, hint=None, trap=None,
         cwd=None, norun=False):
    """Cau dien cho trong. Trong src dung {{0}}, {{1}}... lam cho trong.
    answers: list (moi cho trong) cua list cac dap an chap nhan duoc.
    expect='auto' -> chay that de lay ket qua mong doi; hoac chuoi mo ta (khi norun)."""
    src = code(src)
    n = len(answers)
    for i in range(n):
        assert "{{%d}}" % i in src, (i, src)
    assert "{{%d}}" % n not in src, src
    answers = [[a] if isinstance(a, str) else list(a) for a in answers]

    def fill_with(pick):
        s = src
        for i in range(n):
            s = s.replace("{{%d}}" % i, pick(i))
        return s

    if not norun:
        base_out, exc = run(fill_with(lambda i: answers[i][0]), cwd)
        assert exc is None, (src, repr(exc))
        # kiem tra moi dap an thay the deu cho cung ket qua
        for i in range(n):
            for alt in answers[i][1:]:
                o2, e2 = run(fill_with(lambda j: alt if j == i else answers[j][0]), cwd)
                assert e2 is None and o2 == base_out, ("dap an thay the sai", alt, src, o2, base_out)
        if expect == "auto":
            expect = base_out
    else:
        assert expect != "auto", "norun can expect bang chu"
    _items.append(dict(lesson=lesson, type="fill",
                       q=q or "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
                       code=src, answers=answers, expect=expect, hint=hint,
                       explain=explain, trap=trap))
