# Báo cáo Kiểm toán Logic Giải đố & Tư duy ngược (bản mới): Chương 6 "Nhà in Mực Tím trong đêm cuối"

- **Dự án:** Quạ Đen: Sáu Vụ Án Sài Gòn 1998 (`LTW-Game`).
- **Phạm vi:** chỉ đọc, không sửa code trong `frontend/` hay `backend/`.
- **Worktree:** `C:/Users/Admin/.gemini/antigravity/worktrees/LTW-Game/scan_project_codebase`.
- **Nguồn đối chiếu:** `frontend/js/game6.js`, `frontend/game6.html`, `frontend/js/ux-common.js`,
  `backend/db/seed.sql`, `backend/db/migrate-v2.sql`, `backend/api/index.php`, `docs/03-csdl.md`.
- **Lưu ý:** worktree này không có `docs/00-cot-truyện.md`; đối chiếu kịch bản dùng bản sao ở
  `D:/Kaiyo/Project/LTW-Game/docs/00-cot-truyện.md` (mục 1038-1234).
- **Bản mở rộng:** `vai_tro`, `luot_goi_y`, admin, bảng `DANH_GIA`. Ảnh hưởng logic chơi ghi ở A5 và B6.

## Phần 0. Kết luận nhanh

1. Chuỗi câu đố client khoá tốt theo thứ tự 6.1 -> 6.8, không có đường vòng trong chơi bình thường.
2. Lỗ hổng lớn nhất không nằm ở UI mà ở dữ liệu: câu 17 (Câu 6.4) bắt buộc `ma_vat_pham_can = 29`
   trong khi vật phẩm 29 không bao giờ nạp được vào `TUI_DO` (xem A1).
3. Client chấp nhận mọi kết quả `solve`, nên server bị mất vai trò nguồn sự thật: tiến độ thật chỉ đi qua `save`.
4. Bảng xếp hạng Chương 6 ghi được mãi, không ràng buộc đã hoàn thành (xem A3).
5. `migrate-v2.sql` chỉ tạo `DANH_GIA`, không thêm cột `vai_tro` / `luot_goi_y` mà API đã dùng (xem A5).

## Phần 1. Bảng so sánh chuỗi phụ thuộc: kịch bản vs điều kiện thực tế

