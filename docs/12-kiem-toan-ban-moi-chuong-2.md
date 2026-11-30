# Kiểm toán Logic Giải đố & Tư duy ngược: Bản mới Chương 2

- Dự án: Quạ Đen: Sáu Vụ Án Sài Gòn 1998 (`LTW-Game`)
- Phạm vi: worktree `scan_project_codebase`, chỉ đọc, không sửa code
- Nguồn đọc: `frontend/js/game2.js`, `frontend/game2.html`, `frontend/js/ux-common.js`, `backend/db/seed.sql`, `backend/db/migrate-v2.sql`, `backend/api/index.php`, `docs/00-cot-truyen.md`, `docs/03-csdl.md`
- Ghi chú nguồn: worktree không có `docs/00-cot-truyen.md`, đã đọc bản chuẩn ở `D:/Kaiyo/Project/LTW-Game/docs/00-cot-truyen.md`
- Trạng thái: chỉ đọc, chưa sửa file nào

## Phần 1. Bảng so sánh chuỗi phụ thuộc: cốt truyện vs code thật

Chuỗi client bắt buộc: 2.1 -> 2.2 -> 2.3 -> 2.4 -> {2.5 hoặc 2.6} -> 2.7 -> kết chương. Client khóa chặt, phải giải đủ 7/7 mới gọi `finishChapter2` (`game2.js:1124`, `1131`).
Chuỗi server: `solve` chỉ kiểm `ma_vat_pham_can` (`index.php:593-599`), không kiểm thứ tự hay tiền đề. `save` nhận `cau_do_da_giai` từ client (`index.php:284-293`). `leaderboard` POST nhận `thoi_gian_hoan_thanh` từ client, không xác minh hoàn thành (`index.php:355-383`).

| Cái đo | Điều kiện đúng cốt truyện | Điều kiện thực tế trong code | Khoảng hở / nhận xét |
| :--- | :--- | :--- | :--- |
| 2.1 | Đầu chương, đối chiếu vé G7 + số 24/02 + số độ ghế | `ticketDesk`/`seatMap` -> `openPuzzle21`, kiểm `24/02` + `G7` (`game2.js:462`, `553`) | Không |
| 2.2 | Sau 2.1, cầm đèn pin soi khe G7 | `seatG7` -> `openPuzzle22`, bắt `selected === "flashlight"` (`577`), kiểm `G7` (`628`) | Server chỉ kiểm có flashlight trong TUI_DO |
| 2.3 | Sau 2.2, lấy mẩu phim lắp vào máy | `projector` -> `openPuzzle23`, bắt `selected === "film"` (`650`), kiểm `x` + `cw` (`729`) | Server chỉ kiểm có film |
| 2.4 | Sau 2.3, quay tay đều đọc 3 khung | `projector` -> `openPuzzle24`, không kiểm đáp án, chỉ kiểm tần số trong vách (`785-816`) | Không |
| 2.5 | Sau 2.4, đèn pin + ấm nước, chọn tấm 1962 | `posterRack` bắt `p24Done` (`1224`); `openPuzzle25` bắt flashlight (`831`) + `gotKettle` (`837`); kiểm `1962` (`912`) | Server chỉ kiểm flashlight |
| 2.6 | Sau 2.4, nối 4 dây loa theo hình | `speakerLeft` bắt `p24Done` (`1205`); `openPuzzle26`, khớp hình (`1017`) | Không |
| 2.7 | Sau 2.5 + 2.6, đưa 2 bằng chứng | `ongTu` bắt `p25Done && p26Done` (`1241`); `openPuzzle27`, `ev1` ticket + `ev2` key (`1105-1115`) | Server chỉ kiểm roomkey; thưởng là page2 |
| Nhánh phụ | 12:10 nếu chưa xong | `tickClock` kích hoạt `>=730 && !p27Done` (`115`) | 7 câu x 10 = 700 (11:40), không bao giờ chạm 730 khi chơi sạch |
| Đồng hành | 10:30 đến 12:10 | `clockMin = 630`, +10 mỗi câu, +5 mỗi lần sai (`113-120`) | Thiếu đồng hồ tổng 09:00 11/03 trong title (`game2.html:385`) |
| Save/Load | Lại không mất đồ đã dùng | `qdSave`/`qdLoad` (`1368`, `1390`); túi đồ dựng lại từ cờ (`1412-1415`) | Mất `gotKettle`, `saw1975`, `nhanhPhu`, `overtimeDone`; đồng hồ làm lại `630 + cnt*10` (`1407`) |

