# Báo cáo Kiểm toán Logic Giải đố & Tư duy ngược: Chương 4 (bản mới)

- Dự án: Quạ Đen: Sáu Vụ Án Sài Gòn 1998 (LTW-Game)
- Phạm vi: Chương 4 "Chuyến xe đò lúc nửa đêm", worktree scan_project_codebase
- Nguồn đối chiếu: frontend/js/game4.js, frontend/game4.html, frontend/js/ux-common.js, backend/db/seed.sql, backend/db/migrate-v2.sql, backend/api/index.php, docs/00-cot-truyen.md, docs/03-csdl.md
- Trạng thái: chỉ đọc và kiểm toán, chưa sửa code

## 0. Trả lời hai mẹo xoay riêng

1. Chưa soi bảng giờ mưa (4.1) hoặc chưa đối chiếu sổ vé (4.2) có lên xe số 7 mở hộp 3 chốt được không?
   - Chưa soi bảng giờ (4.1): ĐƯỢC. 4.1 không phải điều kiện của câu nào (`openPuzzle41` game4.js:259; `doorToYard` game4.js:759 chỉ cần `S.p42Done`).
   - Chưa đối chiếu sổ (4.2): KHÔNG. `doorToYard` (game4.js:759) chặn `!S.p42Done`; `inspectBus` (game4.js:419) chặn `selected !== "torch"`; torch chỉ nhận ở 4.2 (game4.js:409).
   - Kết luận: 4.2 là cổng bắt buộc, 4.1 là cổng tự do.
2. Xe số 9 (manh mối giả) có bẫy hộp lý hay bỏ qua luôn được?
   - Bỏ qua luôn được: bus9 không phải điều kiện của câu nào, không bắt buộc soi.
   - Soi thì đúng tinh thần bẫy: +5 phút (game4.js:425) và modal giải thích (game4.js:444).
   - Nhưng lập luận "sổ giờ cho thấy xe 9 không chạy đêm 26/02" (game4.js:444) không có dữ liệu thật: bảng giờ xe chỉ vẽ "Xe 09 · Cần Thơ · 23:00" (game4.js:287) và dòng ẩn của xe 07 (game4.js:292-293). Xem B7.

## 1. Bảng so sánh chuỗi phụ thuộc: cốt truyện vs code thực tế

| Câu | Điều kiện đúng cốt truyện | Client thực tế (game4.js) | Server thực tế (api/index.php) | Khoảng hở |
| :--- | :--- | :--- | :--- | :--- |
| 4.1 | Đầu chương, đọc bảng giờ | Không điều kiện (`openPuzzle41` 259) | Không kiểm tra | Bỏ qua hoàn toàn được |
| 4.2 | Đối chiếu sổ bán vé | Không điều kiện (`openPuzzle42` 343) | Không kiểm tra | Làm trước 4.1 được |
| 4.3 | Cần 4.2 (đèn pin) | Cần `selected === "torch"` (419) | `ma_vat_pham_can = 23` (593-599) | Server chặt hơn client |
| 4.4 | Cần 4.3 (đã lên xe) | Cần torch (462) + ở phòng C | `ma_vat_pham_can = 23` (593-599) | Không |
| 4.5 | Cần 4.4 | `!S.p44Done` (539) | Không kiểm tra (CAU_DO 32 cần NULL) | Server hở |
| 4.6 | Cần 4.5 | `!S.p45Done` (611) | Không kiểm tra (CAU_DO 33 cần NULL) | Server hở |
| 4.7 | Cần 4.6 | `!S.p46Done` (688) | Không kiểm tra (CAU_DO 34 cần NULL) | Server hở |

- Chuỗi thực tế phía client: 4.2 -> 4.3 -> 4.4 -> 4.5 -> 4.6 -> 4.7. Câu 4.1 và manh mối giả xe 9 là nhánh tuỳ chọn.
- Chuỗi thực tế phía server: 4.2 -> 4.3 -> 4.4 (do CAU_DO 30 và 31 có `ma_vat_pham_can = 23`). Ba câu 4.5, 4.6, 4.7 không có chuỗi tiền đề ở server.
- Server `solve` (api/index.php:566-640) chỉ kiểm `ma_vat_pham_can` (593-599) và đáp án (601). Không kiểm chuỗi cơ tiến đề, không kiểm phòng hay chương.
- Client chặn 4.5/4.6/4.7 bằng cờ cục bộ (539, 611, 688). Đây là chuỗi duy nhất giữ thứ tự 4.4 -> 4.7, nhưng 4.1 thì không có gì giữ.

