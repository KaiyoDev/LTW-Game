# 12. Kiểm toán logic giải đố & tư duy ngược: Chương 1 (bản mới)

- Dự án: Quạ Đen: Sáu Vụ Án Sài Gòn 1998
- Phạm vi: worktree `scan_project_codebase`, chỉ đọc, không sửa code
- Đối chiếu: `docs/00-cot-truyen.md` (bản main), `docs/03-csdl.md`, `docs/04-api.md`, `backend/db/seed.sql`, `backend/db/migrate-v2.sql`, `backend/api/index.php`
- Lưu ý tên file: worktree không có `frontend/js/game1.js`, `frontend/game1.html`, `docs/00-cot-truyen.md`. Chương 1 thực tế nằm ở `frontend/js/game.js` (1671 dòng) và `frontend/game.html` (1720 dòng). Mọi số dòng dưới đây theo hai file này.
- Bản mới mở rộng: cột `vai_tro`, `luot_goi_y`, vai trò admin, bảng `DANH_GIA` (`migrate-v2.sql`).

## 0. Cảnh báo nhanh của bản mới

1. `schema.sql:5-11` tạo NGUOI_CHOI chỉ có 5 cột, không có `vai_tro`, `luot_goi_y`. `migrate-v2.sql:5-14` chỉ tạo bảng DANH_GIA. Không có lệnh ALTER TABLE nào trong repo. `index.php:182` (login) và `index.php:648` (me) lại select hai cột này. Cài mới từ schema + seed + migrate-v2 thì login ném PDOException và trả 500 "Loi may chu". Đây là lỗi chặn đăng nhập, không thuộc logic chơi.
2. Bảng DANH_GIA làm tổng bảng thành 12 và khóa ngoại 17, nhưng `docs/03-csdl.md:5` vẫn ghi 11 bảng, 16 khóa ngoại.
3. `index.php:354-383` cho phép POST leaderboard chỉ với `ma_chuong` hợp lệ, không đối chiếu `TIEN_DO_CAU_DO` hay lượt giải thật. Ghi điểm 1 giây là khả thi.

## Trả lời 3 méo xoay riêng

- Đường vợt 1.1 -> 1.4 -> 1.7 -> 1.8: CÓ bỏ qua 1.2, 1.3, 1.5, 1.6 và biến cố 09:10. `openPot` (`game.js:834`) không kiểm tra `photoDone`; `openTank` (`game.js:1303`) không kiểm tra `paperDone` hay `event0910`; `ACTIONS.window` (`game.js:1435`) chỉ cần `pipeDone`. Server cũng không kiểm tra tiền đề (`index.php:593-599`). Qua chương bằng 4/8 câu, `finishChapter` (`game.js:1409`) gọi `qdSave(true)` và ghi leaderboard (`game.js:1588`).
- Cầm hook lên sân thượng rồi khều 2 ống: KHÔNG bị chặn thật. `openTank` (`game.js:1308-1311`) chỉ in cảnh báo khi đang cầm hook, không khóa hành động; bỏ chọn hook, chọn mirror là vào modal. Bước kéo ống (`game.js:1338-1347`) không kiểm tra lại hook, kéo ống trái chỉ nhận "manh mối giả", không làm rơi hay hỏng. Cảnh "khều bừa làm rơi ống" ở `game.js:1309` là thoại mà không có trạng thái nào thi hành.
- Tờ giấy gấp tư trong hộp thiếc: BỊ MẤT. `ACTIONS.bed` (`game.js:1448-1465`) nhắc "cuộn băng ghi âm nhỏ và tờ giấy gấp tư" ở `game.js:1459` nhưng chỉ `addItem("tape")` ở `game.js:1456`. Tờ giấy thực tế nằm ở ngăn 6 tủ áo (`openWardrobe`, `game.js:1161-1208`), đúng seed nhưng ngược kịch bản 1.2 và 1.6 (`docs/00-cot-truyen.md:261`, `:301`).

## Phần 1: Chuỗi phụ thuộc cốt truyện vs điều kiện thực tế

