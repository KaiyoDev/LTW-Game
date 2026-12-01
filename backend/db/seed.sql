-- seed.sql
-- Du lieu mau cho game Qua Den, chay SAU file db/schema.sql, chi chay 1 lan tren DB moi.
--   mysql -u root -p qua_den < db/schema.sql
--   mysql -u root -p qua_den < db/seed.sql
-- File schema.sql da chen san 6 chuong, 3 phong chuong 1 va 8 cau do chuong 1
-- (ten khong dau). File nay viet lai ten co dau dung cot truyen, them phong,
-- do vat, vat pham, cau do va manh moi cho du 6 chuong.
-- Ma ket sat nha thuoc 0312 chi nam trong cot dap_an o DB, API khong bao gio
-- tra dap_an ra ngoai, chi doi chieu o phia server khi lam endpoint solve.

USE qua_den;

-- 1. Viet lai ten 6 chuong co dau, dung cot truyen.
UPDATE CHUONG SET
  ten_chuong = 'Can phong khoa trai o hem 41',
  mo_ta = 'Nha tro Sau Lanh, hem 41 Nguyen Trai, Q5. Sang 10/03/1998, 08:00-09:40.'
WHERE ma_chuong = 1;
UPDATE CHUONG SET
  ten_chuong = 'Buoi chieu cuoi o rap Le Thanh',
  mo_ta = 'Rap Le Thanh, Cho Lon. Trua 10/03/1998, 10:30-12:10.'
WHERE ma_chuong = 2;
UPDATE CHUONG SET
  ten_chuong = 'Tiem radio Chinh Phat o Nhat Tao',
  mo_ta = 'Tiem radio Chinh Phat. Chieu 10/03/1998, 14:00-16:20.'
WHERE ma_chuong = 3;
UPDATE CHUONG SET
  ten_chuong = 'Chuyen xe do luc nua dem',
  mo_ta = 'Ben xe Cho Lon. Dem 10/03/1998, 23:10-00:30.'
WHERE ma_chuong = 4;
UPDATE CHUONG SET
  ten_chuong = 'Nha thuoc An Binh va lo thuoc khong nhan',
  mo_ta = 'Nha thuoc An Binh, Q10. Rang sang 11/03/1998, 05:00-07:10.'
WHERE ma_chuong = 5;
UPDATE CHUONG SET
  ten_chuong = 'Nha in Muc Tim trong dem cuoi',
  mo_ta = 'Nha in Muc Tim, Q1. Sang 11/03/1998, 07:30-09:00, truoc gio kiem tra so 09:00.'
WHERE ma_chuong = 6;

-- 2. Viet lai ten 3 phong chuong 1 co dau.
UPDATE PHONG SET ten_phong = 'Phong tro so 4' WHERE ma_phong = 1;
UPDATE PHONG SET ten_phong = 'Hanh lang va cau thang' WHERE ma_phong = 2;
UPDATE PHONG SET ten_phong = 'San thuong phoi do' WHERE ma_phong = 3;

-- 3. Them phong cho chuong 2 den chuong 6. Tong cong du 20 phong.
INSERT INTO PHONG (ma_phong, ma_chuong, ten_phong, thu_tu) VALUES
(4, 2, 'Sanh rap', 1),
(5, 2, 'Phong chieu so 2', 2),
(6, 2, 'Phong may chieu', 3),
(7, 2, 'Hanh lang rap', 4),
(8, 3, 'Mat tien tiem', 1),
(9, 3, 'Gian trong sua chua', 2),
(10, 3, 'Kho linh kien', 3),
(11, 4, 'San ben', 1),
(12, 4, 'Phong ve', 2),
(13, 4, 'Quan nuoc dem', 3),
(14, 5, 'Quay thuoc', 1),
(15, 5, 'Kho thuoc', 2),
(16, 5, 'Phong sau nha thuoc', 3),
(17, 6, 'Xuong in', 1),
(18, 6, 'Phong che ban', 2),
(19, 6, 'Gac luu tru', 3),
(20, 6, 'San sau nha in', 4);

