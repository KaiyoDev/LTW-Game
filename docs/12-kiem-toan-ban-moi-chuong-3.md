# Báo cáo Kiểm toán Logic Giải đố & Tư duy ngược: Chương 3 (bản mới)

- Dự án: Quạ Đen: Sáu Vụ Án Sài Gòn 1998 (LTW-Game)
- Phạm vi: Chương 3 "Tiệm radio Chính Phát ở Nhật Tảo" trên worktree `scan_project_codebase`
- Nguồn đối chiếu: `frontend/js/game3.js`, `frontend/game3.html`, `frontend/js/ux-common.js`, `backend/db/seed.sql`, `backend/db/schema.sql`, `backend/db/migrate-v2.sql`, `backend/api/index.php`, `docs/03-csdl.md`, `docs/00-cot-truyen.md`
- Trạng thái: chỉ đọc, không sửa code
- Lưu ý: worktree không có `docs/00-cot-truyen.md`; báo cáo dùng bản trong workspace chính (`D:/Kaiyo/Project/LTW-Game/docs/00-cot-truyen.md`) làm kịch bản đối chiếu.

## Phần 1: Chuỗi phụ thuộc đúng cốt truyện vs điều kiện thực tế

### 1.1. Trả lời xoay chiều (3 câu hỏi)

1. **Chưa gõ cửa đúng nhịp có vào được bên trong không?** Không. `curtainToBench` chặn `!S.p32Done` (`game3.js:1356-1361`), `counterLedger` chặn `!S.p31Done` (`1348-1353`), phòng A chỉ có 3 điểm tương tác (`game3.html:655-657`). Không có đường vòng nào tới B, C, D.
2. **Chưa đo radio / chưa ghép nam châm + dây có leo lên gác xép và xếp thùng được không?** Có. Sau 3.2, người chơi vào B lấy Nam châm + Dây dù (`toolBox`, `1377-1388`), ghép (`295-309`); kể cả không ghép vẫn vào C (`doorToKho`, `1394`) rồi D (`ladderUp`, `1398-1401`) và mở `openPuzzle37` (`1106`) không cần radio hoặc magnetline. Nghĩa là 3.7 làm được trước 3.3 và 3.6.
3. **Chưa đo radio / chưa ghép nam châm + dây có mở được ống thông gió không?** Không. `openPuzzle38` đòi `has("driver")` và `has("screw")` (`1207-1211`); driver chỉ có ở 3.3 (`814`), screw chỉ có ở 3.6 (`1094`). Nhưng chỉ cần 3.3 + 3.6 + 3.7, không cần 3.4 và 3.5.

### 1.2. Bảng so sánh từng khoảng hở

| Câu | Tên & phòng | Điều kiện đúng cốt truyện | Điều kiện thực tế trong code | Khoảng hở |
| :--- | :--- | :--- | :--- | :--- |
| 3.1 | Gõ cửa (A) | Đầu chương, mở cửa tiệm | `openPuzzle31` (`491`), đúng `KKPKKK` (`575`) | Không hở; nhưng cho nhấn tối đa 8 nhịp trong khi chỉ vẽ 6 chấm (`528-535`, `566-572`) |
| 3.2 | Sổ nhận máy (A) | Sau 3.1, mở B/C/D | `counterLedger` chặn `!p31` (`1349`); đúng `data-v="0830"` (`642`) | Không hở |
| Radio | Chọn radio B (C) | Sau 3.2, vào C | `repairBench` đòi `has("radio")` (`1367`); `openRadioShelf` chọn B (`705`) | Không hở; `give("radio")` gọi `pickup(16)` (`286-288`) |
| 3.3 | Dò tần số (B) | Cần radio; thưởng tua vít | `openPuzzle33` (`724`), `Math.abs(val-86)<=4` (`809`), `give("driver")` (`814`) | Không hở |
| 3.4 | Tụ điện (B) | Cần 3.3, radio chạy ổn định mới nghe băng 3.5 | `openPuzzle34` (`829`), chọn `data-ok="1"` (`885`) | **Hở:** 3.4 không phải tiền đề của câu nào; bỏ qua vẫn qua chương |
| 3.5 | Băng cân (B) | Cần 3.4; kích hoạt Biến cố Lợi; 3.6 phải làm khi Mai giữ chân Lợi | `openPuzzle35` (`903`), chọn 220 (`965`), `S.loiEvent=true` (`967`) | **Hở nặng:** 3.5 không phải tiền đề; bỏ qua vẫn qua chương, Lợi không xuất hiện, thoại 3.3 bị khóa |
| 3.6 | Nam châm dây (C) | Cần 3.5 + magnet + dây | `openPuzzle36` (`987`), đòi `selected==="magnetline"` (`992`), `give("screw")` (`1094`) | **Hở:** làm trước 3.3/3.4/3.5 vẫn được; không có cổng 3.5 |
| 3.7 | Xếp thùng (D) | Cần 3.5 (thang bị khiêng đi) | `openPuzzle37` (`1106`), xếp 4 -> 3 -> 2 -> 1 (`1169-1181`) | **Hở:** làm trước 3.5 vẫn được, modal vẫn viết "Thang đã bị khiêng ra quầy" (`1121`) |
| 3.8 | Mở nắp + quạt (D) | Cần 3.7 + tua vít (3.3) + vít (3.6) | `openPuzzle38` đòi `p37Done` + `has(driver)` + `has(screw)` (`1202-1211`) | **Hở:** chỉ cần 3.1, 3.2, radio, 3.3, 3.6, 3.7, 3.8 = 6/8 |

