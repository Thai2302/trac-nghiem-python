"""Noi dung ly thuyet. Cac khoi ma co run=True se duoc CHAY THAT khi build va hien ket qua that."""
import qlib


def S(h, p, code=None, run=False, cwd=None, traps=None, error=None):
    d = dict(h=h, p=p, traps=traps or [])
    if code:
        src = qlib.code(code)
        d["code"] = src
        if run:
            out, exc = qlib.run(src, cwd)
            if error:
                assert exc is not None and type(exc).__name__ == error, (src, repr(exc))
                d["out"] = f"{error}: (báo lỗi)"
            else:
                assert exc is None, (src, repr(exc))
                d["out"] = out
    return d


THEORY = {}

# ------------------------------------------------------------------ BÀI 1
THEORY[1] = [
    S("Khoa học dữ liệu và vai trò của Python",
      "<b>Data Science</b> dùng khoa học máy tính, thống kê, học máy, trực quan hóa và tương tác người–máy để "
      "<b>thu thập, làm sạch, tích hợp, phân tích, trực quan hóa</b> dữ liệu nhằm tạo ra <b>sản phẩm dữ liệu</b> "
      "(“Turn data into data products”). Quy trình điển hình: <i>làm sạch → khám phá → dựng mô hình giả thuyết → đánh giá/diễn giải → khai thác ở quy mô lớn</i>."
      "<br>Python (Guido van Rossum, đầu thập niên 90) là ngôn ngữ kịch bản <b>không cần biên dịch</b>: trình thông dịch chạy từng dòng; hàm phải được "
      "định nghĩa trước khi gọi. Các module cốt lõi cho dữ liệu: <b>NumPy, pandas, Matplotlib, SciPy</b>.",
      traps=["Python 2 và 3 khác nhau: <code>print</code> là câu lệnh (Py2) hay hàm (Py3); <code>7/2</code> = 3 (Py2) hay 3.5 (Py3); "
             "<code>range</code>, <code>keys()</code>, <code>map</code>… trả về list (Py2) hay iterator/view (Py3)."]),

    S("Định dạng: thụt lề thay cho dấu ngoặc nhọn",
      "Khối lệnh được xác định bằng <b>thụt lề</b>; dấu <code>:</code> mở khối mới (<code>def</code>, <code>if</code>, <code>for</code>, <code>while</code>). "
      "Chú thích bắt đầu bằng <code>#</code>. Khoảng trắng bên trong ngoặc <code>()</code>, <code>[]</code> được bỏ qua nên có thể xuống dòng tự do.",
      """
      for i in [1, 2]:
          # dòng đầu của khối "for i"
          for j in [1, 2]:
              print(i, j, i + j)   # thuộc khối "for j"
      print("done looping")        # ra khỏi vòng lặp
      """, run=True,
      traps=["Thụt lề sai là lỗi cú pháp/logic: một lệnh thụt thiếu/thừa có thể nằm trong hoặc ngoài vòng lặp."]),

    S("Biến, đối tượng và tham chiếu",
      "Biến được tạo khi gán lần đầu, <b>không khai báo kiểu</b>; kiểu gắn với <b>đối tượng</b> chứ không gắn với biến. "
      "<b>Phép gán tạo tham chiếu, không tạo bản sao</b>: <code>Y = X</code> khiến hai tên cùng trỏ một đối tượng. "
      "Gán nhiều tên cùng lúc: <code>x, y = 2, 3</code>; hoán đổi: <code>x, y = y, x</code>; chuỗi: <code>x = y = z = 3</code>.",
      """
      X = [1, 3, 5]
      Y = X            # cùng một list
      Z = X[:]         # bản sao
      X[0] = 2
      print(Y, Z)
      print(Y is X, Z is X, Z == [1, 3, 5])
      """, run=True,
      traps=["Truy cập một tên chưa từng được gán gây <code>NameError</code>.",
             "<code>==</code> so sánh <b>giá trị</b>, <code>is</code> so sánh <b>danh tính</b> (cùng đối tượng)."]),

    S("Số học và chuỗi",
      "Kiểu số: <code>int</code>, <code>float</code>, <code>complex</code>. Python 3: <code>/</code> luôn cho số thực, <code>//</code> chia nguyên (làm tròn xuống), "
      "<code>%</code> lấy dư, <code>**</code> lũy thừa. Chuỗi đặt trong nháy đơn hoặc kép; nháy ba cho chuỗi nhiều dòng; <b>chuỗi thô</b> "
      "<code>r\"\\t\"</code> giữ nguyên dấu gạch chéo. Chuỗi có thể <b>cắt lát</b> nhưng là <b>bất biến</b>; nối bằng <code>+</code>, lặp bằng <code>*</code>.",
      """
      print(7 / 2, 7 // 2, -7 // 2, 7 % 3, 2 ** 5)
      s = 'abcdefg'
      print(s[:2], s[-3:], 'Py' 'thon', 3 * 'un')
      """, run=True,
      traps=["<code>s[:2] = 'AB'</code> gây <code>TypeError</code>: phải tạo chuỗi mới <code>'AB' + s[2:]</code>.",
             "<code>round(2.5) = 2</code>, <code>round(3.5) = 4</code> (làm tròn về số chẵn)."]),

    S("List, tuple, dict",
      "<b>List</b> khả biến, có thứ tự. <b>Tuple</b> bất biến — được tạo bởi <b>dấu phẩy</b>: <code>(1,)</code> là tuple, <code>(1)</code> chỉ là số 1. "
      "<b>Dict</b> ánh xạ khóa duy nhất → giá trị; <code>in</code> kiểm tra KHÓA; <code>get(k, mặc_định)</code> tránh <code>KeyError</code>. "
      "Cắt lát <code>x[a:b]</code> lấy từ a đến <b>b−1</b>; chỉ số âm đếm từ cuối; <code>x[:]</code> là bản sao.",
      """
      x = list(range(10))
      print(x[1:5], x[-3:], x[::3])
      li = [1, 2]
      li.append([3, 4]); li.extend([5, 6])
      print(li)
      grades = {"Joel": 80, "Tim": 95}
      print(grades.get("Kate", 0), "Joel" in grades, 80 in grades.values())
      """, run=True,
      traps=["<code>append</code> thêm NGUYÊN đối số làm 1 phần tử; <code>extend</code> thêm từng phần tử.",
             "Python 3: <code>d.keys()</code> không truy cập được bằng chỉ số (<code>keys()[0]</code> lỗi)."]),

    S("Điều khiển luồng và “tính đúng–sai” (truthiness)",
      "<code>if / elif / else</code>, <code>while</code>, <code>for</code>; <code>break</code> thoát hẳn, <code>continue</code> sang lần lặp kế, <code>pass</code> là câu lệnh rỗng. "
      "<code>try / except</code> bắt ngoại lệ. Các giá trị được coi là <b>False</b>: <code>0, 0.0, [], (), '', {}, None, False</code>; hầu hết giá trị khác là True. "
      "<code>any</code> = có ít nhất một phần tử đúng; <code>all</code> = mọi phần tử đúng.",
      """
      print(bool('False'), bool([]), bool([0]), any([]), all([]))
      print(0 or 'a', '' and 'b')
      try:
          print(0 / 0)
      except ZeroDivisionError:
          print("cannot divide by zero")
      """, run=True,
      traps=["<code>all([])</code> là True, <code>any([])</code> là False. Chuỗi <code>'False'</code> không rỗng nên là True.",
             "<code>and</code>/<code>or</code> trả về một trong hai TOÁN HẠNG, không nhất thiết là bool."]),

    S("Hàm, lambda, *args/**kwargs, sắp xếp",
      "Hàm định nghĩa bằng <code>def</code>, có thể có giá trị mặc định và đối số đặt tên. Hàm là đối tượng (truyền như đối số được). "
      "<code>lambda</code> tạo hàm vô danh ngắn. <code>*args</code> gom đối số vị trí thành <b>tuple</b>, <code>**kwargs</code> gom đối số đặt tên thành <b>dict</b>. "
      "<code>sorted(x)</code> trả list mới; <code>x.sort()</code> sắp tại chỗ và trả về <code>None</code>.",
      """
      def subtract(a=0, b=0):
          return a - b
      print(subtract(10, 5), subtract(b=5))

      def magic(*args, **kwargs):
          print(args, kwargs)
      magic(1, 2, key="word")

      pairs = [(2, 'two'), (3, 'three'), (1, 'one')]
      pairs.sort(key=lambda p: p[0])
      print(pairs)
      """, run=True,
      traps=["Không dùng list/dict rỗng làm giá trị mặc định (<code>def f(x, lst=[])</code>): nó được dùng chung giữa các lần gọi."]),

    S("List comprehension, map / filter / reduce, zip",
      "<code>[biểu_thức for x in … if điều_kiện]</code> tạo list gọn. <code>map</code>, <code>filter</code>, <code>zip</code> là hàm dựng sẵn trả về <b>iterator</b> "
      "(dùng một lần; bọc <code>list(...)</code> để xem). <code>reduce</code> nằm trong <code>functools</code>. "
      "<code>zip(*bảng)</code> “chuyển vị” một bảng (giải nén đối số).",
      """
      from functools import reduce
      print([x * x for x in range(5) if x % 2 == 0])
      print(list(map(lambda x: x * 2, range(4))), list(filter(lambda x: x % 2 == 0, range(5))))
      print(reduce(lambda x, y: x * y, [1, 2, 3, 4]))
      names, grades = zip(*[['James', 100], ['Tom', 90]])
      print(names, grades)
      """, run=True,
      traps=["Iterator của <code>map</code> cạn sau lần duyệt đầu: <code>list(m)</code> lần hai ra list rỗng."]),
]