-- 4. Do vat dat trong cac phong. vi_tri_x, vi_tri_y la toa do de frontend dat do vat len anh nen.
INSERT INTO DO_VAT (ma_do_vat, ma_phong, ten_do_vat, vi_tri_x, vi_tri_y) VALUES
(1, 1, 'Cua phong tro so 4', 730, 330),
(2, 1, 'Hop thiec duoi gam giuong', 420, 470),
(3, 1, 'Tu ao go sau ngan keo', 610, 290),
(4, 1, 'Buc anh gia dinh', 195, 190),
(5, 1, 'Chau cay giay', 330, 420),
(6, 1, 'Ban viet va radio cassette', 210, 360),
(7, 6, 'May chieu phim', 400, 180),
(8, 9, 'Radio hong', 250, 300),
(9, 12, 'Bang gio xe chay', 200, 150),
(10, 16, 'Ket sat nha thuoc', 350, 200),
(11, 14, 'Lo thuoc khong nhan', 420, 300),
(12, 19, 'Con dau qua den', 320, 200),
(13, 2, 'Day phoi', 410, 210);

-- 5. Vat pham nhat duoc. Trang so 1 den 6 la thuong khi giai xong moi chuong.
INSERT INTO VAT_PHAM (ma_vat_pham, ten_vat_pham, mo_ta, ma_do_vat) VALUES
(1, 'Chia dong', 'Chia dong nho nhat trong ngan day chau cay giay o Phong tro so 4.', 5),
(2, 'Trang so so 1', 'Trang so tay chep so can that chuyen 19/01: 226 kg (so ghi 240 kg), kep cuong ve rap Le Thanh.', NULL),
(3, 'Trang so so 2', 'Trang so tay chep so can that chuyen 21/01: 224 kg.', NULL),
(4, 'Trang so so 3', 'Trang so tay chep so can that chuyen 05/02: 220 kg.', NULL),
(5, 'Trang so so 4', 'Trang so tay chep so can that chuyen 11/02: 222 kg.', NULL),
(6, 'Trang so so 5', 'Trang so tay chep so can that chuyen 18/02: 218 kg.', NULL),
(7, 'Trang so so 6', 'Trang so tay chep so can that chuyen 25/02: 214 kg.', NULL),
(8, 'Lo thuoc khong nhan', 'Lo thuoc khong nhan, co nang khac thuong so voi chuan 250 gram.', 11),
(9, 'Moc ao uon cong', 'Moc ao sat uon thanh hinh moc cau tren day phoi o hanh lang, luon duoc xuong gam giuong.', 13),
(10, 'Guong cam tay', 'Guong nho nhat cung chia dong trong ngan day chau cay giay, hung nang soi duoc khe toi.', 5);

-- 6. Bo sung mo ta, dap an va vat pham cho 4 cau do chuong 1 trong schema.sql.
UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Chot cua gai theo ranh chu L, day chot xuong roi truot ngang sang trai moi mo duoc cua.',
  dap_an = 'xuong,trai'
WHERE ma_cau_do = 1;
UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Hop thiec nam sau duoi gam giuong, can moc ao uon cong o day phoi hanh lang de keo ra.',
  dap_an = '9',
  ma_vat_pham_can = 9
WHERE ma_cau_do = 2;
UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Chau cay giay co mau nhua o day va vet xuoc cong tren nen gach. Ca tuoi cay khac 3 vach nuoc.',
  dap_an = 'nac5,vach2',
  ma_vat_pham_thuong = 1
WHERE ma_cau_do = 4;
UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Nguoi dan ong la dung ngoai cua so hoi tham phong so 4. Noi doi khop 2 chi tiet ba Sau dan.',
  dap_an = '2',
  ma_vat_pham_thuong = NULL
WHERE ma_cau_do = 8;

