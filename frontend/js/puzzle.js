/* puzzle.js: logic giải đố và quản lý gợi ý cho game Quạ Đen.
   Phụ trách bởi: Nghi (Câu đố, manh mối, gợi ý).
   Tuân theo quy ước:
   - Gợi ý lấy trực tiếp từ bảng MANH_MOI qua API action=chapter.
   - Giải đố qua API action=solve, đối chiếu đáp án ở server.
   - Đáp án có dấu và không dấu đều được chấp nhận nhờ chuẩn hóa ở server.
   - Tuyệt đối không để lộ cột dap_an ra giao diện hoặc API.
   - Cần api.js (window.QD) được nạp trước. */
(function () {
  "use strict";

  // Bộ nhớ tạm lưu trữ manh mối lấy từ bảng MANH_MOI qua API.
  var manhMoiCache = {};
  var hintsLoaded = false;
  var solvedCache = {};

  // Manh mối dự phòng cho Chương 1 nếu mạng chưa kết nối được tới backend.
  // Đồng bộ hoàn toàn với bảng MANH_MOI trong backend/db/seed.sql.
  var MANH_MOI_FALLBACK = {
    1: "Rãnh hình chữ L nghĩa là phải đẩy chốt xuống trước, rồi mới trượt ngang sang trái.",
    2: "Hộp thiếc nằm sâu dưới gầm giường. Ngoài dây phơi ở hành lang có chiếc móc áo uốn cong.",
    3: "Tháo bức ảnh cạnh bàn viết xuống, bật đèn bàn và soi nghiêng mặt sau ảnh.",
    4: "Xoay chậu cho mấu khớp đầu vết xước, rồi tưới đúng vạch thứ hai của ca nước.",
    5: "Nghe hết đoạn mưa trên radio cassette, rồi đếm đúng số tiếng chuông nhà thờ vang lên.",
    6: "Dùng chìa đồng mở ngăn kéo số 6 tủ áo, rồi gập 2 góc đối diện tờ giấy chồng lên nhau theo nếp cũ.",
    7: "Cầm gương cầm tay hứng vệt nắng xiên vào khe tối dưới bồn nước, chọn ống nhựa có dấu quạ đen (ống phải).",
    8: "Chọn câu trả lời khớp 2 chi tiết bà Sáu dặn: phòng chưa cho thuê lại, đồ đạc là của bà Sáu cho mượn."
  };

  // Thông tin hiển thị 8 câu đố Chương 1 (không chứa đáp án).
  var PUZZLES_INFO = {
    1: {
      ten: "Chốt cửa gài theo rãnh chữ L",
      moTa: "Chốt cửa gài theo rãnh chữ L, đẩy chốt xuống rồi trượt ngang sang trái.",
      maPhong: 1
    },
    2: {
      ten: "Hộp thiếc dưới gầm giường và chiếc móc áo uốn cong",
      moTa: "Hộp thiếc nằm sâu dưới gầm giường, cần móc áo uốn cong ở dây phơi hành lang để kéo ra.",
      maPhong: 1,
      vatPhamCan: 9
    },
    3: {
      ten: "Bức ảnh gia đình soi đèn mới đọc được",
      moTa: "Bức ảnh gia đình treo trên tường cạnh bàn viết, mặt sau có chữ bút chì mờ, soi đèn bàn mới đọc được.",
      maPhong: 1
    },
    4: {
      ten: "Chậu cây giấy xoay theo vết xước",
      moTa: "Chậu cây giấy có mấu nhựa ở đáy và vết xước cong trên nền gạch. Ca tưới cây khắc 3 vạch nước.",
      maPhong: 1,
      vatPhamThuong: 1
    },
    5: {
      ten: "Cuộn băng ghi tiếng mưa và tiếng chuông",
      moTa: "Cuộn băng trong hộp thiếc phát tiếng mưa rất to, sau đó là tiếng chuông nhà thờ vang lên.",
      maPhong: 1
    },
    6: {
      ten: "Tủ áo và tờ giấy gấp theo nếp cũ",
      moTa: "Ngăn kéo số 6 của tủ áo khóa bằng chìa đồng nhỏ. Bên trong có tờ giấy gấp theo nếp cũ.",
      maPhong: 1,
      vatPhamCan: 1
    },
    7: {
      ten: "Gương cầm tay hứng nắng vào khe tối dưới bồn nước",
      moTa: "Dùng gương cầm tay hứng vệt nắng xiên vào khe tối dưới bồn nước, chọn đúng ống nhựa có dấu quạ đen.",
      maPhong: 3,
      vatPhamCan: 10,
      vatPhamThuong: 2
    },
    8: {
      ten: "Nói dối người lạ qua cửa phòng",
      moTa: "Người đàn ông lạ đứng ngoài cửa sổ hỏi về phòng số 4. Nói dối khớp 2 chi tiết bà Sáu dặn.",
      maPhong: 1
    }
  };

  /* Nạp toàn bộ manh mối của 1 chương từ server qua action=chapter.
     Đồng thời kiểm tra an toàn: response không được chứa trường dap_an. */
  function fetchHints(maChuong) {
    if (!window.QD || typeof QD.getChapter !== "function") {
      return Promise.resolve(MANH_MOI_FALLBACK);
    }
    return QD.getChapter(maChuong || 1).then(function (res) {
      var data = QD.unwrap(res) || {};
      var phongList = data.phong || [];
      var hasDapAn = false;

      phongList.forEach(function (phong) {
        (phong.cau_do || []).forEach(function (cd) {
          // Kiểm tra an toàn: nếu phát hiện lộ dap_an thì cảnh báo
          if (cd.dap_an !== undefined) {
            hasDapAn = true;
          }
          if (cd.manh_moi && Array.isArray(cd.manh_moi)) {
            var noiDungList = cd.manh_moi.map(function (m) { return m.noi_dung; }).filter(Boolean);
            if (noiDungList.length > 0) {
              manhMoiCache[cd.ma_cau_do] = noiDungList.join(" ");
            }
          }
        });
      });

      if (hasDapAn) {
        console.error("CẢNH BÁO BẢO MẬT: Phát hiện trường dap_an trong response API chapter!");
      }

      hintsLoaded = true;
      return manhMoiCache;
    }).catch(function (err) {
      console.warn("Chưa tải được manh mối từ server, sử dụng manh mối cục bộ:", err.message);
      return MANH_MOI_FALLBACK;
    });
  }

  /* Lấy gợi ý cho 1 câu đố cụ thể từ bảng MANH_MOI (ưu tiên cache server, fallback DB). */
  function getHintForPuzzle(maCauDo) {
    if (manhMoiCache[maCauDo]) {
      return manhMoiCache[maCauDo];
    }
    if (MANH_MOI_FALLBACK[maCauDo]) {
      return MANH_MOI_FALLBACK[maCauDo];
    }
    return "Hãy quan sát kỹ đồ vật xung quanh căn phòng để tìm thêm manh mối.";
  }

  /* Xác định gợi ý phù hợp nhất dựa trên tiến trình chơi hiện tại. */
  function getCurrentHint(state) {
    state = state || {};
    var solved = state.solvedIds || Object.keys(solvedCache).map(Number);
    var hasItem = state.hasItem || function () { return false; };

    // Chưa lấy móc áo
    if (!hasItem("hook") && solved.indexOf(2) < 0) {
      return "Trong phòng trọ có một tủ áo gỗ. Mở nó ra xem có gì dùng được.";
    }
    // Câu 2: Hộp thiếc dưới gầm giường
    if (solved.indexOf(2) < 0) {
      return getHintForPuzzle(2);
    }
    // Câu 6: Tờ giấy gấp theo nếp cũ
    if (solved.indexOf(6) < 0) {
      return getHintForPuzzle(6);
    }
    // Câu 3: Bức ảnh gia đình
    if (solved.indexOf(3) < 0) {
      return getHintForPuzzle(3);
    }
    // Câu 7: Gương cầm tay
    if (solved.indexOf(7) < 0) {
      return getHintForPuzzle(7);
    }
    // Câu 4: Chậu cây giấy
    if (solved.indexOf(4) < 0) {
      return getHintForPuzzle(4);
    }
    // Câu 5: Cuộn băng
    if (solved.indexOf(5) < 0) {
      return getHintForPuzzle(5);
    }
    // Câu 1: Chốt cửa
    if (solved.indexOf(1) < 0) {
      return getHintForPuzzle(1);
    }
    // Câu 8: Câu đố cuối trước cửa phòng
    if (solved.indexOf(8) < 0) {
      return getHintForPuzzle(8);
    }
    return "Cửa đã mở, Trang sổ số 1 đã nằm trong tay bạn. Chạm vào cửa chính để rời khỏi đây.";
  }

  /* Giải một câu đố qua API solve.
     Server tự chuẩn hóa tiếng Việt (có dấu và không dấu đều hợp lệ).
     Server kiểm tra vật phẩm cần và trả về vật phẩm thưởng nếu có. */
  function solvePuzzle(maCauDo, dapAn, maLuu) {
    if (!window.QD || (typeof QD.solve !== "function" && typeof QD.api !== "function")) {
      return Promise.reject(new Error("Lớp gọi API (QD.solve) chưa sẵn sàng."));
    }
    if (typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()) {
      return Promise.reject(new Error("Chưa đăng nhập. Hãy đăng nhập để giải câu đố và lưu tiến trình."));
    }
    if (!dapAn || !String(dapAn).trim()) {
      return Promise.reject(new Error("Đáp án không được để trống."));
    }
    var req = typeof QD.solve === "function"
      ? QD.solve(maCauDo, dapAn, maLuu)
      : QD.api("solve", { method: "POST", body: { ma_cau_do: maCauDo, dap_an: dapAn, ma_luu: maLuu || 0 } });

    return req.then(function (res) {
      var data = (typeof QD.unwrap === "function" ? QD.unwrap(res) : (res && res.data)) || {};
      if (data.correct) {
        solvedCache[maCauDo] = true;
      }
      return {
        correct: !!data.correct,
        maCauDo: data.ma_cau_do || maCauDo,
        lyDo: data.ly_do || null,
        thuong: data.vat_pham_thuong || data.thuong || null
      };
    }).catch(function (err) {
      if (err && err.status === 403) {
        return {
          correct: false,
          maCauDo: maCauDo,
          lyDo: "thieu_vat_pham",
          thuong: null
        };
      }
      throw err;
    });
  }

  /* Kiểm tra response của action=chapter để bảo đảm không lộ cột dap_an.
     Trả về true nếu sạch sẽ (an toàn), false nếu bị lộ. */
  function checkNoAnswerLeak(chapterData) {
    if (!chapterData) return true;
    var safe = true;
    var phongs = chapterData.phong || [];
    phongs.forEach(function (p) {
      (p.cau_do || []).forEach(function (c) {
        if (c.dap_an !== undefined) {
          safe = false;
        }
      });
    });
    return safe;
  }

  /* Tự động đồng bộ manh mối từ server (các câu đố 1.1 -> 1.8 đã xử lý trực tiếp trong game.js). */
  function enhanceGameUI() {}

  /* Khởi tạo tự động khi trang đã sẵn sàng */
  document.addEventListener("DOMContentLoaded", function () {
    fetchHints(1).catch(function () {});
  });

  // Xuất module ra phạm vi toàn cục
  window.QD_PUZZLE = {
    fetchHints: fetchHints,
    getHintForPuzzle: getHintForPuzzle,
    getCurrentHint: getCurrentHint,
    solvePuzzle: solvePuzzle,
    checkNoAnswerLeak: checkNoAnswerLeak,
    puzzlesInfo: PUZZLES_INFO,
    manhMoiCache: manhMoiCache,
    enhanceGameUI: enhanceGameUI
  };
})();