| # | Kịch bản (cột truyện) | Điều kiện thực tế trong code | Khoảng hở |
| --- | --- | --- | --- |
| 6.1 | Đưa 2 vật chứng: bản in mực tím + sổ bìa đen dấu quạ (00:1125-1131) | 2 nút `s1/s2` trong `openPuzzle61` (game6.js:180-215); server câu 41 `ma_vat_pham_can/thuong` đều NULL (seed.sql:333) | Sổ bìa đen không tồn tại trong `VAT_PHAM`/túi đồ; server không đòi hỏi. Objective vẫn bảo "đưa ... sổ bìa đen" (game6.html:980) |
| 6.2 | Ghép 4 dải theo mép răng cưa, đọc ra 6 chuyến (00:1135-1145) | Kiểm tra thứ tự click `id === order.length + 1` (game6.js:251-264); server câu 42 chỉ đối chuỗi `6 chuyen` (seed.sql:334) | Server không kiểm tra thứ tự ghép thật; gửi đáp án là giải ngay |
| 6.3 | Chọn bản kẽm thật 218 kg có dấu khắc (00:1147-1157) | Nút `data-ok=1` (game6.js:298-305); server câu 43 `218 kg,dau khac` (seed.sql:335) | Không có khoảng hở; đáp án viết sẵn trong dòng mô tả nên câu dễ |
| 6.4 | Đặt bản kẽm thật vào máy, giữ áp lực (00:1159-1169) | Client: `if(!S.p63Done)` chặn (game6.js:310); server câu 17 `ma_vat_pham_can=29` (seed.sql:318) | Nghiêm trọng: vật phẩm 29 `ma_do_vat` là NULL (seed.sql:310) nên `pickup` trả 403 (index.php:537-539), `give("zinc218")` ở game6.js:301 thất bại; `solve(17)` luôn bị 403 (index.php:593-598) |
| 6.5 | Đẩy 2 chồng giấy về vạch trống (00:1171-1181) | Đếm `moved` 2 lần (game6.js:400-415); server câu 44 `2 chong giay` (seed.sql:336) | Kịch bản "Manh mối ở đâu" ghi "ba chồng giấy", "Cách giải" ghi "hai chồng"; code lấy 2. Lệch nội bộ kịch bản |
| 6.6 | Chọn đúng kỷ niệm diều quạ giấy báo (00:1183-1193) | Nút `data-ok=1` (game6.js:442-449); sai +5 phút đúng; server câu 18 `dieu qua giay bao` (seed.sql:319) | Không có khoảng hở |
| 6.7 | Giữ đòn bẩy liên tục (00:1195-1205) | Vòng `setInterval` cộng `prog` khi `hold` (game6.js:495-520); thả tay về 0; server câu 45 `giu don bay` (seed.sql:337) | Thưởng vật phẩm 7 được server cộng ngay khi đáp án đúng (index.php:623-630), không cần `ma_luu` |
| 6.8 | Ba vật: bản sao Trang 5 / bản in thử bị mờ / bản kẽm giả; chọn bản in thử (00:1207-1217) | Ba nút game6.js:541-545, `data-ok=1` là bản in thử (game6.js:549-562); server câu 46 `ban in thu bi mo` (seed.sql:338) | Lệch kịch bản: vật thứ ba trong code là "cả 6 trang sổ gốc", không phải "bản kẽm giả" |
| Giờ | 09:00 nhánh phụ, Long về 08:20 (00:1061-1067) | `tickClock` (game6.js:81) chỉ toast khi >=540; Long ép `clockMin>=500` ở game6.js:360; phạt 5 phút mỗi lần `goRoom` (game6.js:172) | Không có nhánh phụ trong code; quá giờ không trừng trạm được |
| Save | Tiến độ câu đố | `qdSave` gửi `cau_do_da_giai` (game6.js:631); server `save` chèn thẳng (index.php:283-293) | Server không đối chiếu đáp án, không kiểm tra câu thuộc Chương 6 |
| Load | Tải đúng bản chương | `qdLoad` gọi `QD.loadGame(6)` (game6.js:636) nhưng `api.js:123-126` gửi `ma_chuong`, server `load` chỉ đọc `ma_luu` (index.php:311-321) | Tải bản mới nhất bất kỳ; nếu là chương khác thì báo "Chưa có bản lưu Chương 6" |
| BXH | Điểm theo thời gian hoàn thành | `qdSave(true)` POST (game6.js:633); server chỉ cần đăng nhập + `thoi_gian>0` (index.php:354-382) | Không kiểm tra `da_hoan_thanh` hay số câu đã giải |
| DB mới | `vai_tro`, `luot_goi_y`, admin, `DANH_GIA` | `migrate-v2.sql:5-14` chỉ CREATE `DANH_GIA`; `schema.sql:5-11` không có 2 cột trên | API đã dùng 2 cột này (index.php:182, 648, 673) |

## Phần 2. Lỗ hổng theo nhóm

### A. Nghiêm trọng / Sequence-break

- **A1 (cực kỳ nghiêm trọng, chặn server ở 6.4):** chuỗi sự kiện thật là
  `give("zinc218")` (game6.js:301) -> `QD.pickup(29)` -> 403 vì `ma_do_vat` NULL
  (seed.sql:310, index.php:537-539). Do đó `TUI_DO` không bao giờ có 29, còn `solve(17)`
  đòi bước đó trước khi so đáp án (index.php:593-598) nên luôn trả 403.
  Client che lỗi bằng `serverSolve`: cả `.then` và fallback đều gọi `f()` (game6.js:123),
  nên người chơi vẫn qua chương, nhưng server chưa từng ghi tiến độ câu 17 bằng `solve`.
  Kết quả: DB có dấu hiệu "đã giải" qua `save`, trong khi `solve` chưa bao giờ thành công.
