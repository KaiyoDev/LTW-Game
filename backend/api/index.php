<?php
// api/index.php
// Router API cho game Qua Den. Chay bang PHP co san, khong dung framework.
// Cach goi: /backend/api/?action=ten_endpoint
// Vi du: GET  /backend/api/?action=chapters
//         POST /backend/api/?action=login
// Moi tra loi deu la JSON dang { ok: true, data: ... }
// hoac { ok: false, error: "..." }, kem ma HTTP dung.
//
// DANH SACH 11 ENDPOINT (da chay duoc):
//   register    POST  dang ky tai khoan moi, bang NGUOI_CHOI
//   login       POST  dang nhap, mo session
//   logout      POST  dang xuat, huy session
//   chapter     GET   chi tiet 1 chuong: phong, do vat, cau do, manh moi (khong co dap_an)
//   inventory   GET   tui do cua nguoi choi (can dang nhap)
//   pickup      POST  nhat vat pham vao tui do (can dang nhap)
//   solve       POST  giai cau do, doi chieu dap an o server (can dang nhap)
//   save        POST  luu game, bang LUU_GAME + TIEN_DO_CAU_DO (can dang nhap)
//   load        GET   tai ban luu moi nhat, kem tien do cau do (can dang nhap)
//   leaderboard GET   xem bang xep hang theo chuong
//   leaderboard POST  ghi diem len bang xep hang, bang BANG_XEP_HANG (can dang nhap)
//   chapters    GET   danh sach 6 chuong, kem so phong

require __DIR__ . '/../config.php';

// Bat session de giu dang nhap. Frontend goi fetch kem credentials: 'include'.
session_start();

// CORS whitelist cho production va cac cong dev o local.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = [
    'https://quaden.aivoralab.tech',
    'http://localhost:8000',
    'http://127.0.0.1:8000',
    'http://localhost',
    'http://127.0.0.1',
];
if ($origin !== '' && in_array($origin, $allowed_origins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Lay ten action tu ?action=, neu khong co thi lay tu duong dan sau /api/.
$action = $_GET['action'] ?? '';
if ($action === '' && isset($_SERVER['PATH_INFO'])) {
    $action = trim($_SERVER['PATH_INFO'], '/');
}

// Tra loi JSON thanh cong.
function tra_loi($data, $ma = 200) {
    http_response_code($ma);
    echo json_encode(['ok' => true, 'data' => $data], JSON_UNESCAPED_UNICODE);
    exit;
}

// Tra loi JSON loi.
function tra_loi_loi($thong_bao, $ma = 400) {
    http_response_code($ma);
    echo json_encode(['ok' => false, 'error' => $thong_bao], JSON_UNESCAPED_UNICODE);
    exit;
}

// Loi bat ngo (vi du loi SQL) van tra JSON, khong lo chi tiet ra ngoai.
set_exception_handler(function ($loi) {
    error_log($loi->getMessage());
    tra_loi_loi('Loi may chu.', 500);
});

// Doc du lieu gui len: uu tien JSON, neu khong co thi lay $_POST.
function doc_du_lieu() {
    $raw = file_get_contents('php://input');
    if ($raw !== '' && $raw !== false) {
        $du_lieu = json_decode($raw, true);
        if (is_array($du_lieu)) {
            return $du_lieu;
        }
    }
    return $_POST;
}

// Chan endpoint can dang nhap. Tra ve ma_nguoi_choi neu da dang nhap.
function can_dang_nhap() {
    if (empty($_SESSION['ma_nguoi_choi'])) {
        tra_loi_loi('Chua dang nhap.', 401);
    }
    return (int) $_SESSION['ma_nguoi_choi'];
}

// Chuan hoa chuoi nhap: cat khoang trang hai dau, doi thanh chu thuong.
function chuan_hoa($chuoi) {
    $chuoi = trim($chuoi);
    $chuoi = preg_replace('/\s+/', ' ', $chuoi);
    return mb_strtolower($chuoi, 'UTF-8');
}

// Bo dau tieng Viet, doi chu thuong: "Móc Áo" -> "moc ao".
// Dung de so dap an co dau va khong dau cho giong nhau.
function bo_dau($chuoi) {
    $co_dau = 'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ';
    $khong_dau = str_repeat('a', 17) . str_repeat('e', 11) . str_repeat('i', 5) .
        str_repeat('o', 17) . str_repeat('u', 11) . str_repeat('y', 5) . 'd';
    $bang = array_combine(mb_str_split($co_dau, 1, 'UTF-8'), str_split($khong_dau));
    return strtr(chuan_hoa($chuoi), $bang);
}

// =====================================================================
// POST ?action=register
// Dang ky tai khoan moi.
// Gui len: { ten_dang_nhap, mat_khau, email }
// Tra ve: { ma_nguoi_choi, ten_dang_nhap, email }
// Ghi chu cho thanh vien: mat khau luu bang password_hash, khong bao gio
// luu mat khau dang chu thuong. Ten dang nhap va email la duy nhat trong DB.
// =====================================================================
if ($action === 'register') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $du_lieu = doc_du_lieu();
    $ten_dang_nhap = trim($du_lieu['ten_dang_nhap'] ?? '');
    $mat_khau = $du_lieu['mat_khau'] ?? '';
    $email = trim($du_lieu['email'] ?? '');

    if ($ten_dang_nhap === '' || $mat_khau === '') {
        tra_loi_loi('Thieu ten dang nhap hoac mat khau.');
    }
    if (strlen($ten_dang_nhap) < 3 || strlen($ten_dang_nhap) > 50) {
        tra_loi_loi('Ten dang nhap dai tu 3 den 50 ky tu.');
    }
    if (strlen($mat_khau) < 6) {
        tra_loi_loi('Mat khau it nhat 6 ky tu.');
    }
    if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        tra_loi_loi('Email khong dung dinh dang.');
    }

    $kiem = $pdo->prepare('SELECT ma_nguoi_choi FROM NGUOI_CHOI WHERE ten_dang_nhap = ?');
    $kiem->execute([$ten_dang_nhap]);
    if ($kiem->fetch()) {
        tra_loi_loi('Ten dang nhap da co nguoi dung.', 409);
    }
    if ($email !== '') {
        $kiem = $pdo->prepare('SELECT ma_nguoi_choi FROM NGUOI_CHOI WHERE email = ?');
        $kiem->execute([$email]);
        if ($kiem->fetch()) {
            tra_loi_loi('Email da co nguoi dung.', 409);
        }
    }

    $mat_khau_ma_hoa = password_hash($mat_khau, PASSWORD_DEFAULT);
    try {
        $them = $pdo->prepare('INSERT INTO NGUOI_CHOI (ten_dang_nhap, mat_khau, email) VALUES (?, ?, ?)');
        $them->execute([$ten_dang_nhap, $mat_khau_ma_hoa, $email === '' ? null : $email]);
    } catch (PDOException $e) {
        if ((string) $e->getCode() === '23000') {
            tra_loi_loi('Ten dang nhap hoac email da co nguoi dung.', 409);
        }
        throw $e;
    }

    tra_loi([
        'ma_nguoi_choi' => (int) $pdo->lastInsertId(),
        'ten_dang_nhap' => $ten_dang_nhap,
        'email' => $email,
    ], 201);
}