# ------------------------------------------------------------------ BÀI 2
THEORY[2] = [
    S("Vì sao dùng NumPy?",
      "NumPy (Numerical Python) cung cấp <b>ndarray</b> nhiều chiều, các hàm toán học chạy trên toàn mảng mà không cần vòng lặp, công cụ đọc/ghi mảng và đại số tuyến tính. "
      "Mảng chứa dữ liệu <b>đồng nhất kiểu</b>, có <code>shape</code> và <code>dtype</code>; tính toán <b>vector hóa</b> nhanh hơn vòng <code>for</code> hàng trăm lần.",
      """
      import numpy as np
      g = np.array([[79, 95, 60], [95, 60, 61], [99, 67, 84]])
      print(g.ndim, g.shape, g.size)
      print(g[0, 2], g[2], g[:, 0], g[:2, :2])
      """, run=True,
      traps=["Trộn kiểu sẽ bị ép về một kiểu: <code>np.array([1, 2.5, True])</code> toàn float."]),

    S("Tạo mảng",
      "<code>np.array</code>, <code>np.zeros</code>, <code>np.ones</code>, <code>np.eye</code>, <code>np.arange</code>, <code>np.random</code>… "
      "<code>arange(start, stop, step)</code> giống <code>range</code> (loại trừ stop, dùng bước); "
      "<code>linspace(start, stop, n)</code> gồm cả stop và dùng số điểm. Đổi kiểu bằng <code>astype</code> (từ float sang int là CẮT bỏ phần thập phân).",
      """
      import numpy as np
      print(np.arange(0, 10, 2), np.linspace(0, 1, 5), np.eye(2))
      print(np.array([1.9, -1.9]).astype(int))
      """, run=True,
      traps=["<code>np.arange(0, 5, 0.5)</code> có 10 phần tử, <code>np.linspace(0, 5, 11)</code> có 11."]),

    S("Chỉ mục, lát cắt và view / copy",
      "Lát cắt cơ bản <code>a[1:4]</code> là <b>view</b> (dùng chung bộ nhớ). Chỉ mục bằng danh sách hoặc mảng bool (fancy indexing) cho <b>bản sao</b>. "
      "<code>a[[0, 2], [0, 2]]</code> ghép cặp chỉ số; khối con cần <code>np.ix_</code>. Mặt nạ bool lọc/gán có điều kiện; <code>.copy()</code> để tạo bản sao.",
      """
      import numpy as np
      a = np.arange(6)
      b = a[1:4]; b[0] = 100          # view -> a đổi theo
      print(a)
      g = np.arange(9).reshape(3, 3)
      print(g[[0, 2], [0, 2]], g[np.ix_([0, 2], [0, 2])].tolist())
      g[g > 5] = 0
      print(g.tolist())
      """, run=True,
      traps=["Khác list Python: cắt list tạo bản sao, cắt ndarray tạo view."]),

    S("Phép toán vector hóa",
      "Phép toán giữa mảng và số, hoặc giữa hai mảng cùng kích thước, là <b>theo từng phần tử</b>: <code>a * b</code> là nhân từng phần tử, "
      "không phải nhân ma trận. Hàm toán học (<code>np.sin</code>, <code>np.log</code>…) áp lên cả mảng. Trong <code>%timeit</code>, <code>map</code> trông nhanh chỉ vì lazy.",
      """
      import numpy as np
      arr = np.array([[0, 1, 2], [3, 4, 5]])
      print(arr * 2); print(arr * arr); print(2 ** arr)
      """, run=True),

    S("Hình dạng, chuyển vị, axis",
      "<code>reshape</code> đổi shape (mặc định theo thứ tự hàng ‘C’; <code>order='F'</code> theo cột). <code>.T</code> chuyển vị. "
      "Các hàm tổng hợp (<code>sum</code>, <code>mean</code>, <code>max</code>…) nhận <code>axis</code>: <b>axis=0 đi dọc theo hàng → kết quả theo CỘT</b>; "
      "<b>axis=1 → kết quả theo HÀNG</b>; không có axis → một số. <code>a.sort()</code> sắp tại chỗ theo trục cuối.",
      """
      import numpy as np
      a = np.array([[4, 1, 2], [2, 2, 1], [1, 1, 4]])
      print(a.sum(axis=0), a.sum(axis=1), a.sum())
      print(np.arange(6).reshape(2, 3).T)
      print((a > 2).any(axis=1))
      """, run=True,
      traps=["Nhớ nhanh: axis=0 → còn lại số cột phần tử; axis=1 → còn lại số hàng phần tử."]),

    S("Ma trận, tích vô hướng và nhân ma trận",
      "Ma trận m×n có m hàng, n cột. <code>a.dot(b)</code> (hoặc <code>a @ b</code>) là tích vô hướng / nhân ma trận. "
      "Nhân bảng điểm (n×3) với vector trọng số (3) cho điểm trung bình có trọng số; nhân với <code>np.diag(...)</code> co giãn từng cột. "
      "Chia cột cho giá trị lớn nhất cột (<code>100 / g.max(axis=0)</code>) chuẩn hóa về thang 100.",
      """
      import numpy as np
      g = np.array([[79, 95, 60], [95, 60, 61]])
      print(g.dot([0.3, 0.3, 0.4]))
      print(g.dot(np.diag(100 / g.max(axis=0))).round())
      a = np.arange(5); print(a.dot(a))
      """, run=True),

    S("Ứng dụng: ma trận kề của đồ thị, ma trận thưa",
      "Danh sách cạnh (cặp tên) → <code>np.unique(..., return_inverse=True)</code> đổi tên thành chỉ số → gán 1 vào ma trận kề (đối xứng với đồ thị vô hướng). "
      "Mạng thực tế thường <b>thưa</b>: dùng <code>scipy.sparse</code> để tiết kiệm bộ nhớ.",
      """
      import numpy as np
      edges = np.array([['Amy', 'Frank'], ['Amy', 'Katy'], ['Emma', 'James']])
      names, idx = np.unique(edges, return_inverse=True)
      n = idx.max() + 1
      adj = np.zeros((n, n), dtype=int)
      adj[idx[::2], idx[1::2]] = 1
      adj[idx[1::2], idx[::2]] = 1
      print(names); print(adj)
      """, run=True),
]