-- 7. Cau do mau cho chuong 2 den chuong 6, moi chuong 2 cau.
-- Thanh vien phu trach cot truyen bo sung them cau do theo kich ban 46 cau.
INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(9, 4, 'Ve xem phim cu rach mot goc', 1, 'Ve xem phim buoi chieu cuoi, goc ve rach dung cho ghi ten.', NULL, NULL, NULL),
(10, 5, 'Man chieu rach lo ngan bi mat', 2, 'Man chieu rach mot duong dai, phia sau co ngan nho.', NULL, NULL, 3),
(11, 8, 'Radio hong khong len tieng', 1, 'Radio cua khach gui sua, bat khong len tieng.', NULL, NULL, NULL),
(12, 9, 'Go nhip theo tieng chuong', 2, 'Cau do go nhip duy nhat cua game, go lai dung nhip chuong.', '3-1-2', NULL, 4),
(13, 11, 'Ve xe do nhoe so ghe', 1, 'Ve xe do chuyen nua dem, so ghe bi nhoe khong doc duoc.', NULL, NULL, NULL),
(14, 13, 'So ghi chep cua tai xe thieu mot trang', 2, 'So ghi chep chuyen xe dem thieu dung trang ngay 25/02.', NULL, NULL, 5),
(15, 14, 'Ket sat nha thuoc', 1, 'Ket sat 4 so cua nha thuoc An Binh.', '0312', NULL, NULL),
(16, 14, 'Can lo thuoc tim lo nhe bat thuong', 2, 'Can 3 lo tren can tieu ly, tim ra lo co nang khac thuong so voi chuan 250g.', '203 gram', NULL, 6),
(17, 17, 'May in cu ket giay', 1, 'May in o xuong in ket giay, can thao dung trinh tu.', NULL, NULL, NULL),
(18, 19, 'Gac luu tru toi khong thay duong', 2, 'Gac luu tru nha in Muc Tim, noi chu Bao tron.', 'leo len tu xuong in', NULL, 7);

-- 8. Manh moi goi y cho mot so cau do.
INSERT INTO MANH_MOI (ma_manh_moi, ma_cau_do, noi_dung) VALUES
(1, 1, 'Ranh hinh chu L nghia la phai day chot xuong truoc, roi moi truot ngang sang trai.'),
(2, 4, 'Xoay chau cho mau khop dau vet xuoc, roi tuoi dung vach thu hai cua ca nuoc.'),
(3, 12, 'Nghe ky tieng go cua cua chu Bao trong so bia den.'),
(4, 15, 'Ma ket co 4 so, suy ra tu ngay nhap lo hang ghi trong so cua nha thuoc.'),
(5, 16, 'Lo thuoc nhe hon chuan 47 gram, do la bang chung Long rut thuoc.'),
(6, 18, 'Gac luu tru la noi chu Bao tron, leo len tu xuong in.');

-- 9. Bo sung dap an va manh moi chuan kich ban cho 4 cau do Chuong 1 (1.3, 1.5, 1.6, 1.7).
UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Buc anh gia dinh treo tren tuong canh ban viet. Mat sau co chu but chi mo, soi duoi den ban moi doc duoc.',
  dap_an = 'soi den'
WHERE ma_cau_do = 3;

UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Cuon bang trong hop thiec phat tieng mua rat to, sau do la tieng chuong nha tho vang len. Dem so tieng chuong.',
  dap_an = '6'
WHERE ma_cau_do = 5;

UPDATE CAU_DO SET
  ma_phong = 1,
  mo_ta = 'Ngan keo cua tu ao khoa bang chia dong nho. Ben trong co to giay gap theo nep cu va ban do chia lam 4 goc.',
  dap_an = 'gap theo nep cu',
  ma_vat_pham_can = 1
WHERE ma_cau_do = 6;

UPDATE CAU_DO SET
  ma_phong = 3,
  mo_ta = 'Dung guong cam tay hung vet nang xien vao khe toi duoi bon nuoc, chon dung ong nhua.',
  dap_an = 'dau qua den',
  ma_vat_pham_can = 10,
  ma_vat_pham_thuong = 2
WHERE ma_cau_do = 7;

-- Bo sung manh moi cho cac cau do Chuong 1 con thieu (cau 2, 3, 5, 6, 7, 8).
INSERT INTO MANH_MOI (ma_cau_do, noi_dung) VALUES
(2, 'Hop thiec nam sau duoi gam giuong. Ngoai day phoi o hanh lang co chiec moc ao uon cong.'),
(3, 'Thao buc anh canh ban viet xuong, bat den ban va soi nghieng mat sau anh.'),
(5, 'Nghe het doan mua tren radio cassette, roi dem dung so tieng chuong nha tho vang len.'),
(6, 'Dung chia dong mo ngan keo cua tu ao, roi gap 2 goc doi dien to giay chong len nhau theo nep cu.'),
(7, 'Cam guong cam tay hung vet nang xien vao khe toi duoi bon nuoc, chon ong nhua co dau hieu.'),
(8, 'Chon cau tra loi khop 2 chi tiet ba Sau dan: phong chua cho thue lai, do dac la cua ba Sau cho muon.');

