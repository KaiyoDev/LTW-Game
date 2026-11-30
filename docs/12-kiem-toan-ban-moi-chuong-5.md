# Báo cáo Kiểm toán Logic Giải đố & Tư duy ngược: Chương 5 (bản mở rộng)

- **Dự án:** Quạ Đen: Sáu Vụ Án Sài Gòn 1998 (`LTW-Game`)
- **Phạm vi:** Chương 5 (*Nhà thuốc An Bình và lọ thuốc không nhãn*), 3 phòng, 8 câu đố
- **Nguồn đối chiếu:** `frontend/js/game5.js`, `frontend/game5.html`, `frontend/js/ux-common.js`, `backend/db/seed.sql`, `backend/db/migrate-v2.sql`, `backend/db/schema.sql`, `backend/api/index.php`, `docs/00-cot-truyen.md`, `docs/03-csdl.md`
- **Trạng thái:** Chỉ đọc, chưa sửa code. Không đụng `docs/11-kiem-toan-logic-chuong-1.md`.

---

## 0. Trả lời 3 mẹo xoay riêng

1. **Chưa hơ đèn (5.6) có bấm thẳng két 4 số được không?**
   - Qua giao diện: **Không.** `openPuzzle57()` (`game5.js:579-581`) chặn `if(!S.p56Done)`; cửa vào Kho còn chặn `if(S.khoLocked || !S.p55Done)` (`game5.js:729`). Muốn mở két phải xong 5.5 và 5.6.
   - Qua API: **Có.** `solve` (`index.php:566-640`) không kiểm tra tiền đề, chỉ cần đúng `dap_an`; gọi thẳng `POST ?action=solve` với `ma_cau_do=15, dap_an=0312` là xong. Không cần đèn, không cần 5.5/5.6.
2. **Đáp án két có bị lộ trên frontend không?**
   - Trong `game5.js` / `game5.html`: **không** hardcode `0312`, không `console.log`, không có cột `dap_an` trong response.
   - Nhưng **bị lộ qua API công khai:** `seed.sql:316` (và `demo-fix.sql:156`) đặt `CAU_DO.mo_ta` của câu 15 thành `"Xoay ma 4 so suy ra tu ngay 03 thang 12 (0312)..."`; `chapter` (`index.php:466`) select `mo_ta` và không cần đăng nhập. Một fetch `GET ?action=chapter&ma_chuong=5` là đọc được mã két.
3. **Cuộc gọi Long có kích hoạt sai lúc không?**
   - **Có, lệch với kịch bản.** Kịch bản (`00-cot-truyen.md:882`) nói đến 07:10 **khi chưa mở được két** thì vào nhánh phụ. Code lại đặt nhánh phụ trong `openPuzzle58()` (`game5.js:658-662`), mà `openPuzzle58()` chỉ mở được sau `S.p57Done` (`game5.js:657`). Nên đúng tình huống "chưa mở két" thì nhánh phụ **không bao giờ chạy**; nó chỉ chạy sau khi mở két xong.

---

## 1. Chuỗi phụ thuộc: cốt truyện mong muốn vs điều kiện thực tế

Chuỗi đúng theo `docs/00-cot-truyen.md:854-1036`:
`5.1 kệ thuốc -> 5.2 cân -> 5.3 đáy giả -> 5.4 đối chất -> [Biến cố Long, khóa kho] -> 5.5 nhỏ giọt -> 5.6 hơ đèn -> 5.7 két 0312 -> 5.8 điện thoại -> kết chương`.