- **A2 (save tin client, load không ép thứ tự):** `save` nhận `cau_do_da_giai` tùy ý
  (index.php:283-293); `qdLoad` chỉ bật cờ từ mảng trả về, không kiểm tra tiên quyết
  (game6.js:638-640). Một request tùy ý `[45,46]` (hoặc `[17]`) là mở được 6.7/6.8.
  Trong chơi bình thường UI không làm vậy, nên đây là lỗ hổng API chứ không phải lỗ hổng thao túng chuột.
- **A3 (BXH Chương 6 ghi mãi được):** `POST ?action=leaderboard` chỉ cần đăng nhập, chương tồn tại,
  `thoi_gian_hoan_thanh > 0` (index.php:358-376). Gửi `{ma_chuong:6, thoi_gian_hoan_thanh:1}` là có
  hàng đầu bảng, không cần chơi. Phía client cũng chỉ POST sau khi 6.8 (game6.js:633), nên phải chặn
  ở server.
- **A4 (client-authoritative):** cờ đặt trước khi gọi server (game6.js:210, 259, 301, 360, 412, 445, 505, 550)
  và `serverSolve` coi mọi kết quả là thành công (game6.js:123). Chơi khách vẫn chạy hết là chủ đích UX (có nút
  "Chơi ngay không cần tài khoản" ở `auth.html`), không phải lỗi. Lỗi nằm ở chỗ: khi ngườời chơi đã đăng nhập,
  `serverSolve` không bắt buộc `correct === true` từ server, nên mất mạng hay lỗi 500 vẫn được coi là giải xong.
  Cần phân biệt: chưa đăng nhập thì cho fallback client; đã đăng nhập thì chỉ nhận kết quả khi server trả
  `correct === true`, ngược lại báo lỗi và không ghi tiến độ.
- **A5 (migration không dùng được):** `migrate-v2.sql:5-14` chỉ tạo `DANH_GIA`; không ALTER
  `NGUOI_CHOI` thêm `vai_tro`, `luot_goi_y`, trong khi `schema.sql:5-11` cũng không có 2 cột này.
  Trên DB mới, `login` (index.php:182) và `me` (index.php:648) ném lỗi SQL -> hết đăng nhập ->
  không lưu/tải/BXH/gợi ý. `use_hint` (index.php:673) và `topup_hints` (index.php:698) cũng lỗi.
  Ảnh hưởng trực tiếp đến Chương 6: người chơi bị đẩy về chế độ khách, server không ghi tiến độ.
  `docs/03-csdl.md:5,11-21` vẫn ghi 11 bảng, chưa có `DANH_GIA` và 2 cột mới.
- **A6 (load sai bản):** server `load` không đọc `ma_chuong` (index.php:311-321), nên `QD.loadGame(6)`
  trả bản mới nhất bất kỳ. Client tự chặn nếu `ma_chuong!==6` (game6.js:637), gây báo sai
  "Chưa có bản lưu Chương 6" khi bản Chương 6 cũ hơn bản chương khác.

### B. Trung bình / Logic & Continuity

- **B1 (giờ hoa):** đồng hồ chỉ là hiệu ứng: `tickClock` chỉ bật `nhanhPhu` và toast (game6.js:81);
  `renderClock` cảnh màu `warn` (game6.js:80). Không có nhánh phụ, không thể thua, nên "trước 09:00"
  không ràng buộc. Thêm nữa `qdLoad` không khôi phục `clockMin` (game6.js:635-645), lùi về 450,
  nên lưu rồi tải để xoá món phạt 5 phút.