# ------------------------------------------------------------------ BÀI 3
THEORY[3] = [
    S("Vì sao dùng pandas?",
      "pandas (Wes McKinney, 2008) xây trên NumPy, cung cấp <b>Series</b> (1 chiều có nhãn) và <b>DataFrame</b> (bảng, mỗi cột có thể là một kiểu). "
      "Trục có <b>nhãn</b> giúp tránh lệch dữ liệu (cột 2 là cân nặng hay cân nặng 2?), căn chỉnh khi ghép bảng, xử lý giá trị thiếu.",
      """
      import pandas as pd
      obj = pd.Series([4, 7, -5, 3], index=['d', 'b', 'a', 'c'])
      print(obj['a'], obj[['d', 'c']].tolist(), obj[obj > 0].index.tolist())
      print(obj.values, list(obj.index))
      """, run=True,
      traps=["Series có thể xem như một dict có thứ tự; đối tượng <code>Index</code> là <b>bất biến</b> (không gán <code>obj.index[2] = ...</code>)."]),

    S("Căn chỉnh theo nhãn và giá trị thiếu (NaN)",
      "Phép toán giữa các Series được thực hiện theo <b>nhãn</b>; nhãn chỉ có ở một phía cho <b>NaN</b>. <code>pd.isnull</code>/<code>notnull</code> kiểm tra thiếu. "
      "Một NaN khiến cột số nguyên chuyển thành float.",
      """
      import pandas as pd
      a = pd.Series({'Ohio': 20, 'Oregon': 15, 'Texas': 10})
      b = pd.Series({'Ohio': 20, 'Texas': 10, 'Utah': 18})
      print((a + b).sort_index())
      print(pd.isnull(a + b).tolist())
      """, run=True),

    S("DataFrame: chọn cột, chọn hàng, loc và iloc",
      "<code>frame['c1']</code> → Series; <code>frame[['c1', 'c3']]</code> → DataFrame. <code>loc</code> dùng <b>nhãn</b> và lát cắt <b>gồm cả hai đầu</b>; "
      "<code>iloc</code> dùng <b>vị trí</b> và loại trừ điểm cuối. Lọc bằng mặt nạ bool: <code>frame[frame['c1'] > 0]</code>. "
      "Thêm cột bằng Series sẽ căn theo nhãn; <code>del frame['c']</code> hoặc <code>drop</code> để bỏ.",
      """
      import numpy as np
      import pandas as pd
      frame = pd.DataFrame(np.arange(9).reshape(3, 3),
                           index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])
      print(frame.loc['r1':'r2', 'c1':'c2'].values.tolist())
      print(frame.iloc[:2, :2].values.tolist(), frame.iloc[1].tolist())
      print(frame[frame['c1'] > 0].index.tolist())
      """, run=True,
      traps=["<code>loc['a':'c']</code> GỒM 'c'; <code>iloc[0:2]</code> KHÔNG gồm vị trí 2.",
             "<code>drop</code>, <code>dropna</code>, <code>fillna</code>, <code>reindex</code> trả về đối tượng mới – nhớ gán lại."]),

    S("Giá trị thiếu: dropna và fillna",
      "<code>dropna()</code> bỏ hàng có NaN bất kỳ; <code>how='all'</code> chỉ bỏ hàng toàn NaN; <code>axis=1</code> xét cột. "
      "<code>fillna(0)</code> điền giá trị cố định; <code>fillna(df.mean())</code> điền trung bình từng cột.",
      """
      import numpy as np
      import pandas as pd
      d = pd.DataFrame([[1, 2, 3], [1, np.nan, np.nan], [np.nan, np.nan, np.nan], [np.nan, 4, 5]])
      print(d.dropna().shape, d.dropna(how='all').shape)
      print(d.fillna(d.mean()).round(2).values.tolist())
      """, run=True),

    S("apply, sắp xếp, xếp hạng, thống kê mô tả",
      "<code>frame.apply(f)</code> áp f cho từng <b>cột</b> (<code>axis=1</code>: từng hàng); áp theo từng ô dùng <code>DataFrame.map</code> (trước đây là <code>applymap</code>). "
      "<code>sort_values(by=...)</code>, <code>sort_index()</code>; <code>rank()</code> mặc định dùng hạng TRUNG BÌNH khi đồng hạng. "
      "<code>describe()</code>, <code>mean()</code>, <code>sum()</code>, <code>corr()</code>…",
      """
      import pandas as pd
      f = pd.DataFrame([[8, 3, 9], [2, 5, 0], [4, 4, 8]], columns=['c1', 'c2', 'c3'])
      print(f.apply(lambda x: x.max() - x.min()).tolist())
      print(f.rank(axis=1).values.tolist())
      print(f.sort_values(by='c1').index.tolist())
      """, run=True,
      traps=["<code>s.std()</code> của pandas chia cho <b>n−1</b> (ddof=1), còn <code>np.std</code> chia cho <b>n</b> (ddof=0)."]),

    S("Chỉ mục phân cấp (MultiIndex)",
      "Có thể có nhiều cấp chỉ mục. <code>s['b']</code> chọn nhóm cấp ngoài; <code>s[:, 'ii']</code> chọn theo cấp trong. "
      "<code>unstack()</code> đưa cấp trong lên cột; <code>stack()</code> làm ngược lại; <code>set_index([...])</code> dùng cột làm chỉ mục.",
      """
      import numpy as np
      import pandas as pd
      s = pd.Series(np.arange(6), index=[['a', 'a', 'a', 'b', 'b', 'b'], ['i', 'ii', 'iii'] * 2])
      print(s['b'].tolist(), s.unstack().values.tolist())
      """, run=True),

    S("Đọc/ghi dữ liệu: CSV, JSON, pickle, HDF5, SQL",
      "<code>read_csv</code> và <code>read_table</code> gần như giống nhau (khác dấu phân cách mặc định: phẩy / tab); hỗ trợ chỉ mục, suy luận kiểu, phân tích ngày giờ, đọc theo khối, bỏ dòng đầu/cuối. "
      "<code>to_csv(path)</code> để ghi. <b>JSON</b>: chuỗi dùng nháy KÉP, <code>null</code> thay cho None; <code>json.loads</code> (chuỗi → đối tượng), <code>json.dumps</code> (đối tượng → chuỗi); "
      "<code>pd.read_json</code>, <code>df.to_json</code>. Nhị phân: <code>to_pickle</code>/<code>read_pickle</code>, HDF5 (<code>HDFStore</code>, <code>read_hdf</code>). "
      "CSDL: <code>sqlite3</code>, <code>sqlalchemy</code>, <code>pd.read_sql</code>. HTML: <code>pd.read_html</code>.",
      """
      import io, json
      import pandas as pd
      df = pd.read_csv(io.StringIO("name,age\\nAmy,32\\nBob,28"), index_col=0)
      print(df.loc['Bob', 'age'])
      obj = json.loads('{"name": "Wes", "pet": null}')
      print(obj, json.dumps(obj))
      """, run=True,
      traps=["Chữ <code>s</code> trong <code>loads/dumps</code> là <i>string</i>; <code>load/dump</code> làm việc với file."]),

    S("Biến đổi và chuẩn hóa dữ liệu",
      "Khi các cột có đơn vị/thang đo khác nhau, khoảng cách bị cột lớn lấn át → cần chuẩn hóa. "
      "<b>Z-score</b>: (x − mean)/std (trung bình 0, độ lệch chuẩn 1, không bị chặn). <b>Min-max</b>: (x − min)/(max − min) ∈ [0, 1]. "
      "<b>Mean scaling</b>: x/mean; <b>trimmed mean</b>; <b>vector length</b>; <b>quantile normalization</b>. Biến đổi log để đưa dữ liệu lognormal về chuẩn. "
      "Dùng boxplot để xem nhanh phân bố và ngoại lai.",
      """
      import pandas as pd
      s = pd.Series([10, 20, 40])
      print(((s - s.min()) / (s.max() - s.min())).round(2).tolist())
      print(((s - s.mean()) / s.std()).round(2).tolist())
      """, run=True),
]