| Câu | Phòng / đồ vật | Điều kiện đúng cốt truyện | Điều kiện thực tế trong code | Khoảng hở |
| :--- | :--- | :--- | :--- | :--- |
| **5.1** | Quầy thuốc, `medShelf` | Đầu chương | `openPuzzle51` (`game5.js:178`) không điều kiện; server `solve` cũng không | Không có cổng nào, nhưng đây là điểm bắt đầu nên chấp nhận được |
| **5.2** | Quầy thuốc, `scaleCounter` | Cần 5.1 | `openPuzzle52` chặn `!S.p51Done` (`game5.js:255`); server không kiểm tra | Chỉ có cổng client |
| **5.3** | Quầy thuốc, `scaleCounter` | Cần 5.2 + lọ 203g | Cổng nằm ở `ACTIONS.scaleCounter` (`game5.js:720-721`), `openPuzzle53` không tự kiểm tra; server bắt `ma_vat_pham_can=8` (`index.php:593-599`) | Điều kiện nằm sai chỗ, dễ đứt nếu thêm đường gọi mới |
| **5.4** | Quầy thuốc, `npcKhoa` | Cần 5.3 + cuộn giấy | `openPuzzle54` chặn `!S.p53Done` (`game5.js:381`); server không kiểm tra | Chỉ có cổng client |
| **5.5** | Phòng pha chế, `dropperBench` | Cần 5.4, vào được phòng B | `doorToLab` chặn `!S.p54Done` (`game5.js:725`); `openPuzzle55` chặn `!S.p54Done` (`game5.js:436`) | Chặt ở client |
| **5.6** | Phòng pha chế, `alcoholLamp` | Cần 5.5 xong | `openPuzzle56` (`game5.js:507-508`) **không điều kiện**. Vào phòng B sau 5.4 là hơ đèn trước | **Hở thứ tự:** 5.6 có thể giải trước 5.5, objective vẫn chỉ 5.5 |
| **5.7** | Kho, `safeBox` | Cần 5.6, mã 0312 | `doorToStorage` chặn `S.khoLocked \|\| !S.p55Done` (`game5.js:729`); `openPuzzle57` chặn `!S.p56Done` (`game5.js:581`) | Chặt ở client; server thì không |
| **5.8** | Kho, `khoPhone` | Cần 5.7, điện thoại reo | `openPuzzle58` chặn `!S.p57Done` (`game5.js:657`) | Chặt ở client |
| **Kết** | `endOverlay` | 8/8 | `S.ended` chỉ client (`game5.js:704`); `qdSave(true)` gửi `da_hoan_thanh` tuỳ ý (`game5.js:774`) | Server nhận bất kỳ trạng thái nào |
| **BXH** | `leaderboard` | 8/8 thật | `POST ?action=leaderboard` chỉ cần đăng nhập + `thoi_gian_hoan_thanh > 0` (`index.php:355-383`) | **Gian lận hoàn toàn** |

Các khoảng hở tổng hợp:
- **Server không kiểm tra chuỗi:** `solve` chỉ đối chiếu `dap_an` và đôi lúc `ma_vat_pham_can`; không có bảng tiền đề, không kiểm tra `TIEN_DO_CAU_DO`.
- **Client chỉ kiểm tra client:** mọi cổng `p5xDone` nằm trong `S`, mà `qdLoad` dựng lại từ dữ liệu lưu (`game5.js:781-782`).
- **Lưu/tải nhận dữ liệu tùy ý:** `save` nhận `da_hoan_thanh` và `cau_do_da_giai` không kiểm tra (`index.php:241, 284-293`).
- **Guest bỏ qua server:** `serverSolve` khi không có `window.QD` chạy `cb()` luôn (`game5.js:131`).

---

## 2. Lỗ hổng theo nhóm

### Nhóm A: Nghiêm trọng (Sequence-break / Công bằng / Lộ đáp án)

1. **Server cho phép giải 8/8 câu theo thứ tự bất kỳ.** `solve` (`index.php:566-640`) không kiểm tra thứ tự. Chỉ câu 36 cần `ma_vat_pham_can=8` (`index.php:593-599`), mà `pickup(8)` chỉ cần gọi `POST ?action=pickup` (`index.php:520-554`). Gọi thẳng 8 lần `solve` với đáp án đúng là "xong chương 5" mà không chạm giao diện.
2. **Bảng xếp hạng gian lận hợp lệ.** `POST ?action=leaderboard` (`index.php:355-383`) không đối chiếu `TIEN_DO_CAU_DO`, không đối chiếu bản lưu, không đối chiếu chương đã hoàn thành. `qdSave(true)` cũng gửi `thoi_gian_hoan_thanh` do client tự báo (`game5.js:776`). POST 1 giây là lên bảng.
3. **Save/Load chấp nhận trạng thái bịa.** `save` ghi `da_hoan_thanh` và `cau_do_da_giai` tuỳ ý (`index.php:241, 284-293`); `qdLoad` dựng lại toàn bộ `p5xDone` từ mảng đó (`game5.js:781-782`). Một bản lưu tự chế đủ 8 mã là "hoàn thành".
4. **Lộ toàn bộ 8 đáp án qua `mo_ta`.** `chapter` select `mo_ta` (`index.php:466`) và là endpoint công khai. `seed.sql:316, 317, 327-332` (và `demo-fix.sql:150-157`) đặt `mo_ta` chứa thẳng đáp án: `(0312)`, `203 gram`, `nguoc chieu`, `10 ml... 3 giay`, `03/12`, `nap khia hinh sao`, `so nhap kho... cuon giay`, `nhan vien giao hang`. Vi phạm quy tắc "đáp án chỉ đối chiếu ở server".
5. **Bản mở rộng DB không đầy đủ, làm hỏng luồng chơi.** `migrate-v2.sql:1-14` chỉ tạo `DANH_GIA`; không `ALTER NGUOI_CHOI` thêm `vai_tro`, `luot_goi_y`. `schema.sql:5-11` không có 2 cột này, nhưng `index.php:182, 648, 673, 753, 783` đều dùng. Cài mới theo `schema.sql + migrate-v2.sql` thì `login`, `me`, `use_hint`, `topup_hints`, `admin_overview`, `admin_action` lỗi. Đồng thời `docs/03-csdl.md:11-21` vẫn mô tả 11 bảng cũ, không có `DANH_GIA`, `vai_tro`, `luot_goi_y`.
6. **Lỗi mạng bị coi là đúng.** `serverSolve` (`game5.js:130`) khi `QD.solve` reject mà không có `onWrong` thì gọi `cb()` (coi như giải xong). Server 500 hoặc mất mạng vẫn nhặt đồ, qua câu, kết chương; phía server không ghi tiến độ.

