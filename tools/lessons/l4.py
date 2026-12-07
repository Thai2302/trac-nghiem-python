from qlib import theory, output, fill

L = 4


def build():
    # ------------------------------------------------------------ LÝ THUYẾT
    theory(L, "Một mô hình đạt 100% độ chính xác trên tập huấn luyện nhưng chỉ 60% trên dữ liệu mới. Đây là hiện tượng gì?",
           "Overfitting (quá khớp): bias thấp, variance cao",
           ["Underfitting (chưa khớp): bias cao, variance thấp", "Mô hình tốt vì độ chính xác huấn luyện cao",
            "Data leakage luôn luôn gây ra lỗi này"],
           "Overfitting là khớp quá chính xác với dữ liệu huấn luyện nên kém khi tổng quát. Cách khắc phục: thêm dữ liệu, "
           "giảm số đặc trưng hoặc độ phức tạp mô hình.",
           trap="Underfitting thì kém ngay cả trên tập huấn luyện.")

    theory(L, "Cách xử lý nào phù hợp khi mô hình bị UNDERFITTING?",
           "Tăng số đặc trưng hoặc tăng độ phức tạp của mô hình",
           ["Giảm số đặc trưng và đơn giản hóa mô hình", "Thu nhỏ tập huấn luyện", "Dùng luôn tập test để huấn luyện thêm"],
           "Underfitting = bias cao → mô hình quá đơn giản; cần mô hình giàu biểu diễn hơn. Với overfitting làm ngược lại.")

    theory(L, "Vì sao KHÔNG được dùng dữ liệu test để chỉnh tham số (parameter tuning)?",
           "Vì test sẽ ảnh hưởng đến việc xây dựng mô hình nên ước lượng hiệu năng cuối cùng bị lạc quan giả tạo; cần thêm tập validation",
           ["Vì tập test thường quá nhỏ để chạy mô hình", "Vì tập test không có nhãn", "Vì thuật toán không cho phép đọc tập test"],
           "Quy trình đúng dùng 3 tập: train (xây mô hình), validation (chọn tham số), test (đánh giá cuối cùng, chỉ dùng một lần).")

    theory(L, "Điểm khác biệt chính giữa REPEATED HOLDOUT và k-fold CROSS-VALIDATION là gì?",
           "Trong k-fold, các tập test KHÔNG chồng lấn và mỗi mẫu được test đúng 1 lần; repeated holdout chọn ngẫu nhiên nên các tập test có thể chồng lấn",
           ["Repeated holdout luôn chính xác hơn k-fold", "k-fold dùng lấy mẫu có hoàn lại còn repeated holdout thì không",
            "Hai phương pháp giống hệt nhau"],
           "k-fold chia dữ liệu thành k phần bằng nhau; lần lượt mỗi phần làm test, phần còn lại làm train, rồi lấy trung bình lỗi.",
           trap="Bootstrap mới là phương pháp lấy mẫu CÓ hoàn lại.")

    theory(L, "Với bootstrap, lấy n mẫu CÓ hoàn lại từ n mẫu. Xấp xỉ bao nhiêu mẫu gốc xuất hiện trong tập huấn luyện?",
           "Khoảng 63,2% số mẫu gốc (còn khoảng 36,8% không được chọn → dùng để test)",
           ["Khoảng 36,8% số mẫu gốc", "Đúng 50%", "100% vì lấy n mẫu từ n mẫu"],
           "Xác suất một mẫu không được chọn là (1 − 1/n)ⁿ → e⁻¹ ≈ 0,368; nên được chọn ≈ 0,632.",
           trap="Tập train có n dòng nhưng chỉ ≈ 63,2% là mẫu KHÁC NHAU (còn lại là bản lặp).")

    theory(L, "Công thức của recall (độ nhạy / TPR) là gì?",
           "TP / (TP + FN)", ["TP / (TP + FP)", "TN / (TN + FP)", "(TP + TN) / (TP + TN + FP + FN)"],
           "Recall = tỷ lệ mẫu dương thật được tìm ra. TP/(TP+FP) là precision; TN/(TN+FP) là specificity (= 1 − FPR); công thức cuối là accuracy.",
           trap="Precision và recall chỉ khác mẫu số: FP hay FN.")

    theory(L, "Một bộ phân loại “không phải khủng bố” đúng 99,99% trường hợp. Kết luận nào hợp lý nhất?",
           "Accuracy cao nhưng chưa nói lên gì vì dữ liệu mất cân bằng; cần xét chi phí, recall/precision",
           ["Đây là mô hình gần như hoàn hảo", "Chắc chắn mô hình bị overfitting", "Cần tăng thêm accuracy lên 100% rồi mới dùng"],
           "Với lớp hiếm, mô hình luôn đoán “không” cũng đạt accuracy cực cao nhưng bỏ sót hết các ca quan trọng. Nên dùng recall, precision, F-measure, ROC…")

    theory(L, "Đường cong ROC có trục tung và trục hoành là gì?",
           "Trục tung: TPR (tỷ lệ dương thật); trục hoành: FPR (tỷ lệ dương giả)",
           ["Trục tung: precision; trục hoành: recall", "Trục tung: FPR; trục hoành: TPR", "Trục tung: TP; trục hoành: kích thước mẫu"],
           "ROC: TPR theo FPR khi thay đổi ngưỡng. Đường lift chart mới dùng TP theo kích thước mẫu. AUC = 0,5 tương ứng đoán ngẫu nhiên.")

    theory(L, "Thống kê Kappa của một mô hình bằng 0 có nghĩa là gì?",
           "Mô hình không tốt hơn đoán ngẫu nhiên",
           ["Mô hình dự đoán sai mọi mẫu", "Mô hình hoàn hảo", "Độ chính xác của mô hình đúng bằng 0"],
           "Kappa = (D_thực − D_ngẫu nhiên) / (D_hoàn hảo − D_ngẫu nhiên). Kappa = 1 khi dự đoán hoàn hảo, ≈ 0 khi ngang đoán mò.")

    theory(L, "Khi dữ liệu có ngoại lai (outlier) lớn, thước đo lỗi nào ít nhạy cảm hơn?",
           "Mean absolute error (MAE)", ["Mean squared error (MSE)", "Root mean squared error (RMSE)", "Cả ba nhạy cảm như nhau"],
           "MSE/RMSE bình phương sai số nên ngoại lai bị khuếch đại; MAE chỉ lấy trị tuyệt đối nên bền vững hơn.")

    theory(L, "Đặc trưng định danh Color ∈ {Red, Green, Blue} thường được xử lý thế nào cho các mô hình cần đầu vào số?",
           "Mã hóa one-hot: tách thành 3 cột nhị phân Red/Green/Blue",
           ["Gán Red=1, Green=2, Blue=3 và coi như số liên tục", "Xóa hẳn đặc trưng", "Chuyển thành chuỗi ký tự dài hơn"],
           "Gán 1, 2, 3 vô tình tạo thứ tự/khoảng cách không có thật giữa các màu. One-hot tránh được điều đó.")

    # ------------------------------------------------------------ ĐOÁN KẾT QUẢ
    output(L, """
        tp, fn, fp, tn = 20, 10, 30, 90
        acc = (tp + tn) / (tp + fn + fp + tn)
        precision = tp / (tp + fp)
        recall = tp / (tp + fn)
        fpr = fp / (fp + tn)
        print(round(acc, 3), round(precision, 3), round(recall, 3), round(fpr, 3))
        """, ["0.733 0.667 0.4 0.25", "0.733 0.4 0.667 0.75", "0.267 0.4 0.667 0.25"],
           "acc = 110/150 = 0.733; precision = 20/(20+30) = 0.4; recall = 20/(20+10) = 0.667; FPR = 30/(30+90) = 0.25.",
           trap="Hàng của ma trận là lớp THỰC, cột là lớp DỰ ĐOÁN: FN nằm ở (thực P, đoán N).")

    output(L, """
        tp, fn, fp = 20, 10, 30
        p = tp / (tp + fp)
        r = tp / (tp + fn)
        print(round(2 * r * p / (r + p), 3), round((p + r) / 2, 3))
        """, ["0.533 0.5", "0.5 0.5", "0.4 0.667"],
           "F-measure là trung bình ĐIỀU HÒA: 2rp/(r+p) = 0.5. Trung bình cộng (p + r)/2 = 0.533 là một giá trị khác.",
           trap="Trung bình điều hòa luôn ≤ trung bình cộng và bị kéo về phía giá trị nhỏ hơn.")

    output(L, """
        # Hai ma trận nhầm lẫn 2x2: [[TP, FN], [FP, TN]]
        m1 = [[20, 10], [30, 90]]
        m2 = [[10, 20], [15, 105]]
        cost_fp, cost_fn = 1, 2
        for m in (m1, m2):
            tp, fn = m[0]
            fp, tn = m[1]
            print(round((fp + fn) / 150, 3), fp * cost_fp + fn * cost_fn)
        """, ["0.233 55\n0.267 50", "0.267 50\n0.267 55", "0.267 55\n0.233 50"],
           "m1: lỗi 40/150 = 0.267, chi phí 30×1 + 10×2 = 50. m2: lỗi 35/150 = 0.233, chi phí 15×1 + 20×2 = 55. "
           "Mô hình ít lỗi hơn (m2) lại tốn kém hơn vì FN đắt gấp đôi.",
           trap="Tỷ lệ lỗi thấp hơn chưa chắc là chi phí thấp hơn.")

    output(L, """
        import numpy as np
        p = np.array([0.4, 0.6])           # xác suất lớp P và lớp N
        cost = np.array([[0, 2],
                         [1, 0]])          # cost[i][j]: chi phí nếu đoán lớp j khi thực tế là lớp i
        exp_cost = p.dot(cost)
        print(exp_cost, 'P' if exp_cost.argmin() == 0 else 'N')
        """, ["[0.8 0.6] P", "[0.6 0.8] N", "[0.4 0.6] N"],
           "Chi phí kỳ vọng nếu đoán P là 0.4·0 + 0.6·1 = 0.6; nếu đoán N là 0.4·2 + 0.6·0 = 0.8. Chọn chi phí nhỏ nhất → P, "
           "dù xác suất N (0.6) cao hơn.",
           trap="Cost-sensitive: không phải lúc nào cũng đoán lớp có xác suất cao nhất.")

    output(L, """
        import numpy as np
        C = np.array([[88, 10, 2],
                      [14, 40, 6],
                      [18, 10, 12]])
        N = C.sum()
        E = np.outer(C.sum(axis=1), C.sum(axis=0)) / N     # ma trận kỳ vọng của mô hình ngẫu nhiên
        d_real, d_rand = np.trace(C), np.trace(E)
        kappa = (d_real - d_rand) / (N - d_rand)
        print(d_real / N, round(kappa, 3))
        """, ["0.7 0.7", "0.492 0.7", "0.7 0.58"],
           "Độ chính xác = (88+40+12)/200 = 0.7. D_ngẫu nhiên = 60+18+4 = 82. Kappa = (140−82)/(200−82) ≈ 0.492, thấp hơn accuracy vì đã loại phần “đúng do may mắn”.")

    output(L, """
        n_households, cost_per_mail, profit_per_response = 1_000_000, 1.5, 1000
        options = {1: (1.0, 1000), 2: (0.1, 400), 3: (0.4, 800)}   # tỷ lệ gửi, số phản hồi
        nets = []
        for frac, responses in options.values():
            cost = int(n_households * frac * cost_per_mail)
            nets.append(responses * profit_per_response - cost)
        print(nets, 'Option', nets.index(max(nets)) + 1)
        """, ["[-500000, 250000, 200000] Option 3", "[500000, 350000, 600000] Option 3", "[-500000, 250000, 200000] Option 1"],
           "Chi phí thư 1.5$: gửi tất cả lỗ −500 000; top 10% lãi 400 000 − 150 000 = 250 000; top 40% lãi 800 000 − 600 000 = 200 000. "
           "Khi chi phí tăng, nên chọn top 10% (option 2).",
           trap="Slide dùng chi phí 0.5$ (option 3 tốt nhất); đổi chi phí thì lựa chọn tối ưu đổi theo.")

    output(L, """
        n = 100
        p_not_chosen = (1 - 1 / n) ** n
        print(round(p_not_chosen, 3), round(1 - p_not_chosen, 3))
        """, ["0.368 0.632", "0.5 0.5", "0.632 0.368"],
           "Với n = 100, (1 − 1/100)^100 ≈ 0.366 nên xác suất được chọn ≈ 0.634. Các số 0.368/0.632 chỉ đúng khi n → ∞ (e⁻¹).",
           trap="0.632 chỉ là giới hạn khi n lớn; n nhỏ thì khác chút.")

    output(L, """
        e_test, e_train = 0.30, 0.05
        err = 0.632 * e_test + 0.368 * e_train
        wrong = 0.368 * e_test + 0.632 * e_train
        print(round(err, 3), round(wrong, 3))
        """, ["0.142 0.208", "0.175 0.175", "0.3 0.05"],
           "Bootstrap 0.632: err = 0.632·e_test + 0.368·e_train = 0.1896 + 0.0184 ≈ 0.208 (trọng số lớn cho lỗi trên test; lỗi huấn luyện lạc quan nên trọng số nhỏ).")

    output(L, """
        import numpy as np
        actual = np.array([10, 12, 11, 13])
        pred = np.array([11, 12, 10, 33])
        err = pred - actual
        print(round((err ** 2).mean(), 1), round(np.sqrt((err ** 2).mean()), 2), np.abs(err).mean())
        """, ["5.5 2.35 5.5", "100.5 100.5 5.5", "100.5 10.02 20.0"],
           "Sai số = (1, 0, −1, 20). MSE = (1+0+1+400)/4 = 100.5; RMSE = √100.5 ≈ 10.02; MAE = (1+0+1+20)/4 = 5.5. "
           "Một ngoại lai làm MSE phình to nhưng MAE ít bị ảnh hưởng hơn.")

    output(L, """
        import numpy as np
        actual = np.array([1, 2, 3, 4, 5])

        def r2(a, p):
            return 1 - ((a - p) ** 2).sum() / ((a - a.mean()) ** 2).sum()

        print(r2(actual, np.full(5, actual.mean())), r2(actual, actual[::-1]))
        """, ["1.0 0.0", "0.0 0.0", "0.5 -1.0"],
           "Dự đoán bằng giá trị trung bình cho R² = 0. Dự đoán đảo ngược (5,4,3,2,1): SSE = 40, SST = 10 → R² = 1 − 4 = −3.0. "
           "R² có thể ÂM khi mô hình tệ hơn việc đoán trung bình.",
           trap="R² không nằm trong [0, 1] trên dữ liệu mới; nó có thể âm.")

    output(L, """
        import numpy as np
        from sklearn.model_selection import KFold, StratifiedKFold
        y = np.array([0, 0, 0, 0, 1, 1])
        X = np.zeros((6, 1))
        kf = [y[te].tolist() for _, te in KFold(2).split(X)]
        sk = [y[te].tolist() for _, te in StratifiedKFold(2).split(X, y)]
        print('kfold', kf)
        print('strat', sk)
        """, ["kfold [[0, 0, 1], [0, 0, 1]]\nstrat [[0, 0, 0], [0, 1, 1]]", "kfold [[0, 0, 0], [0, 1, 1]]\nstrat [[0, 0, 0], [0, 1, 1]]",
              "kfold [[0, 0, 0], [1, 1, 0]]\nstrat [[0, 0, 1], [0, 0, 1]]"],
           "KFold thường cắt theo thứ tự: fold test đầu = 3 mẫu đầu toàn lớp 0, fold sau = (0, 1, 1). "
           "StratifiedKFold giữ tỷ lệ lớp trong mỗi fold: mỗi fold có 2 mẫu lớp 0 và 1 mẫu lớp 1.",
           trap="Phân tầng (stratified) đảm bảo mỗi tập con có phân bố lớp tương tự toàn bộ dữ liệu.")

    output(L, """
        from sklearn.model_selection import train_test_split
        train, test = train_test_split(list(range(10)), test_size=1/3, random_state=0)
        print(len(train), len(test))
        """, ["7 3", "3 7", "6 6"],
           "sklearn làm tròn LÊN số mẫu test: ceil(10 × 1/3) = 4, phần còn lại 10 − 4 = 6 là train.",
           trap="Chia 1/3 của 10 không ra số nguyên; kích thước test được làm tròn lên.")

    output(L, """
        import pandas as pd
        colors = pd.Series(['Green', 'Red', 'Blue', 'Green'])
        print(pd.get_dummies(colors, dtype=int).values.tolist())
        """, ["[[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, 1, 0]]", "[[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]]",
              "[[0, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 1]]"],
           "Cột dummy được xếp theo thứ tự chữ cái: Blue, Green, Red (khác thứ tự Red, Green, Blue trong slide). "
           "'Green' → (0,1,0), 'Red' → (0,0,1), 'Blue' → (1,0,0).")

    output(L, """
        from sklearn.metrics import roc_auc_score, accuracy_score
        y = [0, 0, 1, 1]
        score = [0.1, 0.6, 0.35, 0.8]
        pred = [int(s >= 0.5) for s in score]
        print(roc_auc_score(y, score), accuracy_score(y, pred))
        """, ["0.5 0.75", "0.75 0.75", "1.0 0.5"],
           "AUC = xác suất một mẫu dương được chấm cao hơn một mẫu âm: 3 trên 4 cặp → 0.75. Với ngưỡng 0.5, dự đoán là [0, 1, 0, 1] nên accuracy chỉ 0.5.",
           trap="AUC không phụ thuộc ngưỡng, accuracy thì có.")

    output(L, """
        from sklearn.metrics import confusion_matrix
        y_true = [1, 1, 1, 0, 0, 0, 0]
        y_pred = [1, 0, 0, 0, 0, 0, 1]
        print(confusion_matrix(y_true, y_pred).tolist())
        """, ["[[1, 2], [1, 3]]", "[[1, 1], [2, 3]]", "[[3, 2], [1, 1]]"],
           "sklearn xếp lớp theo thứ tự tăng dần (0 rồi 1): hàng = thực tế, cột = dự đoán → [[TN, FP], [FN, TP]] = [[3, 1], [2, 1]]. "
           "Khác với slide (lớp Yes đặt trước).",
           trap="Đừng áp nguyên bố cục [[TP, FN], [FP, TN]] của slide cho sklearn!")

    # ------------------------------------------------------------ ĐIỀN CHỖ TRỐNG
    fill(L, """
        tp, fn, fp, tn = 20, 10, 30, 90
        precision = tp / (tp + {{0}})
        recall = tp / (tp + {{1}})
        print(round(precision, 3), round(recall, 3))
        """, [["fp"], ["fn"]], "Precision = TP/(TP+FP); Recall = TP/(TP+FN).")

    fill(L, """
        tp, fn, fp, tn = 20, 10, 30, 90
        fpr = fp / ({{0}} + fp)       # tỷ lệ dương giả
        print(fpr)
        """, [["tn"]], "FPR = FP/(FP+TN) = 1 − specificity.")

    fill(L, """
        from sklearn.model_selection import {{0}}
        X = list(range(100))
        y = [i % 2 for i in range(100)]
        X_tr, X_te, y_tr, y_te = {{0}}(X, y, test_size={{1}}, random_state=0)
        print(len(X_tr), len(X_te))      # mong muốn: 75 và 25
        """, [["train_test_split"], ["0.25", ".25", "1/4"]],
         "`train_test_split` chia ngẫu nhiên; `test_size=0.25` cho 25 mẫu test và 75 mẫu train.")

    fill(L, """
        import numpy as np
        idx = np.random.default_rng(0).choice(100, size=100, replace={{0}})
        print(len(set(idx.tolist())) < 100)   # bootstrap: có mẫu lặp lại nên số mẫu khác nhau < 100
        """, [["True"]], "Bootstrap lấy mẫu CÓ hoàn lại (`replace=True`) nên có mẫu bị lặp, số mẫu khác nhau ít hơn 100 (≈ 63).")

    fill(L, """
        d_real, d_random, d_perfect = 140, 82, 200
        kappa = (d_real - d_random) / ({{0}} - d_random)
        print(round(kappa, 3))
        """, [["d_perfect"]], "Kappa = (D_thực − D_ngẫu nhiên) / (D_hoàn hảo − D_ngẫu nhiên).")

    fill(L, """
        import numpy as np
        p = np.array([0.4, 0.6])
        cost = np.array([[0, 2], [1, 0]])
        exp_cost = np.{{0}}(p, cost)         # chi phí kỳ vọng của từng quyết định
        print(np.{{1}}(exp_cost))            # chọn quyết định có chi phí kỳ vọng NHỎ nhất
        """, [["dot"], ["argmin"]], "Nhân vector xác suất với ma trận chi phí (`dot`) rồi lấy vị trí nhỏ nhất (`argmin`). Kết quả 0 ứng với lớp P.")

    fill(L, """
        from sklearn.model_selection import KFold
        for train, test in KFold(n_splits={{0}}).split(range(6)):
            print(test.tolist())              # mong muốn: [0, 1] rồi [2, 3] rồi [4, 5]
        """, [["3"]], "6 mẫu chia 3 fold bằng nhau → mỗi fold test gồm 2 mẫu. (`n_splits=6` ứng với leave-one-out.)")

    fill(L, """
        import numpy as np
        actual = np.array([10, 12, 11, 13])
        pred = np.array([11, 12, 10, 33])
        mse = np.{{0}}((pred - actual) ** 2)
        print(mse)
        """, [["mean"]], "MSE = trung bình của bình phương sai số.")
