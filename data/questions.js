// FILE SINH TỰ ĐỘNG bởi tools/build_data.py — đừng sửa tay
window.LESSONS = [
 {
  "id": 1,
  "title": "Python cơ bản",
  "desc": "Cú pháp, kiểu dữ liệu, list/tuple/dict, hàm, lambda, map/filter/reduce, zip"
 },
 {
  "id": 2,
  "title": "NumPy & đại số tuyến tính",
  "desc": "ndarray, indexing, view/copy, vector hóa, axis, ma trận"
 },
 {
  "id": 3,
  "title": "Pandas & nhập/xuất dữ liệu",
  "desc": "Series, DataFrame, loc/iloc, NaN, apply, chuẩn hóa, CSV/JSON"
 },
 {
  "id": 4,
  "title": "Đánh giá mô hình",
  "desc": "Overfitting, train/test, cross-validation, confusion matrix, ROC, kappa"
 },
 {
  "id": 5,
  "title": "Matplotlib & Seaborn",
  "desc": "Line/scatter/heatmap, colorbar, boxplot, violin, barplot, kde"
 },
 {
  "id": 6,
  "title": "Thống kê & xác suất",
  "desc": "CLT, SEM, tương quan, phân phối, Bayes, p-value, t-test"
 },
 {
  "id": 7,
  "title": "Xử lý âm thanh & hình ảnh",
  "desc": "Lấy mẫu, WAV, ma trận ảnh, phép toán điểm, tích chập"
 }
];
window.QUESTIONS = [
 {
  "lesson": 1,
  "type": "theory",
  "q": "Python dùng cơ chế nào để xác định một khối lệnh (thân của for, if, def…)?",
  "code": null,
  "options": [
   "Thụt lề (indentation) sau dấu hai chấm `:`",
   "Cặp dấu ngoặc nhọn { }",
   "Cặp từ khóa begin … end",
   "Dấu chấm phẩy ; ở cuối mỗi dòng"
  ],
  "answer": 0,
  "explain": "Python dùng thụt lề để phân khối và dấu `:` để mở khối mới. Thụt lề sai sẽ gây lỗi (IndentationError).",
  "trap": "Rất dễ nhầm với C/Java (dùng { }). Dấu ; trong Python không bắt buộc.",
  "id": "L1-01"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Theo bài giảng, mục tiêu của Data Science là gì?",
  "code": null,
  "options": [
   "Biến dữ liệu thành sản phẩm dữ liệu (data products) và hỗ trợ ra quyết định",
   "Chỉ vẽ biểu đồ đẹp từ dữ liệu có sẵn",
   "Lưu trữ thật nhiều dữ liệu càng tốt",
   "Thay thế hoàn toàn con người trong việc ra quyết định"
  ],
  "answer": 0,
  "explain": "Data Science kết hợp khoa học máy tính, thống kê, học máy, trực quan hóa… để thu thập, làm sạch, phân tích dữ liệu và tạo ra sản phẩm dữ liệu: “Turn data into data products”.",
  "trap": null,
  "id": "L1-02"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Trong Python 3, hàm `reduce` nằm ở đâu?",
  "code": null,
  "options": [
   "Trong module `functools` (`from functools import reduce`)",
   "Là hàm dựng sẵn, gọi trực tiếp như `map` và `filter`",
   "Trong module `math`",
   "Trong module `itertools` với tên `accumulate`"
  ],
  "answer": 0,
  "explain": "`map`, `filter`, `zip` là hàm dựng sẵn, còn `reduce` phải import từ `functools` (từ Python 3).",
  "trap": "Nhiều người nghĩ reduce, map, filter đều là built-in như Python 2.",
  "id": "L1-03"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Trong Python 3, với `grades = {'Joel': 80, 'Tim': 95}`, câu lệnh `grades.keys()[0]` cho kết quả?",
  "code": null,
  "options": [
   "Báo lỗi TypeError vì `keys()` trả về view, không truy cập bằng chỉ số",
   "Trả về 'Joel'",
   "Trả về None",
   "Trả về danh sách rỗng []"
  ],
  "answer": 0,
  "explain": "Trong Python 3, `keys()`, `values()`, `items()` (cũng như `range`, `map`, `filter`, `zip`) trả về đối tượng lặp được/view chứ không phải list. Muốn lấy theo chỉ số phải ép kiểu: `list(grades.keys())[0]`.",
  "trap": "Ở Python 2, `keys()` trả về list nên viết `keys()[0]` vẫn chạy được.",
  "id": "L1-04"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Nhóm kiểu dữ liệu nào dưới đây gồm TOÀN kiểu bất biến (immutable)?",
  "code": null,
  "options": [
   "str, tuple, int",
   "str, list, int",
   "tuple, dict, str",
   "int, list, dict"
  ],
  "answer": 0,
  "explain": "Bất biến: int, float, str, tuple. Khả biến: list, dict, set.",
  "trap": "Tuple chứa list (vd. ('john', 1.1, [1, 2])) vẫn bất biến ở mức tuple, nhưng list bên trong thì sửa được.",
  "id": "L1-05"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Toán tử `is` trong Python kiểm tra điều gì?",
  "code": null,
  "options": [
   "Hai biến có trỏ tới CÙNG MỘT đối tượng trong bộ nhớ hay không (identity)",
   "Hai giá trị có bằng nhau hay không",
   "Hai biến có cùng kiểu dữ liệu hay không",
   "Hai chuỗi/list có cùng độ dài hay không"
  ],
  "answer": 0,
  "explain": "`==` so sánh giá trị, `is` so sánh danh tính đối tượng. Sao chép bằng `a[:]` cho `==` đúng nhưng `is` sai.",
  "trap": null,
  "id": "L1-06"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Biểu thức nào sau đây được coi là True khi đặt trong điều kiện `if`?",
  "code": null,
  "options": [
   "`'False'` (chuỗi không rỗng)",
   "`0.0`",
   "`[]`",
   "`None`"
  ],
  "answer": 0,
  "explain": "Giá trị bị coi là False: 0, 0.0, [], (), '', {}, None, False. Chuỗi `'False'` không rỗng nên là True.",
  "trap": "Đừng để nội dung chuỗi đánh lừa: chỉ chuỗi RỖNG mới là False.",
  "id": "L1-07"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Vì sao viết `from math import *` bị coi là phong cách xấu?",
  "code": null,
  "options": [
   "Nạp quá nhiều tên vào không gian tên, dễ ghi đè các tên có sẵn (vd. abs, max…)",
   "Chạy chậm hơn rõ rệt so với `import math`",
   "Không được phép dùng trong Python 3",
   "Gây lỗi cú pháp khi file có hơn 100 dòng"
  ],
  "answer": 0,
  "explain": "Nên dùng `import math` hoặc `from math import sqrt` để rõ nguồn gốc của từng tên.",
  "trap": null,
  "id": "L1-08"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Trong Python 3, `7 / 2` và `7 // 2` lần lượt cho kết quả nào?",
  "code": null,
  "options": [
   "3.5 và 3",
   "3 và 3",
   "3.5 và 3.5",
   "3 và 4"
  ],
  "answer": 0,
  "explain": "`/` luôn là chia thực (float) trong Python 3; `//` là chia lấy phần nguyên (làm tròn xuống).",
  "trap": "Trong Python 2, `7 / 2` = 3 (trừ khi `from __future__ import division`).",
  "id": "L1-09"
 },
 {
  "lesson": 1,
  "type": "theory",
  "q": "Trong định nghĩa `def magic(*args, **kwargs):`, bên trong hàm `args` và `kwargs` có kiểu gì?",
  "code": null,
  "options": [
   "`args` là tuple, `kwargs` là dict",
   "`args` là list, `kwargs` là tuple",
   "`args` là dict, `kwargs` là list",
   "Cả hai đều là list"
  ],
  "answer": 0,
  "explain": "`*args` gom các đối số vị trí thành một tuple; `**kwargs` gom các đối số đặt tên thành một dict.",
  "trap": null,
  "id": "L1-10"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
  "options": [
   "[1, 2, 3, 4]",
   "[1, 2, 3]",
   "[4]",
   "[1, 2, 3, [4]]"
  ],
  "answer": 0,
  "explain": "Phép gán `b = a` KHÔNG sao chép mà tạo thêm một tên trỏ cùng một list, nên sửa b cũng làm a thay đổi.",
  "trap": "Muốn bản sao độc lập phải dùng `a[:]` hoặc `a.copy()`.",
  "id": "L1-11"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "x = [0, 1, 2, 3, 4, 5, 6, 7, 8]\nx[3:5] = x[3:5] * 3\nprint(x)",
  "options": [
   "[0, 1, 2, 3, 4, 3, 4, 3, 4, 5, 6, 7, 8]",
   "[0, 1, 2, 9, 12, 5, 6, 7, 8]",
   "[0, 1, 2, 3, 4, 5, 6, 7, 8, 3, 4, 3, 4]",
   "[0, 1, 2, [3, 4, 3, 4, 3, 4], 5, 6, 7, 8]"
  ],
  "answer": 0,
  "explain": "`x[3:5]` là list [3, 4]; nhân 3 lần thành [3, 4, 3, 4, 3, 4] (lặp list, không nhân từng phần tử), rồi gán thay thế đoạn cắt đó.",
  "trap": "`list * 3` là lặp list, không phải nhân số học từng phần tử.",
  "id": "L1-12"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "t = (1)\nu = (1,)\nprint(type(t).__name__, type(u).__name__)",
  "options": [
   "int tuple",
   "tuple tuple",
   "int int",
   "tuple int"
  ],
  "answer": 0,
  "explain": "Tuple được tạo bởi DẤU PHẨY chứ không phải dấu ngoặc. `(1)` chỉ là số 1 trong ngoặc, `(1,)` mới là tuple.",
  "trap": null,
  "id": "L1-13"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "print(7 // 2, -7 // 2, 7 % -3, 2 ** 3 ** 2)",
  "options": [
   "3 -4 -2 512",
   "3 -3 -1 64",
   "3 -4 1 512",
   "3 -3 -2 64"
  ],
  "answer": 0,
  "explain": "`//` làm tròn XUỐNG nên -7//2 = -4. `%` mang dấu của số chia nên 7 % -3 = -2. `**` kết hợp từ phải sang trái: 2 ** (3 ** 2) = 2 ** 9 = 512.",
  "trap": "Chia nguyên với số âm làm tròn xuống (về -∞), không phải về 0.",
  "id": "L1-14"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "s = 3 * 'un' + 'ium'\nprint(s, len(r\"\\t\"), len(\"\\t\"))",
  "options": [
   "unununium 2 1",
   "unununium 1 2",
   "un3ium 2 1",
   "unununium 2 2"
  ],
  "answer": 0,
  "explain": "`3 * 'un'` lặp chuỗi. Chuỗi thô r\"\\t\" gồm 2 ký tự '\\' và 't' (độ dài 2) còn \"\\t\" là 1 ký tự tab (độ dài 1).",
  "trap": null,
  "id": "L1-15"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "x = [4, 1, 2, 3]\ny = x.sort()\nprint(y, x)",
  "options": [
   "None [1, 2, 3, 4]",
   "[1, 2, 3, 4] [4, 1, 2, 3]",
   "[1, 2, 3, 4] [1, 2, 3, 4]",
   "None [4, 1, 2, 3]"
  ],
  "answer": 0,
  "explain": "`list.sort()` sắp xếp TẠI CHỖ và trả về None. Muốn có list mới đã sắp xếp mà giữ nguyên bản gốc phải dùng `sorted(x)`.",
  "trap": "Viết `y = x.sort()` là lỗi kinh điển: y sẽ là None.",
  "id": "L1-16"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "li = [1, 2]\nli.append([3, 4])\nli.extend([5, 6])\nprint(li, len(li))",
  "options": [
   "[1, 2, [3, 4], 5, 6] 5",
   "[1, 2, 3, 4, 5, 6] 6",
   "[1, 2, [3, 4], [5, 6]] 4",
   "[1, 2, 3, 4, [5, 6]] 5"
  ],
  "answer": 0,
  "explain": "`append` thêm NGUYÊN đối số như một phần tử (ở đây là cả list [3, 4]); `extend` thêm TỪNG phần tử của list.",
  "trap": null,
  "id": "L1-17"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "grades = {\"Joel\": 80, \"Tim\": 95}\nprint(80 in grades, \"Joel\" in grades.values(), 80 in grades.values())",
  "options": [
   "False False True",
   "True False True",
   "False True True",
   "True True True"
  ],
  "answer": 0,
  "explain": "Toán tử `in` trên dict kiểm tra KHÓA. Muốn kiểm tra giá trị phải dùng `.values()`: 80 không phải khóa, 'Joel' không phải giá trị, còn 80 là một giá trị.",
  "trap": "Kiểm tra khóa bằng `in dict` nhanh (bảng băm) hơn tìm trong list các khóa.",
  "id": "L1-18"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "print(any([0, 0, 0, 1]), all([0, 0, 0, 1]), any([]), all([]))",
  "options": [
   "True False False True",
   "True False True True",
   "True True False False",
   "False False False True"
  ],
  "answer": 0,
  "explain": "`any` là True nếu có ít nhất một phần tử đúng; `all` là True nếu mọi phần tử đúng. Với list rỗng: any([]) = False, nhưng all([]) = True (không có phần tử nào vi phạm).",
  "trap": "all([]) là True – “đúng một cách hiển nhiên”.",
  "id": "L1-19"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "print(repr(0 or 'a'), repr('' and 'b'), repr(None or 0))",
  "options": [
   "'a' '' 0",
   "'a' 'b' 0",
   "0 '' None",
   "'a' '' None"
  ],
  "answer": 0,
  "explain": "`or` trả về toán hạng đầu nếu nó truthy, ngược lại trả về toán hạng sau. `and` trả về toán hạng đầu nếu nó falsy, ngược lại trả về toán hạng sau. Kết quả không nhất thiết là bool.",
  "trap": null,
  "id": "L1-20"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "def add(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(add(1), add(2))",
  "options": [
   "[1, 2] [1, 2]",
   "[1] [2]",
   "[1, 2] [2]",
   "[1] [1, 2]"
  ],
  "answer": 0,
  "explain": "Giá trị mặc định `lst=[]` chỉ được tạo MỘT lần lúc định nghĩa hàm và dùng chung cho mọi lần gọi. Cả hai lời gọi trả về cùng một list nên in ra [1, 2] [1, 2].",
  "trap": "Không bao giờ dùng list/dict rỗng làm giá trị mặc định; dùng `None` rồi tạo mới trong hàm.",
  "id": "L1-21"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "pairs = [(2, 'two'), (3, 'three'), (1, 'one'), (4, 'four')]\npairs.sort(key=lambda p: p[1])\nprint(pairs[0])",
  "options": [
   "(4, 'four')",
   "(1, 'one')",
   "(2, 'two')",
   "(3, 'three')"
  ],
  "answer": 0,
  "explain": "Khóa sắp xếp là `p[1]` – tên bằng chữ – nên sắp theo thứ tự bảng chữ cái: four < one < three < two.",
  "trap": "Slide dùng `p[0]` (sắp theo số). Đọc kỹ chỉ số trong lambda!",
  "id": "L1-22"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "m = map(lambda x: x * 2, [1, 2, 3])\nprint(list(m), list(m))",
  "options": [
   "[2, 4, 6] []",
   "[2, 4, 6] [2, 4, 6]",
   "[] [2, 4, 6]",
   "Báo lỗi TypeError"
  ],
  "answer": 0,
  "explain": "`map` trả về iterator dùng một lần. Lần `list(m)` đầu tiên tiêu thụ hết, lần thứ hai chỉ còn list rỗng.",
  "trap": "Iterator (map, filter, zip, range…) khác list: duyệt xong là cạn (range là ngoại lệ, duyệt lại được).",
  "id": "L1-23"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "gradeBook = [['James', 100], ['Tom', 90], ['Mary', 95]]\nnames, grades = zip(*gradeBook)\nprint(names, grades)",
  "options": [
   "('James', 'Tom', 'Mary') (100, 90, 95)",
   "['James', 'Tom', 'Mary'] [100, 90, 95]",
   "Báo lỗi ValueError",
   "(100, 90, 95) ('James', 'Tom', 'Mary')"
  ],
  "answer": 0,
  "explain": "`zip(*gradeBook)` “chuyển vị” bảng: gom phần tử cùng vị trí của từng hàng, kết quả là các TUPLE (không phải list).",
  "trap": "`*` trước đối số là giải nén danh sách thành các đối số riêng biệt.",
  "id": "L1-24"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "print(3.5, 7 // 2, int(7 / 2), 7 / 2.0, round(2.5), round(3.5))",
  "options": [
   "3.5 3 3 3.5 2 4",
   "3.5 3 3 3.5 3 4",
   "3.5 4 3 3.5 2 4",
   "3.5 3 4 3.5 3 4"
  ],
  "answer": 0,
  "explain": "Hàm `round` của Python 3 làm tròn về số CHẴN gần nhất khi đúng .5 (banker's rounding): round(2.5) = 2, round(3.5) = 4.",
  "trap": "round(2.5) không phải 3!",
  "id": "L1-25"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "s = 'abcdefg'\ns[:2] = 'AB'\nprint(s)",
  "options": [
   "Báo lỗi TypeError",
   "ABcdefg",
   "abcdefg",
   "AB"
  ],
  "answer": 0,
  "explain": "Chuỗi là bất biến, không thể gán vào một lát cắt. Phải tạo chuỗi mới: `s = 'AB' + s[2:]`.",
  "trap": null,
  "id": "L1-26"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "out = []\nfor x in range(10):\n    if x == 3:\n        continue\n    if x == 5:\n        break\n    out.append(x)\nprint(out)",
  "options": [
   "[0, 1, 2, 4]",
   "[0, 1, 2, 4, 5]",
   "[0, 1, 2]",
   "[0, 1, 2, 3, 4]"
  ],
  "answer": 0,
  "explain": "`continue` bỏ qua phần còn lại của lần lặp hiện tại (bỏ 3); `break` thoát hẳn vòng lặp khi x = 5 (5 chưa được thêm).",
  "trap": null,
  "id": "L1-27"
 },
 {
  "lesson": 1,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "a = [0, 1, 2, 3, 4]\nb = a\nc = a[:]\nprint(a == b, a is b, a == c, a is c)",
  "options": [
   "True True True False",
   "True True True True",
   "True False True False",
   "True True False False"
  ],
  "answer": 0,
  "explain": "b là CÙNG đối tượng với a (== và is đều True). c là bản sao: bằng giá trị (==) nhưng khác đối tượng (is False).",
  "trap": null,
  "id": "L1-28"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "squares = [x {{0}} 2 for x in range({{1}})]\nprint(squares)",
  "answers": [
   [
    "**"
   ],
   [
    "5"
   ]
  ],
  "expect": "[0, 1, 4, 9, 16]",
  "hint": null,
  "explain": "Lũy thừa dùng `**` (dấu `^` là XOR). `range(5)` sinh 0..4 nên kết quả là [0, 1, 4, 9, 16].",
  "trap": "`x ^ 2` là phép XOR bit, không phải bình phương.",
  "id": "L1-29"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "x, y = 2, 3\n{{0}} = {{1}}   # hoán đổi giá trị\nprint(x, y)",
  "answers": [
   [
    "x, y",
    "x,y"
   ],
   [
    "y, x",
    "y,x"
   ]
  ],
  "expect": "3 2",
  "hint": null,
  "explain": "Gán bộ (tuple unpacking): `x, y = y, x` hoán đổi mà không cần biến tạm.",
  "trap": null,
  "id": "L1-30"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "grades = {\"Joel\": 80, \"Tim\": 95}\nkates_grade = grades.{{0}}(\"Kate\", {{1}})   # không có khóa -> trả về 0, không báo lỗi\nprint(kates_grade)",
  "answers": [
   [
    "get"
   ],
   [
    "0"
   ]
  ],
  "expect": "0",
  "hint": null,
  "explain": "`dict.get(khóa, mặc_định)` trả về giá trị mặc định nếu khóa không tồn tại thay vì ném KeyError.",
  "trap": null,
  "id": "L1-31"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "def subtract(a=0, b=0):\n    return a - b\n\nprint(subtract({{0}} = 5))   # chỉ truyền b, kết quả là -5",
  "answers": [
   [
    "b"
   ]
  ],
  "expect": "-5",
  "hint": null,
  "explain": "Gọi hàm bằng đối số đặt tên `b=5`; `a` giữ giá trị mặc định 0 nên 0 - 5 = -5.",
  "trap": null,
  "id": "L1-32"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "single = (1{{0}})          # tạo tuple có đúng một phần tử\nprint(type(single).__name__)",
  "answers": [
   [
    ","
   ]
  ],
  "expect": "tuple",
  "hint": null,
  "explain": "Tuple 1 phần tử bắt buộc có dấu phẩy: `(1,)`. Không có dấu phẩy thì chỉ là số 1.",
  "trap": null,
  "id": "L1-33"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "gradeBook = [['James', 100], ['Tom', 90], ['Mary', 95]]\nnames, grades = {{0}}(*gradeBook)\nprint(grades)",
  "answers": [
   [
    "zip"
   ]
  ],
  "expect": "(100, 90, 95)",
  "hint": null,
  "explain": "`zip(*bảng)` tách các cột của bảng thành các tuple riêng.",
  "trap": null,
  "id": "L1-34"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "from {{0}} import reduce\nprint(reduce(lambda x, y: x {{1}} y, range(1, 5)))   # 1*2*3*4",
  "answers": [
   [
    "functools"
   ],
   [
    "*"
   ]
  ],
  "expect": "24",
  "hint": null,
  "explain": "`reduce` nằm trong `functools`. Hàm lambda nhân dồn hai phần tử một: 1*2*3*4 = 24.",
  "trap": null,
  "id": "L1-35"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "grades = {\"Joel\": 80, \"Tim\": 95}\ntry:\n    kates_grade = grades[\"Kate\"]\nexcept {{0}}:\n    print(\"no grade for Kate!\")",
  "answers": [
   [
    "KeyError"
   ]
  ],
  "expect": "no grade for Kate!",
  "hint": null,
  "explain": "Truy cập khóa không tồn tại trong dict ném `KeyError`.",
  "trap": null,
  "id": "L1-36"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "a = [1, 2, 3]\nb = a{{0}}          # bản sao độc lập của a\nb[0] = 100\nprint(a)",
  "answers": [
   [
    "[:]",
    ".copy()"
   ]
  ],
  "expect": "[1, 2, 3]",
  "hint": null,
  "explain": "Cắt toàn bộ `a[:]` (hoặc `a.copy()`) tạo bản sao nông. Không có nó thì b và a là một.",
  "trap": null,
  "id": "L1-37"
 },
 {
  "lesson": 1,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "grades = {\"Joel\": 80, \"Tim\": 95, \"Kate\": 100}\nranked = sorted(grades.items(), key={{0}} pair: pair[1], reverse=True)\nprint(ranked[0])",
  "answers": [
   [
    "lambda"
   ]
  ],
  "expect": "('Kate', 100)",
  "hint": null,
  "explain": "Hàm vô danh khai báo bằng từ khóa `lambda`. Sắp theo điểm (phần tử thứ 2) giảm dần nên người đầu là Kate.",
  "trap": null,
  "id": "L1-38"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Điều nào sau đây ĐÚNG về `ndarray` của NumPy?",
  "code": null,
  "options": [
   "Mọi phần tử phải cùng một kiểu dữ liệu (dtype) và mảng có `shape` xác định",
   "Có thể trộn số, chuỗi, bool tùy ý mà vẫn giữ nguyên kiểu từng phần tử như list",
   "Mỗi hàng được phép có độ dài khác nhau",
   "Kích thước tự động giãn ra khi gán vào chỉ số vượt giới hạn"
  ],
  "answer": 0,
  "explain": "ndarray lưu dữ liệu ĐỒNG NHẤT kiểu nên tính toán vector hóa rất nhanh. Trộn kiểu sẽ bị ép về một kiểu chung.",
  "trap": "`np.array([1, 2.5, True])` cho toàn số thực; `np.array([1, 'a'])` cho toàn chuỗi.",
  "id": "L2-01"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Cho `a = np.arange(5)`, `b = a[1:4]`, sau đó `b[0] = 100`. Giá trị của `a`?",
  "code": null,
  "options": [
   "`a` cũng bị thay đổi vì lát cắt là một VIEW (dùng chung bộ nhớ)",
   "`a` giữ nguyên vì lát cắt luôn là bản sao",
   "`a` báo lỗi vì lát cắt chỉ đọc",
   "`a` giữ nguyên vì NumPy copy-on-write mặc định"
  ],
  "answer": 0,
  "explain": "Với NumPy, lát cắt cơ bản (a[1:4]) là view. Muốn bản sao độc lập phải gọi `.copy()`.",
  "trap": "Khác với list của Python: cắt list tạo bản sao, cắt ndarray tạo view.",
  "id": "L2-02"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Chỉ mục bằng danh sách (`a[[0, 2]]`) hoặc bằng mảng bool (`a[a > 5]`) trả về?",
  "code": null,
  "options": [
   "Một BẢN SAO (copy) của dữ liệu",
   "Một view dùng chung bộ nhớ với a",
   "Luôn là view nếu mảng là 1 chiều",
   "Một iterator lazy"
  ],
  "answer": 0,
  "explain": "Slicing cơ bản → view; fancy indexing (list/mảng chỉ mục, mảng bool) → copy. Tuy nhiên gán `a[a < 70] = 70` vẫn sửa trực tiếp a.",
  "trap": null,
  "id": "L2-03"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Khác biệt giữa `np.arange(0, 5, 0.5)` và `np.linspace(0, 5, 11)`?",
  "code": null,
  "options": [
   "arange KHÔNG gồm điểm cuối (10 phần tử), linspace GỒM điểm cuối (11 phần tử)",
   "Hai hàm luôn cho kết quả giống hệt nhau",
   "arange gồm điểm cuối còn linspace thì không",
   "Cả hai đều không gồm điểm cuối"
  ],
  "answer": 0,
  "explain": "`arange(start, stop, step)` giống `range` – loại trừ stop và dùng BƯỚC. `linspace(start, stop, n)` – gồm stop và dùng SỐ ĐIỂM.",
  "trap": null,
  "id": "L2-04"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Với mảng 2 chiều `a`, `a.sum(axis=0)` thực hiện điều gì?",
  "code": null,
  "options": [
   "Cộng dọc theo các hàng, cho ra một tổng cho MỖI CỘT",
   "Cộng dọc theo các cột, cho ra một tổng cho mỗi hàng",
   "Cộng toàn bộ phần tử thành một số",
   "Cộng đường chéo chính"
  ],
  "answer": 0,
  "explain": "axis=0 là trục hàng: phép tính “đi xuống” qua các hàng và loại bỏ trục đó. Kết quả có số phần tử bằng số cột.",
  "trap": "Nhớ: axis=0 → kết quả theo cột; axis=1 → kết quả theo hàng.",
  "id": "L2-05"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Vì sao `map(lambda x: x**2, a)` trông nhanh hơn cả NumPy trong phép đo `timeit` ở slide?",
  "code": null,
  "options": [
   "Vì `map` lazy – nó chưa hề tính toán gì khi được gọi",
   "Vì map được viết bằng C và tối ưu hơn NumPy",
   "Vì map dùng nhiều lõi CPU",
   "Vì lambda được biên dịch sẵn"
  ],
  "answer": 0,
  "explain": "Trong Python 3, map chỉ tạo iterator. Công việc thật chỉ xảy ra khi duyệt. Vector hóa của NumPy nhanh hơn vòng for hàng trăm lần.",
  "trap": null,
  "id": "L2-06"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Với hai mảng `a`, `b` cùng kích thước, `a * b` là gì?",
  "code": null,
  "options": [
   "Nhân TỪNG PHẦN TỬ tương ứng (element-wise)",
   "Nhân ma trận",
   "Tích vô hướng (dot product) trả về một số",
   "Nhân ma trận chỉ khi a, b là vuông"
  ],
  "answer": 0,
  "explain": "Toán tử `*` luôn là nhân theo phần tử. Nhân ma trận dùng `a.dot(b)`, `np.dot(a, b)` hoặc `a @ b`.",
  "trap": null,
  "id": "L2-07"
 },
 {
  "lesson": 2,
  "type": "theory",
  "q": "Muốn chuẩn hóa mỗi CỘT điểm về thang 100 theo điểm cao nhất của cột đó, ta cần lấy giá trị lớn nhất theo:",
  "code": null,
  "options": [
   "`g.max(axis=0)`",
   "`g.max(axis=1)`",
   "`g.max()`",
   "`g.max(axis=-1)` cho cột đầu tiên"
  ],
  "answer": 0,
  "explain": "Cột là các kỳ thi, nên max theo từng cột là `max(axis=0)`. Sau đó nhân với `diag(100/maxInExam)` hoặc chia broadcasting.",
  "trap": "`g.max()` không có axis chỉ cho một số duy nhất của toàn bảng.",
  "id": "L2-08"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.arange(6).reshape(2, 3)\nprint(a[:, 1], a[1][2], a[1, :2])",
  "options": [
   "[1 4] 5 [3 4]",
   "[1 4] 5 [3 4 5]",
   "[3 4] 2 [0 1]",
   "[0 3] 4 [3 4]"
  ],
  "answer": 0,
  "explain": "`a = [[0 1 2], [3 4 5]]`. `a[:, 1]` là cột 1 = [1 4]; `a[1][2]` = 5; `a[1, :2]` là hai phần tử đầu của hàng 1 = [3 4].",
  "trap": null,
  "id": "L2-09"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.arange(5)\nb = a[1:4]\nb[0] = 100\nc = a.copy()\nc[1] = -1\nprint(a, c)",
  "options": [
   "[  0 100   2   3   4] [ 0 -1  2  3  4]",
   "[0 1 2 3 4] [ 0 -1  2  3  4]",
   "[  0 100   2   3   4] [  0 100   2   3   4]",
   "[0 1 2 3 4] [  0 -1  2  3  4]"
  ],
  "answer": 0,
  "explain": "b là view nên sửa b làm đổi a. c là bản sao nên sửa c không ảnh hưởng a (và c được copy SAU khi a đã bị sửa).",
  "trap": "Chú ý thứ tự: c = a.copy() xảy ra sau b[0] = 100 nên c[2..] giữ giá trị của a lúc đó.",
  "id": "L2-10"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\nprint(g[[0, 2], [0, 2]])\nprint(g[np.ix_([0, 2], [0, 2])])",
  "options": [
   "[79 84]\n[[79 60]\n [99 84]]",
   "[79 99]\n[[79 60]\n [99 84]]",
   "[[79 60]\n [99 84]]\n[[79 60]\n [99 84]]",
   "[79 60 99 84]\n[[79 99]\n [60 84]]"
  ],
  "answer": 0,
  "explain": "`g[[0, 2], [0, 2]]` ghép các cặp chỉ số theo từng cặp → các phần tử (0,0) và (2,2) = [79 84]. Muốn lấy KHỐI con gồm hàng 0, 2 và cột 0, 2 phải dùng `np.ix_`.",
  "trap": "Fancy indexing hai danh sách ghép cặp, không tạo tích Descartes.",
  "id": "L2-11"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\ng[g < 70] = 70\nprint(g[1:3])",
  "options": [
   "[[95 70 70]\n [99 70 84]]",
   "[[95 60 61]\n [99 67 84]]",
   "[[95 70 70]\n [99 70 70]]",
   "[[70 70 70]\n [70 70 70]]"
  ],
  "answer": 0,
  "explain": "Mặt nạ bool `g < 70` chọn các điểm < 70 và gán thành 70. Hàng 1 thành [95 70 70], hàng 2 thành [99 70 84].",
  "trap": "Gán qua mặt nạ SỬA TRỰC TIẾP mảng g, dù fancy indexing để đọc là bản sao.",
  "id": "L2-12"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.array([[4, 1, 2], [2, 2, 1], [1, 1, 4]])\nprint(a.sum(axis=0), a.sum(1), a.sum())",
  "options": [
   "[7 4 7] [7 5 6] 18",
   "[7 5 6] [7 4 7] 18",
   "[7 4 7] [7 5 6] 9",
   "[7 5 6] [7 4 7] 9"
  ],
  "answer": 0,
  "explain": "axis=0: tổng từng cột = [7 4 7]; axis=1: tổng từng hàng = [7 5 6]; không có axis: tổng tất cả = 18.",
  "trap": null,
  "id": "L2-13"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.arange(5)\nprint(a * a, a.dot(a))",
  "options": [
   "[ 0  1  4  9 16] 30",
   "[ 0  1  4  9 16] [ 0  1  4  9 16]",
   "30 30",
   "[ 0  1  4  9 16] 16"
  ],
  "answer": 0,
  "explain": "`a * a` nhân từng phần tử cho mảng [0 1 4 9 16]; `a.dot(a)` là tích vô hướng = 0+1+4+9+16 = 30.",
  "trap": null,
  "id": "L2-14"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.array([1, 2, 3])\nprint(a / 2, a // 2, (a * 2.5).astype(int))",
  "options": [
   "[0.5 1.  1.5] [0 1 1] [2 5 7]",
   "[0 1 1] [0.5 1.  1.5] [2 5 7]",
   "[0.5 1.  1.5] [0.5 1.  1.5] [2 5 8]",
   "[0.5 1.  1.5] [1 1 2] [2 5 7]"
  ],
  "answer": 0,
  "explain": "`/` cho số thực [0.5 1.  1.5]; `//` chia nguyên [0 1 1]; `a*2.5` = [2.5 5. 7.5] rồi `astype(int)` CẮT PHẦN THẬP PHÂN → [2 5 7].",
  "trap": "astype(int) cắt bỏ (truncate), không làm tròn: 2.5 → 2, 7.5 → 7.",
  "id": "L2-15"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nprint(np.array([1, 2.5, True]), np.array([1, 'a']))",
  "options": [
   "[1.  2.5 1. ] ['1' 'a']",
   "[1.  2.5 1. ] [1 'a']",
   "[1 2 1] ['1' 'a']",
   "[1.  2.5 True] ['1' 'a']"
  ],
  "answer": 0,
  "explain": "NumPy ép mọi phần tử về MỘT kiểu chung: số nguyên + float + bool → float; số + chuỗi → chuỗi.",
  "trap": null,
  "id": "L2-16"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.array([[4, 1, 2], [2, 2, 1], [1, 1, 4]])\na.sort()\nprint(a)",
  "options": [
   "[[1 2 4]\n [1 2 2]\n [1 1 4]]",
   "[[1 1 4]\n [1 2 2]\n [2 2 4]]",
   "[[1 1 1]\n [2 2 1]\n [4 2 4]]",
   "[[4 2 1]\n [2 2 1]\n [4 1 1]]"
  ],
  "answer": 0,
  "explain": "`a.sort()` mặc định sắp xếp theo trục CUỐI (axis=-1), tức là từng hàng độc lập và sửa tại chỗ. Muốn sắp theo cột phải gọi `a.sort(axis=0)`.",
  "trap": null,
  "id": "L2-17"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nprint(len(np.arange(0, 5, 0.5)), len(np.linspace(0, 5, 11)), np.linspace(0, 1, 4))",
  "options": [
   "10 11 [0.         0.33333333 0.66666667 1.        ]",
   "11 11 [0.   0.33 0.67 1.  ]",
   "10 10 [0.   0.25 0.5  0.75]",
   "11 10 [0.         0.33333333 0.66666667 1.        ]"
  ],
  "answer": 0,
  "explain": "arange(0, 5, 0.5) loại trừ 5 → 10 phần tử; linspace(0, 5, 11) gồm 5 → 11 phần tử; linspace(0, 1, 4) chia đoạn [0,1] thành 4 điểm.",
  "trap": null,
  "id": "L2-18"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\nprint(g.dot([0.3, 0.3, 0.4]).round(1))",
  "options": [
   "[76.2 70.9 83.4 84.4]",
   "[79.3 72.1 83.0 90.3]",
   "[234. 216. 250. 249.]",
   "[ 76.2  70.9  83.4 142.2]"
  ],
  "answer": 0,
  "explain": "`g.dot(w)` là phép nhân ma trận–vector: mỗi hàng nhân với trọng số [0.3, 0.3, 0.4] → điểm trung bình có trọng số của từng sinh viên.",
  "trap": null,
  "id": "L2-19"
 },
 {
  "lesson": 2,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nnames, idx = np.unique(['Amy', 'Frank', 'Amy', 'Katy', 'Emma', 'James'], return_inverse=True)\nprint(names, idx)",
  "options": [
   "['Amy' 'Emma' 'Frank' 'James' 'Katy'] [0 2 0 4 1 3]",
   "['Amy' 'Frank' 'Katy' 'Emma' 'James'] [0 1 0 2 3 4]",
   "['Amy' 'Emma' 'Frank' 'James' 'Katy'] [0 1 0 3 4 2]",
   "['Amy' 'Emma' 'Frank' 'James' 'Katy'] [0 2 0 4 3 1]"
  ],
  "answer": 0,
  "explain": "`np.unique` trả về các giá trị duy nhất ĐÃ SẮP XẾP theo bảng chữ cái, và `return_inverse` cho biết mỗi phần tử gốc ứng với chỉ số nào trong danh sách đó (Frank → 2, Katy → 4, Emma → 1, James → 3).",
  "trap": null,
  "id": "L2-20"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\nfinal_exam = g[{{0}}, 2]       # điểm cuối kỳ của TẤT CẢ sinh viên\nprint(final_exam)",
  "answers": [
   [
    ":"
   ]
  ],
  "expect": "[60 61 84 97]",
  "hint": null,
  "explain": "Dấu `:` chọn toàn bộ hàng; `g[:, 2]` lấy cột số 2.",
  "trap": null,
  "id": "L2-21"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\nfailed = g[g[:, 2] {{0}} 70, :]    # các hàng có điểm cuối kỳ dưới 70\nprint(failed)",
  "answers": [
   [
    "<"
   ]
  ],
  "expect": "[[79 95 60]\n [95 60 61]]",
  "hint": null,
  "explain": "Mặt nạ bool `g[:, 2] < 70` chọn những hàng thỏa mãn; hai hàng đầu có điểm cuối kỳ 60 và 61 nên được chọn.",
  "trap": null,
  "id": "L2-22"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\nmean_per_exam = g.mean(axis={{0}})    # điểm trung bình của MỖI kỳ thi (mỗi cột)\nprint(mean_per_exam)",
  "answers": [
   [
    "0"
   ]
  ],
  "expect": "[87.25 74.5  75.5 ]",
  "hint": null,
  "explain": "Trung bình theo cột (mỗi kỳ thi) là `axis=0`. axis=1 sẽ cho trung bình từng sinh viên.",
  "trap": null,
  "id": "L2-23"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nx = np.{{0}}(0, 5, 100)        # 100 điểm cách đều từ 0 đến 5, gồm cả 5\nprint(len(x), x[-1])",
  "answers": [
   [
    "linspace"
   ]
  ],
  "expect": "100 5.0",
  "hint": null,
  "explain": "`linspace(start, stop, n)` gồm cả điểm cuối. `arange` dùng bước, không dùng số điểm.",
  "trap": null,
  "id": "L2-24"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\ng2 = g.{{0}}()        # bản sao độc lập\ng2[1, :] = 100\nprint(g[1])",
  "answers": [
   [
    "copy"
   ]
  ],
  "expect": "[95 60 61]",
  "hint": null,
  "explain": "`.copy()` tạo bản sao độc lập nên sửa g2 không ảnh hưởng g.",
  "trap": null,
  "id": "L2-25"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\na = np.arange(6).reshape(2, 3)\nprint(a.{{0}})                 # chuyển vị: 3 hàng, 2 cột",
  "answers": [
   [
    "T"
   ]
  ],
  "expect": "[[0 3]\n [1 4]\n [2 5]]",
  "hint": null,
  "explain": "`.T` là chuyển vị: shape (2, 3) → (3, 2).",
  "trap": null,
  "id": "L2-26"
 },
 {
  "lesson": 2,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ng = np.array([[79, 95, 60],\n              [95, 60, 61],\n              [99, 67, 84],\n              [76, 76, 97]])\n\nweighted = g.{{0}}([0.3, 0.3, 0.4])   # điểm có trọng số của từng sinh viên\nprint(weighted.round(1))",
  "answers": [
   [
    "dot"
   ]
  ],
  "expect": "[76.2 70.9 83.4 84.4]",
  "hint": null,
  "explain": "Nhân ma trận (4×3) với vector 3 phần tử dùng `dot` (hoặc toán tử @), không phải `*`.",
  "trap": null,
  "id": "L2-27"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Lợi ích cốt lõi của việc pandas gán NHÃN (index) cho dữ liệu là gì?",
  "code": null,
  "options": [
   "Tự động căn chỉnh theo nhãn khi cộng/nối bảng, tránh nhầm lẫn lệch dữ liệu",
   "Làm dữ liệu chiếm ít bộ nhớ hơn mảng NumPy",
   "Tự động loại bỏ mọi giá trị thiếu",
   "Cho phép lưu nhiều kiểu dữ liệu trong cùng một CỘT"
  ],
  "answer": 0,
  "explain": "Phép toán giữa hai Series/DataFrame được thực hiện theo nhãn (auto-alignment); nhãn nào chỉ có ở một phía cho kết quả NaN.",
  "trap": null,
  "id": "L3-01"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Với `S = pd.Series(range(4), index=['zero','one','two','three'])`: so sánh `S['zero':'two']` và `S[:2]`?",
  "code": null,
  "options": [
   "Cắt theo NHÃN thì gồm cả điểm cuối (3 phần tử); cắt theo VỊ TRÍ thì loại trừ điểm cuối (2 phần tử)",
   "Cả hai đều loại trừ điểm cuối, cùng cho 2 phần tử",
   "Cả hai đều gồm điểm cuối",
   "Cắt theo nhãn loại trừ điểm cuối, cắt theo vị trí gồm điểm cuối"
  ],
  "answer": 0,
  "explain": "Lát cắt bằng nhãn (`loc`) là đóng ở cả hai đầu; lát cắt bằng vị trí (`iloc`, hoặc số nguyên) là nửa mở như list/NumPy.",
  "trap": "`loc['a':'c']` GỒM 'c' – khác mọi quy ước slice thông thường của Python.",
  "id": "L3-02"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "`df.dropna()`, `df.fillna(0)`, `df.drop(['r1'])` mặc định hoạt động thế nào?",
  "code": null,
  "options": [
   "Trả về một đối tượng MỚI, df gốc không đổi (trừ khi dùng `inplace=True`)",
   "Sửa trực tiếp df gốc và trả về None",
   "Sửa trực tiếp df gốc và trả về chính df",
   "Chỉ sửa df gốc khi df có dưới 1000 dòng"
  ],
  "answer": 0,
  "explain": "Các phương thức này theo phong cách MATLAB: trả về kết quả mới. Quên gán lại (`df = df.dropna()`) là lỗi thường gặp.",
  "trap": "Gọi `df.dropna()` mà không gán lại thì df vẫn còn nguyên NaN.",
  "id": "L3-03"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "`frame.apply(f)` (không truyền `axis`) áp dụng hàm f lên đâu?",
  "code": null,
  "options": [
   "Từng CỘT (axis=0): f nhận vào một Series là cả cột",
   "Từng HÀNG: f nhận vào một Series là cả hàng",
   "Từng ô riêng lẻ của bảng",
   "Toàn bộ bảng như một mảng 1 chiều"
  ],
  "answer": 0,
  "explain": "`apply` mặc định theo cột; `axis=1` áp theo hàng. Muốn áp lên TỪNG Ô dùng `applymap` (nay là `DataFrame.map`).",
  "trap": "`axis=0` nghĩa là “đi dọc theo các hàng” nên mỗi lần f nhận một cột.",
  "id": "L3-04"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Vì sao thường phải chuẩn hóa (re-scale) dữ liệu trước khi tính khoảng cách giữa các mẫu?",
  "code": null,
  "options": [
   "Vì các cột có đơn vị/thang đo khác nhau (inch, lb, cm…) làm cột có số lớn lấn át kết quả",
   "Để pandas có thể đọc được file CSV",
   "Để loại bỏ các giá trị NaN trong dữ liệu",
   "Vì khoảng cách Euclid chỉ tính được với số trong [0, 1]"
  ],
  "answer": 0,
  "explain": "Slide: khoảng cách A–B, A–C, B–C đổi thứ tự khi chiều cao tính bằng inch hay feet. Chuẩn hóa làm các thuộc tính đóng góp công bằng.",
  "trap": null,
  "id": "L3-05"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Phép biến đổi nào đưa mỗi cột về đúng khoảng [0, 1]?",
  "code": null,
  "options": [
   "Min-max: (x − min) / (max − min)",
   "Z-score: (x − mean) / std",
   "Mean scaling: x / mean",
   "Vector length: x / ‖x‖ rồi nhân 100"
  ],
  "answer": 0,
  "explain": "Z-score cho trung bình 0, độ lệch chuẩn 1 nhưng KHÔNG bị chặn trong [0, 1]. Min-max đưa min → 0 và max → 1.",
  "trap": null,
  "id": "L3-06"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Với một Series `s`, `s.std()` của pandas và `np.std(s.values)` của NumPy khác nhau thế nào?",
  "code": null,
  "options": [
   "pandas mặc định ddof=1 (chia n−1), NumPy mặc định ddof=0 (chia n) nên kết quả khác nhau",
   "Hoàn toàn giống nhau vì cùng là độ lệch chuẩn",
   "pandas chia n, NumPy chia n−1",
   "pandas trả về phương sai, NumPy trả về độ lệch chuẩn"
  ],
  "answer": 0,
  "explain": "Độ lệch chuẩn mẫu (pandas) chia cho n−1; độ lệch chuẩn tổng thể (NumPy) chia cho n. Chênh lệch nhỏ dần khi n lớn.",
  "trap": "Hàm `zscore` trong slide dùng `series.std()` của pandas (ddof=1).",
  "id": "L3-07"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Hàm nào chuyển MỘT CHUỖI JSON thành đối tượng Python (dict/list)?",
  "code": null,
  "options": [
   "`json.loads(chuoi)`",
   "`json.dumps(chuoi)`",
   "`json.dump(chuoi)`",
   "`pickle.loads(chuoi)`"
  ],
  "answer": 0,
  "explain": "`loads` (load from string): chuỗi → đối tượng. `dumps`: đối tượng → chuỗi. `load`/`dump` làm việc với FILE.",
  "trap": "Chữ `s` trong loads/dumps = string.",
  "id": "L3-08"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Chuỗi nào là JSON HỢP LỆ?",
  "code": null,
  "options": [
   "`{\"name\": \"Wes\", \"pet\": null}`",
   "`{'name': 'Wes', 'pet': null}`",
   "`{\"name\": \"Wes\", \"pet\": None}`",
   "`{\"name\": \"Wes\", \"pet\": nan,}`"
  ],
  "answer": 0,
  "explain": "JSON bắt buộc dùng dấu nháy KÉP cho chuỗi và `null` (không phải None) cho giá trị rỗng.",
  "trap": null,
  "id": "L3-09"
 },
 {
  "lesson": 3,
  "type": "theory",
  "q": "Với Series có MultiIndex (cấp ngoài 'a','b','c', cấp trong 'i','ii',…), `s.unstack()` làm gì?",
  "code": null,
  "options": [
   "Đưa cấp chỉ mục trong cùng lên thành các CỘT, tạo DataFrame (ô vắng thành NaN)",
   "Gộp tất cả thành một Series với chỉ mục phẳng",
   "Xóa cấp chỉ mục ngoài",
   "Sắp xếp lại chỉ mục theo thứ tự giảm dần"
  ],
  "answer": 0,
  "explain": "`unstack` xoay cấp trong thành cột; `stack` làm ngược lại (gập cột thành cấp chỉ mục).",
  "trap": null,
  "id": "L3-10"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\nobj4 = pd.Series({'Texas': 10, 'Ohio': 20, 'Oregon': 15, 'Utah': 18},\n                 index=['Texas', 'Ohio', 'Oregon', 'Iowa'])\nobj5 = pd.Series({'Ohio': 20, 'Oregon': 15, 'Texas': 10, 'Utah': 18})\nprint((obj4 + obj5).sort_index().tolist())",
  "options": [
   "[nan, 40.0, 30.0, 20.0, nan]",
   "[10.0, 40.0, 30.0, 20.0, 18.0]",
   "[nan, 20.0, 15.0, 10.0, nan]",
   "[40.0, 30.0, 20.0]"
  ],
  "answer": 0,
  "explain": "Cộng theo NHÃN: Ohio 40, Oregon 30, Texas 20. Iowa (NaN ở obj4, vắng ở obj5) và Utah (vắng ở obj4) đều ra NaN. Thứ tự sau `sort_index`: Iowa, Ohio, Oregon, Texas, Utah.",
  "trap": "Cộng Series không cộng theo vị trí mà theo nhãn; nhãn vắng ở một phía → NaN.",
  "id": "L3-11"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\nS = pd.Series(range(4), index=['zero', 'one', 'two', 'three'])\nprint(S['zero':'two'].tolist(), S[:2].tolist(), S[S > 1].tolist())",
  "options": [
   "[0, 1, 2] [0, 1] [2, 3]",
   "[0, 1] [0, 1] [2, 3]",
   "[0, 1, 2] [0, 1, 2] [2, 3]",
   "[0, 1, 2] [0, 1] [1, 2, 3]"
  ],
  "answer": 0,
  "explain": "`S['zero':'two']` cắt theo nhãn nên gồm 'two' → [0, 1, 2]. `S[:2]` cắt theo vị trí → [0, 1]. `S[S > 1]` lọc giá trị > 1 → [2, 3].",
  "trap": null,
  "id": "L3-12"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\n\nprint(frame.loc['r1':'r2'].shape, frame.iloc[0:1].shape, frame.loc['r2':'r3'].shape)",
  "options": [
   "(2, 3) (1, 3) (2, 3)",
   "(1, 3) (1, 3) (1, 3)",
   "(2, 3) (0, 3) (2, 3)",
   "(1, 3) (1, 3) (2, 3)"
  ],
  "answer": 0,
  "explain": "`loc` gồm cả hai đầu: 'r1':'r2' → 2 hàng, 'r2':'r3' → 2 hàng. `iloc[0:1]` loại trừ chỉ số 1 → 1 hàng.",
  "trap": "loc đóng hai đầu, iloc nửa mở.",
  "id": "L3-13"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\n\nframe2 = frame.drop(['r1'])\nframe.drop(['c1'], axis=1)\nprint(frame.shape, frame2.shape)",
  "options": [
   "(3, 3) (2, 3)",
   "(3, 2) (2, 3)",
   "(2, 2) (2, 3)",
   "(3, 3) (3, 3)"
  ],
  "answer": 0,
  "explain": "`drop` trả về đối tượng mới. Dòng thứ hai không gán kết quả nên frame không đổi (3, 3); frame2 đã bỏ hàng 'r1' → (2, 3).",
  "trap": "Không gán lại kết quả của drop thì không có gì thay đổi.",
  "id": "L3-14"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\ndata = pd.DataFrame([[1, 2, 3],\n                     [1, np.nan, np.nan],\n                     [np.nan, np.nan, np.nan],\n                     [np.nan, 4, 5]])\n\nprint(data.dropna().shape, data.dropna(how='all').shape, data.dropna(axis=1, how='all').shape)",
  "options": [
   "(1, 3) (3, 3) (4, 3)",
   "(1, 3) (3, 3) (3, 3)",
   "(0, 3) (3, 3) (4, 3)",
   "(1, 3) (4, 3) (4, 3)"
  ],
  "answer": 0,
  "explain": "`dropna()` bỏ hàng có BẤT KỲ NaN → chỉ còn hàng 0. `how='all'` chỉ bỏ hàng toàn NaN (hàng 2) → 3 hàng. `axis=1, how='all'` bỏ CỘT toàn NaN – không cột nào như vậy nên vẫn (4, 3).",
  "trap": null,
  "id": "L3-15"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\ndata = pd.DataFrame([[1, 2, 3],\n                     [1, np.nan, np.nan],\n                     [np.nan, np.nan, np.nan],\n                     [np.nan, 4, 5]])\n\nprint(data.fillna(data.mean()).iloc[2].tolist())",
  "options": [
   "[1.0, 3.0, 4.0]",
   "[0.0, 0.0, 0.0]",
   "[nan, nan, nan]",
   "[1.0, 4.0, 5.0]"
  ],
  "answer": 0,
  "explain": "`data.mean()` tính trung bình từng CỘT (bỏ qua NaN): [1.0, 3.0, 4.0]. Hàng 2 toàn NaN nên được điền đúng bằng các trung bình đó.",
  "trap": null,
  "id": "L3-16"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\nf = pd.DataFrame([[8, 3, 9], [2, 5, 0], [4, 4, 8]])\nprint(f.rank(axis=1).values.tolist())",
  "options": [
   "[[2.0, 1.0, 3.0], [2.0, 3.0, 1.0], [1.5, 1.5, 3.0]]",
   "[[2, 1, 3], [2, 3, 1], [1, 2, 3]]",
   "[[2.0, 1.0, 3.0], [2.0, 3.0, 1.0], [1.0, 1.0, 3.0]]",
   "[[2.0, 1.0, 3.0], [2.0, 3.0, 1.0], [2.0, 2.0, 3.0]]"
  ],
  "answer": 0,
  "explain": "`rank` mặc định xử lý đồng hạng bằng hạng TRUNG BÌNH: hàng cuối [4, 4, 8] → hai số 4 đồng hạng 1 và 2 nên mỗi số được 1.5. Kết quả là số thực.",
  "trap": null,
  "id": "L3-17"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\nf = pd.DataFrame([[0, 5, 2], [3, 4, 5], [6, 7, 8]])\nrng = lambda x: x.max() - x.min()\nprint(f.apply(rng).tolist(), f.apply(rng, axis=1).tolist())",
  "options": [
   "[6, 3, 6] [5, 2, 2]",
   "[5, 2, 2] [6, 3, 6]",
   "[6, 3, 6] [6, 3, 6]",
   "[6, 7, 8] [0, 3, 6]"
  ],
  "answer": 0,
  "explain": "Mặc định theo CỘT: miền giá trị mỗi cột = [6, 3, 6]. `axis=1` theo HÀNG: [5, 2, 2].",
  "trap": null,
  "id": "L3-18"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\ns = pd.Series([1, 2, 3, 4])\nprint(round(s.std(), 3), round(np.std(s.values), 3), round(s.std(ddof=0), 3))",
  "options": [
   "1.291 1.118 1.118",
   "1.118 1.118 1.118",
   "1.291 1.291 1.291",
   "1.291 1.118 1.291"
  ],
  "answer": 0,
  "explain": "pandas mặc định chia n−1 → 1.291; NumPy chia n → 1.118; `ddof=0` đưa pandas về cách tính của NumPy → 1.118.",
  "trap": "Cùng là std nhưng pandas và NumPy cho kết quả khác nhau.",
  "id": "L3-19"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\ns = pd.Series([10, 20, 40])\nmm = (s - s.min()) / (s.max() - s.min())\nz = (s - s.mean()) / s.std()\nprint(mm.round(2).tolist(), z.round(2).tolist())",
  "options": [
   "[0.0, 0.33, 1.0] [-0.87, -0.22, 1.09]",
   "[0.0, 0.5, 1.0] [-1.0, 0.0, 1.0]",
   "[-0.87, -0.22, 1.09] [0.0, 0.33, 1.0]",
   "[0.0, 0.33, 1.0] [-1.22, 0.0, 1.22]"
  ],
  "answer": 0,
  "explain": "Min-max: (10, 20, 40) → (0, 1/3, 1). Z-score: trung bình 23.33, std (n−1) ≈ 15.28 → (−0.87, −0.22, 1.09).",
  "trap": null,
  "id": "L3-20"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\ns = pd.Series(np.arange(10),\n              index=[['a'] * 3 + ['b'] * 3 + ['c'] * 4, ['i', 'ii', 'iii'] * 3 + ['iv']])\nprint(s['b'].tolist(), s[:, 'ii'].tolist(), s.unstack().shape)",
  "options": [
   "[3, 4, 5] [1, 4, 7] (3, 4)",
   "[3, 4, 5] [1, 4, 7] (4, 3)",
   "[3, 4, 5] [4] (3, 4)",
   "[1, 4, 7] [3, 4, 5] (3, 4)"
  ],
  "answer": 0,
  "explain": "`s['b']` lấy nhóm cấp ngoài 'b' = [3, 4, 5]. `s[:, 'ii']` lấy 'ii' của MỌI nhóm ngoài = [1, 4, 7]. `unstack()` cho DataFrame 3 hàng (a, b, c) × 4 cột (i, ii, iii, iv).",
  "trap": null,
  "id": "L3-21"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\nobj = pd.Series([4, 7, -5, 3], index=['d', 'b', 'a', 'c'])\nobj.index[2] = 'x'\nprint(list(obj.index))",
  "options": [
   "Báo lỗi TypeError",
   "['d', 'b', 'x', 'c']",
   "['d', 'b', 'a', 'c']",
   "Báo lỗi KeyError"
  ],
  "answer": 0,
  "explain": "Đối tượng Index là BẤT BIẾN nên gán `obj.index[2] = ...` gây TypeError. Muốn đổi nhãn phải gán lại cả `obj.index = [...]`.",
  "trap": null,
  "id": "L3-22"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\nf = pd.DataFrame([[8, 3, 9], [2, 5, 0], [4, 4, 8]],\n                 index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\nprint(f.sort_values(by='c1').index.tolist(),\n      f.sort_values(axis=1, by=['r3', 'r1']).columns.tolist())",
  "options": [
   "['r2', 'r3', 'r1'] ['c2', 'c1', 'c3']",
   "['r1', 'r3', 'r2'] ['c2', 'c1', 'c3']",
   "['r2', 'r3', 'r1'] ['c1', 'c2', 'c3']",
   "['r2', 'r3', 'r1'] ['c3', 'c1', 'c2']"
  ],
  "answer": 0,
  "explain": "Sắp theo cột c1 (8, 2, 4) tăng dần → r2, r3, r1. Sắp CÁC CỘT theo hàng r3 = (4, 4, 8) rồi hàng r1 = (8, 3, 9): c2 (4, 3) < c1 (4, 8) < c3 (8, 9).",
  "trap": null,
  "id": "L3-23"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\n\nr = frame.reindex(['r1', 'r3', 'r2', 'r4'])\nprint(r.iloc[1].tolist(), r.iloc[3].tolist())",
  "options": [
   "[6.0, 7.0, 8.0] [nan, nan, nan]",
   "[6, 7, 8] [nan, nan, nan]",
   "[3.0, 4.0, 5.0] [nan, nan, nan]",
   "[6.0, 7.0, 8.0] [0.0, 0.0, 0.0]"
  ],
  "answer": 0,
  "explain": "`reindex` sắp lại theo nhãn mới: hàng thứ 2 là 'r3' = (6, 7, 8). Nhãn mới 'r4' không có dữ liệu → NaN, và vì NaN là số thực nên cả bảng được ép sang float (6.0, 7.0, 8.0).",
  "trap": "Chỉ cần một NaN, cột kiểu int bị chuyển thành float.",
  "id": "L3-24"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\nframe2 = pd.DataFrame({'year': [2000, 2001, 2002, 2001, 2002],\n                       'pop': [1.5, 1.7, 3.6, 2.4, 2.9]},\n                      index=['A', 'B', 'C', 'D', 'E'])\nval = pd.Series([10, 10, 10], index=['A', 'C', 'D'])\nframe2['debt'] = val\nprint(frame2['debt'].tolist())",
  "options": [
   "[10.0, nan, 10.0, 10.0, nan]",
   "[10.0, 10.0, 10.0, nan, nan]",
   "[10, 10, 10]",
   "Báo lỗi ValueError"
  ],
  "answer": 0,
  "explain": "Gán một Series vào cột sẽ được CĂN THEO NHÃN: A, C, D nhận 10; B và E không có → NaN (nên cả cột thành float).",
  "trap": "Nếu gán list có 3 phần tử cho bảng 5 dòng mới là ValueError – Series thì không.",
  "id": "L3-25"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\n\nprint(type(frame['c1']).__name__, type(frame[['c1']]).__name__,\n      type(frame.loc['r1']).__name__, type(frame.loc[['r1']]).__name__)",
  "options": [
   "Series DataFrame Series DataFrame",
   "Series Series Series DataFrame",
   "DataFrame DataFrame DataFrame DataFrame",
   "Series DataFrame DataFrame Series"
  ],
  "answer": 0,
  "explain": "Chọn bằng MỘT nhãn → Series (giảm chiều). Chọn bằng DANH SÁCH nhãn (dù chỉ một phần tử) → DataFrame.",
  "trap": "`frame['c1']` là Series nhưng `frame[['c1']]` là DataFrame.",
  "id": "L3-26"
 },
 {
  "lesson": 3,
  "type": "output",
  "q": "Cho file nba.csv (Lec 5) có 457 dòng dữ liệu, 9 cột; cột College thiếu 84 giá trị, cột Salary thiếu 11 giá trị. Đoạn mã sau in ra gì?",
  "code": "import pandas as pd\ndf = pd.read_csv(\"nba.csv\")\nprint(df.shape, df['Salary'].isnull().sum(), df.dropna(subset=['Salary']).shape)",
  "options": [
   "(457, 9) 11 (446, 9)",
   "(457, 9) 11 (373, 9)",
   "(446, 9) 11 (446, 9)",
   "(457, 9) 446 (11, 9)"
  ],
  "answer": 0,
  "explain": "Từ dữ liệu NBA ở Lec 5: 457 cầu thủ × 9 cột, cột Salary thiếu 11 giá trị. `dropna(subset=['Salary'])` chỉ xét cột Salary nên còn 457 − 11 = 446 hàng (thiếu College không ảnh hưởng).",
  "trap": null,
  "id": "L3-27"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\n\nby_label = frame.{{0}}['r2']        # chọn hàng theo NHÃN\nby_pos = frame.{{1}}[1]             # chọn hàng theo VỊ TRÍ\nprint(by_label.tolist(), by_pos.tolist())",
  "answers": [
   [
    "loc"
   ],
   [
    "iloc"
   ]
  ],
  "expect": "[3, 4, 5] [3, 4, 5]",
  "hint": null,
  "explain": "`loc` dùng nhãn, `iloc` dùng vị trí nguyên. Hai cách này cùng cho hàng 'r2'.",
  "trap": null,
  "id": "L3-28"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport pandas as pd\nframe = pd.DataFrame(np.arange(9).reshape(3, 3),\n                     index=['r1', 'r2', 'r3'], columns=['c1', 'c2', 'c3'])\n\nno_c1 = frame.drop(['c1'], axis={{0}})     # bỏ CỘT c1\nprint(no_c1.shape)",
  "answers": [
   [
    "1"
   ]
  ],
  "expect": "(3, 2)",
  "hint": null,
  "explain": "Bỏ cột cần `axis=1` (mặc định axis=0 là bỏ hàng). Kết quả (3, 2).",
  "trap": null,
  "id": "L3-29"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport pandas as pd\ndata = pd.DataFrame([[1, 2, 3],\n                     [1, np.nan, np.nan],\n                     [np.nan, np.nan, np.nan],\n                     [np.nan, 4, 5]])\n\nfilled = data.fillna(data.{{0}}())    # điền NaN bằng trung bình của từng cột\nprint(filled.iloc[2].tolist())",
  "answers": [
   [
    "mean"
   ]
  ],
  "expect": "[1.0, 3.0, 4.0]",
  "hint": null,
  "explain": "`data.mean()` cho trung bình từng cột; `fillna` nhận Series đó và điền NaN theo cột tương ứng.",
  "trap": null,
  "id": "L3-30"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import io\nimport pandas as pd\ntext = \"name,age\\nAmy,32\\nBob,28\"\ndf = pd.{{0}}(io.StringIO(text), index_col={{1}})\nprint(df.loc['Bob', 'age'])",
  "answers": [
   [
    "read_csv"
   ],
   [
    "0",
    "'name'"
   ]
  ],
  "expect": "28",
  "hint": null,
  "explain": "`read_csv` đọc văn bản dạng bảng; `index_col=0` (hoặc 'name') dùng cột đầu làm chỉ mục để `loc['Bob', ...]` hoạt động.",
  "trap": null,
  "id": "L3-31"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import pandas as pd\ns = pd.Series([10, 20, 40])\nz = (s - s.{{0}}()) / s.{{1}}()      # z-score\nprint(z.round(2).tolist())",
  "answers": [
   [
    "mean"
   ],
   [
    "std"
   ]
  ],
  "expect": "[-0.87, -0.22, 1.09]",
  "hint": null,
  "explain": "Z-score = (x − trung bình) / độ lệch chuẩn.",
  "trap": null,
  "id": "L3-32"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import json\ntext = '{\"name\": \"Wes\", \"pet\": null}'\nobj = json.{{0}}(text)\nprint(type(obj).__name__, obj[\"pet\"])",
  "answers": [
   [
    "loads"
   ]
  ],
  "expect": "dict None",
  "hint": null,
  "explain": "`json.loads` chuyển chuỗi JSON thành dict; `null` của JSON trở thành `None` của Python.",
  "trap": null,
  "id": "L3-33"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import pandas as pd\nf = pd.DataFrame([[0, 5, 2], [3, 4, 5], [6, 7, 8]])\nper_row = f.apply(lambda x: x.max() - x.min(), axis={{0}})   # miền giá trị của mỗi HÀNG\nprint(per_row.tolist())",
  "answers": [
   [
    "1"
   ]
  ],
  "expect": "[5, 2, 2]",
  "hint": null,
  "explain": "Áp theo hàng cần `axis=1`.",
  "trap": null,
  "id": "L3-34"
 },
 {
  "lesson": 3,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import pandas as pd\ns = pd.Series([10, 20, 40])\nscaled = (s - s.min()) / (s.{{0}}() - s.min())     # min-max về [0, 1]\nprint(scaled.round(2).tolist())",
  "answers": [
   [
    "max"
   ]
  ],
  "expect": "[0.0, 0.33, 1.0]",
  "hint": null,
  "explain": "Min-max: (x − min) / (max − min). Max → 1, min → 0.",
  "trap": null,
  "id": "L3-35"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Một mô hình đạt 100% độ chính xác trên tập huấn luyện nhưng chỉ 60% trên dữ liệu mới. Đây là hiện tượng gì?",
  "code": null,
  "options": [
   "Overfitting (quá khớp): bias thấp, variance cao",
   "Underfitting (chưa khớp): bias cao, variance thấp",
   "Mô hình tốt vì độ chính xác huấn luyện cao",
   "Data leakage luôn luôn gây ra lỗi này"
  ],
  "answer": 0,
  "explain": "Overfitting là khớp quá chính xác với dữ liệu huấn luyện nên kém khi tổng quát. Cách khắc phục: thêm dữ liệu, giảm số đặc trưng hoặc độ phức tạp mô hình.",
  "trap": "Underfitting thì kém ngay cả trên tập huấn luyện.",
  "id": "L4-01"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Cách xử lý nào phù hợp khi mô hình bị UNDERFITTING?",
  "code": null,
  "options": [
   "Tăng số đặc trưng hoặc tăng độ phức tạp của mô hình",
   "Giảm số đặc trưng và đơn giản hóa mô hình",
   "Thu nhỏ tập huấn luyện",
   "Dùng luôn tập test để huấn luyện thêm"
  ],
  "answer": 0,
  "explain": "Underfitting = bias cao → mô hình quá đơn giản; cần mô hình giàu biểu diễn hơn. Với overfitting làm ngược lại.",
  "trap": null,
  "id": "L4-02"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Vì sao KHÔNG được dùng dữ liệu test để chỉnh tham số (parameter tuning)?",
  "code": null,
  "options": [
   "Vì test sẽ ảnh hưởng đến việc xây dựng mô hình nên ước lượng hiệu năng cuối cùng bị lạc quan giả tạo; cần thêm tập validation",
   "Vì tập test thường quá nhỏ để chạy mô hình",
   "Vì tập test không có nhãn",
   "Vì thuật toán không cho phép đọc tập test"
  ],
  "answer": 0,
  "explain": "Quy trình đúng dùng 3 tập: train (xây mô hình), validation (chọn tham số), test (đánh giá cuối cùng, chỉ dùng một lần).",
  "trap": null,
  "id": "L4-03"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Điểm khác biệt chính giữa REPEATED HOLDOUT và k-fold CROSS-VALIDATION là gì?",
  "code": null,
  "options": [
   "Trong k-fold, các tập test KHÔNG chồng lấn và mỗi mẫu được test đúng 1 lần; repeated holdout chọn ngẫu nhiên nên các tập test có thể chồng lấn",
   "Repeated holdout luôn chính xác hơn k-fold",
   "k-fold dùng lấy mẫu có hoàn lại còn repeated holdout thì không",
   "Hai phương pháp giống hệt nhau"
  ],
  "answer": 0,
  "explain": "k-fold chia dữ liệu thành k phần bằng nhau; lần lượt mỗi phần làm test, phần còn lại làm train, rồi lấy trung bình lỗi.",
  "trap": "Bootstrap mới là phương pháp lấy mẫu CÓ hoàn lại.",
  "id": "L4-04"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Với bootstrap, lấy n mẫu CÓ hoàn lại từ n mẫu. Xấp xỉ bao nhiêu mẫu gốc xuất hiện trong tập huấn luyện?",
  "code": null,
  "options": [
   "Khoảng 63,2% số mẫu gốc (còn khoảng 36,8% không được chọn → dùng để test)",
   "Khoảng 36,8% số mẫu gốc",
   "Đúng 50%",
   "100% vì lấy n mẫu từ n mẫu"
  ],
  "answer": 0,
  "explain": "Xác suất một mẫu không được chọn là (1 − 1/n)ⁿ → e⁻¹ ≈ 0,368; nên được chọn ≈ 0,632.",
  "trap": "Tập train có n dòng nhưng chỉ ≈ 63,2% là mẫu KHÁC NHAU (còn lại là bản lặp).",
  "id": "L4-05"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Công thức của recall (độ nhạy / TPR) là gì?",
  "code": null,
  "options": [
   "TP / (TP + FN)",
   "TP / (TP + FP)",
   "TN / (TN + FP)",
   "(TP + TN) / (TP + TN + FP + FN)"
  ],
  "answer": 0,
  "explain": "Recall = tỷ lệ mẫu dương thật được tìm ra. TP/(TP+FP) là precision; TN/(TN+FP) là specificity (= 1 − FPR); công thức cuối là accuracy.",
  "trap": "Precision và recall chỉ khác mẫu số: FP hay FN.",
  "id": "L4-06"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Một bộ phân loại “không phải khủng bố” đúng 99,99% trường hợp. Kết luận nào hợp lý nhất?",
  "code": null,
  "options": [
   "Accuracy cao nhưng chưa nói lên gì vì dữ liệu mất cân bằng; cần xét chi phí, recall/precision",
   "Đây là mô hình gần như hoàn hảo",
   "Chắc chắn mô hình bị overfitting",
   "Cần tăng thêm accuracy lên 100% rồi mới dùng"
  ],
  "answer": 0,
  "explain": "Với lớp hiếm, mô hình luôn đoán “không” cũng đạt accuracy cực cao nhưng bỏ sót hết các ca quan trọng. Nên dùng recall, precision, F-measure, ROC…",
  "trap": null,
  "id": "L4-07"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Đường cong ROC có trục tung và trục hoành là gì?",
  "code": null,
  "options": [
   "Trục tung: TPR (tỷ lệ dương thật); trục hoành: FPR (tỷ lệ dương giả)",
   "Trục tung: precision; trục hoành: recall",
   "Trục tung: FPR; trục hoành: TPR",
   "Trục tung: TP; trục hoành: kích thước mẫu"
  ],
  "answer": 0,
  "explain": "ROC: TPR theo FPR khi thay đổi ngưỡng. Đường lift chart mới dùng TP theo kích thước mẫu. AUC = 0,5 tương ứng đoán ngẫu nhiên.",
  "trap": null,
  "id": "L4-08"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Thống kê Kappa của một mô hình bằng 0 có nghĩa là gì?",
  "code": null,
  "options": [
   "Mô hình không tốt hơn đoán ngẫu nhiên",
   "Mô hình dự đoán sai mọi mẫu",
   "Mô hình hoàn hảo",
   "Độ chính xác của mô hình đúng bằng 0"
  ],
  "answer": 0,
  "explain": "Kappa = (D_thực − D_ngẫu nhiên) / (D_hoàn hảo − D_ngẫu nhiên). Kappa = 1 khi dự đoán hoàn hảo, ≈ 0 khi ngang đoán mò.",
  "trap": null,
  "id": "L4-09"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Khi dữ liệu có ngoại lai (outlier) lớn, thước đo lỗi nào ít nhạy cảm hơn?",
  "code": null,
  "options": [
   "Mean absolute error (MAE)",
   "Mean squared error (MSE)",
   "Root mean squared error (RMSE)",
   "Cả ba nhạy cảm như nhau"
  ],
  "answer": 0,
  "explain": "MSE/RMSE bình phương sai số nên ngoại lai bị khuếch đại; MAE chỉ lấy trị tuyệt đối nên bền vững hơn.",
  "trap": null,
  "id": "L4-10"
 },
 {
  "lesson": 4,
  "type": "theory",
  "q": "Đặc trưng định danh Color ∈ {Red, Green, Blue} thường được xử lý thế nào cho các mô hình cần đầu vào số?",
  "code": null,
  "options": [
   "Mã hóa one-hot: tách thành 3 cột nhị phân Red/Green/Blue",
   "Gán Red=1, Green=2, Blue=3 và coi như số liên tục",
   "Xóa hẳn đặc trưng",
   "Chuyển thành chuỗi ký tự dài hơn"
  ],
  "answer": 0,
  "explain": "Gán 1, 2, 3 vô tình tạo thứ tự/khoảng cách không có thật giữa các màu. One-hot tránh được điều đó.",
  "trap": null,
  "id": "L4-11"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "tp, fn, fp, tn = 20, 10, 30, 90\nacc = (tp + tn) / (tp + fn + fp + tn)\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nfpr = fp / (fp + tn)\nprint(round(acc, 3), round(precision, 3), round(recall, 3), round(fpr, 3))",
  "options": [
   "0.733 0.4 0.667 0.25",
   "0.733 0.667 0.4 0.25",
   "0.733 0.4 0.667 0.75",
   "0.267 0.4 0.667 0.25"
  ],
  "answer": 0,
  "explain": "acc = 110/150 = 0.733; precision = 20/(20+30) = 0.4; recall = 20/(20+10) = 0.667; FPR = 30/(30+90) = 0.25.",
  "trap": "Hàng của ma trận là lớp THỰC, cột là lớp DỰ ĐOÁN: FN nằm ở (thực P, đoán N).",
  "id": "L4-12"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "tp, fn, fp = 20, 10, 30\np = tp / (tp + fp)\nr = tp / (tp + fn)\nprint(round(2 * r * p / (r + p), 3), round((p + r) / 2, 3))",
  "options": [
   "0.5 0.533",
   "0.533 0.5",
   "0.5 0.5",
   "0.4 0.667"
  ],
  "answer": 0,
  "explain": "F-measure là trung bình ĐIỀU HÒA: 2rp/(r+p) = 0.5. Trung bình cộng (p + r)/2 = 0.533 là một giá trị khác.",
  "trap": "Trung bình điều hòa luôn ≤ trung bình cộng và bị kéo về phía giá trị nhỏ hơn.",
  "id": "L4-13"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "# Hai ma trận nhầm lẫn 2x2: [[TP, FN], [FP, TN]]\nm1 = [[20, 10], [30, 90]]\nm2 = [[10, 20], [15, 105]]\ncost_fp, cost_fn = 1, 2\nfor m in (m1, m2):\n    tp, fn = m[0]\n    fp, tn = m[1]\n    print(round((fp + fn) / 150, 3), fp * cost_fp + fn * cost_fn)",
  "options": [
   "0.267 50\n0.233 55",
   "0.233 55\n0.267 50",
   "0.267 50\n0.267 55",
   "0.267 55\n0.233 50"
  ],
  "answer": 0,
  "explain": "m1: lỗi 40/150 = 0.267, chi phí 30×1 + 10×2 = 50. m2: lỗi 35/150 = 0.233, chi phí 15×1 + 20×2 = 55. Mô hình ít lỗi hơn (m2) lại tốn kém hơn vì FN đắt gấp đôi.",
  "trap": "Tỷ lệ lỗi thấp hơn chưa chắc là chi phí thấp hơn.",
  "id": "L4-14"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\np = np.array([0.4, 0.6])           # xác suất lớp P và lớp N\ncost = np.array([[0, 2],\n                 [1, 0]])          # cost[i][j]: chi phí nếu đoán lớp j khi thực tế là lớp i\nexp_cost = p.dot(cost)\nprint(exp_cost, 'P' if exp_cost.argmin() == 0 else 'N')",
  "options": [
   "[0.6 0.8] P",
   "[0.8 0.6] P",
   "[0.6 0.8] N",
   "[0.4 0.6] N"
  ],
  "answer": 0,
  "explain": "Chi phí kỳ vọng nếu đoán P là 0.4·0 + 0.6·1 = 0.6; nếu đoán N là 0.4·2 + 0.6·0 = 0.8. Chọn chi phí nhỏ nhất → P, dù xác suất N (0.6) cao hơn.",
  "trap": "Cost-sensitive: không phải lúc nào cũng đoán lớp có xác suất cao nhất.",
  "id": "L4-15"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nC = np.array([[88, 10, 2],\n              [14, 40, 6],\n              [18, 10, 12]])\nN = C.sum()\nE = np.outer(C.sum(axis=1), C.sum(axis=0)) / N     # ma trận kỳ vọng của mô hình ngẫu nhiên\nd_real, d_rand = np.trace(C), np.trace(E)\nkappa = (d_real - d_rand) / (N - d_rand)\nprint(d_real / N, round(kappa, 3))",
  "options": [
   "0.7 0.492",
   "0.7 0.7",
   "0.492 0.7",
   "0.7 0.58"
  ],
  "answer": 0,
  "explain": "Độ chính xác = (88+40+12)/200 = 0.7. D_ngẫu nhiên = 60+18+4 = 82. Kappa = (140−82)/(200−82) ≈ 0.492, thấp hơn accuracy vì đã loại phần “đúng do may mắn”.",
  "trap": null,
  "id": "L4-16"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "n_households, cost_per_mail, profit_per_response = 1_000_000, 1.5, 1000\noptions = {1: (1.0, 1000), 2: (0.1, 400), 3: (0.4, 800)}   # tỷ lệ gửi, số phản hồi\nnets = []\nfor frac, responses in options.values():\n    cost = int(n_households * frac * cost_per_mail)\n    nets.append(responses * profit_per_response - cost)\nprint(nets, 'Option', nets.index(max(nets)) + 1)",
  "options": [
   "[-500000, 250000, 200000] Option 2",
   "[-500000, 250000, 200000] Option 3",
   "[500000, 350000, 600000] Option 3",
   "[-500000, 250000, 200000] Option 1"
  ],
  "answer": 0,
  "explain": "Chi phí thư 1.5$: gửi tất cả lỗ −500 000; top 10% lãi 400 000 − 150 000 = 250 000; top 40% lãi 800 000 − 600 000 = 200 000. Khi chi phí tăng, nên chọn top 10% (option 2).",
  "trap": "Slide dùng chi phí 0.5$ (option 3 tốt nhất); đổi chi phí thì lựa chọn tối ưu đổi theo.",
  "id": "L4-17"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "n = 100\np_not_chosen = (1 - 1 / n) ** n\nprint(round(p_not_chosen, 3), round(1 - p_not_chosen, 3))",
  "options": [
   "0.366 0.634",
   "0.368 0.632",
   "0.5 0.5",
   "0.632 0.368"
  ],
  "answer": 0,
  "explain": "Với n = 100, (1 − 1/100)^100 ≈ 0.366 nên xác suất được chọn ≈ 0.634. Các số 0.368/0.632 chỉ đúng khi n → ∞ (e⁻¹).",
  "trap": "0.632 chỉ là giới hạn khi n lớn; n nhỏ thì khác chút.",
  "id": "L4-18"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "e_test, e_train = 0.30, 0.05\nerr = 0.632 * e_test + 0.368 * e_train\nwrong = 0.368 * e_test + 0.632 * e_train\nprint(round(err, 3), round(wrong, 3))",
  "options": [
   "0.208 0.142",
   "0.142 0.208",
   "0.175 0.175",
   "0.3 0.05"
  ],
  "answer": 0,
  "explain": "Bootstrap 0.632: err = 0.632·e_test + 0.368·e_train = 0.1896 + 0.0184 ≈ 0.208 (trọng số lớn cho lỗi trên test; lỗi huấn luyện lạc quan nên trọng số nhỏ).",
  "trap": null,
  "id": "L4-19"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nactual = np.array([10, 12, 11, 13])\npred = np.array([11, 12, 10, 33])\nerr = pred - actual\nprint(round((err ** 2).mean(), 1), round(np.sqrt((err ** 2).mean()), 2), np.abs(err).mean())",
  "options": [
   "100.5 10.02 5.5",
   "5.5 2.35 5.5",
   "100.5 100.5 5.5",
   "100.5 10.02 20.0"
  ],
  "answer": 0,
  "explain": "Sai số = (1, 0, −1, 20). MSE = (1+0+1+400)/4 = 100.5; RMSE = √100.5 ≈ 10.02; MAE = (1+0+1+20)/4 = 5.5. Một ngoại lai làm MSE phình to nhưng MAE ít bị ảnh hưởng hơn.",
  "trap": null,
  "id": "L4-20"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nactual = np.array([1, 2, 3, 4, 5])\n\ndef r2(a, p):\n    return 1 - ((a - p) ** 2).sum() / ((a - a.mean()) ** 2).sum()\n\nprint(r2(actual, np.full(5, actual.mean())), r2(actual, actual[::-1]))",
  "options": [
   "0.0 -3.0",
   "1.0 0.0",
   "0.0 0.0",
   "0.5 -1.0"
  ],
  "answer": 0,
  "explain": "Dự đoán bằng giá trị trung bình cho R² = 0. Dự đoán đảo ngược (5,4,3,2,1): SSE = 40, SST = 10 → R² = 1 − 4 = −3.0. R² có thể ÂM khi mô hình tệ hơn việc đoán trung bình.",
  "trap": "R² không nằm trong [0, 1] trên dữ liệu mới; nó có thể âm.",
  "id": "L4-21"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfrom sklearn.model_selection import KFold, StratifiedKFold\ny = np.array([0, 0, 0, 0, 1, 1])\nX = np.zeros((6, 1))\nkf = [y[te].tolist() for _, te in KFold(2).split(X)]\nsk = [y[te].tolist() for _, te in StratifiedKFold(2).split(X, y)]\nprint('kfold', kf)\nprint('strat', sk)",
  "options": [
   "kfold [[0, 0, 0], [0, 1, 1]]\nstrat [[0, 0, 1], [0, 0, 1]]",
   "kfold [[0, 0, 1], [0, 0, 1]]\nstrat [[0, 0, 0], [0, 1, 1]]",
   "kfold [[0, 0, 0], [0, 1, 1]]\nstrat [[0, 0, 0], [0, 1, 1]]",
   "kfold [[0, 0, 0], [1, 1, 0]]\nstrat [[0, 0, 1], [0, 0, 1]]"
  ],
  "answer": 0,
  "explain": "KFold thường cắt theo thứ tự: fold test đầu = 3 mẫu đầu toàn lớp 0, fold sau = (0, 1, 1). StratifiedKFold giữ tỷ lệ lớp trong mỗi fold: mỗi fold có 2 mẫu lớp 0 và 1 mẫu lớp 1.",
  "trap": "Phân tầng (stratified) đảm bảo mỗi tập con có phân bố lớp tương tự toàn bộ dữ liệu.",
  "id": "L4-22"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from sklearn.model_selection import train_test_split\ntrain, test = train_test_split(list(range(10)), test_size=1/3, random_state=0)\nprint(len(train), len(test))",
  "options": [
   "6 4",
   "7 3",
   "3 7",
   "6 6"
  ],
  "answer": 0,
  "explain": "sklearn làm tròn LÊN số mẫu test: ceil(10 × 1/3) = 4, phần còn lại 10 − 4 = 6 là train.",
  "trap": "Chia 1/3 của 10 không ra số nguyên; kích thước test được làm tròn lên.",
  "id": "L4-23"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import pandas as pd\ncolors = pd.Series(['Green', 'Red', 'Blue', 'Green'])\nprint(pd.get_dummies(colors, dtype=int).values.tolist())",
  "options": [
   "[[0, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]]",
   "[[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, 1, 0]]",
   "[[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]]",
   "[[0, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 1]]"
  ],
  "answer": 0,
  "explain": "Cột dummy được xếp theo thứ tự chữ cái: Blue, Green, Red (khác thứ tự Red, Green, Blue trong slide). 'Green' → (0,1,0), 'Red' → (0,0,1), 'Blue' → (1,0,0).",
  "trap": null,
  "id": "L4-24"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from sklearn.metrics import roc_auc_score, accuracy_score\ny = [0, 0, 1, 1]\nscore = [0.1, 0.6, 0.35, 0.8]\npred = [int(s >= 0.5) for s in score]\nprint(roc_auc_score(y, score), accuracy_score(y, pred))",
  "options": [
   "0.75 0.5",
   "0.5 0.75",
   "0.75 0.75",
   "1.0 0.5"
  ],
  "answer": 0,
  "explain": "AUC = xác suất một mẫu dương được chấm cao hơn một mẫu âm: 3 trên 4 cặp → 0.75. Với ngưỡng 0.5, dự đoán là [0, 1, 0, 1] nên accuracy chỉ 0.5.",
  "trap": "AUC không phụ thuộc ngưỡng, accuracy thì có.",
  "id": "L4-25"
 },
 {
  "lesson": 4,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from sklearn.metrics import confusion_matrix\ny_true = [1, 1, 1, 0, 0, 0, 0]\ny_pred = [1, 0, 0, 0, 0, 0, 1]\nprint(confusion_matrix(y_true, y_pred).tolist())",
  "options": [
   "[[3, 1], [2, 1]]",
   "[[1, 2], [1, 3]]",
   "[[1, 1], [2, 3]]",
   "[[3, 2], [1, 1]]"
  ],
  "answer": 0,
  "explain": "sklearn xếp lớp theo thứ tự tăng dần (0 rồi 1): hàng = thực tế, cột = dự đoán → [[TN, FP], [FN, TP]] = [[3, 1], [2, 1]]. Khác với slide (lớp Yes đặt trước).",
  "trap": "Đừng áp nguyên bố cục [[TP, FN], [FP, TN]] của slide cho sklearn!",
  "id": "L4-26"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "tp, fn, fp, tn = 20, 10, 30, 90\nprecision = tp / (tp + {{0}})\nrecall = tp / (tp + {{1}})\nprint(round(precision, 3), round(recall, 3))",
  "answers": [
   [
    "fp"
   ],
   [
    "fn"
   ]
  ],
  "expect": "0.4 0.667",
  "hint": null,
  "explain": "Precision = TP/(TP+FP); Recall = TP/(TP+FN).",
  "trap": null,
  "id": "L4-27"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "tp, fn, fp, tn = 20, 10, 30, 90\nfpr = fp / ({{0}} + fp)       # tỷ lệ dương giả\nprint(fpr)",
  "answers": [
   [
    "tn"
   ]
  ],
  "expect": "0.25",
  "hint": null,
  "explain": "FPR = FP/(FP+TN) = 1 − specificity.",
  "trap": null,
  "id": "L4-28"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "from sklearn.model_selection import {{0}}\nX = list(range(100))\ny = [i % 2 for i in range(100)]\nX_tr, X_te, y_tr, y_te = {{0}}(X, y, test_size={{1}}, random_state=0)\nprint(len(X_tr), len(X_te))      # mong muốn: 75 và 25",
  "answers": [
   [
    "train_test_split"
   ],
   [
    "0.25",
    ".25",
    "1/4"
   ]
  ],
  "expect": "75 25",
  "hint": null,
  "explain": "`train_test_split` chia ngẫu nhiên; `test_size=0.25` cho 25 mẫu test và 75 mẫu train.",
  "trap": null,
  "id": "L4-29"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nidx = np.random.default_rng(0).choice(100, size=100, replace={{0}})\nprint(len(set(idx.tolist())) < 100)   # bootstrap: có mẫu lặp lại nên số mẫu khác nhau < 100",
  "answers": [
   [
    "True"
   ]
  ],
  "expect": "True",
  "hint": null,
  "explain": "Bootstrap lấy mẫu CÓ hoàn lại (`replace=True`) nên có mẫu bị lặp, số mẫu khác nhau ít hơn 100 (≈ 63).",
  "trap": null,
  "id": "L4-30"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "d_real, d_random, d_perfect = 140, 82, 200\nkappa = (d_real - d_random) / ({{0}} - d_random)\nprint(round(kappa, 3))",
  "answers": [
   [
    "d_perfect"
   ]
  ],
  "expect": "0.492",
  "hint": null,
  "explain": "Kappa = (D_thực − D_ngẫu nhiên) / (D_hoàn hảo − D_ngẫu nhiên).",
  "trap": null,
  "id": "L4-31"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\np = np.array([0.4, 0.6])\ncost = np.array([[0, 2], [1, 0]])\nexp_cost = np.{{0}}(p, cost)         # chi phí kỳ vọng của từng quyết định\nprint(np.{{1}}(exp_cost))            # chọn quyết định có chi phí kỳ vọng NHỎ nhất",
  "answers": [
   [
    "dot"
   ],
   [
    "argmin"
   ]
  ],
  "expect": "0",
  "hint": null,
  "explain": "Nhân vector xác suất với ma trận chi phí (`dot`) rồi lấy vị trí nhỏ nhất (`argmin`). Kết quả 0 ứng với lớp P.",
  "trap": null,
  "id": "L4-32"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "from sklearn.model_selection import KFold\nfor train, test in KFold(n_splits={{0}}).split(range(6)):\n    print(test.tolist())              # mong muốn: [0, 1] rồi [2, 3] rồi [4, 5]",
  "answers": [
   [
    "3"
   ]
  ],
  "expect": "[0, 1]\n[2, 3]\n[4, 5]",
  "hint": null,
  "explain": "6 mẫu chia 3 fold bằng nhau → mỗi fold test gồm 2 mẫu. (`n_splits=6` ứng với leave-one-out.)",
  "trap": null,
  "id": "L4-33"
 },
 {
  "lesson": 4,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nactual = np.array([10, 12, 11, 13])\npred = np.array([11, 12, 10, 33])\nmse = np.{{0}}((pred - actual) ** 2)\nprint(mse)",
  "answers": [
   [
    "mean"
   ]
  ],
  "expect": "100.5",
  "hint": null,
  "explain": "MSE = trung bình của bình phương sai số.",
  "trap": null,
  "id": "L4-34"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Trong kiến trúc 3 lớp của Matplotlib, module `pyplot` (cách dùng thường ngày) thuộc lớp nào?",
  "code": null,
  "options": [
   "Scripting layer (lớp kịch bản, API kiểu MATLAB có trạng thái)",
   "Backend layer (nơi quyết định vẽ ra màn hình hay file)",
   "Artist layer (Figure, Axes, Line2D…)",
   "Pylab – lớp được khuyến nghị dùng hiện nay"
  ],
  "answer": 0,
  "explain": "Scripting (pyplot) → Artist (cái gì được vẽ: Figure, Axes, Line2D, Text…) → Backend (vẽ như thế nào: Tk, Qt, PDF, SVG…). `pylab` nay đã lỗi thời.",
  "trap": null,
  "id": "L5-01"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Trong Matplotlib, đối tượng `Axes` là gì?",
  "code": null,
  "options": [
   "Một biểu đồ con (subplot): vùng vẽ gồm các trục, đường, chú thích…",
   "Một trục tọa độ đơn lẻ (trục x hoặc trục y)",
   "Toàn bộ cửa sổ hình chứa mọi biểu đồ",
   "Hộp chú giải (legend)"
  ],
  "answer": 0,
  "explain": "`Figure` = toàn bộ hình; `Axes` = một biểu đồ con; `Axis` = một trục (x hoặc y) của Axes.",
  "trap": "Axes (số nhiều, một subplot) ≠ Axis (một trục).",
  "id": "L5-02"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Bạn gọi `plt.plot(x, y, label='y1')` nhưng đồ thị không hiển thị chú giải. Nguyên nhân?",
  "code": null,
  "options": [
   "Chưa gọi `plt.legend()` để tập hợp các label và vẽ hộp chú giải",
   "Phải dùng `plt.scatter` mới có label",
   "Chưa gọi `plt.grid(True)`",
   "Label chỉ hoạt động trong chế độ interactive"
  ],
  "answer": 0,
  "explain": "`label=` chỉ gán nhãn cho từng đường; `legend()` mới tạo hộp chú giải.",
  "trap": null,
  "id": "L5-03"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Muốn tô màu từng điểm của `plt.scatter(x, y, ...)` theo giá trị của biến thứ ba `z`, dùng tham số nào?",
  "code": null,
  "options": [
   "`c=z` (kèm `plt.colorbar()` để xem thang màu)",
   "`label=z`",
   "`size=z`",
   "`cmap=z`"
  ],
  "answer": 0,
  "explain": "`c` nhận chuỗi giá trị để ánh xạ qua colormap. `cmap` chỉ CHỌN bảng màu (vd. 'jet'), không phải dữ liệu màu; kích thước điểm là `s`.",
  "trap": "`cmap` và `c` khác nhau: c = dữ liệu, cmap = bảng màu.",
  "id": "L5-04"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Hàm nào của pyplot tạo heat map từ một mảng 2 chiều?",
  "code": null,
  "options": [
   "`plt.imshow(A)`",
   "`plt.heatmap(A)`",
   "`plt.plot(A)`",
   "`plt.colorbar(A)`"
  ],
  "answer": 0,
  "explain": "`imshow` hiển thị mảng 2D thành ảnh màu. `heatmap` là hàm của seaborn (`sns.heatmap`), không có trong pyplot.",
  "trap": null,
  "id": "L5-05"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Vì sao đồ thị `y = sin(πx/2)` vẽ với `x = np.array([0, 1, 2, 3, 4, 5])` trông gấp khúc?",
  "code": null,
  "options": [
   "Quá ít điểm lấy mẫu; nên dùng `np.linspace(0, 5, 100)` để có đường cong mịn",
   "Vì `sin` không dùng được với mảng NumPy",
   "Vì cần gọi `plt.smooth()`",
   "Vì matplotlib luôn vẽ đường gấp khúc"
  ],
  "answer": 0,
  "explain": "plot nối các điểm bằng đoạn thẳng. Tăng số điểm mẫu thì đường cong sẽ mượt.",
  "trap": null,
  "id": "L5-06"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Với dữ liệu NBA, `sns.barplot(x='Age', y='Weight', data=data)` vẽ chiều cao mỗi cột bằng giá trị nào?",
  "code": null,
  "options": [
   "Trung bình của Weight trong từng nhóm Age (kèm thanh sai số – khoảng tin cậy)",
   "Tổng Weight của từng nhóm Age",
   "Số cầu thủ trong từng nhóm Age",
   "Trọng lượng lớn nhất trong từng nhóm Age"
  ],
  "answer": 0,
  "explain": "barplot ước lượng xu hướng trung tâm (mặc định là TRUNG BÌNH) và thêm thanh sai số. Muốn đếm số lượng phải dùng `countplot`.",
  "trap": "barplot không đếm số lượng; countplot mới đếm.",
  "id": "L5-07"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Trong boxplot, “râu” (whisker) kéo dài tới đâu và các điểm nằm ngoài là gì?",
  "code": null,
  "options": [
   "Tới giá trị xa nhất còn nằm trong 1,5×IQR tính từ Q1 và Q3; các điểm ngoài là ngoại lai (outlier)",
   "Luôn kéo tới giá trị nhỏ nhất và lớn nhất của dữ liệu",
   "Kéo tới trung bình ± 1 độ lệch chuẩn",
   "Kéo tới phân vị 5% và 95%"
  ],
  "answer": 0,
  "explain": "Hộp là Q1–Q3 (IQR), vạch giữa là trung vị. Râu gồm các giá trị trong khoảng [Q1 − 1,5·IQR, Q3 + 1,5·IQR]; ngoài ra là các chấm outlier.",
  "trap": null,
  "id": "L5-08"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Violin plot khác boxplot ở điểm nào?",
  "code": null,
  "options": [
   "Ngoài các thống kê tóm tắt còn thể hiện HÌNH DẠNG phân phối (ước lượng mật độ KDE) theo từng nhóm",
   "Chỉ vẽ giá trị trung bình của mỗi nhóm",
   "Chỉ dùng được cho một biến duy nhất",
   "Chỉ đếm số quan sát của mỗi nhóm"
  ],
  "answer": 0,
  "explain": "Violin = boxplot + đường mật độ (KDE) đối xứng hai bên, giúp thấy phân phối hai đỉnh hay lệch.",
  "trap": null,
  "id": "L5-09"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Với `sns.lineplot(x='Age', y='Weight', data=data)` khi mỗi giá trị Age có nhiều giá trị Weight, đồ thị hiển thị gì?",
  "code": null,
  "options": [
   "Đường nối TRUNG BÌNH Weight tại mỗi Age, kèm vùng bóng mờ là khoảng tin cậy",
   "Một đường cho từng cầu thủ",
   "Giá trị lớn nhất tại mỗi Age",
   "Báo lỗi vì x lặp lại"
  ],
  "answer": 0,
  "explain": "Mặc định lineplot gộp các y trùng x bằng cách lấy trung bình và vẽ vùng bóng mờ biểu diễn khoảng tin cậy của ước lượng đó.",
  "trap": null,
  "id": "L5-10"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Tham số `hue` trong các hàm vẽ của seaborn (vd. `scatterplot(..., hue=data['Position'])`) dùng để làm gì?",
  "code": null,
  "options": [
   "Mã hóa thêm một biến phân loại bằng MÀU SẮC (mỗi giá trị một màu)",
   "Thay đổi độ trong suốt của điểm",
   "Chọn kiểu đường (nét liền, nét đứt)",
   "Sắp xếp lại dữ liệu theo nhóm"
  ],
  "answer": 0,
  "explain": "hue chia dữ liệu thành các nhóm theo giá trị của một cột và tô mỗi nhóm một màu, kèm legend.",
  "trap": null,
  "id": "L5-11"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "KDE plot (Kernel Density Estimate) dùng để làm gì?",
  "code": null,
  "options": [
   "Ước lượng và vẽ hàm mật độ xác suất (làm mượt histogram) của một biến liên tục",
   "Đếm số quan sát trong mỗi nhóm phân loại",
   "So sánh trung bình giữa hai nhóm",
   "Vẽ ma trận tương quan"
  ],
  "answer": 0,
  "explain": "KDE cho đường cong mượt thể hiện mật độ xác suất của biến liên tục; có thể vẽ nhiều mẫu cùng lúc để so sánh.",
  "trap": null,
  "id": "L5-12"
 },
 {
  "lesson": 5,
  "type": "theory",
  "q": "Các ví dụ seaborn trong slide dùng `sns.distplot(...)` và truyền `x`, `y` theo vị trí. Với seaborn hiện đại, điều nào đúng?",
  "code": null,
  "options": [
   "`distplot` đã bị đánh dấu lỗi thời (thay bằng `histplot`/`displot`), nên truyền x, y bằng từ khóa `x=..., y=...`",
   "Cú pháp trong slide luôn chạy đúng ở mọi phiên bản",
   "`distplot` là hàm mới nhất, thay thế `histplot`",
   "Seaborn không còn hỗ trợ `kdeplot`"
  ],
  "answer": 0,
  "explain": "Seaborn thay đổi API theo thời gian. Khi code từ tài liệu cũ báo lỗi hoặc cảnh báo, hãy đọc tài liệu của phiên bản bạn đang dùng.",
  "trap": null,
  "id": "L5-13"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Công thức đạn đạo trong slide (u = 100 m/s). Đoạn mã in ra gì?",
  "code": "import numpy as np\ng, u, t = 9.81, 100, 10\nfor theta in (30, 75):\n    x = u * np.cos(np.radians(theta)) * t\n    y = u * np.sin(np.radians(theta)) * t - 1 / 2 * g * t ** 2\n    print(theta, round(x, 1), round(y, 1))",
  "options": [
   "30 866.0 9.5\n75 258.8 475.4",
   "30 500.0 9.5\n75 965.9 475.4",
   "30 866.0 509.5\n75 258.8 965.9",
   "30 866.0 -490.5\n75 258.8 -490.5"
  ],
  "answer": 0,
  "explain": "Tại t = 10 s: x = u·cosθ·t và y = u·sinθ·t − ½gt² (số hạng trọng lực = 490.5). Góc 30° còn ở độ cao 9.5 m (sắp chạm đất) còn góc 75° ở 475.4 m.",
  "trap": null,
  "id": "L5-14"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ntheta = 30\nprint(round(100 * np.cos(theta) * 10, 1))",
  "options": [
   "154.3",
   "866.0",
   "500.0",
   "-154.3"
  ],
  "answer": 0,
  "explain": "Quên `np.radians`: `np.cos` nhận RADIAN, nên cos(30 rad) ≈ 0.154 → 154.3 chứ không phải 866.0 (cos 30°).",
  "trap": "Luôn đổi độ → radian bằng np.radians(theta) trước khi gọi hàm lượng giác.",
  "id": "L5-15"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "weight, height = 65.6, 174.0          # kg, cm\nprint(round(weight / (height / 100) ** 2, 2), round(weight / height ** 2, 5))",
  "options": [
   "21.67 0.00217",
   "0.00217 21.67",
   "21.67 21.67",
   "216.7 0.0217"
  ],
  "answer": 0,
  "explain": "BMI = cân nặng (kg) / chiều cao (m)². Đổi 174 cm = 1.74 m → 21.67. Nếu quên đổi đơn vị sẽ ra 0.00217.",
  "trap": null,
  "id": "L5-16"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ntable = np.loadtxt(\"body.txt\", delimiter=\",\", ndmin=2)\nweight, height = table.T[0], table.T[1]\nbmi = weight / (height / 100) ** 2\nprint(table.shape, weight[:2].tolist(), round(bmi.mean(), 1))",
  "options": [
   "(507, 2) [65.6, 71.8] 23.5",
   "(2, 507) [65.6, 71.8] 23.5",
   "(507, 2) [65.6, 174.0] 23.5",
   "(507, 2) [65.6, 71.8] 69.1"
  ],
  "answer": 0,
  "explain": "File body.txt có 507 dòng × 2 cột (cân nặng, chiều cao) → shape (507, 2). `table.T[0]` là cột cân nặng; BMI trung bình ≈ 23.5 (69.1 là cân nặng trung bình, không phải BMI).",
  "trap": null,
  "id": "L5-17"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ndata = np.loadtxt(\"temperature.txt\", delimiter=\",\")\nrow, col = divmod(int(data.argmax()), data.shape[1])\nprint(data.shape, data.max(), (row, col))",
  "options": [
   "(50, 50) 69.0 (28, 40)",
   "(50, 50) 69.0 (40, 28)",
   "(50, 50) 13.0 (28, 40)",
   "(2500,) 69.0 (28, 40)"
  ],
  "answer": 0,
  "explain": "`imshow` vẽ mảng (50×50). `argmax()` trả về chỉ số trên mảng dàn phẳng; `divmod(chỉ_số, số_cột)` đổi sang (hàng, cột) = (28, 40). Hàng ↔ trục dọc (y), cột ↔ trục ngang (x).",
  "trap": "Trong imshow, hàng là trục tung (y), cột là trục hoành (x).",
  "id": "L5-18"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import io\nimport numpy as np\none_line = \"1,2,3\"\na = np.loadtxt(io.StringIO(one_line), delimiter=\",\")\nb = np.loadtxt(io.StringIO(one_line), delimiter=\",\", ndmin=2)\nprint(a.shape, b.shape)",
  "options": [
   "(3,) (1, 3)",
   "(1, 3) (3, 1)",
   "(3,) (3,)",
   "(3, 1) (1, 3)"
  ],
  "answer": 0,
  "explain": "File chỉ có một dòng thì `loadtxt` mặc định trả về mảng 1 chiều (3,). `ndmin=2` ép về 2 chiều (1, 3) – vì vậy slide dùng `ndmin=2`.",
  "trap": null,
  "id": "L5-19"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\na = np.array([1, 2, 3, 4, 5, 6, 100])\nq1, q3 = np.percentile(a, [25, 75])\niqr = q3 - q1\nprint(q1, q3, a[a > q3 + 1.5 * iqr].tolist(), a[a < q1 - 1.5 * iqr].tolist())",
  "options": [
   "2.5 5.5 [100] []",
   "2.0 6.0 [] []",
   "2.5 5.5 [100] [1]",
   "2.5 5.5 [6, 100] []"
  ],
  "answer": 0,
  "explain": "Q1 = 2.5, Q3 = 5.5, IQR = 3 → râu trên tối đa 5.5 + 4.5 = 10, râu dưới tối thiểu 2.5 − 4.5 = −2. Chỉ 100 vượt rào → ngoại lai.",
  "trap": null,
  "id": "L5-20"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Cho nba.csv (Lec 5, 457 cầu thủ). Biểu đồ `sns.countplot(x='Position', data=df)` sẽ có cột cao nhất ứng với giá trị nào? Đoạn mã dưới in ra gì?",
  "code": "import pandas as pd\ndf = pd.read_csv(\"nba.csv\")\ncounts = df['Position'].value_counts()\nprint(df['Position'].nunique(), counts.idxmax(), counts.max())",
  "options": [
   "5 SG 102",
   "5 C 78",
   "5 PG 92",
   "6 SG 102"
  ],
  "answer": 0,
  "explain": "`countplot(x='Position')` vẽ số cầu thủ mỗi vị trí. Có 5 vị trí; SG (hậu vệ ghi điểm) nhiều nhất với 102 người.",
  "trap": null,
  "id": "L5-21"
 },
 {
  "lesson": 5,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nx = np.array([0, 1, 2, 3, 4, 5])\nprint(np.sin(np.pi * x / 2).round(2).tolist())",
  "options": [
   "[0.0, 1.0, 0.0, -1.0, -0.0, 1.0]",
   "[0.0, 0.84, 0.91, 0.14, -0.76, -0.96]",
   "[0.0, 1.0, 0.0, 1.0, 0.0, 1.0]",
   "[0.0, 0.5, 1.0, 0.5, 0.0, -0.5]"
  ],
  "answer": 0,
  "explain": "Chỉ lấy mẫu tại các điểm nguyên, sin(πx/2) nhận các giá trị 0, 1, 0, −1, 0, 1 (số 0 thứ hai hiện là −0.0 do sai số làm tròn) – nên đường vẽ rất gấp khúc, đó là lý do cần `linspace` với nhiều điểm hơn.",
  "trap": null,
  "id": "L5-22"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(0, 5, 100)\ny1 = np.sin(np.pi * x / 2)\nplt.plot(x, y1, {{0}}=\"y1\")\nplt.{{1}}()\nprint([t.get_text() for t in plt.gca().get_legend().get_texts()])",
  "answers": [
   [
    "label"
   ],
   [
    "legend"
   ]
  ],
  "expect": "['y1']",
  "hint": null,
  "explain": "`label=` đặt tên cho đường, `plt.legend()` mới vẽ hộp chú giải (nếu thiếu, `get_legend()` trả về None).",
  "trap": null,
  "id": "L5-23"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nweight = np.array([65.6, 71.8, 80.7])\nheight = np.array([174.0, 175.3, 193.5])\nbmi = weight / (height / 100) ** 2\nsc = plt.scatter(weight, height, {{0}}=bmi)     # tô màu theo BMI\nprint(sc.get_array() is not None)",
  "answers": [
   [
    "c"
   ]
  ],
  "expect": "True",
  "hint": null,
  "explain": "`c=bmi` mã hóa biến thứ ba thành màu. (`color=bmi` sẽ báo lỗi vì bmi không phải màu.)",
  "trap": null,
  "id": "L5-24"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nplt.scatter([1, 2, 3], [4, 3, 6], c=[10, 20, 30])\ncbar = plt.{{0}}()\ncbar.ax.set_title(\"z value\")\nprint(cbar.ax.get_title())",
  "answers": [
   [
    "colorbar"
   ]
  ],
  "expect": "z value",
  "hint": null,
  "explain": "`plt.colorbar()` thêm thanh màu và trả về đối tượng để đặt tiêu đề qua `cbar.ax.set_title`.",
  "trap": null,
  "id": "L5-25"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\ndata = np.arange(12).reshape(3, 4)\nimg = plt.{{0}}(data)                 # vẽ heat map từ mảng 2D\nprint(type(img).__name__, img.get_array().shape)",
  "answers": [
   [
    "imshow"
   ]
  ],
  "expect": "AxesImage (3, 4)",
  "hint": null,
  "explain": "`imshow` nhận mảng 2D và trả về đối tượng AxesImage.",
  "trap": null,
  "id": "L5-26"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ng, u, t, theta = 9.81, 100, 10, 45\ny = u * np.sin(np.radians(theta)) * t - 1 / 2 * g * (t {{0}} 2)\nprint(round(y, 1))",
  "answers": [
   [
    "**"
   ]
  ],
  "expect": "216.6",
  "hint": null,
  "explain": "Số hạng trọng lực là ½·g·t² nên dùng `t ** 2` (không phải `t ^ 2`, `^` là XOR).",
  "trap": null,
  "id": "L5-27"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ntable = np.loadtxt(\"body.txt\", delimiter=\",\", {{0}}=2)    # luôn nhận mảng 2 chiều\nprint(table.shape)",
  "answers": [
   [
    "ndmin"
   ]
  ],
  "expect": "(507, 2)",
  "hint": null,
  "explain": "Tham số `ndmin=2` đảm bảo kết quả có ít nhất 2 chiều, kể cả khi file chỉ có một dòng.",
  "trap": null,
  "id": "L5-28"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\ntable = np.loadtxt(\"body.txt\", delimiter=\",\", ndmin=2)\nweight, height = table.{{0}}                 # tách cột cân nặng và cột chiều cao\nbmi = weight / (height / {{1}}) ** 2         # đổi cm -> m\nprint(round(bmi.max(), 1))",
  "answers": [
   [
    "T"
   ],
   [
    "100"
   ]
  ],
  "expect": "38.2",
  "hint": null,
  "explain": "`table.T` chuyển vị để gán trực tiếp hai cột; chiều cao cm chia 100 thành mét. BMI lớn nhất khoảng 38.2.",
  "trap": null,
  "id": "L5-29"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import seaborn as sns\nimport pandas as pd\n\ndata = pd.read_csv(\"nba.csv\")\nsns.{{0}}(x=\"Position\", data=data)      # đếm số cầu thủ ở mỗi vị trí",
  "answers": [
   [
    "countplot"
   ]
  ],
  "expect": "Biểu đồ 5 cột (C, PF, PG, SF, SG), mỗi cột là số cầu thủ của vị trí đó",
  "hint": null,
  "explain": "`countplot` vẽ số quan sát của từng nhóm phân loại bằng các thanh.",
  "trap": null,
  "id": "L5-30"
 },
 {
  "lesson": 5,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import seaborn as sns\nimport pandas as pd\n\ndata = pd.read_csv(\"nba.csv\")\nsns.scatterplot(x=\"Age\", y=\"Weight\", data=data, {{0}}=\"Position\")   # tô màu theo vị trí",
  "answers": [
   [
    "hue"
   ]
  ],
  "expect": "Biểu đồ điểm Age–Weight, mỗi vị trí một màu kèm chú giải",
  "hint": null,
  "explain": "`hue` mã hóa biến phân loại bằng màu và tạo legend.",
  "trap": null,
  "id": "L5-31"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Định lý giới hạn trung tâm (CLT) phát biểu điều gì?",
  "code": null,
  "options": [
   "Trung bình của n biến độc lập cùng phân phối (kỳ vọng μ, độ lệch chuẩn σ) xấp xỉ phân phối chuẩn với kỳ vọng μ và độ lệch chuẩn σ/√n",
   "Bản thân dữ liệu gốc sẽ dần có phân phối chuẩn khi n lớn",
   "Trung bình mẫu luôn bằng đúng trung bình tổng thể",
   "Độ lệch chuẩn của trung bình mẫu bằng σ (không đổi theo n)"
  ],
  "answer": 0,
  "explain": "CLT nói về phân phối của TRUNG BÌNH MẪU, không phải của dữ liệu gốc. n càng lớn thì trung bình mẫu càng tập trung quanh μ (σ/√n).",
  "trap": "Dữ liệu gốc có thể lệch hoặc đều; chỉ phân phối của trung bình mẫu mới tiến về chuẩn.",
  "id": "L6-01"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Sai số chuẩn của trung bình (SEM) và khoảng tin cậy 95% được tính thế nào?",
  "code": null,
  "options": [
   "SEM = SD/√n; khoảng tin cậy 95% xấp xỉ trung bình ± 1,96·SEM",
   "SEM = SD·√n; khoảng tin cậy 95% là trung bình ± SEM",
   "SEM = SD/n; khoảng tin cậy 95% là trung bình ± 2·SD",
   "SEM luôn lớn hơn SD"
  ],
  "answer": 0,
  "explain": "SEM luôn NHỎ hơn SD (khi n > 1) và giảm khi n tăng. SD mô tả độ phân tán của dữ liệu, SEM mô tả độ chính xác của trung bình mẫu.",
  "trap": "Thanh sai số (error bar) cần ghi rõ là SD, SEM hay CI 95% – chúng khác nhau rất nhiều.",
  "id": "L6-02"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Z-score z = (x − μ)/σ có tính chất nào sau đây?",
  "code": null,
  "options": [
   "Không có đơn vị, có thể âm hoặc dương; nếu phân phối xấp xỉ chuẩn thì ánh xạ được sang xác suất",
   "Luôn nằm trong khoảng [0, 1]",
   "Luôn dương",
   "Có cùng đơn vị với dữ liệu gốc"
  ],
  "answer": 0,
  "explain": "Z-score cho biết x cách trung bình bao nhiêu độ lệch chuẩn. Sau chuẩn hóa dữ liệu có trung bình 0 và độ lệch chuẩn 1.",
  "trap": null,
  "id": "L6-03"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Phát biểu nào về hệ số tương quan Pearson r là ĐÚNG?",
  "code": null,
  "options": [
   "Chỉ đo quan hệ TUYẾN TÍNH và nhạy cảm với ngoại lai; r = 0 không có nghĩa hai biến độc lập",
   "r = 0 nghĩa là hai biến độc lập",
   "r cao chứng tỏ biến này gây ra biến kia",
   "Không bị ảnh hưởng bởi ngoại lai"
  ],
  "answer": 0,
  "explain": "Ví dụ y = x² với x đối xứng quanh 0 có r ≈ 0 dù y phụ thuộc hoàn toàn vào x. Tương quan KHÔNG hàm ý nhân quả.",
  "trap": "Spearman (dựa trên thứ hạng) bền với ngoại lai hơn Pearson, nhưng cũng chỉ đo quan hệ đơn điệu.",
  "id": "L6-04"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "`norm.pdf(0, 0, 1)` ≈ 0,3989. Con số đó có ý nghĩa gì?",
  "code": null,
  "options": [
   "Là mật độ xác suất tại 0, KHÔNG phải xác suất; xác suất của một khoảng là DIỆN TÍCH dưới đường PDF",
   "Xác suất để X đúng bằng 0 là 39,89%",
   "Xác suất để X < 0 là 39,89%",
   "Độ lệch chuẩn của phân phối"
  ],
  "answer": 0,
  "explain": "Với biến liên tục, P(X = x) = 0. PDF có thể thậm chí lớn hơn 1. Tích phân của PDF trên toàn trục bằng 1.",
  "trap": null,
  "id": "L6-05"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Cho CDF là F. Xác suất P(a < X ≤ b) của một biến ngẫu nhiên liên tục bằng?",
  "code": null,
  "options": [
   "F(b) − F(a)",
   "F(b) + F(a)",
   "F(b) / F(a)",
   "PDF tại b trừ PDF tại a"
  ],
  "answer": 0,
  "explain": "CDF là xác suất tích lũy P(X ≤ x); PDF là đạo hàm của CDF. Ví dụ norm.cdf(0.5) − norm.cdf(−0.5) = 0.3829.",
  "trap": null,
  "id": "L6-06"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Ví dụ nào thường được mô hình hóa bằng phân phối MŨ (exponential)?",
  "code": null,
  "options": [
   "Khoảng thời gian giữa hai sự kiện liên tiếp (interarrival time) trong quá trình Poisson",
   "Chiều cao của người trưởng thành",
   "Dân số các thành phố (có đuôi rất dài)",
   "Biến mà logarit của nó có phân phối chuẩn"
  ],
  "answer": 0,
  "explain": "Chiều cao ≈ chuẩn; dân số/độ giàu ≈ Pareto hoặc lognormal; lognormal nghĩa là log(X) ~ chuẩn.",
  "trap": null,
  "id": "L6-07"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Ngụy biện của công tố viên (prosecutor's fallacy) là gì?",
  "code": null,
  "options": [
   "Nhầm P(khớp ADN | vô tội) nhỏ với P(vô tội | khớp ADN) nhỏ, bỏ qua xác suất tiên nghiệm",
   "Cho rằng ADN trùng khớp luôn là bằng chứng tuyệt đối",
   "Nhầm giữa dương tính thật và âm tính giả",
   "Dùng sai phân phối chuẩn thay cho nhị thức"
  ],
  "answer": 0,
  "explain": "Theo Bayes, P(g|m) phụ thuộc cả vào tiên nghiệm P(g). Với tỷ lệ phạm tội 10⁻⁷ và tỷ lệ dương tính giả 10⁻⁶, nghi phạm vô tội nhiều khả năng hơn (≈ 91%).",
  "trap": null,
  "id": "L6-08"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "p-value là gì?",
  "code": null,
  "options": [
   "Xác suất quan sát được kết quả cực đoan ít nhất như đã thấy, GIẢ SỬ giả thuyết H0 đúng",
   "Xác suất H0 đúng khi đã thấy dữ liệu",
   "Xác suất H1 đúng",
   "Xác suất mô hình dự đoán chính xác"
  ],
  "answer": 0,
  "explain": "p-value = P(dữ liệu cực đoan như thế | H0), không phải P(H0 | dữ liệu). Mức chấp nhận thường 0.05 hoặc 0.01 chính là tỷ lệ sai lầm loại I.",
  "trap": "p = 0.01 không có nghĩa là “H0 chỉ đúng 1%”.",
  "id": "L6-09"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Sai lầm loại I và sai lầm loại II khác nhau thế nào?",
  "code": null,
  "options": [
   "Loại I: bác bỏ H0 trong khi H0 đúng (dương tính giả); loại II: không bác bỏ H0 trong khi H0 sai (âm tính giả); power = 1 − P(loại II)",
   "Loại I là âm tính giả, loại II là dương tính giả",
   "Hai loại sai lầm là một và không thể giảm cả hai",
   "Power là xác suất mắc sai lầm loại I"
  ],
  "answer": 0,
  "explain": "Mức ý nghĩa α kiểm soát sai lầm loại I. Power (độ nhạy thống kê) cao hơn khi hiệu ứng lớn hoặc cỡ mẫu lớn.",
  "trap": null,
  "id": "L6-10"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Có 10⁴ đồng xu ĐỀU CÔNG BẰNG, tung mỗi đồng 10 lần. Trung bình có bao nhiêu đồng ra 10 mặt ngửa liên tiếp?",
  "code": null,
  "options": [
   "Khoảng 10 đồng (≈ 10⁴ × 0,5¹⁰ ≈ 9,8), dù tất cả đều công bằng",
   "Không đồng nào vì xu công bằng",
   "Chính xác 1 đồng",
   "Khoảng 1000 đồng"
  ],
  "answer": 0,
  "explain": "Đây là vấn đề kiểm định nhiều lần: làm nhiều phép thử thì kết quả “hiếm” vẫn xuất hiện do may rủi. Cần hiệu chỉnh p-value hoặc thêm thí nghiệm.",
  "trap": "Cẩn thận p-hacking: thử nhiều khoảng dữ liệu cho tới khi p-value nhỏ.",
  "id": "L6-11"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Điểm của cùng một nhóm 10 sinh viên được đo TRƯỚC và SAU can thiệp. Nên dùng kiểm định nào?",
  "code": null,
  "options": [
   "t-test ghép cặp (paired): kiểm tra trung bình của HIỆU từng cặp có khác 0 hay không",
   "t-test hai mẫu độc lập (ttest_ind) trên hai cột điểm",
   "Kiểm định nhị thức",
   "Hệ số tương quan Pearson"
  ],
  "answer": 0,
  "explain": "Hai mẫu không độc lập (cùng một người). Trong slide: ttest_ind cho p ≈ 0.87 (không ý nghĩa) còn kiểm tra hiệu số cho p ≈ 0.024 (có cải thiện).",
  "trap": "Chọn sai loại t-test có thể đảo ngược kết luận.",
  "id": "L6-12"
 },
 {
  "lesson": 6,
  "type": "theory",
  "q": "Hai sự kiện A và B ĐỘC LẬP khi nào?",
  "code": null,
  "options": [
   "Khi P(A ∩ B) = P(A)·P(B), tức P(A | B) = P(A)",
   "Khi A và B xung khắc: P(A ∩ B) = 0",
   "Khi P(A) + P(B) = 1",
   "Khi P(A | B) = P(B | A)"
  ],
  "answer": 0,
  "explain": "Độc lập khác xung khắc: hai biến cố xung khắc (có xác suất dương) thì phụ thuộc, vì biết B xảy ra là biết A không xảy ra.",
  "trap": null,
  "id": "L6-13"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfriends = np.array([70, 65, 72, 63, 71, 64, 60, 64, 67])\nminutes = np.array([175, 170, 205, 120, 220, 130, 105, 145, 190])\n\nfriends2 = np.append(friends, 1)\nminutes2 = np.append(minutes, 1000)\nprint(round(np.corrcoef(friends, minutes)[0, 1], 4),\n      round(np.corrcoef(friends2, minutes2)[0, 1], 4))",
  "options": [
   "0.9225 -0.9501",
   "0.9225 0.9501",
   "0.9225 0.9225",
   "0.9501 -0.9225"
  ],
  "answer": 0,
  "explain": "Ban đầu r ≈ 0.9225 (quan hệ thuận mạnh). Thêm MỘT điểm ngoại lai (1 bạn, 1000 phút) làm r đảo dấu thành −0.9501. Pearson rất nhạy cảm với ngoại lai.",
  "trap": null,
  "id": "L6-14"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfriends = np.array([70, 65, 72, 63, 71, 64, 60, 64, 67])\nminutes = np.array([175, 170, 205, 120, 220, 130, 105, 145, 190])\n\ndef spearman(a, b):\n    ra, rb = np.argsort(np.argsort(a)), np.argsort(np.argsort(b))\n    return np.corrcoef(ra, rb)[0, 1]\n\nprint(round(spearman(friends, minutes), 4),\n      round(spearman(np.append(friends, 1), np.append(minutes, 1000)), 4))",
  "options": [
   "0.9667 0.4303",
   "0.9667 -0.9501",
   "0.9225 0.4303",
   "0.9667 0.9667"
  ],
  "answer": 0,
  "explain": "Spearman = Pearson của các THỨ HẠNG (argsort hai lần cho hạng). Ngoại lai chỉ chiếm một thứ hạng nên r giảm còn ≈ 0.43 nhưng không đảo dấu như Pearson.",
  "trap": null,
  "id": "L6-15"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nx = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nsem = np.std(x) / np.sqrt(len(x))\nprint(round(sem, 3), round(1.96 * sem, 3))",
  "options": [
   "0.707 1.386",
   "0.756 1.482",
   "2.0 3.92",
   "0.25 0.49"
  ],
  "answer": 0,
  "explain": "np.std (ddof=0) = 2.0 và √8 ≈ 2.828 → SEM ≈ 0.707; nửa độ rộng khoảng tin cậy 95% = 1.96 × 0.707 ≈ 1.386.",
  "trap": null,
  "id": "L6-16"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Phân phối đều trên [0, 1] có σ = √(1/12). Theo CLT, độ lệch chuẩn của trung bình 100 mẫu là bao nhiêu? (Đoạn mã in ra gì?)",
  "code": "print(round((1 / 12) ** 0.5 / 100 ** 0.5, 4))",
  "options": [
   "0.0289",
   "0.2887",
   "0.0029",
   "0.0833"
  ],
  "answer": 0,
  "explain": "Phân phối đều trên [0, 1] có σ = √(1/12) ≈ 0.2887. Trung bình của n = 100 mẫu có độ lệch chuẩn σ/√n ≈ 0.0289 (slide mô phỏng ra 0.0287).",
  "trap": null,
  "id": "L6-17"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from scipy.stats import norm\nprint(round(norm.cdf(1.96) - norm.cdf(-1.96), 4),\n      round(norm.cdf(0.5) - norm.cdf(-0.5), 4),\n      round(norm.pdf(0), 4))",
  "options": [
   "0.95 0.3829 0.3989",
   "0.975 0.1915 0.5",
   "0.95 0.6915 0.3989",
   "0.95 0.3829 0.5"
  ],
  "answer": 0,
  "explain": "Khoảng ±1.96σ chứa 95% xác suất; khoảng ±0.5σ chứa 38.29%; PDF chuẩn tại 0 là 1/√(2π) ≈ 0.3989.",
  "trap": null,
  "id": "L6-18"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from scipy.stats import norm\nmu, sigma = 178, 59.4 ** 0.5       # chiều cao nam giới Mỹ: N(178, 59.4)\nprint(round(norm.cdf(185.4, mu, sigma) - norm.cdf(177.8, mu, sigma), 4))",
  "options": [
   "0.3419",
   "0.3434",
   "0.0497",
   "0.5"
  ],
  "answer": 0,
  "explain": "σ = √59.4 ≈ 7.707 (59.4 là PHƯƠNG SAI). Dùng CDF chính xác cho 0.3419; slide làm tròn z (0.96 và −0.03) rồi tra bảng nên ra 0.3434.",
  "trap": "Tham số thứ hai của N(μ, σ²) ở slide là phương sai, còn scipy cần độ lệch chuẩn.",
  "id": "L6-19"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "pe, p4, pboth = 3 / 6, 3 / 6, 1 / 6    # P(chẵn), P(<4), P(chẵn và <4)\nprint(round(pboth / p4, 3), pe, pboth == pe * p4)",
  "options": [
   "0.333 0.5 False",
   "0.5 0.5 True",
   "0.333 0.5 True",
   "0.167 0.5 False"
  ],
  "answer": 0,
  "explain": "P(chẵn | <4) = (1/6)/(3/6) = 1/3 ≈ 0.333, khác P(chẵn) = 0.5 nên hai biến cố KHÔNG độc lập (P(chẵn ∩ <4) = 1/6 ≠ 1/4 = P(chẵn)·P(<4)).",
  "trap": null,
  "id": "L6-20"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "p_even = 2 / 5 * 0.5 + 1 * 0.5      # xúc xắc gian lận: P(6) = 0.5, P(1..5) = 0.1\np_six = 1 / 6 * 0.99 + 0.5 * 0.01   # hộp xúc xắc: 99% đều, 1% gian lận\nprint(round(p_even, 2), round(p_six, 2))",
  "options": [
   "0.7 0.17",
   "0.5 0.5",
   "0.7 0.5",
   "0.4 0.17"
  ],
  "answer": 0,
  "explain": "Công thức xác suất toàn phần: P(chẵn) = P(chẵn | <6)·P(<6) + P(chẵn | 6)·P(6) = 0.4×0.5 + 1×0.5 = 0.7; P(6) = (1/6)(0.99) + 0.5(0.01) ≈ 0.17.",
  "trap": null,
  "id": "L6-21"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "prior = 0.01\nposts = []\nfor k in (3, 5):                         # k lần liên tiếp ra mặt 6\n    num = 0.5 ** k * prior\n    den = num + (1 / 6) ** k * (1 - prior)\n    posts.append(round(num / den, 2))\nprint(*posts)",
  "options": [
   "0.21 0.71",
   "0.01 0.01",
   "0.71 0.21",
   "0.5 0.5"
  ],
  "answer": 0,
  "explain": "Định lý Bayes: sau 3 lần ra 6 xác suất xúc xắc gian lận chỉ ≈ 0.21; sau 5 lần tăng lên ≈ 0.71. Càng nhiều bằng chứng, niềm tin càng thay đổi.",
  "trap": null,
  "id": "L6-22"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "p_m_given_g = 1 - 1e-6        # xác suất khớp nếu có tội\np_m_given_i = 1e-6            # xác suất khớp nếu vô tội (dương tính giả)\nprior_g = 1e-7                # tiên nghiệm có tội\npost_g = p_m_given_g * prior_g / (p_m_given_g * prior_g + p_m_given_i * (1 - prior_g))\nprint(round(post_g, 3), round(1 - post_g, 3))",
  "options": [
   "0.091 0.909",
   "0.999 0.001",
   "0.5 0.5",
   "0.909 0.091"
  ],
  "answer": 0,
  "explain": "Dù khớp ADN có tỷ lệ sai chỉ 10⁻⁶, tiên nghiệm nghi phạm có tội rất nhỏ (10⁻⁷) nên P(có tội | khớp) ≈ 0.091, tức vô tội có xác suất ≈ 0.909.",
  "trap": "Đây chính là ngụy biện của công tố viên: xác suất bằng chứng ≠ xác suất tội lỗi.",
  "id": "L6-23"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from math import comb\npmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)\n\nprint(round(pmf(5, 10, 0.5), 4), round(sum(pmf(k, 10, 0.5) for k in range(5, 11)), 4))",
  "options": [
   "0.2461 0.623",
   "0.623 0.2461",
   "0.5 0.5",
   "0.2461 0.2461"
  ],
  "answer": 0,
  "explain": "Đúng 5 mặt ngửa: C(10,5)/2¹⁰ = 0.2461. Ít nhất 5 mặt ngửa: cộng các k = 5..10 = 0.623.",
  "trap": "“Đúng k” khác “ít nhất k”.",
  "id": "L6-24"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from math import comb\npmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)\n\ntwo_sided = 2 * sum(pmf(k, 10, 0.5) for k in (9, 10))\none_sided = sum(pmf(k, 10, 0.5) for k in (9, 10))\nprint(round(two_sided, 4), round(one_sided, 4))",
  "options": [
   "0.0215 0.0107",
   "0.0107 0.0215",
   "0.0215 0.0215",
   "0.9785 0.9893"
  ],
  "answer": 0,
  "explain": "Quan sát 9 mặt ngửa trong 10 lần: P(≥ 9 ngửa) = 11/1024 ≈ 0.0107 (một phía). Kiểm định hai phía tính cả 9 mặt sấp nên nhân đôi: 0.0215.",
  "trap": "Phải quyết định một phía hay hai phía TRƯỚC khi làm thí nghiệm.",
  "id": "L6-25"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "n, p = 10 ** 4, 0.5 ** 10\nprint(round(n * p, 2), round(p, 5))",
  "options": [
   "9.77 0.00098",
   "10.0 0.001",
   "1.0 0.0001",
   "0.98 0.098"
  ],
  "answer": 0,
  "explain": "p = 0.5¹⁰ = 1/1024 ≈ 0.00098 và số đồng kỳ vọng là n·p ≈ 9.77 (slide làm tròn p = 0.001 nên ra 10).",
  "trap": null,
  "id": "L6-26"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "from scipy.stats import binom\n# cần >= 8 mặt ngửa trong 10 lần để bác bỏ H0 (p = 0.05)\nprint(round(binom.sf(7, 10, 0.9), 2), round(binom.sf(7, 10, 0.7), 2))",
  "options": [
   "0.93 0.38",
   "0.05 0.05",
   "0.07 0.62",
   "0.38 0.93"
  ],
  "answer": 0,
  "explain": "Power = P(X ≥ 8 | p thật). Với đồng xu thiên lệch mạnh p = 0.9 power ≈ 0.93; với thiên lệch nhẹ p = 0.7 power chỉ ≈ 0.38. Hiệu ứng càng nhỏ càng khó phát hiện.",
  "trap": null,
  "id": "L6-27"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimport scipy.stats as stat\ngrades = np.array([[104, 107], [81, 82], [46, 48], [81, 84], [80, 80],\n                   [91, 91], [57, 59], [72, 74], [78, 77], [90, 90]])\n\np_ind = stat.ttest_ind(grades[:, 1], grades[:, 0]).pvalue\np_paired = stat.ttest_1samp(grades[:, 1] - grades[:, 0], 0).pvalue\nprint(round(p_ind, 3), round(p_paired, 4))",
  "options": [
   "0.874 0.0239",
   "0.0239 0.874",
   "0.874 0.874",
   "0.0239 0.0239"
  ],
  "answer": 0,
  "explain": "Hai mẫu độc lập (bỏ qua việc ghép cặp) cho p ≈ 0.874 – không có ý nghĩa. Xét hiệu số từng người cho p ≈ 0.0239 – có cải thiện đáng kể (slide làm tròn thành 0.873 và 0.0238). Ghép cặp loại bỏ sự khác biệt giữa các sinh viên, tăng power.",
  "trap": null,
  "id": "L6-28"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nx = np.array([170, 180, 190])\nz = (x - x.mean()) / x.std()\nprint(z.round(3))",
  "options": [
   "[-1.225  0.     1.225]",
   "[-1.  0.  1.]",
   "[-10.   0.  10.]",
   "[0.  0.5 1. ]"
  ],
  "answer": 0,
  "explain": "np.std (ddof=0) = 8.165, nên z = (−1.225, 0, 1.225). Nếu dùng độ lệch chuẩn mẫu (ddof=1, như pandas) mới được (−1, 0, 1).",
  "trap": null,
  "id": "L6-29"
 },
 {
  "lesson": 6,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ncounts, edges = np.histogram([1, 2, 2, 3, 3, 3], bins=[1, 2, 3, 4])\nprint(counts.tolist(), (counts / counts.sum()).round(3).tolist())",
  "options": [
   "[1, 2, 3] [0.167, 0.333, 0.5]",
   "[2, 3, 0] [0.333, 0.5, 0.0]",
   "[1, 2, 3] [1, 2, 3]",
   "[3, 2, 1] [0.5, 0.333, 0.167]"
  ],
  "answer": 0,
  "explain": "np.histogram dùng ô nửa mở [1,2), [2,3) và ô CUỐI đóng [3,4]: đếm được 1, 2, 3 phần tử. Chia cho tổng được PMF (0.167, 0.333, 0.5), tổng = 1.",
  "trap": "Chia số đếm cho tổng để có xác suất (PMF), nếu không chỉ là tần số.",
  "id": "L6-30"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nx = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nsem = np.std(x) / np.{{0}}(len(x))\nprint(round(sem, 3))",
  "answers": [
   [
    "sqrt"
   ]
  ],
  "expect": "0.707",
  "hint": null,
  "explain": "SEM = SD / √n.",
  "trap": null,
  "id": "L6-31"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nx = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nsem = np.std(x) / np.sqrt(len(x))\nci = {{0}} * sem          # nửa độ rộng khoảng tin cậy 95%\nprint(round(ci, 3))",
  "answers": [
   [
    "1.96"
   ]
  ],
  "expect": "1.386",
  "hint": null,
  "explain": "Khoảng tin cậy 95% ≈ trung bình ± 1.96·SEM.",
  "trap": null,
  "id": "L6-32"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nx = np.array([170, 180, 190])\nz = (x - x.{{0}}()) / x.{{1}}()\nprint(z.round(3))",
  "answers": [
   [
    "mean"
   ],
   [
    "std"
   ]
  ],
  "expect": "[-1.225  0.     1.225]",
  "hint": null,
  "explain": "Z-score = (x − trung bình)/độ lệch chuẩn. Ở đây np.std dùng ddof=0 nên ra ±1.225.",
  "trap": null,
  "id": "L6-33"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "from scipy.stats import norm\nprint(round(norm.{{0}}(1.96) - norm.cdf(-1.96), 2))   # xác suất nằm trong ±1.96σ",
  "answers": [
   [
    "cdf"
   ]
  ],
  "expect": "0.95",
  "hint": null,
  "explain": "`norm.cdf` là hàm phân phối tích lũy; chênh lệch hai CDF cho xác suất của một khoảng (≈ 0.95).",
  "trap": null,
  "id": "L6-34"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "p_h = 0.01                      # tiên nghiệm: xúc xắc gian lận\np_e_h = 0.5 ** 3                # P(666 | gian lận)\np_e_not = (1 / 6) ** 3          # P(666 | đều)\nposterior = p_e_h * p_h / (p_e_h * p_h + p_e_not * {{0}})\nprint(round(posterior, 2))",
  "answers": [
   [
    "(1 - p_h)"
   ]
  ],
  "expect": "0.21",
  "hint": "Xác suất xúc xắc ĐỀU là bù của p_h; chú ý thứ tự ưu tiên toán tử.",
  "explain": "Mẫu số của Bayes là xác suất toàn phần: P(E|H)P(H) + P(E|không H)·P(không H), và P(không H) = 1 − p_h (nhớ để trong ngoặc).",
  "trap": null,
  "id": "L6-35"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "from math import comb\npmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)\n\nn, k, p = 4, 2, 1 / 6\nprint(round(comb(n, k) * p ** k * (1 - p) ** ({{0}} - k), 4))   # đúng 2 mặt 6 khi tung 4 xúc xắc",
  "answers": [
   [
    "n"
   ]
  ],
  "expect": "0.1157",
  "hint": null,
  "explain": "Phân phối nhị thức: C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ. Số lần thất bại là n − k.",
  "trap": null,
  "id": "L6-36"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "from math import comb\npmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)\n\np_value = {{0}} * sum(pmf(k, 10, 0.5) for k in (9, 10))   # kiểm định HAI phía\nprint(round(p_value, 4))",
  "answers": [
   [
    "2"
   ]
  ],
  "expect": "0.0215",
  "hint": null,
  "explain": "Kiểm định hai phía cộng cả đuôi đối xứng (≥ 9 sấp) nên nhân đôi xác suất một phía.",
  "trap": null,
  "id": "L6-37"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimport scipy.stats as stat\ngrades = np.array([[104, 107], [81, 82], [46, 48], [81, 84], [80, 80],\n                   [91, 91], [57, 59], [72, 74], [78, 77], [90, 90]])\n\nres = stat.{{0}}(grades[:, 1] - grades[:, 0], 0)   # t-test ghép cặp qua hiệu số\nprint(round(res.pvalue, 4))",
  "answers": [
   [
    "ttest_1samp"
   ]
  ],
  "expect": "0.0239",
  "hint": null,
  "explain": "t-test ghép cặp tương đương `ttest_1samp` trên hiệu số, so với giá trị 0.",
  "trap": null,
  "id": "L6-38"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nfriends = np.array([70, 65, 72, 63, 71, 64, 60, 64, 67])\nminutes = np.array([175, 170, 205, 120, 220, 130, 105, 145, 190])\n\nr = np.{{0}}(friends, minutes)[0, 1]\nprint(round(r, 4))",
  "answers": [
   [
    "corrcoef"
   ]
  ],
  "expect": "0.9225",
  "hint": null,
  "explain": "`np.corrcoef` trả về ma trận tương quan 2×2; phần tử [0, 1] là r giữa hai biến.",
  "trap": null,
  "id": "L6-39"
 },
 {
  "lesson": 6,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nx = np.array([70, 65, 72, 63])\nrank = np.argsort(np.{{0}}(x))    # thứ hạng (0 = nhỏ nhất) của từng phần tử\nprint(rank.tolist())",
  "answers": [
   [
    "argsort"
   ]
  ],
  "expect": "[2, 1, 3, 0]",
  "hint": null,
  "explain": "`argsort` hai lần cho thứ hạng của từng phần tử – cách tính Spearman bằng Pearson của các thứ hạng.",
  "trap": null,
  "id": "L6-40"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Âm thanh số (digital audio) là gì?",
  "code": null,
  "options": [
   "Biểu diễn một tín hiệu liên tục bằng dãy các con số rời rạc: số đo áp suất sóng âm tại những thời điểm xác định",
   "Một sóng âm liên tục được lưu nguyên vẹn",
   "Một ảnh chụp phổ tần số của âm thanh",
   "Chuỗi ký tự mô tả nốt nhạc"
  ],
  "answer": 0,
  "explain": "Tần số lấy mẫu (sampling rate) là số lần đo mỗi giây. CD dùng 44.1 kHz = 44 100 mẫu mỗi giây, mỗi mẫu 16 bit.",
  "trap": null,
  "id": "L7-01"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Âm thanh lấy mẫu ở 44 100 Hz thì tần số cao nhất có thể ghi nhận (theo Nyquist) khoảng bao nhiêu?",
  "code": null,
  "options": [
   "Khoảng 22 050 Hz (một nửa tần số lấy mẫu)",
   "44 100 Hz",
   "88 200 Hz",
   "16 kHz vì CD dùng 16 bit"
  ],
  "answer": 0,
  "explain": "Tần số lấy mẫu càng cao thì tần số âm thanh cao nhất ghi được càng cao – cụ thể là bằng fs/2. Độ sâu bit (16 bit) quyết định độ chính xác của biên độ, không liên quan trần tần số.",
  "trap": "Đừng nhầm số bit mỗi mẫu với tần số lấy mẫu.",
  "id": "L7-02"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Một file WAV stereo lưu dữ liệu như thế nào?",
  "code": null,
  "options": [
   "Phần header ghi tần số lấy mẫu, độ sâu bit, số kênh; sau đó là các mẫu, các đoạn ngắn của từng kênh xen kẽ nhau",
   "Chỉ lưu các tần số chính đã nén bằng tâm lý âm học",
   "Lưu hai file riêng cho kênh trái và phải",
   "Không có header; phải biết trước tần số lấy mẫu"
  ],
  "answer": 0,
  "explain": "MP3 mới dùng nén tâm lý âm học (psychoacoustic) và cần codec phù hợp để giải mã về các mẫu. WAV lưu mẫu thô.",
  "trap": null,
  "id": "L7-03"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Với thư viện audiolab, khi phát hoặc ghi âm thanh, các mẫu (kiểu float) cần nằm trong khoảng nào?",
  "code": null,
  "options": [
   "[−1, 1]; giá trị ngoài khoảng sẽ bị cắt (clip)",
   "[0, 255]",
   "[0, 1]",
   "[−32768, 32767] với float"
  ],
  "answer": 0,
  "explain": "Mẫu float chuẩn hóa nằm trong [−1, 1]. Nhiễu ngẫu nhiên tạo bằng `2 * np.random.random_sample(...) − 1` cho đúng khoảng này.",
  "trap": null,
  "id": "L7-04"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Đọc file âm thanh bằng audiolab (`read_frames(1000)`) cho mảng NumPy có dạng nào?",
  "code": null,
  "options": [
   "Mỗi HÀNG là một frame (một thời điểm), mỗi CỘT là một kênh (số cột = số kênh)",
   "Mỗi hàng là một kênh, mỗi cột là một frame",
   "Luôn là mảng 1 chiều",
   "Mỗi hàng là một giây âm thanh"
  ],
  "answer": 0,
  "explain": "shape = (số frame, số kênh). Ví dụ 1000 frame stereo → (1000, 2).",
  "trap": null,
  "id": "L7-05"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Trong ảnh xám 8 bit (một byte mỗi điểm ảnh), quy ước giá trị là gì?",
  "code": null,
  "options": [
   "0 là đen và 255 là trắng; ảnh là một lưới (ma trận) các giá trị cường độ",
   "0 là trắng và 255 là đen",
   "0 là đen và 1 là trắng bắt buộc",
   "Giá trị tối đa là 100"
  ],
  "answer": 0,
  "explain": "Ảnh xám có thể xem như hàm f(x, y) → cường độ; ảnh số là phiên bản lấy mẫu và lượng tử hóa của hàm đó.",
  "trap": null,
  "id": "L7-06"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Phép toán điểm (point operation) nào sau đây là phép ĐẢO ẢNH (negative)?",
  "code": null,
  "options": [
   "g = 255 − f",
   "g = f − 128",
   "g = f / 2",
   "g = (f / 255)² · 255"
  ],
  "answer": 0,
  "explain": "f − 128: làm tối; f/2: giảm tương phản; (f/255)²·255: tăng tương phản phi tuyến; f·2: tăng tương phản tuyến tính (có cắt giá trị).",
  "trap": "Phép toán điểm chỉ phụ thuộc giá trị ĐIỂM ẢNH đó, không nhìn các điểm lân cận.",
  "id": "L7-07"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Quy tắc đúng về kích thước và tổng các phần tử của bộ lọc (kernel) ảnh?",
  "code": null,
  "options": [
   "Kích thước nên LẺ (3×3, 5×5…) để có tâm; tổng bằng 1 giữ nguyên độ sáng, > 1 làm sáng hơn, < 1 làm tối hơn",
   "Kích thước chẵn để đối xứng; tổng luôn bằng 0",
   "Tổng bằng 1 làm ảnh sáng gấp đôi",
   "Tổng nhỏ hơn 1 làm ảnh sáng hơn"
  ],
  "answer": 0,
  "explain": "Ví dụ bộ lọc trung bình 3×3 có 9 phần tử 1/9, tổng 1 → ảnh mờ nhưng không đổi độ sáng. Bộ lọc toàn số 1 (tổng 9) làm ảnh sáng gấp 9 lần.",
  "trap": null,
  "id": "L7-08"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Phép tích chập (convolution) khác tương quan chéo (cross-correlation) ở điểm nào?",
  "code": null,
  "options": [
   "Tích chập LẬT bộ lọc (theo cả hai chiều) rồi mới trượt qua ảnh",
   "Tích chập không dùng bộ lọc",
   "Tích chập chỉ áp dụng được cho ảnh màu",
   "Không có khác biệt nào"
  ],
  "answer": 0,
  "explain": "Với bộ lọc đối xứng hai phép cho cùng kết quả; với bộ lọc không đối xứng (như Sobel) thì khác dấu.",
  "trap": "Nhiều thư viện (OpenCV `filter2D`) thực chất tính tương quan chéo.",
  "id": "L7-09"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Bộ lọc Sobel [[1, 0, −1], [2, 0, −2], [1, 0, −1]] dùng để làm gì?",
  "code": null,
  "options": [
   "Phát hiện cạnh THẲNG ĐỨNG (đạo hàm theo chiều ngang)",
   "Làm mờ ảnh",
   "Làm sắc nét ảnh",
   "Phát hiện cạnh nằm ngang"
  ],
  "answer": 0,
  "explain": "Các hàng giống nhau và hiệu hai cột trái–phải → đáp ứng mạnh khi cường độ thay đổi theo chiều ngang, tức cạnh đứng. Cạnh ngang dùng ma trận chuyển vị.",
  "trap": null,
  "id": "L7-10"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Cách làm sắc nét ảnh (sharpening) theo slide là gì?",
  "code": null,
  "options": [
   "Cộng thêm phần “chi tiết” (ảnh gốc − ảnh mờ) vào ảnh gốc, tương đương bộ lọc 2·I − (box filter)",
   "Làm mờ ảnh gốc thêm một lần nữa",
   "Chia ảnh gốc cho ảnh mờ",
   "Đảo ảnh rồi lấy trung bình"
  ],
  "answer": 0,
  "explain": "“Sắc + mờ = gốc”, nên chi tiết = gốc − mờ. Tăng cường chi tiết: gốc + (gốc − mờ) = 2·gốc − mờ. Bộ lọc này có tổng bằng 2 − 1 = 1.",
  "trap": null,
  "id": "L7-11"
 },
 {
  "lesson": 7,
  "type": "theory",
  "q": "Theo slide, thư viện xử lý ảnh càng “cấp cao” (vd. OpenCV, scikit-image) thì?",
  "code": null,
  "options": [
   "Càng ít kiểm soát chi tiết nhưng tiện cho phát triển; mức cơ bản nhất là coi ảnh như ma trận NumPy",
   "Càng kiểm soát được nhiều chi tiết hơn",
   "Càng phù hợp để học khái niệm ban đầu",
   "Luôn chậm hơn NumPy"
  ],
  "answer": 0,
  "explain": "Để học khái niệm, nên bắt đầu bằng NumPy/SciPy (ảnh là ma trận), sau đó mới dùng thư viện cấp cao.",
  "trap": null,
  "id": "L7-12"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "fs, n_frames, channels, bits = 44100, 88200, 2, 16\nprint(n_frames / fs, n_frames * channels * bits // 8, fs / 2)",
  "options": [
   "2.0 352800 22050.0",
   "2.0 176400 22050.0",
   "2.0 352800 44100.0",
   "1.0 352800 22050.0"
  ],
  "answer": 0,
  "explain": "Thời lượng = 88200/44100 = 2.0 s. Dung lượng = frame × kênh × (bit/8) = 88200 × 2 × 2 = 352 800 byte. Tần số tối đa = fs/2 = 22050 Hz.",
  "trap": null,
  "id": "L7-13"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nnoise = np.random.random_sample(2, 48000)\nprint(noise.shape)",
  "options": [
   "Báo lỗi TypeError",
   "(2, 48000)",
   "(48000, 2)",
   "(96000,)"
  ],
  "answer": 0,
  "explain": "`random_sample` nhận MỘT đối số `size` (một tuple). Truyền hai số rời rạc gây TypeError; phải viết `random_sample((2, 48000))`. (Slide gốc có lỗi cú pháp này.)",
  "trap": "Hàm NumPy nhận kích thước dạng tuple, riêng `rand`/`randn` mới nhận các số rời.",
  "id": "L7-14"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nx = 2 * np.random.random_sample((2, 48000)) - 1\nprint(x.shape, bool(x.min() >= -1), bool(x.max() < 1))",
  "options": [
   "(2, 48000) True True",
   "(2, 48000) False True",
   "(48000, 2) True True",
   "(2, 48000) True False"
  ],
  "answer": 0,
  "explain": "random_sample cho số trong [0, 1); nhân 2 trừ 1 đưa về [−1, 1). Mảng có hai hàng (hai kênh) × 48000 mẫu (1 giây ở 48 kHz).",
  "trap": null,
  "id": "L7-15"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\ndata = np.array([[0.5, -0.5], [0.5, 0.5], [-0.5, 0.5], [0.5, 0.5]])   # 4 frame, 2 kênh\nch0 = data[:, 0]\nprint(np.sqrt(np.sum(ch0 ** 2)), np.sqrt(np.mean(ch0 ** 2)))",
  "options": [
   "1.0 0.5",
   "0.5 1.0",
   "0.25 0.25",
   "1.0 1.0"
  ],
  "answer": 0,
  "explain": "Công thức trong slide (căn của TỔNG bình phương) cho 1.0 – chưa phải RMS. RMS thật là căn của TRUNG BÌNH bình phương = 0.5.",
  "trap": "RMS = Root-MEAN-Squared: nhớ chia cho số mẫu.",
  "id": "L7-16"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nx = np.array([-1.5, -0.5, 0.0, 0.7, 1.3])\nprint(np.clip(x, -1, 1).tolist())",
  "options": [
   "[-1.0, -0.5, 0.0, 0.7, 1.0]",
   "[-1.5, -0.5, 0.0, 0.7, 1.3]",
   "[-1.0, -0.5, 0.0, 0.7, 1.3]",
   "[1.0, 0.5, 0.0, 0.7, 1.0]"
  ],
  "answer": 0,
  "explain": "Giá trị ngoài [−1, 1] bị cắt về biên: −1.5 → −1.0 và 1.3 → 1.0; các giá trị trong khoảng giữ nguyên.",
  "trap": null,
  "id": "L7-17"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimg = np.array([100, 200, 250], dtype=np.uint8)\nprint(img + 10, img * 2, 255 - img)",
  "options": [
   "[110 210   4] [200 144 244] [155  55   5]",
   "[110 210 260] [200 400 500] [155  55   5]",
   "[110 210 255] [200 255 255] [155  55   5]",
   "[110 210   4] [200 400 500] [155  55   5]"
  ],
  "answer": 0,
  "explain": "uint8 chỉ chứa 0–255 và TRÀN VÒNG (modulo 256): 250 + 10 = 260 → 4; 200·2 = 400 → 144; 250·2 = 500 → 244. Không có cắt về 255 như nhiều người nghĩ. Phép đảo 255 − img thì an toàn.",
  "trap": "Để tăng độ sáng an toàn: chuyển sang kiểu rộng hơn (int/float) rồi np.clip(…, 0, 255).",
  "id": "L7-18"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimg = np.array([[0, 64], [128, 255]])\nprint((255 - img).tolist())\nprint(np.clip(img - 128, 0, 255).tolist())\nprint(np.clip(img * 2, 0, 255).tolist())",
  "options": [
   "[[255, 191], [127, 0]]\n[[0, 0], [0, 127]]\n[[0, 128], [255, 255]]",
   "[[255, 191], [127, 0]]\n[[-128, -64], [0, 127]]\n[[0, 128], [256, 510]]",
   "[[0, 191], [127, 0]]\n[[0, 0], [0, 127]]\n[[0, 128], [255, 255]]",
   "[[255, 191], [127, 0]]\n[[0, 0], [0, 127]]\n[[0, 64], [128, 255]]"
  ],
  "answer": 0,
  "explain": "Đảo: 255 − f. Làm tối f − 128 rồi cắt về ≥ 0. Tăng tương phản f·2 rồi cắt về ≤ 255. Cuối cùng các điểm tối (≤ 128) trở thành 0, điểm sáng bão hòa 255.",
  "trap": "Cuối mỗi phép toán điểm thường phải clip về [0, 255].",
  "id": "L7-19"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nimg = np.zeros((4, 6), dtype=np.uint8)\nimg[1:3, 2:5] = 255\nprint(img.shape, int(img.sum()) // 255, img[2].tolist())",
  "options": [
   "(4, 6) 6 [0, 0, 255, 255, 255, 0]",
   "(6, 4) 6 [0, 0, 255, 255, 255, 0]",
   "(4, 6) 12 [0, 0, 255, 255, 255, 0]",
   "(4, 6) 6 [0, 255, 255, 0, 0, 0]"
  ],
  "answer": 0,
  "explain": "shape = (số hàng, số cột) = (cao, rộng) = (4, 6). Khối trắng cao 2 hàng, rộng 3 cột = 6 điểm. Hàng 2 là [0, 0, 255, 255, 255, 0].",
  "trap": "Với ảnh NumPy: chỉ mục đầu là hàng (y), chỉ mục sau là cột (x).",
  "id": "L7-20"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfrom scipy.ndimage import convolve, correlate\npatch = np.array([[1, 2, 3],\n                  [4, 5, 6],\n                  [7, 8, 9]])\nk = np.array([[1, 0, -1],\n              [2, 0, -2],\n              [1, 0, -1]])          # Sobel\n\nprint((patch * k).sum(), (patch * k[::-1, ::-1]).sum())",
  "options": [
   "-8 8",
   "8 -8",
   "-8 -8",
   "0 0"
  ],
  "answer": 0,
  "explain": "Nhân từng phần tử rồi cộng với k nguyên bản (tương quan chéo) cho −8. Tích chập LẬT k theo cả hai chiều nên cho +8.",
  "trap": "Lật theo cả hai trục (k[::-1, ::-1]) mới là lật của tích chập 2D.",
  "id": "L7-21"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfrom scipy.ndimage import convolve, correlate\npatch = np.array([[1, 2, 3],\n                  [4, 5, 6],\n                  [7, 8, 9]])\nk = np.array([[1, 0, -1],\n              [2, 0, -2],\n              [1, 0, -1]])          # Sobel\n\nprint(convolve(patch, k)[1, 1], correlate(patch, k)[1, 1])",
  "options": [
   "8 -8",
   "-8 8",
   "8 8",
   "0 -8"
  ],
  "answer": 0,
  "explain": "`scipy.ndimage.convolve` lật bộ lọc: tại tâm cho 8. `correlate` không lật: cho −8.",
  "trap": "Đổi chỗ convolve ↔ correlate đổi dấu đáp ứng của Sobel.",
  "id": "L7-22"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfrom scipy.ndimage import correlate\nflat = np.full((5, 5), 100.0)\nbox = np.ones((3, 3)) / 9\nprint(round(correlate(flat, np.ones((3, 3)))[2, 2], 3), round(correlate(flat, box)[2, 2], 3))",
  "options": [
   "900.0 100.0",
   "100.0 100.0",
   "900.0 900.0",
   "100.0 900.0"
  ],
  "answer": 0,
  "explain": "Bộ lọc toàn số 1 có tổng 9 nên làm sáng gấp 9 lần: 900. Bộ lọc trung bình (tổng = 1) giữ nguyên độ sáng: 100.",
  "trap": "Quy tắc: tổng bộ lọc = 1 → giữ độ sáng.",
  "id": "L7-23"
 },
 {
  "lesson": 7,
  "type": "output",
  "q": "Đoạn mã sau in ra kết quả gì?",
  "code": "import numpy as np\nfrom scipy.ndimage import convolve, correlate\npatch = np.array([[1, 2, 3],\n                  [4, 5, 6],\n                  [7, 8, 9]])\nk = np.array([[1, 0, -1],\n              [2, 0, -2],\n              [1, 0, -1]])          # Sobel\n\nimg = np.array([[0, 0, 255, 255]] * 4, dtype=float)\nprint(correlate(img, k, mode='nearest')[1].astype(int).tolist(),\n      convolve(img, k, mode='nearest')[1].astype(int).tolist())",
  "options": [
   "[0, -1020, -1020, 0] [0, 1020, 1020, 0]",
   "[0, 1020, 1020, 0] [0, -1020, -1020, 0]",
   "[0, -1020, 0, 0] [0, 1020, 0, 0]",
   "[0, -255, -255, 0] [0, 255, 255, 0]"
  ],
  "answer": 0,
  "explain": "Ảnh có cạnh đứng giữa cột 1 và 2. Sobel (tương quan) cho −1020 ở hai cột sát cạnh (tổng trọng số 1+2+1 = 4 nhân hiệu −255); tích chập đổi dấu thành +1020. Vùng phẳng cho 0.",
  "trap": "Sobel cho giá trị ÂM/DƯƠNG tùy hướng chuyển từ tối sang sáng; thường lấy giá trị tuyệt đối.",
  "id": "L7-24"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nimg = np.array([[0, 64], [128, 255]])\ninverted = {{0}} - img            # đảo ảnh\nprint(inverted.tolist())",
  "answers": [
   [
    "255"
   ]
  ],
  "expect": "[[255, 191], [127, 0]]",
  "hint": null,
  "explain": "Đảo ảnh 8 bit: g = 255 − f.",
  "trap": null,
  "id": "L7-25"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nbox = np.ones((3, 3)) / {{0}}      # bộ lọc trung bình 3x3\nprint(box.sum())",
  "answers": [
   [
    "9"
   ]
  ],
  "expect": "1.0",
  "hint": null,
  "explain": "Bộ lọc trung bình 3×3 có 9 phần tử bằng 1/9 nên tổng bằng 1 (giữ độ sáng).",
  "trap": null,
  "id": "L7-26"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nidentity = np.zeros((3, 3))\nidentity[1, 1] = 1\nbox = np.ones((3, 3)) / 9\nsharpen = 2 * identity - {{0}}     # làm sắc nét: gấp đôi ảnh gốc trừ ảnh mờ\nprint(round(sharpen.sum(), 3), sharpen[1, 1].round(3))",
  "answers": [
   [
    "box"
   ]
  ],
  "expect": "1.0 1.889",
  "hint": null,
  "explain": "Kernel làm sắc nét = 2·identity − box. Tổng = 2 − 1 = 1 (giữ độ sáng) và phần tử tâm = 2 − 1/9 ≈ 1.889.",
  "trap": null,
  "id": "L7-27"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nfrom scipy.ndimage import {{0}}\npatch = np.array([[1, 2, 3],\n                  [4, 5, 6],\n                  [7, 8, 9]])\nk = np.array([[1, 0, -1],\n              [2, 0, -2],\n              [1, 0, -1]])          # Sobel\n\nprint({{0}}(patch, k)[1, 1])        # mong muốn: 8 (có lật bộ lọc)",
  "answers": [
   [
    "convolve"
   ]
  ],
  "expect": "8",
  "hint": null,
  "explain": "`convolve` lật bộ lọc (cho 8), còn `correlate` không lật (cho −8).",
  "trap": null,
  "id": "L7-28"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "fs, duration, channels, bits = 48000, 2, 2, 16\nn_frames = int(duration * {{0}})        # số frame = thời lượng × tần số lấy mẫu\nprint(n_frames, n_frames * channels * bits // 8)",
  "answers": [
   [
    "fs"
   ]
  ],
  "expect": "96000 384000",
  "hint": null,
  "explain": "Số frame = thời lượng (s) × tần số lấy mẫu (frame/s) = 96000; dung lượng = 96000 × 2 kênh × 2 byte = 384000.",
  "trap": null,
  "id": "L7-29"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "fs, n_frames, channels, bits = 44100, 88200, 2, 16\nn_bytes = n_frames * channels * bits // {{0}}      # đổi bit sang byte\nprint(n_bytes)",
  "answers": [
   [
    "8"
   ]
  ],
  "expect": "352800",
  "hint": null,
  "explain": "1 byte = 8 bit; mỗi mẫu 16 bit = 2 byte.",
  "trap": null,
  "id": "L7-30"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nnoise = {{0}} * np.random.random_sample((2, 48000)) - 1    # nhiễu stereo trong khoảng [-1, 1)\nprint(bool(noise.max() > 0.5))",
  "answers": [
   [
    "2"
   ]
  ],
  "expect": "True",
  "hint": null,
  "explain": "random_sample ∈ [0, 1) → nhân 2 → [0, 2) → trừ 1 → [−1, 1). Nếu nhân 1 thì chỉ ra [−1, 0) và giá trị lớn nhất âm.",
  "trap": null,
  "id": "L7-31"
 },
 {
  "lesson": 7,
  "type": "fill",
  "q": "Điền vào chỗ trống để đoạn mã cho đúng kết quả mong muốn.",
  "code": "import numpy as np\nx = np.array([-1.5, -0.5, 0.0, 0.7, 1.3])\nprint(np.clip(x, {{0}}, {{1}}).tolist())      # cắt về khoảng cho phép của audiolab",
  "answers": [
   [
    "-1"
   ],
   [
    "1"
   ]
  ],
  "expect": "[-1.0, -0.5, 0.0, 0.7, 1.0]",
  "hint": null,
  "explain": "Âm thanh float chuẩn hóa nằm trong [−1, 1]; giá trị ngoài khoảng bị cắt (clip).",
  "trap": null,
  "id": "L7-32"
 }
];
