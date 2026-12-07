from qlib import theory, output, fill

L = 1


def build():
    # ------------------------------------------------------------ LÝ THUYẾT
    theory(L, "Python dùng cơ chế nào để xác định một khối lệnh (thân của for, if, def…)?",
           "Thụt lề (indentation) sau dấu hai chấm `:`",
           ["Cặp dấu ngoặc nhọn { }", "Cặp từ khóa begin … end", "Dấu chấm phẩy ; ở cuối mỗi dòng"],
           "Python dùng thụt lề để phân khối và dấu `:` để mở khối mới. Thụt lề sai sẽ gây lỗi (IndentationError).",
           trap="Rất dễ nhầm với C/Java (dùng { }). Dấu ; trong Python không bắt buộc.")

    theory(L, "Theo bài giảng, mục tiêu của Data Science là gì?",
           "Biến dữ liệu thành sản phẩm dữ liệu (data products) và hỗ trợ ra quyết định",
           ["Chỉ vẽ biểu đồ đẹp từ dữ liệu có sẵn", "Lưu trữ thật nhiều dữ liệu càng tốt",
            "Thay thế hoàn toàn con người trong việc ra quyết định"],
           "Data Science kết hợp khoa học máy tính, thống kê, học máy, trực quan hóa… để thu thập, làm sạch, "
           "phân tích dữ liệu và tạo ra sản phẩm dữ liệu: “Turn data into data products”.")

    theory(L, "Trong Python 3, hàm `reduce` nằm ở đâu?",
           "Trong module `functools` (`from functools import reduce`)",
           ["Là hàm dựng sẵn, gọi trực tiếp như `map` và `filter`", "Trong module `math`",
            "Trong module `itertools` với tên `accumulate`"],
           "`map`, `filter`, `zip` là hàm dựng sẵn, còn `reduce` phải import từ `functools` (từ Python 3).",
           trap="Nhiều người nghĩ reduce, map, filter đều là built-in như Python 2.")

    theory(L, "Trong Python 3, với `grades = {'Joel': 80, 'Tim': 95}`, câu lệnh `grades.keys()[0]` cho kết quả?",
           "Báo lỗi TypeError vì `keys()` trả về view, không truy cập bằng chỉ số",
           ["Trả về 'Joel'", "Trả về None", "Trả về danh sách rỗng []"],
           "Trong Python 3, `keys()`, `values()`, `items()` (cũng như `range`, `map`, `filter`, `zip`) trả về đối tượng "
           "lặp được/view chứ không phải list. Muốn lấy theo chỉ số phải ép kiểu: `list(grades.keys())[0]`.",
           trap="Ở Python 2, `keys()` trả về list nên viết `keys()[0]` vẫn chạy được.")

    theory(L, "Nhóm kiểu dữ liệu nào dưới đây gồm TOÀN kiểu bất biến (immutable)?",
           "str, tuple, int",
           ["str, list, int", "tuple, dict, str", "int, list, dict"],
           "Bất biến: int, float, str, tuple. Khả biến: list, dict, set.",
           trap="Tuple chứa list (vd. ('john', 1.1, [1, 2])) vẫn bất biến ở mức tuple, nhưng list bên trong thì sửa được.")

    theory(L, "Toán tử `is` trong Python kiểm tra điều gì?",
           "Hai biến có trỏ tới CÙNG MỘT đối tượng trong bộ nhớ hay không (identity)",
           ["Hai giá trị có bằng nhau hay không", "Hai biến có cùng kiểu dữ liệu hay không",
            "Hai chuỗi/list có cùng độ dài hay không"],
           "`==` so sánh giá trị, `is` so sánh danh tính đối tượng. Sao chép bằng `a[:]` cho `==` đúng nhưng `is` sai.")

    theory(L, "Biểu thức nào sau đây được coi là True khi đặt trong điều kiện `if`?",
           "`'False'` (chuỗi không rỗng)",
           ["`0.0`", "`[]`", "`None`"],
           "Giá trị bị coi là False: 0, 0.0, [], (), '', {}, None, False. Chuỗi `'False'` không rỗng nên là True.",
           trap="Đừng để nội dung chuỗi đánh lừa: chỉ chuỗi RỖNG mới là False.")

    theory(L, "Vì sao viết `from math import *` bị coi là phong cách xấu?",
           "Nạp quá nhiều tên vào không gian tên, dễ ghi đè các tên có sẵn (vd. abs, max…)",
           ["Chạy chậm hơn rõ rệt so với `import math`", "Không được phép dùng trong Python 3",
            "Gây lỗi cú pháp khi file có hơn 100 dòng"],
           "Nên dùng `import math` hoặc `from math import sqrt` để rõ nguồn gốc của từng tên.")

    theory(L, "Trong Python 3, `7 / 2` và `7 // 2` lần lượt cho kết quả nào?",
           "3.5 và 3", ["3 và 3", "3.5 và 3.5", "3 và 4"],
           "`/` luôn là chia thực (float) trong Python 3; `//` là chia lấy phần nguyên (làm tròn xuống).",
           trap="Trong Python 2, `7 / 2` = 3 (trừ khi `from __future__ import division`).")

    theory(L, "Trong định nghĩa `def magic(*args, **kwargs):`, bên trong hàm `args` và `kwargs` có kiểu gì?",
           "`args` là tuple, `kwargs` là dict",
           ["`args` là list, `kwargs` là tuple", "`args` là dict, `kwargs` là list", "Cả hai đều là list"],
           "`*args` gom các đối số vị trí thành một tuple; `**kwargs` gom các đối số đặt tên thành một dict.")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, """
        a = [1, 2, 3]
        b = a
        b.append(4)
        print(a)
        """, ["[1, 2, 3]", "[4]", "[1, 2, 3, [4]]"],
           "Phép gán `b = a` KHÔNG sao chép mà tạo thêm một tên trỏ cùng một list, nên sửa b cũng làm a thay đổi.",
           trap="Muốn bản sao độc lập phải dùng `a[:]` hoặc `a.copy()`.")

    output(L, """
        x = [0, 1, 2, 3, 4, 5, 6, 7, 8]
        x[3:5] = x[3:5] * 3
        print(x)
        """, ["[0, 1, 2, 9, 12, 5, 6, 7, 8]", "[0, 1, 2, 3, 4, 5, 6, 7, 8, 3, 4, 3, 4]",
              "[0, 1, 2, [3, 4, 3, 4, 3, 4], 5, 6, 7, 8]"],
           "`x[3:5]` là list [3, 4]; nhân 3 lần thành [3, 4, 3, 4, 3, 4] (lặp list, không nhân từng phần tử), "
           "rồi gán thay thế đoạn cắt đó.",
           trap="`list * 3` là lặp list, không phải nhân số học từng phần tử.")

    output(L, """
        t = (1)
        u = (1,)
        print(type(t).__name__, type(u).__name__)
        """, ["tuple tuple", "int int", "tuple int"],
           "Tuple được tạo bởi DẤU PHẨY chứ không phải dấu ngoặc. `(1)` chỉ là số 1 trong ngoặc, `(1,)` mới là tuple.")

    output(L, "print(7 // 2, -7 // 2, 7 % -3, 2 ** 3 ** 2)",
           ["3 -3 -1 64", "3 -4 1 512", "3 -3 -2 64"],
           "`//` làm tròn XUỐNG nên -7//2 = -4. `%` mang dấu của số chia nên 7 % -3 = -2. "
           "`**` kết hợp từ phải sang trái: 2 ** (3 ** 2) = 2 ** 9 = 512.",
           trap="Chia nguyên với số âm làm tròn xuống (về -∞), không phải về 0.")

    output(L, r"""
        s = 3 * 'un' + 'ium'
        print(s, len(r"\t"), len("\t"))
        """, ["unununium 1 2", "un3ium 2 1", "unununium 2 2"],
           "`3 * 'un'` lặp chuỗi. Chuỗi thô r\"\\t\" gồm 2 ký tự '\\' và 't' (độ dài 2) còn \"\\t\" là 1 ký tự tab (độ dài 1).")

    output(L, """
        x = [4, 1, 2, 3]
        y = x.sort()
        print(y, x)
        """, ["[1, 2, 3, 4] [4, 1, 2, 3]", "[1, 2, 3, 4] [1, 2, 3, 4]", "None [4, 1, 2, 3]"],
           "`list.sort()` sắp xếp TẠI CHỖ và trả về None. Muốn có list mới đã sắp xếp mà giữ nguyên bản gốc phải dùng `sorted(x)`.",
           trap="Viết `y = x.sort()` là lỗi kinh điển: y sẽ là None.")

    output(L, """
        li = [1, 2]
        li.append([3, 4])
        li.extend([5, 6])
        print(li, len(li))
        """, ["[1, 2, 3, 4, 5, 6] 6", "[1, 2, [3, 4], [5, 6]] 4", "[1, 2, 3, 4, [5, 6]] 5"],
           "`append` thêm NGUYÊN đối số như một phần tử (ở đây là cả list [3, 4]); `extend` thêm TỪNG phần tử của list.")

    output(L, """
        grades = {"Joel": 80, "Tim": 95}
        print(80 in grades, "Joel" in grades.values(), 80 in grades.values())
        """, ["True False True", "False True True", "True True True"],
           "Toán tử `in` trên dict kiểm tra KHÓA. Muốn kiểm tra giá trị phải dùng `.values()`: "
           "80 không phải khóa, 'Joel' không phải giá trị, còn 80 là một giá trị.",
           trap="Kiểm tra khóa bằng `in dict` nhanh (bảng băm) hơn tìm trong list các khóa.")

    output(L, "print(any([0, 0, 0, 1]), all([0, 0, 0, 1]), any([]), all([]))",
           ["True False True True", "True True False False", "False False False True"],
           "`any` là True nếu có ít nhất một phần tử đúng; `all` là True nếu mọi phần tử đúng. "
           "Với list rỗng: any([]) = False, nhưng all([]) = True (không có phần tử nào vi phạm).",
           trap="all([]) là True – “đúng một cách hiển nhiên”.")

    output(L, "print(repr(0 or 'a'), repr('' and 'b'), repr(None or 0))",
           ["'a' 'b' 0", "0 '' None", "'a' '' None"],
           "`or` trả về toán hạng đầu nếu nó truthy, ngược lại trả về toán hạng sau. "
           "`and` trả về toán hạng đầu nếu nó falsy, ngược lại trả về toán hạng sau. Kết quả không nhất thiết là bool.")

    output(L, """
        def add(x, lst=[]):
            lst.append(x)
            return lst

        print(add(1), add(2))
        """, ["[1] [2]", "[1, 2] [2]", "[1] [1, 2]"],
           "Giá trị mặc định `lst=[]` chỉ được tạo MỘT lần lúc định nghĩa hàm và dùng chung cho mọi lần gọi. "
           "Cả hai lời gọi trả về cùng một list nên in ra [1, 2] [1, 2].",
           trap="Không bao giờ dùng list/dict rỗng làm giá trị mặc định; dùng `None` rồi tạo mới trong hàm.")

    output(L, """
        pairs = [(2, 'two'), (3, 'three'), (1, 'one'), (4, 'four')]
        pairs.sort(key=lambda p: p[1])
        print(pairs[0])
        """, ["(1, 'one')", "(2, 'two')", "(3, 'three')"],
           "Khóa sắp xếp là `p[1]` – tên bằng chữ – nên sắp theo thứ tự bảng chữ cái: four < one < three < two.",
           trap="Slide dùng `p[0]` (sắp theo số). Đọc kỹ chỉ số trong lambda!")

    output(L, """
        m = map(lambda x: x * 2, [1, 2, 3])
        print(list(m), list(m))
        """, ["[2, 4, 6] [2, 4, 6]", "[] [2, 4, 6]", "Báo lỗi TypeError"],
           "`map` trả về iterator dùng một lần. Lần `list(m)` đầu tiên tiêu thụ hết, lần thứ hai chỉ còn list rỗng.",
           trap="Iterator (map, filter, zip, range…) khác list: duyệt xong là cạn (range là ngoại lệ, duyệt lại được).")

    output(L, """
        gradeBook = [['James', 100], ['Tom', 90], ['Mary', 95]]
        names, grades = zip(*gradeBook)
        print(names, grades)
        """, ["['James', 'Tom', 'Mary'] [100, 90, 95]", "Báo lỗi ValueError", "(100, 90, 95) ('James', 'Tom', 'Mary')"],
           "`zip(*gradeBook)` “chuyển vị” bảng: gom phần tử cùng vị trí của từng hàng, kết quả là các TUPLE (không phải list).",
           trap="`*` trước đối số là giải nén danh sách thành các đối số riêng biệt.")

    output(L, "print(3.5, 7 // 2, int(7 / 2), 7 / 2.0, round(2.5), round(3.5))",
           ["3.5 3 3 3.5 3 4", "3.5 4 3 3.5 2 4", "3.5 3 4 3.5 3 4"],
           "Hàm `round` của Python 3 làm tròn về số CHẴN gần nhất khi đúng .5 (banker's rounding): round(2.5) = 2, round(3.5) = 4.",
           trap="round(2.5) không phải 3!")

    output(L, """
        s = 'abcdefg'
        s[:2] = 'AB'
        print(s)
        """, ["ABcdefg", "abcdefg", "AB"], "Chuỗi là bất biến, không thể gán vào một lát cắt. Phải tạo chuỗi mới: `s = 'AB' + s[2:]`.",
           error="TypeError")

    output(L, """
        out = []
        for x in range(10):
            if x == 3:
                continue
            if x == 5:
                break
            out.append(x)
        print(out)
        """, ["[0, 1, 2, 4, 5]", "[0, 1, 2]", "[0, 1, 2, 3, 4]"],
           "`continue` bỏ qua phần còn lại của lần lặp hiện tại (bỏ 3); `break` thoát hẳn vòng lặp khi x = 5 (5 chưa được thêm).")

    output(L, """
        a = [0, 1, 2, 3, 4]
        b = a
        c = a[:]
        print(a == b, a is b, a == c, a is c)
        """, ["True True True True", "True False True False", "True True False False"],
           "b là CÙNG đối tượng với a (== và is đều True). c là bản sao: bằng giá trị (==) nhưng khác đối tượng (is False).")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, """
        squares = [x {{0}} 2 for x in range({{1}})]
        print(squares)
        """, [["**"], ["5"]],
         "Lũy thừa dùng `**` (dấu `^` là XOR). `range(5)` sinh 0..4 nên kết quả là [0, 1, 4, 9, 16].",
         trap="`x ^ 2` là phép XOR bit, không phải bình phương.")

    fill(L, """
        x, y = 2, 3
        {{0}} = {{1}}   # hoán đổi giá trị
        print(x, y)
        """, [["x, y", "x,y"], ["y, x", "y,x"]],
         "Gán bộ (tuple unpacking): `x, y = y, x` hoán đổi mà không cần biến tạm.")

    fill(L, """
        grades = {"Joel": 80, "Tim": 95}
        kates_grade = grades.{{0}}("Kate", {{1}})   # không có khóa -> trả về 0, không báo lỗi
        print(kates_grade)
        """, [["get"], ["0"]],
         "`dict.get(khóa, mặc_định)` trả về giá trị mặc định nếu khóa không tồn tại thay vì ném KeyError.")

    fill(L, """
        def subtract(a=0, b=0):
            return a - b

        print(subtract({{0}} = 5))   # chỉ truyền b, kết quả là -5
        """, [["b"]],
         "Gọi hàm bằng đối số đặt tên `b=5`; `a` giữ giá trị mặc định 0 nên 0 - 5 = -5.")

    fill(L, """
        single = (1{{0}})          # tạo tuple có đúng một phần tử
        print(type(single).__name__)
        """, [[","]], "Tuple 1 phần tử bắt buộc có dấu phẩy: `(1,)`. Không có dấu phẩy thì chỉ là số 1.")

    fill(L, """
        gradeBook = [['James', 100], ['Tom', 90], ['Mary', 95]]
        names, grades = {{0}}(*gradeBook)
        print(grades)
        """, [["zip"]], "`zip(*bảng)` tách các cột của bảng thành các tuple riêng.")

    fill(L, """
        from {{0}} import reduce
        print(reduce(lambda x, y: x {{1}} y, range(1, 5)))   # 1*2*3*4
        """, [["functools"], ["*"]],
         "`reduce` nằm trong `functools`. Hàm lambda nhân dồn hai phần tử một: 1*2*3*4 = 24.")

    fill(L, """
        grades = {"Joel": 80, "Tim": 95}
        try:
            kates_grade = grades["Kate"]
        except {{0}}:
            print("no grade for Kate!")
        """, [["KeyError"]],
         "Truy cập khóa không tồn tại trong dict ném `KeyError`.")

    fill(L, """
        a = [1, 2, 3]
        b = a{{0}}          # bản sao độc lập của a
        b[0] = 100
        print(a)
        """, [["[:]", ".copy()"]],
         "Cắt toàn bộ `a[:]` (hoặc `a.copy()`) tạo bản sao nông. Không có nó thì b và a là một.", )

    fill(L, """
        grades = {"Joel": 80, "Tim": 95, "Kate": 100}
        ranked = sorted(grades.items(), key={{0}} pair: pair[1], reverse=True)
        print(ranked[0])
        """, [["lambda"]],
         "Hàm vô danh khai báo bằng từ khóa `lambda`. Sắp theo điểm (phần tử thứ 2) giảm dần nên người đầu là Kate.")