-- 10. Chuong 1, do vat con thieu theo bang phong cua kich ban.
INSERT INTO DO_VAT (ma_do_vat, ma_phong, ten_do_vat, vi_tri_x, vi_tri_y) VALUES
(14, 2, 'Dien thoai ban', 210, 310),
(15, 2, 'Cau thang len san thuong', 695, 264),
(16, 3, 'Bon nuoc', 380, 300),
(17, 3, 'Ong nhua chong nuoc duoi bon', 380, 410);

-- 11. Chuong 2: cap nhat ten phong, do vat, vat pham, du 7 cau do (2.1 -> 2.7) va manh moi.
UPDATE PHONG SET ten_phong = 'Sanh rap va quay ve' WHERE ma_phong = 4;
UPDATE PHONG SET ten_phong = 'Phong chieu' WHERE ma_phong = 5;
UPDATE PHONG SET ten_phong = 'Kho ap phich va phong may' WHERE ma_phong = 6;

INSERT INTO DO_VAT (ma_do_vat, ma_phong, ten_do_vat, vi_tri_x, vi_tri_y) VALUES
(18, 4, 'Quay ve va so cuong ve', 210, 320),
(19, 4, 'So do ghe rap Le Thanh', 430, 210),
(20, 4, 'Tu ap phich sanh (1975)', 590, 240),
(21, 5, 'Hang ghe G (ghe G7)', 460, 410),
(22, 5, 'Loa trai sau man anh', 175, 250),
(23, 6, 'Ke ap phich kho (1962)', 320, 260),
(24, 6, 'Ban lam viec ong Tu va am nuoc', 580, 340);

INSERT INTO VAT_PHAM (ma_vat_pham, ten_vat_pham, mo_ta, ma_do_vat) VALUES
(11, 'Cuong ve G7', 'Cuong ve rap Le Thanh buoi 19h30 ngay 24/02, ghe G7. Sau ve ghi: G7 la ghe, khong phai cho giau.', 18),
(12, 'Den pin quay ve', 'Den pin cua quay ve do chi Phuong cho muon, dung soi khe ghe toi va duong khi cup dien.', 18),
(13, 'Chia phong may', 'Chia khoa phong may va kho ap phich giau trong hop thiec duoi dem ghe G7.', 21),
(14, 'Mau phim nhua', 'Mau phim nhua ngan co dau cheo o khung dau, lay tu hop thiec duoi ghe G7.', 21),
(15, 'Nap hop phim', 'Nap hop phim ong Tu trao cung Trang so so 2, mat trong khac dia chi tiem radio Chinh Phat o Nhat Tao.', 24);

UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 21/01: 224 kg (so ghi 240 kg), kem nap hop phim tiem radio Chinh Phat.' WHERE ma_vat_pham = 3;

UPDATE CAU_DO SET
  ma_phong = 4,
  ten_cau_do = 'Doi chieu cuong ve voi so do ghe',
  thu_tu = 1,
  mo_ta = 'Doi chieu cuong ve G7 ngay 24/02 voi so cuong ve (41 ve) va cham do tren so do ghe.',
  dap_an = 'g7,24/02',
  ma_vat_pham_can = NULL,
  ma_vat_pham_thuong = 12
WHERE ma_cau_do = 9;

UPDATE CAU_DO SET
  ma_phong = 5,
  ten_cau_do = 'Soi den pin tim hop nho trong khe ghe G7',
  thu_tu = 2,
  mo_ta = 'Cam den pin quay ve soi khe rach duoi dem ghe G7 de lay hop thiec chua chia phong may va mau phim.',
  dap_an = 'g7',
  ma_vat_pham_can = 12,
  ma_vat_pham_thuong = 13
WHERE ma_cau_do = 10;

INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(19, 5, 'Lap cuon phim vao may chieu cho khop rang phim', 3, 'Lap mau phim dau co dau cheo vao banh rang tren theo dung chieu hinh ve tay tren than may chieu.', 'dau cheo,khop rang', 14, NULL),
(20, 5, 'Quay may deu tay de doc ba khung hinh', 4, 'Giu toc do tay quay trong vach xanh de doc du 3 khung hinh tren may chieu.', 'chinh phat,224,dau qua', NULL, NULL),
(21, 6, 'Tach lop ap phich dan chong bang hoi nuoc am', 5, 'Soi den pin trong kho ap phich, chon dung tam ap phich ngay 24/02, dung am nuoc am va khan mong lam mem keo roi tach lop dan chong.', '1962,hoi nuoc', 12, NULL),
(22, 5, 'Noi day loa theo hinh dau cam', 6, 'Noi 4 soi day loa den sau man anh vao dung o cam cung hinh de nghe ban ghi am chu Bao.', 'tron,det,vuong,chu thap', NULL, NULL),
(23, 6, 'Doi chat ong Tu bang cuong ve va chia phong may', 7, 'Dua du 2 bang chung (cuong ve G7 cham do va chia phong may) de ong Tu thua nhan chuyen dem 24/02 va trao Trang so so 2.', 'cuong ve,chia phong may', 13, 3);

