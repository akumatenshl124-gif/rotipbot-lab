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
  }
];
