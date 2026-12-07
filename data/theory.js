// FILE SINH TỰ ĐỘNG bởi tools/build_data.py (từ tools/theory_src.py) — đừng sửa tay
window.THEORY = {
 "1": [
  {
   "h": "Khoa học dữ liệu và vai trò của Python",
   "p": "<b>Data Science</b> dùng khoa học máy tính, thống kê, học máy, trực quan hóa và tương tác người–máy để <b>thu thập, làm sạch, tích hợp, phân tích, trực quan hóa</b> dữ liệu nhằm tạo ra <b>sản phẩm dữ liệu</b> (“Turn data into data products”). Quy trình điển hình: <i>làm sạch → khám phá → dựng mô hình giả thuyết → đánh giá/diễn giải → khai thác ở quy mô lớn</i>.<br>Python (Guido van Rossum, đầu thập niên 90) là ngôn ngữ kịch bản <b>không cần biên dịch</b>: trình thông dịch chạy từng dòng; hàm phải được định nghĩa trước khi gọi. Các module cốt lõi cho dữ liệu: <b>NumPy, pandas, Matplotlib, SciPy</b>.",
   "traps": [
    "Python 2 và 3 khác nhau: <code>print</code> là câu lệnh (Py2) hay hàm (Py3); <code>7/2</code> = 3 (Py2) hay 3.5 (Py3); <code>range</code>, <code>keys()</code>, <code>map</code>… trả về list (Py2) hay iterator/view (Py3)."
   ]
  },
  {
   "h": "Định dạng: thụt lề thay cho dấu ngoặc nhọn",
   "p": "Khối lệnh được xác định bằng <b>thụt lề</b>; dấu <code>:</code> mở khối mới (<code>def</code>, <code>if</code>, <code>for</code>, <code>while</code>). Chú thích bắt đầu bằng <code>#</code>. Khoảng trắng bên trong ngoặc <code>()</code>, <code>[]</code> được bỏ qua nên có thể xuống dòng tự do.",
   "traps": [
    "Thụt lề sai là lỗi cú pháp/logic: một lệnh thụt thiếu/thừa có thể nằm trong hoặc ngoài vòng lặp."
   ],
   "code": "for i in [1, 2]:\n    # dòng đầu của khối \"for i\"\n    for j in [1, 2]:\n        print(i, j, i + j)   # thuộc khối \"for j\"\nprint(\"done looping\")        # ra khỏi vòng lặp",
   "out": "1 1 2\n1 2 3\n2 1 3\n2 2 4\ndone looping"
  },
  {
   "h": "Biến, đối tượng và tham chiếu",
   "p": "Biến được tạo khi gán lần đầu, <b>không khai báo kiểu</b>; kiểu gắn với <b>đối tượng</b> chứ không gắn với biến. <b>Phép gán tạo tham chiếu, không tạo bản sao</b>: <code>Y = X</code> khiến hai tên cùng trỏ một đối tượng. Gán nhiều tên cùng lúc: <code>x, y = 2, 3</code>; hoán đổi: <code>x, y = y, x</code>; chuỗi: <code>x = y = z = 3</code>.",
   "traps": [
    "Truy cập một tên chưa từng được gán gây <code>NameError</code>.",
    "<code>==</code> so sánh <b>giá trị</b>, <code>is</code> so sánh <b>danh tính</b> (cùng đối tượng)."
   ],
   "code": "X = [1, 3, 5]\nY = X            # cùng một list\nZ = X[:]         # bản sao\nX[0] = 2\nprint(Y, Z)\nprint(Y is X, Z is X, Z == [1, 3, 5])",
   "out": "[2, 3, 5] [1, 3, 5]\nTrue False True"
  },
  {
   "h": "Số học và chuỗi",
   "p": "Kiểu số: <code>int</code>, <code>float</code>, <code>complex</code>. Python 3: <code>/</code> luôn cho số thực, <code>//</code> chia nguyên (làm tròn xuống), <code>%</code> lấy dư, <code>**</code> lũy thừa. Chuỗi đặt trong nháy đơn hoặc kép; nháy ba cho chuỗi nhiều dòng; <b>chuỗi thô</b> <code>r\"\\t\"</code> giữ nguyên dấu gạch chéo. Chuỗi có thể <b>cắt lát</b> nhưng là <b>bất biến</b>; nối bằng <code>+</code>, lặp bằng <code>*</code>.",
   "traps": [
    "<code>s[:2] = 'AB'</code> gây <code>TypeError</code>: phải tạo chuỗi mới <code>'AB' + s[2:]</code>.",
    "<code>round(2.5) = 2</code>, <code>round(3.5) = 4</code> (làm tròn về số chẵn)."
   ],
   "code": "print(7 / 2, 7 // 2, -7 // 2, 7 % 3, 2 ** 5)\ns = 'abcdefg'\nprint(s[:2], s[-3:], 'Py' 'thon', 3 * 'un')",
   "out": "3.5 3 -4 1 32\nab efg Python ununun"
  },
  {
   "h": "List, tuple, dict",
   "p": "<b>List</b> khả biến, có thứ tự. <b>Tuple</b> bất biến — được tạo bởi <b>dấu phẩy</b>: <code>(1,)</code> là tuple, <code>(1)</code> chỉ là số 1. <b>Dict</b> ánh xạ khóa duy nhất → giá trị; <code>in</code> kiểm tra KHÓA; <code>get(k, mặc_định)</code> tránh <code>KeyError</code>. Cắt lát <code>x[a:b]</code> lấy từ a đến <b>b−1</b>; chỉ số âm đếm từ cuối; <code>x[:]</code> là bản sao.",
   "traps": [
    "<code>append</code> thêm NGUYÊN đối số làm 1 phần tử; <code>extend</code> thêm từng phần tử.",
    "Python 3: <code>d.keys()</code> không truy cập được bằng chỉ số (<code>keys()[0]</code> lỗi)."
   ],
   "code": "x = list(range(10))\nprint(x[1:5], x[-3:], x[::3])\nli = [1, 2]\nli.append([3, 4]); li.extend([5, 6])\nprint(li)\ngrades = {\"Joel\": 80, \"Tim\": 95}\nprint(grades.get(\"Kate\", 0), \"Joel\" in grades, 80 in grades.values())",
   "out": "[1, 2, 3, 4] [7, 8, 9] [0, 3, 6, 9]\n[1, 2, [3, 4], 5, 6]\n0 True True"
  },
  {
   "h": "Điều khiển luồng và “tính đúng–sai” (truthiness)",
   "p": "<code>if / elif / else</code>, <code>while</code>, <code>for</code>; <code>break</code> thoát hẳn, <code>continue</code> sang lần lặp kế, <code>pass</code> là câu lệnh rỗng. <code>try / except</code> bắt ngoại lệ. Các giá trị được coi là <b>False</b>: <code>0, 0.0, [], (), '', {}, None, False</code>; hầu hết giá trị khác là True. <code>any</code> = có ít nhất một phần tử đúng; <code>all</code> = mọi phần tử đúng.",
   "traps": [
    "<code>all([])</code> là True, <code>any([])</code> là False. Chuỗi <code>'False'</code> không rỗng nên là True.",
    "<code>and</code>/<code>or</code> trả về một trong hai TOÁN HẠNG, không nhất thiết là bool."
   ],
   "code": "print(bool('False'), bool([]), bool([0]), any([]), all([]))\nprint(0 or 'a', '' and 'b')\ntry:\n    print(0 / 0)\nexcept ZeroDivisionError:\n    print(\"cannot divide by zero\")",
   "out": "True False True False True\na \ncannot divide by zero"
  },
  {
   "h": "Hàm, lambda, *args/**kwargs, sắp xếp",
   "p": "Hàm định nghĩa bằng <code>def</code>, có thể có giá trị mặc định và đối số đặt tên. Hàm là đối tượng (truyền như đối số được). <code>lambda</code> tạo hàm vô danh ngắn. <code>*args</code> gom đối số vị trí thành <b>tuple</b>, <code>**kwargs</code> gom đối số đặt tên thành <b>dict</b>. <code>sorted(x)</code> trả list mới; <code>x.sort()</code> sắp tại chỗ và trả về <code>None</code>.",
   "traps": [
    "Không dùng list/dict rỗng làm giá trị mặc định (<code>def f(x, lst=[])</code>): nó được dùng chung giữa các lần gọi."
   ],
   "code": "def subtract(a=0, b=0):\n    return a - b\nprint(subtract(10, 5), subtract(b=5))\n\ndef magic(*args, **kwargs):\n    print(args, kwargs)\nmagic(1, 2, key=\"word\")\n\npairs = [(2, 'two'), (3, 'three'), (1, 'one')]\npairs.sort(key=lambda p: p[0])\nprint(pairs)",
   "out": "5 -5\n(1, 2) {'key': 'word'}\n[(1, 'one'), (2, 'two'), (3, 'three')]"
  },
  {
   "h": "List comprehension, map / filter / reduce, zip",
   "p": "<code>[biểu_thức for x in … if điều_kiện]</code> tạo list gọn. <code>map</code>, <code>filter</code>, <code>zip</code> là hàm dựng sẵn trả về <b>iterator</b> (dùng một lần; bọc <code>list(...)</code> để xem). <code>reduce</code> nằm trong <code>functools</code>. <code>zip(*bảng)</code> “chuyển vị” một bảng (giải nén đối số).",
   "traps": [
    "Iterator của <code>map</code> cạn sau lần duyệt đầu: <code>list(m)</code> lần hai ra list rỗng."
   ],
   "code": "from functools import reduce\nprint([x * x for x in range(5) if x % 2 == 0])\nprint(list(map(lambda x: x * 2, range(4))), list(filter(lambda x: x % 2 == 0, range(5))))\nprint(reduce(lambda x, y: x * y, [1, 2, 3, 4]))\nnames, grades = zip(*[['James', 100], ['Tom', 90]])\nprint(names, grades)",
   "out": "[0, 4, 16]\n[0, 2, 4, 6] [0, 2, 4]\n24\n('James', 'Tom') (100, 90)"
  }
 ],
 "2": [
  {
   "h": "Vì sao dùng NumPy?",
   "p": "NumPy (Numerical Python) cung cấp <b>ndarray</b> nhiều chiều, các hàm toán học chạy trên toàn mảng mà không cần vòng lặp, công cụ đọc/ghi mảng và đại số tuyến tính. Mảng chứa dữ liệu <b>đồng nhất kiểu</b>, có <code>shape</code> và <code>dtype</code>; tính toán <b>vector hóa</b> nhanh hơn vòng <code>for</code> hàng trăm lần.",
   "traps": [
    "Trộn kiểu sẽ bị ép về một kiểu: <code>np.array([1, 2.5, True])</code> toàn float."
   ],
   "code": "import numpy as np\ng = np.array([[79, 95, 60], [95, 60, 61], [99, 67, 84]])\nprint(g.ndim, g.shape, g.size)\nprint(g[0, 2], g[2], g[:, 0], g[:2, :2])",
   "out": "2 (3, 3) 9\n60 [99 67 84] [79 95 99] [[79 95]\n [95 60]]"
  },
  {
   "h": "Tạo mảng",
   "p": "<code>np.array</code>, <code>np.zeros</code>, <code>np.ones</code>, <code>np.eye</code>, <code>np.arange</code>, <code>np.random</code>… <code>arange(start, stop, step)</code> giống <code>range</code> (loại trừ stop, dùng bước); <code>linspace(start, stop, n)</code> gồm cả stop và dùng số điểm. Đổi kiểu bằng <code>astype</code> (từ float sang int là CẮT bỏ phần thập phân).",
   "traps": [
    "<code>np.arange(0, 5, 0.5)</code> có 10 phần tử, <code>np.linspace(0, 5, 11)</code> có 11."
   ],
   "code": "import numpy as np\nprint(np.arange(0, 10, 2), np.linspace(0, 1, 5), np.eye(2))\nprint(np.array([1.9, -1.9]).astype(int))",
   "out": "[0 2 4 6 8] [0.   0.25 0.5  0.75 1.  ] [[1. 0.]\n [0. 1.]]\n[ 1 -1]"
  },
  {
   "h": "Chỉ mục, lát cắt và view / copy",
   "p": "Lát cắt cơ bản <code>a[1:4]</code> là <b>view</b> (dùng chung bộ nhớ). Chỉ mục bằng danh sách hoặc mảng bool (fancy indexing) cho <b>bản sao</b>. <code>a[[0, 2], [0, 2]]</code> ghép cặp chỉ số; khối con cần <code>np.ix_</code>. Mặt nạ bool lọc/gán có điều kiện; <code>.copy()</code> để tạo bản sao.",
   "traps": [
    "Khác list Python: cắt list tạo bản sao, cắt ndarray tạo view."
   ],
   "code": "import numpy as np\na = np.arange(6)\nb = a[1:4]; b[0] = 100          # view -> a đổi theo\nprint(a)\ng = np.arange(9).reshape(3, 3)\nprint(g[[0, 2], [0, 2]], g[np.ix_([0, 2], [0, 2])].tolist())\ng[g > 5] = 0\nprint(g.tolist())",
   "out": "[  0 100   2   3   4   5]\n[0 8] [[0, 2], [6, 8]]\n[[0, 1, 2], [3, 4, 5], [0, 0, 0]]"
  },
  {
   "h": "Phép toán vector hóa",
   "p": "Phép toán giữa mảng và số, hoặc giữa hai mảng cùng kích thước, là <b>theo từng phần tử</b>: <code>a * b</code> là nhân từng phần tử, không phải nhân ma trận. Hàm toán học (<code>np.sin</code>, <code>np.log</code>…) áp lên cả mảng. Trong <code>%timeit</code>, <code>map</code> trông nhanh chỉ vì lazy.",
   "traps": [],
   "code": "import numpy as np\narr = np.array([[0, 1, 2], [3, 4, 5]])\nprint(arr * 2); print(arr * arr); print(2 ** arr)",
   "out": "[[ 0  2  4]\n [ 6  8 10]]\n[[ 0  1  4]\n [ 9 16 25]]\n[[ 1  2  4]\n [ 8 16 32]]"
  },
  {
   "h": "Hình dạng, chuyển vị, axis",
   "p": "<code>reshape</code> đổi shape (mặc định theo thứ tự hàng ‘C’; <code>order='F'</code> theo cột). <code>.T</code> chuyển vị. Các hàm tổng hợp (<code>sum</code>, <code>mean</code>, <code>max</code>…) nhận <code>axis</code>: <b>axis=0 đi dọc theo hàng → kết quả theo CỘT</b>; <b>axis=1 → kết quả theo HÀNG</b>; không có axis → một số. <code>a.sort()</code> sắp tại chỗ theo trục cuối.",
   "traps": [
    "Nhớ nhanh: axis=0 → còn lại số cột phần tử; axis=1 → còn lại số hàng phần tử."
   ],
   "code": "import numpy as np\na = np.array([[4, 1, 2], [2, 2, 1], [1, 1, 4]])\nprint(a.sum(axis=0), a.sum(axis=1), a.sum())\nprint(np.arange(6).reshape(2, 3).T)\nprint((a > 2).any(axis=1))",
   "out": "[7 4 7] [7 5 6] 18\n[[0 3]\n [1 4]\n [2 5]]\n[ True False  True]"
  },
  {
   "h": "Ma trận, tích vô hướng và nhân ma trận",
   "p": "Ma trận m×n có m hàng, n cột. <code>a.dot(b)</code> (hoặc <code>a @ b</code>) là tích vô hướng / nhân ma trận. Nhân bảng điểm (n×3) với vector trọng số (3) cho điểm trung bình có trọng số; nhân với <code>np.diag(...)</code> co giãn từng cột. Chia cột cho giá trị lớn nhất cột (<code>100 / g.max(axis=0)</code>) chuẩn hóa về thang 100.",
   "traps": [],
   "code": "import numpy as np\ng = np.array([[79, 95, 60], [95, 60, 61]])\nprint(g.dot([0.3, 0.3, 0.4]))\nprint(g.dot(np.diag(100 / g.max(axis=0))).round())\na = np.arange(5); print(a.dot(a))",
   "out": "[76.2 70.9]\n[[ 83. 100.  98.]\n [100.  63. 100.]]\n30"
  },
  {
   "h": "Ứng dụng: ma trận kề của đồ thị, ma trận thưa",
   "p": "Danh sách cạnh (cặp tên) → <code>np.unique(..., return_inverse=True)</code> đổi tên thành chỉ số → gán 1 vào ma trận kề (đối xứng với đồ thị vô hướng). Mạng thực tế thường <b>thưa</b>: dùng <code>scipy.sparse</code> để tiết kiệm bộ nhớ.",
   "traps": [],
   "code": "import numpy as np\nedges = np.array([['Amy', 'Frank'], ['Amy', 'Katy'], ['Emma', 'James']])\nnames, idx = np.unique(edges, return_inverse=True)\nn = idx.max() + 1\nadj = np.zeros((n, n), dtype=int)\nadj[idx[::2], idx[1::2]] = 1\nadj[idx[1::2], idx[::2]] = 1\nprint(names); print(adj)",
   "out": "['Amy' 'Emma' 'Frank' 'James' 'Katy']\n[[1 1 0 0 0]\n [1 0 0 0 0]\n [0 0 0 0 1]\n [0 0 0 0 1]\n [0 0 1 1 0]]"
  }
 ],
 "3": [
  {
   "h": "Vì sao dùng pandas?",
   "p": "pandas (Wes McKinney, 2008) xây trên NumPy, cung cấp <b>Series</b> (1 chiều có nhãn) và <b>DataFrame</b> (bảng, mỗi cột có thể là một kiểu). Trục có <b>nhãn</b> giúp tránh lệch dữ liệu (cột 2 là cân nặng hay cân nặng 2?), căn chỉnh khi ghép bảng, xử lý giá trị thiếu.",
   "traps": [
    "Series có thể xem như một dict có thứ tự; đối tượng <code>Index</code> là <b>bất biến</b> (không gán <code>obj.index[2] = ...</code>)."
   ],
   "code": "import pandas as pd\nobj = pd.Series([4, 7, -5, 3], index=['d', 'b', 'a', 'c'])\nprint(obj['a'], obj[['d', 'c']].tolist(), obj[obj > 0].index.tolist())\nprint(obj.values, list(obj.index))",
   "out": "-5 [4, 3] ['d', 'b', 'c']\n[ 4  7 -5  3] ['d', 'b', 'a', 'c']"
  },
  {
   "h": "Căn chỉnh theo nhãn và giá trị thiếu (NaN)",
   "p": "Phép toán giữa các Series được thực hiện theo <b>nhãn</b>; nhãn chỉ có ở một phía cho <b>NaN</b>. <code>pd.isnull</code>/<code>notnull</code> kiểm tra thiếu. Một NaN khiến cột số nguyên chuyển thành float.",
   "traps": [],
   "code": "import pandas as pd\na = pd.Series({'Ohio': 20, 'Oregon': 15, 'Texas': 10})\nb = pd.Series({'Ohio': 20, 'Texas': 10, 'Utah': 18})\nprint((a + b).sort_index())\nprint(pd.isnull(a + b).tolist())",
   "out": "Ohio      40.0\nOregon     NaN\nTexas     20.0\nUtah       NaN\ndtype: float64\n[False, True, False, True]"
  },
  {
   "h": "DataFrame: chọn cột, chọn hàng, loc và iloc",
   "p": "<code>frame['c1']</code> → Series; <code>frame[['c1', 'c3']]</code> → DataFrame. <code>loc</code> dùng <b>nhãn</b> và lát cắt <b>gồm cả hai đầu</b>; <code>iloc</code> dùng <b>vị trí</b> và loại trừ điểm cuối. Lọc bằng mặt nạ bool: <code>frame[frame['c1'] > 0]</code>. Thêm cột bằng Series sẽ căn theo nhãn; <code>del frame['c']</code> hoặc <code>drop</code> để bỏ.",
   "traps": [
    "<code>loc['a':'c']</code> GỒM 'c'; <code>iloc[0:2]</code> KHÔNG gồm vị trí 2.",
    "<code>drop</code>, <code>dropna</code>, <code>fillna</code>, <code>reindex</code> trả về đối tượng mới – nhớ gán lại."
   ],
   "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\nprint(frame.loc['r1':'r2', 'c1':'c2'].values.tolist())\nprint(frame.iloc[:2, :2].values.tolist(), frame.iloc[1].tolist())\nprint(frame[frame['c1'] > 0].index.tolist())",
   "out": "[[0, 1], [3, 4]]\n[[0, 1], [3, 4]] [3, 4, 5]\n['r2', 'r3']"
  },
  {
   "h": "Giá trị thiếu: dropna và fillna",
   "p": "<code>dropna()</code> bỏ hàng có NaN bất kỳ; <code>how='all'</code> chỉ bỏ hàng toàn NaN; <code>axis=1</code> xét cột. <code>fillna(0)</code> điền giá trị cố định; <code>fillna(df.mean())</code> điền trung bình từng cột.",
   "traps": [],
   "code": "import numpy as np\nimport pandas as pd\nd = pd.DataFrame([[1, 2, 3], [1, np.nan, np.nan], [np.nan, np.nan, np.nan], [np.nan, 4, 5]])\nprint(d.dropna().shape, d.dropna(how='all').shape)\nprint(d.fillna(d.mean()).round(2).values.tolist())",
   "out": "(1, 3) (3, 3)\n[[1.0, 2.0, 3.0], [1.0, 3.0, 4.0], [1.0, 3.0, 4.0], [1.0, 4.0, 5.0]]"
  },
  {
   "h": "apply, sắp xếp, xếp hạng, thống kê mô tả",
   "p": "<code>frame.apply(f)</code> áp f cho từng <b>cột</b> (<code>axis=1</code>: từng hàng); áp theo từng ô dùng <code>DataFrame.map</code> (trước đây là <code>applymap</code>). <code>sort_values(by=...)</code>, <code>sort_index()</code>; <code>rank()</code> mặc định dùng hạng TRUNG BÌNH khi đồng hạng. <code>describe()</code>, <code>mean()</code>, <code>sum()</code>, <code>corr()</code>…",
   "traps": [
    "<code>s.std()</code> của pandas chia cho <b>n−1</b> (ddof=1), còn <code>np.std</code> chia cho <b>n</b> (ddof=0)."
   ],
   "code": "import pandas as pd\nf = pd.DataFrame([[8, 3, 9], [2, 5, 0], [4, 4, 8]], columns=['c1', 'c2', 'c3'])\nprint(f.apply(lambda x: x.max() - x.min()).tolist())\nprint(f.rank(axis=1).values.tolist())\nprint(f.sort_values(by='c1').index.tolist())",
   "out": "[6, 2, 9]\n[[2.0, 1.0, 3.0], [2.0, 3.0, 1.0], [1.5, 1.5, 3.0]]\n[1, 2, 0]"
  },
  {
   "h": "Chỉ mục phân cấp (MultiIndex)",
   "p": "Có thể có nhiều cấp chỉ mục. <code>s['b']</code> chọn nhóm cấp ngoài; <code>s[:, 'ii']</code> chọn theo cấp trong. <code>unstack()</code> đưa cấp trong lên cột; <code>stack()</code> làm ngược lại; <code>set_index([...])</code> dùng cột làm chỉ mục.",
   "traps": [],
   "code": "import numpy as np\nimport pandas as pd\ns = pd.Series(np.arange(6), index=[['a', 'a', 'a', 'b', 'b', 'b'], ['i', 'ii', 'iii'] * 2])\nprint(s['b'].tolist(), s.unstack().values.tolist())",
   "out": "[3, 4, 5] [[0, 1, 2], [3, 4, 5]]"
  },
  {
   "h": "Đọc/ghi dữ liệu: CSV, JSON, pickle, HDF5, SQL",
   "p": "<code>read_csv</code> và <code>read_table</code> gần như giống nhau (khác dấu phân cách mặc định: phẩy / tab); hỗ trợ chỉ mục, suy luận kiểu, phân tích ngày giờ, đọc theo khối, bỏ dòng đầu/cuối. <code>to_csv(path)</code> để ghi. <b>JSON</b>: chuỗi dùng nháy KÉP, <code>null</code> thay cho None; <code>json.loads</code> (chuỗi → đối tượng), <code>json.dumps</code> (đối tượng → chuỗi); <code>pd.read_json</code>, <code>df.to_json</code>. Nhị phân: <code>to_pickle</code>/<code>read_pickle</code>, HDF5 (<code>HDFStore</code>, <code>read_hdf</code>). CSDL: <code>sqlite3</code>, <code>sqlalchemy</code>, <code>pd.read_sql</code>. HTML: <code>pd.read_html</code>.",
   "traps": [
    "Chữ <code>s</code> trong <code>loads/dumps</code> là <i>string</i>; <code>load/dump</code> làm việc với file."
   ],
   "code": "import io, json\nimport pandas as pd\ndf = pd.read_csv(io.StringIO(\"name,age\\nAmy,32\\nBob,28\"), index_col=0)\nprint(df.loc['Bob', 'age'])\nobj = json.loads('{\"name\": \"Wes\", \"pet\": null}')\nprint(obj, json.dumps(obj))",
   "out": "28\n{'name': 'Wes', 'pet': None} {\"name\": \"Wes\", \"pet\": null}"
  },
  {
   "h": "Biến đổi và chuẩn hóa dữ liệu",
   "p": "Khi các cột có đơn vị/thang đo khác nhau, khoảng cách bị cột lớn lấn át → cần chuẩn hóa. <b>Z-score</b>: (x − mean)/std (trung bình 0, độ lệch chuẩn 1, không bị chặn). <b>Min-max</b>: (x − min)/(max − min) ∈ [0, 1]. <b>Mean scaling</b>: x/mean; <b>trimmed mean</b>; <b>vector length</b>; <b>quantile normalization</b>. Biến đổi log để đưa dữ liệu lognormal về chuẩn. Dùng boxplot để xem nhanh phân bố và ngoại lai.",
   "traps": [],
   "code": "import pandas as pd\ns = pd.Series([10, 20, 40])\nprint(((s - s.min()) / (s.max() - s.min())).round(2).tolist())\nprint(((s - s.mean()) / s.std()).round(2).tolist())",
   "out": "[0.0, 0.33, 1.0]\n[-0.87, -0.22, 1.09]"
  }
 ],
 "4": [
  {
   "h": "Mô hình học có giám sát và đặc trưng",
   "p": "<b>Mô hình</b> mô tả quan hệ giữa các biến; mục tiêu: dùng dữ liệu đã có để dự đoán dữ liệu mới. <b>Phân loại</b> (nhãn danh định: spam hay không, giao dịch gian lận…) và <b>hồi quy</b> (giá trị liên tục/thứ tự: giá cổ phiếu, số người mua…). <b>Đặc trưng</b> (feature) có thể là boolean, số thực hoặc danh định. Đặc trưng danh định thường cần <b>mã hóa one-hot</b>; đặc trưng không liên quan nên loại bỏ.",
   "traps": [
    "Không mã hóa danh định thành 1, 2, 3 rồi coi như số liên tục – tạo thứ tự giả."
   ],
   "code": "import pandas as pd\nprint(pd.get_dummies(pd.Series(['Green', 'Red', 'Blue', 'Green']), dtype=int))",
   "out": "   Blue  Green  Red\n0     0      1    0\n1     0      0    1\n2     1      0    0\n3     0      1    0"
  },
  {
   "h": "Overfitting và underfitting",
   "p": "Hiệu năng trên dữ liệu huấn luyện <b>không</b> phản ánh hiệu năng trên dữ liệu mới. <b>Overfitting</b>: khớp quá sát dữ liệu huấn luyện → <i>bias thấp, variance cao</i> (cách trị: thêm dữ liệu, giảm đặc trưng/độ phức tạp). <b>Underfitting</b>: không khớp nổi dữ liệu huấn luyện → <i>bias cao, variance thấp</i> (tăng đặc trưng/độ phức tạp). Đo hồi quy bằng <b>MSE</b>, <b>R²</b>; R² càng cao càng tốt (nhưng có thể âm trên dữ liệu mới).",
   "traps": [
    "Độ chính xác huấn luyện cao chưa phải là mô hình tốt."
   ]
  },
  {
   "h": "Chia dữ liệu: train / validation / test",
   "p": "Dữ liệu lớn: chia ngẫu nhiên (vd. 2/3 huấn luyện, 1/3 kiểm tra), giữ tỷ lệ lớp tương tự (stratified). <b>Không dùng dữ liệu test để chỉnh tham số</b>: dùng ba tập — train (xây mô hình), validation (chọn tham số), test (đánh giá cuối). Dữ liệu nhỏ: <b>holdout lặp lại</b> (các tập test có thể chồng lấn) hoặc <b>k-fold cross-validation</b> (chia k phần bằng nhau, mỗi phần làm test đúng một lần, lấy trung bình). Chuẩn thực tế: <b>stratified 10-fold</b>, tốt hơn nữa là lặp lại. <b>Leave-one-out</b>: k = n (tận dụng dữ liệu tối đa, nhưng rất tốn kém).",
   "traps": [
    "k-fold: các tập test KHÔNG chồng lấn; repeated holdout: có thể chồng lấn."
   ],
   "code": "import numpy as np\nfrom sklearn.model_selection import KFold\nfor train, test in KFold(n_splits=3).split(range(6)):\n    print('train', train.tolist(), 'test', test.tolist())",
   "out": "train [2, 3, 4, 5] test [0, 1]\ntrain [0, 1, 4, 5] test [2, 3]\ntrain [0, 1, 2, 3] test [4, 5]"
  },
  {
   "h": "Bootstrap và ước lượng 0.632",
   "p": "Bootstrap <b>lấy mẫu CÓ hoàn lại</b> n mẫu từ n mẫu làm tập huấn luyện; các mẫu không được chọn làm tập test. Xác suất một mẫu KHÔNG được chọn là (1 − 1/n)ⁿ → e⁻¹ ≈ 0.368, nên tập huấn luyện chứa ≈ <b>63.2%</b> mẫu khác nhau. Lỗi test bị bi quan nên kết hợp: <code>err = 0.632·e_test + 0.368·e_train</code>. Hợp với dữ liệu rất nhỏ.",
   "traps": [],
   "code": "n = 100\nprint((1 - 1 / n) ** n, 1 - (1 - 1 / n) ** n)\nprint(0.632 * 0.30 + 0.368 * 0.05)",
   "out": "0.3660323412732292 0.6339676587267709\n0.208"
  },
  {
   "h": "Ma trận nhầm lẫn và các thước đo phân loại",
   "p": "Với ma trận nhầm lẫn (hàng = lớp thực, cột = lớp dự đoán) gồm TP, FN, FP, TN: <b>Accuracy</b> = (TP+TN)/tổng; <b>Precision</b> = TP/(TP+FP); <b>Recall = TPR = Sensitivity</b> = TP/(TP+FN); <b>FPR</b> = FP/(FP+TN); <b>Specificity</b> = TN/(FP+TN) = 1 − FPR; <b>F-measure</b> = 2·P·R/(P+R) (trung bình điều hòa).",
   "traps": [
    "<code>confusion_matrix</code> của sklearn xếp lớp tăng dần (0 rồi 1) → [[TN, FP], [FN, TP]], khác bố cục trong slide.",
    "Accuracy dễ đánh lừa khi dữ liệu mất cân bằng (vd. 99.99% “không phải khủng bố”)."
   ],
   "code": "tp, fn, fp, tn = 20, 10, 30, 90\nprint((tp + tn) / 150, tp / (tp + fp), tp / (tp + fn), fp / (fp + tn))\nfrom sklearn.metrics import confusion_matrix\nprint(confusion_matrix([1, 1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, 1]))",
   "out": "0.7333333333333333 0.4 0.6666666666666666 0.25\n[[3 1]\n [2 1]]"
  },
  {
   "h": "Chi phí, lift chart, ROC, AUC",
   "p": "Các loại lỗi có <b>chi phí khác nhau</b> (bỏ sót bệnh ≠ báo nhầm). Phân loại nhạy chi phí: chọn lớp có <b>chi phí kỳ vọng nhỏ nhất</b> (vector xác suất · cột ma trận chi phí), không phải lớp xác suất cao nhất. <b>Lift chart</b>: trục x = cỡ mẫu (TP+FP)/N, trục y = TP. <b>ROC</b>: trục y = TPR, trục x = FPR; <b>AUC</b> = diện tích dưới ROC (0.5 = ngẫu nhiên, 1 = hoàn hảo). Đường cong ROC của hai phương pháp: các điểm trên bao lồi (convex hull) đều đạt được bằng cách kết hợp hai phương pháp theo xác suất.",
   "traps": [],
   "code": "import numpy as np\nfrom sklearn.metrics import roc_auc_score\np = np.array([0.4, 0.6]); cost = np.array([[0, 2], [1, 0]])\nprint(p.dot(cost))                                     # chi phí kỳ vọng khi đoán P, N\nprint(roc_auc_score([0, 0, 1, 1], [0.1, 0.6, 0.35, 0.8]))",
   "out": "[0.6 0.8]\n0.75"
  },
  {
   "h": "Kappa và đánh giá dự đoán số",
   "p": "<b>Kappa</b> = (D_thực − D_ngẫu nhiên)/(D_hoàn hảo − D_ngẫu nhiên): đo mức cải thiện so với đoán ngẫu nhiên (1 = hoàn hảo, ≈ 0 = như ngẫu nhiên). D_ngẫu nhiên lấy từ ma trận kỳ vọng E<sub>ij</sub> = (tổng hàng i)(tổng cột j)/N. Dự đoán số: <b>MSE</b>, <b>RMSE</b>, <b>MAE</b> (ít nhạy ngoại lai hơn MSE), lỗi tương đối, hệ số tương quan. Tốt nhất xem nhiều thước đo.",
   "traps": [],
   "code": "import numpy as np\nC = np.array([[88, 10, 2], [14, 40, 6], [18, 10, 12]])\nE = np.outer(C.sum(1), C.sum(0)) / C.sum()\nprint(E.round(0).tolist())\nprint(round((np.trace(C) - np.trace(E)) / (C.sum() - np.trace(E)), 3))",
   "out": "[[60.0, 30.0, 10.0], [36.0, 18.0, 6.0], [24.0, 12.0, 4.0]]\n0.492"
  }
 ],
 "5": [
  {
   "h": "Kiến trúc Matplotlib",
   "p": "Ba lớp: <b>Scripting</b> (<code>pyplot</code> – API kiểu MATLAB có trạng thái; bạn thường dùng lớp này; <code>pylab</code> đã lỗi thời), <b>Artist</b> (cái gì được vẽ: <code>Figure</code> – toàn hình, <code>Axes</code> – một biểu đồ con, <code>Axis</code> – một trục, <code>Line2D</code>, <code>Text</code>…), <b>Backend</b> (vẽ như thế nào: Tk/Qt… hoặc PDF/SVG…). Quy ước: <code>import matplotlib.pyplot as plt</code>.",
   "traps": [
    "<code>Axes</code> (một subplot) khác <code>Axis</code> (một trục)."
   ]
  },
  {
   "h": "Biểu đồ đường (line plot)",
   "p": "<code>plt.plot(x, y, label='tên')</code> với x, y là dãy số; có thể gọi nhiều lần để vẽ nhiều đường. Trang trí: <code>plt.xlabel</code>, <code>plt.ylabel</code>, <code>plt.grid(True)</code>, <code>plt.legend()</code> (cần có để hiện chú giải), kết thúc bằng <code>plt.show()</code>. Dùng <code>np.linspace(0, 5, 100)</code> để có đường cong mượt.",
   "traps": [
    "Chỉ đặt <code>label=</code> mà quên <code>plt.legend()</code> thì không có chú giải."
   ],
   "code": "import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(0, 5, 100)\nplt.plot(x, np.sin(np.pi * x / 2), label=\"y1\")\nplt.plot(x, 1 / 2 * np.cos(np.pi * x / 3), label=\"y2\")\nplt.xlabel(\"x\"); plt.ylabel(\"y\"); plt.grid(True); plt.legend()\nprint(len(plt.gca().lines), \"đường\")\n# plt.show()  # mở cửa sổ biểu đồ khi chạy trên máy của bạn",
   "out": "2 đường"
  },
  {
   "h": "Quỹ đạo viên đạn (ví dụ trong slide)",
   "p": "Công thức vật lý: <code>x = u·cosθ·t</code>, <code>y = u·sinθ·t − ½·g·t²</code> với u = 100 m/s, g = 9.81 m/s², θ lần lượt 30°, 45°, 60°, 75°, t ∈ [0, 10]. Phải đổi độ → radian bằng <code>np.radians</code>.",
   "traps": [
    "<code>np.cos(30)</code> hiểu 30 là RADIAN."
   ],
   "code": "import numpy as np\ng, u = 9.81, 100\nt = np.linspace(0, 10, 100)\nfor theta in [30, 45, 60, 75]:\n    x = u * np.cos(np.radians(theta)) * t\n    y = u * np.sin(np.radians(theta)) * t - 1 / 2 * g * t ** 2\n    print(theta, round(x[-1], 1), round(y[-1], 1))",
   "out": "30 866.0 9.5\n45 707.1 216.6\n60 500.0 375.5\n75 258.8 475.4"
  },
  {
   "h": "Biểu đồ phân tán (scatter) và biến thứ ba",
   "p": "<code>plt.scatter(x, y)</code>; thêm <code>c=biến_thứ_ba</code> để tô màu từng điểm, <code>plt.colorbar()</code> cho thang màu (<code>cbar.ax.set_title(...)</code> đặt tiêu đề), <code>plt.set_cmap('jet')</code> hoặc <code>cmap=</code> chọn bảng màu. Ví dụ BMI = cân nặng (kg) / chiều cao (m)² từ file body.txt (dùng <code>np.loadtxt(..., delimiter=',', ndmin=2)</code>).",
   "traps": [
    "<code>c</code> = dữ liệu màu, <code>cmap</code> = bảng màu."
   ],
   "code": "import numpy as np\ntable = np.loadtxt(\"body.txt\", delimiter=\",\", ndmin=2)\nweight, height = table.T[0], table.T[1]\nbmi = weight / (height / 100) ** 2\nprint(table.shape, round(bmi.min(), 1), round(bmi.max(), 1))",
   "out": "(507, 2) 16.9 38.2"
  },
  {
   "h": "Heat map",
   "p": "<code>plt.imshow(A)</code> hiển thị mảng 2D thành ảnh màu (hàng → trục dọc, cột → trục ngang); đi kèm <code>colorbar</code> và <code>set_cmap</code>. Ví dụ file temperature.txt (50×50): vị trí nóng nhất là nơi <code>argmax</code>.",
   "traps": [],
   "code": "import numpy as np\ndata = np.loadtxt(\"temperature.txt\", delimiter=\",\")\nprint(data.shape, data.min(), data.max())",
   "out": "(50, 50) 13.0 69.0"
  },
  {
   "h": "Seaborn: biểu đồ thống kê trên nền Matplotlib + pandas",
   "p": "<table class='t'><tr><th>Hàm</th><th>Dùng để</th></tr><tr><td><code>lineplot</code></td><td>Quan hệ x–y; nếu x trùng nhau thì vẽ <b>trung bình</b> + vùng tin cậy</td></tr><tr><td><code>scatterplot</code></td><td>Điểm phân tán; <code>hue</code> tô màu theo biến phân loại</td></tr><tr><td><code>boxplot</code></td><td>Min, Q1, trung vị, Q3, max; ngoại lai ngoài 1.5·IQR</td></tr><tr><td><code>violinplot</code></td><td>Như boxplot nhưng thêm hình dạng phân phối (KDE)</td></tr><tr><td><code>swarmplot</code></td><td>Các điểm không chồng nhau theo biến phân loại</td></tr><tr><td><code>barplot</code></td><td><b>Trung bình</b> của biến số theo nhóm + thanh sai số</td></tr><tr><td><code>pointplot</code></td><td>Ước lượng điểm + khoảng tin cậy</td></tr><tr><td><code>countplot</code></td><td><b>Đếm</b> số quan sát mỗi nhóm</td></tr><tr><td><code>kdeplot</code></td><td>Ước lượng mật độ xác suất của biến liên tục</td></tr></table>Dữ liệu một biến → <b>univariate</b> (mô tả, tìm mẫu hình); hai biến → <b>bivariate</b> (tìm quan hệ). Cài đặt: <code>pip install seaborn</code>.",
   "traps": [
    "<code>barplot</code> KHÔNG đếm (đó là <code>countplot</code>).",
    "Code trong slide dùng API cũ (<code>distplot</code>, truyền x, y theo vị trí). Seaborn mới khuyên dùng <code>histplot</code>/<code>displot</code> và <code>x=...</code>, <code>y=...</code>."
   ]
  },
  {
   "h": "Boxplot: đọc như thế nào",
   "p": "Hộp từ Q1 đến Q3 (khoảng IQR), vạch giữa là trung vị. Râu kéo tới giá trị xa nhất còn nằm trong <b>1.5·IQR</b> kể từ hộp; điểm ngoài là <b>ngoại lai</b>.",
   "traps": [],
   "code": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6, 100])\nq1, q3 = np.percentile(a, [25, 75]); iqr = q3 - q1\nprint(q1, q3, iqr, 'rào trên =', q3 + 1.5 * iqr)\nprint('ngoại lai:', a[a > q3 + 1.5 * iqr].tolist())",
   "out": "2.5 5.5 3.0 rào trên = 10.0\nngoại lai: [100]"
  }
 ],
 "6": [
  {
   "h": "Định lý giới hạn trung tâm, SEM, khoảng tin cậy",
   "p": "<b>CLT</b>: trung bình của n biến iid (kỳ vọng μ, độ lệch chuẩn σ) xấp xỉ chuẩn với kỳ vọng μ và độ lệch chuẩn <b>σ/√n</b>. <b>SEM</b> = SD/√n (luôn nhỏ hơn SD). <b>Khoảng tin cậy 95%</b> ≈ mean ± 1.96·SEM. <b>Z-score</b> z = (x − μ)/σ: không đơn vị, âm hoặc dương.",
   "traps": [
    "CLT nói về phân phối của TRUNG BÌNH MẪU, không phải của dữ liệu gốc."
   ],
   "code": "import numpy as np\nx = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nsem = np.std(x) / np.sqrt(len(x))\nprint(x.mean(), round(sem, 3), round(1.96 * sem, 3))\nprint(round((1 / 12) ** 0.5 / 100 ** 0.5, 4))   # SD của trung bình 100 mẫu U[0,1]",
   "out": "5.0 0.707 1.386\n0.0289"
  },
  {
   "h": "Tương quan",
   "p": "Đo quan hệ <b>tuyến tính</b> giữa X, Y. <b>Pearson</b> (trên z-score) ∈ [−1, 1], <b>nhạy với ngoại lai</b>. <b>Spearman</b> dùng thứ hạng nên bền hơn. Tương quan <b>không hàm ý nhân quả</b>; muốn biết nguyên nhân cần thời gian, thí nghiệm ngẫu nhiên có đối chứng…",
   "traps": [
    "Pearson r = 0 vẫn có thể có quan hệ phi tuyến (vd. y = x²)."
   ],
   "code": "import numpy as np\nfriends = np.array([70, 65, 72, 63, 71, 64, 60, 64, 67])\nminutes = np.array([175, 170, 205, 120, 220, 130, 105, 145, 190])\nprint(round(np.corrcoef(friends, minutes)[0, 1], 4))\nf2, m2 = np.append(friends, 1), np.append(minutes, 1000)\nprint(round(np.corrcoef(f2, m2)[0, 1], 4))          # đảo dấu vì 1 ngoại lai",
   "out": "0.9225\n-0.9501"
  },
  {
   "h": "PMF, CDF, PDF",
   "p": "<b>PMF</b>: xác suất của từng giá trị rời rạc (histogram chuẩn hóa chia cho tổng). <b>CDF</b> F(x) = P(X ≤ x); P(a &lt; X ≤ b) = F(b) − F(a). Với biến liên tục dùng <b>PDF</b> (đạo hàm của CDF, tích phân bằng 1); giá trị PDF là <b>mật độ</b>, không phải xác suất.",
   "traps": [],
   "code": "import numpy as np\nfrom scipy.stats import norm\ncounts, _ = np.histogram([1, 2, 2, 3, 3, 3], bins=[1, 2, 3, 4])\nprint(counts, (counts / counts.sum()).round(3))\nprint(round(norm.pdf(0), 4), round(norm.cdf(0.5) - norm.cdf(-0.5), 4), round(norm.cdf(1.96) - norm.cdf(-1.96), 4))",
   "out": "[1 2 3] [0.167 0.333 0.5  ]\n0.3989 0.3829 0.95"
  },
  {
   "h": "Phân phối chuẩn và các phân phối thường gặp",
   "p": "X ~ N(μ, σ²); biến đổi tuyến tính aX + b ~ N(aμ + b, a²σ²); tổng hai chuẩn độc lập là chuẩn; <b>Z = (X − μ)/σ ~ N(0, 1)</b>. Ví dụ chiều cao nam giới Mỹ N(178, 59.4) (σ = √59.4 = 7.707). Các phân phối khác: <b>lognormal</b> (log X chuẩn), <b>mũ</b> (thời gian giữa các sự kiện, CCDF = e<sup>−λx</sup>), <b>Pareto</b> (luật lũy thừa: dân số thành phố, của cải). Mô hình hóa giúp nén dữ liệu, khử nhiễu, hiểu cơ chế và kiểm tra giả định của thuật toán.",
   "traps": [
    "Trong N(178, 59.4), 59.4 là PHƯƠNG SAI, còn scipy cần độ lệch chuẩn."
   ],
   "code": "from scipy.stats import norm\nmu, sigma = 178, 59.4 ** 0.5\nprint(round(norm.cdf(185.4, mu, sigma) - norm.cdf(177.8, mu, sigma), 4))",
   "out": "0.3419"
  },
  {
   "h": "Quy tắc xác suất, xác suất có điều kiện, độc lập",
   "p": "<code>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</code>; <code>P(Aᶜ) = 1 − P(A)</code>. <b>Có điều kiện</b>: <code>P(A|B) = P(A ∩ B)/P(B)</code>. <b>Độc lập</b> khi <code>P(A ∩ B) = P(A)·P(B)</code> (⇔ P(A|B) = P(A)). <b>Xác suất toàn phần</b>: <code>P(A) = Σ P(A|Bᵢ)·P(Bᵢ)</code>. <b>Quy tắc chuỗi</b>: <code>P(x₁,x₂,x₃) = P(x₁|x₂,x₃)·P(x₂|x₃)·P(x₃)</code>.",
   "traps": [],
   "code": "pe, p4, pboth = 3 / 6, 3 / 6, 1 / 6\nprint(pboth / p4, pboth == pe * p4)          # P(chẵn | <4) và kiểm tra độc lập\nprint(2 / 5 * 0.5 + 1 * 0.5)                 # xúc xắc gian lận: P(chẵn)",
   "out": "0.3333333333333333 False\n0.7"
  },
  {
   "h": "Định lý Bayes và ngụy biện của công tố viên",
   "p": "<code>P(B|A) = P(A|B)·P(B)/P(A)</code> (hậu nghiệm = khả năng × tiên nghiệm / hằng số chuẩn hóa). Ví dụ hộp xúc xắc (99% đều, 1% gian lận P(6) = 0.5): ra 666 thì P(gian lận) ≈ 0.21; ra 66666 thì ≈ 0.71. <b>Ngụy biện công tố viên</b>: P(khớp | vô tội) = 10⁻⁶ nhỏ nhưng nếu tiên nghiệm có tội chỉ 10⁻⁷ thì P(vô tội | khớp) ≈ 0.91.",
   "traps": [
    "P(bằng chứng | vô tội) ≠ P(vô tội | bằng chứng)."
   ],
   "code": "prior = 0.01\nfor k in (3, 5):\n    num = 0.5 ** k * prior\n    print(k, 'lần 6 ->', round(num / (num + (1 / 6) ** k * (1 - prior)), 2))",
   "out": "3 lần 6 -> 0.21\n5 lần 6 -> 0.71"
  },
  {
   "h": "Phân phối nhị thức",
   "p": "Xác suất đúng k thành công trong n phép thử độc lập, mỗi phép có xác suất p: <code>C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ</code>; kỳ vọng np, phương sai np(1−p). “Ít nhất k” là tổng các PMF từ k đến n.",
   "traps": [],
   "code": "from math import comb\npmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)\nprint(round(pmf(5, 10, 0.5), 4), round(sum(pmf(k, 10, 0.5) for k in range(5, 11)), 4))",
   "out": "0.2461 0.623"
  },
  {
   "h": "Kiểm định giả thuyết, p-value, sai lầm loại I/II, power",
   "p": "<b>H0</b> (vd. đồng xu công bằng) và <b>H1</b>. <b>p-value</b> = P(kết quả cực đoan ít nhất như đã thấy | H0 đúng), <b>không phải</b> P(H0 đúng | dữ liệu). Ngưỡng thường 0.05/0.01 = tỷ lệ <b>sai lầm loại I</b> (bác bỏ H0 khi H0 đúng). <b>Sai lầm loại II</b>: không bác bỏ khi H0 sai; <b>power</b> = 1 − P(loại II), tăng khi hiệu ứng lớn và cỡ mẫu lớn. Kiểm định <b>hai phía</b> phổ biến hơn; quyết định một/hai phía <b>trước</b> khi thí nghiệm.",
   "traps": [],
   "code": "from math import comb\nfrom scipy.stats import binom\npmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)\nprint('p-value 2 phía (9/10 ngửa):', round(2 * (pmf(9, 10, .5) + pmf(10, 10, .5)), 4))\nprint('power (p=0.9):', round(binom.sf(7, 10, 0.9), 2), ' power (p=0.7):', round(binom.sf(7, 10, 0.7), 2))",
   "out": "p-value 2 phía (9/10 ngửa): 0.0215\npower (p=0.9): 0.93  power (p=0.7): 0.38"
  },
  {
   "h": "t-test, kiểm định nhiều lần và p-hacking",
   "p": "<b>t-test</b> so sánh trung bình hai nhóm: <code>ttest_ind</code> cho hai mẫu <b>độc lập</b>; với mẫu <b>ghép cặp</b> (trước/sau trên cùng đối tượng) dùng <code>ttest_1samp(hiệu, 0)</code> hoặc <code>ttest_rel</code>. <b>Vấn đề kiểm định nhiều lần</b>: thử 10⁴ đồng xu công bằng, mỗi đồng 10 lần → kỳ vọng ≈ 10 đồng ra 10 ngửa. <b>p-hacking</b>: thử nhiều khoảng dữ liệu để p nhỏ. Cần hiệu chỉnh p-value hoặc làm thêm thí nghiệm.",
   "traps": [
    "Chọn sai loại t-test (độc lập vs ghép cặp) có thể đảo ngược kết luận."
   ],
   "code": "import numpy as np\nimport scipy.stats as stat\ngrades = np.array([[104, 107], [81, 82], [46, 48], [81, 84], [80, 80],\n                   [91, 91], [57, 59], [72, 74], [78, 77], [90, 90]])\nprint(round(stat.ttest_ind(grades[:, 1], grades[:, 0]).pvalue, 3))\nprint(round(stat.ttest_1samp(grades[:, 1] - grades[:, 0], 0).pvalue, 4))\nprint(round(10 ** 4 * 0.5 ** 10, 2))",
   "out": "0.874\n0.0239\n9.77"
  }
 ],
 "7": [
  {
   "h": "Âm thanh số",
   "p": "Âm thanh số giống đồng hồ số: biểu diễn tín hiệu liên tục bằng dãy số rời rạc — các số đo <b>áp suất sóng âm</b> tại những thời điểm xác định. <b>Tần số lấy mẫu</b> là số lần đo mỗi giây; càng cao thì càng ghi được âm cao (tối đa fs/2). CD: <b>44 100 Hz</b>, <b>16 bit</b>/mẫu.",
   "traps": [
    "Số bit/mẫu (độ chính xác biên độ) ≠ tần số lấy mẫu (độ phân giải thời gian)."
   ],
   "code": "fs, n_frames, channels, bits = 44100, 88200, 2, 16\nprint('thời lượng (s):', n_frames / fs)\nprint('dung lượng (byte):', n_frames * channels * bits // 8)\nprint('tần số tối đa (Hz):', fs / 2)",
   "out": "thời lượng (s): 2.0\ndung lượng (byte): 352800\ntần số tối đa (Hz): 22050.0"
  },
  {
   "h": "Lưu trữ: WAV và MP3",
   "p": "<b>WAV</b>: header ghi tần số lấy mẫu, độ sâu bit, số kênh; sau đó là mẫu thô, với stereo các đoạn ngắn của từng kênh xen kẽ nhau. <b>MP3</b>: nén tâm lý âm học (psychoacoustic), không lưu dãy mẫu trực tiếp; cần codec để giải mã.",
   "traps": []
  },
  {
   "h": "Xử lý âm thanh bằng Python (audiolab)",
   "p": "Python có rất ít chức năng âm thanh dựng sẵn nên cần thư viện ngoài. <b>audiolab</b>: giao diện giống MATLAB (<code>wavread</code>), hoặc đối tượng <code>Sndfile</code> (<code>f.samplerate, f.channels, f.nframes, f.read_frames(n)</code>); đọc/ghi wav, aiff, ogg, flac…; phát bằng <code>play(data, fs=...)</code> (mặc định 44100). Mảng đọc được có shape <b>(số frame, số kênh)</b>; mẫu float phải nằm trong <b>[−1, 1]</b> (ngoài khoảng bị cắt).",
   "traps": [
    "<code>np.random.random_sample(2, 48000)</code> (trong slide) là lỗi: phải truyền một tuple <code>(2, 48000)</code>."
   ],
   "code": "import numpy as np\nnoise = 2 * np.random.random_sample((2, 48000)) - 1    # 1 giây nhiễu stereo ở 48 kHz\nprint(noise.shape, bool(-1 <= noise.min()), bool(noise.max() < 1))\ndata = np.array([[0.5, -0.5], [0.5, 0.5], [-0.5, 0.5], [0.5, 0.5]])\nprint(np.sqrt(np.mean(data[:, 0] ** 2)))               # RMS = căn của trung bình bình phương",
   "out": "(2, 48000) True True\n0.5"
  },
  {
   "h": "Ảnh là ma trận",
   "p": "Ảnh xám là lưới các giá trị cường độ; thường 1 byte/điểm: <b>0 = đen, 255 = trắng</b>. Có thể xem ảnh như hàm f(x, y) → cường độ. Thư viện: NumPy (ảnh = ma trận), SciPy (<code>scipy.ndimage</code>), scikit-image, OpenCV (cấp cao hơn – ít kiểm soát hơn), Pillow. Với mảng NumPy, shape = <b>(cao, rộng)</b> tức (hàng, cột).",
   "traps": [],
   "code": "import numpy as np\nimg = np.zeros((4, 6), dtype=np.uint8)\nimg[1:3, 2:5] = 255\nprint(img.shape); print(img)",
   "out": "(4, 6)\n[[  0   0   0   0   0   0]\n [  0   0 255 255 255   0]\n [  0   0 255 255 255   0]\n [  0   0   0   0   0   0]]"
  },
  {
   "h": "Phép toán điểm (point operations)",
   "p": "Giá trị mới chỉ phụ thuộc giá trị điểm ảnh đó: đảo <code>255 − x</code>; tối <code>x − 128</code>; sáng <code>x + 128</code>; giảm tương phản <code>x / 2</code>; tăng tương phản <code>x · 2</code>; phi tuyến <code>((x/255)^γ)·255</code>. Phải <b>cắt về [0, 255]</b>.",
   "traps": [
    "<code>uint8</code> tràn vòng modulo 256 (250 + 10 = 4), không bão hòa ở 255. Đổi sang int/float rồi <code>np.clip</code>."
   ],
   "code": "import numpy as np\nimg = np.array([100, 200, 250], dtype=np.uint8)\nprint(img + 10, 255 - img)                              # uint8 tràn vòng!\nwide = img.astype(int)\nprint(np.clip(wide + 10, 0, 255))",
   "out": "[110 210   4] [155  55   5]\n[110 210 255]"
  },
  {
   "h": "Phép toán lân cận và tích chập",
   "p": "Giá trị mới phụ thuộc vùng lân cận (3×3, 5×5, 7×7…). Tổng quát hóa thành <b>tích chập</b> R = I * K: lật kernel, trượt qua ảnh, nhân–cộng. Quy tắc kernel: kích thước <b>lẻ</b>; tổng = 1 → giữ độ sáng, &gt; 1 → sáng hơn, &lt; 1 → tối hơn. Bộ lọc trung bình (box) làm mờ; Sobel [[1,0,−1],[2,0,−2],[1,0,−1]] tìm cạnh <b>đứng</b> (chuyển vị cho cạnh ngang).",
   "traps": [
    "Convolve lật kernel; correlate thì không. Với kernel không đối xứng, hai kết quả trái dấu."
   ],
   "code": "import numpy as np\nfrom scipy.ndimage import convolve, correlate\npatch = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])\nk = np.array([[1, 0, -1], [2, 0, -2], [1, 0, -1]])\nprint('convolve:', convolve(patch, k)[1, 1], ' correlate:', correlate(patch, k)[1, 1])\nflat = np.full((5, 5), 100.0)\nprint(correlate(flat, np.ones((3, 3)))[2, 2], correlate(flat, np.ones((3, 3)) / 9)[2, 2].round(3))",
   "out": "convolve: 8  correlate: -8\n900.0 100.0"
  },
  {
   "h": "Làm sắc nét ảnh",
   "p": "Ảnh mờ (làm trơn) bằng box filter. Ảnh gốc − ảnh mờ = phần “chi tiết sắc”. Vì “sắc + mờ = gốc”, tăng cường chi tiết: <b>gốc + (gốc − mờ) = 2·gốc − mờ</b> → kernel <code>2·identity − box</code> (tổng bằng 1 nên không đổi độ sáng).",
   "traps": [],
   "code": "import numpy as np\nidentity = np.zeros((3, 3)); identity[1, 1] = 1\nbox = np.ones((3, 3)) / 9\nsharpen = 2 * identity - box\nprint(sharpen.round(3)); print(sharpen.sum().round(3))",
   "out": "[[-0.111 -0.111 -0.111]\n [-0.111  1.889 -0.111]\n [-0.111 -0.111 -0.111]]\n1.0"
  }
 ]
};