INSERT INTO MANH_MOI (ma_cau_do, noi_dung) VALUES
(9, 'Mo so cuong ve ngay 24/02 (41 ve) va xem cham muc do o ghe G7 tren so do ghe sau quay.'),
(10, 'Cam Den pin quay ve, vao Phong chieu va soi dung khe dem rach duoi ghe G7.'),
(19, 'Dat dau phim co dau cheo vao banh rang tren, xoay khop rang theo chieu mui ten ve tay tren than may.'),
(20, 'Giu tay quay trong vach xanh de doc du 3 khung hinh tren may chieu.'),
(21, 'Soi chan ap phich trong kho, chon dung ban in ngay 24/02 (khong phai ban 1975 o sanh), phu khan ho hoi nuoc am truoc khi tach.'),
(22, 'Noi 4 day loa den theo dung hinh dau cam: tron -> tron, det -> det, vuong -> vuong, chu thap -> chu thap.'),
(23, 'Doi chat ong Tu bang ca hai bang chung: cuong ve G7 co cham do va chia khoa phong may.');

-- 12. Chuong 3: 4 phong, do vat, vat pham, du 8 cau do (3.1 -> 3.8) va manh moi.
UPDATE PHONG SET ma_chuong = 3, ten_phong = 'Gac xep nho', thu_tu = 4 WHERE ma_phong = 7;
UPDATE PHONG SET ten_phong = 'Mat tien va quay tiem', thu_tu = 1 WHERE ma_phong = 8;
UPDATE PHONG SET ten_phong = 'Ban sua chua', thu_tu = 2 WHERE ma_phong = 9;
UPDATE PHONG SET ten_phong = 'Kho linh kien', thu_tu = 3 WHERE ma_phong = 10;

INSERT INTO DO_VAT (ma_do_vat, ma_phong, ten_do_vat, vi_tri_x, vi_tri_y) VALUES
(25, 8, 'Cua tiem va chuong cua', 140, 290),
(26, 8, 'Quay go va so nhan may', 460, 310),
(27, 9, 'Ban sua chua va hop dung cu', 360, 330),
(28, 10, 'Ke linh kien va 2 chiec radio', 310, 260),
(29, 10, 'Ong nhua hep dung vit', 560, 360),
(30, 7, 'Chong thung do cu', 340, 380),
(31, 7, 'Ong thong gio va quat tay quay', 560, 190);

INSERT INTO VAT_PHAM (ma_vat_pham, ten_vat_pham, mo_ta, ma_do_vat) VALUES
(16, 'Radio chu Bao', 'Chiec radio cassette cua chu Bao trong kho, mat duoi co dau khac hinh qua nho cua ong Chinh.', 28),
(17, 'Tua vit nho', 'Tua vit nho lay tu hop dung cu tren ban sua chua, dung mo nap ong thong gio.', 27),
(18, 'Nam cham nho', 'Thoi nam cham nho tren ban sua chua, co the buoc vao day du de hut vit sat.', 27),
(19, 'Cuon day du', 'Cuon day du ben tren ban sua chua, dung ket hop voi nam cham nho.', 27),
(20, 'Nam cham buoc day', 'Nam cham nho da buoc chac vao dau day du, tha duoc xuong ong nhua hep.', 27),
(21, 'Vit nap ong', 'Chiec vit sat giu nap ong thong gio keo len tu ong nhua hep trong kho.', 29),
(22, 'Ve xe do so 7', 'Ve xe do da dung tuyen Sai Gon di Can Tho, xe so 7 ngay 26/02, kep trong ong giay.', 31);

UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 05/02: 220 kg (so ghi 240 kg), kep ve xe do xe so 7 ngay 26/02.' WHERE ma_vat_pham = 4;