| Câu | Điều kiện đúng cốt truyện | Điều kiện thực tế trong code | Khoảng hở |
| :--- | :--- | :--- | :--- |
| 1.1 | Mở chốt chữ L để ra hành lang, là điều kiện mở mọi tuyến đi | `openBolt` (`game.js:594`) không điều kiện; `solve(1)` không cần vật phẩm | Không hở, nhưng cửa sổ chặn kiểu tường vô hình (`game.js:1434-1440`) |
| 1.2 | Cần 1.1, lấy hook ở dây phơi, kéo hộp thiếc | `ACTIONS.bed` (`game.js:1448`) chỉ cần cầm hook; `solve(2)` chỉ kiểm tra TUI_DO có vật phẩm 9 (`index.php:593-599`) | Bỏ qua được; hook bị `removeItem` (`game.js:1455`) không giải thích; tờ giấy mất (`game.js:1459`) |
| 1.3 | Soi ảnh, manh mối cho 1.4 | `openPhoto` (`game.js:706`) không điều kiện; `solve(3)` không cần vật phẩm | Bỏ qua được; không chỗ nào kiểm tra `photoDone` |
| 1.4 | Cần 1.3 để đọc chữ "cây khát nước" và biết vạch 2 | `openPot` (`game.js:834`) không kiểm tra `photoDone`; `solve(4)` không cần vật phẩm | Hở nặng: giải ngay giây đầu; manh mối "vạch thứ hai" chỉ có trong DB (`seed.sql:134`), không hiện trong game |
| 1.5 | Cần 1.2 (có tape), nghe băng, đếm 6 tiếng chuông | `openTape` (`game.js:993`) đòi `S.tinOpen` và cầm tape; `solve(5)` không đòi vật phẩm | Client khóa bởi 1.2, server thì không; bỏ qua được |
| 1.6 | Cần 1.4 (dongkey) và 1.5 (biết ngăn 6) | `openWardrobe` (`game.js:1161`) đòi `S.tapeDone` và cầm dongkey; `solve(6)` chỉ đòi dongkey trong TUI_DO | Server cho nhặt dongkey trực tiếp qua `pickup` (`index.php:537-539`) rồi giải, bỏ qua 1.4 và 1.5 |
| 1.7 | Cần 1.1, 1.4 (mirror), 1.6 (biết bồn nước) và biến cố 09:10 | `openTank` (`game.js:1303`) chỉ đòi cầm mirror; `solve(7)` chỉ đòi mirror | Hở nặng: bỏ qua 1.6 và biến cố 09:10 |
| 1.8 | Cần 1.7 (Trang sổ 1) và biến cố 09:10 | `ACTIONS.window` (`game.js:1435`) chỉ đòi `pipeDone`; `solve(8)` không đòi vật phẩm | Hở nặng: mở người lạ dù 09:10 chưa xảy ra |

## Phần 2: Lỗ hổng theo nhóm

### Nhóm A: Nghiêm trọng (sequence-break, chặn)

A1. Sequence-break 4/8 câu qua màn: `openPot` (`game.js:834`) -> `openBolt` (`game.js:594`) -> `openTank` (`game.js:1303`) -> `ACTIONS.window` (`game.js:1435`) -> `finishChapter` (`game.js:1409`) -> leaderboard (`game.js:1588`). Bỏ 1.2, 1.3, 1.5, 1.6 và `S.event0910`, vẫn qua chương và lên bảng xếp hạng.
A2. Server chỉ kiểm tra vật phẩm, không kiểm tra tiền đề: `index.php:593-599` chỉ hỏi TUI_DO có `ma_vat_pham_can`. Gọi thẳng API `pickup` với `ma_vat_pham=10` (mirror) hay `1` (dongkey) là vượt được 1.4 và 1.6, vì `index.php:537-539` chỉ từ chối vật phẩm có `ma_do_vat` NULL.
A3. Fresh DB thiếu `vai_tro`, `luot_goi_y`: `schema.sql:5-11`, `migrate-v2.sql:5-14`, `index.php:182`, `index.php:648`. Login và `me` trả 500.
A4. Leaderboard không xác minh hoàn thành: `index.php:354-383` ghi điểm bất kỳ khi đã đăng nhập, không đọc `TIEN_DO_CAU_DO`. Kết hợp A1 cho lối gian lận tốc độ.

### Nhóm B: Trung bình (logic, continuity, công bằng)

