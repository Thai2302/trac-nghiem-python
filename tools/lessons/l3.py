from qlib import theory, output, fill

L = 3

FRAME = """
        import numpy as np
        import pandas as pd
        frame = pd.DataFrame(np.arange(9).reshape(3, 3),
                             index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])
"""

NANDATA = """
        import numpy as np
        import pandas as pd
        data = pd.DataFrame([[1, 2, 3],
                             [1, np.nan, np.nan],
                             [np.nan, np.nan, np.nan],
                             [np.nan, 4, 5]])
"""


def build():
    # ------------------------------------------------------------ LÝ THUYẾT
    theory(L, "Lợi ích cốt lõi của việc pandas gán NHÃN (index) cho dữ liệu là gì?",
           "Tự động căn chỉnh theo nhãn khi cộng/nối bảng, tránh nhầm lẫn lệch dữ liệu",
           ["Làm dữ liệu chiếm ít bộ nhớ hơn mảng NumPy", "Tự động loại bỏ mọi giá trị thiếu",
            "Cho phép lưu nhiều kiểu dữ liệu trong cùng một CỘT"],
           "Phép toán giữa hai Series/DataFrame được thực hiện theo nhãn (auto-alignment); nhãn nào chỉ có ở một phía cho kết quả NaN.")

    theory(L, "Với `S = pd.Series(range(4), index=['zero','one','two','three'])`: so sánh `S['zero':'two']` và `S[:2]`?",
           "Cắt theo NHÃN thì gồm cả điểm cuối (3 phần tử); cắt theo VỊ TRÍ thì loại trừ điểm cuối (2 phần tử)",
           ["Cả hai đều loại trừ điểm cuối, cùng cho 2 phần tử", "Cả hai đều gồm điểm cuối",
            "Cắt theo nhãn loại trừ điểm cuối, cắt theo vị trí gồm điểm cuối"],
           "Lát cắt bằng nhãn (`loc`) là đóng ở cả hai đầu; lát cắt bằng vị trí (`iloc`, hoặc số nguyên) là nửa mở như list/NumPy.",
           trap="`loc['a':'c']` GỒM 'c' – khác mọi quy ước slice thông thường của Python.")

    theory(L, "`df.dropna()`, `df.fillna(0)`, `df.drop(['r1'])` mặc định hoạt động thế nào?",
           "Trả về một đối tượng MỚI, df gốc không đổi (trừ khi dùng `inplace=True`)",
           ["Sửa trực tiếp df gốc và trả về None", "Sửa trực tiếp df gốc và trả về chính df",
            "Chỉ sửa df gốc khi df có dưới 1000 dòng"],
           "Các phương thức này theo phong cách MATLAB: trả về kết quả mới. Quên gán lại (`df = df.dropna()`) là lỗi thường gặp.",
           trap="Gọi `df.dropna()` mà không gán lại thì df vẫn còn nguyên NaN.")

    theory(L, "`frame.apply(f)` (không truyền `axis`) áp dụng hàm f lên đâu?",
           "Từng CỘT (axis=0): f nhận vào một Series là cả cột",
           ["Từng HÀNG: f nhận vào một Series là cả hàng", "Từng ô riêng lẻ của bảng", "Toàn bộ bảng như một mảng 1 chiều"],
           "`apply` mặc định theo cột; `axis=1` áp theo hàng. Muốn áp lên TỪNG Ô dùng `applymap` (nay là `DataFrame.map`).",
           trap="`axis=0` nghĩa là “đi dọc theo các hàng” nên mỗi lần f nhận một cột.")

    theory(L, "Vì sao thường phải chuẩn hóa (re-scale) dữ liệu trước khi tính khoảng cách giữa các mẫu?",
           "Vì các cột có đơn vị/thang đo khác nhau (inch, lb, cm…) làm cột có số lớn lấn át kết quả",
           ["Để pandas có thể đọc được file CSV", "Để loại bỏ các giá trị NaN trong dữ liệu",
            "Vì khoảng cách Euclid chỉ tính được với số trong [0, 1]"],
           "Slide: khoảng cách A–B, A–C, B–C đổi thứ tự khi chiều cao tính bằng inch hay feet. Chuẩn hóa làm các thuộc tính đóng góp công bằng.")

    theory(L, "Phép biến đổi nào đưa mỗi cột về đúng khoảng [0, 1]?",
           "Min-max: (x − min) / (max − min)",
           ["Z-score: (x − mean) / std", "Mean scaling: x / mean", "Vector length: x / ‖x‖ rồi nhân 100"],
           "Z-score cho trung bình 0, độ lệch chuẩn 1 nhưng KHÔNG bị chặn trong [0, 1]. Min-max đưa min → 0 và max → 1.")

    theory(L, "Với một Series `s`, `s.std()` của pandas và `np.std(s.values)` của NumPy khác nhau thế nào?",
           "pandas mặc định ddof=1 (chia n−1), NumPy mặc định ddof=0 (chia n) nên kết quả khác nhau",
           ["Hoàn toàn giống nhau vì cùng là độ lệch chuẩn", "pandas chia n, NumPy chia n−1",
            "pandas trả về phương sai, NumPy trả về độ lệch chuẩn"],
           "Độ lệch chuẩn mẫu (pandas) chia cho n−1; độ lệch chuẩn tổng thể (NumPy) chia cho n. Chênh lệch nhỏ dần khi n lớn.",
           trap="Hàm `zscore` trong slide dùng `series.std()` của pandas (ddof=1).")

    theory(L, "Hàm nào chuyển MỘT CHUỖI JSON thành đối tượng Python (dict/list)?",
           "`json.loads(chuoi)`", ["`json.dumps(chuoi)`", "`json.dump(chuoi)`", "`pickle.loads(chuoi)`"],
           "`loads` (load from string): chuỗi → đối tượng. `dumps`: đối tượng → chuỗi. `load`/`dump` làm việc với FILE.",
           trap="Chữ `s` trong loads/dumps = string.")

    theory(L, "Chuỗi nào là JSON HỢP LỆ?",
           '`{"name": "Wes", "pet": null}`',
           ["`{'name': 'Wes', 'pet': null}`", '`{"name": "Wes", "pet": None}`', '`{"name": "Wes", "pet": nan,}`'],
           "JSON bắt buộc dùng dấu nháy KÉP cho chuỗi và `null` (không phải None) cho giá trị rỗng.")

    theory(L, "Với Series có MultiIndex (cấp ngoài 'a','b','c', cấp trong 'i','ii',…), `s.unstack()` làm gì?",
           "Đưa cấp chỉ mục trong cùng lên thành các CỘT, tạo DataFrame (ô vắng thành NaN)",
           ["Gộp tất cả thành một Series với chỉ mục phẳng", "Xóa cấp chỉ mục ngoài", "Sắp xếp lại chỉ mục theo thứ tự giảm dần"],
           "`unstack` xoay cấp trong thành cột; `stack` làm ngược lại (gập cột thành cấp chỉ mục).")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, """
        import numpy as np
        import pandas as pd
        obj4 = pd.Series({'Texas': 10, 'Ohio': 20, 'Oregon': 15, 'Utah': 18},
                         index=['Texas', 'Ohio', 'Oregon', 'Iowa'])
        obj5 = pd.Series({'Ohio': 20, 'Oregon': 15, 'Texas': 10, 'Utah': 18})
        print((obj4 + obj5).sort_index().tolist())
        """, ["[10.0, 40.0, 30.0, 20.0, 18.0]", "[nan, 20.0, 15.0, 10.0, nan]", "[40.0, 30.0, 20.0]"],
           "Cộng theo NHÃN: Ohio 40, Oregon 30, Texas 20. Iowa (NaN ở obj4, vắng ở obj5) và Utah (vắng ở obj4) đều ra NaN. "
           "Thứ tự sau `sort_index`: Iowa, Ohio, Oregon, Texas, Utah.",
           trap="Cộng Series không cộng theo vị trí mà theo nhãn; nhãn vắng ở một phía → NaN.")

    output(L, """
        import pandas as pd
        S = pd.Series(range(4), index=['zero', 'one', 'two', 'three'])
        print(S['zero':'two'].tolist(), S[:2].tolist(), S[S > 1].tolist())
        """, ["[0, 1] [0, 1] [2, 3]", "[0, 1, 2] [0, 1, 2] [2, 3]", "[0, 1, 2] [0, 1] [1, 2, 3]"],
           "`S['zero':'two']` cắt theo nhãn nên gồm 'two' → [0, 1, 2]. `S[:2]` cắt theo vị trí → [0, 1]. `S[S > 1]` lọc giá trị > 1 → [2, 3].")

    output(L, FRAME + """
        print(frame.loc['r1':'r2'].shape, frame.iloc[0:1].shape, frame.loc['r2':'r3'].shape)
        """, ["(1, 3) (1, 3) (1, 3)", "(2, 3) (0, 3) (2, 3)", "(1, 3) (1, 3) (2, 3)"],
           "`loc` gồm cả hai đầu: 'r1':'r2' → 2 hàng, 'r2':'r3' → 2 hàng. `iloc[0:1]` loại trừ chỉ số 1 → 1 hàng.",
           trap="loc đóng hai đầu, iloc nửa mở.")

    output(L, FRAME + """
        frame2 = frame.drop(['r1'])
        frame.drop(['c1'], axis=1)
        print(frame.shape, frame2.shape)
        """, ["(3, 2) (2, 3)", "(2, 2) (2, 3)", "(3, 3) (3, 3)"],
           "`drop` trả về đối tượng mới. Dòng thứ hai không gán kết quả nên frame không đổi (3, 3); frame2 đã bỏ hàng 'r1' → (2, 3).",
           trap="Không gán lại kết quả của drop thì không có gì thay đổi.")

    output(L, NANDATA + """
        print(data.dropna().shape, data.dropna(how='all').shape, data.dropna(axis=1, how='all').shape)
        """, ["(1, 3) (3, 3) (3, 3)", "(0, 3) (3, 3) (4, 3)", "(1, 3) (4, 3) (4, 3)"],
           "`dropna()` bỏ hàng có BẤT KỲ NaN → chỉ còn hàng 0. `how='all'` chỉ bỏ hàng toàn NaN (hàng 2) → 3 hàng. "
           "`axis=1, how='all'` bỏ CỘT toàn NaN – không cột nào như vậy nên vẫn (4, 3).")

    output(L, NANDATA + """
        print(data.fillna(data.mean()).iloc[2].tolist())
        """, ["[0.0, 0.0, 0.0]", "[nan, nan, nan]", "[1.0, 4.0, 5.0]"],
           "`data.mean()` tính trung bình từng CỘT (bỏ qua NaN): [1.0, 3.0, 4.0]. Hàng 2 toàn NaN nên được điền đúng bằng các trung bình đó.")

    output(L, """
        import pandas as pd
        f = pd.DataFrame([[8, 3, 9], [2, 5, 0], [4, 4, 8]])
        print(f.rank(axis=1).values.tolist())
        """, ["[[2, 1, 3], [2, 3, 1], [1, 2, 3]]", "[[2.0, 1.0, 3.0], [2.0, 3.0, 1.0], [1.0, 1.0, 3.0]]",
              "[[2.0, 1.0, 3.0], [2.0, 3.0, 1.0], [2.0, 2.0, 3.0]]"],
           "`rank` mặc định xử lý đồng hạng bằng hạng TRUNG BÌNH: hàng cuối [4, 4, 8] → hai số 4 đồng hạng 1 và 2 nên mỗi số được 1.5. Kết quả là số thực.")

    output(L, """
        import pandas as pd
        f = pd.DataFrame([[0, 5, 2], [3, 4, 5], [6, 7, 8]])
        rng = lambda x: x.max() - x.min()
        print(f.apply(rng).tolist(), f.apply(rng, axis=1).tolist())
        """, ["[5, 2, 2] [6, 3, 6]", "[6, 3, 6] [6, 3, 6]", "[6, 7, 8] [0, 3, 6]"],
           "Mặc định theo CỘT: miền giá trị mỗi cột = [6, 3, 6]. `axis=1` theo HÀNG: [5, 2, 2].")

    output(L, """
        import numpy as np
        import pandas as pd
        s = pd.Series([1, 2, 3, 4])
        print(round(s.std(), 3), round(np.std(s.values), 3), round(s.std(ddof=0), 3))
        """, ["1.118 1.118 1.118", "1.291 1.291 1.291", "1.291 1.118 1.291"],
           "pandas mặc định chia n−1 → 1.291; NumPy chia n → 1.118; `ddof=0` đưa pandas về cách tính của NumPy → 1.118.",
           trap="Cùng là std nhưng pandas và NumPy cho kết quả khác nhau.")

    output(L, """
        import pandas as pd
        s = pd.Series([10, 20, 40])
        mm = (s - s.min()) / (s.max() - s.min())
        z = (s - s.mean()) / s.std()
        print(mm.round(2).tolist(), z.round(2).tolist())
        """, ["[0.0, 0.5, 1.0] [-1.0, 0.0, 1.0]", "[-0.87, -0.22, 1.09] [0.0, 0.33, 1.0]", "[0.0, 0.33, 1.0] [-1.22, 0.0, 1.22]"],
           "Min-max: (10, 20, 40) → (0, 1/3, 1). Z-score: trung bình 23.33, std (n−1) ≈ 15.28 → (−0.87, −0.22, 1.09).")

    output(L, """
        import numpy as np
        import pandas as pd
        s = pd.Series(np.arange(10),
                      index=[['a'] * 3 + ['b'] * 3 + ['c'] * 4, ['i', 'ii', 'iii'] * 3 + ['iv']])
        print(s['b'].tolist(), s[:, 'ii'].tolist(), s.unstack().shape)
        """, ["[3, 4, 5] [1, 4, 7] (4, 3)", "[3, 4, 5] [4] (3, 4)", "[1, 4, 7] [3, 4, 5] (3, 4)"],
           "`s['b']` lấy nhóm cấp ngoài 'b' = [3, 4, 5]. `s[:, 'ii']` lấy 'ii' của MỌI nhóm ngoài = [1, 4, 7]. "
           "`unstack()` cho DataFrame 3 hàng (a, b, c) × 4 cột (i, ii, iii, iv).")

    output(L, """
        import pandas as pd
        obj = pd.Series([4, 7, -5, 3], index=['d', 'b', 'a', 'c'])
        obj.index[2] = 'x'
        print(list(obj.index))
        """, ["['d', 'b', 'x', 'c']", "['d', 'b', 'a', 'c']", "Báo lỗi KeyError"],
           "Đối tượng Index là BẤT BIẾN nên gán `obj.index[2] = ...` gây TypeError. Muốn đổi nhãn phải gán lại cả `obj.index = [...]`.",
           error="TypeError")

    output(L, """
        import pandas as pd
        f = pd.DataFrame([[8, 3, 9], [2, 5, 0], [4, 4, 8]],
                         index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])
        print(f.sort_values(by='c1').index.tolist(),
              f.sort_values(axis=1, by=['r3', 'r1']).columns.tolist())
        """, ["['r1', 'r3', 'r2'] ['c2', 'c1', 'c3']", "['r2', 'r3', 'r1'] ['c1', 'c2', 'c3']",
              "['r2', 'r3', 'r1'] ['c3', 'c1', 'c2']"],
           "Sắp theo cột c1 (8, 2, 4) tăng dần → r2, r3, r1. Sắp CÁC CỘT theo hàng r3 = (4, 4, 8) rồi hàng r1 = (8, 3, 9): "
           "c2 (4, 3) < c1 (4, 8) < c3 (8, 9).")

    output(L, FRAME + """
        r = frame.reindex(['r1', 'r3', 'r2', 'r4'])
        print(r.iloc[1].tolist(), r.iloc[3].tolist())
        """, ["[6, 7, 8] [nan, nan, nan]", "[3.0, 4.0, 5.0] [nan, nan, nan]", "[6.0, 7.0, 8.0] [0.0, 0.0, 0.0]"],
           "`reindex` sắp lại theo nhãn mới: hàng thứ 2 là 'r3' = (6, 7, 8). Nhãn mới 'r4' không có dữ liệu → NaN, "
           "và vì NaN là số thực nên cả bảng được ép sang float (6.0, 7.0, 8.0).",
           trap="Chỉ cần một NaN, cột kiểu int bị chuyển thành float.")

    output(L, """
        import pandas as pd
        frame2 = pd.DataFrame({'year': [2000, 2001, 2002, 2001, 2002],
                               'pop': [1.5, 1.7, 3.6, 2.4, 2.9]},
                              index=['A', 'B', 'C', 'D', 'E'])
        val = pd.Series([10, 10, 10], index=['A', 'C', 'D'])
        frame2['debt'] = val
        print(frame2['debt'].tolist())
        """, ["[10.0, 10.0, 10.0, nan, nan]", "[10, 10, 10]", "Báo lỗi ValueError"],
           "Gán một Series vào cột sẽ được CĂN THEO NHÃN: A, C, D nhận 10; B và E không có → NaN (nên cả cột thành float).",
           trap="Nếu gán list có 3 phần tử cho bảng 5 dòng mới là ValueError – Series thì không.")

    output(L, FRAME + """
        print(type(frame['c1']).__name__, type(frame[['c1']]).__name__,
              type(frame.loc['r1']).__name__, type(frame.loc[['r1']]).__name__)
        """, ["Series Series Series DataFrame", "DataFrame DataFrame DataFrame DataFrame", "Series DataFrame DataFrame Series"],
           "Chọn bằng MỘT nhãn → Series (giảm chiều). Chọn bằng DANH SÁCH nhãn (dù chỉ một phần tử) → DataFrame.",
           trap="`frame['c1']` là Series nhưng `frame[['c1']]` là DataFrame.")

    output(L, """
        import pandas as pd
        df = pd.read_csv("nba.csv")
        print(df.shape, df['Salary'].isnull().sum(), df.dropna(subset=['Salary']).shape)
        """, ["(457, 9) 11 (373, 9)", "(446, 9) 11 (446, 9)", "(457, 9) 446 (11, 9)"],
           "Từ dữ liệu NBA ở Lec 5: 457 cầu thủ × 9 cột, cột Salary thiếu 11 giá trị. `dropna(subset=['Salary'])` chỉ xét cột Salary nên còn 457 − 11 = 446 hàng "
           "(thiếu College không ảnh hưởng).",
           q="Cho file nba.csv (Lec 5) có 457 dòng dữ liệu, 9 cột; cột College thiếu 84 giá trị, cột Salary thiếu 11 giá trị. "
             "Đoạn mã sau in ra gì?", cwd="Lec 5")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, FRAME + """
        by_label = frame.{{0}}['r2']        # chọn hàng theo NHÃN
        by_pos = frame.{{1}}[1]             # chọn hàng theo VỊ TRÍ
        print(by_label.tolist(), by_pos.tolist())
        """, [["loc"], ["iloc"]], "`loc` dùng nhãn, `iloc` dùng vị trí nguyên. Hai cách này cùng cho hàng 'r2'.")

    fill(L, FRAME + """
        no_c1 = frame.drop(['c1'], axis={{0}})     # bỏ CỘT c1
        print(no_c1.shape)
        """, [["1"]], "Bỏ cột cần `axis=1` (mặc định axis=0 là bỏ hàng). Kết quả (3, 2).")

    fill(L, NANDATA + """
        filled = data.fillna(data.{{0}}())    # điền NaN bằng trung bình của từng cột
        print(filled.iloc[2].tolist())
        """, [["mean"]], "`data.mean()` cho trung bình từng cột; `fillna` nhận Series đó và điền NaN theo cột tương ứng.")

    fill(L, """
        import io
        import pandas as pd
        text = "name,age\\nAmy,32\\nBob,28"
        df = pd.{{0}}(io.StringIO(text), index_col={{1}})
        print(df.loc['Bob', 'age'])
        """, [["read_csv"], ["0", "'name'"]],
         "`read_csv` đọc văn bản dạng bảng; `index_col=0` (hoặc 'name') dùng cột đầu làm chỉ mục để `loc['Bob', ...]` hoạt động.")

    fill(L, """
        import pandas as pd
        s = pd.Series([10, 20, 40])
        z = (s - s.{{0}}()) / s.{{1}}()      # z-score
        print(z.round(2).tolist())
        """, [["mean"], ["std"]], "Z-score = (x − trung bình) / độ lệch chuẩn.")

    fill(L, """
        import json
        text = '{"name": "Wes", "pet": null}'
        obj = json.{{0}}(text)
        print(type(obj).__name__, obj["pet"])
        """, [["loads"]], "`json.loads` chuyển chuỗi JSON thành dict; `null` của JSON trở thành `None` của Python.")

    fill(L, """
        import pandas as pd
        f = pd.DataFrame([[0, 5, 2], [3, 4, 5], [6, 7, 8]])
        per_row = f.apply(lambda x: x.max() - x.min(), axis={{0}})   # miền giá trị của mỗi HÀNG
        print(per_row.tolist())
        """, [["1"]], "Áp theo hàng cần `axis=1`.")

    fill(L, """
        import pandas as pd
        s = pd.Series([10, 20, 40])
        scaled = (s - s.min()) / (s.{{0}}() - s.min())     # min-max về [0, 1]
        print(scaled.round(2).tolist())
        """, [["max"]], "Min-max: (x − min) / (max − min). Max → 1, min → 0.")
