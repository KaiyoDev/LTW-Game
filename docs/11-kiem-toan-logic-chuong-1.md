# Báo cáo Kiểm toán Logic Giải đố & Tư duy ngược: Chương 1

- **Dự án:** Quạ Đen: Sáu Vụ Án Sài Gòn 1998 (`LTW-Game`)
- **Phạm vi kiểm toán:** Chương 1 (*Căn phòng khóa trái ở hẻm 41*)
- **Nguồn đối chiếu:** `frontend/js/game.js`, `frontend/js/ux-common.js`, `backend/db/seed.sql`, `backend/api/index.php`
- **Trạng thái:** Chỉ đọc & kiểm toán logic (chưa chỉnh sửa code)

---

## 1. Giải đáp 5 câu hỏi tư duy ngược trọng tâm

### 1.1. Cầm Móc áo uốn cong (`hook`) lên thẳng Sân thượng -> Bồn nước: Code hiện gì & tại sao không khều đại cả 2 ống ra ngoài nắng?

- **Hành vi hiện tại trong code:**
  - `ACTIONS.stairsUp` (`game.js:1496-1498`): Không có điều kiện chặn. Lấy `hook` (hoặc tay không) ở Hành lang vẫn lên thẳng Sân thượng (`scene-C`).
  - `VALID_ITEM_USES.tank` (`ux-common.js:18`): `["mirror", "hook"]` cho phép cầm `hook` bấm vào `tank` mà không bị `initWrongItemGuard` chặn.
  - `openTank()` (`game.js:1308-1312`): Khi cầm `hook` bấm vào `tank`, hiện thoại: *"Khe dưới bồn nước tối om và kẹt sát ống dẫn, khều bừa sẽ làm rơi hoặc hỏng nhầm ống! Cần soi sáng vào khe nhìn rõ bên trong trước đã."* kèm toast *"Khe quá tối, cần soi sáng trước khi lấy ống!"*.
  - Nếu tay không bấm `tank` (`game.js:1313-1316`): *"Dưới bồn nước có khe hẹp tối om, thò tay hay khều bừa đều không thấy gì. Cần một vật phản chiếu ánh nắng vào khe."*
- **3 lỗ hổng logic lộ ra khi tư duy ngược:**
  1. **Vô lý vật lý:** Trong hình `tankLitSVG()` (`game.js:1281-1297`), 2 ống nhựa PVC nằm ngang ngay trên sàn bê tông phẳng giữa 2 trụ gạch, không có mép vực hay đường ống dễ vỡ nào. Người chơi sẽ hỏi ngay: *"Ống nhựa PVC chứ có phải bình thủy tinh đâu mà khều bừa bị hỏng? Sao không khều cả 2 ống ra ngoài nắng rồi tự nhìn?"*
  2. **Tự mâu thuẫn ngay trong `openTank()`:** Sau khi soi gương xong (`game.js:1338-1347`), người chơi vẫn bấm kéo & mở ống trái (`bao cu`) thoải mái mà không làm rơi hay hỏng gì, chỉ nhận báo lỗi *"manh mối giả"* rồi chọn lại ống phải. Hơn nữa lúc đó `hook` đã bị xóa sau câu 1.2 (`game.js:1455`), nghĩa là An thò tay không vào lấy ống được luôn.
  3. **Biết trước kết quả:** Chưa đọc tờ giấy gấp ở câu 1.6 (`!S.paperDone`) mà An đã biết dưới bồn nước có "ống" cần lấy.

### 1.2. Sequence-Break nghiêm trọng nhất: Lấy `mirror` ở Chậu cây (`pot`) rồi lên thẳng `tank`, bỏ qua hoàn toàn `bed` (1.2), `tape` (1.5), `wardrobe` (1.6) và Biến cố 09:10?