### 1.3. Đường tắt thực tế

```mermaid
flowchart LR
  subgraph C["Chuỗi đúng (8/8)"]
    P1["3.1"] --> P2["3.2"] --> R["Radio B"] --> P3["3.3"] --> P4["3.4"] --> P5["3.5 + Lợi"] --> P6["3.6"] --> P7["3.7"] --> P8["3.8"]
  end
  subgraph S["Đường tắt trong code (6/8)"]
    S1["3.1"] --> S2["3.2"] --> SR["Radio B"] --> S3["3.3"] --> S6["3.6"] --> S7["3.7"] --> S8["3.8 -> kết chương"]
  end
```

Kết luận: chương 3 cho phép qua bằng 6/8 câu, bỏ 3.4 và 3.5, bỏ Biến cố Lợi, rồi vẫn gọi `finishChapter3` (`1335`) và ghi Bảng xếp hạng (`1531-1536`). Server cũng không chặn: `solve` chỉ kiểm tra `ma_vat_pham_can` (`index.php:593-599`), không kiểm tra tiền đề; `leaderboard` POST không kiểm tra độ đầy đủ (`354-383`).

## Phần 2: Lỗ hổng theo nhóm

### Nhóm A: Nghiêm trọng (Sequence-break / Công bằng / Chặn cổng)

1. **Sequence-break 6/8 qua chương và ghi BXH.** Đường 3.1 -> 3.2 -> radio -> 3.3 -> 3.6 -> 3.7 -> 3.8 là hợp lệ hoàn toàn (`game3.js:491, 595, 660, 724, 987, 1106, 1197`), `finishChapter3` (`1335-1343`) và `qdSave(true)` gọi leaderboard (`1531-1536`). Bỏ 3.4, 3.5, Biến cố Lợi, thoại 3.3.
2. **Server không kiểm tra chuỗi tiền đề.** `solve` chỉ đòi `ma_vat_pham_can` trong `TUI_DO` (`index.php:593-599`); Gọi trực tiếp `solve(29)` khi đã có driver là server trả `correct=true`, dù chưa làm 3.6/3.7. `leaderboard` POST chỉ đòi `thoi_gian > 0` (`354-383`), một người chơi gọi API với 1 giây vẫn lên bảng.
3. **Migration bản mới không đầy đủ, chặn đăng nhập.** `schema.sql` NGUOI_CHOI (`5-11`) không có `vai_tro`, `luot_goi_y`; `migrate-v2.sql` (`5-14`) chỉ tạo `DANH_GIA`, không `ALTER TABLE NGUOI_CHOI`. `index.php` login `SELECT ... vai_tro, luot_goi_y` (`182`) ném PDO exception -> 500 "Loi may chu." trên DB mới. Hậu quả: không đăng nhập được, không lưu/tải/BXH/gợi ý theo tài khoản; `me` (`646-662`), `use_hint` (`668-682`), `topup_hints` (`688-703`), `admin_overview` (`751-764`) đều hỏng. CI (`ci.yml:94-97`) chỉ import `schema.sql` + `seed.sql`, không chạy `migrate-v2.sql` nên không bắt được lỗi này.
4. **DANH_GIA không được tạo theo quy trình.** `docs/05-huong-dan-chay.md` chỉ dẫn import `schema.sql` + `seed.sql`; `migrate-v2.sql` không nằm trong CI. Nếu quên chạy, `feedback` POST (`709-734`) trả 500 vì bảng không tồn tại.

### Nhóm B: Trung bình (Logic & Continuity)

