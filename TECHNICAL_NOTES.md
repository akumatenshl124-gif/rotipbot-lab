# Ghi chú kỹ thuật — tra cứu khi cần
## Python / OpenCV
- Python venv không nên di chuyển vì script kích hoạt và executable có thể chứa đường dẫn tuyệt đối. Tạo lại từ requirements.txt nếu đổi vị trí. Không copy venv giữa Windows/Linux.
- Linux: python3 -m venv .venv; source .venv/bin/activate. Windows PowerShell: py -m venv .venv; .\.venv\Scripts\Activate.ps1 (chỉ khi cần tạo mới/kích hoạt; nếu bị policy chặn, dùng .\.venv\Scripts\python.exe trực tiếp). python -m pip install -r requirements.txt; python -m pip freeze > requirements.txt chỉ sau khi xác nhận đúng môi trường.
- Phiên bản: cv2.__version__, np.__version__. Ảnh màu OpenCV thường BGR, shape=(H,W,3); img[v,u] (hàng trước cột). cv2.imread có thể trả None.
- Camera: cap.isOpened(), ret,frame=cap.read(); nếu ret False dừng và kiểm tra. imshow/waitKey nằm trong while nhưng ngoài if ids is not None. Dùng try/finally để release và destroyAllWindows. Nếu Ubuntu báo camera bị chiếm: fuser -v /dev/video*; kiểm tra PID bằng ps -p PID -o pid,cmd trước khi kill PID. PID thay đổi, không tái dùng số PID cũ. Windows: đóng app đang dùng camera, kiểm tra quyền camera; chỉ thử index khác khi cần. Không mặc định driver lỗi.

## Tiền xử lý ảnh (mục 1.1)
- RGB/BGR khác thứ tự kênh; cvtColor BGR2GRAY cho shape (H,W), BGR2HSV cho (H,W,3). Gray thường = 0.299R+0.587G+0.114B. HSV 8-bit thường H=0..179, S,V=0..255. imshow(hsv) diễn giải sai thành BGR; split để xem từng kênh, HSV2BGR để hiển thị màu đúng. H ít tin cậy khi S thấp.
- ROI=img[y:y+h,x:x+w]; đầu cuối lát cắt không được lấy. Kiểm tra giới hạn; .copy() để tránh vẽ làm thay đổi dữ liệu gốc. Tọa độ toàn ảnh = tọa độ ROI + (x,y). rectangle nhận (x,y), góc cuối pixel (x+w-1,y+h-1); tâm khung x+w//2,y+h//2 là tâm xấp xỉ theo pixel, không phải trọng tâm vật thể.
- resize(img,(w,h)) khác thứ tự shape; INTER_AREA thường dùng thu nhỏ, INTER_LINEAR phóng to; thu nhỏ cả hai chiều 1/2 còn 1/4 số pixel. Phóng to không tạo thêm chi tiết đo thật.
- threshold(gray,T,255,THRESH_BINARY): >T thành 255, còn lại 0; INV đảo quy tắc. inRange(hsv,lower,upper): tất cả kênh nằm trong khoảng bao gồm hai biên thì 255, nếu không 0; bitwise_not đảo mask. bitwise_and(img,img,mask=mask) giữ pixel BGR khi mask khác 0, ngoài vùng thành đen trong ảnh kết quả mới.
- Trackbar: namedWindow/createTrackbar ngoài loop, getTrackbarPos và inRange trong loop; callback lambda x: None khi polling; min<=max. waitKey(1)&0xFF == ord('q') thoát; dùng waitKey(0) trong loop cũng được với ảnh tĩnh không cần cập nhật thanh trượt. Cửa sổ cần focus.
- GaussianBlur(gray,(3,3),0): ví dụ kernel [1,2,1;2,4,2;1,2,1]/16, trọng số lớn ở tâm. MedianBlur(gray,3) lấy trung vị 9 giá trị, bất kể vị trí; chỉ ghi đầu ra tại tâm. Cả hai đọc ảnh đầu vào, không dùng pixel vừa tính trong cùng lượt. Kernel lẻ; tăng kích thước có thể mất chi tiết. Median thường phù hợp đốm trắng đen.
- Morphology: kernel=np.ones((3,3),np.uint8), phần tử khác 0 chọn pixel, 0 bỏ qua; không phải trọng số. erode=min, dilate=max; MORPH_OPEN=erode rồi dilate, MORPH_CLOSE=dilate rồi erode. Opening loại đốm trắng nhỏ; Closing lấp lỗ/khe đen nhỏ. Kernel lớn hoặc nhiều iterations làm biến dạng; không đảm bảo khôi phục hình thật.
- Thực nghiệm ảnh tĩnh túi nilon trắng/nền nâu: HSV với V_min=150, S_max=60 mất quai, giảm V_min là hướng thử (120 chỉ là giá trị khởi đầu, chưa xác nhận tối ưu). Grayscale giữ quai liền hơn ở ảnh so sánh, HSV lọc dải nền tốt hơn; chỉ đánh giá trực quan, chưa có IoU/FPS. Final sau Open+Close đã liền thân, còn dải trắng đáy. ROI nếu không cắt vật thể hoặc chọn contour lớn nhất khi nhiễu tách rời; nếu nhiễu nối vật thể thì cần xử lý khác. Không suy ra tọa độ gắp 3D từ mask 2D.
- Baseline đề xuất, không phải pipeline paper: camera → ROI nếu cần → blur nếu cần → threshold Gray/HSV → morphology → contour. Có thể dùng Median sau mask; thử từng tham số và đối chiếu ảnh gốc. Đã giới thiệu findContours(...,RETR_EXTERNAL,CHAIN_APPROX_SIMPLE), chọn max theo contourArea khi có contour, drawContours; chưa kiểm chứng thực nghiệm contour.