3 mẹo xoáy riêng:

1. Cúp điện không cầm đèn pin: ghế G7 (2.2) không thể ở trạng thái này, vì 2.2 bắt buộc làm trước 2.3/2.4 (cần film để lắp máy). Tách áp phích (2.5) bắt buộc `selected === "flashlight"` (`game2.js:831`), không cầm đèn không vào được.
2. Chưa chiếu phim 35mm: không thể tách áp phích (`posterRack` bắt `p24Done`, `1224`) hay nối dây loa (`speakerLeft` bắt `p24Done`, `1205`). Chỉ vào Kho trước được để lấy ấm nước và nói chuyện với ông Tư.
3. Thiếu bằng chứng ở ông Tư: không bị kẹt, chỉ bị từ chối và chọn tiếp. Đủ 1/2 bằng chứng thì báo "Cần thêm 1 bằng chứng nữa" (`1107`, `1110`); chọn sai áp phích 1975 bị +5 phút (`1112`). Nắp hộp phim không nằm trong danh sách bằng chứng, không dùng để đối chấu được.

## Phần 2. Lỗ hổng theo nhóm

### Nhóm A: Nghiêm trọng (phá mạch / chặn dịch vụ)

1. **Server không kiểm tiền đề lẫn thứ tự (Sequence-break phía server):** `solve` chỉ đối chiếu `dap_an` và `ma_vat_pham_can` (`index.php:593-599`). Không có yêu cầu 2.1 trước 2.2, không có 2.4 trước 2.5/2.6, không có 2.5+2.6 trước 2.7. Client thì khóa chặt 7/7, nhưng server nhận 7 lệnh `solve` tùy ý. `save` ghi nhận `cau_do_da_giai` client tự biểu (`284-293`); `leaderboard` POST không đòi `ma_luu`, không đòi số câu giải, không đòi `da_hoan_thanh`, và nhận thời gian từ client (`355-383`). Kết quả: điểm Bảng xếp hạng có thể bị gian lận bằng API, thời gian tối thiểu 1 giây.
2. **`migrate-v2.sql` thiếu 2 cột mà chính nó có mô tả:** dòng đầu ghi "Role Admin, Lượt gợi ý (nạp gợi ý), và bảng DANH_GIA" (`migrate-v2.sql:2`), nhưng file chỉ `CREATE TABLE DANH_GIA` (`5-14`). Không có `ALTER TABLE NGUOI_CHOI` để thêm `vai_tro`, `luot_goi_y`. `schema.sql:5-11` và `seed.sql` cũng không có 2 cột này. `index.php` lại đọc 2 cột này ở `login` (`182`), `me` (`648`), `use_hint` (`673-679`), `topup_hints` (`698-702`), `admin_overview` (`753`), `admin_action` (`783-789`). Tạ DB mới từ schema + seed + migrate-v2 sẽ lỗi "Unknown column" và trả 500 ở `login`, kết quả không đăng nhập được, quản trị không dùng được, gợi ý về chế độ khách. Frontend cũng đòi 2 cột này thật: `auth.html:144-145`, `leaderboard.html`, `ux-common.js:423`, `511`.
3. **Ghi nhận mở rộng ảnh hưởng logic chơi:** `luot_goi_y` điều khiển đúng lượt gợi ý (ux-common trừ 1 lượt mỗi lần bấm Gợi ý, `ux-common.js:481-524`); nếu cột thiếu, ngườời chơi đăng nhập vẫn bị về đếm lượt trên `localStorage` khi chưa đăng nhập, server không ghi nhận. `vai_tro` chỉ về quyền admin, không ảnh hưởng giải đố. `DANH_GIA` chỉ là feedback. Ngoài ra `docs/03-csdl.md:5` vẫn ghi 11 bảng / 16 khóa ngoại, sau khi thêm `DANH_GIA` là 12 bảng / 17 khóa ngoại, và tài liệu không có `vai_tro`, `luot_goi_y`; `docs/04-api.md` không có `me`, `use_hint`, `topup_hints`, `feedback`, `admin_overview`, `admin_action`.

