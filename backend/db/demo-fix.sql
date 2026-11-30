-- demo-fix.sql
-- Cap nhat toan bo 8 cau do Chuong 1 va 7 cau do Chuong 2 khop chuan kich ban 00-cot-truyen.md.
-- Chay file nay trong HeidiSQL (Laragon) tren database qua_den dang co.

USE qua_den;

-- Chuong 1: 8 cau do
UPDATE CAU_DO SET ma_phong = 1, dap_an = 'xuong,trai', ma_vat_pham_can = NULL, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 1;
UPDATE CAU_DO SET ma_phong = 1, dap_an = '9', ma_vat_pham_can = 9, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 2;
UPDATE CAU_DO SET ma_phong = 1, dap_an = 'soi den', ma_vat_pham_can = NULL, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 3;
UPDATE CAU_DO SET ma_phong = 1, dap_an = 'nac5,vach2', ma_vat_pham_can = NULL, ma_vat_pham_thuong = 1 WHERE ma_cau_do = 4;
UPDATE CAU_DO SET ma_phong = 1, dap_an = '6', ma_vat_pham_can = NULL, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 5;
UPDATE CAU_DO SET ma_phong = 1, dap_an = 'gap theo nep cu', ma_vat_pham_can = 1, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 6;
UPDATE CAU_DO SET ma_phong = 3, dap_an = 'dau qua den', ma_vat_pham_can = 10, ma_vat_pham_thuong = 2 WHERE ma_cau_do = 7;
UPDATE CAU_DO SET ma_phong = 1, dap_an = '2', ma_vat_pham_can = NULL, ma_vat_pham_thuong = NULL WHERE ma_cau_do = 8;

-- Chuong 2: 3 phong chinh, do vat, vat pham, 7 cau do (2.1 -> 2.7) va manh moi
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
(24, 6, 'Ban lam viec ong Tu va am nuoc', 580, 340)
ON DUPLICATE KEY UPDATE ten_do_vat = VALUES(ten_do_vat), ma_phong = VALUES(ma_phong);

INSERT INTO VAT_PHAM (ma_vat_pham, ten_vat_pham, mo_ta, ma_do_vat) VALUES
(11, 'Cuong ve G7', 'Cuong ve rap Le Thanh buoi 19h30 ngay 24/02, ghe G7. Sau ve ghi: G7 la ghe, khong phai cho giau.', 18),
(12, 'Den pin quay ve', 'Den pin cua quay ve do chi Phuong cho muon, dung soi khe ghe toi va duong khi cup dien.', 18),
(13, 'Chia phong may', 'Chia khoa phong may va kho ap phich giau trong hop thiec duoi dem ghe G7.', 21),
(14, 'Mau phim nhua', 'Mau phim nhua ngan co dau cheo o khung dau, lay tu hop thiec duoi ghe G7.', 21),
(15, 'Nap hop phim', 'Nap hop phim ong Tu trao cung Trang so so 2, mat trong khac dia chi tiem radio Chinh Phat o Nhat Tao.', 24)
ON DUPLICATE KEY UPDATE ten_vat_pham = VALUES(ten_vat_pham), mo_ta = VALUES(mo_ta);

UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 21/01: 224 kg (so ghi 240 kg), kem nap hop phim tiem radio Chinh Phat.' WHERE ma_vat_pham = 3;

INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(9, 4, 'Doi chieu cuong ve voi so do ghe', 1, 'Doi chieu cuong ve G7 ngay 24/02 voi so cuong ve (41 ve) va cham do tren so do ghe.', 'g7,24/02', NULL, 12),
(10, 5, 'Soi den pin tim hop nho trong khe ghe G7', 2, 'Cam den pin quay ve soi khe rach duoi dem ghe G7 de lay hop thiec chua chia phong may va mau phim.', 'g7', 12, 13),
(19, 5, 'Lap cuon phim vao may chieu cho khop rang phim', 3, 'Lap mau phim dau co dau cheo vao banh rang tren theo dung chieu hinh ve tay tren than may chieu.', 'dau cheo,khop rang', 14, NULL),
(20, 5, 'Quay may deu tay de doc ba khung hinh', 4, 'Giu toc do tay quay trong vach xanh de doc du 3 khung hinh tren may chieu.', 'chinh phat,224,dau qua', NULL, NULL),
(21, 6, 'Tach lop ap phich dan chong bang hoi nuoc am', 5, 'Soi den pin trong kho ap phich, chon dung tam ap phich ngay 24/02, dung am nuoc am va khan mong lam mem keo roi tach lop dan chong.', '1962,hoi nuoc', 12, NULL),
(22, 5, 'Noi day loa theo hinh dau cam', 6, 'Noi 4 soi day loa den sau man anh vao dung o cam cung hinh de nghe ban ghi am chu Bao.', 'tron,det,vuong,chu thap', NULL, NULL),
(23, 6, 'Doi chat ong Tu bang cuong ve va chia phong may', 7, 'Dua du 2 bang chung (cuong ve G7 cham do va chia phong may) de ong Tu thua nhan chuyen dem 24/02 va trao Trang so so 2.', 'cuong ve,chia phong may', 13, 3)
ON DUPLICATE KEY UPDATE ma_phong = VALUES(ma_phong), ten_cau_do = VALUES(ten_cau_do), thu_tu = VALUES(thu_tu), mo_ta = VALUES(mo_ta), dap_an = VALUES(dap_an), ma_vat_pham_can = VALUES(ma_vat_pham_can), ma_vat_pham_thuong = VALUES(ma_vat_pham_thuong);

INSERT INTO MANH_MOI (ma_manh_moi, ma_cau_do, noi_dung) VALUES
(13, 9, 'Mo so cuong ve ngay 24/02 (41 ve) va xem cham muc do o ghe G7 tren so do ghe sau quay.'),
(14, 10, 'Cam Den pin quay ve, vao Phong chieu va soi dung khe dem rach duoi ghe G7.'),
(15, 19, 'Dat dau phim co dau cheo vao banh rang tren, xoay khop rang theo chieu mui ten ve tay tren than may.'),
(16, 20, 'Giu tay quay trong vach xanh de doc du 3 khung hinh tren may chieu.'),
(17, 21, 'Soi chan ap phich trong kho, chon dung ban in ngay 24/02 (khong phai ban 1975 o sanh), phu khan ho hoi nuoc am truoc khi tach.'),
(18, 22, 'Noi 4 day loa den theo dung hinh dau cam: tron -> tron, det -> det, vuong -> vuong, chu thap -> chu thap.'),
(19, 23, 'Doi chat ong Tu bang ca hai bang chung: cuong ve G7 co cham do va chia khoa phong may.')
ON DUPLICATE KEY UPDATE noi_dung = VALUES(noi_dung);

-- Chuong 3: 4 phong (chuyen phong 7 thanh Gac xep nho de du 4 phong), do vat, vat pham, 8 cau do (3.1 -> 3.8)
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
(31, 7, 'Ong thong gio va quat tay quay', 560, 190)
ON DUPLICATE KEY UPDATE ten_do_vat = VALUES(ten_do_vat), ma_phong = VALUES(ma_phong);

INSERT INTO VAT_PHAM (ma_vat_pham, ten_vat_pham, mo_ta, ma_do_vat) VALUES
(16, 'Radio chu Bao', 'Chiec radio cassette cua chu Bao trong kho, mat duoi co dau khac hinh qua nho cua ong Chinh.', 28),
(17, 'Tua vit nho', 'Tua vit nho lay tu hop dung cu tren ban sua chua, dung mo nap ong thong gio.', 27),
(18, 'Nam cham nho', 'Thoi nam cham nho tren ban sua chua, co the buoc vao day du de hut vit sat.', 27),
(19, 'Cuon day du', 'Cuon day du ben tren ban sua chua, dung ket hop voi nam cham nho.', 27),
(20, 'Nam cham buoc day', 'Nam cham nho da buoc chac vao dau day du, tha duoc xuong ong nhua hep.', 27),
(21, 'Vit nap ong', 'Chiec vit sat giu nap ong thong gio keo len tu ong nhua hep trong kho.', 29),
(22, 'Ve xe do so 7', 'Ve xe do da dung tuyen Sai Gon di Can Tho, xe so 7 ngay 26/02, kep trong ong giay.', 31)
ON DUPLICATE KEY UPDATE ten_vat_pham = VALUES(ten_vat_pham), mo_ta = VALUES(mo_ta);

UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 05/02: 220 kg (so ghi 240 kg), kep ve xe do xe so 7 ngay 26/02.' WHERE ma_vat_pham = 4;

INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(11, 8, 'Go cua theo nhip rieng cua chu Bao', 1, 'Go cua tiem Chinh Phat theo nhip rieng trong so bia den.', '2-nghi-3', NULL, NULL),
(12, 8, 'Doi chieu so nhan may voi loi ke ong Chinh', 2, 'Xem so nhan may ngay 25/02 de ong Chinh cho len gac xep.', '08:30', NULL, NULL),
(24, 9, 'Van num tan so toi cho het re', 3, 'Chon dung chiec radio co dau khac qua duoi day trong kho, van num tan so toi khoang het re nghe loi nhan chu Bao.', 'het re', 16, 17),
(25, 9, 'Chon dung linh kien theo hinh chan cam', 4, 'Chon dung tu dien 3 chan co chan giua dai hon hai chan ben de lap vao mach radio.', '3 chan giua dai', NULL, NULL),
(26, 9, 'Nghe doan bang trong radio va ghi so can', 5, 'Nghe 3 lan can trong bang va chon con so lam bang chung.', '220', NULL, NULL),
(27, 10, 'Keo vit ra khoi ong hep bang nam cham buoc day', 6, 'Ket hop nam cham nho va cuon day du, tha xuong ong nhua hep hut vit sat va keo len tu tu.', 'nam cham day du', 20, 21),
(28, 7, 'Xep thung do cu thanh bac thang len ong thong gio', 7, 'Xep 4 thung do cu thanh bac thang de leo toi nap ong thong gio.', 'to den nho', NULL, NULL),
(29, 7, 'Quay quat tay va mo nap ong thong gio', 8, 'Dung tua vit va vit dung mo nap ong thong gio, quay quat tay deu de gio day ong giay ra mieng ong.', 'quat tay', 17, 4)
ON DUPLICATE KEY UPDATE ma_phong = VALUES(ma_phong), ten_cau_do = VALUES(ten_cau_do), thu_tu = VALUES(thu_tu), mo_ta = VALUES(mo_ta), dap_an = VALUES(dap_an), ma_vat_pham_can = VALUES(ma_vat_pham_can), ma_vat_pham_thuong = VALUES(ma_vat_pham_thuong);

INSERT INTO MANH_MOI (ma_manh_moi, ma_cau_do, noi_dung) VALUES
(20, 11, 'Bia trong cuon so bia den ghi: go nhu hoi go cua phong tro.'),
(21, 12, 'Mep trang so nhan may ngay 25/02 ghi gio nhan may, khong phai buoi chieu.'),
(22, 24, 'Kiem tra mat duoi hai chiec radio trong kho, chon chiec co dau khac qua, roi van num tan so toi khoang het re.'),
(23, 25, 'O trong tren mach radio can dung tu dien 3 chan, chan giua dai hon hai chan ben.'),
(24, 26, 'Ba lan can la 221 kg, 219 kg va 220 kg. Con so o giua la 220 kg.'),
(25, 27, 'Lay nam cham nho va cuon day du tren ban, ghep trong tui do thanh Nam cham buoc day, roi tha xuong ong nhua keo cham.'),
(26, 28, 'Xep 4 thung do cu theo thu tu tu to nhat o duoi cung toi nho nhat o tren cung.'),
(27, 29, 'Mo nap ong thong gio bang tua vit va vit da keo len, sau do giu nhip quay quat tay trong vach xanh.')
ON DUPLICATE KEY UPDATE noi_dung = VALUES(noi_dung);

