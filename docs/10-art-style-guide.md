# Quạ Đen 1998: Art Style Guide (Chuẩn Mỹ Thuật Đồng Bộ Cho Mọi Subagent)

Tài liệu này quy định **phong cách mỹ thuật chính thức** của game *Quạ Đen: Sáu Vụ Án Sài Gòn 1998* để mọi AI agent / subagent và thành viên Nhóm 5 vẽ **đồng bộ 100%** toàn bộ 6 chương (20 phòng 2D + 46 modal câu đố + vật phẩm túi đồ).

---

## 1. Tên phong cách (Style Identity)

- **Tên gọi:** **Saigon 1998 Rusty Lake Hand-Crafted Vector Noir**
- **Cảm hứng cốt lõi:** Đồ họa 2D vẽ tay phẳng có chiều sâu kiểu *Rusty Lake / Cube Escape*, kết hợp kiến trúc và ánh sáng **Sài Gòn 1998** (tường vôi cũ, gạch bông caro, gỗ gụ, đất nung, đồng thau, giấy báo ố vàng, inox & nhựa cổ).
- **Tách bạch rõ 2 lớp thị giác:**
  1. **UI Shell (Khung ngoài, thanh trên, túi đồ, modal):** Phong cách hiện đại sắc nét kiểu editorial noir (nền đen tuyền `#000000`, panel `#0e0e10`, thanh điều hướng đỏ thẫm `#640e0e -> #480909`, điểm nhấn đỏ `#e04338`, chữ trắng `#ffffff`, font `Be Vietnam Pro` + `JetBrains Mono`).
  2. **Thế giới game 2D (SVG phòng, vật phẩm, minh họa trong modal):** Ấm áp, hoài cổ 1998, đổ bóng có lớp và ánh sáng đúng theo **giờ thực tế của chương**.

---

## 2. Bảng màu & Ánh sáng theo 6 chương

| Chương | Khung giờ & Bối cảnh | Bầu trời / Ánh sáng chủ đạo | Tông màu vật liệu chính |
| :--- | :--- | :--- | :--- |
| **Chương 1** | 08:00 - 09:40 sáng · Hẻm 41 Q.5 | Trời sáng sớm ấm `#6faed1 -> #f2dfb6`, nắng vàng xiên `#fff4c2` | Tường rêu `#4e5b54`, gỗ gụ `#5d3f2a`, đất nung `#a85d38`, gạch bông `#4e3d30` |
| **Chương 2** | 10:30 trưa · Rạp Lệ Thanh (cúp điện) | Rạp tối trầm `#1b0e0e`, tia đèn máy chiếu 35mm `#ffebb3` | Nhung đỏ sẫm `#631a1a`, vàng đồng `#cfa95c`, giấy áp phích `#e6dcc0` |
| **Chương 3** | 14:00 chiều · Tiệm Radio Nhật Tảo | Nắng chiều hổ phách `#d9b26f` rọi qua cửa sắt | Gỗ cũ `#543a27`, vỏ radio xám than `#26282e`, bảng mạch xanh `#2a4a3c` |
| **Chương 4** | 23:10 đêm mưa · Bến xe Chợ Lớn | Trời đêm mưa `#0c1722`, đèn đường vàng đục `#e3c378`, mưa xiên | Thân xe đò xanh lam cũ `#244a5c`, sọc kem `#e5dac0`, nhựa đường ướt `#192028` |
| **Chương 5** | 05:00 rạng sáng · Nhà thuốc An Bình | Ánh sáng rạng sáng xanh lục `#162d28` + đèn bàn hổ phách | Tủ thuốc gỗ sơn xanh `#1f3b34`, lọ thủy tinh nâu `#9c5c32`, thép két `#2a3136` |
| **Chương 6** | 07:30 sáng · Nhà in Mực Tím Q.1 | Sáng sớm xuyên mái tôn + ánh mực tím đặc trưng | Máy in thép xám `#2b2f36`, khay mực tím `#522c6e`, giấy in thử `#ede5cf` |

---

## 3. 6 nguyên tắc vàng khi vẽ SVG (BẮT BUỘC)

