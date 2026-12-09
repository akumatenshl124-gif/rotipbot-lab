# Tiến độ học — điểm bắt đầu cho phiên mới
Cập nhật: 2026-12-09. Trạng thái dựa trên xác nhận trong buổi học, không suy ra điểm số website.

## Môi trường
- Đã thực hành Python/OpenCV/NumPy bằng VS Code, Ubuntu, môi trường .venv. Phiên 09/12 thực hành trên Ubuntu/VS Code; có thể học trên Windows ở phiên khác; trước khi đưa lệnh, xác định hệ điều hành của phiên đó nếu cần. Không mặc định đã cài Python/venv trên Windows.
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

## Mục 1.1 — đã học đủ nội dung (09/12)
- RGB/BGR, grayscale, HSV, split, shape/dtype; người học xác nhận hoàn thành. Đã sửa nhầm H/W ở câu hỏi shape và ROI; cần củng cố.
- ROI slicing, resize/interpolation; tọa độ ROI và ảnh gốc, rectangle/circle/putText, copy; đã giảng, chưa kiểm chứng riêng bài code tổng hợp.
- Threshold BINARY/INV, inRange (hai biên bao gồm), mask/result bitwise_and; ảnh thực nghiệm túi nilon trắng trên nền nâu cho thấy HSV lọc nền tốt nhưng ngưỡng V_min cao làm mất quai. Đã thử Grayscale và HSV, có ảnh kết quả.
- Trackbar 6 ngưỡng HSV, callback/pass/lambda, polling, waitKey và q; đã xác nhận chạy, có screenshot, chưa ghi bộ ngưỡng tối ưu cuối cùng.
- Gaussian/Median, kernel và phép tính; người học xác nhận xong blur, chưa nộp bài tính riêng.
- Erosion/Dilation min/max, np.ones/zeros/uint8 và kernel chữ thập; trả lời đúng 2/2 câu. Opening/Closing đã thực hành, screenshot Final cho thấy thân túi liền, hai quai rõ hơn, vẫn còn dải trắng mép dưới và biên không đều. Không có đo IoU hoặc FPS, chưa khẳng định ổn định trên webcam.
- Baseline đề xuất: ROI nếu cần, threshold (gray hoặc HSV), blur/morphology phù hợp, chọn vùng chính. Không dùng kernel lớn để bù mất chi tiết; thử từng tham số. Đây là đề xuất của dự án, không phải thuật toán nguyên bản của paper.

## BÀI TIẾP THEO — Mục 1.2
Đã giới thiệu findContours, RETR_EXTERNAL, CHAIN_APPROX_SIMPLE, max theo contourArea và drawContours trên Final Mask; chưa nhận kết quả thực hành contour. Để theo giáo trình, bắt đầu Sobel/gradient (bản chất chênh lệch mức xám, Gx/Gy, kiểu số có dấu), rồi Canny; quay lại contour, kiểm tra code đã giới thiệu, tính tâm moments, bounding box, Hough, Harris/Shi–Tomasi và góc/hướng/phân giác. Mỗi lượt một bước. Không cần học lại 1.1 trừ khi debug/củng cố. Nếu người học muốn tiếp demo contour trước, nói rõ Sobel/Canny còn thiếu.

## Hàng đợi học
1. Mục 1.1 đã học đủ; đã thực hành tách nền ảnh tĩnh, còn kiểm tra độ ổn định và củng cố H/W.
2. Sobel/Canny → contour/bounding box → Hough → Harris/Shi–Tomasi → góc, tâm, hướng và đường phân giác vật thể không gắn marker. Đây là phần đã nhảy qua vì cần demo gấp.
3. Pinhole (ôn Z, học X/Y) → ma trận K → méo ống kính → checkerboard/calibration/reprojection error.
4. ArUco đã làm 2D → solvePnP 6D → R,t/normal → biến đổi thuần nhất → hand-eye → kiểm chứng pose UR3. Không chạy UR3 bằng số giả định.
5. RGB-D/depth/point cloud/RANSAC; sau đó YOLO, phân đoạn ảnh, tracking/counting, kiểm tra lỗi và tích hợp xúc giác theo giáo trình.
Mốc bài tập tổng hợp 1: xác định vị trí, hướng và điểm gắp vật liệu mỏng trên webcam, hiểu giới hạn 2D/3D; chưa hoàn thành.

## Cách cập nhật
Cuối phiên khi người học nhắn END, chỉ ghi những nội dung đã học/thực hành được xác nhận, lỗi còn mở, và bài tiếp theo cụ thể. Cập nhật file này và bổ sung bài tập trong lessons.js; không đổi ID/nội dung câu hỏi cũ có bài làm trừ khi cần sửa lỗi và giải thích. Không ghi nhật ký dài ở đây.
