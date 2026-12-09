/* Nội dung bài học; giữ nguyên ID khi bổ sung bài mới. */
const BUILTIN = [
  {
    "id": "b01",
    "number": 1,
    "phase": 1,
    "title": "Ubuntu, Python và ảnh số",
    "summary": "Thiết lập môi trường, đọc ảnh, phân biệt pixel và tọa độ robot.",
    "duration": "120 phút",
    "topics": [
      "Môi trường ảo .venv và requirements.txt",
      "Ảnh số, BGR, shape, dtype",
      "Đọc ảnh và camera bằng OpenCV",
      "Tọa độ pixel (u, v) và hệ tọa độ robot"
    ],
    "reference": "Lộ trình RoTipBot UR3, mục 2.1 (trang 3); bài báo RoTipBot, mục III và IV-A (trang 3–5). Bài khởi động bổ sung trước Camera Calibration.",
    "notes": [
      [
        "Môi trường ảo",
        "Mỗi dự án có thể có bộ thư viện riêng. Tạo một lần bằng python3 -m venv .venv; kích hoạt trong terminal bằng source .venv/bin/activate. Kiểm tra which python3. Khi di chuyển dự án, nên tạo lại venv."
      ],
      [
        "Quản lý thư viện",
        "python -m pip freeze > requirements.txt lưu danh sách gói và phiên bản; python -m pip install -r requirements.txt cài lại theo danh sách. Không lưu code trong .venv."
      ],
      [
        "Ảnh số",
        "Ảnh màu OpenCV thường có shape (H, W, 3), dtype uint8. Tọa độ hình học (u,v) tương ứng img[v,u]; BGR có thứ tự xanh dương, xanh lá, đỏ."
      ],
      [
        "Tọa độ robot",
        "Pixel chỉ cho biết vị trí trên ảnh, không cung cấp duy nhất tọa độ 3D. Cần nội tham số camera và thông tin hình học (độ sâu, mặt phẳng đã biết hoặc marker kích thước biết trước), rồi biến đổi Camera → TCP → Base."
      ],
      [
        "Camera",
        "VideoCapture mở camera; read trả về ret và frame. Kiểm tra trạng thái trước khi xử lý; giải phóng camera sau khi dùng."
      ]
    ],
    "quiz": [
      {
        "q": "Ảnh có shape (720, 1280, 3). Truy cập pixel u=500, v=200 như thế nào?",
        "options": [
          "img[500, 200]",
          "img[200, 500]",
          "img[1280, 720]",
          "img[720, 1280]"
        ],
        "answer": 1,
        "explain": "NumPy dùng hàng trước, cột sau: img[v, u]."
      },
      {
        "q": "Phát hiện góc giấy tại pixel (320, 240). Có thể gửi trực tiếp cho UR3 để đến đúng vị trí không?",
        "options": [
          "Có, nếu ảnh sắc nét",
          "Có, vì ảnh có tâm",
          "Không, cần xác định tọa độ thực và biến đổi hệ trục",
          "Không, vì Python không điều khiển robot được"
        ],
        "answer": 2,
        "explain": "Ảnh sắc nét không cung cấp độ sâu hoặc phép biến đổi camera–robot. Một pixel có thể tương ứng nhiều điểm trên cùng tia chiếu."
      },
      {
        "q": "Xóa requirements.txt nhưng .venv vẫn còn và hoạt động đúng. OpenCV có mất không?",
        "options": [
          "Có",
          "Không",
          "Chỉ mất NumPy",
          "Chỉ mất sau khi tắt máy"
        ],
        "answer": 1,
        "explain": "requirements.txt chỉ là danh sách gói, không chứa thư viện thực tế."
      },
      {
        "q": "Lệnh nào lưu lại danh sách phiên bản thư viện sau khi cài thêm SciPy?",
        "options": [
          "python -m pip list",
          "python -m pip install scipy",
          "python -m pip freeze > requirements.txt",
          "python -m pip install -r requirements.txt"
        ],
        "answer": 2,
        "explain": "freeze in danh sách gói/phiên bản; > ghi đầu ra vào file."
      },
      {
        "q": "BGR nào biểu diễn màu đỏ thuần trong ảnh uint8?",
        "options": [
          "(255,0,0)",
          "(0,255,0)",
          "(0,0,255)",
          "(255,255,255)"
        ],
        "answer": 2,
        "explain": "Kênh đỏ đứng cuối trong BGR."
      },
      {
        "q": "Lệnh which python3 trả về /usr/bin/python3 dù đã thấy (.venv). Điều này có nghĩa gì?",
        "options": [
          "Môi trường ảo chắc chắn đúng",
          "Python đang trỏ về hệ thống; cần kiểm tra PATH và môi trường",
          "OpenCV bị hỏng",
          "Phải cài lại Ubuntu"
        ],
        "answer": 1,
        "explain": "Dấu nhắc (.venv) không chứng minh interpreter đúng. Đường dẫn dự án sau khi di chuyển có thể bị lỗi."
      },
      {
        "q": "cv2.resize(img, (640, 480)) tạo ảnh kích thước nào?",
        "options": [
          "Cao 640, rộng 480",
          "Rộng 640, cao 480",
          "640 kênh, 480 pixel",
          "Không xác định được"
        ],
        "answer": 1,
        "explain": "resize nhận (width,height), ngược thứ tự hai chiều đầu của shape."
      },
      {
        "q": "Nếu ret từ cap.read() là False, nên làm gì?",
        "options": [
          "Tiếp tục xử lý frame như bình thường",
          "Gửi tọa độ cuối cho robot",
          "Không xử lý frame đó, xử lý lỗi hoặc thoát an toàn",
          "Đổi BGR thành RGB ngay"
        ],
        "answer": 2,
        "explain": "Không thể giả định frame hợp lệ. Với robot, dữ liệu lỗi không được dùng để phát lệnh chuyển động."
      }
    ],
    "written": [
      {
        "id": "w1",
        "title": "Vì sao pixel không phải tọa độ robot?",
        "prompt": "Giải thích vì sao ảnh sắc nét vẫn không đủ để đưa UR3 tới góc tờ giấy. Nêu hai loại thông tin cần bổ sung.",
        "hint": "Hãy nghĩ đến khoảng cách từ camera đến giấy, và vị trí camera so với robot.",
        "solution": "Một pixel xác định hướng tia nhìn sau hiệu chuẩn, không tự xác định khoảng cách dọc tia. Cần thông tin hình học (độ sâu, mặt phẳng đã biết hoặc marker kích thước đã biết) và nội tham số camera để xác định điểm 3D. Sau đó cần phép biến đổi camera → hệ Base của UR3.",
        "rubric": [
          "Phân biệt pixel và tọa độ 3D",
          "Nêu thông tin độ sâu hoặc hình học tương đương",
          "Nêu hiệu chuẩn/chuyển hệ tọa độ"
        ]
      },
      {
        "id": "w2",
        "title": "Khôi phục dự án trên máy khác",
        "prompt": "Bạn gửi src, data và requirements.txt cho bạn cùng nhóm, không gửi .venv. Viết ba lệnh tạo, kích hoạt và khôi phục môi trường từ thư mục dự án; giải thích từng lệnh.",
        "hint": "Nhớ venv, source và pip install -r.",
        "solution": "python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install -r requirements.txt\n\nLệnh 1 tạo môi trường mới; lệnh 2 ưu tiên Python của môi trường trong Terminal; lệnh 3 cài các gói từ danh sách. Cần phiên bản Python/hệ điều hành tương thích.",
        "rubric": [
          "Tạo đúng môi trường",
          "Kích hoạt đúng",
          "Cài từ requirements.txt"
        ]
      }
    ],
    "coding": [
      {
        "id": "c1",
        "title": "Đọc và phân tích ảnh",
        "file": "src/01_read_image.py",
        "input": "data/paper.jpg (ảnh JPEG thật)",
        "output": "In shape, dtype, kích thước, BGR tại tâm; hiển thị ảnh có chấm đỏ; lưu ảnh xám.",
        "steps": [
          "Đọc ảnh và kiểm tra ảnh hợp lệ.",
          "Lấy H,W,C; tính tâm u,v bằng //; in BGR trước khi vẽ.",
          "Tạo ảnh xám; vẽ chấm đỏ trên bản sao ảnh gốc.",
          "Hiển thị hai ảnh và lưu outputs/paper_gray.jpg."
        ],
        "hint": "cv2.imread, img.shape, img[v,u], cv2.cvtColor, img.copy, cv2.circle, cv2.imwrite.",
        "starter": "import cv2\n\n# TODO: đọc ảnh từ data/paper.jpg\n# TODO: kiểm tra và phân tích ảnh\n# TODO: vẽ tâm và lưu ảnh xám\n",
        "solution": "import cv2\nfrom pathlib import Path\n\nimg = cv2.imread(\"data/paper.jpg\")\nif img is None:\n    raise FileNotFoundError(\"Khong doc duoc anh\")\nh, w, c = img.shape\nu, v = w // 2, h // 2\nprint(\"Shape:\", img.shape, \"dtype:\", img.dtype)\nprint(\"W,H,C:\", w, h, c, \"BGR:\", img[v, u])\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\nmarked = img.copy()\ncv2.circle(marked, (u, v), 5, (0, 0, 255), -1)\nPath(\"outputs\").mkdir(exist_ok=True)\nif not cv2.imwrite(\"outputs/paper_gray.jpg\", gray):\n    raise IOError(\"Khong luu duoc anh\")\ncv2.imshow(\"Marked\", marked)\ncv2.imshow(\"Gray\", gray)\ncv2.waitKey(0)\ncv2.destroyAllWindows()",
        "explain": "imread mặc định đọc ảnh màu BGR; None nghĩa là đọc thất bại. shape trả về cao, rộng, kênh; // chọn một pixel ở giữa. img[v,u] lấy giá trị theo hàng, cột. cvtColor tạo ảnh xám trước khi vẽ; copy giữ nguyên ảnh gốc; circle nhận (u,v), bán kính 5 px, màu đỏ BGR, -1 tô kín. mkdir tạo thư mục nếu chưa có; imwrite trả trạng thái. waitKey(0) đợi phím; destroyAllWindows đóng cửa sổ.",
        "rubric": [
          "Kiểm tra ảnh hợp lệ",
          "Không đảo u/v, lấy màu trước khi vẽ",
          "Tạo ảnh xám và lưu đúng đường dẫn",
          "Hiển thị đúng và đóng cửa sổ"
        ]
      },
      {
        "id": "c2",
        "title": "Camera thời gian thực",
        "file": "src/02_camera.py",
        "input": "Webcam laptop hoặc USB, chỉ số camera thử nghiệm 0",
        "output": "Cửa sổ video liên tục; nhấn q để thoát; không xử lý frame lỗi.",
        "steps": [
          "Mở camera và kiểm tra isOpened().",
          "Dùng vòng lặp đọc ret, frame; kiểm tra ret.",
          "Hiển thị frame và thoát khi nhấn q.",
          "Giải phóng tài nguyên kể cả khi có lỗi."
        ],
        "hint": "cv2.VideoCapture, cap.isOpened, cap.read, while True, cv2.waitKey(1), ord, try/finally.",
        "starter": "import cv2\n\ncap = cv2.VideoCapture(0)\n# TODO: kiểm tra camera\n# TODO: đọc và hiển thị từng frame\n# TODO: thoát và giải phóng\n",
        "solution": "import cv2\n\ncap = cv2.VideoCapture(0)\ntry:\n    if not cap.isOpened():\n        raise RuntimeError(\"Khong mo duoc camera\")\n    while True:\n        ret, frame = cap.read()\n        if not ret or frame is None:\n            print(\"Khong doc duoc frame\")\n            break\n        cv2.imshow(\"Camera\", frame)\n        if cv2.waitKey(1) & 0xFF == ord(\"q\"):\n            break\nfinally:\n    cap.release()\n    cv2.destroyAllWindows()",
        "explain": "VideoCapture(0) thử mở thiết bị mặc định. isOpened kiểm tra mở thành công. read trả cờ trạng thái và ảnh; chỉ hiển thị ảnh hợp lệ. waitKey(1) xử lý sự kiện cửa sổ và phím, không bảo đảm FPS; & 0xFF lấy byte thấp của mã phím. ord(\"q\") là mã ký tự q. finally bảo đảm gọi release và đóng cửa sổ khi thoát.",
        "rubric": [
          "Kiểm tra mở camera",
          "Kiểm tra ret trước khi xử lý",
          "Thoát bằng q",
          "Giải phóng tài nguyên"
        ]
      },
      {
        "id": "c3",
        "title": "Bài mở rộng – ROI và tọa độ",
        "file": "src/03_roi.py",
        "input": "data/paper.jpg",
        "output": "Cắt vùng trung tâm từ 1/4 đến 3/4 mỗi chiều; in shape ROI và tọa độ gốc ROI; lưu ảnh.",
        "steps": [
          "Lấy H,W từ shape.",
          "Tính u0,u1,v0,v1 từ kích thước ảnh.",
          "Dùng lát cắt NumPy theo hàng/cột.",
          "Lưu outputs/paper_roi.jpg; giải thích cách đổi một pixel ROI về pixel ảnh gốc."
        ],
        "hint": "img[v0:v1, u0:u1]; chỉ số kết thúc không được bao gồm.",
        "starter": "import cv2\n\nimg = cv2.imread(\"data/paper.jpg\")\n# TODO: kiểm tra ảnh\n# TODO: tính giới hạn ROI và cắt\n",
        "solution": "import cv2\nfrom pathlib import Path\n\nimg = cv2.imread(\"data/paper.jpg\")\nif img is None:\n    raise FileNotFoundError(\"Khong doc duoc anh\")\nh, w = img.shape[:2]\nu0, u1 = w // 4, 3 * w // 4\nv0, v1 = h // 4, 3 * h // 4\nroi = img[v0:v1, u0:u1]\nif roi.size == 0:\n    raise ValueError(\"ROI rong\")\nprint(\"ROI:\", roi.shape, \"Goc:\", (u0, v0))\nPath(\"outputs\").mkdir(exist_ok=True)\nif not cv2.imwrite(\"outputs/paper_roi.jpg\", roi):\n    raise IOError(\"Khong luu duoc ROI\")",
        "explain": "shape[:2] lấy chiều cao và rộng. Slicing lấy hàng v0:v1 trước và cột u0:u1 sau; giới hạn cuối bị loại. Pixel (u_roi,v_roi) trong ROI có tọa độ ảnh gốc (u_roi+u0,v_roi+v0). Bước này hữu ích khi cắt vùng depth quanh marker sau này.",
        "rubric": [
          "Tính đúng giới hạn",
          "Cắt đúng thứ tự hàng/cột",
          "Lưu ảnh và hiểu offset ROI"
        ]
      }
    ]
  },
  {
    "id": "b02",
    "number": 2,
    "phase": 1,
    "title": "ArUco Marker – nhận diện và định vị 2D",
    "summary": "Tạo mã, nhận diện ID và bốn góc, tính tâm pixel và thử nghiệm webcam phục vụ UR3.",
    "duration": "Thực hành chuẩn bị báo cáo",
    "topics": [
      "Tạo marker với DICT_4X4_50",
      "Nhận diện bằng ArucoDetector",
      "Tọa độ bốn góc và tâm gần đúng",
      "Nhận diện thời gian thực và giới hạn định vị 2D"
    ],
    "reference": "Buổi 2: thực hành ArUco; liên hệ Vision-Guided Grasp Pose Estimation trong RoTipBot. Bài tập chuẩn bị, chưa xác nhận đã thực nghiệm.",
    "notes": [
      [
        "Dictionary và ID",
        "DICT_4X4_50 có 50 mã, mỗi mã chứa 4×4 bit thông tin, không tính viền đen. Bộ mã tạo và nhận diện phải tương thích. Thêm viền trắng để dễ tách marker khỏi nền."
      ],
      [
        "Đầu ra detectMarkers",
        "corners chứa bốn điểm ảnh của mỗi marker; ids chứa ID tương ứng; rejected chứa ứng viên bị loại. ids là None khi không tìm được marker."
      ],
      [
        "Tâm marker",
        "reshape(4,2) biến dữ liệu góc thành bốn hàng (u,v). np.mean(points,axis=0) tính trung bình từng cột. Đây là tâm gần đúng; khi nghiêng mạnh, giao điểm hai đường chéo phù hợp hơn."
      ],
      [
        "Liên hệ UR3",
        "Tọa độ pixel chưa phải tọa độ robot. Cần hiệu chuẩn camera, hình học hoặc độ sâu, và phép biến đổi từ hệ camera sang hệ robot. Chưa gửi lệnh chuyển động cho UR3."
      ],
      [
        "Thực nghiệm",
        "Thử góc nhìn, khoảng cách và ánh sáng; ghi số lần nhận diện thành công trên tổng số lần thử. Chỉ báo cáo kết quả thực tế."
      ]
    ],
    "quiz": [
      {
        "q": "DICT_4X4_50 có ý nghĩa gì?",
        "options": [
          "50 bit cho một marker",
          "50 marker khác nhau, mỗi marker có 4×4 bit dữ liệu",
          "Ảnh 50×50 pixel",
          "4 camera và 50 frame"
        ],
        "answer": 1,
        "explain": "4×4 là số ô thông tin, 50 là số mã trong bộ."
      },
      {
        "q": "Tại sao thêm viền trắng quanh marker?",
        "options": [
          "Tạo thêm ID",
          "Tăng độ sâu",
          "Giúp phân biệt biên đen với nền",
          "Đổi hệ tọa độ"
        ],
        "answer": 2,
        "explain": "Viền trắng giúp tách đường bao marker khi nhận diện."
      },
      {
        "q": "Khi không phát hiện marker, ids thường là gì?",
        "options": [
          "0",
          "None",
          "-1",
          "Một ảnh RGB"
        ],
        "answer": 1,
        "explain": "Kiểm tra ids is not None trước khi xử lý."
      },
      {
        "q": "Muốn lấy tọa độ bốn góc của marker đầu tiên thành mảng 4×2?",
        "options": [
          "corners[0].reshape(4,2)",
          "ids.reshape(4,2)",
          "corners[4]",
          "np.mean(ids)"
        ],
        "answer": 0,
        "explain": "corners[0] chứa dữ liệu của marker thứ nhất."
      },
      {
        "q": "np.mean(points, axis=0) với points có shape (4,2) trả về gì?",
        "options": [
          "4 giá trị",
          "Một số duy nhất",
          "Hai giá trị trung bình u và v",
          "8 giá trị"
        ],
        "answer": 2,
        "explain": "Trung bình theo chiều hàng, giữ lại hai cột."
      },
      {
        "q": "Đối tượng detector nên khởi tạo ở đâu khi đọc webcam?",
        "options": [
          "Mỗi lần đọc pixel",
          "Bên ngoài vòng lặp đọc frame",
          "Sau khi đóng camera",
          "Không cần khởi tạo"
        ],
        "answer": 1,
        "explain": "Tái sử dụng detector tránh khởi tạo lại trong mỗi frame."
      },
      {
        "q": "Nếu marker đi xa nhưng vẫn ở chính giữa ảnh, điều gì có thể xảy ra?",
        "options": [
          "Tâm pixel giữ nguyên nhưng độ sâu thay đổi",
          "Cả hai tọa độ luôn giữ nguyên",
          "ID chắc chắn đổi",
          "Camera biết tọa độ UR3 ngay"
        ],
        "answer": 0,
        "explain": "Một tia nhìn có thể chứa nhiều điểm với độ sâu khác nhau."
      },
      {
        "q": "Muốn dùng marker để robot đến đúng vị trí cần gì nữa?",
        "options": [
          "Chỉ tăng độ phân giải",
          "Chỉ tăng FPS",
          "Chỉ đổi ID",
          "Hiệu chuẩn, ước lượng hình học 3D và chuyển hệ tọa độ"
        ],
        "answer": 3,
        "explain": "Phải xác định vị trí trong hệ camera rồi chuyển sang hệ robot."
      }
    ],
    "written": [
      {
        "id": "w1",
        "title": "Từ pixel đến robot",
        "prompt": "Camera nhận diện tâm marker (320,240). Giải thích vì sao chưa thể gửi trực tiếp cặp số này cho UR3 và nêu các bước tiếp theo.",
        "hint": "Đơn vị pixel khác đơn vị mét; nghĩ đến tia nhìn và hai hệ tọa độ.",
        "solution": "Tọa độ pixel chỉ biểu diễn vị trí trên ảnh. Cần nội tham số và méo camera, thông tin hình học/độ sâu (ví dụ marker có kích thước đã biết và solvePnP), sau đó phép biến đổi camera sang hệ robot. Cần kiểm chứng độ chính xác và an toàn trước khi điều khiển.",
        "rubric": [
          "Phân biệt 2D và 3D",
          "Nêu hiệu chuẩn và hình học",
          "Nêu chuyển hệ tọa độ"
        ]
      },
      {
        "id": "w2",
        "title": "Thiết kế khảo sát nhận diện",
        "prompt": "Lập kế hoạch khảo sát ảnh hưởng của góc nhìn và khoảng cách. Nêu cách đo tỷ lệ nhận diện thành công và cách giữ điều kiện khác ổn định.",
        "hint": "Đổi từng yếu tố, giữ ánh sáng và camera cố định; thử lặp lại.",
        "solution": "Chọn vài khoảng cách và góc, giữ nguyên kích thước marker, camera, độ phân giải và ánh sáng khi đổi từng yếu tố. Mỗi điều kiện thử cùng số lần độc lập; tỷ lệ = số lần phát hiện đúng ID / tổng số lần × 100%. Ghi cả thất bại, không tự đặt số liệu.",
        "rubric": [
          "Có biến khảo sát và biến kiểm soát",
          "Có số lần thử và công thức tỷ lệ",
          "Có kế hoạch ghi kết quả thực tế"
        ]
      }
    ],
    "coding": [
      {
        "id": "c1",
        "title": "Tạo ArUco ID 10",
        "file": "src/03_generate_aruco.py",
        "input": "DICT_4X4_50, ID 10, cạnh 600 pixel",
        "output": "data/aruco_10.png có viền trắng 50 pixel mỗi phía",
        "steps": [
          "Lấy dictionary.",
          "Tạo ảnh marker.",
          "Thêm viền trắng và lưu ảnh."
        ],
        "hint": "getPredefinedDictionary, generateImageMarker, copyMakeBorder, imwrite.",
        "starter": "import cv2\n\n# TODO: chọn dictionary và tạo marker\n# TODO: thêm viền trắng và lưu\n",
        "solution": "import cv2\nfrom pathlib import Path\n\ndictionary = cv2.aruco.getPredefinedDictionary(cv2.aruco.DICT_4X4_50)\nmarker = cv2.aruco.generateImageMarker(dictionary, 10, 600)\nmarker = cv2.copyMakeBorder(marker, 50, 50, 50, 50, cv2.BORDER_CONSTANT, value=255)\nPath('data').mkdir(exist_ok=True)\nif not cv2.imwrite('data/aruco_10.png', marker):\n    raise IOError('Khong luu duoc anh')\n",
        "explain": "ID 10 thuộc dải 0–49; generateImageMarker tạo mã 600×600, thêm viền 50 mỗi phía cho ảnh 700×700.",
        "rubric": [
          "Đúng dictionary và ID",
          "Đúng kích thước và viền",
          "Lưu được ảnh"
        ]
      },
      {
        "id": "c2",
        "title": "Nhận diện ảnh tĩnh và tính tâm",
        "file": "src/04_detect_aruco.py",
        "input": "data/aruco_10.png",
        "output": "ID, bốn góc, tâm pixel; khung và chấm đỏ hiển thị trên ảnh",
        "steps": [
          "Đọc ảnh, kiểm tra None.",
          "Tạo detector rồi nhận diện.",
          "Tính tâm và vẽ khung cho mỗi marker."
        ],
        "hint": "Dùng zip(corners, ids.flatten()) khi ids khác None; mean(axis=0).",
        "starter": "import cv2\nimport numpy as np\n\n# TODO: đọc ảnh, detector, nhận diện\n# TODO: tính tâm và hiển thị\n",
        "solution": "import cv2\nimport numpy as np\n\nimg = cv2.imread('data/aruco_10.png')\nif img is None:\n    raise FileNotFoundError('Khong doc duoc anh')\ndictionary = cv2.aruco.getPredefinedDictionary(cv2.aruco.DICT_4X4_50)\ndetector = cv2.aruco.ArucoDetector(dictionary, cv2.aruco.DetectorParameters())\ncorners, ids, rejected = detector.detectMarkers(img)\nif ids is not None:\n    cv2.aruco.drawDetectedMarkers(img, corners, ids)\n    for c, marker_id in zip(corners, ids.flatten()):\n        points = c.reshape(4, 2)\n        center = np.mean(points, axis=0)\n        u, v = map(int, np.rint(center))\n        print(marker_id, points, center)\n        cv2.circle(img, (u, v), 5, (0, 0, 255), -1)\nelse:\n    print('Khong tim thay marker')\ncv2.imshow('ArUco', img)\ncv2.waitKey(0)\ncv2.destroyAllWindows()\n",
        "explain": "Kiểm tra ảnh trước khi nhận diện. zip ghép mỗi marker với đúng ID; giữ center dạng số thực để in, chỉ làm tròn khi vẽ.",
        "rubric": [
          "Kiểm tra ảnh và ids",
          "Tính đúng tâm theo cột",
          "Hiển thị khung, ID và tâm"
        ]
      },
      {
        "id": "c3",
        "title": "Nhận diện bằng webcam",
        "file": "src/05_aruco_realtime.py",
        "input": "Webcam và marker tạo ở bài 1",
        "output": "Khung, ID và tâm pixel cập nhật theo frame; q để thoát",
        "steps": [
          "Mở camera và khởi tạo detector ngoài vòng lặp.",
          "Đọc frame và xử lý nếu hợp lệ.",
          "Hiển thị kết quả, thoát bằng q và giải phóng camera."
        ],
        "hint": "VideoCapture(0), cap.read(), detectMarkers(frame), waitKey(1).",
        "starter": "import cv2\nimport numpy as np\n\n# TODO: khởi tạo camera và detector\n# TODO: vòng lặp đọc frame\n# TODO: giải phóng camera\n",
        "solution": "import cv2\nimport numpy as np\n\ncap = cv2.VideoCapture(0)\nif not cap.isOpened():\n    cap.release()\n    raise RuntimeError('Khong mo duoc camera')\ndictionary = cv2.aruco.getPredefinedDictionary(cv2.aruco.DICT_4X4_50)\ndetector = cv2.aruco.ArucoDetector(dictionary, cv2.aruco.DetectorParameters())\ntry:\n    while True:\n        ok, frame = cap.read()\n        if not ok:\n            break\n        corners, ids, rejected = detector.detectMarkers(frame)\n        if ids is not None:\n            cv2.aruco.drawDetectedMarkers(frame, corners, ids)\n            for c, marker_id in zip(corners, ids.flatten()):\n                u, v = map(int, np.rint(c.reshape(4, 2).mean(axis=0)))\n                cv2.circle(frame, (u, v), 5, (0, 0, 255), -1)\n                cv2.putText(frame, f'{marker_id}: ({u}, {v})', (u, max(15, v-10)), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 1)\n        cv2.imshow('RoTipBot - ArUco', frame)\n        if cv2.waitKey(1) & 0xFF == ord('q'):\n            break\nfinally:\n    cap.release()\n    cv2.destroyAllWindows()\n",
        "explain": "Detector dùng lại qua các frame. Không giả định luôn có marker. finally giải phóng camera khi kết thúc hoặc lỗi. Đầu ra vẫn là pixel, không điều khiển robot.",
        "rubric": [
          "Kiểm tra camera và frame",
          "Detector nằm ngoài vòng lặp",
          "Vẽ ID và tâm",
          "Thoát và giải phóng camera"
        ]
      }
    ]
  },
  {
    "id": "b03",
    "number": 3,
    "phase": 1,
    "title": "Tiền xử lý ảnh – tổng ôn mục 1.1",
    "summary": "Ôn không gian màu, ROI/resize, phân ngưỡng, Trackbar, lọc nhiễu và Morphology qua bài toán tách nền vật liệu mỏng.",
    "duration": "Ôn tập và thực hành",
    "topics": [
      "BGR/Grayscale/HSV",
      "ROI và Resize",
      "Threshold, inRange, mask/result",
      "Trackbar và phím q",
      "Gaussian/Median",
      "Erosion/Dilation/Opening/Closing"
    ],
    "reference": "Kế hoạch học phần mềm, mục 1.1. Baseline OpenCV đề xuất cho RoTipBot; không phải pipeline nguyên bản trong bài báo.",
    "notes": [
      [
        "Thứ tự kích thước",
        "shape=(H,W,C), ảnh xám (H,W); ROI=img[y:y+h,x:x+w]; resize(img,(w,h)). Tọa độ ROI cộng offset để về ảnh gốc."
      ],
      [
        "HSV và mask",
        "HSV 8-bit thông thường H=0..179, S,V=0..255. imshow trực tiếp HSV cho màu sai; inRange kiểm tra cả ba kênh, gồm hai biên. Result giữ pixel BGR nơi mask khác 0."
      ],
      [
        "Trackbar",
        "Tạo thanh trượt một lần, đọc vị trí và tính mask trong vòng lặp. Callback lambda x: None khi dùng polling."
      ],
      [
        "Lọc nhiễu",
        "Gaussian là trung bình có trọng số, Median là trung vị. Cả hai đọc vùng lân cận từ ảnh đầu vào và ghi giá trị mới tại tâm."
      ],
      [
        "Morphology",
        "Kernel khác 0 chọn phần tử. Erosion=min, Dilation=max, Opening=Erosion→Dilation, Closing=Dilation→Erosion. Kernel lớn làm mất chi tiết."
      ],
      [
        "Đánh giá",
        "Chọn ngưỡng trên ảnh thật, thử từng tham số. Mask đủ tốt để tìm contour không có nghĩa đã chính xác tuyệt đối; chưa suy ra pose 3D từ 2D."
      ]
    ],
    "quiz": [
      {
        "q": "Ảnh BGR 640×480 chuyển sang xám có shape nào?",
        "options": [
          "(640,480)",
          "(480,640)",
          "(480,640,3)",
          "(640,480,1)"
        ],
        "answer": 1,
        "explain": "NumPy lưu hàng trước cột, ảnh xám chỉ có hai chiều."
      },
      {
        "q": "ROI img[80:230,50:150] từ ảnh màu đủ lớn có shape gì?",
        "options": [
          "(100,150,3)",
          "(150,100,3)",
          "(230,150,3)",
          "(150,100)"
        ],
        "answer": 1,
        "explain": "H=230−80=150, W=150−50=100."
      },
      {
        "q": "cv2.resize(img,(300,200)) tạo ảnh màu có shape gì?",
        "options": [
          "(300,200,3)",
          "(200,300)",
          "(200,300,3)",
          "Không đổi"
        ],
        "answer": 2,
        "explain": "resize nhận (W,H), shape trả (H,W,C)."
      },
      {
        "q": "inRange với lower=[0,0,120], upper=[179,60,255], pixel HSV=[90,60,120] cho gì?",
        "options": [
          "0",
          "60",
          "120",
          "255"
        ],
        "answer": 3,
        "explain": "Cả ba kênh nằm trong khoảng, bao gồm hai biên."
      },
      {
        "q": "Mask bằng 0 thì bitwise_and(img,img,mask=mask) trả pixel nào ở vị trí đó?",
        "options": [
          "Pixel gốc",
          "(0,0,0)",
          "(255,255,255)",
          "Pixel HSV"
        ],
        "answer": 1,
        "explain": "Ảnh kết quả mới có pixel đen ở vùng không được mask chọn."
      },
      {
        "q": "Với 8 pixel bằng 20 và một pixel 255 tại góc của cửa sổ 3×3, Gaussian kernel [1,2,1;2,4,2;1,2,1]/16 cho giá trị tâm xấp xỉ bao nhiêu?",
        "options": [
          "20",
          "255",
          "35",
          "79"
        ],
        "answer": 2,
        "explain": "(20×15+255)/16=34.6875, làm tròn 35."
      },
      {
        "q": "Vẫn cửa sổ ở câu trên, Median cho giá trị tâm bao nhiêu?",
        "options": [
          "20",
          "35",
          "255",
          "0"
        ],
        "answer": 0,
        "explain": "Giá trị thứ 5 sau sắp xếp là 20, không phụ thuộc vị trí điểm 255 trong cửa sổ."
      },
      {
        "q": "Ghép phép toán nào để xóa đốm trắng rồi lấp lỗ đen nhỏ?",
        "options": [
          "Closing rồi Erosion",
          "Opening rồi Closing",
          "Dilation hai lần",
          "Erosion hai lần"
        ],
        "answer": 1,
        "explain": "Opening xóa đốm trắng nhỏ, Closing lấp lỗ/khe đen nhỏ. Cần chọn kernel phù hợp."
      }
    ],
    "written": [
      {
        "id": "w1",
        "title": "Debug quai túi bị mất",
        "prompt": "Mask HSV bị mất một phần quai túi trắng trong vùng tối; nền nâu vẫn đen. Nêu cách kiểm tra H/S/V, thứ tự thử tham số và giới hạn của Closing.",
        "hint": "Kiểm tra pixel gốc; giữ các tham số khác cố định; không coi V_min là nguyên nhân đã đo nếu chưa có số liệu.",
        "solution": "Lấy mẫu HSV trên quai bị mất, thân túi và nền. So với lower/upper; H không giới hạn khi lọc trắng, thử giảm V_min nếu vùng tối dưới ngưỡng, tăng S_max nếu vượt ngưỡng S. Mỗi lần đổi một tham số, so mask và ảnh gốc. Closing chỉ nối khe/lấp lỗ nhỏ; không tái tạo chính xác phần lớn bị mất, kernel lớn có thể nối nhầm nền.",
        "rubric": [
          "Kiểm tra pixel thật",
          "Thay đổi từng tham số",
          "Nêu giới hạn morphology"
        ]
      },
      {
        "id": "w2",
        "title": "So sánh hai baseline",
        "prompt": "Lập kế hoạch so sánh Grayscale và HSV trên túi nilon dưới vài điều kiện ánh sáng, gồm tiêu chí đánh giá hình dạng và tốc độ.",
        "hint": "Cùng ảnh, cùng ROI và hậu xử lý; nếu có mask gán nhãn thì dùng IoU.",
        "solution": "Dùng cùng tập ảnh và cùng vùng quan sát, thử nhiều mức sáng và nếp gấp. Ghi bộ ngưỡng, kiểm tra mất quai/nhiễu nền; nếu có mask chuẩn đo IoU = giao/hợp. Đo thời gian xử lý nhiều lần cùng máy và kích thước ảnh. Báo cáo kết quả thật, chưa kết luận HSV luôn hơn Gray.",
        "rubric": [
          "Điều kiện so sánh công bằng",
          "Tiêu chí chất lượng",
          "Đo tốc độ và không bịa kết quả"
        ]
      }
    ],
    "coding": [
      {
        "id": "c1",
        "title": "ROI, ảnh xám và Resize",
        "file": "src/review_roi.py",
        "input": "test.jpg rộng ít nhất 350, cao ít nhất 280 pixel",
        "output": "ROI màu (200,300,3), ảnh xám (200,300), ảnh resize (100,150)",
        "steps": [
          "Đọc ảnh, kiểm tra kích thước.",
          "Cắt ROI từ (50,80), rộng 300 cao 200.",
          "Chuyển xám, resize 150×100, in shape."
        ],
        "hint": "y trước x khi slicing; resize nhận (width,height).",
        "starter": "import cv2\n\n# TODO: đọc ảnh, ROI, grayscale, resize\n",
        "solution": "import cv2\nimg = cv2.imread('test.jpg')\nif img is None or img.shape[0] < 280 or img.shape[1] < 350:\n    raise ValueError('Anh khong hop le hoac qua nho')\nroi = img[80:280, 50:350].copy()\ngray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)\nsmall = cv2.resize(gray, (150, 100), interpolation=cv2.INTER_AREA)\nprint(roi.shape, gray.shape, small.shape)\ncv2.imshow('ROI', roi)\ncv2.imshow('Small', small)\nwhile cv2.waitKey(0) & 0xFF != ord('q'):\n    pass\ncv2.destroyAllWindows()\n",
        "explain": "Không thay đổi thứ tự H/W trong shape; waitKey(0) chờ phím trên ảnh tĩnh.",
        "rubric": [
          "ROI đúng kích thước",
          "Chuyển xám và resize đúng",
          "In shape, hiển thị và thoát q"
        ]
      },
      {
        "id": "c2",
        "title": "HSV Trackbar tìm ngưỡng",
        "file": "src/review_trackbar.py",
        "input": "test.jpg ảnh túi nilon",
        "output": "Mask và Result cập nhật khi kéo S_max, V_min; in ngưỡng khi thoát",
        "steps": [
          "Đọc ảnh, chuyển HSV một lần.",
          "Tạo hai trackbar, H giữ 0..179.",
          "Đọc ngưỡng và cập nhật mask/result trong loop."
        ],
        "hint": "createTrackbar ngoài loop, getTrackbarPos trong loop.",
        "starter": "import cv2\nimport numpy as np\n\n# TODO: HSV, trackbar, mask/result\n",
        "solution": "import cv2\nimport numpy as np\nimg = cv2.imread('test.jpg')\nif img is None:\n    raise FileNotFoundError('test.jpg')\nhsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)\ncv2.namedWindow('Controls')\ncv2.createTrackbar('S_max', 'Controls', 60, 255, lambda x: None)\ncv2.createTrackbar('V_min', 'Controls', 120, 255, lambda x: None)\nwhile True:\n    s = cv2.getTrackbarPos('S_max', 'Controls')\n    v = cv2.getTrackbarPos('V_min', 'Controls')\n    mask = cv2.inRange(hsv, np.array([0,0,v]), np.array([179,s,255]))\n    result = cv2.bitwise_and(img, img, mask=mask)\n    cv2.imshow('Mask', mask)\n    cv2.imshow('Result', result)\n    if cv2.waitKey(1) & 0xFF == ord('q'):\n        break\nprint('S_max:', s, 'V_min:', v)\ncv2.destroyAllWindows()\n",
        "explain": "Hai thanh trượt là đủ cho baseline lọc vật trắng; giá trị ban đầu chỉ là thử nghiệm.",
        "rubric": [
          "Tạo đúng trackbar",
          "Mask cập nhật theo ngưỡng",
          "Ghi bộ ngưỡng thực tế"
        ]
      },
      {
        "id": "c3",
        "title": "So sánh lọc nhiễu và Morphology",
        "file": "src/review_clean_mask.py",
        "input": "test.jpg và bộ ngưỡng HSV đã tìm",
        "output": "Mask, Median, Opening, Closing, Final và Result; so sánh kernel 3/5/7",
        "steps": [
          "Tạo mask từ HSV.",
          "Thử Median trên mask, Opening và Closing trên mask.",
          "Kết hợp Open→Close, thử kích thước kernel và nhận xét."
        ],
        "hint": "np.ones((k,k),np.uint8); morphologyEx; giữ cùng mask khi so sánh.",
        "starter": "import cv2\nimport numpy as np\n\n# TODO: mask và các phép xử lý\n",
        "solution": "import cv2\nimport numpy as np\nimg = cv2.imread('test.jpg')\nif img is None:\n    raise FileNotFoundError('test.jpg')\nhsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)\n# Thay bang nguong thuc nghiem\nmask = cv2.inRange(hsv, np.array([0,0,120]), np.array([179,60,255]))\nk = 3  # thu 5 va 7\nkernel = np.ones((k,k), np.uint8)\nmedian = cv2.medianBlur(mask, k)\nopening = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)\nclosing = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)\nfinal = cv2.morphologyEx(opening, cv2.MORPH_CLOSE, kernel)\nresult = cv2.bitwise_and(img,img,mask=final)\nfor name, image in [('Mask',mask),('Median',median),('Opening',opening),('Closing',closing),('Final',final),('Result',result)]:\n    cv2.imshow(name,image)\nwhile cv2.waitKey(0) & 0xFF != ord('q'):\n    pass\ncv2.destroyAllWindows()\n",
        "explain": "Median có thể lọc mask nhị phân mà vẫn giữ 0/255. So sánh cùng ảnh; chọn kernel nhỏ nhất đủ tốt, không giả định final luôn tối ưu.",
        "rubric": [
          "Mask đúng kiểu",
          "So sánh riêng và kết hợp",
          "Nhận xét mất chi tiết và nhiễu nền"
        ]
      }
    ]
  }
];
