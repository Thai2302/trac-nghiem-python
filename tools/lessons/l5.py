from qlib import theory, output, fill

L = 5

PLT = """
        import numpy as np
        import matplotlib.pyplot as plt
"""


def build():
    # ------------------------------------------------------------ LÝ THUYẾT
    theory(L, "Trong kiến trúc 3 lớp của Matplotlib, module `pyplot` (cách dùng thường ngày) thuộc lớp nào?",
           "Scripting layer (lớp kịch bản, API kiểu MATLAB có trạng thái)",
           ["Backend layer (nơi quyết định vẽ ra màn hình hay file)", "Artist layer (Figure, Axes, Line2D…)",
            "Pylab – lớp được khuyến nghị dùng hiện nay"],
           "Scripting (pyplot) → Artist (cái gì được vẽ: Figure, Axes, Line2D, Text…) → Backend (vẽ như thế nào: Tk, Qt, PDF, SVG…). "
           "`pylab` nay đã lỗi thời.")

    theory(L, "Trong Matplotlib, đối tượng `Axes` là gì?",
           "Một biểu đồ con (subplot): vùng vẽ gồm các trục, đường, chú thích…",
           ["Một trục tọa độ đơn lẻ (trục x hoặc trục y)", "Toàn bộ cửa sổ hình chứa mọi biểu đồ",
            "Hộp chú giải (legend)"],
           "`Figure` = toàn bộ hình; `Axes` = một biểu đồ con; `Axis` = một trục (x hoặc y) của Axes.",
           trap="Axes (số nhiều, một subplot) ≠ Axis (một trục).")

    theory(L, "Bạn gọi `plt.plot(x, y, label='y1')` nhưng đồ thị không hiển thị chú giải. Nguyên nhân?",
           "Chưa gọi `plt.legend()` để tập hợp các label và vẽ hộp chú giải",
           ["Phải dùng `plt.scatter` mới có label", "Chưa gọi `plt.grid(True)`", "Label chỉ hoạt động trong chế độ interactive"],
           "`label=` chỉ gán nhãn cho từng đường; `legend()` mới tạo hộp chú giải.")

    theory(L, "Muốn tô màu từng điểm của `plt.scatter(x, y, ...)` theo giá trị của biến thứ ba `z`, dùng tham số nào?",
           "`c=z` (kèm `plt.colorbar()` để xem thang màu)",
           ["`label=z`", "`size=z`", "`cmap=z`"],
           "`c` nhận chuỗi giá trị để ánh xạ qua colormap. `cmap` chỉ CHỌN bảng màu (vd. 'jet'), không phải dữ liệu màu; kích thước điểm là `s`.",
           trap="`cmap` và `c` khác nhau: c = dữ liệu, cmap = bảng màu.")

    theory(L, "Hàm nào của pyplot tạo heat map từ một mảng 2 chiều?",
           "`plt.imshow(A)`", ["`plt.heatmap(A)`", "`plt.plot(A)`", "`plt.colorbar(A)`"],
           "`imshow` hiển thị mảng 2D thành ảnh màu. `heatmap` là hàm của seaborn (`sns.heatmap`), không có trong pyplot.")

    theory(L, "Vì sao đồ thị `y = sin(πx/2)` vẽ với `x = np.array([0, 1, 2, 3, 4, 5])` trông gấp khúc?",
           "Quá ít điểm lấy mẫu; nên dùng `np.linspace(0, 5, 100)` để có đường cong mịn",
           ["Vì `sin` không dùng được với mảng NumPy", "Vì cần gọi `plt.smooth()`", "Vì matplotlib luôn vẽ đường gấp khúc"],
           "plot nối các điểm bằng đoạn thẳng. Tăng số điểm mẫu thì đường cong sẽ mượt.")

    theory(L, "Với dữ liệu NBA, `sns.barplot(x='Age', y='Weight', data=data)` vẽ chiều cao mỗi cột bằng giá trị nào?",
           "Trung bình của Weight trong từng nhóm Age (kèm thanh sai số – khoảng tin cậy)",
           ["Tổng Weight của từng nhóm Age", "Số cầu thủ trong từng nhóm Age", "Trọng lượng lớn nhất trong từng nhóm Age"],
           "barplot ước lượng xu hướng trung tâm (mặc định là TRUNG BÌNH) và thêm thanh sai số. Muốn đếm số lượng phải dùng `countplot`.",
           trap="barplot không đếm số lượng; countplot mới đếm.")

    theory(L, "Trong boxplot, “râu” (whisker) kéo dài tới đâu và các điểm nằm ngoài là gì?",
           "Tới giá trị xa nhất còn nằm trong 1,5×IQR tính từ Q1 và Q3; các điểm ngoài là ngoại lai (outlier)",
           ["Luôn kéo tới giá trị nhỏ nhất và lớn nhất của dữ liệu", "Kéo tới trung bình ± 1 độ lệch chuẩn",
            "Kéo tới phân vị 5% và 95%"],
           "Hộp là Q1–Q3 (IQR), vạch giữa là trung vị. Râu gồm các giá trị trong khoảng [Q1 − 1,5·IQR, Q3 + 1,5·IQR]; ngoài ra là các chấm outlier.")

    theory(L, "Violin plot khác boxplot ở điểm nào?",
           "Ngoài các thống kê tóm tắt còn thể hiện HÌNH DẠNG phân phối (ước lượng mật độ KDE) theo từng nhóm",
           ["Chỉ vẽ giá trị trung bình của mỗi nhóm", "Chỉ dùng được cho một biến duy nhất", "Chỉ đếm số quan sát của mỗi nhóm"],
           "Violin = boxplot + đường mật độ (KDE) đối xứng hai bên, giúp thấy phân phối hai đỉnh hay lệch.")

    theory(L, "Với `sns.lineplot(x='Age', y='Weight', data=data)` khi mỗi giá trị Age có nhiều giá trị Weight, đồ thị hiển thị gì?",
           "Đường nối TRUNG BÌNH Weight tại mỗi Age, kèm vùng bóng mờ là khoảng tin cậy",
           ["Một đường cho từng cầu thủ", "Giá trị lớn nhất tại mỗi Age", "Báo lỗi vì x lặp lại"],
           "Mặc định lineplot gộp các y trùng x bằng cách lấy trung bình và vẽ vùng bóng mờ biểu diễn khoảng tin cậy của ước lượng đó.")

    theory(L, "Tham số `hue` trong các hàm vẽ của seaborn (vd. `scatterplot(..., hue=data['Position'])`) dùng để làm gì?",
           "Mã hóa thêm một biến phân loại bằng MÀU SẮC (mỗi giá trị một màu)",
           ["Thay đổi độ trong suốt của điểm", "Chọn kiểu đường (nét liền, nét đứt)", "Sắp xếp lại dữ liệu theo nhóm"],
           "hue chia dữ liệu thành các nhóm theo giá trị của một cột và tô mỗi nhóm một màu, kèm legend.")

    theory(L, "KDE plot (Kernel Density Estimate) dùng để làm gì?",
           "Ước lượng và vẽ hàm mật độ xác suất (làm mượt histogram) của một biến liên tục",
           ["Đếm số quan sát trong mỗi nhóm phân loại", "So sánh trung bình giữa hai nhóm", "Vẽ ma trận tương quan"],
           "KDE cho đường cong mượt thể hiện mật độ xác suất của biến liên tục; có thể vẽ nhiều mẫu cùng lúc để so sánh.")

    theory(L, "Các ví dụ seaborn trong slide dùng `sns.distplot(...)` và truyền `x`, `y` theo vị trí. Với seaborn hiện đại, điều nào đúng?",
           "`distplot` đã bị đánh dấu lỗi thời (thay bằng `histplot`/`displot`), nên truyền x, y bằng từ khóa `x=..., y=...`",
           ["Cú pháp trong slide luôn chạy đúng ở mọi phiên bản", "`distplot` là hàm mới nhất, thay thế `histplot`",
            "Seaborn không còn hỗ trợ `kdeplot`"],
           "Seaborn thay đổi API theo thời gian. Khi code từ tài liệu cũ báo lỗi hoặc cảnh báo, hãy đọc tài liệu của phiên bản bạn đang dùng.")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, """
        import numpy as np
        g, u, t = 9.81, 100, 10
        for theta in (30, 75):
            x = u * np.cos(np.radians(theta)) * t
            y = u * np.sin(np.radians(theta)) * t - 1 / 2 * g * t ** 2
            print(theta, round(x, 1), round(y, 1))
        """, ["30 500.0 9.5\n75 965.9 475.4", "30 866.0 509.5\n75 258.8 965.9", "30 866.0 -490.5\n75 258.8 -490.5"],
           "Tại t = 10 s: x = u·cosθ·t và y = u·sinθ·t − ½gt² (số hạng trọng lực = 490.5). Góc 30° còn ở độ cao 9.5 m (sắp chạm đất) còn góc 75° ở 475.4 m.",
           q="Công thức đạn đạo trong slide (u = 100 m/s). Đoạn mã in ra gì?")

    output(L, """
        import numpy as np
        theta = 30
        print(round(100 * np.cos(theta) * 10, 1))
        """, ["866.0", "500.0", "-154.3"],
           "Quên `np.radians`: `np.cos` nhận RADIAN, nên cos(30 rad) ≈ 0.154 → 154.3 chứ không phải 866.0 (cos 30°).",
           trap="Luôn đổi độ → radian bằng np.radians(theta) trước khi gọi hàm lượng giác.")

    output(L, """
        weight, height = 65.6, 174.0          # kg, cm
        print(round(weight / (height / 100) ** 2, 2), round(weight / height ** 2, 5))
        """, ["0.00217 21.67", "21.67 21.67", "216.7 0.0217"],
           "BMI = cân nặng (kg) / chiều cao (m)². Đổi 174 cm = 1.74 m → 21.67. Nếu quên đổi đơn vị sẽ ra 0.00217.")

    output(L, """
        import numpy as np
        table = np.loadtxt("body.txt", delimiter=",", ndmin=2)
        weight, height = table.T[0], table.T[1]
        bmi = weight / (height / 100) ** 2
        print(table.shape, weight[:2].tolist(), round(bmi.mean(), 1))
        """, ["(2, 507) [65.6, 71.8] 23.5", "(507, 2) [65.6, 174.0] 23.5", "(507, 2) [65.6, 71.8] 69.1"],
           "File body.txt có 507 dòng × 2 cột (cân nặng, chiều cao) → shape (507, 2). `table.T[0]` là cột cân nặng; "
           "BMI trung bình ≈ 23.5 (69.1 là cân nặng trung bình, không phải BMI).",
           cwd="Lec 5")

    output(L, """
        import numpy as np
        data = np.loadtxt("temperature.txt", delimiter=",")
        row, col = divmod(int(data.argmax()), data.shape[1])
        print(data.shape, data.max(), (row, col))
        """, ["(50, 50) 69.0 (40, 28)", "(50, 50) 13.0 (28, 40)", "(2500,) 69.0 (28, 40)"],
           "`imshow` vẽ mảng (50×50). `argmax()` trả về chỉ số trên mảng dàn phẳng; `divmod(chỉ_số, số_cột)` đổi sang (hàng, cột) = (28, 40). "
           "Hàng ↔ trục dọc (y), cột ↔ trục ngang (x).",
           trap="Trong imshow, hàng là trục tung (y), cột là trục hoành (x).", cwd="Lec 5")

    output(L, """
        import io
        import numpy as np
        one_line = "1,2,3"
        a = np.loadtxt(io.StringIO(one_line), delimiter=",")
        b = np.loadtxt(io.StringIO(one_line), delimiter=",", ndmin=2)
        print(a.shape, b.shape)
        """, ["(1, 3) (3, 1)", "(3,) (3,)", "(3, 1) (1, 3)"],
           "File chỉ có một dòng thì `loadtxt` mặc định trả về mảng 1 chiều (3,). `ndmin=2` ép về 2 chiều (1, 3) – vì vậy slide dùng `ndmin=2`.")

    output(L, """
        import numpy as np
        a = np.array([1, 2, 3, 4, 5, 6, 100])
        q1, q3 = np.percentile(a, [25, 75])
        iqr = q3 - q1
        print(q1, q3, a[a > q3 + 1.5 * iqr].tolist(), a[a < q1 - 1.5 * iqr].tolist())
        """, ["2.0 6.0 [] []", "2.5 5.5 [100] [1]", "2.5 5.5 [6, 100] []"],
           "Q1 = 2.5, Q3 = 5.5, IQR = 3 → râu trên tối đa 5.5 + 4.5 = 10, râu dưới tối thiểu 2.5 − 4.5 = −2. Chỉ 100 vượt rào → ngoại lai.")

    output(L, """
        import pandas as pd
        df = pd.read_csv("nba.csv")
        counts = df['Position'].value_counts()
        print(df['Position'].nunique(), counts.idxmax(), counts.max())
        """, ["5 C 78", "5 PG 92", "6 SG 102"],
           "`countplot(x='Position')` vẽ số cầu thủ mỗi vị trí. Có 5 vị trí; SG (hậu vệ ghi điểm) nhiều nhất với 102 người.",
           q="Cho nba.csv (Lec 5, 457 cầu thủ). Biểu đồ `sns.countplot(x='Position', data=df)` sẽ có cột cao nhất ứng với giá trị nào? "
             "Đoạn mã dưới in ra gì?", cwd="Lec 5")

    output(L, """
        import numpy as np
        x = np.array([0, 1, 2, 3, 4, 5])
        print(np.sin(np.pi * x / 2).round(2).tolist())
        """, ["[0.0, 0.84, 0.91, 0.14, -0.76, -0.96]", "[0.0, 1.0, 0.0, 1.0, 0.0, 1.0]", "[0.0, 0.5, 1.0, 0.5, 0.0, -0.5]"],
           "Chỉ lấy mẫu tại các điểm nguyên, sin(πx/2) nhận các giá trị 0, 1, 0, −1, 0, 1 (số 0 thứ hai hiện là −0.0 do sai số làm tròn) – nên đường vẽ rất gấp khúc, "
           "đó là lý do cần `linspace` với nhiều điểm hơn.")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, PLT + """
        x = np.linspace(0, 5, 100)
        y1 = np.sin(np.pi * x / 2)
        plt.plot(x, y1, {{0}}="y1")
        plt.{{1}}()
        print([t.get_text() for t in plt.gca().get_legend().get_texts()])
        """, [["label"], ["legend"]],
         "`label=` đặt tên cho đường, `plt.legend()` mới vẽ hộp chú giải (nếu thiếu, `get_legend()` trả về None).")

    fill(L, PLT + """
        weight = np.array([65.6, 71.8, 80.7])
        height = np.array([174.0, 175.3, 193.5])
        bmi = weight / (height / 100) ** 2
        sc = plt.scatter(weight, height, {{0}}=bmi)     # tô màu theo BMI
        print(sc.get_array() is not None)
        """, [["c"]], "`c=bmi` mã hóa biến thứ ba thành màu. (`color=bmi` sẽ báo lỗi vì bmi không phải màu.)")

    fill(L, PLT + """
        plt.scatter([1, 2, 3], [4, 3, 6], c=[10, 20, 30])
        cbar = plt.{{0}}()
        cbar.ax.set_title("z value")
        print(cbar.ax.get_title())
        """, [["colorbar"]], "`plt.colorbar()` thêm thanh màu và trả về đối tượng để đặt tiêu đề qua `cbar.ax.set_title`.")

    fill(L, PLT + """
        data = np.arange(12).reshape(3, 4)
        img = plt.{{0}}(data)                 # vẽ heat map từ mảng 2D
        print(type(img).__name__, img.get_array().shape)
        """, [["imshow"]], "`imshow` nhận mảng 2D và trả về đối tượng AxesImage.")

    fill(L, """
        import numpy as np
        g, u, t, theta = 9.81, 100, 10, 45
        y = u * np.sin(np.radians(theta)) * t - 1 / 2 * g * (t {{0}} 2)
        print(round(y, 1))
        """, [["**"]], "Số hạng trọng lực là ½·g·t² nên dùng `t ** 2` (không phải `t ^ 2`, `^` là XOR).")

    fill(L, """
        import numpy as np
        table = np.loadtxt("body.txt", delimiter=",", {{0}}=2)    # luôn nhận mảng 2 chiều
        print(table.shape)
        """, [["ndmin"]], "Tham số `ndmin=2` đảm bảo kết quả có ít nhất 2 chiều, kể cả khi file chỉ có một dòng.", cwd="Lec 5")

    fill(L, """
        import numpy as np
        table = np.loadtxt("body.txt", delimiter=",", ndmin=2)
        weight, height = table.{{0}}                 # tách cột cân nặng và cột chiều cao
        bmi = weight / (height / {{1}}) ** 2         # đổi cm -> m
        print(round(bmi.max(), 1))
        """, [["T"], ["100"]], "`table.T` chuyển vị để gán trực tiếp hai cột; chiều cao cm chia 100 thành mét. BMI lớn nhất khoảng 38.2.",
         cwd="Lec 5")

    fill(L, """
        import seaborn as sns
        import pandas as pd

        data = pd.read_csv("nba.csv")
        sns.{{0}}(x="Position", data=data)      # đếm số cầu thủ ở mỗi vị trí
        """, [["countplot"]], "`countplot` vẽ số quan sát của từng nhóm phân loại bằng các thanh.",
         expect="Biểu đồ 5 cột (C, PF, PG, SF, SG), mỗi cột là số cầu thủ của vị trí đó", norun=True)

    fill(L, """
        import seaborn as sns
        import pandas as pd

        data = pd.read_csv("nba.csv")
        sns.scatterplot(x="Age", y="Weight", data=data, {{0}}="Position")   # tô màu theo vị trí
        """, [["hue"]], "`hue` mã hóa biến phân loại bằng màu và tạo legend.",
         expect="Biểu đồ điểm Age–Weight, mỗi vị trí một màu kèm chú giải", norun=True)