B1. Tờ giấy gấp tư mất ở 1.2: `game.js:1459` nói có, `game.js:1456` chỉ thêm tape. Kịch bản 1.2 và 1.6 (`docs/00-cot-truyen.md:261`, `:301`) đòi tờ giấy từ hộp thiếc.
B2. 1.7 không cần 1.6 và 09:10: `openTank` (`game.js:1303-1317`) chỉ xét `selected`. Manh mối "bồn nước" chỉ ở tờ giấy 1.6, nhưng người chơi vẫn thấy hotspot `tank` (`game.html:1497`).
B3. Cửa sổ lúc 08:00 tường vô hình: `game.js:1434-1440`. Trèo vào được, trèo ra không được, mở chốt xong lại trèo ra được (`game.js:1436`), mâu thuẫn lời thoại 1.3 "Từ giờ con chỉ ra vào bằng cửa sổ thôi".
B4. Hook tại bồn nước không bị chặn thật: `game.js:1308-1311` chỉ cảnh báo; `game.js:1342-1346` kéo ống trái không phạt gì. Thoại "rơi hoặc hỏng nhầm ống" mâu thuẫn đồ họa hai ống PVC nằm trên sàn phẳng (`game.js:1281-1300`) và mâu thuẫn kịch bản 1.7 "luồn tay kéo cả hai ống ra" (`docs/00-cot-truyen.md:317`).
B5. Save/load phá vật phẩm: `VAT_PHAM_IDS` (`game.js:31`) thiếu `tape`, nên `applyServerInv` (`game.js:1598-1608`) không hồi tape sau khi tải. Ngược lại hook, dongkey, mirror vẫn nằm trên server (server không xóa vật phẩm đã dùng) nên tải lại bị hồi sinh.
B6. Đồng hồ nhảy sai lệch: `serverSolve` gọi `tickClock(10)` (`game.js:494`) trước khi `onOk` đặt `S.pipeDone` (`game.js:1350`). Xác suất đang 09:35, giải 1.7 xong cộng 10 phút thành 09:45, `tickClock` (`game.js:112-119`) set `nhanhPhu` dù người chơi đã lấy được trang sổ. Nhánh phụ cộng thêm 30 (`game.js:1355`), kết 10:20, lệch kịch bản 10:10 (`docs/00-cot-truyen.md:183`).
B7. Tải game tinh lại đồng hồ và mất nhánh phụ: `qdLoad` (`game.js:1627`) tính `clockMin = 480 + solvedCount*10`, có thể kéo ngược từ 09:50 về 09:10 và không khôi phục `S.nhanhPhu`. `S.ended` (`game.js:1630`) được set nhưng end overlay không mở lại.
B8. Client gửi mã kết quả thao tác cho `solve`: `game.js:1197` gửi "gap theo nep cu", `game.js:1349` gửi "dau qua den". Với câu đố thao tác trên UI (gấp giấy, xoay gương), client buộc phải gửi một token kết quả thao tác để server đối chiếu, nên đây không phải lộ đáp án theo nghĩa cấm. Lưu ý: token hiện tại trùng chuỗi `dap_an` trong `CAU_DO`, ngườời đọc mã nguồn vẫn đoán được; tốt hơn là gửi mã thao tác trung tính (ví dụ `gap_nep_cu`, `hung_nang`) và server map sang `dap_an`. Quy tắc cấm áp dụng mạnh nhất cho đáp án mật mã hoặc số liệu thật (ví dụ mã két `0312`), không được để lộ trong `mo_ta`, đề bài hay gợi ý.
B9. Gợi ý lộ đáp án: `currentHint` (`game.js:1526-1536`) nói "vạch 2", "ngăn số 6", "chọn phương án 2". `SHORT_HINTS` (`ux-common.js:54-113`) an toàn hơn nhưng bị lệch chỉ số (xem C2).
B10. Đề 1.8 tự lộ hai chi tiết và đáp án: `game.js:1380-1381` nêu đúng hai chi tiết bà Sáu dặn, lựa chọn 2 (`game.js:1373`) lặp lại nguyên văn, không cần suy luận.
B11. Đếm chuông không bắt buộc phát băng: `game.js:1052-1056` cho bấm cộng dồn ngay khi modal mở, `game.js:1057-1061` chỉ kiểm tra `userCount > 0` và `!playing`. Bấm 6 lần rồi gửi là qua 1.5.
B12. 1.5 có thể giải không cần tape sau khi tải: `openTape` (`game.js:993-1006`) chỉ thêm `pulseItem` khi `has("tape")`; thiếu tape vẫn mở modal và giải được.
B13. Thoại sai không gian: đoạn 1.2 (Tý ở hành lang) tự bật khi soi ảnh trong phòng A (`game.js:732-735`); bà Sáu trên sân thượng phát lại đoạn 1.1 lúc 08:00 (`game.js:1501-1504`).
B14. 1.4 thiếu manh mối "vạch 2": chữ sau ảnh chỉ nói "cây khát nước thì sổ cũng khát" (`game.js:694-696`), ca nước chỉ vẽ Vạch 1/2/3 (`game.js:820-825`), người chơi phải mò.