## ArUco 2D
- DICT_4X4_50: 50 ID (0–49), 4×4 bit dữ liệu, viền đen; giữ khoảng trắng quanh mã.
- API OpenCV đã dùng: getPredefinedDictionary, generateImageMarker, DetectorParameters, ArucoDetector, detectMarkers, drawDetectedMarkers.
- corners chứa bốn điểm mỗi marker; ids=None khi không tìm thấy. points=corners[0].reshape(4,2); center=points.mean(axis=0); u,v=map(int,np.rint(center)). Trung bình bốn đỉnh là xấp xỉ tâm chiếu khi phối cảnh mạnh; giao hai đường chéo cho tâm chiếu của hình vuông phẳng trong mô hình lý tưởng. Khi nhiều marker, ghép corners và ids theo cùng index.
- axis=0 thu gọn hàng, giữ cột u,v; axis=1 thu gọn cột.
- l=np.linalg.norm(points[1]-points[0]) là độ dài cạnh ảnh (pixel).

## Hình học camera — bổ trợ, CHƯA kiểm chứng thực nghiệm 3D
- Camera Pinhole lý tưởng: Z=fL/l từ tam giác đồng dạng nếu cạnh vật thể nằm song song mặt phẳng ảnh và dùng tiêu cự pixel tương ứng (hoặc fx=fy), bỏ qua méo. L đo cạnh mã thật không gồm viền trắng, Z cùng đơn vị L. Đây không phải công thức được trình bày trong paper.
- Tổng quát u=fx*X/Z+cx, v=fy*Y/Z+cy; một pixel là một tia, không đủ xác định 3D khi thiếu độ sâu hoặc hình học đã biết.
- K=[[fx,0,cx],[0,fy,cy],[0,0,1]]; cần hiệu chuẩn webcam thật. Không lấy chiều rộng ảnh/800 px giả định làm kết quả đo chính xác.
- solvePnP(objectPoints,imagePoints,K,distCoeffs) trả rvec (Rodrigues, không phải Euler), tvec (đơn vị theo objectPoints). IPPE_SQUARE cần thứ tự điểm chuẩn. R=cv2.Rodrigues(rvec)[0]; normal=R[:,2] là trục +Z marker trong camera, hướng pháp tuyến tùy quy ước. Marker phẳng và pose có thể mơ hồ, cần kiểm chứng.

## Liên hệ paper (rotipbot.pdf)
- IV-A tr.4–5: ước lượng pose marker bằng tối thiểu hóa reprojection error; depth quanh góc để fit mặt phẳng, hiệu chỉnh hướng và tịnh tiến theo độ sâu tâm. Công thức (1), dạng ký hiệu thông dụng: T_W^T=T_W^E T_E^C T_C^M T_M^T; W=world/base, E=end-effector, C=camera, M=marker, T=target. T_M^T đặt sao cho đường nối ngón song song phân giác góc vật thể. solvePnP là cách triển khai bước pose, không khẳng định tác giả gọi đúng hàm API này.
- IV-B tr.5–6: căn pháp tuyến z đầu kẹp n1 với pháp tuyến tiếp xúc n2. Rodrigues (2),(3): R=I+sin(theta)A+(1-cos(theta))A^2; theta=acos(n1·n2) với vector đơn vị; trục từ tích có hướng cần chuẩn hóa khi lập trình, xử lý song song/ngược chiều. Đây là phép hiệu chỉnh, không phải công thức tự tìm pháp tuyến.
- (4)–(6) tr.6: pixel → tia chuẩn hóa [(u-cx)/fx,(v-cy)/fy,1] → giao bề mặt ngón hình bán cầu/trụ để khôi phục điểm tiếp xúc; DeepLab v3+ phân vùng tiếp xúc, RANSAC fit mặt phẳng điểm 3D → pháp tuyến.
- V-B1 tr.8: pháp tuyến marker trong world là cột 3 ma trận xoay đã chuyển hệ; không đồng nhất normal camera với normal world.
- Phương trình mặt phẳng ax+by+cz+d=0, n=[a,b,c]; hướng dấu cần chọn nhất quán, chuẩn hóa trước so sánh góc. Chỉ là kiến thức nền tảng/triển khai khi học RANSAC.

## Chưa làm
Hiệu chuẩn thực, pose 3D, hand-eye, RANSAC, AI và tích hợp UR3/ESP32 chưa có xác nhận hoàn thành. Bảo toàn code webcam 2D làm baseline.