# ------------------------------------------------------------------ BÀI 4
THEORY[4] = [
    S("Mô hình học có giám sát và đặc trưng",
      "<b>Mô hình</b> mô tả quan hệ giữa các biến; mục tiêu: dùng dữ liệu đã có để dự đoán dữ liệu mới. <b>Phân loại</b> (nhãn danh định: spam hay không, giao dịch gian lận…) và "
      "<b>hồi quy</b> (giá trị liên tục/thứ tự: giá cổ phiếu, số người mua…). <b>Đặc trưng</b> (feature) có thể là boolean, số thực hoặc danh định. "
      "Đặc trưng danh định thường cần <b>mã hóa one-hot</b>; đặc trưng không liên quan nên loại bỏ.",
      """
      import pandas as pd
      print(pd.get_dummies(pd.Series(['Green', 'Red', 'Blue', 'Green']), dtype=int))
      """, run=True,
      traps=["Không mã hóa danh định thành 1, 2, 3 rồi coi như số liên tục – tạo thứ tự giả."]),

    S("Overfitting và underfitting",
      "Hiệu năng trên dữ liệu huấn luyện <b>không</b> phản ánh hiệu năng trên dữ liệu mới. <b>Overfitting</b>: khớp quá sát dữ liệu huấn luyện → "
      "<i>bias thấp, variance cao</i> (cách trị: thêm dữ liệu, giảm đặc trưng/độ phức tạp). <b>Underfitting</b>: không khớp nổi dữ liệu huấn luyện → "
      "<i>bias cao, variance thấp</i> (tăng đặc trưng/độ phức tạp). Đo hồi quy bằng <b>MSE</b>, <b>R²</b>; R² càng cao càng tốt (nhưng có thể âm trên dữ liệu mới).",
      traps=["Độ chính xác huấn luyện cao chưa phải là mô hình tốt."]),

    S("Chia dữ liệu: train / validation / test",
      "Dữ liệu lớn: chia ngẫu nhiên (vd. 2/3 huấn luyện, 1/3 kiểm tra), giữ tỷ lệ lớp tương tự (stratified). "
      "<b>Không dùng dữ liệu test để chỉnh tham số</b>: dùng ba tập — train (xây mô hình), validation (chọn tham số), test (đánh giá cuối). "
      "Dữ liệu nhỏ: <b>holdout lặp lại</b> (các tập test có thể chồng lấn) hoặc <b>k-fold cross-validation</b> (chia k phần bằng nhau, mỗi phần làm test đúng một lần, lấy trung bình). "
      "Chuẩn thực tế: <b>stratified 10-fold</b>, tốt hơn nữa là lặp lại. <b>Leave-one-out</b>: k = n (tận dụng dữ liệu tối đa, nhưng rất tốn kém).",
      """
      import numpy as np
      from sklearn.model_selection import KFold
      for train, test in KFold(n_splits=3).split(range(6)):
          print('train', train.tolist(), 'test', test.tolist())
      """, run=True,
      traps=["k-fold: các tập test KHÔNG chồng lấn; repeated holdout: có thể chồng lấn."]),

    S("Bootstrap và ước lượng 0.632",
      "Bootstrap <b>lấy mẫu CÓ hoàn lại</b> n mẫu từ n mẫu làm tập huấn luyện; các mẫu không được chọn làm tập test. "
      "Xác suất một mẫu KHÔNG được chọn là (1 − 1/n)ⁿ → e⁻¹ ≈ 0.368, nên tập huấn luyện chứa ≈ <b>63.2%</b> mẫu khác nhau. "
      "Lỗi test bị bi quan nên kết hợp: <code>err = 0.632·e_test + 0.368·e_train</code>. Hợp với dữ liệu rất nhỏ.",
      """
      n = 100
      print((1 - 1 / n) ** n, 1 - (1 - 1 / n) ** n)
      print(0.632 * 0.30 + 0.368 * 0.05)
      """, run=True),

    S("Ma trận nhầm lẫn và các thước đo phân loại",
      "Với ma trận nhầm lẫn (hàng = lớp thực, cột = lớp dự đoán) gồm TP, FN, FP, TN: "
      "<b>Accuracy</b> = (TP+TN)/tổng; <b>Precision</b> = TP/(TP+FP); <b>Recall = TPR = Sensitivity</b> = TP/(TP+FN); "
      "<b>FPR</b> = FP/(FP+TN); <b>Specificity</b> = TN/(FP+TN) = 1 − FPR; <b>F-measure</b> = 2·P·R/(P+R) (trung bình điều hòa).",
      """
      tp, fn, fp, tn = 20, 10, 30, 90
      print((tp + tn) / 150, tp / (tp + fp), tp / (tp + fn), fp / (fp + tn))
      from sklearn.metrics import confusion_matrix
      print(confusion_matrix([1, 1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, 1]))
      """, run=True,
      traps=["<code>confusion_matrix</code> của sklearn xếp lớp tăng dần (0 rồi 1) → [[TN, FP], [FN, TP]], khác bố cục trong slide.",
             "Accuracy dễ đánh lừa khi dữ liệu mất cân bằng (vd. 99.99% “không phải khủng bố”)."]),

    S("Chi phí, lift chart, ROC, AUC",
      "Các loại lỗi có <b>chi phí khác nhau</b> (bỏ sót bệnh ≠ báo nhầm). Phân loại nhạy chi phí: chọn lớp có <b>chi phí kỳ vọng nhỏ nhất</b> "
      "(vector xác suất · cột ma trận chi phí), không phải lớp xác suất cao nhất. "
      "<b>Lift chart</b>: trục x = cỡ mẫu (TP+FP)/N, trục y = TP. <b>ROC</b>: trục y = TPR, trục x = FPR; <b>AUC</b> = diện tích dưới ROC (0.5 = ngẫu nhiên, 1 = hoàn hảo). "
      "Đường cong ROC của hai phương pháp: các điểm trên bao lồi (convex hull) đều đạt được bằng cách kết hợp hai phương pháp theo xác suất.",
      """
      import numpy as np
      from sklearn.metrics import roc_auc_score
      p = np.array([0.4, 0.6]); cost = np.array([[0, 2], [1, 0]])
      print(p.dot(cost))                                     # chi phí kỳ vọng khi đoán P, N
      print(roc_auc_score([0, 0, 1, 1], [0.1, 0.6, 0.35, 0.8]))
      """, run=True),

    S("Kappa và đánh giá dự đoán số",
      "<b>Kappa</b> = (D_thực − D_ngẫu nhiên)/(D_hoàn hảo − D_ngẫu nhiên): đo mức cải thiện so với đoán ngẫu nhiên (1 = hoàn hảo, ≈ 0 = như ngẫu nhiên). "
      "D_ngẫu nhiên lấy từ ma trận kỳ vọng E<sub>ij</sub> = (tổng hàng i)(tổng cột j)/N. "
      "Dự đoán số: <b>MSE</b>, <b>RMSE</b>, <b>MAE</b> (ít nhạy ngoại lai hơn MSE), lỗi tương đối, hệ số tương quan. Tốt nhất xem nhiều thước đo.",
      """
      import numpy as np
      C = np.array([[88, 10, 2], [14, 40, 6], [18, 10, 12]])
      E = np.outer(C.sum(1), C.sum(0)) / C.sum()
      print(E.round(0).tolist())
      print(round((np.trace(C) - np.trace(E)) / (C.sum() - np.trace(E)), 3))
      """, run=True),
]