// =====================================================================
// POST ?action=login
// Dang nhap. Gui len: { ten_dang_nhap, mat_khau }
// Tra ve: { ma_nguoi_choi, ten_dang_nhap }
// Ghi chu cho thanh vien: password_verify doi chieu voi password_hash trong DB.
// Neu sau nay muon them logout thi huy session bang session_destroy().
// =====================================================================
if ($action === 'login') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $du_lieu = doc_du_lieu();
    $ten_dang_nhap = trim($du_lieu['ten_dang_nhap'] ?? '');
    $mat_khau = $du_lieu['mat_khau'] ?? '';

    if ($ten_dang_nhap === '' || $mat_khau === '') {
        tra_loi_loi('Thieu ten dang nhap hoac mat khau.');
    }

    $tim = $pdo->prepare('SELECT ma_nguoi_choi, ten_dang_nhap, mat_khau, vai_tro, luot_goi_y FROM NGUOI_CHOI WHERE ten_dang_nhap = ?');
    $tim->execute([$ten_dang_nhap]);
    $nguoi_choi = $tim->fetch();

    if ($nguoi_choi === false || !password_verify($mat_khau, $nguoi_choi['mat_khau'])) {
        tra_loi_loi('Ten dang nhap hoac mat khau sai.', 401);
    }

    session_regenerate_id(true);
    $_SESSION['ma_nguoi_choi'] = (int) $nguoi_choi['ma_nguoi_choi'];
    $_SESSION['ten_dang_nhap'] = $nguoi_choi['ten_dang_nhap'];
    $_SESSION['vai_tro'] = $nguoi_choi['vai_tro'] ?? 'player';

    tra_loi([
        'ma_nguoi_choi' => (int) $nguoi_choi['ma_nguoi_choi'],
        'ten_dang_nhap' => $nguoi_choi['ten_dang_nhap'],
        'vai_tro' => $nguoi_choi['vai_tro'] ?? 'player',
        'luot_goi_y' => (int) ($nguoi_choi['luot_goi_y'] ?? 3),
    ]);
}

// =====================================================================
// GET ?action=chapters
// Danh sach 6 chuong, moi chuong kem so phong va so cau do.
// Khong can dang nhap. Frontend dung de ve man hinh chon chuong.
// =====================================================================
if ($action === 'chapters') {
    $lay = $pdo->query(
        'SELECT c.ma_chuong, c.ten_chuong, c.thu_tu, c.mo_ta,' .
        ' (SELECT COUNT(*) FROM PHONG p WHERE p.ma_chuong = c.ma_chuong) AS so_phong,' .
        ' (SELECT COUNT(*) FROM CAU_DO d JOIN PHONG p ON p.ma_phong = d.ma_phong WHERE p.ma_chuong = c.ma_chuong) AS so_cau_do' .
        ' FROM CHUONG c ORDER BY c.thu_tu ASC'
    );
    tra_loi($lay->fetchAll());
}

// =====================================================================
// POST ?action=save
// Luu game. Can dang nhap.
// Gui len: { ma_chuong, ma_phong_hien_tai, thoi_gian_choi,
//            so_goi_y_da_dung, da_hoan_thanh, ma_luu, cau_do_da_giai }
//   ma_luu: co thi cap nhat ban luu cu, khong co thi tao ban luu moi.
//   cau_do_da_giai: mang ma_cau_do da giai xong, vd [1, 2, 4].
// Tra ve: { ma_luu, ma_chuong, ma_phong_hien_tai, thoi_gian_choi,
//           so_goi_y_da_dung, da_hoan_thanh }
// Ghi chu cho thanh vien: TIEN_DO_CAU_DO chi ghi ma_cau_do da giai,
// khong ghi dap_an. Endpoint solve sau nay se la noi duy nhat doi chieu dap_an.
// =====================================================================
if ($action === 'save') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $ma_nguoi_choi = can_dang_nhap();
    $du_lieu = doc_du_lieu();

    $ma_chuong = (int) ($du_lieu['ma_chuong'] ?? 0);
    $ma_phong = isset($du_lieu['ma_phong_hien_tai']) ? (int) $du_lieu['ma_phong_hien_tai'] : null;
    $thoi_gian_choi = max(0, (int) ($du_lieu['thoi_gian_choi'] ?? 0));
    $so_goi_y = max(0, (int) ($du_lieu['so_goi_y_da_dung'] ?? 0));
    $da_hoan_thanh = !empty($du_lieu['da_hoan_thanh']) ? 1 : 0;
    $ma_luu = isset($du_lieu['ma_luu']) ? (int) $du_lieu['ma_luu'] : 0;

    if ($ma_chuong <= 0) {
        tra_loi_loi('Thieu ma_chuong.');
    }
    $kiem_chuong = $pdo->prepare('SELECT ma_chuong FROM CHUONG WHERE ma_chuong = ?');
    $kiem_chuong->execute([$ma_chuong]);
    if ($kiem_chuong->fetch() === false) {
        tra_loi_loi('Chuong khong ton tai.', 404);
    }
    if ($ma_phong !== null && $ma_phong > 0) {
        $kiem_phong = $pdo->prepare('SELECT ma_phong FROM PHONG WHERE ma_phong = ? AND ma_chuong = ?');
        $kiem_phong->execute([$ma_phong, $ma_chuong]);
        if ($kiem_phong->fetch() === false) {
            tra_loi_loi('Phong khong thuoc chuong nay.', 400);
        }
    } else {
        $ma_phong = null;
    }

    // Ghi LUU_GAME va TIEN_DO_CAU_DO trong 1 transaction, loi thi rollback.
    try {
        $pdo->beginTransaction();

        if ($ma_luu > 0) {
            // Cap nhat ban luu cu, chi cho sua ban luu cua chinh minh.
            $kiem_luu = $pdo->prepare('SELECT ma_luu FROM LUU_GAME WHERE ma_luu = ? AND ma_nguoi_choi = ?');
            $kiem_luu->execute([$ma_luu, $ma_nguoi_choi]);
            if ($kiem_luu->fetch() === false) {
                tra_loi_loi('Ban luu khong ton tai hoac khong phai cua ban.', 404);
            }
            $cap_nhat = $pdo->prepare(
                'UPDATE LUU_GAME SET ma_chuong = ?, ma_phong_hien_tai = ?, thoi_gian_choi = ?,' .
                ' so_goi_y_da_dung = ?, da_hoan_thanh = ?, ngay_luu = NOW() WHERE ma_luu = ?'
            );
            $cap_nhat->execute([$ma_chuong, $ma_phong, $thoi_gian_choi, $so_goi_y, $da_hoan_thanh, $ma_luu]);
        } else {
            $them = $pdo->prepare(
                'INSERT INTO LUU_GAME (ma_nguoi_choi, ma_chuong, ma_phong_hien_tai, thoi_gian_choi, so_goi_y_da_dung, da_hoan_thanh)' .
                ' VALUES (?, ?, ?, ?, ?, ?)'
            );
            $them->execute([$ma_nguoi_choi, $ma_chuong, $ma_phong, $thoi_gian_choi, $so_goi_y, $da_hoan_thanh]);
            $ma_luu = (int) $pdo->lastInsertId();
        }

        // Khong tin danh sach cau_do_da_giai tu client: tien do cau do chi do endpoint
        // solve (da doi chieu dap_an tren server) ghi vao TIEN_DO_CAU_DO.
        // Doi chieu thoi gian thuc te giua cau giai dau va cau giai cuoi tren server.
        $do_tg = $pdo->prepare(
            'SELECT COALESCE(TIMESTAMPDIFF(SECOND, MIN(ngay_giai), MAX(ngay_giai)), 0)' .
            ' FROM TIEN_DO_CAU_DO WHERE ma_luu = ? AND da_hoan_thanh = 1'
        );
        $do_tg->execute([$ma_luu]);
        $tg_server = max(0, (int) $do_tg->fetchColumn());
        if ($tg_server > $thoi_gian_choi) {
            $thoi_gian_choi = $tg_server;
            $cap_tg = $pdo->prepare('UPDATE LUU_GAME SET thoi_gian_choi = ? WHERE ma_luu = ?');
            $cap_tg->execute([$thoi_gian_choi, $ma_luu]);
        }

        // Khong tin co da_hoan_thanh tu client: chi cho phep da_hoan_thanh = 1
        // khi ban luu nay thuc su da giai xong cau cuoi cua chuong qua solve
        // (solve da kiem tra du chuoi tien de bat buoc).
        $cau_cuoi_chuong = [1 => 8, 2 => 23, 3 => 29, 4 => 34, 5 => 40, 6 => 46];
        if ($da_hoan_thanh === 1) {
            $ma_cau_cuoi = $cau_cuoi_chuong[$ma_chuong] ?? 0;
            $kiem_cuoi = $pdo->prepare(
                'SELECT 1 FROM TIEN_DO_CAU_DO WHERE ma_luu = ? AND ma_cau_do = ? AND da_hoan_thanh = 1'
            );
            $kiem_cuoi->execute([$ma_luu, $ma_cau_cuoi]);
            if ($ma_cau_cuoi <= 0 || $kiem_cuoi->fetch() === false) {
                $da_hoan_thanh = 0;
                $ha_co = $pdo->prepare('UPDATE LUU_GAME SET da_hoan_thanh = 0 WHERE ma_luu = ?');
                $ha_co->execute([$ma_luu]);
            }
        }

        $pdo->commit();
    } catch (Exception $loi) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $loi;
    }

    tra_loi([
        'ma_luu' => $ma_luu,
        'ma_chuong' => $ma_chuong,
        'ma_phong_hien_tai' => $ma_phong,
        'thoi_gian_choi' => $thoi_gian_choi,
        'so_goi_y_da_dung' => $so_goi_y,
        'da_hoan_thanh' => (bool) $da_hoan_thanh,
    ]);
}