- **Kết luận: Có thể phá game 100% và qua chương chỉ với 4/8 câu đố.**
- **Đường đi tắt thực tế trong code:**
  1. Vào phòng A (08:00), bấm ngay `pot` (`ACTIONS.pot`, `game.js:1444` -> `openPot()`, `game.js:834`): **Không kiểm tra `S.photoDone`**. Xoay tới nấc 5 (nghe tiếng "Tách!" ở dòng 860) + rót tới vạch 2 -> **Xong câu 1.4**, nhận ngay `dongkey` và `mirror` (`game.js:889-892`).
  2. Giải câu 1.1 (`openBolt()`, `game.js:594`) để ra Hành lang (`scene-B`).
  3. Bấm `stairsUp` (`game.js:1496`) lên thẳng Sân thượng (`scene-C`), bỏ qua hoàn toàn `wire`/`hook` (1.2), `photo` (1.3), `tape` (1.5), `wardrobe` (1.6).
  4. Cầm `mirror` bấm `tank` (`openTank()`, `game.js:1303`): **Không kiểm tra `S.paperDone` hay `S.event0910`**. Phía server (`backend/api/index.php:593-599`) cũng chỉ kiểm tra `ma_vat_pham_can = 10` (`mirror`) trong `TUI_DO`, không kiểm tra câu đố tiền đề -> **Xong câu 1.7**, nhận Trang sổ số 1 lúc đồng hồ mới **08:30**.
  5. Quay lại phòng A, bấm `window` (`ACTIONS.window`, `game.js:1435`): `if(S.pipeDone && !S.strangerDone){ openStranger(); return; }` -> **Mở thẳng câu 1.8**, giải xong gọi `finishChapter()` (`game.js:1409`) và ghi điểm lên Bảng xếp hạng (`game.js:1588`) **chỉ với 4/8 câu đố (1.1, 1.4, 1.7, 1.8)**.
- **Hậu quả:** Bỏ qua 50% nội dung chương, Biến cố 09:10 (`S.event0910`) không bao giờ xảy ra nhưng Người lạ vẫn đột ngột xuất hiện ở cửa sổ, và Bảng xếp hạng tốc độ bị gian lận hợp lệ.

### 1.3. Có giải được `pot` (1.4) mà chưa từng đọc `photo` (1.3) không?

- **Có.** `ACTIONS.pot` (`game.js:1444-1447`) mở thẳng `openPot()` không kiểm tra `S.photoDone`. Trong `potSVG()` (`game.js:759-765`) vẽ sẵn vạch mũi tên và `turn()` (`game.js:860-862`) tự báo *"Tách! Mấu nhựa đã khớp đầu vết xước"*, nên người chơi mò 5 giây là qua ngay mà không cần động vào bức ảnh gia đình.

### 1.4. An trèo vào bằng Cửa sổ (`window`) lúc 08:00, tại sao không trèo ngược ra bằng Cửa sổ luôn thay vì mở chốt cửa chữ L (`openBolt` - 1.1)?

- **Code thực tế (`ACTIONS.window`, `game.js:1434-1441`):**
  - Khi `!S.boltOpen && !S.event0910`, bấm cửa sổ chỉ hiện: *"An đã trèo qua cửa sổ hành lang vào phòng. Hãy kiểm tra chốt cửa bên phải hoặc đồ đạc trong phòng."*
  - Sau khi `S.boltOpen = true` (dòng 1436), cửa sổ lại **cho trèo ra bình thường**.
- **Lỗ hổng:** Không có lý do vật lý nào giải thích vì sao lúc 08:00 trèo vào được mà không trèo ra được (cảm giác tường vô hình ép giải câu 1.1). Ngoài ra, cho trèo cửa sổ ngay cả khi `S.boltOpen && !S.event0910` cũng làm mất ý nghĩa bước ngoặt thoại 1.3 (*"Từ giờ con chỉ ra vào bằng cửa sổ thôi"*).

### 1.5. "Tờ giấy gấp tư" trong hộp thiếc dưới gầm giường (`ACTIONS.bed`) đi đâu mất rồi?

- **Code thực tế (`ACTIONS.bed`, `game.js:1454-1459`):**
  - Thoại nói: *"bên trong có cuộn băng ghi âm nhỏ và tờ giấy gấp tư."*
  - Code chỉ chạy `addItem("tape")` (dòng 1456). **Tờ giấy gấp tư biến mất hoàn toàn:** không vào túi đồ, không có modal đọc, không lưu vào Sổ ghi chép (`openDialogueArchive`, dòng 390-398).

---

## 2. So sánh chuỗi phụ thuộc: Cốt truyện mong muốn vs. Code thực tế

