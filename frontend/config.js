/* Cấu hình frontend game Quạ Đen.
   Tự động nhận diện địa chỉ API theo URL hiện tại (domain root, Laragon /LTW-Game/frontend/, hoặc php -S localhost:8000). */
window.QUA_DEN_API_BASE = (function () {
  var loc = window.location || {};
  var p = loc.pathname || "";
  var idx = p.indexOf("/frontend/");
  if (idx !== -1 && loc.origin && loc.origin !== "null") {
    return loc.origin + p.slice(0, idx) + "/backend/api";
  }
  if (loc.origin && loc.origin !== "null" && /^https?:/.test(loc.protocol || "")) {
    return loc.origin + "/backend/api";
  }
  return "http://localhost:8000/backend/api";
})();
window.QUA_DEN_CHUONG_HIEN_TAI = 1;