// =====================================================================
// GET ?action=load
// Tai ban luu. Can dang nhap.
// ?ma_luu= so cu the, hoac khong co thi lay ban luu moi nhat.
// Tra ve ban luu kem danh sach cau do da giai xong.
// =====================================================================
if ($action === 'load') {
    $ma_nguoi_choi = can_dang_nhap();
    $ma_luu = isset($_GET['ma_luu']) ? (int) $_GET['ma_luu'] : 0;
    $ma_chuong = isset($_GET['ma_chuong']) ? (int) $_GET['ma_chuong'] : 0;

    if ($ma_luu > 0) {
        if ($ma_chuong > 0) {
            $tim = $pdo->prepare('SELECT * FROM LUU_GAME WHERE ma_luu = ? AND ma_nguoi_choi = ? AND ma_chuong = ?');
            $tim->execute([$ma_luu, $ma_nguoi_choi, $ma_chuong]);
        } else {
            $tim = $pdo->prepare('SELECT * FROM LUU_GAME WHERE ma_luu = ? AND ma_nguoi_choi = ?');
            $tim->execute([$ma_luu, $ma_nguoi_choi]);
        }
    } else {
        if ($ma_chuong > 0) {
            $tim = $pdo->prepare('SELECT * FROM LUU_GAME WHERE ma_nguoi_choi = ? AND ma_chuong = ? ORDER BY ngay_luu DESC, ma_luu DESC LIMIT 1');
            $tim->execute([$ma_nguoi_choi, $ma_chuong]);
        } else {
            $tim = $pdo->prepare('SELECT * FROM LUU_GAME WHERE ma_nguoi_choi = ? ORDER BY ngay_luu DESC, ma_luu DESC LIMIT 1');
            $tim->execute([$ma_nguoi_choi]);
        }
    }
    $ban_luu = $tim->fetch();
    if ($ban_luu === false) {
        tra_loi_loi('Chua co ban luu nao.', 404);
    }

    $lay_tien_do = $pdo->prepare(
        'SELECT t.ma_cau_do, c.ten_cau_do, t.da_hoan_thanh, t.ngay_giai' .
        ' FROM TIEN_DO_CAU_DO t JOIN CAU_DO c ON c.ma_cau_do = t.ma_cau_do' .
        ' WHERE t.ma_luu = ? ORDER BY t.ma_cau_do ASC'
    );
    $lay_tien_do->execute([(int) $ban_luu['ma_luu']]);
    $ban_luu['tien_do_cau_do'] = $lay_tien_do->fetchAll();
    $ban_luu['ma_luu'] = (int) $ban_luu['ma_luu'];
    $ban_luu['ma_nguoi_choi'] = (int) $ban_luu['ma_nguoi_choi'];
    $ban_luu['ma_chuong'] = (int) $ban_luu['ma_chuong'];
    $ban_luu['ma_phong_hien_tai'] = $ban_luu['ma_phong_hien_tai'] === null ? null : (int) $ban_luu['ma_phong_hien_tai'];
    $ban_luu['thoi_gian_choi'] = (int) $ban_luu['thoi_gian_choi'];
    $ban_luu['so_goi_y_da_dung'] = (int) $ban_luu['so_goi_y_da_dung'];
    $ban_luu['da_hoan_thanh'] = (bool) $ban_luu['da_hoan_thanh'];

    tra_loi($ban_luu);
}