- **B2 (biến cố Long lệch):** `syncVisuals` đổi biển bảng "LONG ĐANG GÕ!" theo `p67Done` (game6.js:165)
  trong khi Long về từ 6.4 (`longArrived`, game6.js:360). Phạt 5 phút áp cho mỗi lần `goRoom` sau
  `longArrived` (game6.js:172), không đúng như kịch bản "chỉ khi đi ngang cửa xưởng" (00:1063).
  Kịch bản còn nói tắt đèn xưởng in, code không đổi sang mảnh tối.
- **B3 (vật phẩm chết: chìa tủ hồ sơ):** `give("filekey")` ở game6.js:259 và mô tả "Chìa khoá tủ hồ sơ"
  (game6.js:17), nhưng không hotspot nào ở phòng A dùng nó (game6.html:392-394) và không ACTIONS nào
  tham chiếu. Kịch bản nói Mực cất bản sao Trang 6 vào ngăn kéo tủ hồ sơ để An lấy ra đối chiếu (00:1046);
  code lấy trực tiếp `page6` ở gác (game6.js:505). Vật phẩm 28 `ma_do_vat` NULL (seed.sql:309).
- **B4 (vật phẩm 31 và vật thứ ba của 6.8):** `Bản in thử bị mờ` có trong seed.sql:312 nhưng không đường
  `give` nào sinh ra; 6.8 chỉ là lựa chọn (game6.js:541-545). Vật thứ ba lệch kịch bản: code dùng
  "6 trang sổ gốc" thay vì "bản kẽm giả" (00:1209-1211), làm mất chuỗi logic bài bẫy bay.
- **B5 (túi đồ máy chủ lệch):** `pickup` 403 với 27/28/29/30 (cả bốn `ma_do_vat` NULL), `solve(17)` bị chặn
  nên vật phẩm 30 không từng được cộng; chỉ vật phẩm 7 có thể vào `TUI_DO` qua thưởng câu 45
  (index.php:623-630). `qdRefreshServerInv` (game6.js:646-648) đo được nên hiện "Túi đồ máy chủ: trống",
  trong khi túi đồ thật có 3-5 món. Server không phải nguồn túi đồ.
- **B6 (hai handler btnHint):** game6.js:609 đăng ký bubble, ux-common.js:481 đăng ký capture cùng phân
  tử click. Ở pha target 2 listener vẫn chạy theo thứ tự đăng ký: handler game6 chạy trước, tăng
  `S.hintsUsed` và mở modal gợi ý dẫn đến đáp án, rồi ux-common ghi đè bằng hint ngắn và trừ
  `luot_goi_y`. Đếm hint cục bộ tách rời khỏi `luot_goi_y`; nếu thứ tự script đổi, một bên chết.
- **B7 (wrong-item guard chặn nhầm):** `initWrongItemGuard` (ux-common.js:351-386) chặn mọi hotspot khi
  đang cầm đồ không nằm trong `VALID_ITEM_USES`. Chương 6 chỉ có `mainDoor:["purpleprint"]` và
  `printPress:["zinc218"]` (ux-common.js:38-40), nên cầm `page6` rồi bấm `mainDoor` lúc 6.8 sẽ bị
  chặn tới khi bỏ chọn. Guard cũng không biết ở 6.1 cần 2 vật chứng.

### C. Nhỏ / UX & Dead branch

- **C1:** `S.ended = true` (game6.js:554) không chỗ nào đọc lại; `nhanhPhu` chỉ để tắt toast (game6.js:81).
- **C2:** `PICKUP_ACTS.zincTable` (ux-common.js:50) làm phím F mở câu 6.3 thay vì nhặt đồ, vì Chương 6
  không có hotspot nhặt thật nào (chỉ có give qua câu đố).
- **C3:** `qdLoad` không gọi `qdRefreshServerInv`, không khôi phục `hintsUsed`, `clockMin`,
  `nhanhPhu` (game6.js:635-645); đồng bộ nhân viên thiếu.