5. **Lưu rồi tải làm mất vật phẩm.** `qdLoad` chỉ phục hồi `magnetline` khi `p36Done` (`1563`). Nếu `gotTools=true` mà `p36Done=false` (đã nhặt nam châm + dây, hoặc đã ghép mà chưa kéo xong vít), `magnet`, `string`, `magnetline` biến mất và `gotTools` bị đặt false, làm `benchCraftItems` hiện lại (`467`).
6. **Túi đồ server không trừ khi tiêu thụ.** `give()` gọi `pickup` (`286-288`), nhưng ghép chỉ xóa ở client (`301-303`); `TUI_DO` vẫn giữ Nam châm nhỏ, Cuộn dây. `page3` (vat pham 4, `ma_do_vat` NULL) bị `pickup` từ chối 403 (`index.php:537-539`) nên "Túi đồ trên máy chủ" không bao giờ có Trang sổ số 3.
7. **Đồng bộ gợi ý đứt.** `ux-common` chặn click `btnHint` (`481-524`) và trừ `luot_goi_y` phía server, nhưng `S.hintsUsed` (`game3.js:103`) không tăng; `endHints` (`1340`) và `so_goi_y_da_dung` (`1522`) luôn 0. `currentHint()` (`1471-1481`) và modal dài ở `btnHint` (`1482-1487`) thành code chết.
8. **SHORT_HINTS[3] lệch câu.** Mục tiêu có 9 mức (8 câu + 1 mức "chọn radio") nhưng `ux-common` tra theo `[X/8]` (`492-497`). n=3 (đang làm 3.3) nhận gợi ý của 3.4; n=4..7 lệch tương tự (`ux-common:74-83`). n=7 dùng chung cho cả mục tiêu 3.7 và 3.8 (`game3.js:260-262`).
9. **Biến cố 3.5 không ràng buộc gì.** `S.loiEvent` chỉ đổi màu đồng hồ (`122`) và thoại Mai (`1390`); không ẩn radio, không bắt 3.6 phải sau 3.5. Thoại 3.3 còn thêm câu "Thang trên gác bị khiêng ra quầy rồi" (`79`) không có trong kịch bản, spoil trước cho 3.7 khi làm sớm.
10. **Thoại 3.3 đặt sai phòng.** Người chơi giải 3.5 ở Bàn sửa chữa (B) nhưng thoại ghi An "nói nhỏ sau kệ linh kiện" (`79`) và Lợi, Mai ở quầy; không có chuyển cảnh.
11. **Nhánh phụ 16:20 gần như chết.** Đồng hồ chỉ nhảy khi giải đố hoặc sai (`124-131`); tối đa 8 câu x 10 = 920 (15:20), không tới 980 (16:20) nếu chơi đúng, phải spam sai mới kích hoạt. Khi tải lại, `S.nhanhPhu` và `S.overtimeDone` không được phục hồi (`1539-1575`).
12. **`load` bỏ qua `ma_chuong`.** `loadGame(3)` gửi `ma_chuong` (`api.js:123-126`) nhưng `index.php` load chỉ đọc `ma_luu` (`311-343`); client tự chặn `d.ma_chuong !== 3` (`1542`). Tham số API thành code chết.
13. **Tải lại không mở lại endOverlay.** `S.ended = d.da_hoan_thanh` (`1559`) nhưng endOverlay không hiện; người chơi thấy [8/8] mà không có màn kết.

### Nhóm C: Nhỏ (UX & Dead branch)

14. **endOverlay cứng "8 Câu đố Chương 3"** (`game3.html:1333`) và đoạn kết nhắc "khớp với cuộn băng" (`1328`) dù người chơi có thể bỏ 3.4/3.5.
15. **Title đồng hồ sai:** "Tổng hạn 09:00 11/03" (`game3.html:369`) là của chương khác; chương 3 là 16:20 ngày 10/03.
16. **p31 cho nhấn tối đa 8 nhịp nhưng chỉ vẽ 6 chấm** (`528-535`, `566-572`); nhấn thừa không bao giờ khớp `KKPKKK`.
17. **Điều kiện "đứng yên mới ghép"** (`296-299`) chỉ đọc `isWalking`/`keyDir`; `keyDir` luôn 0 vì `ux-common` chặn phím (`233-247`), nên ghép khi đang di chuyển bằng WASD vẫn thành công.
18. **Hai vòng lặp di chuyển ghi đè nhau.** `game3.js:187-215` và `ux-common:282-314` cùng ghi `style.left`; phím WASD/E của `game3.js:1443-1467` thành nhánh chết vì `ux-common` capture + `stopImmediatePropagation`.
19. **Mô tả vật phẩm lệch:** `game3.js:32` filmlid "từ rạp Lệ Thanh"; `seed.sql:204` "ông Tư trao cùng Trang sổ số 2". Cùng một vật phẩm, hai lời tự nói khác nhau.
20. **Vai trò nhân vật đổi giữa lượt thoại:** 3.2 dòng 64 "Cháu ông Chính · 16 tuổi" rồi 66 "Phụ tiệm radio"; 3.1 dòng 54 "54 tuổi" rồi 56 bỏ tuổi.
21. **`docs/03-csdl.md` cũ** (11 bảng, `11-21`) không khớp bản mới (`vai_tro`, `luot_goi_y`, `DANH_GIA`).
22. **Đáp án:** `dap_an` không lộ qua `?action=chapter` (`index.php:465-468` không select cột này). `mo_ta` của 12/25/28/29 (`seed.sql:271,275,278,279`) gần như viết lại lời giải và `chapter` trả `mo_ta` công khai, nên đây là chỗ lộ đáp án thật cần sửa. Chuỗi cứng trong `game3.js` (`575` `KKPKKK`, `809` `val 86`) là token kết quả thao tác gửi lên `solve`; với câu đố thao tác trên UI thì chấp nhận được, nhưng tốt nhất nên gửi mã thao tác trung tính và để server map sang `dap_an`. Riêng `serverSolve` (`337-348`) phóng thẳng `onDone` kể cả khi server trả `correct=false`, đây mới là lỗi cần sửa.

