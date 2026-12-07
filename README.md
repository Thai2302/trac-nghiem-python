# Ôn tập trắc nghiệm – Python cho Xử lý dữ liệu

Mở `index.html` bằng trình duyệt (không cần cài gì, không cần mạng).

- **Lý thuyết**: 7 bài, có ví dụ mã kèm kết quả chạy thật và các mục “Dễ nhầm”.
- **Luyện tập**: có đáp án + giải thích ngay sau mỗi câu. **Thi thử**: chấm điểm khi nộp bài.
- 237 câu: lý thuyết, đoán kết quả của mã lệnh, điền vào chỗ trống. Tiến độ lưu trong trình duyệt.

## Sửa / thêm câu hỏi
Câu hỏi nằm trong `tools/lessons/l1.py … l7.py`, lý thuyết trong `tools/theory_src.py`.
Sau khi sửa, chạy lại:

    python tools/build_data.py

Script **chạy thật** mọi đoạn mã: đáp án của câu “đoán kết quả”, “điền chỗ trống” và kết quả trong phần lý thuyết
được lấy từ kết quả thực thi; nếu một đáp án sai hoặc bị trùng, script báo lỗi và không sinh dữ liệu.
Cần: Python 3, numpy, pandas, scipy, scikit-learn, matplotlib (seaborn không bắt buộc).