### Nhóm B: Trung bình (Logic & Continuity)

4. **Đồng hành không bao giờ tới 12:10 khi chơi sạch:** 7 câu x 10 phút = 70, `630 + 70 = 700` (11:40). Ngưỡng nhánh phụ là 730 (`game2.js:115`). Nhánh phụ chỉ xuất hiện nếu làm sai ít nhất 10 lần (+50 phút) trước khi giải xong 2.7. Hạn 12:10 và "đồng hồ không chạy theo thời gian thật" bị biến thành cờ dùng, nhánh phụ thành tùy chọn phát.
5. **Save/Load mất trạng thái và làm dư đồng hồ:** `qdLoad` (`1390-1426`) không khôi phục `gotKettle`, `saw1975`, `nhanhPhu`, `overtimeDone`. `S.clockMin = 630 + cnt*10` (`1407`) xóa mọi lần phạt hành, có thể vừa quên đồng hồ vừa vượt qua nhánh phụ sau khi tải. Tải bản lưu đã hoàn thành dẫn đến `S.ended = true` (`1410`) nhưng không còn chỗ nào gọi lại `finishChapter2`, ngườời chơi bị kẹt ở màn hình chơi với mục tiêu 7/7.
6. **`serverSolve` không truyền `ma_luu`:** `game2.js:316` gọi `QD.solve(maCauDo, dapAn)`, bỏ trường `maLuu` mà `api.js:155-159` hỗ trợ. Do hai quả: `solve` không ghi `TIEN_DO_CAU_DO`, không trả `ma_vat_pham_thuong`. Riêng page2 (`ma_vat_pham = 3`) có `ma_do_vat = NULL` nên `pickup` trả 403 (`index.php:537-539`), túi đồ server không bao giờ có Trang sổ 2. Ngoài ra `serverSolve` bỏ qua `correct = false` và lỗi 403, vẫn đánh dấu giải xong và đóng modal.
7. **Xử lý nút Gợi ý bị ghi đè, hai bộ đếm đếm khác nhau:** `game2.js:1331-1336` đăng ký trước, nhưng `ux-common.js:481-524` đăng ký sau với `capture = true` và `stopImmediatePropagation`. Kết quả `currentHint` (`game2.js:1322-1330`) thành code chết, `S.hintsUsed` vẫn tăng trong khi ux-common trừ lượt trên server hoặc `localStorage`. `SHORT_HINTS[2]` (`ux-common.js:65-73`) khớp 7 câu, nhưng chỉ số theo `[n/7]` (`492-497`) lệch khi làm 2.6 trước 2.5.
8. **Luật "dùng sai vật phẩm +5 phút" không đồng bộ:** kịch bản ghi dùng sai vật phẩm hoặc quay lại phòng cũ nhiều lần thì +5. Code: `wrongItemPenalty` (`game2.js:121-126`) không được gọi lần nào; `ux-common.js:351-386` chỉ chặn bằng thông báo, không trừ đồng hồ. Nhưng `game2.html:1171` lại báo ngườời chơi "dùng sai vật phẩm đồng hồ nhảy thêm 5 phút". Quy tắc quay phòng cũ cũng không có trong code.
9. **`VALID_ITEM_USES` tạo tường vô hình khi đang cầm đồ:** `ux-common.js:13-41` chỉ liệt kê hotspot nhận vật phẩm. Khi đã chọn bất kỳ món nào, mọi hotspot khác (ticketDesk, seatMap, tuDesk, lobbyPoster, ongTu khi chưa sẵn sàng, các cửa) bị chặn bằng "Sai vật phẩm" (`363-373`). Ví dụ phải bỏ chọn đèn pin mới bấm được `tuDesk` lấy ấm nước, đúng ngược lại với yêu cầu của `openPuzzle25`. Không khóa cứng, nhưng là tường vô hình và làm chậm tiến độ.
10. **Vật phẩm thoại không tồn tại thật:** thoại 2.3 nói "Đèn pin quay về ánh đang cầm đây" trong khi ngườời chơi có thể chưa từng chọn đèn (`game2.js:66`); thoại 2.2 nhắc "cuốn sổ bìa đen" nhưng không có vật phẩm nào (`58`); objective 2.5 và `tuDesk` nói đã lấy "ấm nước + khăn mồng" (`265`, `1234-1235`) nhưng không có vật phẩm trong túi đồ, chỉ có cờ `gotKettle`.
11. **Blackout lệch phòng và lệch thời điểm:** `syncSceneVisuals` chỉ bắt mất ba đèn khi `S.blackout && S.room !== "A"` (`game2.js:445`), nên Sảnh rạp vẫn sáng sau khi cả rạp cúp điện, trong khi kịch bản ghi An đi bằng đèn pin. Thoại 2.1 giữ nguyên "(10:30)" khi phát lại từ Sổ & Thoại ở giờ bất kỳ (`45`). Nhánh phụ chỉ một nút "thu dọn ghế" (`1058-1064`), kịch bản ghi một đoạn thoại cộng thêm một lần dọn ghế.

