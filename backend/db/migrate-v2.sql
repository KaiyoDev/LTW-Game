-- migrate-v2.sql
-- Mo rong DB theo yeu cau nhom: Role Admin, Luot goi y (nap goi y), va bang DANH_GIA khao sat nguoi dung.
USE qua_den;

CREATE TABLE IF NOT EXISTS DANH_GIA (
  ma_danh_gia INT AUTO_INCREMENT PRIMARY KEY,
  ma_nguoi_choi INT NULL,
  ten_hien_thi VARCHAR(80) NOT NULL,
  so_sao TINYINT NOT NULL,
  do_kho VARCHAR(40) NOT NULL DEFAULT 'Vua phai',
  nhan_xet TEXT NULL,
  ngay_tao TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_danh_gia_nguoi_choi FOREIGN KEY (ma_nguoi_choi) REFERENCES NGUOI_CHOI(ma_nguoi_choi) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Them vai_tro, luot_goi_y vao NGUOI_CHOI neu chua co.
-- MySQL 8.4 khong ho tro ADD COLUMN IF NOT EXISTS, nen kiem tra INFORMATION_SCHEMA truoc.
SET @db = DATABASE();

SET @sql_vai_tro = (
  SELECT IF(COUNT(*) = 0,
    'ALTER TABLE NGUOI_CHOI ADD COLUMN vai_tro VARCHAR(20) NOT NULL DEFAULT ''player''',
    'SELECT ''vai_tro da ton tai''')
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = @db AND TABLE_NAME = 'NGUOI_CHOI' AND COLUMN_NAME = 'vai_tro'
);
PREPARE stmt FROM @sql_vai_tro;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql_luot_goi_y = (
  SELECT IF(COUNT(*) = 0,
    'ALTER TABLE NGUOI_CHOI ADD COLUMN luot_goi_y INT NOT NULL DEFAULT 3',
    'SELECT ''luot_goi_y da ton tai''')
  FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = @db AND TABLE_NAME = 'NGUOI_CHOI' AND COLUMN_NAME = 'luot_goi_y'
);
PREPARE stmt FROM @sql_luot_goi_y;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