# ------------------------------------------------------------------ BÀI 5
THEORY[5] = [
    S("Kiến trúc Matplotlib",
      "Ba lớp: <b>Scripting</b> (<code>pyplot</code> – API kiểu MATLAB có trạng thái; bạn thường dùng lớp này; <code>pylab</code> đã lỗi thời), "
      "<b>Artist</b> (cái gì được vẽ: <code>Figure</code> – toàn hình, <code>Axes</code> – một biểu đồ con, <code>Axis</code> – một trục, <code>Line2D</code>, <code>Text</code>…), "
      "<b>Backend</b> (vẽ như thế nào: Tk/Qt… hoặc PDF/SVG…). Quy ước: <code>import matplotlib.pyplot as plt</code>.",
      traps=["<code>Axes</code> (một subplot) khác <code>Axis</code> (một trục)."]),

    S("Biểu đồ đường (line plot)",
      "<code>plt.plot(x, y, label='tên')</code> với x, y là dãy số; có thể gọi nhiều lần để vẽ nhiều đường. Trang trí: <code>plt.xlabel</code>, <code>plt.ylabel</code>, "
      "<code>plt.grid(True)</code>, <code>plt.legend()</code> (cần có để hiện chú giải), kết thúc bằng <code>plt.show()</code>. "
      "Dùng <code>np.linspace(0, 5, 100)</code> để có đường cong mượt.",
      """
      import numpy as np
      import matplotlib.pyplot as plt
      x = np.linspace(0, 5, 100)
      plt.plot(x, np.sin(np.pi * x / 2), label="y1")
      plt.plot(x, 1 / 2 * np.cos(np.pi * x / 3), label="y2")
      plt.xlabel("x"); plt.ylabel("y"); plt.grid(True); plt.legend()
      print(len(plt.gca().lines), "đường")
      # plt.show()  # mở cửa sổ biểu đồ khi chạy trên máy của bạn
      """, run=True,
      traps=["Chỉ đặt <code>label=</code> mà quên <code>plt.legend()</code> thì không có chú giải."]),

    S("Quỹ đạo viên đạn (ví dụ trong slide)",
      "Công thức vật lý: <code>x = u·cosθ·t</code>, <code>y = u·sinθ·t − ½·g·t²</code> với u = 100 m/s, g = 9.81 m/s², θ lần lượt 30°, 45°, 60°, 75°, t ∈ [0, 10]. "
      "Phải đổi độ → radian bằng <code>np.radians</code>.",
      """
      import numpy as np
      g, u = 9.81, 100
      t = np.linspace(0, 10, 100)
      for theta in [30, 45, 60, 75]:
          x = u * np.cos(np.radians(theta)) * t
          y = u * np.sin(np.radians(theta)) * t - 1 / 2 * g * t ** 2
          print(theta, round(x[-1], 1), round(y[-1], 1))
      """, run=True,
      traps=["<code>np.cos(30)</code> hiểu 30 là RADIAN."]),

    S("Biểu đồ phân tán (scatter) và biến thứ ba",
      "<code>plt.scatter(x, y)</code>; thêm <code>c=biến_thứ_ba</code> để tô màu từng điểm, <code>plt.colorbar()</code> cho thang màu "
      "(<code>cbar.ax.set_title(...)</code> đặt tiêu đề), <code>plt.set_cmap('jet')</code> hoặc <code>cmap=</code> chọn bảng màu. "
      "Ví dụ BMI = cân nặng (kg) / chiều cao (m)² từ file body.txt (dùng <code>np.loadtxt(..., delimiter=',', ndmin=2)</code>).",
      """
      import numpy as np
      table = np.loadtxt("body.txt", delimiter=",", ndmin=2)
      weight, height = table.T[0], table.T[1]
      bmi = weight / (height / 100) ** 2
      print(table.shape, round(bmi.min(), 1), round(bmi.max(), 1))
      """, run=True, cwd="Lec 5",
      traps=["<code>c</code> = dữ liệu màu, <code>cmap</code> = bảng màu."]),

    S("Heat map",
      "<code>plt.imshow(A)</code> hiển thị mảng 2D thành ảnh màu (hàng → trục dọc, cột → trục ngang); đi kèm <code>colorbar</code> và <code>set_cmap</code>. "
      "Ví dụ file temperature.txt (50×50): vị trí nóng nhất là nơi <code>argmax</code>.",
      """
      import numpy as np
      data = np.loadtxt("temperature.txt", delimiter=",")
      print(data.shape, data.min(), data.max())
      """, run=True, cwd="Lec 5"),

    S("Seaborn: biểu đồ thống kê trên nền Matplotlib + pandas",
      "<table class='t'><tr><th>Hàm</th><th>Dùng để</th></tr>"
      "<tr><td><code>lineplot</code></td><td>Quan hệ x–y; nếu x trùng nhau thì vẽ <b>trung bình</b> + vùng tin cậy</td></tr>"
      "<tr><td><code>scatterplot</code></td><td>Điểm phân tán; <code>hue</code> tô màu theo biến phân loại</td></tr>"
      "<tr><td><code>boxplot</code></td><td>Min, Q1, trung vị, Q3, max; ngoại lai ngoài 1.5·IQR</td></tr>"
      "<tr><td><code>violinplot</code></td><td>Như boxplot nhưng thêm hình dạng phân phối (KDE)</td></tr>"
      "<tr><td><code>swarmplot</code></td><td>Các điểm không chồng nhau theo biến phân loại</td></tr>"
      "<tr><td><code>barplot</code></td><td><b>Trung bình</b> của biến số theo nhóm + thanh sai số</td></tr>"
      "<tr><td><code>pointplot</code></td><td>Ước lượng điểm + khoảng tin cậy</td></tr>"
      "<tr><td><code>countplot</code></td><td><b>Đếm</b> số quan sát mỗi nhóm</td></tr>"
      "<tr><td><code>kdeplot</code></td><td>Ước lượng mật độ xác suất của biến liên tục</td></tr></table>"
      "Dữ liệu một biến → <b>univariate</b> (mô tả, tìm mẫu hình); hai biến → <b>bivariate</b> (tìm quan hệ). Cài đặt: <code>pip install seaborn</code>.",
      traps=["<code>barplot</code> KHÔNG đếm (đó là <code>countplot</code>).",
             "Code trong slide dùng API cũ (<code>distplot</code>, truyền x, y theo vị trí). Seaborn mới khuyên dùng <code>histplot</code>/<code>displot</code> và <code>x=...</code>, <code>y=...</code>."]),

    S("Boxplot: đọc như thế nào",
      "Hộp từ Q1 đến Q3 (khoảng IQR), vạch giữa là trung vị. Râu kéo tới giá trị xa nhất còn nằm trong <b>1.5·IQR</b> kể từ hộp; điểm ngoài là <b>ngoại lai</b>.",
      """
      import numpy as np
      a = np.array([1, 2, 3, 4, 5, 6, 100])
      q1, q3 = np.percentile(a, [25, 75]); iqr = q3 - q1
      print(q1, q3, iqr, 'rào trên =', q3 + 1.5 * iqr)
      print('ngoại lai:', a[a > q3 + 1.5 * iqr].tolist())
      """, run=True),
]