// =====================================================================
// ?action=leaderboard
// GET  ?action=leaderboard&ma_chuong=1&limit=10 : xem top theo chuong.
//      Xep theo thoi_gian_hoan_thanh tang dan, dung nhu ERD da chot.
// POST ?action=leaderboard : ghi diem, can dang nhap.
//      Gui len: { ma_chuong, ma_luu }. Server lay thoi_gian_hoan_thanh tu ban luu da hoan thanh.
// Ghi chu cho thanh vien: moi dong la 1 luot hoan thanh 1 chuong cua
// 1 nguoi choi, choi lai thi them dong moi, khong ghi de dong cu.
// =====================================================================
if ($action === 'leaderboard') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
        $ma_nguoi_choi = can_dang_nhap();
        $du_lieu = doc_du_lieu();
        $ma_chuong = (int) ($du_lieu['ma_chuong'] ?? 0);
        $ma_luu = isset($du_lieu['ma_luu']) ? (int) $du_lieu['ma_luu'] : 0;

        if ($ma_chuong <= 0) {
            tra_loi_loi('Thieu ma_chuong.');
        }
        if ($ma_luu <= 0) {
            tra_loi_loi('Thieu ma_luu. Gui ma_luu da hoan thanh de xac minh.', 400);
        }
        $kiem_chuong = $pdo->prepare('SELECT ma_chuong FROM CHUONG WHERE ma_chuong = ?');
        $kiem_chuong->execute([$ma_chuong]);
        if ($kiem_chuong->fetch() === false) {
            tra_loi_loi('Chuong khong ton tai.', 404);
        }
        // Bang chung: ban luu phai cua chinh nguoi choi, dung chuong va da hoan thanh.
        $kiem_luu = $pdo->prepare('SELECT ma_chuong, thoi_gian_choi, da_hoan_thanh FROM LUU_GAME WHERE ma_luu = ? AND ma_nguoi_choi = ?');
        $kiem_luu->execute([$ma_luu, $ma_nguoi_choi]);
        $ban_luu = $kiem_luu->fetch();
        if ($ban_luu === false) {
            tra_loi_loi('Ban luu khong ton tai hoac khong phai cua ban.', 404);
        }
        if ((int) $ban_luu['ma_chuong'] !== $ma_chuong) {
            tra_loi_loi('Ban luu khong thuoc chuong nay.', 400);
        }
        if (empty($ban_luu['da_hoan_thanh'])) {
            tra_loi_loi('Chuong chua hoan thanh.', 400);
        }
        // Xac minh lai trong TIEN_DO_CAU_DO: phai giai xong cau cuoi cua chuong qua solve.
        $cau_cuoi_lb = [1 => 8, 2 => 23, 3 => 29, 4 => 34, 5 => 40, 6 => 46];
        $ma_cuoi_lb = $cau_cuoi_lb[$ma_chuong] ?? 0;
        $kiem_cuoi_lb = $pdo->prepare(
            'SELECT 1 FROM TIEN_DO_CAU_DO WHERE ma_luu = ? AND ma_cau_do = ? AND da_hoan_thanh = 1'
        );
        $kiem_cuoi_lb->execute([$ma_luu, $ma_cuoi_lb]);
        if ($ma_cuoi_lb <= 0 || $kiem_cuoi_lb->fetch() === false) {
            tra_loi_loi('Ban luu chua hoan thanh cau cuoi cua chuong nay.', 400);
        }
        $do_tg_lb = $pdo->prepare(
            'SELECT COALESCE(TIMESTAMPDIFF(SECOND, MIN(ngay_giai), MAX(ngay_giai)), 0)' .
            ' FROM TIEN_DO_CAU_DO WHERE ma_luu = ? AND da_hoan_thanh = 1'
        );
        $do_tg_lb->execute([$ma_luu]);
        $tg_server_lb = max(0, (int) $do_tg_lb->fetchColumn());
        $thoi_gian = max((int) $ban_luu['thoi_gian_choi'], $tg_server_lb);
        if ($thoi_gian <= 0) {
            tra_loi_loi('Thoi gian hoan thanh khong hop le.', 400);
        }

        $them = $pdo->prepare(
            'INSERT INTO BANG_XEP_HANG (ma_nguoi_choi, ma_chuong, thoi_gian_hoan_thanh) VALUES (?, ?, ?)'
        );
        $them->execute([$ma_nguoi_choi, $ma_chuong, $thoi_gian]);

        tra_loi([
            'ma_xep_hang' => (int) $pdo->lastInsertId(),
            'ma_chuong' => $ma_chuong,
            'thoi_gian_hoan_thanh' => $thoi_gian,
        ], 201);
    }

    $ma_chuong = isset($_GET['ma_chuong']) ? (int) $_GET['ma_chuong'] : 0;
    $gioi_han = isset($_GET['limit']) ? (int) $_GET['limit'] : 10;
    if ($gioi_han < 1 || $gioi_han > 100) {
        $gioi_han = 10;
    }

    $hint_subquery =
        'COALESCE((' .
        'SELECT l.so_goi_y_da_dung FROM LUU_GAME l' .
        ' WHERE l.ma_nguoi_choi = b.ma_nguoi_choi AND l.ma_chuong = b.ma_chuong AND l.da_hoan_thanh = 1' .
        ' ORDER BY ABS(l.thoi_gian_choi - b.thoi_gian_hoan_thanh) ASC, l.ngay_luu DESC LIMIT 1' .
        '), 0) AS so_goi_y_da_dung';

    if ($ma_chuong > 0) {
        $lay = $pdo->prepare(
            'SELECT b.ma_xep_hang, b.ma_chuong, b.thoi_gian_hoan_thanh, b.ngay_ghi_nhan,' .
            ' n.ten_dang_nhap, ' . $hint_subquery . ' FROM BANG_XEP_HANG b' .
            ' JOIN NGUOI_CHOI n ON n.ma_nguoi_choi = b.ma_nguoi_choi' .
            ' WHERE b.ma_chuong = ? ORDER BY b.thoi_gian_hoan_thanh ASC LIMIT ' . $gioi_han
        );
        $lay->execute([$ma_chuong]);
    } else {
        $lay = $pdo->query(
            'SELECT b.ma_xep_hang, b.ma_chuong, b.thoi_gian_hoan_thanh, b.ngay_ghi_nhan,' .
            ' n.ten_dang_nhap, ' . $hint_subquery . ' FROM BANG_XEP_HANG b' .
            ' JOIN NGUOI_CHOI n ON n.ma_nguoi_choi = b.ma_nguoi_choi' .
            ' ORDER BY b.thoi_gian_hoan_thanh ASC LIMIT ' . $gioi_han
        );
    }
    $bang = $lay->fetchAll();
    $hang = 0;
    foreach ($bang as &$dong) {
        $hang++;
        $dong['hang'] = $hang;
        $dong['ma_xep_hang'] = (int) $dong['ma_xep_hang'];
        $dong['ma_chuong'] = (int) $dong['ma_chuong'];
        $dong['thoi_gian_hoan_thanh'] = (int) $dong['thoi_gian_hoan_thanh'];
    }
    unset($dong);
    tra_loi($bang);
}

// =====================================================================
// POST ?action=logout
// Dang xuat: xoa du lieu session va cookie session.
// =====================================================================
if ($action === 'logout') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $ck = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $ck['path'], $ck['domain'], $ck['secure'], $ck['httponly']);
    }
    session_destroy();
    tra_loi(null);
}