1. **Cấm hình khối phẳng đơn điệu:** Không bao giờ vẽ vật thể chỉ bằng 1 hình tròn hoặc 1 hình chữ nhật phẳng. Mọi vật thể chính phải có đủ **3 lớp**:
   - Khối nền dùng `linearGradient` hoặc `radialGradient` (tạo khối 3D nhẹ).
   - Viền nét mực vẽ tay gọn gàng (`stroke="#1d140e"` hoặc `#2b1e14`, `stroke-width="1.5"` đến `2.5`, bo góc mềm `stroke-linecap="round"`).
   - Chi tiết chất liệu: vân gỗ, đường rạn đất nung, gân lá, đinh tán kim loại, vệt bóng kính (glass sheen), và **đổ bóng tiếp xúc** (`<ellipse fill="#000" opacity=".28"/>`) dưới đáy.
2. **Hoa lá & nhân vật phải có dáng tự nhiên:**
   - Cây hoa giấy: thân gỗ phân nhánh, nhiều lớp lá xanh đậm/vừa/nhạt có gân, cụm hoa 3 cánh giấy đỏ tím có nhụy kem (tuyệt đối không vẽ chấm tròn hồng phẳng).
   - Nhân vật & chân dung: giữ đồng nhất nét vẽ Rusty Lake (mắt chấm đen đậm, chân mày sắc, viền nét tối gọn, màu da ấm `#d9c3a5`).
3. **Đặt prefix duy nhất cho mọi `id` trong `<defs>`:**
   - Phòng dùng prefix `rA_`, `rB_`, `rC_`...; modal dùng prefix theo mã câu đố (`p14_`, `p21_`, ...) để không bao giờ xung đột gradient giữa các SVG trên cùng trang.
4. **Quy tắc bố cục Modal Câu Đố (không bao giờ tràn hay cắt chữ):**
   - Modal có 2 bước / 2 cụm tương tác (ví dụ: Xoay chậu + Rót nước) **BẮT BUỘC dùng bố cục 2 cột ngang (`.puzzle-split`)** trên PC (tự xếp dọc trên mobile `<= 640px`).
   - Tổng chiều cao nội dung modal phải nằm gọn trong **1 khung màn hình PC (`<= 82vh`)**, không được làm tràn nút bấm xuống dưới hay phải cuộn dọc.
   - Mọi chữ số / vạch chia trong SVG (`1`, `2`, `3`...) phải cách mép `viewBox` tối thiểu `14px` để không bao giờ bị cắt mất nửa chữ.
5. **Typography chuẩn tiếng Việt:**
   - Mọi `<text>` trong SVG chỉ dùng `font-family="Be Vietnam Pro, sans-serif"` hoặc `JetBrains Mono, monospace`. Tuyệt đối không dùng `Georgia` hay `serif` hệ thống (gây tách dấu `ố`, `ế`).
6. **Không phá vỡ logic & hotspot:**
   - Giữ nguyên tuyệt đối tọa độ `viewBox="0 0 800 600"` cho phòng, không đổi vị trí hotspot `%`, giữ nguyên mọi `id` phần tử động (`#deskLampGlow`, `#potDoneGlow`, `#hookOnWire`, `#potFace`, `#jugFace`...) và không dùng ký tự em dash trong chữ hiển thị.

---

## 4. Prompt mẫu giao việc cho Subagent vẽ đồng bộ

Khi giao subagent vẽ lại phòng hoặc modal câu đố cho bất kỳ chương nào, đính kèm đoạn chỉ dẫn sau:

```text
Đọc kỹ `docs/10-art-style-guide.md` trước khi vẽ.
Vẽ lại SVG theo đúng phong cách "Saigon 1998 Rusty Lake Hand-Crafted Vector Noir":
- Đủ 3 lớp (gradient tạo khối + viền mực gọn + chi tiết chất liệu & đổ bóng tiếp xúc).
- Ánh sáng và bảng màu đúng khung giờ của chương trong mục 2.
- Prefix toàn bộ gradient/defs ID riêng để không trùng.
- Nếu là modal có 2 bước/2 cụm hình, bắt buộc dùng layout 2 cột `.puzzle-split`, không bị cắt chữ và vừa gọn 1 màn hình PC không cần cuộn.
- Chỉ dùng font "Be Vietnam Pro, sans-serif" / "JetBrains Mono, monospace", không dùng em dash, giữ nguyên mọi ID động và tọa độ hotspot.
```