- **C4:** Không có `MANH_MOI` cho các câu 41,42,43,44,45,46 (seed.sql:132-138, 235-289 chỉ phủ 1-29),
  nên `GET chapter&ma_chuong=6` trả `manh_moi` rỗng. game6 hardcode nên không lộ ra UI.
- **C5:** Thoại 6.3 thiếu lời An trả lời về diều (kịch bản 00:1101) vì đã chuyển vào choice 6.6
  (game6.js:437-439). Chấp nhận được, ghi nhận lệch kịch bản.
- **C6:** "Chơi lại" chỉ `location.reload()` (game6.js:622), không xoá bản lưu; sau đó bấm "Tải game"
  sẽ tải lại tiến độ cũ. Cần cảnh báo hoặc xoá bản lưu Chương 6 khi chính.
- **C7:** `DO_VAT` 12 `Con dấu quả đèn` nằm ở `ma_phong=19` (seed.sql:77) trong khi phòng 19 đã là
  "Kho giấy" Chương 6 (seed.sql:300), dữ liệu mang, không VAT_PHAM nào nối tới.

## Phần 3. Đề xuất gói và kìn (giữ nguyên ERD)

Nguyên tắc: không thêm/sửa bảng ngoài `DANH_GIA` đã có trong migrate-v2; chỉ ALTER cột và INSERT dữ liệu.

1. **P0, mở cửa 6.4 server (chọn 1):**
   - (a) Thêm 1 dòng `DO_VAT` mới trong phòng 18 trỏ đến `VAT_PHAM` 29 (chỉ INSERT, không đổi bảng), để
     `give("zinc218")` -> `pickup(29)` chạy được. Làm tương tự cho 27/28/30/31 nếu muốn đồng bộ túi.
   - (b) Hoặc bỏ `ma_vat_pham_can=29` ở câu 17 (seed.sql:318) vì client đã gate `p63Done` (game6.js:310).
   Ưu tiên (a) vì giữ được ý nghĩa kiểm tra vật phẩm.
2. **P0, truyền `ma_luu` vào `serverSolve`:** lưu `maLuu` khi `qdSave`/`qdLoad`, gọi
   `QD.solve(ma, ans, maLuu)` (api.js:155-159) để `solve` ghi `TIEN_DO_CAU_DO` và thưởng đúng lần.
   Nếu không muốn đùng nhánh thưởng qua solve, hạ bớt khỏi `solve` để tránh hai nguồn sự thật.
3. **P0, ràng buộc `save` và `load`:** `save` chỉ ghi `cau_do_da_giai` đã có trong `TIEN_DO_CAU_DO`
   (hoặc tự gọi `solve`), và kiểm tra `ma_cau_do` thuộc Chương 6; `load` chỉ bật cờ khi tiên quyết đã
   hoàn thành, tránh bật 6.8 mà thiếu 6.1-6.7.
4. **P0, BXH:** POST phải kiểm `da_hoan_thanh=1` của `LUU_GAME` Chương 6 của chính người đó, hoặc đủ 8
   câu 41,42,43,17,44,18,45,46 đã giải; đặt sẵn `thoi_gian_hoan_thanh` tối thiểu hợp lý (ví dụ >= 60)
   và tối đa (ví dụ <= 7200). Hiện tại index.php:361-366 chỉ kiểm >0.
5. **P1, migration:** bổ sung `ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro VARCHAR(20) NOT NULL DEFAULT 'player',
   ADD COLUMN luot_goi_y INT NOT NULL DEFAULT 3;` vào migrate-v2.sql; cập nhật `docs/03-csdl.md`
   (12 bảng, 2 cột mới) và `docs/04-api.md`. Không thêm bảng.
6. **P1, đồng bộ biến cố Long:** đổi biển bảng theo `S.longArrived`; chỉ `tickClock(5)` khi đi qua
   phòng B sau `longArrived`; xem xét làm tối xưởng in bằng cách đổi filter/overlay ở client.