## Phần 3: Đề xuất gói vá kín (giữ nguyên ERD đã chốt)

### Gói 1: Chặn sequence-break (chỉ sửa client + API logic)

1. `openPuzzle38` đòi đủ `p33Done && p34Done && p35Done && p36Done && p37Done`; thiếu thì `say`/`toast` dẫn lại, không mở modal.
2. Server `solve`: kiểm tra chuỗi tiền đề theo `ma_phong`/`thu_tu` (đọc từ CAU_DO) trước khi trả `correct=true`; `leaderboard` POST: đòi tồn tại `LUU_GAME.da_hoan_thanh=1` của chương đó và đủ 8 dòng `TIEN_DO_CAU_DO`.
3. `finishChapter3` chỉ gọi leaderboard khi `solvedCount() === 8`.

### Gói 2: Sửa continuity & vật lý (chỉ sửa `game3.js` / `game3.html`)

4. `openPuzzle37` chỉ mở khi `S.p35Done`; nếu chưa, nói thang vẫn còn hoặc bị chặn. Đồng thời canh chỉnh câu "Thang đã bị khiêng ra quầy" cho khớp thứ tự.
5. `openPuzzle36` chỉ mở khi `S.p35Done` (theo kịch bản), hoặc thêm một dòng thoại giải thích nếu làm sớm.
6. Khi `S.loiEvent`, đánh dấu radio "đã giấu lại kho" (giữ nguyên vật phẩm nhưng cập nhật mô tả/clue), và thêm clue vào `openDialogueArchive`.
7. Sửa `qdLoad`: phục hồi `gotTools`/`magnet`/`string`/`magnetline` một cách định tuyến được. `LUU_GAME` chỉ có `thoi_gian_choi` và `so_goi_y_da_dung`, không có cột cho trạng thái vật phẩm, nên tái dùng `TIEN_DO_CAU_DO` làm cờ không phù hợp. Cần Ân duyệt một trong ba: (a) chấp nhận mất khi chưa xong 3.6, (b) cho phép thêm một cột trạng thái vật phẩm vào `LUU_GAME`, (c) lưu trạng thái vật phẩm vào `localStorage` gắn theo `ma_luu`. Chưa tự ý sửa.
8. Sửa gợi ý: bỏ override của `ux-common` hoặc bỏ listener trong `game3.js`; tăng `S.hintsUsed` khi dùng thật; sửa `SHORT_HINTS` thành 9 phần tử hoặc ánh xạ theo tên câu thay vì `[X/8]`.

### Gói 3: Sửa bản mới & tài liệu

9. Bổ sung `migrate-v2.sql`: `ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro VARCHAR(20) NOT NULL DEFAULT 'player', ADD COLUMN luot_goi_y INT NOT NULL DEFAULT 3;`; đưa `migrate-v2.sql` vào `docs/05-huong-dan-chay.md` và CI.
10. Cập nhật `docs/03-csdl.md`: thêm `vai_tro`, `luot_goi_y`, bảng `DANH_GIA` (12 bảng, 17 khóa ngoài) hoặc ghi rõ bản mới.
11. Sửa `game3.html`: title đồng hồ thành 16:20 10/03; endOverlay đếm `solvedCount()` thay vì 8; ẩn câu "khớp cuộn băng" nếu `!p35Done`.
12. Thêm test smoke cho `login`, `me`, `use_hint`, `feedback`, `admin_overview` trong CI.

### Thứ tự ưu tiên

Chương 3 chơi được, không soft-lock, nhưng có đường tắt 6/8 và nhóm lỗi bản mới chặn đăng nhập. Cần Gói 1 (mục 1-3) và Gói 3 mục 9 trước, vì ảnh hưởng trực tiếp tới khả năng lưu/tải/BXH và tính công bằng. Gói 2 và các mục còn lại để duyệt sau, không sửa lan sang file ngoài phạm vi.
