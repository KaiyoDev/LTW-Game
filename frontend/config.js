/* Cấu hình frontend game Quạ Đen.
   Tự động nhận diện địa chỉ backend theo URL hiện tại (Laragon /LTW-Game/ hoặc php -S localhost:8000). */
window.QUA_DEN_API_BASE = (function () {
  var p = (window.location && window.location.pathname) || "";
  var idx = p.indexOf("/frontend/");
  if (idx !== -1 && window.location.origin && window.location.origin !== "null") {
    return window.location.origin + p.slice(0, idx) + "/backend/api";
  }
  return "http://localhost:8000/backend/api";
})();
window.QUA_DEN_CHUONG_HIEN_TAI = 1;