-- Chuong 4, 5, 6: cap nhat ten 10 phong con lai cho khop 100% kich ban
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
(31, 'Ban in thu bi mo', 'To in thu bi mo mot goc tu luot in dau dem 28/02.', NULL)
ON DUPLICATE KEY UPDATE ten_vat_pham = VALUES(ten_vat_pham), mo_ta = VALUES(mo_ta);

UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 11/02: 222 kg (so ghi 240 kg), kem nhan thung thuoc An Binh.' WHERE ma_vat_pham = 5;
UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 18/02: 218 kg (so ghi 240 kg), kem ban in thu dinh muc tim.' WHERE ma_vat_pham = 6;
UPDATE VAT_PHAM SET mo_ta = 'Trang so tay chep so can that chuyen 25/02: 214 kg (so ghi 240 kg), tong lech 6 chuyen la 116 kg.' WHERE ma_vat_pham = 7;

-- Chuong 4: 7 cau do (4.1 -> 4.7)
INSERT INTO CAU_DO (ma_cau_do, ma_phong, ten_cau_do, thu_tu, mo_ta, dap_an, ma_vat_pham_can, ma_vat_pham_thuong) VALUES
(13, 11, 'Doc bang gio xe bi mua nhoe duoi den', 1, 'Nghieng bang gio xe duoi anh den sanh de doc ro gio xuat ben xe dem nay.', '00:15', NULL, NULL),
(14, 11, 'Doi chieu so ban ve voi ve da dung', 2, 'Doi chieu ve xe da dung ngay 26/02 voi so ban ve chi Hai.', 'ghe 03,my tho', NULL, 23),
(30, 12, 'Tim dung xe so 7 trong san do toi', 3, 'Soi den pin phan biet xe so 7 (co dau qua khac dau vet xuoc chan bun) voi xe so 9.', 'xe 7,dau qua', 23, NULL),
(31, 13, 'Chinh guong chieu hau soi gam ghe sau', 4, 'Xoay guong chieu hau phan chieu vet den pin xuong duoi ghe sau tim vi tri hop do.', 'guong chieu hau', 23, NULL),
(32, 13, 'Truot ba chot hop do theo ba huong', 5, 'Truot ba chot cua hop do theo dung thu tu huong de mo hop.', 'trai,xuong,phai', NULL, 24),
(33, 13, 'Nghe cuon bang re theo ba moc thoi gian', 6, 'Nghe 3 doan cuon bang va ghep thanh manh moi ve chu ky gia o nha thuoc An Binh.', 'ky thay,an binh', NULL, NULL),
(34, 13, 'Doi chat tai xe Nam bang ve va nhan hop', 7, 'Dua du ve xe da dung va nhan hop ghi chuyen 11/02 de tai xe Nam trao Trang so so 4.', 've xe,nhan hop', NULL, 5),
-- Chuong 5: 8 cau do (5.1 -> 5.8)
(35, 14, 'Tim lo thuoc lo 114 bang hinh nap lo', 1, 'Chon dung lo thuoc nap khia va co dau hieu duoi day (tranh lo 141 nap thang).', 'nap hinh sao,dau qua', NULL, NULL),
(16, 14, 'Can lo thuoc tim lo nhe bat thuong', 2, 'Can 3 lo tren can tieu ly, tim ra lo co nang khac thuong so voi chuan 250g.', '203 gram', NULL, 8),
(36, 14, 'Mo day gia lo thuoc bang cach van nguoc chieu', 3, 'Tim cach mo day gia cua lo thuoc de lay cuon giay danh sach thung bi rut.', 'nguoc chieu', 8, 26),
(37, 14, 'Doi chat anh Khoa bang so nhap kho va cuon giay', 4, 'Dua chu ky mau trong so nhap kho va cuon giay danh sach thung de Khoa thua nhan.', 'so nhap kho,cuon giay', NULL, NULL),
(38, 15, 'Nho giot giu dung vach 10 ml trong 3 giay', 5, 'Nho dung dich thu dung vach va giu yen de xac nhan thuoc that.', '10ml,3s', NULL, NULL),
(39, 15, 'Ho nhan thuoc tren den con hien chu chim', 6, 'Ho mat sau nhan thung o khoang cach an toan tren den con de doc ngay nhap lo dau.', '03/12', NULL, NULL),
(15, 16, 'Nhap ma ket sat nha thuoc (4 so duy nhat)', 7, 'Xoay ma 4 so suy ra tu ngay nhap lo de mo ket lay Trang so so 5.', '0312', NULL, 6),
(40, 16, 'Giu im lang dung luc trong cuoc goi cua Long', 8, 'Gia lam mot nhan vien de quan ly Long cup may trong luc giao lo.', 'nhan vien giao hang', NULL, 27),
-- Chuong 6: 8 cau do (6.1 -> 6.8)
(41, 17, 'Dua ban in thu muc tim va so bia den cho ong Muc', 1, 'Go cua dung nhip, dua ban in thu dinh muc tim va dau hieu trong so bia den de vao nha in.', 'muc tim,dau qua', NULL, NULL),
(42, 17, 'Ghep ban thao bi cat theo vet rang cua', 2, 'Ghep du cac dai ban thao theo mep rang cua de xac nhan tong so chuyen hang.', '6 chuyen', NULL, 28),
(43, 18, 'Chon dung ban kem that 218 kg doi chieu Trang 5', 3, 'Phan biet ban kem that voi ban kem gia bang so va dau hieu.', '218 kg,dau khac', NULL, 29),
(17, 18, 'Giu ap luc may in deu tay trong vach do', 4, 'Giu kim ap luc trong vach do suot luot in de in ro ban sao Trang so so 5.', 'vach do', 29, 30),
(44, 19, 'Day xe giay theo ray mo loi len thang gac', 5, 'Chuyen chong giay chan loi bang xe day theo ray toi vach trong de mo duong len gac.', '2 chong giay', NULL, NULL),
(18, 20, 'Tra loi dung ky niem chung qua vach ngan', 6, 'Nhac lai ky niem con dieu hinh con qua bang giay bao de chu Bao tin tuong.', 'dieu qua giay bao', NULL, NULL),
(45, 19, 'Hai nguoi cung mo vach ngan gac luu tru', 7, 'Keo va giu don bay ben kho giay trong luc ba Suong va chu Bao quay tay trong gac.', 'giu don bay', NULL, 7),
(46, 17, 'Giao ban in thu bi mo cho Long, giu ban chinh', 8, 'Giao dung to in thu cho Long de giu tron trang goc va ban sao Trang 5 cho cong an.', 'ban in thu bi mo', NULL, NULL)
ON DUPLICATE KEY UPDATE ma_phong = VALUES(ma_phong), ten_cau_do = VALUES(ten_cau_do), thu_tu = VALUES(thu_tu), mo_ta = VALUES(mo_ta), dap_an = VALUES(dap_an), ma_vat_pham_can = VALUES(ma_vat_pham_can), ma_vat_pham_thuong = VALUES(ma_vat_pham_thuong);

-- Do vat cho vat pham Chương 6 (chia tu ho so, ban kem that) de pickup duoc.
INSERT INTO DO_VAT (ma_do_vat, ma_phong, ten_do_vat, vi_tri_x, vi_tri_y) VALUES
(32, 17, 'Tu ho so', 200, 200),
(33, 18, 'May in cu ket giay', 300, 200)
ON DUPLICATE KEY UPDATE ten_do_vat = VALUES(ten_do_vat), ma_phong = VALUES(ma_phong);
UPDATE VAT_PHAM SET ma_do_vat = 32 WHERE ma_vat_pham = 28;
UPDATE VAT_PHAM SET ma_do_vat = 33 WHERE ma_vat_pham = 29;
