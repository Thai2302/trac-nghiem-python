from qlib import theory, output, fill

L = 6

FRIENDS = """
        import numpy as np
        friends = np.array([70, 65, 72, 63, 71, 64, 60, 64, 67])
        minutes = np.array([175, 170, 205, 120, 220, 130, 105, 145, 190])
"""

BINOM = """
        from math import comb
        pmf = lambda k, n, p: comb(n, k) * p ** k * (1 - p) ** (n - k)
"""

GRADES = """
        import numpy as np
        import scipy.stats as stat
        grades = np.array([[104, 107], [81, 82], [46, 48], [81, 84], [80, 80],
                           [91, 91], [57, 59], [72, 74], [78, 77], [90, 90]])
"""


def build():
    # ------------------------------------------------------------ LÝ THUYẾT
    theory(L, "Định lý giới hạn trung tâm (CLT) phát biểu điều gì?",
           "Trung bình của n biến độc lập cùng phân phối (kỳ vọng μ, độ lệch chuẩn σ) xấp xỉ phân phối chuẩn với kỳ vọng μ và độ lệch chuẩn σ/√n",
           ["Bản thân dữ liệu gốc sẽ dần có phân phối chuẩn khi n lớn", "Trung bình mẫu luôn bằng đúng trung bình tổng thể",
            "Độ lệch chuẩn của trung bình mẫu bằng σ (không đổi theo n)"],
           "CLT nói về phân phối của TRUNG BÌNH MẪU, không phải của dữ liệu gốc. n càng lớn thì trung bình mẫu càng tập trung quanh μ (σ/√n).",
           trap="Dữ liệu gốc có thể lệch hoặc đều; chỉ phân phối của trung bình mẫu mới tiến về chuẩn.")

    theory(L, "Sai số chuẩn của trung bình (SEM) và khoảng tin cậy 95% được tính thế nào?",
           "SEM = SD/√n; khoảng tin cậy 95% xấp xỉ trung bình ± 1,96·SEM",
           ["SEM = SD·√n; khoảng tin cậy 95% là trung bình ± SEM", "SEM = SD/n; khoảng tin cậy 95% là trung bình ± 2·SD",
            "SEM luôn lớn hơn SD"],
           "SEM luôn NHỎ hơn SD (khi n > 1) và giảm khi n tăng. SD mô tả độ phân tán của dữ liệu, SEM mô tả độ chính xác của trung bình mẫu.",
           trap="Thanh sai số (error bar) cần ghi rõ là SD, SEM hay CI 95% – chúng khác nhau rất nhiều.")

    theory(L, "Z-score z = (x − μ)/σ có tính chất nào sau đây?",
           "Không có đơn vị, có thể âm hoặc dương; nếu phân phối xấp xỉ chuẩn thì ánh xạ được sang xác suất",
           ["Luôn nằm trong khoảng [0, 1]", "Luôn dương", "Có cùng đơn vị với dữ liệu gốc"],
           "Z-score cho biết x cách trung bình bao nhiêu độ lệch chuẩn. Sau chuẩn hóa dữ liệu có trung bình 0 và độ lệch chuẩn 1.")

    theory(L, "Phát biểu nào về hệ số tương quan Pearson r là ĐÚNG?",
           "Chỉ đo quan hệ TUYẾN TÍNH và nhạy cảm với ngoại lai; r = 0 không có nghĩa hai biến độc lập",
           ["r = 0 nghĩa là hai biến độc lập", "r cao chứng tỏ biến này gây ra biến kia", "Không bị ảnh hưởng bởi ngoại lai"],
           "Ví dụ y = x² với x đối xứng quanh 0 có r ≈ 0 dù y phụ thuộc hoàn toàn vào x. Tương quan KHÔNG hàm ý nhân quả.",
           trap="Spearman (dựa trên thứ hạng) bền với ngoại lai hơn Pearson, nhưng cũng chỉ đo quan hệ đơn điệu.")

    theory(L, "`norm.pdf(0, 0, 1)` ≈ 0,3989. Con số đó có ý nghĩa gì?",
           "Là mật độ xác suất tại 0, KHÔNG phải xác suất; xác suất của một khoảng là DIỆN TÍCH dưới đường PDF",
           ["Xác suất để X đúng bằng 0 là 39,89%", "Xác suất để X < 0 là 39,89%", "Độ lệch chuẩn của phân phối"],
           "Với biến liên tục, P(X = x) = 0. PDF có thể thậm chí lớn hơn 1. Tích phân của PDF trên toàn trục bằng 1.")

    theory(L, "Cho CDF là F. Xác suất P(a < X ≤ b) của một biến ngẫu nhiên liên tục bằng?",
           "F(b) − F(a)", ["F(b) + F(a)", "F(b) / F(a)", "PDF tại b trừ PDF tại a"],
           "CDF là xác suất tích lũy P(X ≤ x); PDF là đạo hàm của CDF. Ví dụ norm.cdf(0.5) − norm.cdf(−0.5) = 0.3829.")

    theory(L, "Ví dụ nào thường được mô hình hóa bằng phân phối MŨ (exponential)?",
           "Khoảng thời gian giữa hai sự kiện liên tiếp (interarrival time) trong quá trình Poisson",
           ["Chiều cao của người trưởng thành", "Dân số các thành phố (có đuôi rất dài)", "Biến mà logarit của nó có phân phối chuẩn"],
           "Chiều cao ≈ chuẩn; dân số/độ giàu ≈ Pareto hoặc lognormal; lognormal nghĩa là log(X) ~ chuẩn.")

    theory(L, "Ngụy biện của công tố viên (prosecutor's fallacy) là gì?",
           "Nhầm P(khớp ADN | vô tội) nhỏ với P(vô tội | khớp ADN) nhỏ, bỏ qua xác suất tiên nghiệm",
           ["Cho rằng ADN trùng khớp luôn là bằng chứng tuyệt đối", "Nhầm giữa dương tính thật và âm tính giả",
            "Dùng sai phân phối chuẩn thay cho nhị thức"],
           "Theo Bayes, P(g|m) phụ thuộc cả vào tiên nghiệm P(g). Với tỷ lệ phạm tội 10⁻⁷ và tỷ lệ dương tính giả 10⁻⁶, nghi phạm vô tội nhiều khả năng hơn (≈ 91%).")

    theory(L, "p-value là gì?",
           "Xác suất quan sát được kết quả cực đoan ít nhất như đã thấy, GIẢ SỬ giả thuyết H0 đúng",
           ["Xác suất H0 đúng khi đã thấy dữ liệu", "Xác suất H1 đúng", "Xác suất mô hình dự đoán chính xác"],
           "p-value = P(dữ liệu cực đoan như thế | H0), không phải P(H0 | dữ liệu). Mức chấp nhận thường 0.05 hoặc 0.01 chính là tỷ lệ sai lầm loại I.",
           trap="p = 0.01 không có nghĩa là “H0 chỉ đúng 1%”.")

    theory(L, "Sai lầm loại I và sai lầm loại II khác nhau thế nào?",
           "Loại I: bác bỏ H0 trong khi H0 đúng (dương tính giả); loại II: không bác bỏ H0 trong khi H0 sai (âm tính giả); power = 1 − P(loại II)",
           ["Loại I là âm tính giả, loại II là dương tính giả", "Hai loại sai lầm là một và không thể giảm cả hai",
            "Power là xác suất mắc sai lầm loại I"],
           "Mức ý nghĩa α kiểm soát sai lầm loại I. Power (độ nhạy thống kê) cao hơn khi hiệu ứng lớn hoặc cỡ mẫu lớn.")

    theory(L, "Có 10⁴ đồng xu ĐỀU CÔNG BẰNG, tung mỗi đồng 10 lần. Trung bình có bao nhiêu đồng ra 10 mặt ngửa liên tiếp?",
           "Khoảng 10 đồng (≈ 10⁴ × 0,5¹⁰ ≈ 9,8), dù tất cả đều công bằng",
           ["Không đồng nào vì xu công bằng", "Chính xác 1 đồng", "Khoảng 1000 đồng"],
           "Đây là vấn đề kiểm định nhiều lần: làm nhiều phép thử thì kết quả “hiếm” vẫn xuất hiện do may rủi. Cần hiệu chỉnh p-value hoặc thêm thí nghiệm.",
           trap="Cẩn thận p-hacking: thử nhiều khoảng dữ liệu cho tới khi p-value nhỏ.")

    theory(L, "Điểm của cùng một nhóm 10 sinh viên được đo TRƯỚC và SAU can thiệp. Nên dùng kiểm định nào?",
           "t-test ghép cặp (paired): kiểm tra trung bình của HIỆU từng cặp có khác 0 hay không",
           ["t-test hai mẫu độc lập (ttest_ind) trên hai cột điểm", "Kiểm định nhị thức", "Hệ số tương quan Pearson"],
           "Hai mẫu không độc lập (cùng một người). Trong slide: ttest_ind cho p ≈ 0.87 (không ý nghĩa) còn kiểm tra hiệu số cho p ≈ 0.024 (có cải thiện).",
           trap="Chọn sai loại t-test có thể đảo ngược kết luận.")

    theory(L, "Hai sự kiện A và B ĐỘC LẬP khi nào?",
           "Khi P(A ∩ B) = P(A)·P(B), tức P(A | B) = P(A)",
           ["Khi A và B xung khắc: P(A ∩ B) = 0", "Khi P(A) + P(B) = 1", "Khi P(A | B) = P(B | A)"],
           "Độc lập khác xung khắc: hai biến cố xung khắc (có xác suất dương) thì phụ thuộc, vì biết B xảy ra là biết A không xảy ra.")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, FRIENDS + """
        friends2 = np.append(friends, 1)
        minutes2 = np.append(minutes, 1000)
        print(round(np.corrcoef(friends, minutes)[0, 1], 4),
              round(np.corrcoef(friends2, minutes2)[0, 1], 4))
        """, ["0.9225 0.9501", "0.9225 0.9225", "0.9501 -0.9225"],
           "Ban đầu r ≈ 0.9225 (quan hệ thuận mạnh). Thêm MỘT điểm ngoại lai (1 bạn, 1000 phút) làm r đảo dấu thành −0.9501. "
           "Pearson rất nhạy cảm với ngoại lai.")

    output(L, FRIENDS + """
        def spearman(a, b):
            ra, rb = np.argsort(np.argsort(a)), np.argsort(np.argsort(b))
            return np.corrcoef(ra, rb)[0, 1]

        print(round(spearman(friends, minutes), 4),
              round(spearman(np.append(friends, 1), np.append(minutes, 1000)), 4))
        """, ["0.9667 -0.9501", "0.9225 0.4303", "0.9667 0.9667"],
           "Spearman = Pearson của các THỨ HẠNG (argsort hai lần cho hạng). Ngoại lai chỉ chiếm một thứ hạng nên r giảm còn ≈ 0.43 nhưng không đảo dấu như Pearson.")

    output(L, """
        import numpy as np
        x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
        sem = np.std(x) / np.sqrt(len(x))
        print(round(sem, 3), round(1.96 * sem, 3))
        """, ["0.756 1.482", "2.0 3.92", "0.25 0.49"],
           "np.std (ddof=0) = 2.0 và √8 ≈ 2.828 → SEM ≈ 0.707; nửa độ rộng khoảng tin cậy 95% = 1.96 × 0.707 ≈ 1.386.")

    output(L, """
        print(round((1 / 12) ** 0.5 / 100 ** 0.5, 4))
        """, ["0.2887", "0.0029", "0.0833"],
           "Phân phối đều trên [0, 1] có σ = √(1/12) ≈ 0.2887. Trung bình của n = 100 mẫu có độ lệch chuẩn σ/√n ≈ 0.0289 (slide mô phỏng ra 0.0287).",
           q="Phân phối đều trên [0, 1] có σ = √(1/12). Theo CLT, độ lệch chuẩn của trung bình 100 mẫu là bao nhiêu? (Đoạn mã in ra gì?)")

    output(L, """
        from scipy.stats import norm
        print(round(norm.cdf(1.96) - norm.cdf(-1.96), 4),
              round(norm.cdf(0.5) - norm.cdf(-0.5), 4),
              round(norm.pdf(0), 4))
        """, ["0.975 0.1915 0.5", "0.95 0.6915 0.3989", "0.95 0.3829 0.5"],
           "Khoảng ±1.96σ chứa 95% xác suất; khoảng ±0.5σ chứa 38.29%; PDF chuẩn tại 0 là 1/√(2π) ≈ 0.3989.")

    output(L, """
        from scipy.stats import norm
        mu, sigma = 178, 59.4 ** 0.5       # chiều cao nam giới Mỹ: N(178, 59.4)
        print(round(norm.cdf(185.4, mu, sigma) - norm.cdf(177.8, mu, sigma), 4))
        """, ["0.3434", "0.0497", "0.5"],
           "σ = √59.4 ≈ 7.707 (59.4 là PHƯƠNG SAI). Dùng CDF chính xác cho 0.3419; slide làm tròn z (0.96 và −0.03) rồi tra bảng nên ra 0.3434.",
           trap="Tham số thứ hai của N(μ, σ²) ở slide là phương sai, còn scipy cần độ lệch chuẩn.")

    output(L, """
        pe, p4, pboth = 3 / 6, 3 / 6, 1 / 6    # P(chẵn), P(<4), P(chẵn và <4)
        print(round(pboth / p4, 3), pe, pboth == pe * p4)
        """, ["0.5 0.5 True", "0.333 0.5 True", "0.167 0.5 False"],
           "P(chẵn | <4) = (1/6)/(3/6) = 1/3 ≈ 0.333, khác P(chẵn) = 0.5 nên hai biến cố KHÔNG độc lập "
           "(P(chẵn ∩ <4) = 1/6 ≠ 1/4 = P(chẵn)·P(<4)).")

    output(L, """
        p_even = 2 / 5 * 0.5 + 1 * 0.5      # xúc xắc gian lận: P(6) = 0.5, P(1..5) = 0.1
        p_six = 1 / 6 * 0.99 + 0.5 * 0.01   # hộp xúc xắc: 99% đều, 1% gian lận
        print(round(p_even, 2), round(p_six, 2))
        """, ["0.5 0.5", "0.7 0.5", "0.4 0.17"],
           "Công thức xác suất toàn phần: P(chẵn) = P(chẵn | <6)·P(<6) + P(chẵn | 6)·P(6) = 0.4×0.5 + 1×0.5 = 0.7; "
           "P(6) = (1/6)(0.99) + 0.5(0.01) ≈ 0.17.")

    output(L, """
        prior = 0.01
        posts = []
        for k in (3, 5):                         # k lần liên tiếp ra mặt 6
            num = 0.5 ** k * prior
            den = num + (1 / 6) ** k * (1 - prior)
            posts.append(round(num / den, 2))
        print(*posts)
        """, ["0.01 0.01", "0.71 0.21", "0.5 0.5"],
           "Định lý Bayes: sau 3 lần ra 6 xác suất xúc xắc gian lận chỉ ≈ 0.21; sau 5 lần tăng lên ≈ 0.71. Càng nhiều bằng chứng, niềm tin càng thay đổi.")

    output(L, """
        p_m_given_g = 1 - 1e-6        # xác suất khớp nếu có tội
        p_m_given_i = 1e-6            # xác suất khớp nếu vô tội (dương tính giả)
        prior_g = 1e-7                # tiên nghiệm có tội
        post_g = p_m_given_g * prior_g / (p_m_given_g * prior_g + p_m_given_i * (1 - prior_g))
        print(round(post_g, 3), round(1 - post_g, 3))
        """, ["0.999 0.001", "0.5 0.5", "0.909 0.091"],
           "Dù khớp ADN có tỷ lệ sai chỉ 10⁻⁶, tiên nghiệm nghi phạm có tội rất nhỏ (10⁻⁷) nên P(có tội | khớp) ≈ 0.091, "
           "tức vô tội có xác suất ≈ 0.909.",
           trap="Đây chính là ngụy biện của công tố viên: xác suất bằng chứng ≠ xác suất tội lỗi.")

    output(L, BINOM + """
        print(round(pmf(5, 10, 0.5), 4), round(sum(pmf(k, 10, 0.5) for k in range(5, 11)), 4))
        """, ["0.623 0.2461", "0.5 0.5", "0.2461 0.2461"],
           "Đúng 5 mặt ngửa: C(10,5)/2¹⁰ = 0.2461. Ít nhất 5 mặt ngửa: cộng các k = 5..10 = 0.623.",
           trap="“Đúng k” khác “ít nhất k”.")

    output(L, BINOM + """
        two_sided = 2 * sum(pmf(k, 10, 0.5) for k in (9, 10))
        one_sided = sum(pmf(k, 10, 0.5) for k in (9, 10))
        print(round(two_sided, 4), round(one_sided, 4))
        """, ["0.0107 0.0215", "0.0215 0.0215", "0.9785 0.9893"],
           "Quan sát 9 mặt ngửa trong 10 lần: P(≥ 9 ngửa) = 11/1024 ≈ 0.0107 (một phía). Kiểm định hai phía tính cả 9 mặt sấp nên nhân đôi: 0.0215.",
           trap="Phải quyết định một phía hay hai phía TRƯỚC khi làm thí nghiệm.")

    output(L, """
        n, p = 10 ** 4, 0.5 ** 10
        print(round(n * p, 2), round(p, 5))
        """, ["10.0 0.001", "1.0 0.0001", "0.98 0.098"],
           "p = 0.5¹⁰ = 1/1024 ≈ 0.00098 và số đồng kỳ vọng là n·p ≈ 9.77 (slide làm tròn p = 0.001 nên ra 10).")

    output(L, """
        from scipy.stats import binom
        # cần >= 8 mặt ngửa trong 10 lần để bác bỏ H0 (p = 0.05)
        print(round(binom.sf(7, 10, 0.9), 2), round(binom.sf(7, 10, 0.7), 2))
        """, ["0.05 0.05", "0.07 0.62", "0.38 0.93"],
           "Power = P(X ≥ 8 | p thật). Với đồng xu thiên lệch mạnh p = 0.9 power ≈ 0.93; với thiên lệch nhẹ p = 0.7 power chỉ ≈ 0.38. "
           "Hiệu ứng càng nhỏ càng khó phát hiện.")

    output(L, GRADES + """
        p_ind = stat.ttest_ind(grades[:, 1], grades[:, 0]).pvalue
        p_paired = stat.ttest_1samp(grades[:, 1] - grades[:, 0], 0).pvalue
        print(round(p_ind, 3), round(p_paired, 4))
        """, ["0.0239 0.874", "0.874 0.874", "0.0239 0.0239"],
           "Hai mẫu độc lập (bỏ qua việc ghép cặp) cho p ≈ 0.874 – không có ý nghĩa. Xét hiệu số từng người cho p ≈ 0.0239 – có cải thiện đáng kể (slide làm tròn thành 0.873 và 0.0238). "
           "Ghép cặp loại bỏ sự khác biệt giữa các sinh viên, tăng power.")

    output(L, """
        import numpy as np
        x = np.array([170, 180, 190])
        z = (x - x.mean()) / x.std()
        print(z.round(3))
        """, ["[-1.  0.  1.]", "[-10.   0.  10.]", "[0.  0.5 1. ]"],
           "np.std (ddof=0) = 8.165, nên z = (−1.225, 0, 1.225). Nếu dùng độ lệch chuẩn mẫu (ddof=1, như pandas) mới được (−1, 0, 1).")

    output(L, """
        import numpy as np
        counts, edges = np.histogram([1, 2, 2, 3, 3, 3], bins=[1, 2, 3, 4])
        print(counts.tolist(), (counts / counts.sum()).round(3).tolist())
        """, ["[2, 3, 0] [0.333, 0.5, 0.0]", "[1, 2, 3] [1, 2, 3]", "[3, 2, 1] [0.5, 0.333, 0.167]"],
           "np.histogram dùng ô nửa mở [1,2), [2,3) và ô CUỐI đóng [3,4]: đếm được 1, 2, 3 phần tử. Chia cho tổng được PMF (0.167, 0.333, 0.5), tổng = 1.",
           trap="Chia số đếm cho tổng để có xác suất (PMF), nếu không chỉ là tần số.")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, """
        import numpy as np
        x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
        sem = np.std(x) / np.{{0}}(len(x))
        print(round(sem, 3))
        """, [["sqrt"]], "SEM = SD / √n.")

    fill(L, """
        import numpy as np
        x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
        sem = np.std(x) / np.sqrt(len(x))
        ci = {{0}} * sem          # nửa độ rộng khoảng tin cậy 95%
        print(round(ci, 3))
        """, [["1.96"]], "Khoảng tin cậy 95% ≈ trung bình ± 1.96·SEM.")

    fill(L, """
        import numpy as np
        x = np.array([170, 180, 190])
        z = (x - x.{{0}}()) / x.{{1}}()
        print(z.round(3))
        """, [["mean"], ["std"]], "Z-score = (x − trung bình)/độ lệch chuẩn. Ở đây np.std dùng ddof=0 nên ra ±1.225.")

    fill(L, """
        from scipy.stats import norm
        print(round(norm.{{0}}(1.96) - norm.cdf(-1.96), 2))   # xác suất nằm trong ±1.96σ
        """, [["cdf"]], "`norm.cdf` là hàm phân phối tích lũy; chênh lệch hai CDF cho xác suất của một khoảng (≈ 0.95).")

    fill(L, """
        p_h = 0.01                      # tiên nghiệm: xúc xắc gian lận
        p_e_h = 0.5 ** 3                # P(666 | gian lận)
        p_e_not = (1 / 6) ** 3          # P(666 | đều)
        posterior = p_e_h * p_h / (p_e_h * p_h + p_e_not * {{0}})
        print(round(posterior, 2))
        """, [["(1 - p_h)"]],
         "Mẫu số của Bayes là xác suất toàn phần: P(E|H)P(H) + P(E|không H)·P(không H), và P(không H) = 1 − p_h (nhớ để trong ngoặc).",
         hint="Xác suất xúc xắc ĐỀU là bù của p_h; chú ý thứ tự ưu tiên toán tử.")

    fill(L, BINOM + """
        n, k, p = 4, 2, 1 / 6
        print(round(comb(n, k) * p ** k * (1 - p) ** ({{0}} - k), 4))   # đúng 2 mặt 6 khi tung 4 xúc xắc
        """, [["n"]], "Phân phối nhị thức: C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ. Số lần thất bại là n − k.")

    fill(L, BINOM + """
        p_value = {{0}} * sum(pmf(k, 10, 0.5) for k in (9, 10))   # kiểm định HAI phía
        print(round(p_value, 4))
        """, [["2"]], "Kiểm định hai phía cộng cả đuôi đối xứng (≥ 9 sấp) nên nhân đôi xác suất một phía.")

    fill(L, GRADES + """
        res = stat.{{0}}(grades[:, 1] - grades[:, 0], 0)   # t-test ghép cặp qua hiệu số
        print(round(res.pvalue, 4))
        """, [["ttest_1samp"]], "t-test ghép cặp tương đương `ttest_1samp` trên hiệu số, so với giá trị 0.")

    fill(L, FRIENDS + """
        r = np.{{0}}(friends, minutes)[0, 1]
        print(round(r, 4))
        """, [["corrcoef"]], "`np.corrcoef` trả về ma trận tương quan 2×2; phần tử [0, 1] là r giữa hai biến.")

    fill(L, """
        import numpy as np
        x = np.array([70, 65, 72, 63])
        rank = np.argsort(np.{{0}}(x))    # thứ hạng (0 = nhỏ nhất) của từng phần tử
        print(rank.tolist())
        """, [["argsort"]], "`argsort` hai lần cho thứ hạng của từng phần tử – cách tính Spearman bằng Pearson của các thứ hạng.")