### Nhóm C: Nhỏ (UX & Dead branch)

12. **Code chết:** `wrongItemPenalty` (`121-126`), `S.ended` (chỉ gán ở `1132`, không đọc), `ENTRY_X.A` (`38`), `currentHint` (`1322-1330`), nhánh xử lý bàn phím WASD/E của `game2.js` (`1304-1314`) bị `ux-common.js` chặn ở `capture` (`233-247`).
13. **Tải bản lưu hoàn thành là nhánh chết:** không có đường mở lại `endOverlay`, không gọi lại `finishChapter2`, ngườời chơi phải bấm Chơi lại.
14. **`SHORT_HINTS` cũng chỉ số ở 7/7:** khi đã giải đủ 7 câu, bấm Gợi ý vẫn trả gợi ý câu 2.7 (`ux-common.js:496-497`).
15. **Frontend hardcode, DB Chương 2 không được tiêu thụ:** `game2.js` không gọi `chapter`; `MANH_MOI`, `DO_VAT`, `PHONG` của Chương 2 trong `seed.sql:185-242` chỉ là dữ liệu trang trí. Nội dung manh mối trong seed chủ yếu là lời đáp án (ví dụ `seed.sql:240` nói thẳng "chọn đúng bản in năm 1962"). Nếu sau này frontend gọi `chapter`, lỗ này sẽ lộ đáp án qua API.
16. **Khóa màn hình và hotspot:** tất cả hotspot khớp tọa độ vẽ (`game2.html:674-678`, `909-913`, `1089-1092`); không có hotspot tạm thời bị `taken` ở Chương 2 nên không có nhánh chết do thiếu dòng.
17. **End screen hardcode:** `game2.html:1204` ghi cố định "7 Câu đố Chương 2", không đọc `solvedCount()`.

## Phần 3. Đề xuất gói vá kín (giữ nguyên ERD đã chốt)

Tất cả chỉ đề xuất, chưa sửa code. Ưu tiên theo 3 gói dưới, để duyệt từng gói trước khi vào code.