### Nhóm B: Trung bình (Logic & Continuity)

7. **5.6 không có cổng tiền đề.** `openPuzzle56` (`game5.js:507-508`) chỉ kiểm tra `p56Done` đã xong. Vào phòng B sau 5.4 là hơ đèn trước, rồi mới nhỏ giọt; `updateObjective` vẫn chỉ 5.5 (`game5.js:113`). Lệch thứ tự kịch bản nhưng không phá mạch.
8. **Nhánh phụ 07:10 kích hoạt sai lúc.** `tickClock` (`game5.js:82`) bật `S.nhanhPhu` khi `clockMin >= 430`, nhưng nhánh phụ nằm sau `if(!S.p57Done) return;` (`game5.js:657-662`). Đúng tình huống "chưa mở két" thì không chạy được; chạy được thì đã mở két xong, lệch `00-cot-truyen.md:882`.
9. **Đồng hồ và nhánh phụ không được lưu.** `qdLoad` (`game5.js:783-786`) không khôi phục `S.clockMin`, `S.nhanhPhu`, `S.overtimeDone`, `S.hintsUsed`. Tải bản lưu về 05:00, mất trạng thái 07:10; `endHints` về 0 dù đã dùng gợi ý.
10. **Túi đồ máy chủ không theo chương.** `TUI_DO` là toàn cục; `qdRefreshServerInv` (`game5.js:790`) liệt kê mọi vật phẩm các chương. Chơi lại chương 5 thì `pickup(8)` cộng dồn `so_luong` (`index.php:541-545`), túi máy chủ càng lúc càng phình.
11. **Nhãn lô 114 không nhặt được trên server.** `VAT_PHAM 25` có `ma_do_vat = NULL` (`seed.sql:306`) nên `pickup(25)` bị 403 (`index.php:537-539`); `give("medlabel")` gọi `QD.pickup(25)` (`game5.js:122`) nhưng thất bại, túi đồ máy chủ thiếu nhãn suốt chương.
12. **Đề bài lộ đáp án.** `openPuzzle51` (`game5.js:229`) nói thẳng "lô 114 dùng nắp khía hình sao... dấu quạ"; nút `p52Pick` (`game5.js:303`) ghi "203 gram - thiếu 47g"; `openPuzzle53` (`game5.js:356`) nói "vặn xuôi thì càng siết"; `openPuzzle55` (`game5.js:468`) nói "10 ml... 3 giây"; `openPuzzle56` (`game5.js:539`) nói "40% - 65%". Độ công bằng kém, đặc biệt 5.1.
13. **Vật phẩm không tiêu thụ và không bị yêu cầu.** `VALID_ITEM_USES` chỉ có `scaleCounter:["bottle"]`, `npcKhoa:["scroll"]` (`ux-common.js:36-37`). Mở 5.3 không kiểm tra đang cầm `bottle`; mở 5.4 không kiểm tra `scroll`; sau dùng không mất. Vật phẩm là trang trí, không có tác dụng logic.
14. **Tải game mất chương 5.** `api.loadGame` gửi `ma_chuong` (`api.js:123-126`) nhưng `load` (`index.php:311-343`) không đọc `ma_chuong`, chỉ lấy bản lưu mới nhất toàn cục. Người chơi có bản lưu chương 6 sẽ không tải được chương 5, `qdLoad` báo "Chưa có bản lưu Chương 5" (`game5.js:780`).
15. **Biến cố 5.4 chỉ là toast.** `00-cot-truyen.md:878` mô tả Long gọi, Khoa nói dối rồi khóa kho; code chỉ hiện toast (`game5.js:425`), không có thoại hay hành động của Khoa. Nội dung bị bỏ.