UPDATE CAU_DO SET ma_phong = 8, ten_cau_do = 'Go cua theo nhip rieng cua chu Bao', thu_tu = 1, mo_ta = 'Go cua tiem Chinh Phat theo nhip rieng trong so bia den.', dap_an = '2-nghi-3', ma_vat_pham_can = NULL, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 11;
UPDATE CAU_DO SET ma_phong = 8, ten_cau_do = 'Doi chieu so nhan may voi loi ke ong Chinh', thu_tu = 2, mo_ta = 'Xem so nhan may ngay 25/02 de ong Chinh cho len gac xep.', dap_an = '08:30', ma_vat_pham_can = NULL, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 12;

INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(24, 9, 'Van num tan so toi cho het re', 3, 'Chon dung chiec radio cua chu Bao trong kho, van num tan so toi vi tri ro tieng de nghe loi nhan.', 'het re', 16, 17),
(25, 9, 'Chon dung linh kien theo hinh chan cam', 4, 'Chon dung tu dien 3 chan co chan giua dai hon hai chan ben de lap vao mach radio.', '3 chan giua dai', NULL, NULL),
(26, 9, 'Nghe doan bang trong radio va ghi so can', 5, 'Nghe 3 lan can trong bang va chon con so lam bang chung.', '220', NULL, NULL),
(27, 10, 'Keo vit ra khoi ong hep bang nam cham buoc day', 6, 'Ket hop nam cham nho va cuon day du, tha xuong ong nhua hep hut vit sat va keo len tu tu.', 'nam cham day du', 20, 21),
(28, 7, 'Xep thung do cu thanh bac thang len ong thong gio', 7, 'Xep 4 thung do cu thanh bac thang de leo toi nap ong thong gio.', 'to den nho', NULL, NULL),
(29, 7, 'Quay quat tay va mo nap ong thong gio', 8, 'Mo nap ong thong gio va van hanh bo phan tao luong gio de day ong giay ra mieng ong.', 'quat tay', 17, 4);

INSERT INTO MANH_MOI (ma_cau_do, noi_dung) VALUES
(11, 'Bia trong cuon so bia den ghi: go nhu hoi go cua phong tro.'),
(12, 'Mep trang so nhan may ngay 25/02 ghi gio nhan may, khong phai buoi chieu.'),
(24, 'Kiem tra mat duoi hai chiec radio trong kho, chon chiec co dau khac qua, roi van num tan so toi khoang het re.'),
(25, 'O trong tren mach radio can dung tu dien 3 chan, chan giua dai hon hai chan ben.'),
(26, 'Ba lan can trong bang, con so o giua la bang chung.'),
(27, 'Lay nam cham nho va cuon day du tren ban, ghep trong tui do thanh Nam cham buoc day, roi tha xuong ong nhua keo cham.'),
(28, 'Xep 4 thung do cu thanh bac thang tu duoi cung len tren cung.'),
(29, 'Mo nap ong thong gio bang tua vit va vit da keo len, sau do giu nhip quay quat tay trong vach xanh.');

-- 13. Chuong 4, 5, 6: cap nhat ten phong, vat pham va du 23 cau do con lai (tong 46 cau do / 20 phong).
UPDATE PHONG SET ten_phong = 'Quay ve va sanh cho', thu_tu = 1 WHERE ma_phong = 11;
UPDATE PHONG SET ten_phong = 'San do xe', thu_tu = 2 WHERE ma_phong = 12;
UPDATE PHONG SET ten_phong = 'Khoang xe do so 7', thu_tu = 3 WHERE ma_phong = 13;
UPDATE PHONG SET ten_phong = 'Quay thuoc', thu_tu = 1 WHERE ma_phong = 14;
UPDATE PHONG SET ten_phong = 'Phong pha che', thu_tu = 2 WHERE ma_phong = 15;
UPDATE PHONG SET ten_phong = 'Kho thuoc phia sau', thu_tu = 3 WHERE ma_phong = 16;
UPDATE PHONG SET ten_phong = 'Phong bien tap', thu_tu = 1 WHERE ma_phong = 17;
UPDATE PHONG SET ten_phong = 'Xuong in', thu_tu = 2 WHERE ma_phong = 18;
UPDATE PHONG SET ten_phong = 'Kho giay', thu_tu = 3 WHERE ma_phong = 19;
UPDATE PHONG SET ten_phong = 'Gac luu tru', thu_tu = 4 WHERE ma_phong = 20;