### Nhóm C: Nhỏ (UX, dead branch, docs)

C1. MANH_MOI chương 1 là dead content: `puzzle.js:234-236` gọi `fetchHints(1)` và cache, nhưng `game.js` không bao giờ dùng `QD_PUZZLE` hay `manh_moi`. Kế quả: manh mối "vạch thứ hai" (`seed.sql:134`) không tới được người chơi.
C2. Gợi ý ngắn lệch câu: `ux-common.js:492-497` tra `SHORT_HINTS` theo `[X/8]` đếm số câu đã giải, không theo mục tiêu hiện tại (`game.js:307-320`). Giải 1.4 trước 1.2 thì gợi ý nhảy sai câu.
C3. Trùng hệ gợi ý: `game.js:1537` và `ux-common.js:481` cùng bắt `btnHint`. Handler của `game.js` chạy trước, tăng `S.hintsUsed` và mở modal đầy đủ, rồi `ux-common` thay nội dung bằng gợi ý ngắn. Kết quả: `hintsUsed` tăng oan, modal đầy đủ lộ đáp án bị thay qua kịch.
C4. Nhánh phụ 09:40 gần như không kích hoạt tự nhiên: sau 09:10 đồng hồ chạy 09:30, muốn tới 09:40 phải sai 1.8 hai lần hoặc cộng thêm ở 1.7 (`game.js:1355`). Nếu `pipeDone` trước 09:40 thì `nhanhPhu` không bao giờ bật (`game.js:114`).
C5. End overlay cố định "8 Câu đố Chương 1" (`game.html:1702`) dù người chơi chỉ giải 4/8.
C6. `admin.html:134` in ví dụ tài khoản admin `admin/admin123`, `hoangan`. Giữ dòng này để giảng viên test quyền admin khi chấm local; chỉ bỏ khi deploy thật.
C7. Tài liệu lệch: `docs/03-csdl.md:5` còn 11 bảng, 16 khóa ngoại; `docs/04-api.md:9-25` còn dạng `success/message` trong khi API thực tế trả `ok/error` (`index.php:53-64`); `migrate-v2.sql` không ghi vai_tro, luot_goi_y.
C8. `ACTIONS.bed` gửi `String(VAT_PHAM_IDS[selected])` (`game.js:1453`), nếu sau này thêm tape hay page1 vào `VAT_PHAM_IDS` thì cùng đường gửi mã sai, cần chuyển sang bảng ánh xạ riêng theo từng câu đố.

## Phần 3: Đề xuất gói vá kín (giữ nguyên ERD đã chốt)

Gói 0, chặn lỗi cài đặt, không đổi ERD:
- Thêm `vai_tro VARCHAR(20) NOT NULL DEFAULT 'player'` và `luot_goi_y INT NOT NULL DEFAULT 3` vào `NGUOI_CHOI`. Cách làm chuẩn cho MySQL 8.4: sửa `schema.sql` (dành cho cài mới) để tạo thẳng 2 cột, và trong `migrate-v2.sql` (dành cho DB cũ) dùng `ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro ..., ADD COLUMN luot_goi_y ...;` hoặc kiểm tra `INFORMATION_SCHEMA.COLUMNS` trước khi thêm. Không dùng `ADD COLUMN IF NOT EXISTS` vì MySQL không hỗ trợ (cú pháp đó chỉ có ở MariaDB). Không thêm bảng, không đổi khóa chính.
- Cập nhật `docs/03-csdl.md` thành 12 bảng, 17 khóa ngoại.