## 2. Lỗ hổng theo nhóm

### Nhóm A: Nghiêm trọng (Sequence-break / Công bằng)

A1. **Câu 4.1 bỏ qua được hoàn toàn, vẫn qua chương và lên Bảng xếp hạng.**
- `openPuzzle41` (game4.js:259-341) không phải điều kiện của câu nào.
- `doorToYard` (game4.js:759) chỉ yêu cầu `S.p42Done`.
- `qdSave` ghi `cau_do_da_giai` theo cờ đã giải (game4.js:813) và `leaderboard` POST (game4.js:815) không yêu cầu đủ 7.
- Server `solve` không kiểm tra tiền đề.
- Hậu quả: hoàn thành 6/7 vẫn được tính hoàn thành, lên Bảng xếp hạng, màn kết vẫn ghi "7 Câu đố Chương 4" (game4.html:1025).

A2. **Nhánh phụ Mỹ Tho luôn kích hoạt, nhánh kết thường thành code chết.**
- `tickClock` (game4.js:89-96) đặt `S.nhanhPhu` khi `S.clockMin >= S.limitMin`.
- Sau 4.3: `S.clockMin = max(clock, 1435)`, `S.limitMin = 1455` (game4.js:450).
- 4.4 `tickClock(10)` (game4.js:531) -> 1445; 4.5 `tickClock(10)` (game4.js:600) -> 1455, đúng ngưỡng nên `nhanhPhu = true`.
- Không có đường nào giữ `clockMin < 1455` khi mở 4.7, nên `if(S.nhanhPhu && !S.overtimeDone)` (game4.js:689) luôn đúng.
- Hậu quả: modal Mỹ Tho (game4.js:690) luôn hiện; `S.overtimeDone` (game4.js:691) chỉ là cờ trang trí; kịch bản 02:00 tới Mỹ Tho và đồng hồ 05:00 không có trong code; nhánh "xuất bến đúng giờ" không tồn tại.
- Thêm: tại 4.5 xe đã "tới giờ xuất bến" (toast game4.js:93) nhưng An vẫn ở trong khoang giải 4.6, 4.7, mâu thuẫn thời gian.

A3. **Server không kiểm tra tiền đề 4.5 -> 4.6 -> 4.7.**
- CAU_DO 32, 33, 34 có `ma_vat_pham_can = NULL` (seed.sql:324-326).
- Gọi thẳng `solve` với `ma_cau_do = 34`, `dap_an = "ve xe,nhan hop"` vẫn trả `correct: true` và nhận thưởng 5 (Trang sổ 4) (api/index.php:601-639).
- Client chặn (game4.js:539, 611, 688) nhưng server mới là chỗ đối chiếu đáp án theo AGENTS.md. Khoảng hở này cho phép giải 4.7 mà bỏ 4.4, 4.5, 4.6 nếu gọi API hoặc sửa trạng thái client.

A4. **migrate-v2.sql thiếu cột mở rộng mà API đã dùng.**
- migrate-v2.sql (dòng 1-14) chỉ tạo bảng DANH_GIA. Không có `ALTER TABLE NGUOI_CHOI` để thêm `vai_tro` và `luot_goi_y`.
- schema.sql (5-11) cũng không có hai cột này.
- api/index.php đã truy vấn: login (182), me (648), use_hint (673, 679), topup_hints (698), can_la_admin (739), admin_overview (753), admin_action (783, 789).
- Nếu dựng DB mới từ schema.sql + seed.sql + migrate-v2.sql, login sẽ lỗi 500 (Unknown column), kéo theo mất lưu/tải/nạp gợi ý/admin. Nếu DB đang chạy đã thêm cột thủ công thì không lỗi. Cần chốt lại trước khi coi là vá lỗi.