// =====================================================================
// GET ?action=chapter&ma_chuong=1
// Du lieu 1 chuong de choi: phong -> do vat (kem vat pham nhat duoc),
// cau do (kem manh moi). Khong can dang nhap.
// KHONG select cot dap_an. Dap an chi doi chieu o endpoint solve.
// =====================================================================
if ($action === 'chapter') {
    $ma_chuong = isset($_GET['ma_chuong']) ? (int) $_GET['ma_chuong'] : 0;
    if ($ma_chuong <= 0) {
        tra_loi_loi('Thieu ma_chuong.');
    }
    $lay = $pdo->prepare('SELECT ma_chuong, ten_chuong, thu_tu, mo_ta FROM CHUONG WHERE ma_chuong = ?');
    $lay->execute([$ma_chuong]);
    $chuong = $lay->fetch();
    if ($chuong === false) {
        tra_loi_loi('Chuong khong ton tai.', 404);
    }

    $lay = $pdo->prepare('SELECT ma_phong, ten_phong, thu_tu FROM PHONG WHERE ma_chuong = ? ORDER BY thu_tu ASC');
    $lay->execute([$ma_chuong]);
    $phong = $lay->fetchAll();

    $lay_do_vat = $pdo->prepare(
        'SELECT d.ma_do_vat, d.ten_do_vat, d.vi_tri_x, d.vi_tri_y,' .
        ' v.ma_vat_pham, v.ten_vat_pham, v.mo_ta AS mo_ta_vat_pham' .
        ' FROM DO_VAT d LEFT JOIN VAT_PHAM v ON v.ma_do_vat = d.ma_do_vat' .
        ' WHERE d.ma_phong = ? ORDER BY d.ma_do_vat ASC'
    );
    $lay_cau_do = $pdo->prepare(
        'SELECT ma_cau_do, ten_cau_do, thu_tu, mo_ta, ma_vat_pham_can, ma_vat_pham_thuong' .
        ' FROM CAU_DO WHERE ma_phong = ? ORDER BY thu_tu ASC'
    );
    $lay_manh_moi = $pdo->prepare('SELECT ma_manh_moi, noi_dung FROM MANH_MOI WHERE ma_cau_do = ? ORDER BY ma_manh_moi ASC');

    foreach ($phong as &$p) {
        $p['ma_phong'] = (int) $p['ma_phong'];
        $p['thu_tu'] = (int) $p['thu_tu'];

        $lay_do_vat->execute([$p['ma_phong']]);
        $p['do_vat'] = $lay_do_vat->fetchAll();

        $lay_cau_do->execute([$p['ma_phong']]);
        $p['cau_do'] = $lay_cau_do->fetchAll();
        foreach ($p['cau_do'] as &$c) {
            $lay_manh_moi->execute([(int) $c['ma_cau_do']]);
            $c['manh_moi'] = $lay_manh_moi->fetchAll();
        }
        unset($c);
    }
    unset($p);

    $chuong['phong'] = $phong;
    tra_loi($chuong);
}

// =====================================================================
// GET ?action=inventory
// Tui do cua nguoi dang nhap: TUI_DO join VAT_PHAM. Can dang nhap.
// =====================================================================
if ($action === 'inventory') {
    $ma_nguoi_choi = can_dang_nhap();
    $lay = $pdo->prepare(
        'SELECT v.ma_vat_pham, v.ten_vat_pham, v.mo_ta, t.so_luong, t.ngay_nhat' .
        ' FROM TUI_DO t JOIN VAT_PHAM v ON v.ma_vat_pham = t.ma_vat_pham' .
        ' WHERE t.ma_nguoi_choi = ? ORDER BY t.ngay_nhat ASC, v.ma_vat_pham ASC'
    );
    $lay->execute([$ma_nguoi_choi]);
    $tui_do = $lay->fetchAll();
    foreach ($tui_do as &$dong) {
        $dong['ma_vat_pham'] = (int) $dong['ma_vat_pham'];
        $dong['so_luong'] = (int) $dong['so_luong'];
    }
    unset($dong);
    tra_loi($tui_do);
}

// =====================================================================
// POST ?action=pickup
// Nhat vat pham. Gui len: { ma_vat_pham }. Can dang nhap.
// Chi nhat duoc vat pham nam tren 1 do vat trong phong (ma_do_vat khac NULL).
// Trang so thuong cua cau do khong nhat truc tiep, chi nhan qua solve.
// Nhat lai vat pham da co thi tang so_luong, khong tao dong moi.
// =====================================================================
if ($action === 'pickup') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $ma_nguoi_choi = can_dang_nhap();
    $du_lieu = doc_du_lieu();
    $ma_vat_pham = (int) ($du_lieu['ma_vat_pham'] ?? 0);
    if ($ma_vat_pham <= 0) {
        tra_loi_loi('Thieu ma_vat_pham.');
    }

    $tim = $pdo->prepare('SELECT ma_vat_pham, ten_vat_pham, ma_do_vat FROM VAT_PHAM WHERE ma_vat_pham = ?');
    $tim->execute([$ma_vat_pham]);
    $vat_pham = $tim->fetch();
    if ($vat_pham === false) {
        tra_loi_loi('Vat pham khong ton tai.', 404);
    }
    if ($vat_pham['ma_do_vat'] === null) {
        tra_loi_loi('Vat pham nay khong nhat truc tiep duoc.', 403);
    }

    $ghi = $pdo->prepare(
        'INSERT INTO TUI_DO (ma_nguoi_choi, ma_vat_pham, so_luong) VALUES (?, ?, 1)' .
        ' ON DUPLICATE KEY UPDATE so_luong = so_luong + 1, ngay_nhat = NOW()'
    );
    $ghi->execute([$ma_nguoi_choi, $ma_vat_pham]);

    $doc = $pdo->prepare('SELECT so_luong FROM TUI_DO WHERE ma_nguoi_choi = ? AND ma_vat_pham = ?');
    $doc->execute([$ma_nguoi_choi, $ma_vat_pham]);
    tra_loi([
        'ma_vat_pham' => $ma_vat_pham,
        'ten_vat_pham' => $vat_pham['ten_vat_pham'],
        'so_luong' => (int) $doc->fetchColumn(),
    ]);
}