**Gói 1 (đường, ít nhất nhất): chặn chuỗi phụ thuộc phía server và Bảng xếp hạng.**
- `solve`: thêm kiểm tra tiền đề theo `thu_tu` câu đố, ít nhất yêu cầu 2.1 -> 2.2 -> 2.3 -> 2.4 trước 2.5/2.6, và 2.5 + 2.6 trước 2.7.
- `leaderboard` POST: đòi `ma_luu` đã `da_hoan_thanh = 1` và có đủ 7 câu tiền đó của chương, hoặc chỉ ghi điểm khi `solve` được gọi đúng thứ tự.
- Client: truyền `ma_luu` vào `QD.solve` ở `serverSolve` (`game2.js:312-323`).
- Hạn chế: chỉ server chấp nhận tiến độ hợp lệ mới ghi điểm.

**Gói 2 (đường): chặn đầu gọi và đồng bộ Save/Load.**
- Thêm `vai_tro VARCHAR(20) NOT NULL DEFAULT 'player'` và `luot_goi_y INT NOT NULL DEFAULT 3` vào `NGUOI_CHOI`: sửa `schema.sql` cho bản cài mới, và trong `migrate-v2.sql` dùng `ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro ..., ADD COLUMN luot_goi_y ...;` chuẩn MySQL hoặc kiểm tra `INFORMATION_SCHEMA.COLUMNS` trước. Không dùng `ADD COLUMN IF NOT EXISTS` (MySQL không hỗ trợ).
- Cập nhật `docs/03-csdl.md` (12 bảng / 17 khóa ngoại, 2 cột mới, bảng DANH_GIA) và `docs/04-api.md` (các action mới).
- `qdLoad`: khôi phục `gotKettle`, `saw1975`, `nhanhPhu`, `overtimeDone`, `clockMin` thực. Vì `LUU_GAME` chỉ có `thoi_gian_choi` và `so_goi_y_da_dung`, không có cột cho đồng hồ truyện hay nhánh phụ, nên lưu các trường phụ này vào `localStorage` gắn theo `ma_luu` (ví dụ khóa `qd_clock_<ma_luu>`); tải bản lưu `da_hoan_thanh` thì mở lại `endOverlay` thay vì kết ở màn hình chơi.

**Gói 3 (UX & hoàn thiện): gợi ý, đồng hồ, tường vô hình.**
- Chọn một trình xử lý duy nhất cho nút Gợi ý, hoặc bỏ `stopImmediatePropagation` của `ux-common.js` và gọi `currentHint` của `game2.js`; đồng bộ một bộ đếm.
- `SHORT_HINTS` chuyển từ chỉ số `[n/7]` sang ánh xạ theo câu chưa giải đầu tiên (dùng `currentHint`).
- Mở rộng `VALID_ITEM_USES` hoặc cho phép hotspot có truyền thông khi đang cầm đồ, chỉ chặn khi hotspot đó thực sự yêu cầu vật phẩm khác.
- Thống nhất luật +5 phút: hoặc gọi `wrongItemPenalty` khi dùng sai vật phẩm, hoặc sửa dòng `game2.html:1171` cho khớp code.
- Xem lại ngưỡng nhánh phụ: hoặc tăng thời gian lên (ví dụ +10 mỗi câu và ngưỡng 715-720) để nhánh phụ có thể xảy ra, hoặc chấp nhận kết thúc 11:40 và bỏ hướng "hết giờ".
- Thêm đồng hồ tổng 09:00 11/03 nếu muốn giữ đúng kịch bản.
- Sửa thoại 2.3 cho không giả định An đang cầm đèn; thêm vật phẩm ấm nước + khăn mồng hoặc bỏ cụm "lấy ấm nước + khăn" ở objective 2.5; làm đầy đủ nhánh phụ.

**Trình tự đề xuất duyệt:** Gói 1 trước (phá mạch), rồi Gói 2 (chặn đầu gọi), rồi Gói 3 (UX). Không đổi ERD, không thêm bảng mới.
