# Báo cáo đồ án: Phân công, Công cụ (kèm phiên bản) & Sơ đồ Use Case

Tài liệu hỗ trợ Nhóm 5 hoàn thiện báo cáo môn **Lập trình Website** cho game **Quạ Đen: Sáu Vụ Án Sài Gòn 1998**.

---

## 1. Công cụ, Ngôn ngữ & Phiên bản thực tế sử dụng

| Hạng mục | Công cụ / Công nghệ | Phiên bản chính xác | Vai trò trong đồ án |
| :--- | :--- | :--- | :--- |
| **Web Server** | Apache HTTP Server (Win64) | `2.4.69` | Phục vụ file tĩnh Frontend và chạy PHP Backend |
| **Backend** | PHP (ZTS Visual C++ 2019 x64) | `8.3.36` | Xây dựng REST API JSON (`backend/api/index.php`), xác thực session cookie, kiểm tra đáp án phía server |
| **Cơ sở dữ liệu** | MySQL Community Server (GPL) | `8.4.3` | Lưu trữ 12 bảng (`qua_den`): tài khoản, 6 chương, 20 phòng, 46 câu đố, tiến trình lưu game, bảng xếp hạng, đánh giá |
| **Môi trường Local** | Laragon (Windows) | Laragon Full | Quản lý dịch vụ Apache, MySQL và cơ sở dữ liệu HeidiSQL |
| **Frontend** | HTML5, CSS3, Vanilla JS (ES6+) | HTML5 / CSS3 / ES6+ | Giao diện Rusty Lake Noir + Liquid Glass, đồ họa SVG 20 phòng, hộp thoại Visual Novel, Web Audio API |
| **Kiểm tra cú pháp** | Node.js CLI (`node --check`) | `v24.22.1` | Kiểm tra lỗi cú pháp toàn bộ file JavaScript trước khi nộp |
| **Quản lý mã nguồn** | Git & GitHub | Git 2.x | Quản lý nhánh, Pull Request và phân chia công việc nhóm |

---

## 2. Sơ đồ Use Case tổng quan

```mermaid
flowchart LR
  Guest((Khách))
  Player((Người chơi))
  Admin((Quản trị viên))

  subgraph HeThong["Hệ thống Web Game Quạ Đen (Sài Gòn 1998)"]
    UC1["UC01: Xem trang chủ & chọn chương (1-6)"]
    UC2["UC02: Đăng ký / Đăng nhập / Đăng xuất"]
    UC3["UC03: Chơi game Point-and-Click (WASD/Mũi tên, E, F)"]
    UC4["UC04: Nhặt đồ, kết hợp vật phẩm & giải 46 câu đố"]
    UC5["UC05: Xem gợi ý ngắn & Nạp thêm lượt gợi ý (Demo)"]
    UC6["UC06: Lưu & Tải tiến trình game lên MySQL"]
    UC7["UC07: Xem & ghi điểm Bảng xếp hạng (Speedrun)"]
    UC8["UC08: Gửi đánh giá & khảo sát người dùng"]
    UC9["UC09: Quản lý tài khoản, phân quyền Admin & cấp gợi ý"]
    UC10["UC10: Kiểm duyệt BXH & kết quả khảo sát"]
  end

  Guest --> UC1
  Guest --> UC2
  Guest --> UC3
  Guest --> UC7
  Guest --> UC8

  Player --> UC1
  Player --> UC2
  Player --> UC3
  Player --> UC4
  Player --> UC5
  Player --> UC6
  Player --> UC7
  Player --> UC8

  Admin --> UC2
  Admin --> UC9
  Admin --> UC10
```

### Bảng đặc tả nhanh các nhóm Use Case chính
- **UC02 (Xác thực):** Mật khẩu băm bằng `password_hash`, kiểm tra bằng `password_verify`, duy trì đăng nhập bằng PHP Session Cookie (`credentials: "include"`).
- **UC04 (Giải đố an toàn):** Cột `dap_an` của bảng `CAU_DO` chỉ lưu trên MySQL và đối chiếu duy nhất ở endpoint `POST ?action=solve`, không bao giờ trả ra Frontend.
- **UC05 (Gợi ý & Nạp gợi ý Demo):** Mỗi tài khoản có sẵn 3 lượt gợi ý miễn phí (`NGUOI_CHOI.luot_goi_y`). Hết lượt có thể dùng giao diện nạp gói mô phỏng (`POST ?action=topup_hints`) cộng thêm 5 hoặc 15 lượt.
- **UC08 (Khảo sát người dùng):** Thu thập điểm sao (1–5), mức độ khó và nhận xét thực tế lưu vào bảng `DANH_GIA` (`GET/POST ?action=feedback`).
- **UC09–UC10 (Role Admin):** Kiểm tra cột `NGUOI_CHOI.vai_tro = 'admin'` ở phía server (`GET ?action=admin_overview`, `POST ?action=admin_action`) qua giao diện `frontend/admin.html`.

---

## 3. Phân công viết báo cáo cho Nhóm 5

| Phần báo cáo | Nội dung chính cần trình bày | Người phụ trách gợi ý |
| :--- | :--- | :--- |
| **Chương 1: Tổng quan đề tài** | Lý do chọn đề tài, mục tiêu, phạm vi (6 chương, 20 phòng, 46 câu đố), bảng công cụ & phiên bản (Mục 1) | Đặng Hoàng Ân |
| **Chương 2: Phân tích thiết kế hệ thống** | Sơ đồ Use Case, đặc tả Use Case, sơ đồ ERD 12 bảng (`docs/03-csdl.md` + bảng `DANH_GIA`), kiến trúc Client-Server REST API | Nguyễn Hoàng Anh |
| **Chương 3: Thiết kế giao diện & Kịch bản** | Bối cảnh Sài Gòn 1998, phong cách Rusty Lake Noir, cơ chế điều khiển (WASD/Mũi tên, E/F), hệ thống hội thoại Visual Novel & chống spoil gợi ý | Nguyễn Lưu Quỳnh Nghi |
| **Chương 4: Cài đặt & Kiểm thử** | Chụp ảnh màn hình Trang chủ, 6 chương game, BXH, Admin, Form khảo sát; bảng test case API (`solve`, `save`, `load`, `admin`) | Lê Nguyễn Nhật Đình |
| **Chương 5: Kết quả khảo sát & Kết luận** | Thống kê kết quả từ bảng `DANH_GIA` (điểm sao, độ khó), hạn chế và hướng phát triển | Cả nhóm tổng hợp |