// =====================================================================
// POST ?action=solve
// Giai cau do. Gui len: { ma_cau_do, dap_an, ma_luu (tuy chon) }. Can dang nhap.
// Day la cho DUY NHAT doi chieu dap_an. Dap an dung hay sai deu khong tra dap_an.
//   - Thieu vat pham can: loi 403.
//   - Sai dap an: ok true, correct false (HTTP 200).
//   - Dung: correct true, thuong vat pham (neu co) vao TUI_DO,
//     ghi TIEN_DO_CAU_DO neu co ma_luu cua chinh nguoi choi.
// So sanh khong phan biet hoa thuong, dau cach thua, co dau hay khong dau.
// =====================================================================
if ($action === 'solve') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $ma_nguoi_choi = !empty($_SESSION['ma_nguoi_choi']) ? (int) $_SESSION['ma_nguoi_choi'] : 0;
    $du_lieu = doc_du_lieu();
    $ma_cau_do = (int) ($du_lieu['ma_cau_do'] ?? 0);
    $dap_an_gui = is_string($du_lieu['dap_an'] ?? null) ? $du_lieu['dap_an'] : '';
    $ma_luu = isset($du_lieu['ma_luu']) ? (int) $du_lieu['ma_luu'] : 0;

    if ($ma_cau_do <= 0) {
        tra_loi_loi('Thieu ma_cau_do.');
    }
    if (trim($dap_an_gui) === '') {
        tra_loi_loi('Thieu dap_an.');
    }

    $tim = $pdo->prepare(
        'SELECT c.dap_an, c.ma_vat_pham_can, c.ma_vat_pham_thuong, c.thu_tu, c.ma_phong, p.ma_chuong' .
        ' FROM CAU_DO c JOIN PHONG p ON p.ma_phong = c.ma_phong WHERE c.ma_cau_do = ?'
    );
    $tim->execute([$ma_cau_do]);
    $cau_do = $tim->fetch();
    if ($cau_do === false) {
        tra_loi_loi('Cau do khong ton tai.', 404);
    }
    if ($cau_do['dap_an'] === null || $cau_do['dap_an'] === '') {
        tra_loi_loi('Cau do nay chua co dap an.', 409);
    }

    // Che do khach (chua dang nhap): chi mo choi thu Chuong 1 (doi chieu dap_an tren server,
    // kiem tra du tien de qua $_SESSION['guest_solved_ch1'], KHONG ghi DB).
    // Tu Chuong 2 tro di bat buoc dang nhap de tiep tuc.
    if ($ma_nguoi_choi <= 0) {
        if ((int) $cau_do['ma_chuong'] !== 1) {
            tra_loi_loi('Vui long dang nhap de tiep tuc choi tu Chuong 2 tro di.', 401);
        }
        $guest_solved = isset($_SESSION['guest_solved_ch1']) && is_array($_SESSION['guest_solved_ch1'])
            ? $_SESSION['guest_solved_ch1']
            : [];
        $tien_de_ch1 = [
            1 => [],
            2 => [1],
            3 => [],
            4 => [3],
            5 => [2],
            6 => [4, 5],
            7 => [1, 4],
            8 => [7],
        ];
        if (isset($tien_de_ch1[$ma_cau_do])) {
            foreach ($tien_de_ch1[$ma_cau_do] as $cd_can) {
                if (!in_array($cd_can, $guest_solved, true)) {
                    tra_loi_loi('Chua hoan thanh cau do tien de.', 409);
                }
            }
        }
        $dung = (bo_dau($dap_an_gui) === bo_dau($cau_do['dap_an']));
        $vat_pham_thuong = null;
        if ($dung) {
            if (!in_array($ma_cau_do, $guest_solved, true)) {
                $guest_solved[] = $ma_cau_do;
                $_SESSION['guest_solved_ch1'] = $guest_solved;
            }
            if ($cau_do['ma_vat_pham_thuong'] !== null) {
                $lay_thuong = $pdo->prepare('SELECT ma_vat_pham, ten_vat_pham, mo_ta FROM VAT_PHAM WHERE ma_vat_pham = ?');
                $lay_thuong->execute([(int) $cau_do['ma_vat_pham_thuong']]);
                $vat_pham_thuong = $lay_thuong->fetch() ?: null;
            }
        }
        tra_loi([
            'ma_cau_do' => $ma_cau_do,
            'correct' => $dung,
            'da_hoan_thanh' => $dung,
            'guest' => true,
            'vat_pham_thuong' => $vat_pham_thuong,
        ]);
    }

    if ($cau_do['ma_vat_pham_can'] !== null) {
        $kiem_do = $pdo->prepare('SELECT 1 FROM TUI_DO WHERE ma_nguoi_choi = ? AND ma_vat_pham = ?');
        $kiem_do->execute([$ma_nguoi_choi, (int) $cau_do['ma_vat_pham_can']]);
        if ($kiem_do->fetch() === false) {
            tra_loi_loi('Can vat pham de giai cau do nay.', 403);
        }
    }

    $ma_chuong = (int) $cau_do['ma_chuong'];

    // Luon dam bao co ma_luu tren server de kiem tra tien de va ghi nhan tien do cau do
    // (chan bo qua tien de khi chua bam Luu va chan gia mao danh sach cau da giai).
    if ($ma_luu > 0) {
        $kiem_luu = $pdo->prepare('SELECT ma_chuong FROM LUU_GAME WHERE ma_luu = ? AND ma_nguoi_choi = ?');
        $kiem_luu->execute([$ma_luu, $ma_nguoi_choi]);
        $row_luu = $kiem_luu->fetch();
        if ($row_luu === false) {
            tra_loi_loi('Ban luu khong ton tai hoac khong phai cua ban.', 404);
        }
        if ((int) $row_luu['ma_chuong'] !== $ma_chuong) {
            tra_loi_loi('Ban luu khong thuoc chuong nay.', 400);
        }
    } else {
        $tim_luu = $pdo->prepare(
            'SELECT ma_luu FROM LUU_GAME WHERE ma_nguoi_choi = ? AND ma_chuong = ? AND da_hoan_thanh = 0' .
            ' ORDER BY ngay_luu DESC, ma_luu DESC LIMIT 1'
        );
        $tim_luu->execute([$ma_nguoi_choi, $ma_chuong]);
        $ma_luu_cu = $tim_luu->fetchColumn();
        if ($ma_luu_cu !== false) {
            $ma_luu = (int) $ma_luu_cu;
        } else {
            $tao_luu = $pdo->prepare(
                'INSERT INTO LUU_GAME (ma_nguoi_choi, ma_chuong, ma_phong_hien_tai, thoi_gian_choi, so_goi_y_da_dung, da_hoan_thanh)' .
                ' VALUES (?, ?, ?, 0, 0, 0)'
            );
            $tao_luu->execute([$ma_nguoi_choi, $ma_chuong, (int) $cau_do['ma_phong']]);
            $ma_luu = (int) $pdo->lastInsertId();
        }
    }

    // Luon kiem tra cau do tien de tren ban luu hien tai.
    $kiem_tien_do = $pdo->prepare('SELECT 1 FROM TIEN_DO_CAU_DO WHERE ma_luu = ? AND ma_cau_do = ? AND da_hoan_thanh = 1');

    // Do thi tien de cho chuong co nhanh song song (Chuong 1 va Chuong 4).
    $tien_de_rieng = [
        1 => [
            1 => [],
            2 => [1],
            3 => [],
            4 => [3],
            5 => [2],
            6 => [4, 5],
            7 => [1, 4],
            8 => [7],
        ],
        3 => [
            11 => [],
            12 => [11],
            24 => [12],
            25 => [24],
            26 => [25],
            27 => [11],
            28 => [11],
            29 => [24, 27, 28],
        ],
        4 => [
            13 => [],
            14 => [],
            30 => [13, 14],
            31 => [30],
            32 => [31],
            33 => [32],
            34 => [33],
        ],
    ];

    if (isset($tien_de_rieng[$ma_chuong][$ma_cau_do])) {
        foreach ($tien_de_rieng[$ma_chuong][$ma_cau_do] as $cd_can) {
            $kiem_tien_do->execute([$ma_luu, $cd_can]);
            if ($kiem_tien_do->fetch() === false) {
                tra_loi_loi('Chua hoan thanh cau do tien de.', 409);
            }
        }
    } else {
        $thu_tu_can = (int) $cau_do['thu_tu'];
        // Chuong 2: 2.5 (ma 21) va 2.6 (ma 22) song song; cau 2.7 (ma 23) chi can
        // xong 2.1->2.4 VA it nhat 1 trong 2 nhanh (2.5 ap phich HOAC 2.6 day loa).
        if ($ma_chuong === 2 && ((int) $ma_cau_do === 21 || (int) $ma_cau_do === 22)) {
            $thu_tu_can = 5;
        }
        if ($ma_chuong === 2 && (int) $ma_cau_do === 23) {
            $thu_tu_can = 5;
            $kiem_tien_do->execute([$ma_luu, 21]);
            $ok21 = $kiem_tien_do->fetch() !== false;
            $kiem_tien_do->execute([$ma_luu, 22]);
            $ok22 = $kiem_tien_do->fetch() !== false;
            if (!$ok21 && !$ok22) {
                tra_loi_loi('Chua hoan thanh cau do tien de.', 409);
            }
        }

        $lay_tien_quyet = $pdo->prepare(
            'SELECT c2.ma_cau_do FROM CAU_DO c2 JOIN PHONG p2 ON p2.ma_phong = c2.ma_phong' .
            ' WHERE p2.ma_chuong = ? AND c2.thu_tu < ?'
        );
        $lay_tien_quyet->execute([$ma_chuong, $thu_tu_can]);
        foreach ($lay_tien_quyet->fetchAll() as $tq) {
            $kiem_tien_do->execute([$ma_luu, (int) $tq['ma_cau_do']]);
            if ($kiem_tien_do->fetch() === false) {
                tra_loi_loi('Chua hoan thanh cau do tien de.', 409);
            }
        }
    }

    if (bo_dau($dap_an_gui) !== bo_dau($cau_do['dap_an'])) {
        tra_loi(['ma_cau_do' => $ma_cau_do, 'ma_luu' => $ma_luu, 'correct' => false, 'da_hoan_thanh' => false, 'vat_pham_thuong' => null]);
    }

    $vat_pham_thuong = null;
    $pdo->beginTransaction();
    try {
        $ghi = $pdo->prepare(
            'INSERT INTO TIEN_DO_CAU_DO (ma_luu, ma_cau_do, da_hoan_thanh, ngay_giai) VALUES (?, ?, 1, NOW())' .
            ' ON DUPLICATE KEY UPDATE da_hoan_thanh = 1'
        );
        $ghi->execute([$ma_luu, $ma_cau_do]);
        if ($cau_do['ma_vat_pham_thuong'] !== null) {
            // INSERT IGNORE: giai lai cau do khong nhan thuong them lan nua.
            $thuong = $pdo->prepare('INSERT IGNORE INTO TUI_DO (ma_nguoi_choi, ma_vat_pham, so_luong) VALUES (?, ?, 1)');
            $thuong->execute([$ma_nguoi_choi, (int) $cau_do['ma_vat_pham_thuong']]);
            $lay_thuong = $pdo->prepare('SELECT ma_vat_pham, ten_vat_pham, mo_ta FROM VAT_PHAM WHERE ma_vat_pham = ?');
            $lay_thuong->execute([(int) $cau_do['ma_vat_pham_thuong']]);
            $vat_pham_thuong = $lay_thuong->fetch() ?: null;
        }
        $pdo->commit();
    } catch (Exception $loi) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $loi;
    }

    tra_loi(['ma_cau_do' => $ma_cau_do, 'ma_luu' => $ma_luu, 'correct' => true, 'da_hoan_thanh' => true, 'vat_pham_thuong' => $vat_pham_thuong]);
}