# ------------------------------------------------------------------ BÀI 6
THEORY[6] = [
    S("Định lý giới hạn trung tâm, SEM, khoảng tin cậy",
      "<b>CLT</b>: trung bình của n biến iid (kỳ vọng μ, độ lệch chuẩn σ) xấp xỉ chuẩn với kỳ vọng μ và độ lệch chuẩn <b>σ/√n</b>. "
      "<b>SEM</b> = SD/√n (luôn nhỏ hơn SD). <b>Khoảng tin cậy 95%</b> ≈ mean ± 1.96·SEM. <b>Z-score</b> z = (x − μ)/σ: không đơn vị, âm hoặc dương.",
      """
      import numpy as np
      x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
      sem = np.std(x) / np.sqrt(len(x))
      print(x.mean(), round(sem, 3), round(1.96 * sem, 3))
      print(round((1 / 12) ** 0.5 / 100 ** 0.5, 4))   # SD của trung bình 100 mẫu U[0,1]
      """, run=True,
      traps=["CLT nói về phân phối của TRUNG BÌNH MẪU, không phải của dữ liệu gốc."]),

    S("Tương quan",
      "Đo quan hệ <b>tuyến tính</b> giữa X, Y. <b>Pearson</b> (trên z-score) ∈ [−1, 1], <b>nhạy với ngoại lai</b>. <b>Spearman</b> dùng thứ hạng nên bền hơn. "
      "Tương quan <b>không hàm ý nhân quả</b>; muốn biết nguyên nhân cần thời gian, thí nghiệm ngẫu nhiên có đối chứng…",
      """
      import numpy as np
      friends = np.array([70, 65, 72, 63, 71, 64, 60, 64, 67])
      minutes = np.array([175, 170, 205, 120, 220, 130, 105, 145, 190])
      print(round(np.corrcoef(friends, minutes)[0, 1], 4))
      f2, m2 = np.append(friends, 1), np.append(minutes, 1000)
      print(round(np.corrcoef(f2, m2)[0, 1], 4))          # đảo dấu vì 1 ngoại lai
      """, run=True,
      traps=["Pearson r = 0 vẫn có thể có quan hệ phi tuyến (vd. y = x²)."]),

    S("PMF, CDF, PDF",
      "<b>PMF</b>: xác suất của từng giá trị rời rạc (histogram chuẩn hóa chia cho tổng). <b>CDF</b> F(x) = P(X ≤ x); P(a &lt; X ≤ b) = F(b) − F(a). "
      "Với biến liên tục dùng <b>PDF</b> (đạo hàm của CDF, tích phân bằng 1); giá trị PDF là <b>mật độ</b>, không phải xác suất.",
      """
      import numpy as np
      from scipy.stats import norm
      counts, _ = np.histogram([1, 2, 2, 3, 3, 3], bins=[1, 2, 3, 4])
      print(counts, (counts / counts.sum()).round(3))
      print(round(norm.pdf(0), 4), round(norm.cdf(0.5) - norm.cdf(-0.5), 4), round(norm.cdf(1.96) - norm.cdf(-1.96), 4))
      """, run=True),

    S("Phân phối chuẩn và các phân phối thường gặp",
      "X ~ N(μ, σ²); biến đổi tuyến tính aX + b ~ N(aμ + b, a²σ²); tổng hai chuẩn độc lập là chuẩn; <b>Z = (X − μ)/σ ~ N(0, 1)</b>. "
      "Ví dụ chiều cao nam giới Mỹ N(178, 59.4) (σ = √59.4 = 7.707). "
      "Các phân phối khác: <b>lognormal</b> (log X chuẩn), <b>mũ</b> (thời gian giữa các sự kiện, CCDF = e<sup>−λx</sup>), "
      "<b>Pareto</b> (luật lũy thừa: dân số thành phố, của cải). Mô hình hóa giúp nén dữ liệu, khử nhiễu, hiểu cơ chế và kiểm tra giả định của thuật toán.",
      """
      from scipy.stats import norm
      mu, sigma = 178, 59.4 ** 0.5
      print(round(norm.cdf(185.4, mu, sigma) - norm.cdf(177.8, mu, sigma), 4))
      """, run=True,
      traps=["Trong N(178, 59.4), 59.4 là PHƯƠNG SAI, còn scipy cần độ lệch chuẩn."]),

    S("Quy tắc xác suất, xác suất có điều kiện, độc lập",
      "<code>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</code>; <code>P(Aᶜ) = 1 − P(A)</code>. "
      "<b>Có điều kiện</b>: <code>P(A|B) = P(A ∩ B)/P(B)</code>. <b>Độc lập</b> khi <code>P(A ∩ B) = P(A)·P(B)</code> (⇔ P(A|B) = P(A)). "
      "<b>Xác suất toàn phần</b>: <code>P(A) = Σ P(A|Bᵢ)·P(Bᵢ)</code>. <b>Quy tắc chuỗi</b>: <code>P(x₁,x₂,x₃) = P(x₁|x₂,x₃)·P(x₂|x₃)·P(x₃)</code>.",
      """
      pe, p4, pboth = 3 / 6, 3 / 6, 1 / 6
      print(pboth / p4, pboth == pe * p4)          # P(chẵn | <4) và kiểm tra độc lập
      print(2 / 5 * 0.5 + 1 * 0.5)                 # xúc xắc gian lận: P(chẵn)
      """, run=True),

    S("Định lý Bayes và ngụy biện của công tố viên",
      "<code>P(B|A) = P(A|B)·P(B)/P(A)</code> (hậu nghiệm = khả năng × tiên nghiệm / hằng số chuẩn hóa). "
      "Ví dụ hộp xúc xắc (99% đều, 1% gian lận P(6) = 0.5): ra 666 thì P(gian lận) ≈ 0.21; ra 66666 thì ≈ 0.71. "
      "<b>Ngụy biện công tố viên</b>: P(khớp | vô tội) = 10⁻⁶ nhỏ nhưng nếu tiên nghiệm có tội chỉ 10⁻⁷ thì P(vô tội | khớp) ≈ 0.91.",
      """
      prior = 0.01
      for k in (3, 5):
          num = 0.5 ** k * prior
          print(k, 'lần 6 ->', round(num / (num + (1 / 6) ** k * (1 - prior)), 2))
      """, run=True,
      traps=["P(bằng chứng | vô tội) ≠ P(vô tội | bằng chứng)."]),

    S("Phân phối nhị thức",
      "Xác suất đúng k thành công trong n phép thử độc lập, mỗi phép có xác suất p: <code>C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ</code>; kỳ vọng np, phương sai np(1−p). "
      "“Ít nhất k” là tổng các PMF từ k đến n.",
      """
      from math import comb
      pmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)
      print(round(pmf(5, 10, 0.5), 4), round(sum(pmf(k, 10, 0.5) for k in range(5, 11)), 4))
      """, run=True),

    S("Kiểm định giả thuyết, p-value, sai lầm loại I/II, power",
      "<b>H0</b> (vd. đồng xu công bằng) và <b>H1</b>. <b>p-value</b> = P(kết quả cực đoan ít nhất như đã thấy | H0 đúng), "
      "<b>không phải</b> P(H0 đúng | dữ liệu). Ngưỡng thường 0.05/0.01 = tỷ lệ <b>sai lầm loại I</b> (bác bỏ H0 khi H0 đúng). "
      "<b>Sai lầm loại II</b>: không bác bỏ khi H0 sai; <b>power</b> = 1 − P(loại II), tăng khi hiệu ứng lớn và cỡ mẫu lớn. "
      "Kiểm định <b>hai phía</b> phổ biến hơn; quyết định một/hai phía <b>trước</b> khi thí nghiệm.",
      """
      from math import comb
      from scipy.stats import binom
      pmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)
      print('p-value 2 phía (9/10 ngửa):', round(2 * (pmf(9, 10, .5) + pmf(10, 10, .5)), 4))
      print('power (p=0.9):', round(binom.sf(7, 10, 0.9), 2), ' power (p=0.7):', round(binom.sf(7, 10, 0.7), 2))
      """, run=True),

    S("t-test, kiểm định nhiều lần và p-hacking",
      "<b>t-test</b> so sánh trung bình hai nhóm: <code>ttest_ind</code> cho hai mẫu <b>độc lập</b>; với mẫu <b>ghép cặp</b> (trước/sau trên cùng đối tượng) dùng "
      "<code>ttest_1samp(hiệu, 0)</code> hoặc <code>ttest_rel</code>. <b>Vấn đề kiểm định nhiều lần</b>: thử 10⁴ đồng xu công bằng, mỗi đồng 10 lần → kỳ vọng ≈ 10 đồng ra 10 ngửa. "
      "<b>p-hacking</b>: thử nhiều khoảng dữ liệu để p nhỏ. Cần hiệu chỉnh p-value hoặc làm thêm thí nghiệm.",
      """
      import numpy as np
      import scipy.stats as stat
      grades = np.array([[104, 107], [81, 82], [46, 48], [81, 84], [80, 80],
                         [91, 91], [57, 59], [72, 74], [78, 77], [90, 90]])
      print(round(stat.ttest_ind(grades[:, 1], grades[:, 0]).pvalue, 3))
      print(round(stat.ttest_1samp(grades[:, 1] - grades[:, 0], 0).pvalue, 4))
      print(round(10 ** 4 * 0.5 ** 10, 2))
      """, run=True,
      traps=["Chọn sai loại t-test (độc lập vs ghép cặp) có thể đảo ngược kết luận."]),
]