### Nhóm B: Trung bình (Logic & Continuity)

B1. **Lưu rồi tải là mất đồng hồ và đổi kết thúc.**
- `qdLoad` (game4.js:817-827) không khôi phục `S.clockMin`, `S.limitMin`, `S.nhanhPhu`, `S.leaveCount`, `S.hintsUsed`.
- Sau tải, đồng hồ hiện lại 23:10 / 00:30 (1390/1470) dù đã giải tới 4.6; `nhanhPhu = false` nên 4.7 đi đường thường.
- Không tải thì cùng một tiến trình lại đi nhánh phụ. Cùng một save cho hai kết thúc khác nhau.

B2. **Tải game lấy bản lưu mới nhất toàn hệ thống, bỏ qua `ma_chuong`.**
- api `load` (api/index.php:311-343) chỉ đọc `$_GET['ma_luu']`, không lọc `ma_chuong`.
- `QD.loadGame(4)` (api.js:123-126) gửi `ma_chuong = 4` nhưng server bỏ qua.
- `qdLoad` (game4.js:819) chỉ kiểm `ma_chuong !== 4` rồi báo "Chưa có bản lưu Chương 4", dù bản lưu chương 4 còn nhưng mới nhất là chương khác.

B3. **Hai bộ đếm gợi ý chạy chồng, hint chi tiết bị ghi đè.**
- game4.js đăng ký `btnHint` (game4.js:790-800) trước; ux-common đăng ký capture (ux-common.js:481-524) sau (game4.html:1038-1039).
- Một lần bấm: `S.hintsUsed++` (game4.js:791) và `hintCount--` hoặc gọi `use_hint` (ux-common.js:509-523).
- `openCustomModal` (ux-common.js:436-444) ghi đè `#closeCard`, nên hint chi tiết chương 4 (game4.js:792-798) bị xóa, người chơi chỉ thấy `SHORT_HINTS[4]` (ux-common.js:84-92).
- Màn kết hiện `S.hintsUsed` (game4.html:1024), badge hiện `hintCount`, hai con số khác nhau cho cùng một nút.

B4. **Manh mối DB của chương 4 trống 7/7.**
- seed.sql không có dòng MANH_MOI nào cho ma_cau_do 13, 14, 30, 31, 32, 33, 34.
- api `chapter` (api/index.php:465-483) trả `manh_moi: []` cho cả 7 câu.
- game4.js không gọi `getChapter` nên không lỗi runtime, nhưng hệ thống manh mối và sổ ghi chép từ server thiếu hụt hoàn toàn chương 4.

B5. **Đồ vật chương 4 gán sai phòng.**
- seed.sql:74 đặt "Bang gio xe chay" (ma_do_vat 9) ở `ma_phong = 12` (Sân đỗ xe), trong khi CAU_DO 13 thuộc `ma_phong = 11` (seed.sql:314) và bảng giờ xe treo ở sảnh theo kịch bản.
- Phòng 11 và 13 không có DO_VAT nào; phòng 12 chỉ có bảng giờ xe. Ảnh hưởng dữ liệu `chapter` và admin.

B6. **Đáp án lộ trong đề bài; token thao tác ở frontend cần phân biệt.**
- 7/7 chuỗi gửi lên `solve` nằm trong game4.js: 335, 410, 453, 532, 601, 679, 741. Với câu đố thao tác trên UI (kéo cần, xếp hộp, chọn lượt), client buộc phải gửi một token kết quả thao tác để server đối chiếu, nên đây không phải lộ đáp án theo nghĩa cấm. Tuy nhiên token nên là mã thao tác trung tính, không nên là chuỗi đáp án tự nhiên để ngườời đọc mã nguồn khó đoán.
- Phần thực sự cần sửa là đề bài và gợi ý lộ đáp án: 4.2 vẽ sẵn vòng đỏ "Ghế 03 · Xe 07 *" và khung "MỸ THO" (game4.js:367-375); 4.5 ghi thẳng "Trái, Xuống, Phải" (game4.js:544); 4.6 ghi thẳng 3 mốc (game4.js:616); nút Gợi ý đưa toàn bộ đáp án (game4.js:792-798).
- Không có `console.log` lộ đáp án.