// =====================================================================
// GET ?action=me
// Lay thong tin nguoi choi dang dang nhap (kem vai_tro, luot_goi_y).
// =====================================================================
if ($action === 'me') {
    $ma_nguoi_choi = can_dang_nhap();
    $lay = $pdo->prepare('SELECT ma_nguoi_choi, ten_dang_nhap, email, vai_tro, luot_goi_y, ngay_tao FROM NGUOI_CHOI WHERE ma_nguoi_choi = ?');
    $lay->execute([$ma_nguoi_choi]);
    $u = $lay->fetch();
    if ($u === false) {
        tra_loi_loi('Tai khoan khong ton tai.', 404);
    }
    $_SESSION['vai_tro'] = $u['vai_tro'];
    tra_loi([
        'ma_nguoi_choi' => (int) $u['ma_nguoi_choi'],
        'ten_dang_nhap' => $u['ten_dang_nhap'],
        'email' => $u['email'],
        'vai_tro' => $u['vai_tro'],
        'luot_goi_y' => (int) $u['luot_goi_y'],
    ]);
}

// =====================================================================
// POST ?action=use_hint
// Tru 1 luot goi y cua nguoi choi dang dang nhap.
// =====================================================================
if ($action === 'use_hint') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $ma_nguoi_choi = can_dang_nhap();
    // Tru nguyen tu (atomic) de tranh race condition khi bam nhieu lan cung luc.
    $tru = $pdo->prepare('UPDATE NGUOI_CHOI SET luot_goi_y = luot_goi_y - 1 WHERE ma_nguoi_choi = ? AND luot_goi_y > 0');
    $tru->execute([$ma_nguoi_choi]);
    if ($tru->rowCount() === 0) {
        tra_loi_loi('Da het luot goi y. Hay nap them goi y.', 402);
    }
    $lay = $pdo->prepare('SELECT luot_goi_y FROM NGUOI_CHOI WHERE ma_nguoi_choi = ?');
    $lay->execute([$ma_nguoi_choi]);
    tra_loi(['luot_goi_y' => (int) $lay->fetchColumn()]);
}

// =====================================================================
// POST ?action=topup_hints
// Nap tien gia lap (demo) de cong them luot goi y: goi 5 hoac 15 luot.
// =====================================================================
if ($action === 'topup_hints') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $ma_nguoi_choi = can_dang_nhap();
    $du_lieu = doc_du_lieu();
    $goi = (int) ($du_lieu['goi'] ?? 5);
    if (!in_array($goi, [5, 15], true)) {
        tra_loi_loi('Chi ho tro goi 5 hoac 15 luot goi y.');
    }
    $cong = $pdo->prepare('UPDATE NGUOI_CHOI SET luot_goi_y = luot_goi_y + ? WHERE ma_nguoi_choi = ?');
    $cong->execute([$goi, $ma_nguoi_choi]);
    $lay = $pdo->prepare('SELECT luot_goi_y FROM NGUOI_CHOI WHERE ma_nguoi_choi = ?');
    $lay->execute([$ma_nguoi_choi]);
    tra_loi(['cong_them' => $goi, 'luot_goi_y' => (int) $lay->fetchColumn()]);
}