7. **P1, xử lý `filekey`:** hoặc thêm hotspot "Tủ hồ sơ" ở phòng A, dùng `filekey` mở ngăn kéo lấy bản sao
   Trang 6 đúng kịch bản; hoặc bỏ vật phẩm 28 và sửa objective/hint. Không để vật phẩm song đối.
8. **P1, dùng lại 6.8:** làm ba vật đúng kịch bản (bản sao Trang 5 / bản in thử bị mờ / bản kẽm giả) và
   thêm hậu quả khi chọn sai (in lại + giờ về 08:50 như kịch bản) thay vì chỉ từ chối.
9. **P1, gợi ý:** giữ một handler duy nhất cho `#btnHint` (ưu tiên `ux-common`), đồng bộ `S.hintsUsed`
   với `luot_goi_y`; không để hai nạp đếm khác nhau.
10. **P1, load:** server đọc `ma_chuong` khi có, hoặc client lưu `ma_luu` để tải đúng bản; khôi phục
    `clockMin`, `so_goi_y_da_dung`, gọi `qdRefreshServerInv` sau khi tải.
11. **P2, cua chừa nhỏ:** thêm `MANH_MOI` cho 41-46 theo kịch bản (chỉ INSERT); mở rộng
    `VALID_ITEM_USES` cho các hotspot Chương 6 nếu muốn giữ guard; dọn `S.ended`, `PICKUP_ACTS.zincTable`;
    cảnh báo người chơi trước khi "Chơi lại".
12. **Kiểm tra trước khi bấm sửa:** `php -l backend/api/index.php`; `node --check frontend/js/game6.js
    frontend/js/ux-common.js`; import schema+seed+migrate, chạy `php -S localhost:8000`, thử bằng guest
    và bằng tài khoản, soi Network không lộ `dap_an`, và thử lại Câu 6.4 sau khi sửa vật phẩm 29.

## Trả lời 2 mẹo xoay riêng

1. **Chưa ghép 4 dải giấy / chưa in bản sao Trang 5 mà có đẩy xe ray lên gác mở vách gặp chú Bảo được không?**
   Không, trong chơi bình thường. Client làm 3 lớp: `doorToPress` chặn khi `!S.p62Done` (game6.js:577),
   nên không vào được xưởng in; `doorToPaper` chặn khi `!S.p64Done` (game6.js:581), nên không vào được
   kho giấy; `ladderAttic` chặn khi `!S.p65Done` (game6.js:585), nên không lên được gác. Kể cả dùng save
   tùy ý, `qdLoad` chỉ bật cờ nhưng vẫn phải có 6.6 để mở `leverWall` (game6.js:454) và 6.7 để có
   `p67Done` trước khi `mainDoor` mở 6.8 (game6.js:570). Vậy ghép đủ 4 dải và in xong Trang 5 là điều kiện
   bắt buộc, không phải hai đường song song. Lỗ hổng thật ở server có thể tạo tiến độ nhảy cóc, xem A2.
2. **Chọn nhầm tờ giấy khi đối mặt Long có hợp lý không?**
   Code coi việc chọn nhầm là trạng thái thử sai, từ chối và không trừ giờ (game6.js:562), nên về mẹo
   câu hỏi thì "chọn nhầm" không phải kết cục và người chơi luôn được chọn lại. Về logic kịch bản thì
   không hợp lý: kịch bản nói chọn sai đường này phải in lại từ đầu và dừng lúc 08:50 (00:1213), tức là
   có hậu quả thời gian, không phải thử tuyệt đối. Đồng thời, bộ ba lựa chọn hiện tại thiếu chỗ "bản kẽm
   giả" mà kịch bản đặt là vật Long muốn lấy (00:1209-1211), nên phép thử hai phương án không cân bằng:
   lựa chọn 3 là 6 trang gốc quá hiển nhiên. Để nhầm tờ giấy thành một cuối thích vị, cần dùng lại ba
   vật kịch bản và cho phép sai một lần với hậu quả rõ ràng.
