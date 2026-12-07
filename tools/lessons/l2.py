from qlib import theory, output, fill

L = 2

GRADES = """
        import numpy as np
        g = np.array([[79, 95, 60],
                      [95, 60, 61],
                      [99, 67, 84],
                      [76, 76, 97]])
"""


def build():
    # ------------------------------------------------------------ LÝ THUYẾT
    theory(L, "Điều nào sau đây ĐÚNG về `ndarray` của NumPy?",
           "Mọi phần tử phải cùng một kiểu dữ liệu (dtype) và mảng có `shape` xác định",
           ["Có thể trộn số, chuỗi, bool tùy ý mà vẫn giữ nguyên kiểu từng phần tử như list",
            "Mỗi hàng được phép có độ dài khác nhau",
            "Kích thước tự động giãn ra khi gán vào chỉ số vượt giới hạn"],
           "ndarray lưu dữ liệu ĐỒNG NHẤT kiểu nên tính toán vector hóa rất nhanh. Trộn kiểu sẽ bị ép về một kiểu chung.",
           trap="`np.array([1, 2.5, True])` cho toàn số thực; `np.array([1, 'a'])` cho toàn chuỗi.")

    theory(L, "Cho `a = np.arange(5)`, `b = a[1:4]`, sau đó `b[0] = 100`. Giá trị của `a`?",
           "`a` cũng bị thay đổi vì lát cắt là một VIEW (dùng chung bộ nhớ)",
           ["`a` giữ nguyên vì lát cắt luôn là bản sao", "`a` báo lỗi vì lát cắt chỉ đọc",
            "`a` giữ nguyên vì NumPy copy-on-write mặc định"],
           "Với NumPy, lát cắt cơ bản (a[1:4]) là view. Muốn bản sao độc lập phải gọi `.copy()`.",
           trap="Khác với list của Python: cắt list tạo bản sao, cắt ndarray tạo view.")

    theory(L, "Chỉ mục bằng danh sách (`a[[0, 2]]`) hoặc bằng mảng bool (`a[a > 5]`) trả về?",
           "Một BẢN SAO (copy) của dữ liệu",
           ["Một view dùng chung bộ nhớ với a", "Luôn là view nếu mảng là 1 chiều", "Một iterator lazy"],
           "Slicing cơ bản → view; fancy indexing (list/mảng chỉ mục, mảng bool) → copy. "
           "Tuy nhiên gán `a[a < 70] = 70` vẫn sửa trực tiếp a.")

    theory(L, "Khác biệt giữa `np.arange(0, 5, 0.5)` và `np.linspace(0, 5, 11)`?",
           "arange KHÔNG gồm điểm cuối (10 phần tử), linspace GỒM điểm cuối (11 phần tử)",
           ["Hai hàm luôn cho kết quả giống hệt nhau", "arange gồm điểm cuối còn linspace thì không",
            "Cả hai đều không gồm điểm cuối"],
           "`arange(start, stop, step)` giống `range` – loại trừ stop và dùng BƯỚC. "
           "`linspace(start, stop, n)` – gồm stop và dùng SỐ ĐIỂM.")

    theory(L, "Với mảng 2 chiều `a`, `a.sum(axis=0)` thực hiện điều gì?",
           "Cộng dọc theo các hàng, cho ra một tổng cho MỖI CỘT",
           ["Cộng dọc theo các cột, cho ra một tổng cho mỗi hàng", "Cộng toàn bộ phần tử thành một số",
            "Cộng đường chéo chính"],
           "axis=0 là trục hàng: phép tính “đi xuống” qua các hàng và loại bỏ trục đó. Kết quả có số phần tử bằng số cột.",
           trap="Nhớ: axis=0 → kết quả theo cột; axis=1 → kết quả theo hàng.")

    theory(L, "Vì sao `map(lambda x: x**2, a)` trông nhanh hơn cả NumPy trong phép đo `timeit` ở slide?",
           "Vì `map` lazy – nó chưa hề tính toán gì khi được gọi",
           ["Vì map được viết bằng C và tối ưu hơn NumPy", "Vì map dùng nhiều lõi CPU",
            "Vì lambda được biên dịch sẵn"],
           "Trong Python 3, map chỉ tạo iterator. Công việc thật chỉ xảy ra khi duyệt. "
           "Vector hóa của NumPy nhanh hơn vòng for hàng trăm lần.")

    theory(L, "Với hai mảng `a`, `b` cùng kích thước, `a * b` là gì?",
           "Nhân TỪNG PHẦN TỬ tương ứng (element-wise)",
           ["Nhân ma trận", "Tích vô hướng (dot product) trả về một số", "Nhân ma trận chỉ khi a, b là vuông"],
           "Toán tử `*` luôn là nhân theo phần tử. Nhân ma trận dùng `a.dot(b)`, `np.dot(a, b)` hoặc `a @ b`.")

    theory(L, "Muốn chuẩn hóa mỗi CỘT điểm về thang 100 theo điểm cao nhất của cột đó, ta cần lấy giá trị lớn nhất theo:",
           "`g.max(axis=0)`", ["`g.max(axis=1)`", "`g.max()`", "`g.max(axis=-1)` cho cột đầu tiên"],
           "Cột là các kỳ thi, nên max theo từng cột là `max(axis=0)`. Sau đó nhân với `diag(100/maxInExam)` hoặc chia broadcasting.",
           trap="`g.max()` không có axis chỉ cho một số duy nhất của toàn bảng.")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, """
        import numpy as np
        a = np.arange(6).reshape(2, 3)
        print(a[:, 1], a[1][2], a[1, :2])
        """, ["[1 4] 5 [3 4 5]", "[3 4] 2 [0 1]", "[0 3] 4 [3 4]"],
           "`a = [[0 1 2], [3 4 5]]`. `a[:, 1]` là cột 1 = [1 4]; `a[1][2]` = 5; `a[1, :2]` là hai phần tử đầu của hàng 1 = [3 4].")

    output(L, """
        import numpy as np
        a = np.arange(5)
        b = a[1:4]
        b[0] = 100
        c = a.copy()
        c[1] = -1
        print(a, c)
        """, ["[0 1 2 3 4] [ 0 -1  2  3  4]", "[  0 100   2   3   4] [  0 100   2   3   4]",
              "[0 1 2 3 4] [  0 -1  2  3  4]"],
           "b là view nên sửa b làm đổi a. c là bản sao nên sửa c không ảnh hưởng a (và c được copy SAU khi a đã bị sửa).",
           trap="Chú ý thứ tự: c = a.copy() xảy ra sau b[0] = 100 nên c[2..] giữ giá trị của a lúc đó.")

    output(L, GRADES + """
        print(g[[0, 2], [0, 2]])
        print(g[np.ix_([0, 2], [0, 2])])
        """, ["[79 99]\n[[79 60]\n [99 84]]", "[[79 60]\n [99 84]]\n[[79 60]\n [99 84]]",
              "[79 60 99 84]\n[[79 99]\n [60 84]]"],
           "`g[[0, 2], [0, 2]]` ghép các cặp chỉ số theo từng cặp → các phần tử (0,0) và (2,2) = [79 84]. "
           "Muốn lấy KHỐI con gồm hàng 0, 2 và cột 0, 2 phải dùng `np.ix_`.",
           trap="Fancy indexing hai danh sách ghép cặp, không tạo tích Descartes.")

    output(L, GRADES + """
        g[g < 70] = 70
        print(g[1:3])
        """, ["[[95 60 61]\n [99 67 84]]", "[[95 70 70]\n [99 70 70]]", "[[70 70 70]\n [70 70 70]]"],
           "Mặt nạ bool `g < 70` chọn các điểm < 70 và gán thành 70. Hàng 1 thành [95 70 70], hàng 2 thành [99 70 84].",
           trap="Gán qua mặt nạ SỬA TRỰC TIẾP mảng g, dù fancy indexing để đọc là bản sao.")

    output(L, """
        import numpy as np
        a = np.array([[4, 1, 2], [2, 2, 1], [1, 1, 4]])
        print(a.sum(axis=0), a.sum(1), a.sum())
        """, ["[7 5 6] [7 4 7] 18", "[7 4 7] [7 5 6] 9", "[7 5 6] [7 4 7] 9"],
           "axis=0: tổng từng cột = [7 4 7]; axis=1: tổng từng hàng = [7 5 6]; không có axis: tổng tất cả = 18.")

    output(L, """
        import numpy as np
        a = np.arange(5)
        print(a * a, a.dot(a))
        """, ["[ 0  1  4  9 16] [ 0  1  4  9 16]", "30 30", "[ 0  1  4  9 16] 16"],
           "`a * a` nhân từng phần tử cho mảng [0 1 4 9 16]; `a.dot(a)` là tích vô hướng = 0+1+4+9+16 = 30.")

    output(L, """
        import numpy as np
        a = np.array([1, 2, 3])
        print(a / 2, a // 2, (a * 2.5).astype(int))
        """, ["[0 1 1] [0.5 1.  1.5] [2 5 7]", "[0.5 1.  1.5] [0.5 1.  1.5] [2 5 8]",
              "[0.5 1.  1.5] [1 1 2] [2 5 7]"],
           "`/` cho số thực [0.5 1.  1.5]; `//` chia nguyên [0 1 1]; `a*2.5` = [2.5 5. 7.5] rồi `astype(int)` CẮT PHẦN THẬP PHÂN → [2 5 7].",
           trap="astype(int) cắt bỏ (truncate), không làm tròn: 2.5 → 2, 7.5 → 7.")

    output(L, """
        import numpy as np
        print(np.array([1, 2.5, True]), np.array([1, 'a']))
        """, ["[1.  2.5 1. ] [1 'a']", "[1 2 1] ['1' 'a']", "[1.  2.5 True] ['1' 'a']"],
           "NumPy ép mọi phần tử về MỘT kiểu chung: số nguyên + float + bool → float; số + chuỗi → chuỗi.")

    output(L, """
        import numpy as np
        a = np.array([[4, 1, 2], [2, 2, 1], [1, 1, 4]])
        a.sort()
        print(a)
        """, ["[[1 1 4]\n [1 2 2]\n [2 2 4]]", "[[1 1 1]\n [2 2 1]\n [4 2 4]]", "[[4 2 1]\n [2 2 1]\n [4 1 1]]"],
           "`a.sort()` mặc định sắp xếp theo trục CUỐI (axis=-1), tức là từng hàng độc lập và sửa tại chỗ. "
           "Muốn sắp theo cột phải gọi `a.sort(axis=0)`.")

    output(L, """
        import numpy as np
        print(len(np.arange(0, 5, 0.5)), len(np.linspace(0, 5, 11)), np.linspace(0, 1, 4))
        """, ["11 11 [0.   0.33 0.67 1.  ]", "10 10 [0.   0.25 0.5  0.75]", "11 10 [0.         0.33333333 0.66666667 1.        ]"],
           "arange(0, 5, 0.5) loại trừ 5 → 10 phần tử; linspace(0, 5, 11) gồm 5 → 11 phần tử; linspace(0, 1, 4) chia đoạn [0,1] thành 4 điểm.")

    output(L, GRADES + """
        print(g.dot([0.3, 0.3, 0.4]).round(1))
        """, ["[79.3 72.1 83.0 90.3]", "[234. 216. 250. 249.]", "[ 76.2  70.9  83.4 142.2]"],
           "`g.dot(w)` là phép nhân ma trận–vector: mỗi hàng nhân với trọng số [0.3, 0.3, 0.4] → điểm trung bình có trọng số của từng sinh viên.")

    output(L, """
        import numpy as np
        names, idx = np.unique(['Amy', 'Frank', 'Amy', 'Katy', 'Emma', 'James'], return_inverse=True)
        print(names, idx)
        """, ["['Amy' 'Frank' 'Katy' 'Emma' 'James'] [0 1 0 2 3 4]",
              "['Amy' 'Emma' 'Frank' 'James' 'Katy'] [0 1 0 3 4 2]",
              "['Amy' 'Emma' 'Frank' 'James' 'Katy'] [0 2 0 4 3 1]"],
           "`np.unique` trả về các giá trị duy nhất ĐÃ SẮP XẾP theo bảng chữ cái, và `return_inverse` cho biết mỗi phần tử gốc "
           "ứng với chỉ số nào trong danh sách đó (Frank → 2, Katy → 4, Emma → 1, James → 3).")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, GRADES + """
        final_exam = g[{{0}}, 2]       # điểm cuối kỳ của TẤT CẢ sinh viên
        print(final_exam)
        """, [[":"]], "Dấu `:` chọn toàn bộ hàng; `g[:, 2]` lấy cột số 2.")

    fill(L, GRADES + """
        failed = g[g[:, 2] {{0}} 70, :]    # các hàng có điểm cuối kỳ dưới 70
        print(failed)
        """, [["<"]], "Mặt nạ bool `g[:, 2] < 70` chọn những hàng thỏa mãn; hai hàng đầu có điểm cuối kỳ 60 và 61 nên được chọn.")

    fill(L, GRADES + """
        mean_per_exam = g.mean(axis={{0}})    # điểm trung bình của MỖI kỳ thi (mỗi cột)
        print(mean_per_exam)
        """, [["0"]], "Trung bình theo cột (mỗi kỳ thi) là `axis=0`. axis=1 sẽ cho trung bình từng sinh viên.")

    fill(L, """
        import numpy as np
        x = np.{{0}}(0, 5, 100)        # 100 điểm cách đều từ 0 đến 5, gồm cả 5
        print(len(x), x[-1])
        """, [["linspace"]], "`linspace(start, stop, n)` gồm cả điểm cuối. `arange` dùng bước, không dùng số điểm.")

    fill(L, GRADES + """
        g2 = g.{{0}}()        # bản sao độc lập
        g2[1, :] = 100
        print(g[1])
        """, [["copy"]], "`.copy()` tạo bản sao độc lập nên sửa g2 không ảnh hưởng g.")

    fill(L, """
        import numpy as np
        a = np.arange(6).reshape(2, 3)
        print(a.{{0}})                 # chuyển vị: 3 hàng, 2 cột
        """, [["T"]], "`.T` là chuyển vị: shape (2, 3) → (3, 2).")

    fill(L, GRADES + """
        weighted = g.{{0}}([0.3, 0.3, 0.4])   # điểm có trọng số của từng sinh viên
        print(weighted.round(1))
        """, [["dot"]], "Nhân ma trận (4×3) với vector 3 phần tử dùng `dot` (hoặc toán tử @), không phải `*`.")