// =====================================================================
// GET / POST ?action=feedback
// Khao sat & danh gia nguoi dung (bang DANH_GIA).
// =====================================================================
if ($action === 'feedback') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
        $du_lieu = doc_du_lieu();
        $ma_nguoi_choi = !empty($_SESSION['ma_nguoi_choi']) ? (int) $_SESSION['ma_nguoi_choi'] : null;
        $ten = trim((string) ($du_lieu['ten_hien_thi'] ?? ($_SESSION['ten_dang_nhap'] ?? 'Nguoi choi an danh')));
        if ($ten === '') {
            $ten = 'Nguoi choi an danh';
        }
        $so_sao = (int) ($du_lieu['so_sao'] ?? 5);
        if ($so_sao < 1 || $so_sao > 5) {
            tra_loi_loi('So sao phai tu 1 den 5.');
        }
        $do_kho = trim((string) ($du_lieu['do_kho'] ?? 'Vua phai'));
        $nhan_xet = trim((string) ($du_lieu['nhan_xet'] ?? ''));
        $ghi = $pdo->prepare('INSERT INTO DANH_GIA (ma_nguoi_choi, ten_hien_thi, so_sao, do_kho, nhan_xet) VALUES (?, ?, ?, ?, ?)');
        $ghi->execute([$ma_nguoi_choi, mb_substr($ten, 0, 80, 'UTF-8'), $so_sao, mb_substr($do_kho, 0, 40, 'UTF-8'), mb_substr($nhan_xet, 0, 800, 'UTF-8')]);
        tra_loi(['ma_danh_gia' => (int) $pdo->lastInsertId(), 'saved' => true], 201);
    }
    $tk = $pdo->query('SELECT COUNT(*) AS tong, COALESCE(ROUND(AVG(so_sao), 1), 0) AS trung_binh FROM DANH_GIA')->fetch();
    $ds = $pdo->query('SELECT ma_danh_gia, ten_hien_thi, so_sao, do_kho, nhan_xet, ngay_tao FROM DANH_GIA ORDER BY ngay_tao DESC LIMIT 20')->fetchAll();
    tra_loi([
        'tong' => (int) ($tk['tong'] ?? 0),
        'trung_binh' => (float) ($tk['trung_binh'] ?? 0),
        'rows' => $ds,
    ]);
}

// Kiem tra quyen quan tri (role admin).
function can_la_admin($pdo) {
    $ma = can_dang_nhap();
    $st = $pdo->prepare('SELECT vai_tro FROM NGUOI_CHOI WHERE ma_nguoi_choi = ?');
    $st->execute([$ma]);
    if ($st->fetchColumn() !== 'admin') {
        tra_loi_loi('Chi quan tri vien (admin) moi duoc truy cap.', 403);
    }
    return $ma;
}

// =====================================================================
// GET ?action=admin_overview
// Tong quan he thong cho quan tri vien (nguoi choi, BXH, danh gia).
// =====================================================================
if ($action === 'admin_overview') {
    can_la_admin($pdo);
    $users = $pdo->query('SELECT ma_nguoi_choi, ten_dang_nhap, email, vai_tro, luot_goi_y, ngay_tao FROM NGUOI_CHOI ORDER BY ma_nguoi_choi DESC LIMIT 50')->fetchAll();
    $scores = $pdo->query('SELECT b.ma_xep_hang, b.ma_chuong, n.ten_dang_nhap, b.thoi_gian_hoan_thanh, b.ngay_ghi_nhan FROM BANG_XEP_HANG b JOIN NGUOI_CHOI n ON n.ma_nguoi_choi = b.ma_nguoi_choi ORDER BY b.ngay_ghi_nhan DESC LIMIT 50')->fetchAll();
    $reviews = $pdo->query('SELECT ma_danh_gia, ten_hien_thi, so_sao, do_kho, nhan_xet, ngay_tao FROM DANH_GIA ORDER BY ngay_tao DESC LIMIT 50')->fetchAll();
    $stats = [
        'tong_nguoi_choi' => (int) $pdo->query('SELECT COUNT(*) FROM NGUOI_CHOI')->fetchColumn(),
        'tong_ban_luu' => (int) $pdo->query('SELECT COUNT(*) FROM LUU_GAME')->fetchColumn(),
        'tong_hoan_thanh' => (int) $pdo->query('SELECT COUNT(*) FROM BANG_XEP_HANG')->fetchColumn(),
        'tong_danh_gia' => (int) $pdo->query('SELECT COUNT(*) FROM DANH_GIA')->fetchColumn(),
        'sao_trung_binh' => (float) $pdo->query('SELECT COALESCE(ROUND(AVG(so_sao), 1), 0) FROM DANH_GIA')->fetchColumn(),
    ];
    tra_loi(['stats' => $stats, 'users' => $users, 'scores' => $scores, 'reviews' => $reviews]);
}

// =====================================================================
// POST ?action=admin_action
// Thao tac quan tri: set_role, add_hints, delete_score, delete_feedback.
// =====================================================================
if ($action === 'admin_action') {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        tra_loi_loi('Chi chap nhan POST.', 405);
    }
    $ma_admin = can_la_admin($pdo);
    $d = doc_du_lieu();
    $type = (string) ($d['type'] ?? '');
    $id = (int) ($d['id'] ?? 0);
    if ($id <= 0) {
        tra_loi_loi('Thieu id.');
    }
    if ($type === 'set_role') {
        $role = ($d['value'] ?? '') === 'admin' ? 'admin' : 'player';
        if ($id === $ma_admin && $role !== 'admin') {
            tra_loi_loi('Khong the tu ha quyen quan tri cua chinh minh.', 400);
        }
        $st = $pdo->prepare('UPDATE NGUOI_CHOI SET vai_tro = ? WHERE ma_nguoi_choi = ?');
        $st->execute([$role, $id]);
        tra_loi(['updated' => true, 'vai_tro' => $role]);
    }
    if ($type === 'add_hints') {
        $add = max(1, min(99, (int) ($d['value'] ?? 5)));
        $st = $pdo->prepare('UPDATE NGUOI_CHOI SET luot_goi_y = luot_goi_y + ? WHERE ma_nguoi_choi = ?');
        $st->execute([$add, $id]);
        tra_loi(['updated' => true]);
    }
    if ($type === 'delete_score') {
        $st = $pdo->prepare('DELETE FROM BANG_XEP_HANG WHERE ma_xep_hang = ?');
        $st->execute([$id]);
        tra_loi(['deleted' => true]);
    }
    if ($type === 'delete_feedback') {
        $st = $pdo->prepare('DELETE FROM DANH_GIA WHERE ma_danh_gia = ?');
        $st->execute([$id]);
        tra_loi(['deleted' => true]);
    }
    if ($type === 'delete_user') {
        if ($id === $ma_admin) {
            tra_loi_loi('Khong the tu xoa tai khoan dang dang nhap.', 400);
        }
        $pdo->beginTransaction();
        try {
            $pdo->prepare('DELETE t FROM TIEN_DO_CAU_DO t JOIN LUU_GAME l ON l.ma_luu = t.ma_luu WHERE l.ma_nguoi_choi = ?')->execute([$id]);
            $pdo->prepare('DELETE FROM LUU_GAME WHERE ma_nguoi_choi = ?')->execute([$id]);
            $pdo->prepare('DELETE FROM TUI_DO WHERE ma_nguoi_choi = ?')->execute([$id]);
            $pdo->prepare('DELETE FROM BANG_XEP_HANG WHERE ma_nguoi_choi = ?')->execute([$id]);
            $pdo->prepare('UPDATE DANH_GIA SET ma_nguoi_choi = NULL WHERE ma_nguoi_choi = ?')->execute([$id]);
            $st = $pdo->prepare('DELETE FROM NGUOI_CHOI WHERE ma_nguoi_choi = ?');
            $st->execute([$id]);
            $pdo->commit();
        } catch (Exception $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $e;
        }
        tra_loi(['deleted' => true]);
    }
    tra_loi_loi('Loai thao tac khong hop le.');
}

// Khong co action nao khop thi tra loi 404.
tra_loi_loi('Action khong ton tai. Xem README de biet danh sach endpoint.', 404);