```mermaid
flowchart LR
  subgraph C["Chuỗi đúng theo cốt truyện (8/8 câu)"]
    direction LR
    P1["1.1 Chốt chữ L"] --> P2["1.2 Hộp thiếc (hook -> tape)"]
    P2 --> P5["1.5 Nghe băng (Biến cố 09:10)"]
    P3["1.3 Soi ảnh"] --> P4["1.4 Chậu cây (dongkey + mirror)"]
    P4 --> P6["1.6 Tủ áo ngăn 6"]
    P5 --> P6
    P6 --> P7["1.7 Bồn nước (mirror)"]
    P7 --> P8["1.8 Người lạ (Kết chương)"]
  end

  subgraph S["Đường đi tắt thực tế trong code (4/8 câu)"]
    direction LR
    S4["1.4 Chậu cây (mở luôn)"] --> S1["1.1 Chốt chữ L"]
    S1 --> S7["1.7 Bồn nước (chỉ cần mirror)"]
    S7 --> S8["1.8 Người lạ (Qua màn!)"]
  end
```

| Câu đố | Tên & Phòng | Điều kiện đúng cốt truyện | Điều kiện thực tế trong code | Khoảng hở / Sequence Break |
| :--- | :--- | :--- | :--- | :--- |
| **1.1** | Chốt cửa chữ L (A) | Đầu chương, mở để ra Hành lang | Không điều kiện (`openBolt`, `game.js:594`) | Cửa sổ bị chặn kiểu tường vô hình (`game.js:1440`) |
| **1.2** | Hộp thiếc gầm giường (A) | Cần `1.1` -> ra B lấy `hook` -> về A kéo hộp | Cần `hook` (`ma_vat_pham_can = 9`, `game.js:1453`) | `hook` mất không lời giải thích & "tờ giấy gấp tư" bốc hơi (`1455, 1459`) |
| **1.3** | Soi ảnh gia đình (A) | Có thể làm ở A (hợp lý nhất sau khi nghe Tý ở B) | Không điều kiện (`openPhoto`, `game.js:706`) | Tự bật thoại 1.2 với Tý ngay trong phòng A dù Tý ở Hành lang (`732-735`) |
| **1.4** | Chậu cây giấy (A) | Cần `1.3` (đọc chữ sau ảnh) | **Không kiểm tra `S.photoDone`** (`game.js:1446`) | **Hở:** Giải ngay giây đầu; thiếu manh mối con số "Vạch 2" |
| **1.5** | Nghe cuộn băng (A) | Cần `1.2` (lấy `tape` từ hộp thiếc) | Kiểm tra `S.tinOpen` + cầm `tape` (`game.js:994, 1002`) | `tape` chưa có trên server -> Tải game bị mất `tape` |
| **1.6** | Tủ áo ngăn 6 & gấp giấy (A) | Cần `1.4` (`dongkey`) + `1.5` (biết ngăn 6) | Kiểm tra `S.tapeDone` + cầm `dongkey` (`game.js:1170, 1174`) | **Chặt nhất** trong 8 câu (nhưng bị nhảy cóc hoàn toàn từ 1.4 lên 1.7) |
| **1.7** | Soi gương bồn nước (C) | Cần `1.1` + `1.4` (`mirror`) + `1.6` + `event0910` | **Chỉ kiểm tra cầm `mirror`** (`game.js:1313`) | **Hở nghiêm trọng:** Bỏ qua 1.2, 1.3, 1.5, 1.6 và Biến cố 09:10 |
| **1.8** | Nói dối người lạ (A) | Cần `1.7` (Trang sổ 1) + `event0910` | **Chỉ kiểm tra `S.pipeDone`** (`game.js:1435`) | **Hở nghiêm trọng:** Kích hoạt người lạ dù 09:10 chưa xảy ra |

---

## 3. Danh sách toàn bộ lỗ hổng logic đời thực & continuity