# ------------------------------------------------------------------ BÀI 7
THEORY[7] = [
    S("Âm thanh số",
      "Âm thanh số giống đồng hồ số: biểu diễn tín hiệu liên tục bằng dãy số rời rạc — các số đo <b>áp suất sóng âm</b> tại những thời điểm xác định. "
      "<b>Tần số lấy mẫu</b> là số lần đo mỗi giây; càng cao thì càng ghi được âm cao (tối đa fs/2). CD: <b>44 100 Hz</b>, <b>16 bit</b>/mẫu.",
      """
      fs, n_frames, channels, bits = 44100, 88200, 2, 16
      print('thời lượng (s):', n_frames / fs)
      print('dung lượng (byte):', n_frames * channels * bits // 8)
      print('tần số tối đa (Hz):', fs / 2)
      """, run=True,
      traps=["Số bit/mẫu (độ chính xác biên độ) ≠ tần số lấy mẫu (độ phân giải thời gian)."]),

    S("Lưu trữ: WAV và MP3",
      "<b>WAV</b>: header ghi tần số lấy mẫu, độ sâu bit, số kênh; sau đó là mẫu thô, với stereo các đoạn ngắn của từng kênh xen kẽ nhau. "
      "<b>MP3</b>: nén tâm lý âm học (psychoacoustic), không lưu dãy mẫu trực tiếp; cần codec để giải mã."),

    S("Xử lý âm thanh bằng Python (audiolab)",
      "Python có rất ít chức năng âm thanh dựng sẵn nên cần thư viện ngoài. <b>audiolab</b>: giao diện giống MATLAB (<code>wavread</code>), hoặc đối tượng <code>Sndfile</code> "
      "(<code>f.samplerate, f.channels, f.nframes, f.read_frames(n)</code>); đọc/ghi wav, aiff, ogg, flac…; phát bằng <code>play(data, fs=...)</code> (mặc định 44100). "
      "Mảng đọc được có shape <b>(số frame, số kênh)</b>; mẫu float phải nằm trong <b>[−1, 1]</b> (ngoài khoảng bị cắt).",
      """
      import numpy as np
      noise = 2 * np.random.random_sample((2, 48000)) - 1    # 1 giây nhiễu stereo ở 48 kHz
      print(noise.shape, bool(-1 <= noise.min()), bool(noise.max() < 1))
      data = np.array([[0.5, -0.5], [0.5, 0.5], [-0.5, 0.5], [0.5, 0.5]])
      print(np.sqrt(np.mean(data[:, 0] ** 2)))               # RMS = căn của trung bình bình phương
      """, run=True,
      traps=["<code>np.random.random_sample(2, 48000)</code> (trong slide) là lỗi: phải truyền một tuple <code>(2, 48000)</code>."]),

    S("Ảnh là ma trận",
      "Ảnh xám là lưới các giá trị cường độ; thường 1 byte/điểm: <b>0 = đen, 255 = trắng</b>. Có thể xem ảnh như hàm f(x, y) → cường độ. "
      "Thư viện: NumPy (ảnh = ma trận), SciPy (<code>scipy.ndimage</code>), scikit-image, OpenCV (cấp cao hơn – ít kiểm soát hơn), Pillow. "
      "Với mảng NumPy, shape = <b>(cao, rộng)</b> tức (hàng, cột).",
      """
      import numpy as np
      img = np.zeros((4, 6), dtype=np.uint8)
      img[1:3, 2:5] = 255
      print(img.shape); print(img)
      """, run=True),

    S("Phép toán điểm (point operations)",
      "Giá trị mới chỉ phụ thuộc giá trị điểm ảnh đó: đảo <code>255 − x</code>; tối <code>x − 128</code>; sáng <code>x + 128</code>; giảm tương phản <code>x / 2</code>; "
      "tăng tương phản <code>x · 2</code>; phi tuyến <code>((x/255)^γ)·255</code>. Phải <b>cắt về [0, 255]</b>.",
      """
      import numpy as np
      img = np.array([100, 200, 250], dtype=np.uint8)
      print(img + 10, 255 - img)                              # uint8 tràn vòng!
      wide = img.astype(int)
      print(np.clip(wide + 10, 0, 255))
      """, run=True,
      traps=["<code>uint8</code> tràn vòng modulo 256 (250 + 10 = 4), không bão hòa ở 255. Đổi sang int/float rồi <code>np.clip</code>."]),

    S("Phép toán lân cận và tích chập",
      "Giá trị mới phụ thuộc vùng lân cận (3×3, 5×5, 7×7…). Tổng quát hóa thành <b>tích chập</b> R = I * K: lật kernel, trượt qua ảnh, nhân–cộng. "
      "Quy tắc kernel: kích thước <b>lẻ</b>; tổng = 1 → giữ độ sáng, &gt; 1 → sáng hơn, &lt; 1 → tối hơn. "
      "Bộ lọc trung bình (box) làm mờ; Sobel [[1,0,−1],[2,0,−2],[1,0,−1]] tìm cạnh <b>đứng</b> (chuyển vị cho cạnh ngang).",
      """
      import numpy as np
      from scipy.ndimage import convolve, correlate
      patch = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
      k = np.array([[1, 0, -1], [2, 0, -2], [1, 0, -1]])
      print('convolve:', convolve(patch, k)[1, 1], ' correlate:', correlate(patch, k)[1, 1])
      flat = np.full((5, 5), 100.0)
      print(correlate(flat, np.ones((3, 3)))[2, 2], correlate(flat, np.ones((3, 3)) / 9)[2, 2].round(3))
      """, run=True,
      traps=["Convolve lật kernel; correlate thì không. Với kernel không đối xứng, hai kết quả trái dấu."]),

    S("Làm sắc nét ảnh",
      "Ảnh mờ (làm trơn) bằng box filter. Ảnh gốc − ảnh mờ = phần “chi tiết sắc”. Vì “sắc + mờ = gốc”, tăng cường chi tiết: "
      "<b>gốc + (gốc − mờ) = 2·gốc − mờ</b> → kernel <code>2·identity − box</code> (tổng bằng 1 nên không đổi độ sáng).",
      """
      import numpy as np
      identity = np.zeros((3, 3)); identity[1, 1] = 1
      box = np.ones((3, 3)) / 9
      sharpen = 2 * identity - box
      print(sharpen.round(3)); print(sharpen.sum().round(3))
      """, run=True),
]