B7. **Manh mối giả xe 9 dẫn chứng không có thật.**
- Modal bus9 nói "sổ giờ cho thấy xe 9 không chạy đêm 26/02" (game4.js:444), nhưng bảng giờ xe không vẽ dòng nào về xe 9 ngày 26/02 (game4.js:286-293).
- Bấm bus9 không giới hạn số lần, mỗi lần `tickClock(5)` (game4.js:425) vô hạn, kể cả sau khi đã giải 4.3 (nhánh `num === 9` nằm trước nhánh `S.p43Done`, game4.js:424-449).

B8. **Câu 4.7 không kiểm túi đồ.**
- `openPuzzle47` (game4.js:686-754) chỉ kiểm `S.p46Done`, không kiểm `has("busticket")` hay `has("boxlabel")`.
- Lựa chọn "xe số 9" không bị khoá và mỗi lần bấm +5 phút (game4.js:738).
- Chuỗi thông thường vẫn đảm bảo nên mức độ thấp, nhưng khi kết hợp bản lưu dịch chuyển trạng thái thì khoảng hở xuất hiện.

### Nhóm C: Nhỏ (UX & Dead branch)

C1. **Gợi ý lệch câu khi giải không đúng thứ tự.**
- ux-common.js:492-497 tra `SHORT_HINTS[chap]` theo chỉ số `[X/7]` trong `#objectiveText`.
- game4.js:154-164 chọn mục tiêu theo chuỗi cố định `!S.p41Done` trước.
- Nếu bỏ 4.1 mà giải 4.2 trước, `[1/7]` vẫn trỏ gợi ý của câu 2 (đã giải). Làm 4.1 sau cùng cũng lệch tương tự.

C2. **`give()` gọi `pickup` cho vật phẩm không nhặt được.**
- `give` (game4.js:174) gọi `QD.pickup` cho mọi id; server từ chối `ma_do_vat IS NULL` (api/index.php:537-539).
- torch (23), boxlabel (24), page4 (5), medlabel (25) đều có `ma_do_vat NULL` (seed.sql:85, 304-306) nên bốn lần gọi thất bại, bị `.catch` bỏ qua.
- Hệ quả: medlabel không bao giờ vào `TUI_DO` (không câu đố nào thưởng 25), túi đồ máy chủ thiếu; `qdLoad` (game4.js:824) phải bù bằng cờ `p47Done`.

C3. **Cầm đồ vật không hợp lý bị chặn.**
- `VALID_ITEM_USES.driverNam = ["busticket", "boxlabel"]` (ux-common.js:34) nhưng `openPuzzle47` không dùng `selected`.
- `seatBox` không có trong `VALID_ITEM_USES`, nên cầm torch bấm ghế 03 bị chặn "Sai vật phẩm" (ux-common.js:362-373) dù vật lý vẫn hợp lý.

C4. **Nhánh phụ nói xe đã đi nhưng vẫn lên xuống được.**
- `exitBus` (game4.js:763-766) chặn lần thứ ba (`leaveCount > 2`) đúng kịch bản, nhưng sau khi modal Mỹ Tho nói xe đã lăn bánh (game4.js:690) người chơi vẫn ra vào sân đỗ xe được; `leaveCount` cũng không được khôi phục khi tải bản lưu.

C5. **Dữ liệu `PICKUP_ACTS` cho chương 4 gồm `ticketBooth` và `seatBox`** (ux-common.js:48): nhấn F gần quầy vé mở luôn 4.2, gần ghế 03 mở 4.5. Chấp nhận được nhưng F gần ghế 03 khi chưa giải 4.4 chỉ hiện thoại lỗi.

## 3. Đề xuất gói vá (giữ nguyên ERD đã chốt, chưa sửa code)

