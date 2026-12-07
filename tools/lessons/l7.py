from qlib import theory, output, fill

L = 7

PATCH = """
        import numpy as np
        from scipy.ndimage import convolve, correlate
        patch = np.array([[1, 2, 3],
                          [4, 5, 6],
                          [7, 8, 9]])
        k = np.array([[1, 0, -1],
                      [2, 0, -2],
                      [1, 0, -1]])          # Sobel
"""


def build():
    # ------------------------------------------------------------ LÝ THUYẾT: ÂM THANH
    theory(L, "Âm thanh số (digital audio) là gì?",
           "Biểu diễn một tín hiệu liên tục bằng dãy các con số rời rạc: số đo áp suất sóng âm tại những thời điểm xác định",
           ["Một sóng âm liên tục được lưu nguyên vẹn", "Một ảnh chụp phổ tần số của âm thanh",
            "Chuỗi ký tự mô tả nốt nhạc"],
           "Tần số lấy mẫu (sampling rate) là số lần đo mỗi giây. CD dùng 44.1 kHz = 44 100 mẫu mỗi giây, mỗi mẫu 16 bit.")

    theory(L, "Âm thanh lấy mẫu ở 44 100 Hz thì tần số cao nhất có thể ghi nhận (theo Nyquist) khoảng bao nhiêu?",
           "Khoảng 22 050 Hz (một nửa tần số lấy mẫu)", ["44 100 Hz", "88 200 Hz", "16 kHz vì CD dùng 16 bit"],
           "Tần số lấy mẫu càng cao thì tần số âm thanh cao nhất ghi được càng cao – cụ thể là bằng fs/2. Độ sâu bit (16 bit) quyết định độ chính xác của biên độ, không liên quan trần tần số.",
           trap="Đừng nhầm số bit mỗi mẫu với tần số lấy mẫu.")

    theory(L, "Một file WAV stereo lưu dữ liệu như thế nào?",
           "Phần header ghi tần số lấy mẫu, độ sâu bit, số kênh; sau đó là các mẫu, các đoạn ngắn của từng kênh xen kẽ nhau",
           ["Chỉ lưu các tần số chính đã nén bằng tâm lý âm học", "Lưu hai file riêng cho kênh trái và phải",
            "Không có header; phải biết trước tần số lấy mẫu"],
           "MP3 mới dùng nén tâm lý âm học (psychoacoustic) và cần codec phù hợp để giải mã về các mẫu. WAV lưu mẫu thô.")

    theory(L, "Với thư viện audiolab, khi phát hoặc ghi âm thanh, các mẫu (kiểu float) cần nằm trong khoảng nào?",
           "[−1, 1]; giá trị ngoài khoảng sẽ bị cắt (clip)",
           ["[0, 255]", "[0, 1]", "[−32768, 32767] với float"],
           "Mẫu float chuẩn hóa nằm trong [−1, 1]. Nhiễu ngẫu nhiên tạo bằng `2 * np.random.random_sample(...) − 1` cho đúng khoảng này.")

    theory(L, "Đọc file âm thanh bằng audiolab (`read_frames(1000)`) cho mảng NumPy có dạng nào?",
           "Mỗi HÀNG là một frame (một thời điểm), mỗi CỘT là một kênh (số cột = số kênh)",
           ["Mỗi hàng là một kênh, mỗi cột là một frame", "Luôn là mảng 1 chiều", "Mỗi hàng là một giây âm thanh"],
           "shape = (số frame, số kênh). Ví dụ 1000 frame stereo → (1000, 2).")

    # ------------------------------------------------------------ LÝ THUYẾT: ẢNH
    theory(L, "Trong ảnh xám 8 bit (một byte mỗi điểm ảnh), quy ước giá trị là gì?",
           "0 là đen và 255 là trắng; ảnh là một lưới (ma trận) các giá trị cường độ",
           ["0 là trắng và 255 là đen", "0 là đen và 1 là trắng bắt buộc", "Giá trị tối đa là 100"],
           "Ảnh xám có thể xem như hàm f(x, y) → cường độ; ảnh số là phiên bản lấy mẫu và lượng tử hóa của hàm đó.")

    theory(L, "Phép toán điểm (point operation) nào sau đây là phép ĐẢO ẢNH (negative)?",
           "g = 255 − f", ["g = f − 128", "g = f / 2", "g = (f / 255)² · 255"],
           "f − 128: làm tối; f/2: giảm tương phản; (f/255)²·255: tăng tương phản phi tuyến; f·2: tăng tương phản tuyến tính (có cắt giá trị).",
           trap="Phép toán điểm chỉ phụ thuộc giá trị ĐIỂM ẢNH đó, không nhìn các điểm lân cận.")

    theory(L, "Quy tắc đúng về kích thước và tổng các phần tử của bộ lọc (kernel) ảnh?",
           "Kích thước nên LẺ (3×3, 5×5…) để có tâm; tổng bằng 1 giữ nguyên độ sáng, > 1 làm sáng hơn, < 1 làm tối hơn",
           ["Kích thước chẵn để đối xứng; tổng luôn bằng 0", "Tổng bằng 1 làm ảnh sáng gấp đôi",
            "Tổng nhỏ hơn 1 làm ảnh sáng hơn"],
           "Ví dụ bộ lọc trung bình 3×3 có 9 phần tử 1/9, tổng 1 → ảnh mờ nhưng không đổi độ sáng. Bộ lọc toàn số 1 (tổng 9) làm ảnh sáng gấp 9 lần.")

    theory(L, "Phép tích chập (convolution) khác tương quan chéo (cross-correlation) ở điểm nào?",
           "Tích chập LẬT bộ lọc (theo cả hai chiều) rồi mới trượt qua ảnh",
           ["Tích chập không dùng bộ lọc", "Tích chập chỉ áp dụng được cho ảnh màu", "Không có khác biệt nào"],
           "Với bộ lọc đối xứng hai phép cho cùng kết quả; với bộ lọc không đối xứng (như Sobel) thì khác dấu.",
           trap="Nhiều thư viện (OpenCV `filter2D`) thực chất tính tương quan chéo.")

    theory(L, "Bộ lọc Sobel [[1, 0, −1], [2, 0, −2], [1, 0, −1]] dùng để làm gì?",
           "Phát hiện cạnh THẲNG ĐỨNG (đạo hàm theo chiều ngang)", ["Làm mờ ảnh", "Làm sắc nét ảnh", "Phát hiện cạnh nằm ngang"],
           "Các hàng giống nhau và hiệu hai cột trái–phải → đáp ứng mạnh khi cường độ thay đổi theo chiều ngang, tức cạnh đứng. Cạnh ngang dùng ma trận chuyển vị.")

    theory(L, "Cách làm sắc nét ảnh (sharpening) theo slide là gì?",
           "Cộng thêm phần “chi tiết” (ảnh gốc − ảnh mờ) vào ảnh gốc, tương đương bộ lọc 2·I − (box filter)",
           ["Làm mờ ảnh gốc thêm một lần nữa", "Chia ảnh gốc cho ảnh mờ", "Đảo ảnh rồi lấy trung bình"],
           "“Sắc + mờ = gốc”, nên chi tiết = gốc − mờ. Tăng cường chi tiết: gốc + (gốc − mờ) = 2·gốc − mờ. Bộ lọc này có tổng bằng 2 − 1 = 1.")

    theory(L, "Theo slide, thư viện xử lý ảnh càng “cấp cao” (vd. OpenCV, scikit-image) thì?",
           "Càng ít kiểm soát chi tiết nhưng tiện cho phát triển; mức cơ bản nhất là coi ảnh như ma trận NumPy",
           ["Càng kiểm soát được nhiều chi tiết hơn", "Càng phù hợp để học khái niệm ban đầu", "Luôn chậm hơn NumPy"],
           "Để học khái niệm, nên bắt đầu bằng NumPy/SciPy (ảnh là ma trận), sau đó mới dùng thư viện cấp cao.")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, """
        fs, n_frames, channels, bits = 44100, 88200, 2, 16
        print(n_frames / fs, n_frames * channels * bits // 8, fs / 2)
        """, ["2.0 176400 22050.0", "2.0 352800 44100.0", "1.0 352800 22050.0"],
           "Thời lượng = 88200/44100 = 2.0 s. Dung lượng = frame × kênh × (bit/8) = 88200 × 2 × 2 = 352 800 byte. Tần số tối đa = fs/2 = 22050 Hz.")

    output(L, """
        import numpy as np
        noise = np.random.random_sample(2, 48000)
        print(noise.shape)
        """, ["(2, 48000)", "(48000, 2)", "(96000,)"],
           "`random_sample` nhận MỘT đối số `size` (một tuple). Truyền hai số rời rạc gây TypeError; phải viết `random_sample((2, 48000))`. "
           "(Slide gốc có lỗi cú pháp này.)",
           error="TypeError", trap="Hàm NumPy nhận kích thước dạng tuple, riêng `rand`/`randn` mới nhận các số rời.")

    output(L, """
        import numpy as np
        x = 2 * np.random.random_sample((2, 48000)) - 1
        print(x.shape, bool(x.min() >= -1), bool(x.max() < 1))
        """, ["(2, 48000) False True", "(48000, 2) True True", "(2, 48000) True False"],
           "random_sample cho số trong [0, 1); nhân 2 trừ 1 đưa về [−1, 1). Mảng có hai hàng (hai kênh) × 48000 mẫu (1 giây ở 48 kHz).")

    output(L, """
        import numpy as np
        data = np.array([[0.5, -0.5], [0.5, 0.5], [-0.5, 0.5], [0.5, 0.5]])   # 4 frame, 2 kênh
        ch0 = data[:, 0]
        print(np.sqrt(np.sum(ch0 ** 2)), np.sqrt(np.mean(ch0 ** 2)))
        """, ["0.5 1.0", "0.25 0.25", "1.0 1.0"],
           "Công thức trong slide (căn của TỔNG bình phương) cho 1.0 – chưa phải RMS. RMS thật là căn của TRUNG BÌNH bình phương = 0.5.",
           trap="RMS = Root-MEAN-Squared: nhớ chia cho số mẫu.")

    output(L, """
        import numpy as np
        x = np.array([-1.5, -0.5, 0.0, 0.7, 1.3])
        print(np.clip(x, -1, 1).tolist())
        """, ["[-1.5, -0.5, 0.0, 0.7, 1.3]", "[-1.0, -0.5, 0.0, 0.7, 1.3]", "[1.0, 0.5, 0.0, 0.7, 1.0]"],
           "Giá trị ngoài [−1, 1] bị cắt về biên: −1.5 → −1.0 và 1.3 → 1.0; các giá trị trong khoảng giữ nguyên.")

    output(L, """
        import numpy as np
        img = np.array([100, 200, 250], dtype=np.uint8)
        print(img + 10, img * 2, 255 - img)
        """, ["[110 210 260] [200 400 500] [155  55   5]", "[110 210 255] [200 255 255] [155  55   5]",
              "[110 210   4] [200 400 500] [155  55   5]"],
           "uint8 chỉ chứa 0–255 và TRÀN VÒNG (modulo 256): 250 + 10 = 260 → 4; 200·2 = 400 → 144; 250·2 = 500 → 244. "
           "Không có cắt về 255 như nhiều người nghĩ. Phép đảo 255 − img thì an toàn.",
           trap="Để tăng độ sáng an toàn: chuyển sang kiểu rộng hơn (int/float) rồi np.clip(…, 0, 255).")

    output(L, """
        import numpy as np
        img = np.array([[0, 64], [128, 255]])
        print((255 - img).tolist())
        print(np.clip(img - 128, 0, 255).tolist())
        print(np.clip(img * 2, 0, 255).tolist())
        """, ["[[255, 191], [127, 0]]\n[[-128, -64], [0, 127]]\n[[0, 128], [256, 510]]",
              "[[0, 191], [127, 0]]\n[[0, 0], [0, 127]]\n[[0, 128], [255, 255]]",
              "[[255, 191], [127, 0]]\n[[0, 0], [0, 127]]\n[[0, 64], [128, 255]]"],
           "Đảo: 255 − f. Làm tối f − 128 rồi cắt về ≥ 0. Tăng tương phản f·2 rồi cắt về ≤ 255. Cuối cùng các điểm tối (≤ 128) trở thành 0, điểm sáng bão hòa 255.",
           trap="Cuối mỗi phép toán điểm thường phải clip về [0, 255].")

    output(L, """
        import numpy as np
        img = np.zeros((4, 6), dtype=np.uint8)
        img[1:3, 2:5] = 255
        print(img.shape, int(img.sum()) // 255, img[2].tolist())
        """, ["(6, 4) 6 [0, 0, 255, 255, 255, 0]", "(4, 6) 12 [0, 0, 255, 255, 255, 0]", "(4, 6) 6 [0, 255, 255, 0, 0, 0]"],
           "shape = (số hàng, số cột) = (cao, rộng) = (4, 6). Khối trắng cao 2 hàng, rộng 3 cột = 6 điểm. Hàng 2 là [0, 0, 255, 255, 255, 0].",
           trap="Với ảnh NumPy: chỉ mục đầu là hàng (y), chỉ mục sau là cột (x).")

    output(L, PATCH + """
        print((patch * k).sum(), (patch * k[::-1, ::-1]).sum())
        """, ["8 -8", "-8 -8", "0 0"],
           "Nhân từng phần tử rồi cộng với k nguyên bản (tương quan chéo) cho −8. Tích chập LẬT k theo cả hai chiều nên cho +8.",
           trap="Lật theo cả hai trục (k[::-1, ::-1]) mới là lật của tích chập 2D.")

    output(L, PATCH + """
        print(convolve(patch, k)[1, 1], correlate(patch, k)[1, 1])
        """, ["-8 8", "8 8", "0 -8"],
           "`scipy.ndimage.convolve` lật bộ lọc: tại tâm cho 8. `correlate` không lật: cho −8.",
           trap="Đổi chỗ convolve ↔ correlate đổi dấu đáp ứng của Sobel.")

    output(L, """
        import numpy as np
        from scipy.ndimage import correlate
        flat = np.full((5, 5), 100.0)
        box = np.ones((3, 3)) / 9
        print(round(correlate(flat, np.ones((3, 3)))[2, 2], 3), round(correlate(flat, box)[2, 2], 3))
        """, ["100.0 100.0", "900.0 900.0", "100.0 900.0"],
           "Bộ lọc toàn số 1 có tổng 9 nên làm sáng gấp 9 lần: 900. Bộ lọc trung bình (tổng = 1) giữ nguyên độ sáng: 100.",
           trap="Quy tắc: tổng bộ lọc = 1 → giữ độ sáng.")

    output(L, PATCH + """
        img = np.array([[0, 0, 255, 255]] * 4, dtype=float)
        print(correlate(img, k, mode='nearest')[1].astype(int).tolist(),
              convolve(img, k, mode='nearest')[1].astype(int).tolist())
        """, ["[0, 1020, 1020, 0] [0, -1020, -1020, 0]", "[0, -1020, 0, 0] [0, 1020, 0, 0]",
              "[0, -255, -255, 0] [0, 255, 255, 0]"],
           "Ảnh có cạnh đứng giữa cột 1 và 2. Sobel (tương quan) cho −1020 ở hai cột sát cạnh (tổng trọng số 1+2+1 = 4 nhân hiệu −255); "
           "tích chập đổi dấu thành +1020. Vùng phẳng cho 0.",
           trap="Sobel cho giá trị ÂM/DƯƠNG tùy hướng chuyển từ tối sang sáng; thường lấy giá trị tuyệt đối.")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, """
        import numpy as np
        img = np.array([[0, 64], [128, 255]])
        inverted = {{0}} - img            # đảo ảnh
        print(inverted.tolist())
        """, [["255"]], "Đảo ảnh 8 bit: g = 255 − f.")

    fill(L, """
        import numpy as np
        box = np.ones((3, 3)) / {{0}}      # bộ lọc trung bình 3x3
        print(box.sum())
        """, [["9"]], "Bộ lọc trung bình 3×3 có 9 phần tử bằng 1/9 nên tổng bằng 1 (giữ độ sáng).")

    fill(L, """
        import numpy as np
        identity = np.zeros((3, 3))
        identity[1, 1] = 1
        box = np.ones((3, 3)) / 9
        sharpen = 2 * identity - {{0}}     # làm sắc nét: gấp đôi ảnh gốc trừ ảnh mờ
        print(round(sharpen.sum(), 3), sharpen[1, 1].round(3))
        """, [["box"]], "Kernel làm sắc nét = 2·identity − box. Tổng = 2 − 1 = 1 (giữ độ sáng) và phần tử tâm = 2 − 1/9 ≈ 1.889.")

    fill(L, PATCH.replace("from scipy.ndimage import convolve, correlate", "from scipy.ndimage import {{0}}") + """
        print({{0}}(patch, k)[1, 1])        # mong muốn: 8 (có lật bộ lọc)
        """, [["convolve"]], "`convolve` lật bộ lọc (cho 8), còn `correlate` không lật (cho −8).")

    fill(L, """
        fs, duration, channels, bits = 48000, 2, 2, 16
        n_frames = int(duration * {{0}})        # số frame = thời lượng × tần số lấy mẫu
        print(n_frames, n_frames * channels * bits // 8)
        """, [["fs"]], "Số frame = thời lượng (s) × tần số lấy mẫu (frame/s) = 96000; dung lượng = 96000 × 2 kênh × 2 byte = 384000.")

    fill(L, """
        fs, n_frames, channels, bits = 44100, 88200, 2, 16
        n_bytes = n_frames * channels * bits // {{0}}      # đổi bit sang byte
        print(n_bytes)
        """, [["8"]], "1 byte = 8 bit; mỗi mẫu 16 bit = 2 byte.")

    fill(L, """
        import numpy as np
        noise = {{0}} * np.random.random_sample((2, 48000)) - 1    # nhiễu stereo trong khoảng [-1, 1)
        print(bool(noise.max() > 0.5))
        """, [["2"]], "random_sample ∈ [0, 1) → nhân 2 → [0, 2) → trừ 1 → [−1, 1). Nếu nhân 1 thì chỉ ra [−1, 0) và giá trị lớn nhất âm.")

    fill(L, """
        import numpy as np
        x = np.array([-1.5, -0.5, 0.0, 0.7, 1.3])
        print(np.clip(x, {{0}}, {{1}}).tolist())      # cắt về khoảng cho phép của audiolab
        """, [["-1"], ["1"]], "Âm thanh float chuẩn hóa nằm trong [−1, 1]; giá trị ngoài khoảng bị cắt (clip).")