INSERT INTO VAT_PHAM (ma_vat_pham, ten_vat_pham, mo_ta, ma_do_vat) VALUES
(23, 'Den pin ben xe', 'Den pin chi Hai o quay ve cho muon de soi bien so va gam ghe xe do.', NULL),
(24, 'Nhan hop do', 'Nhan dan tren hop do nghe cua chu Bao ghi tay: Do cua chuyen 11 thang 02.', NULL),
(25, 'Nhan thung thuoc An Binh', 'Nhan thung thuoc lo 114 ghi noi giao la Nha thuoc An Binh, Quan 10.', NULL),
(26, 'Cuon giay danh sach thung', 'Cuon giay nho giau trong day gia lo thuoc ghi so hieu cac thung bi rut hang lo 114.', NULL),
(27, 'Ban in thu dinh muc tim', 'Ban in thu con dinh vet muc tim dac trung cua nha in Muc Tim, Quan 1.', NULL),
(28, 'Chia tu ho so', 'Chia khoa tu ho so phong bien tap nha in Muc Tim.', NULL),
(29, 'Ban kem that 218kg', 'Ban kem in con so 218 kg chuyen 18/02, mat sau co dau khac nho cua ong Muc.', NULL),
(30, 'Ban in sao Trang 5', 'Ban in sao ro net cua Trang so so 5 vua in xong de giao cong an.', NULL),
(31, 'Ban in thu bi mo', 'To in thu bi mo mot goc tu luot in dau dem 28/02.', NULL);

UPDATE CAU_DO SET ma_phong=11, ten_cau_do='Doc bang gio xe bi mua nhoe duoi den', thu_tu=1, mo_ta='Nghieng bang gio xe duoi anh den sanh de doc ro gio xuat ben xe dem nay.', dap_an='00:15', ma_vat_pham_can=NULL, ma_vat_pham_thuong=NULL WHERE ma_cau_do=13;
UPDATE CAU_DO SET ma_phong=11, ten_cau_do='Doi chieu so ban ve voi ve da dung', thu_tu=2, mo_ta='Doi chieu ve xe da dung ngay 26/02 voi so ban ve chi Hai.', dap_an='ghe 03,my tho', ma_vat_pham_can=NULL, ma_vat_pham_thuong=23 WHERE ma_cau_do=14;
UPDATE CAU_DO SET ma_phong=16, ten_cau_do='Nhap ma ket sat nha thuoc (4 so duy nhat)', thu_tu=7, mo_ta='Xoay ma 4 so suy ra tu ngay nhap lo de mo ket lay Trang so so 5.', dap_an='0312', ma_vat_pham_can=NULL, ma_vat_pham_thuong=6 WHERE ma_cau_do=15;
UPDATE CAU_DO SET ma_phong=14, ten_cau_do='Can lo thuoc tim lo nhe bat thuong', thu_tu=2, mo_ta='Can 3 lo tren can tieu ly, tim ra lo co nang khac thuong so voi chuan 250g.', dap_an='203 gram', ma_vat_pham_can=NULL, ma_vat_pham_thuong=8 WHERE ma_cau_do=16;
UPDATE CAU_DO SET ma_phong=18, ten_cau_do='Giu ap luc may in deu tay trong vach do', thu_tu=4, mo_ta='Giu kim ap luc on dinh suot luot in de in ro ban sao Trang so so 5.', dap_an='vach do', ma_vat_pham_can=29, ma_vat_pham_thuong=30 WHERE ma_cau_do=17;
UPDATE CAU_DO SET ma_phong=20, ten_cau_do='Tra loi dung ky niem chung qua vach ngan', thu_tu=6, mo_ta='Nhac lai dung ky niem chung hoi nho qua vach ngan de chu Bao tin tuong.', dap_an='dieu qua giay bao', ma_vat_pham_can=NULL, ma_vat_pham_thuong=NULL WHERE ma_cau_do=18;

INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(30, 12, 'Tim dung xe so 7 trong san do toi', 3, 'Soi den pin phan biet dung chiec xe cua chu Bao trong san do toi.', 'xe 7,dau qua', 23, NULL),
(31, 13, 'Chinh guong chieu hau soi gam ghe sau', 4, 'Tan dung be mat phan chieu trong khoang xe de soi xuong duoi ghe sau tim vi tri hop do.', 'guong chieu hau', 23, NULL),
(32, 13, 'Truot ba chot hop do theo ba huong', 5, 'Truot ba chot cua hop do theo dung thu tu huong de mo hop.', 'trai,xuong,phai', NULL, 24),
(33, 13, 'Nghe cuon bang re theo ba moc thoi gian', 6, 'Nghe 3 doan cuon bang va ghep thanh manh moi ve chu ky gia o nha thuoc An Binh.', 'ky thay,an binh', NULL, NULL),
(34, 13, 'Doi chat tai xe Nam bang ve va nhan hop', 7, 'Dua du hai bang chung thuyet phuc de tai xe Nam trao Trang so so 4.', 've xe,nhan hop', NULL, 5),
(35, 14, 'Tim lo thuoc lo 114 bang hinh nap lo', 1, 'Chon dung lo thuoc nap khia va co dau hieu duoi day (tranh lo 141 nap thang).', 'nap hinh sao,dau qua', NULL, NULL),
(36, 14, 'Mo day gia lo thuoc bang cach van nguoc chieu', 3, 'Tim cach mo day gia cua lo thuoc de lay cuon giay danh sach thung bi rut.', 'nguoc chieu', 8, 26),
(37, 14, 'Doi chat anh Khoa bang so nhap kho va cuon giay', 4, 'Dua chu ky mau trong so nhap kho va cuon giay danh sach thung de Khoa thua nhan.', 'so nhap kho,cuon giay', NULL, NULL),
(38, 15, 'Nho giot giu dung vach 10 ml trong 3 giay', 5, 'Nho dung dich thu dung vach va giu yen de xac nhan thuoc that.', '10ml,3s', NULL, NULL),
(39, 15, 'Ho nhan thuoc tren den con hien chu chim', 6, 'Ho mat sau nhan thung o khoang cach an toan tren den con de doc ngay nhap lo dau.', '03/12', NULL, NULL),
(40, 16, 'Giu im lang dung luc trong cuoc goi cua Long', 8, 'Gia lam mot nhan vien de quan ly Long cup may trong luc giao lo.', 'nhan vien giao hang', NULL, 27),
(41, 17, 'Dua ban in thu muc tim va so bia den cho ong Muc', 1, 'Go cua dung nhip, dua ban in thu dinh muc tim va dau hieu trong so bia den de vao nha in.', 'muc tim,dau qua', NULL, NULL),
(42, 17, 'Ghep ban thao bi cat theo vet rang cua', 2, 'Ghep du cac dai ban thao theo mep rang cua de xac nhan tong so chuyen hang.', '6 chuyen', NULL, 28),
(43, 18, 'Chon dung ban kem that 218 kg doi chieu Trang 5', 3, 'Phan biet ban kem that voi ban kem gia bang so va dau hieu.', '218 kg,dau khac', NULL, 29),
(44, 19, 'Day xe giay theo ray mo loi len thang gac', 5, 'Chuyen chong giay chan loi bang xe day theo ray toi vach trong de mo duong len gac.', '2 chong giay', NULL, NULL),
(45, 19, 'Hai nguoi cung mo vach ngan gac luu tru', 7, 'Phoi hop cung ba Suong va chu Bao mo vach ngan gac luu tru.', 'giu don bay', NULL, 7),
(46, 17, 'Giao ban in thu bi mo cho Long, giu ban chinh', 8, 'Giao dung to in thu cho Long de giu tron trang goc va ban sao Trang 5 cho cong an.', 'ban in thu bi mo', NULL, NULL);

-- 14. Do vat cho vat pham Chuong 5 & 6 (medlabel, purpleprint, chia tu ho so, ban kem that, copy5) de pickup duoc.
INSERT INTO DO_VAT (ma_do_vat, ma_phong, ten_do_vat, vi_tri_x, vi_tri_y) VALUES
(32, 17, 'Tu ho so', 200, 200),
(33, 18, 'May in cu ket giay', 300, 200),
(34, 14, 'Thung thuoc lo 114', 240, 280),
(35, 16, 'Ket sat nha thuoc', 320, 240),
(36, 18, 'Ban in sao Trang 5', 360, 240);
UPDATE VAT_PHAM SET ma_do_vat = 32 WHERE ma_vat_pham = 28;
UPDATE VAT_PHAM SET ma_do_vat = 33 WHERE ma_vat_pham = 29;
UPDATE VAT_PHAM SET ma_do_vat = 34 WHERE ma_vat_pham = 25;
UPDATE VAT_PHAM SET ma_do_vat = 35 WHERE ma_vat_pham = 27;
UPDATE VAT_PHAM SET ma_do_vat = 36 WHERE ma_vat_pham = 30;
