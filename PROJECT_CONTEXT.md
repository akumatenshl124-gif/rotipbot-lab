# RoTipBot Lab — ngữ cảnh dự án
Cập nhật: 2026-12-08. Đây là bản tóm tắt làm việc, không thay thế tài liệu gốc. Repo công khai: chỉ lưu nội dung học tập được phép công khai.

## Mục tiêu
Học từ cơ bản để triển khai thử nghiệm robot gắp vật liệu mỏng, mềm (giấy, túi nilon) theo RoTipBot. Ưu tiên phần mềm Computer Vision/Deep Learning và điện tử; cơ khí tối giản, dễ kiểm chứng. UR3 và ESP32 là phương án dự kiến của dự án, không phải phần cứng đã xác nhận đang có hoặc đã tích hợp.

## Tài liệu trong Project NCKH3
- `Kế hoach học phần mềm.doc`: giáo trình chính. Mục 1.1 thu nhận/tiền xử lý ảnh; 1.2 biên, đường bao và góc; 1.3 hiệu chuẩn camera; 1.4 ArUco và pose; 1.5 RGB-D/point cloud/RANSAC; 1.6 YOLO; 1.7 segmentation; 1.8 tracking/counting. Bài tập tổng hợp 1 (3–4 tuần): webcam + OpenCV + Corner Detection + ArUco để xác định vị trí và hướng vật liệu mỏng. Bài 2: tách và đếm lớp (4–6 tuần). Bài 3: tay kẹp thị giác–xúc giác (8–12 tuần). Đây là dự kiến trong tài liệu, không phải hạn cam kết.
- `Lộ trình học Xử lý ảnh RoTipBot UR3.pdf`: tài liệu triển khai kỹ thuật, 12 tuần; mục tiêu pose 6D/hand-eye, depth/RANSAC, YOLO/OBB, segmentation xúc giác và tích hợp.
- `rotipbot.pdf`: bài báo gốc; tra cứu mục IV-A (tr.4–5, định vị gắp), IV-B (tr.5–6, tiếp xúc), V-B1 (tr.8, pháp tuyến). Khi hỏi chi tiết paper, mở đúng tài liệu/mục, không gán kiến thức bổ trợ thành công thức của tác giả.

## Kiến trúc và phân biệt nguồn
- Paper: UR5e + RGB-D + hai ngón RoTip xoay có camera xúc giác. ArUco gần góc vật thể hỗ trợ ước lượng pose ban đầu; depth chỉnh sai số pose; phân vùng ảnh xúc giác bằng DeepLab v3+, khôi phục điểm 3D theo hình học ngón và RANSAC để tính pháp tuyến; điều chỉnh tiếp xúc; nhận diện mép để đếm lớp và gắp đúng số lượng.
- Dự án UR3: kế thừa phương pháp, dự kiến dùng ESP32 điều khiển cơ cấu xoay. Kiểm tra nilon đạt/lỗi (OpenCV hoặc YOLO/segmentation, tùy loại lỗi và dữ liệu) là hướng mở rộng trong lộ trình, không phải đóng góp gốc của paper. Không mặc định thiết bị hay thuật toán đã triển khai.
- Baseline: webcam + OpenCV, dữ liệu thật, kiểm tra riêng từng module. Không điều khiển robot từ tọa độ pixel hoặc pose giả định/chưa hiệu chuẩn; kiểm chứng và giới hạn an toàn trước khi thử robot.

## Repo và phiên học
Repo này: https://github.com/akumatenshl124-gif/rotipbot-lab
Website (địa chỉ dự kiến nếu Pages hoạt động): https://akumatenshl124-gif.github.io/rotipbot-lab/
`index.html` là app; `lessons.js` là bài tập. Bắt đầu phiên bằng LEARNING_PROGRESS.md + TEACHING_RULES.md; chỉ đọc thêm file này hoặc TECHNICAL_NOTES.md khi liên quan. Không tải toàn bộ lịch sử chat.