### Nhóm C: Nhỏ (UX & Dead branch)

16. **Hai handler `btnHint` chồng nhau.** `game5.js:750` đăng ký trước, `ux-common.js:481` đăng ký trong `DOMContentLoaded`. Một cú click chạy cả hai: `S.hintsUsed++` không giới hạn, rồi `ux-common` ghi đè modal bằng gợi ý ngắn và trừ `luot_goi_y`. Hai bộ đếm lệch nhau; `endHints` đếm `S.hintsUsed`.
17. **`initWrongItemGuard` chặn mọi hotspot khi đang cầm đồ** (`ux-common.js:351-386`), kể cửa và NPC. Cầm `medlabel` (phát từ đầu) rồi bấm kệ thuốc sẽ báo "Sai vật phẩm" thay vì mở 5.1; phải bấm lại để bỏ chọn.
18. **5.5 vùng chấp nhận rộng hơn vạch đỏ.** Nhận `ml` 68-82 (`game5.js:494`) tức 9.1-10.9 ml, trong khi vạch đỏ là 10 ml; dải đỏ trên SVG tương ứng 72-82.
19. **5.6 sát lửa chỉ reset, không phạt.** `dist < 25` chỉ đặt lại 80 và báo (`game5.js:561`), trong khi kịch bản nói giấy cháy mất bằng chứng.
20. **Nhánh phụ 07:10 là nhánh chết về cốt truyện.** Chỉ `S.overtimeDone=true; S.clockMin=440` (`game5.js:660`), không đổi thoại, không đổi kết thúc, không cho nhặt thêm gì.
21. **Điểm tích cực:** không `console.log`, không `TODO`, không lộ cột `dap_an` trong response, `chapter` không select `dap_an`. `SHORT_HINTS[5]` (`ux-common.js:93-102`) khớp 8 câu, không lộ mã két, không lệch chỉ số `[X/8]`.

---

## 3. Đề xuất gói vá kín (giữ nguyên ERD đã chốt, chưa sửa code)

Tất cả chỉ sửa logic, thoại, trong `frontend/js/game5.js`, `frontend/js/ux-common.js`, `backend/api/index.php`, `backend/db/*.sql`. Không thêm bảng, không đổi quan hệ.

### Gói 1: Chặn sequence-break & gian lận (ưu tiên cao)
1. **Thêm kiểm tra tiền đề ở `solve`** (`index.php:566-640`): khi ngườời chơi đã đăng nhập và có `ma_luu`, mỗi `ma_cau_do` chỉ nhận khi các câu trước trong cùng chương đã `da_hoan_thanh` ở `TIEN_DO_CAU_DO` của bản lưu. Chơi khách vẫn cho phép (có nút "Chơi ngay không cần tài khoản" ở `auth.html`) và chỉ tin `vat_pham_can`; nhưng khi đã đăng nhập thì bắt buộc dựa vào tiến độ server, không chấp nhận `correct` do client tự báo. Chuỗi gợi ý: 35 -> 16 -> 36 -> 37 -> 38 -> 39 -> 15 -> 40.
2. **Chặn `leaderboard` POST không có bằng chứng:** yêu cầu tồn tại bản lưu `da_hoan_thanh = 1` của đúng `ma_chuong` và đủ 8 mã câu đố ở `TIEN_DO_CAU_DO`, hoặc chỉ ghi khi `solve` cuối cùng trong chương được gọi trong phiên. Không tin `thoi_gian_hoan_thanh` do client tự báo, chỉ nhận `thoi_gian_choi` của bản lưu.
3. **Dọn `mo_ta` lộ đáp án:** sửa `seed.sql:316, 317, 327-332` và `demo-fix.sql:150-157`, bỏ `(0312)`, `203 gram`, `nguoc chieu`, `10 ml... 3 giay`, `03/12`, `nhan vien giao hang` khỏi `mo_ta`. Chỉ giữ mô tả manh mối, bỏ đáp án.
4. **Sửa `serverSolve`** (`game5.js:124-132`): phân biệt `correct=false` với lỗi mạng/HTTP. Chỉ gọi `cb()` khi `r.data.correct === true`; lỗi mạng phải báo lỗi và không nhặt đồ, không qua câu.