### Gói 1: Chặn sequence-break và khoá trạng thái
1. Thêm `S.p41Done` vào điều kiện `doorToYard` (game4.js:759) hoặc `inspectBus` (game4.js:419), buộc 4.1 làm trước khi ra sân. Hoặc nếu muốn 4.1 tuỳ chọn thì `qdSave` (game4.js:813) chỉ ghi `da_hoan_thanh` / chỉ POST leaderboard khi `solvedCount() === 7`.
2. Trong `qdSave` và `qdLoad`, thống nhất một hàm tính lại `S.clockMin`, `S.limitMin`, `S.nhanhPhu`, `S.leaveCount`, `S.hintsUsed` từ `thoi_gian_choi` hoặc lưu thêm vào payload (không đổi bảng).
3. Server `solve` (api/index.php:566-640): thêm kiểm tra chuỗi tiền đề theo `thu_tu` trong phòng, hoặc ghi rõ trong tài liệu là server chỉ kiểm vật phẩm cần và đáp án.

### Gói 2: Sửa đồng hồ và nhánh phụ
4. Chỉ kích hoạt `nhanhPhu` khi hộp đồ chưa mở (`!S.p45Done`) thay vì `!S.p47Done` (game4.js:91), hoặc nâng `limitMin` sau biến cố để nhánh thường đạt được.
5. Hoặc bỏ hẳn modal Mỹ Tho nếu không có nội dung, tránh code chết và mâu thuẫn thời gian.
6. Nếu giữ nhánh phụ: bổ sung thời gian 02:00 và 05:00, và cho `exitBus` thật sự khóa sau khi xe đi.

### Gói 3: Sửa gợi ý và đếm lượt
7. Bỏ một trong hai handler `btnHint` (game4.js:790 và ux-common.js:481), giữ một bộ đếm duy nhất; nếu giữ hint chi tiết của chương thì xóa hint chung của ux-common cho đúng chương.
8. Sửa `SHORT_HINTS` (ux-common.js:492-497) tra theo câu chưa giải thật thay vì chỉ số `[X/7]`, ví dụ dựa vào chuỗi cờ `p41Done...p47Done`.
9. Sửa `qdLoad` (game4.js:823) cho khớp `so_goi_y_da_dung` từ bản lưu.

### Gói 4: Dữ liệu và migration
10. Thêm MANH_MOI cho 7 câu chương 4 (13, 14, 30, 31, 32, 33, 34) trong seed.sql, để `chapter` API có manh mối.
11. Sửa `DO_VAT` ma_do_vat 9 về `ma_phong = 11`, và bổ sung DO_VAT cho phòng 12, 13 nếu cần dùng `chapter` API.
12. migrate-v2.sql: thêm `ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro VARCHAR(20) NOT NULL DEFAULT 'player'` và `ADD COLUMN luot_goi_y INT NOT NULL DEFAULT 3`, hoặc ghi rõ bước thêm cột bắt buộc. Đồng thời cập nhật docs/03-csdl.md (hiện ghi 11 bảng, 16 khóa ngoại) sau khi có ý của Ân, không tự đổi ERD.
13. Cho medlabel (25) thành `ma_vat_pham_thuong` của một câu đố, hoặc cho phép `pickup` với `ma_do_vat NULL` khi có cờ tiến độ, để túi đồ máy chủ đủ 5 vật phẩm chương 4.

### Gói 5: Công bằng và lộ đáp án
14. Bỏ vòng đỏ "Ghế 03" và khung "MỸ THO" trong đề bài 4.2 (game4.js:367-375), để người chơi tự đối chiếu.
15. Bỏ đáp án khỏi phần mô tả 4.5 (game4.js:544) và nút Gợi ý (game4.js:792-798), hoặc chuyển sang dạng gợi ý không lộ kết quả.
16. Thêm bước xác nhận dấu quạ trên xe 7 (modal nhỏ) để 4.3 có bằng chứng tích cực, hiện chỉ có bằng chứng tiêu cực ở xe 9.

### Ghi chú ERD
- docs/03-csdl.md vẫn ghi "11 bảng, 16 khóa ngoại" và không có bảng DANH_GIA, không có cột `vai_tro`, `luot_goi_y`. Bản mới đã thêm bảng DANH_GIA (migrate-v2.sql) và hai cột trên. Đề xuất cập nhật tài liệu sau khi Ân duyệt, không tự sửa ERD trong lần vá này.
