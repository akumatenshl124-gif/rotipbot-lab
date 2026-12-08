# Tiến độ học — điểm bắt đầu cho phiên mới
Cập nhật: 2026-12-08. Trạng thái dựa trên xác nhận trong buổi học, không suy ra điểm số website.

## Môi trường
- Đã thực hành Python/OpenCV/NumPy bằng VS Code, Ubuntu, môi trường .venv. Hiện có thể học trên Windows; trước khi đưa lệnh, xác định hệ điều hành của phiên đó nếu cần. Không mặc định đã cài Python/venv trên Windows.
- Thư mục dự án Python cục bộ và repo website là hai thứ khác nhau. Không cần clone repo để học.

## Đã học / thực hành
- Tạo, kích hoạt, tạo lại .venv; pip install/list/freeze và requirements.txt.
- Ảnh số, pixel, shape (H,W,C), truy cập img[v,u], màu BGR; đọc ảnh và webcam.
- ArUco DICT_4X4_50: tạo marker, thêm viền trắng, phát hiện ID/bốn góc với ArucoDetector.detectMarkers.
- corners[0].reshape(4,2), mean(axis=0), lấy tâm, vẽ circle và putText; webcam realtime. Người học xác nhận test camera + ArUco thành công.
- Đã debug lỗi camera bị tiến trình Python khác chiếm trên Ubuntu.
- Pinhole: đã được giảng độ sâu Z, công thức Z=fL/l từ tam giác đồng dạng. Chưa có xác nhận hoàn thành bài tính hoặc thực nghiệm độ sâu.
- solvePnP, K, pháp tuyến, Rodrigues, RANSAC: đã giới thiệu, CHƯA xác nhận thực hành/hiểu sâu.
- Hai bài tập trên website b01 (Python/ảnh số) và b02 (ArUco 2D), đã xuất bản nội dung lên repo. Không biết kết quả bài làm browser.

## BÀI TIẾP THEO — Mục 1.1 giáo trình chính
Không gian màu RGB, BGR, Grayscale, HSV. Giải thích ảnh 3 kênh và ảnh xám bằng ví dụ đơn giản. Thực hành đọc một ảnh có vật thể, dùng cv2.cvtColor, xem ảnh xám và HSV (giải thích HSV là dữ liệu, không hiển thị như BGR nếu muốn nhìn màu đúng). Kiểm tra shape/dtype và ý nghĩa từng kênh. Một bài nhỏ mỗi lượt, chưa sang ROI/threshold khi chưa kiểm tra hiểu.
Không cần nhắc lại toàn bộ các phần đã hoàn thành. Nếu người học muốn quay lại Pinhole, ôn 2 câu tính Z trước khi sang X,Y.

## Hàng đợi học
1. Không gian màu → ROI/resize → threshold → Gaussian/Median → morphology; bài nhỏ tách vật thể khỏi nền, chọn nền/ánh sáng thích hợp cho nilon.
2. Sobel/Canny → contour/bounding box → Hough → Harris/Shi–Tomasi → góc, tâm, hướng và đường phân giác vật thể không gắn marker. Đây là phần đã nhảy qua vì cần demo gấp.
3. Pinhole (ôn Z, học X/Y) → ma trận K → méo ống kính → checkerboard/calibration/reprojection error.
4. ArUco đã làm 2D → solvePnP 6D → R,t/normal → biến đổi thuần nhất → hand-eye → kiểm chứng pose UR3. Không chạy UR3 bằng số giả định.
5. RGB-D/depth/point cloud/RANSAC; sau đó YOLO, phân đoạn ảnh, tracking/counting, kiểm tra lỗi và tích hợp xúc giác theo giáo trình.
Mốc bài tập tổng hợp 1: xác định vị trí, hướng và điểm gắp vật liệu mỏng trên webcam, hiểu giới hạn 2D/3D; chưa hoàn thành.

## Cách cập nhật
Cuối phiên khi người học nhắn END, chỉ ghi những nội dung đã học/thực hành được xác nhận, lỗi còn mở, và bài tiếp theo cụ thể. Cập nhật file này và bổ sung bài tập trong lessons.js; không đổi ID/nội dung câu hỏi cũ có bài làm trừ khi cần sửa lỗi và giải thích. Không ghi nhật ký dài ở đây.