### Gói 2: Vá logic vật lý, thoại, continuity
5. **Thêm cổng cho 5.6:** `openPuzzle56` yêu cầu `S.p55Done`, hoặc nếu muốn giữ tự do thì `updateObjective` phải bám theo thứ tự thực tế đã giải.
6. **Sửa nhánh phụ 07:10:** chuyển điều kiện `S.nhanhPhu` ra ngoài `openPuzzle58`, kích hoạt khi `clockMin >= 430` bất kể đã mở két hay chưa, đúng `00-cot-truyen.md:882`. Hoặc bỏ hẳn nhánh phụ nếu không làm.
7. **Lưu trạng thái đồng hồ và gợi ý:** `LUU_GAME` chỉ có `thoi_gian_choi` và `so_goi_y_da_dung`, không có cột cho đồng hồ truyện hay nhánh phụ, nên không thể lưu `clock_min`, `nhanh_phu`, `overtime_done` lên server mà không thêm cột. Nếu giữ nguyên bảng, lưu ba trường phụ này vào `localStorage` gắn theo `ma_luu` (ví dụ khóa `qd_clock_<ma_luu>`) và khôi phục trong `qdLoad`; còn `so_goi_y_da_dung` thì khôi phục trực tiếp từ `LUU_GAME`. Nếu muốn lưu thật trên server thì phải xin Ân duyệt thêm cột trong `LUU_GAME`.
8. **Sửa `load` theo `ma_chuong`:** `index.php:311-343` phải đọc `ma_chuong` và lọc `LUU_GAME.ma_chuong = ?`, trả 404 khi không có bản lưu của chương đó. Đồng thời sửa `qdLoad` (`game5.js:778-788`) khôi phục `S.hintsUsed`, `S.clockMin`, `S.nhanhPhu`, `S.overtimeDone`.
9. **Sửa migration bản mở rộng:** thêm `vai_tro VARCHAR(20) NOT NULL DEFAULT 'player'` và `luot_goi_y INT NOT NULL DEFAULT 3` vào `NGUOI_CHOI`. Sửa `schema.sql` cho bản cài mới, và trong `migrate-v2.sql` dùng `ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro ..., ADD COLUMN luot_goi_y ...;` chuẩn MySQL hoặc kiểm tra `INFORMATION_SCHEMA.COLUMNS` trước. Không dùng `ADD COLUMN IF NOT EXISTS` (MySQL không hỗ trợ, chỉ MariaDB có). Đồng thời cập nhật `schema.sql` + `docs/03-csdl.md` cho khớp 12 bảng. Không thêm bảng mới ngoài `DANH_GIA`.
10. **Cho `medlabel` nhặt được:** một trong hai: gắn `VAT_PHAM 25` vào một `DO_VAT` (ví dụ `DO_VAT 11` ở phòng 14) trong `seed.sql`, hoặc bỏ `QD.pickup(25)` trong `give("medlabel")` và thêm `medlabel` vào `TUI_DO` qua một nhánh `solve` thưởng. Hiện tại `pickup(25)` luôn 403.
11. **Làm vật phẩm có tác dụng thật:** `openPuzzle53` kiểm tra `has("bottle")`; `openPuzzle54` kiểm tra `has("scroll")`. Quyết định có tiêu thụ sau dùng hay giữ làm bằng chứng, nhưng phải ghi rõ trong `S` và lưu kèm.

### Gói 3: UX & độ công bằng
12. **Gỡ một trong hai handler `btnHint`:** giữ `ux-common.js:481-524` (gợi ý ngắn, có trừ lượt), bỏ `game5.js:750-761`, hoặc gộp thành một handler duy nhất. Đồng bộ `S.hintsUsed` với `luot_goi_y` của server.
13. **Giới hạn đối tượng bị chặn của `initWrongItemGuard`:** chỉ chặn khi hotspot thực sự là điểm dùng vật phẩm, bỏ chặn cửa và NPC, hoặc tự động bỏ chọn vật phẩm khi bấm cửa.
14. **Sát thị giác cho 5.5:** thu vùng chấp nhận về 72-82 cho khớp dải đỏ, hoặc vẽ lại dải đỏ ở 68-82.
15. **5.6 sát lửa nên phạt:** `tickClock(5)` hoặc mất một manh mối, thay vì chỉ reset.
16. **Bổ sung manh mối cho các câu còn thiếu:** `MANH_MOI` hiện chỉ có cho câu 15, 16 (`seed.sql:136-137`); nên bổ sung cho 35, 36, 37, 38, 39, 40 để `chapter` API công bằng với gợi ý trong game.

**Thứ tự đề xuất:** Gói 1 trước (chặn gian lận và lộ đáp án), sau đó Gói 2, cuối cùng Gói 3. Mọi thay đổi phải chạy `php -l`, `node --check` và thử lại luồng 5.1 -> 5.8 trước khi nộp.