Gói 1, khóa chuỗi phụ thuộc, chặn 100% sequence-break:
- Client: `openPot` (`game.js:834`) chặn khi `!S.photoDone`; `openTank` (`game.js:1303`) chặn khi `!S.paperDone`; `ACTIONS.window` (`game.js:1435`) đòi `S.pipeDone && S.event0910 && !S.strangerDone`; `finishChapter` (`game.js:1409`) đòi đủ 8 cờ trong `CAU_DO_FLAGS` (`game.js:1565-1568`).
- Server: `solve` (`index.php:566-640`) nhận thêm `ma_chuong` hoặc suy ra chương từ `ma_cau_do`, đối chiếu bảng `TIEN_DO_CAU_DO` của `ma_luu` theo chuỗi tiền đề đã chốt, trả 409 nếu thiếu. Không đổi bảng, chỉ thêm điều kiện đọc.
- `pickup` (`index.php:520-554`) chỉ nhận vật phẩm thuộc phòng hiện tại của bản lưu hoặc đã mở bởi câu đố trước, tránh nhặt mirror/dongkey trước 1.4.

Gói 2, vá logic vật lý, continuity và save/load:
- Bổ sung manh mối "vạch 2" vào chữ sau ảnh hoặc lờii bà Sáu (`game.js:694-696`), và hiện `MANH_MOI` chương 1 thay vì để chết.
- Thống nhất vật lý bồn nước: hoặc cho phép kéo cả hai ống đúng kịch bản 1.7, hoặc phạt thời gian khi chọn ống trái và gỡ cảnh báo hook mâu thuẫn (`game.js:1308-1311`, `:1342-1346`).
- Sửa `tickClock` và thứ tự cộng giờ: đặt cờ hoàn thành trước khi cộng 10 phút, hoặc kiểm tra `S.pipeDone` sau khi cộng (`game.js:494`, `:1350`).
- `qdLoad` (`game.js:1609-1644`) khôi phục `nhanhPhu`, mở lại end overlay khi `da_hoan_thanh`, và `applyServerInv` (`game.js:1598-1608`) lọc vật phẩm đã tiêu thụ theo một bảng ánh xạ, đồng thời thêm tape vào `VAT_PHAM_IDS` (`game.js:31`).
- Gỡ thoại 1.2 tự bật trong `openPhoto` (`game.js:732-735`), chỉ phát khi gặp Tý ở hành lang; sửa `ACTIONS.baSau` (`game.js:1501-1504`) thành thoại đúng bối cảnh sân thượng.
- Đưa tờ giấy gấp tư về đúng nguồn đã chốt hoặc sửa lờii thoại hộp thiếc, tránh mâu thuẫn 1.2 với 1.6 (`game.js:1459`).

Gói 3, UX, công bằng và tài liệu:
- Xóa hoặc thay `currentHint` (`game.js:1526-1536`) bằng gợi ý ngắn không lộ đáp án; gộp một hệ gợi ý duy nhất với `ux-common.js:481-524`, không tăng `hintsUsed` oan.
- Sửa `ux-common.js:492-497` tra gợi ý theo mục tiêu hiện tại thay vì `[X/8]`.
- Bắt buộc phát băng trước khi đếm chuông (`game.js:1052-1061`), và kiểm tra nhịp bấm thay vì chỉ đếm số lần.
- Xóa dòng ví dụ tài khoản admin ở `admin.html:134`.
- `leaderboard` POST (`index.php:354-383`) nên đòi bản lưu `da_hoan_thanh` hoặc đủ 8 câu đã giải, để bảng xếp hạng không bị gian lận.
- Cập nhật `docs/04-api.md` sang đúng envelope `ok/error` và bổ sung các action mới `me`, `use_hint`, `topup_hints`, `feedback`, `admin_overview`, `admin_action`.

Đề nghị duyệt theo thứ tự Gói 0, Gói 1, Gói 2, Gói 3. Mọi thay đổi đều nằm trong `frontend/js/game.js`, `frontend/js/ux-common.js`, `backend/api/index.php`, `backend/db/migrate-v2.sql`, `frontend/game.html`, `frontend/admin.html` và `docs/`. Không thêm bảng, không đổi khóa chính, không đổi ERD đã chốt.