### Nhóm A: Nghiêm trọng (Phá mạch truyện / Sequence break / Công bằng)
1. **Sequence break 4/8 câu qua màn (`openPot` -> `openBolt` -> `openTank` -> `openStranger`):** Bỏ qua hộp thiếc, ảnh, băng ghi âm, tủ áo và Biến cố 09:10, vẫn qua chương và lên Bảng xếp hạng (`game.js:834, 1303, 1435, 1588`).
2. **Câu 1.4 thiếu manh mối cho "Vạch 2" (`openPot`, `game.js:834-907`):** Chữ sau ảnh chỉ ghi *"cây khát nước thì sổ cũng khát"*. Không bất kỳ câu thoại hay vật thể nào chỉ ra con số **Vạch 2**, buộc người chơi đoán mò.
3. **Vô lý vật lý ở Bồn nước (`openTank`, `game.js:1308-1316`):** Giải thích *"khều bừa sẽ rơi/hỏng ống"* mâu thuẫn với đồ họa 2 ống PVC nằm trên sàn phẳng và mâu thuẫn với việc soi gương xong vẫn bấm kéo nhầm ống trái bình thường không hỏng gì (`game.js:1342-1346`).
4. **Lỗi đồng bộ Túi đồ khi Lưu / Tải game (`applyServerInv`, `game.js:1598-1608`):**
   - `tape` không nằm trong `VAT_PHAM_IDS` (`game.js:31`) nên Lưu sau 1.2 rồi Tải lại sẽ mất `tape`.
   - Các món đã tiêu thụ ở client (`hook`, `dongkey`, `mirror`) không bị lọc khi tải lại từ bảng `TUI_DO` trên server, nên Tải game sẽ hồi sinh vật phẩm cũ.

### Nhóm B: Trung bình (Mâu thuẫn không gian, thời gian, kịch bản)
5. **Tờ giấy gấp tư bốc hơi ở câu 1.2 (`ACTIONS.bed`, `game.js:1459`):** Thoại mô tả nhặt được cuộn băng và tờ giấy gấp tư, nhưng tờ giấy không tồn tại ở đâu trong game.
6. **Cửa sổ lúc 08:00 chặn vô lý (`ACTIONS.window`, `game.js:1434-1441`):** Không giải thích vì sao trèo vào được mà không trèo ra được, trong khi mở chốt cửa xong lại cho trèo ra.
7. **Thoại 1.2 (Tý ở hành lang) tự bật trong Phòng 4 (`openPhoto`, `game.js:732-735`):** Đang đứng trong phòng A soi xong ảnh mới nghe Tý (đứng ngoài hành lang) gợi ý về móc áo và bức ảnh -> sai cả không gian lẫn thời điểm.
8. **Mâu thuẫn không gian Người lạ ở câu 1.8 (`ACTIONS.roomDoor`, `game.js:1469-1476` & `openStranger`, `game.js:1380`):** Người lạ đứng ngoài hành lang nhìn vào cửa sổ phòng 4, nhưng khi An đi từ Sân thượng (C) xuống Hành lang (B) để về phòng A thì Hành lang trống trơn.
9. **Chi tiết "đồ đạc của bà Sáu cho mượn" xuất hiện đột ngột ở câu 1.8 (`openStranger`, `game.js:1381`):** Thoại 1.1 và 1.3 chưa từng nhắc chi tiết này, đến câu 1.8 mới đột ngột nhắc lại, vừa thiếu nền vừa lộ đáp án.
10. **Bà Sáu trên Sân thượng phát lại thoại 08:00 ở cửa phòng (`ACTIONS.baSau`, `game.js:1501-1504`):** Trước khi lấy ống nhựa, bấm bà Sáu ở Sân thượng lại chạy lại đoạn thoại 1.1 (*"Con trèo cửa sổ vào như hồi nhỏ được không bà?"*).

### Nhóm C: Nhỏ (Dead branch / UX logic)
11. **Nhánh phụ 09:40 gần như không thể kích hoạt (`tickClock`, `game.js:112-119`):** Chuỗi chuẩn sau 09:10 chỉ cộng tới 09:30, không chạm nổi 09:40.
12. **Gợi ý ngắn ở `ux-common.js` lệch câu nếu giải không đúng thứ tự (`ux-common.js:492-497`):** Dùng chỉ số `[X/8]` để tra mảng tuyến tính cứng.
13. **Đếm chuông ở câu 1.5 không kiểm tra nhịp (`openTape`, `game.js:1052-1056`):** Nút `btnCountBell` cho bấm cộng dồn ngay lúc đang phát tiếng mưa trước khi chuông kêu.

---

## 4. Đề xuất 3 gói vá kín (không đổi Database / ERD)

Toàn bộ các bản vá chỉ chỉnh logic và lời thoại trong `frontend/js/game.js` và `frontend/js/ux-common.js`:

### Gói 1: Khóa chặt chuỗi phụ thuộc (Chặn 100% Sequence-Break)
1. **Chặn `openPot()` (1.4) trước khi giải 1.3 (`!S.photoDone`):** Bấm chậu cây chỉ cho quan sát vệt xước mờ trên nền gạch, chưa mở modal xoay chậu.
2. **Chặn `openTank()` (1.7) trước khi giải 1.6 (`!S.paperDone`):** Chưa đọc tờ giấy gấp ngăn 6 thì bấm bồn nước (dù tay không, cầm `hook` hay cầm `mirror`) chỉ thấy gầm bồn tối bám bụi, chưa có manh mối chỉ ra chú Bảo giấu đồ ở đây.
3. **Chặn `openStranger()` (1.8):** Yêu cầu đủ `S.pipeDone && S.event0910 && !S.strangerDone`.

### Gói 2: Bịt kín lỗ hổng logic đời thực (Chống hỏi ngược)
4. **Sửa lý do vật lý tại Bồn nước (1.7):** Mô tả gầm bồn nước kê sát **rãnh thoát nước sâu sau sân thượng**, 2 ống nằm chênh vênh trên thanh sắt gác ngang khe -> thò tay hay lấy móc khều mù sẽ đẩy tụt ống rơi xuống khe tường mất luôn, bắt buộc rọi nắng nhìn rõ ống có dấu quạ đen để rút gọn một lần duy nhất. Chọn nhầm ống trái phạt `tickClock(10)` vì phải luồn tay đặt trả nhẹ nhàng tránh lộ dấu lục lọi (giúp nhánh phụ 09:40 có thể kích hoạt thực tế).
5. **Sửa lý do Cửa sổ lúc 08:00 (1.1 vs 09:10):**
   - Trước khi mở chốt (`!S.boltOpen`): Bệ cửa sổ bên trong cao ngang ngực, trèo ngược ra lúc sáng sớm dễ gây tiếng động hàng xóm chú ý -> cần mở chốt cửa chính từ bên trong.
   - Khi `S.boltOpen && !S.event0910`: Đi cửa chính bình thường, không đi tắt qua cửa sổ.
   - Sau 09:10 (`S.event0910`): Cửa chính khóa lại, An kê ghế trèo qua cửa sổ đúng lời thoại 1.3.
6. **Bổ sung manh mối cho "Vạch 2" (1.4):** Thêm tự nhiên vào mặt sau ảnh (1.3) hoặc lời bà Sáu (1.1): *"tưới vừa hai vạch ca thôi, đầy quá úng rễ"*.
7. **Xử lý "Tờ giấy gấp tư" & `hook` (1.2):** Giải thích kéo hộp thiếc ra thì móc sắt bị bẻ cong gãy nên bỏ đi; đồng thời cho đọc mẩu giấy gấp tư ngắn kèm cuộn băng (*"Nghe hết đoạn mưa."*) hoặc bỏ cụm thừa để không trùng với tờ giấy gấp ở câu 1.6.

### Gói 3: Vá continuity thoại, không gian & Save/Load
8. **Thoại 1.2 (Tý ở hành lang):** Bỏ tự động bật trong `openPhoto()` ở Phòng 4; chỉ chạy khi An ra Hành lang (B) gặp Tý.
9. **Thoại bà Sáu trên Sân thượng (`ACTIONS.baSau`):** Khi `!S.pipeDone`, thay bằng câu thoại đúng bối cảnh sân thượng thay vì phát lại thoại 1.1 lúc 08:00.
10. **Nền cho câu 1.8 (`openStranger`):** Bổ sung chi tiết *"đồ đạc trong phòng là của bà cho người thuê mượn"* vào thoại 1.1 và bỏ câu lộ đáp án ở đề câu 1.8.
11. **Không gian Người lạ ở cầu thang (`ACTIONS.stairsDown`):** Khi `S.pipeDone && !S.strangerDone`, thêm tường thuật An nghe tiếng bước chân người lạ dưới cầu thang nên nép nhanh, lách qua hành lang rồi trèo cửa sổ vào lại phòng 4 trước khi ông ta tới cửa.
12. **Đồng bộ Save/Load (`applyServerInv`) & Hint (`ux-common.js`):** Tự khôi phục `tape` khi `S.tinOpen && !S.tapeDone`, lọc bỏ đồ đã dùng xong (`hook`, `dongkey`, `mirror`) khi tải từ server, và đồng bộ gợi ý theo đúng câu chưa giải thay vì đếm `[X/8]`.
