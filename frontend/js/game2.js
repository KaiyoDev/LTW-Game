/* game2.js: Chương 2 "Buổi chiếu cuối ở rạp Lệ Thanh", chuẩn 100% docs/00-cot-truyen.md.
   3 phòng: Sảnh rạp và quầy vé (A), Phòng chiếu (B), Kho áp phích và phòng máy (C).
   Đầy đủ 7/7 câu đố (2.1 -> 2.7), 4 đoạn thoại, đồng hồ 10:30 -> 12:10, biến cố cúp điện, nhánh phụ.
   Đáp án đối chiếu ở server qua action=solve. */
(function(){
  "use strict";

  /* ================= DỮ LIỆU CHƯƠNG 2 ================= */
  var ICONS = {
    ticket: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c2p_icT" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2e8ce"/><stop offset="100%" stop-color="#cdb98c"/></linearGradient></defs><ellipse cx="24" cy="39" rx="17" ry="3" fill="#000" opacity=".28"/><rect x="6" y="13" width="36" height="22" rx="3" fill="url(#c2p_icT)" stroke="#3d2a16" stroke-width="2"/><line x1="30" y1="13" x2="30" y2="35" stroke="#7a5e34" stroke-width="1.8" stroke-dasharray="3 2"/><circle cx="36" cy="24" r="3.4" fill="#b82924" stroke="#f5ead0" stroke-width="1"/><text x="18" y="27.5" text-anchor="middle" fill="#2b1c12" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">G7</text></svg>',
    flashlight: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c2p_icF1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5a636b"/><stop offset="100%" stop-color="#272d32"/></linearGradient><linearGradient id="c2p_icF2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0d592"/><stop offset="100%" stop-color="#8a6829"/></linearGradient></defs><ellipse cx="24" cy="38" rx="16" ry="3" fill="#000" opacity=".28"/><rect x="7" y="18" width="23" height="12" rx="3" fill="url(#c2p_icF1)" stroke="#14171a" stroke-width="2"/><path d="M30 17 L41 13 L41 35 L30 31 Z" fill="url(#c2p_icF2)" stroke="#2b1e12" stroke-width="2" stroke-linejoin="round"/><rect x="15" y="16" width="6" height="3" rx="1" fill="#b83b36"/><line x1="11" y1="21" x2="26" y2="21" stroke="#8b949e" stroke-width="1.2" opacity=".7"/></svg>',
    roomkey: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c2p_icK" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2d994"/><stop offset="55%" stop-color="#cfa95c"/><stop offset="100%" stop-color="#7c5d27"/></linearGradient></defs><ellipse cx="25" cy="41" rx="13" ry="2.8" fill="#000" opacity=".28"/><circle cx="15" cy="16" r="8" fill="none" stroke="url(#c2p_icK)" stroke-width="3.6"/><circle cx="15" cy="16" r="4" fill="none" stroke="#2b1e12" stroke-width="1.2"/><path d="M21 22 L39 40 M31 32 L37 26 M36 37 L42 31" stroke="url(#c2p_icK)" stroke-width="3.6" stroke-linecap="round"/></svg>',
    film: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c2p_icM" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a3d42"/><stop offset="100%" stop-color="#191b1e"/></linearGradient></defs><ellipse cx="24" cy="39" rx="16" ry="2.8" fill="#000" opacity=".28"/><rect x="8" y="12" width="32" height="24" rx="2" fill="url(#c2p_icM)" stroke="#9e9278" stroke-width="2"/><rect x="14" y="16" width="8" height="16" fill="#594a36" stroke="#231c15" stroke-width="1"/><rect x="26" y="16" width="8" height="16" fill="#464b52" stroke="#231c15" stroke-width="1"/><path d="M15 17 L21 31 M21 17 L15 31" stroke="#ffebb3" stroke-width="1.8" stroke-linecap="round"/></svg>',
    page2: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c2p_icP" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3ead2"/><stop offset="100%" stop-color="#ccb990"/></linearGradient></defs><ellipse cx="24" cy="43" rx="14" ry="2.5" fill="#000" opacity=".28"/><rect x="10" y="6" width="28" height="36" rx="2" fill="url(#c2p_icP)" stroke="#4f3b22" stroke-width="2.2"/><line x1="15" y1="15" x2="33" y2="15" stroke="#7a6035" stroke-width="1.8"/><line x1="15" y1="21" x2="33" y2="21" stroke="#7a6035" stroke-width="1.8"/><line x1="15" y1="27" x2="26" y2="27" stroke="#8c2623" stroke-width="1.8"/><circle cx="31" cy="34" r="4.2" fill="#17181c"/></svg>',
    filmlid: '<svg viewBox="0 0 48 48" fill="none"><defs><radialGradient id="c2p_icL" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#b5bdc4"/><stop offset="55%" stop-color="#757d85"/><stop offset="100%" stop-color="#3e4348"/></radialGradient></defs><ellipse cx="24" cy="41" rx="15" ry="2.8" fill="#000" opacity=".28"/><circle cx="24" cy="24" r="16" fill="url(#c2p_icL)" stroke="#23262a" stroke-width="2.2"/><circle cx="24" cy="24" r="10.5" fill="none" stroke="#d8d2c2" stroke-width="1.4" opacity=".75"/><text x="24" y="27.5" text-anchor="middle" fill="#ffebb3" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700">CP</text></svg>'
  };
  var ITEM_NAMES = {
    ticket: "Cuống vé G7",
    flashlight: "Đèn pin quầy",
    roomkey: "Chìa phòng máy",
    film: "Mẩu phim nhựa",
    page2: "Trang sổ số 2",
    filmlid: "Nắp hộp phim"
  };
  var ITEM_DESC = {
    ticket: "Cuống vé rạp Lệ Thanh 19h30 ngày 24/02, ghế G7. Mặt sau chú Bảo ghi: G7 là ghế, không phải chỗ giấu.",
    flashlight: "Đèn pin quầy vé chị Phượng cho mượn, soi được khe ghế G7 và dẫn đường khi rạp cúp điện.",
    roomkey: "Chìa khóa phòng máy và kho áp phích giấu trong hộp thiếc dưới đệm ghế G7.",
    film: "Mẩu phim nhựa 35mm ngắn có dấu chéo ở khung đầu, lấy từ hộp thiếc dưới ghế G7.",
    page2: "Trang sổ số 2 (21/01: sổ 240 kg, cân thật 224 kg), đóng dấu quạ đen.",
    filmlid: "Nắp hộp phim mặt trong khắc địa chỉ tiệm radio Chính Phát ở khu Nhật Tảo, Quận 10."
  };
  var VAT_PHAM_IDS = { ticket:11, flashlight:12, roomkey:13, film:14, page2:3, filmlid:15 };
  var ROOMS = ["A","B","C"];
  var ROOM_NAMES = { A:"Sảnh rạp và quầy vé", B:"Phòng chiếu", C:"Kho áp phích và phòng máy" };
  var ROOM_TO_MA_PHONG = { A:4, B:5, C:6 };
  var MA_PHONG_TO_ROOM = { 4:"A", 5:"B", 6:"C" };
  var ENTRY_X = { A:20, A_RIGHT:84, B_LEFT:14, B_RIGHT:86, C:14 };

  /* ================= 4 ĐOẠN THOẠI CHÍNH CHƯƠNG 2 ================= */
  var DIALOGUE_SCRIPTS = {
    "2.1": {
      title: "Đoạn thoại 2.1 · Chị Phượng ở quầy vé",
      lines: [
        { avatar:"P", speaker:"Trần Ngọc Phượng", role:"Quầy vé · Rạp Lệ Thanh (10:30)", text:"Cuống vé này là của rạp em, đúng buổi 24 tháng 02. Nhưng ghế G7 bữa đó em nhớ có người ngồi tới hết phim mà anh." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Người ngồi tới hết phim là người khác. Chú em ra giữa buổi, vào kho áp phích với bác Tư gần hai mươi phút." },
        { avatar:"P", speaker:"Trần Ngọc Phượng", role:"Quầy vé · Rạp Lệ Thanh", text:"Sao anh biết rõ vậy?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Vì sau cuống vé, chú em viết đúng một dòng: G7 là ghế, không phải là chỗ giấu. Chỗ giấu nằm sau buổi chiếu đầu tiên." },
        { avatar:"P", speaker:"Trần Ngọc Phượng", role:"Quầy vé · Rạp Lệ Thanh", text:"Vậy anh vào đi. Sổ cuống vé em để trên quầy, anh cần đối chiếu thì cứ lấy. Đèn pin của quầy cũng ở đó, rạp này hay cúp điện lắm." }
      ]
    },
    "2.2": {
      title: "Đoạn thoại 2.2 · Ông Tư ở cửa kho áp phích",
      lines: [
        { avatar:"T", speaker:"Ông Trần Văn Tư", role:"Chủ rạp Lệ Thanh · 61 tuổi", text:"Con tìm gì trong kho của bác?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Cháu tìm tấm áp phích của buổi chiếu đầu tiên của rạp, năm 1962. Chú cháu giấu một trang giấy sau tấm đó." },
        { avatar:"T", speaker:"Ông Trần Văn Tư", role:"Chủ rạp Lệ Thanh", text:"Đêm đó nó dặn bác, có người hỏi thì nói nó chỉ tới xem phim. Bác giữ lời dặn tới giờ." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Cháu không bắt bác phá lời dặn với người ngoài. Cháu là cháu ruột, đây là cuốn sổ bìa đen của chú cháu, bìa trong có dấu quạ." },
        { avatar:"T", speaker:"Ông Trần Văn Tư", role:"Chủ rạp Lệ Thanh", text:"Đúng con dấu của nó rồi. Vào đi, mà tay nhẹ thôi. Áp phích cũ, rách một tấm là mất một năm của rạp này." }
      ]
    },
    "2.3": {
      title: "Đoạn thoại 2.3 · Biến cố cúp điện",
      lines: [
        { avatar:"P", speaker:"Trần Ngọc Phượng", role:"Qua cửa phòng chiếu · Cúp điện", text:"Cúp điện rồi anh An. Cầu dao tổng của rạp chịu không nổi máy chiếu với quạt cùng lúc." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Đèn pin quầy vé anh đang cầm đây. Em ra sảnh canh cửa dùm anh, có ai hỏi thuê kho thì nói rạp đóng cửa rồi." },
        { avatar:"P", speaker:"Trần Ngọc Phượng", role:"Quầy vé · Rạp Lệ Thanh", text:"Tuần trước có người hỏi thuê kho thiệt đó anh. Hỏi đúng kho áp phích, không hỏi phòng chiếu." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Vậy là họ biết trang giấy nằm trong kho, chỉ chưa biết sau tấm áp phích nào. Anh phải nhanh hơn họ một buổi trưa nữa thôi." }
      ]
    },
    "2.4": {
      title: "Đoạn thoại 2.4 · Ông Tư trong kho, kết chương",
      lines: [
        { avatar:"T", speaker:"Ông Trần Văn Tư", role:"Chủ rạp Lệ Thanh · Kho áp phích", text:"Trang giấy của nó đây. Bác không đọc, chỉ thấy con dấu quạ ở góc. Nó nói trang này mà mất thì cả tuần của nó mất theo." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Trang này ghi chuyến hàng ngày 21 tháng 01. Sổ ghi 240 kg, cân thật 224 kg. Lệch ít hơn chuyến trước, mà vẫn lệch đúng một kiểu." },
        { avatar:"T", speaker:"Ông Trần Văn Tư", role:"Chủ rạp Lệ Thanh", text:"Nó còn để lại nắp hộp phim này nữa, nói đứa nào tìm được trang giấy thì đưa luôn nắp hộp cho nó." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Mặt trong nắp khắc địa chỉ tiệm radio Chính Phát ở Nhật Tảo. Chú cháu muốn cháu tới tiệm radio tiếp theo." },
        { avatar:"T", speaker:"Ông Trần Văn Tư", role:"Chủ rạp Lệ Thanh", text:"Đi sớm đi con. Rạp này bác giữ được một buổi trưa, không giữ được hai buổi đâu." }
      ]
    }
  };

  /* ================= STATE ================= */
  var S = {
    room:"A", started:false, startTime:0, ended:false,
    clockMin:630, /* 10:30 = 630, 12:10 = 730 */
    blackout:false, breakerFixed:false, nhanhPhu:false, overtimeDone:false,
    p21Done:false, p22Done:false, p23Done:false, p24Done:false,
    p25Done:false, p26Done:false, p27Done:false,
    gotKettle:false, saw1975:false,
    talk21:false, talk22:false, talk23:false, talk24:false,
    hintsUsed:0, sound:true
  };
  var inv = [];
  var selected = null;
  var maLuu = null;

  /* ================= DOM ================= */
  function $(id){ return document.getElementById(id); }
  var dialogueEl = $("dialogueText"), toastEl = $("toast"), blackoutEl = $("blackoutMask");

  /* ================= ĐỒNG HỒ CHƯƠNG 2 ================= */
  function fmtClock(m){
    var hh = Math.floor(m / 60), mm = m % 60;
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }
  function renderClock(){
    var el = $("gameClock");
    if(!el) return;
    el.textContent = fmtClock(S.clockMin) + " / 12:10";
    el.classList.toggle("warn", S.clockMin >= 705 || S.blackout);
  }
  function tickClock(mins){
    S.clockMin += mins;
    if(S.clockMin >= 730 && !S.nhanhPhu && !S.p27Done){
      S.nhanhPhu = true;
      toast("Đã 12:10: ông Tư phải cúp cầu dao khóa rạp! Mở nhánh phụ ở lại phụ dọn ghế.");
    }
    renderClock();
  }
  function wrongItemPenalty(msg){
    tickClock(5);
    sndWrong();
    say(msg + " (Dùng sai vật phẩm: +5 phút).");
    toast("Sai vật phẩm (+5 phút)");
  }

  /* ================= NHÂN VẬT: DI CHUYỂN + CẦM ĐỒ + QUẦNG ĐÈN PIN ================= */
  var playerEl = $("player"), heldEl = $("heldItem"), markerEl = $("clickMarker"), ringEl = $("targetRing"), shellEl = $("sceneShell");
  var playerX = 24, playerY = 93, targetX = 24, targetY = 93;
  var isWalking = false, pendingAction = null, pendingActName = null, keyDir = 0;
  function playerScale(){ return 0.86 + Math.max(0, Math.min(1, (playerY - 84) / 13)) * 0.26; }
  function paintPlayer(){
    playerEl.style.left = playerX + "%";
    playerEl.style.top = playerY + "%";
    playerEl.style.transform = "translate(-50%,-100%) scale(" + playerScale().toFixed(3) + ")";
    playerEl.style.zIndex = playerY > 90 ? 7 : 6;
    if(S.blackout && blackoutEl){
      blackoutEl.style.setProperty("--fx", playerX.toFixed(1) + "%");
      blackoutEl.style.setProperty("--fy", (playerY - 22).toFixed(1) + "%");
    }
  }
  shellEl.addEventListener("mousemove", function(e){
    if(!S.blackout || !blackoutEl) return;
    var r = shellEl.getBoundingClientRect();
    var x = ((e.clientX - r.left) / r.width) * 100;
    var y = ((e.clientY - r.top) / r.height) * 100;
    blackoutEl.style.setProperty("--fx", x.toFixed(1) + "%");
    blackoutEl.style.setProperty("--fy", y.toFixed(1) + "%");
  });
  function updateHeld(){
    if(selected && ICONS[selected]){ heldEl.innerHTML = ICONS[selected]; playerEl.classList.add("has-held"); }
    else { heldEl.innerHTML = ""; playerEl.classList.remove("has-held"); }
  }
  function bendPickup(){
    playerEl.classList.remove("bending"); void playerEl.offsetWidth;
    playerEl.classList.add("bending");
    setTimeout(function(){ playerEl.classList.remove("bending"); }, 600);
  }
  function showMarker(xPct, yPct){
    markerEl.style.left = xPct + "%"; markerEl.style.top = yPct + "%";
    markerEl.classList.remove("pop"); void markerEl.offsetWidth; markerEl.classList.add("pop");
  }
  function showRingFor(el){
    var sr = shellEl.getBoundingClientRect(), r = el.getBoundingClientRect();
    ringEl.style.left = (r.left - sr.left) + "px"; ringEl.style.top = (r.top - sr.top) + "px";
    ringEl.style.width = r.width + "px"; ringEl.style.height = r.height + "px";
    ringEl.classList.add("show");
    setTimeout(function(){ ringEl.classList.remove("show"); }, 900);
  }
  function anyModalOpen(){
    return $("introOverlay").classList.contains("open") ||
           $("closeOverlay").classList.contains("open") ||
           $("chatOverlay").classList.contains("open") ||
           $("endOverlay").classList.contains("open");
  }
  function walkTo(x, y, after, actName){
    var domX = parseFloat(playerEl.style.left), domY = parseFloat(playerEl.style.top);
    if(!isNaN(domX)) playerX = domX;
    if(!isNaN(domY)) playerY = domY;
    targetX = Math.max(6, Math.min(94, x));
    targetY = Math.max(84, Math.min(97, y == null ? 93 : y));
    pendingAction = after || null;
    pendingActName = actName || null;
    if((after && Math.abs(targetX - playerX) < 14) || (Math.abs(targetX - playerX) < 1.8 && Math.abs(targetY - playerY) < 1.8)){
      isWalking = false; playerEl.classList.remove("walking");
      if(pendingAction){ var fn = pendingAction; pendingAction = null; pendingActName = null; fn(); }
      return;
    }
    if(targetX < playerX - 0.5) playerEl.classList.add("flip");
    else if(targetX > playerX + 0.5) playerEl.classList.remove("flip");
    isWalking = true; playerEl.classList.add("walking");
  }
  var lastT = performance.now(), stepTick = 0;
  function gameLoop(now){
    var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    if(S.started && !anyModalOpen()){
      if(keyDir !== 0){
        pendingAction = null; pendingActName = null;
        playerX = Math.max(6, Math.min(94, playerX + keyDir * 30 * dt));
        playerEl.classList.toggle("flip", keyDir < 0);
        playerEl.classList.add("walking"); isWalking = false; paintPlayer();
        stepTick += dt; if(stepTick > 0.34){ stepTick = 0; sndStep(); }
      } else if(isWalking){
        var dx = targetX - playerX, dy = targetY - playerY, dist = Math.hypot(dx, dy);
        var move = 32 * dt;
        if(dist <= move){
          playerX = targetX; playerY = targetY; isWalking = false;
          playerEl.classList.remove("walking"); paintPlayer();
          if(pendingAction){ var fn = pendingAction; pendingAction = null; pendingActName = null; fn(); }
        } else {
          playerX += (dx / dist) * move; playerY += (dy / dist) * move; paintPlayer();
          stepTick += dt; if(stepTick > 0.34){ stepTick = 0; sndStep(); }
        }
      } else {
        playerEl.classList.remove("walking");
      }
    } else {
      playerEl.classList.remove("walking");
    }
    requestAnimationFrame(gameLoop);
  }
  requestAnimationFrame(gameLoop);

  /* ================= ÂM THANH (WEB AUDIO API) ================= */
  var audioCtx = null;
  function ac(){
    if(!S.sound) return null;
    if(!audioCtx){ var C = window.AudioContext || window.webkitAudioContext; if(C) audioCtx = new C(); }
    if(audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function tone(freq, dur, type, vol, delay){
    var c = ac(); if(!c) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function sndStep(){ tone(110 + Math.random() * 24, 0.05, "triangle", 0.025); }
  function sndClick(){ tone(520, 0.06, "triangle", 0.05); }
  function sndPickup(){ tone(520, 0.1, "sine", 0.07); tone(780, 0.14, "sine", 0.07, 0.08); }
  function sndSolved(){ [440, 554, 659, 880].forEach(function(f, i){ tone(f, 0.2, "triangle", 0.07, i * 0.075); }); }
  function sndWrong(){ tone(190, 0.14, "sawtooth", 0.06); tone(150, 0.18, "sawtooth", 0.05, 0.11); }
  function sndBlackout(){ tone(140, 0.3, "sawtooth", 0.09); tone(65, 0.55, "sine", 0.1, 0.12); }

  /* ================= TIỆN ÍCH HIỂN THỊ ================= */
  function say(text, who){
    dialogueEl.innerHTML = '<span class="who">' + (who || "An:") + '</span> ' + text;
  }
  function setObjective(t){ $("objectiveText").textContent = t; }
  function solvedCount(){
    return (S.p21Done?1:0)+(S.p22Done?1:0)+(S.p23Done?1:0)+(S.p24Done?1:0)+(S.p25Done?1:0)+(S.p26Done?1:0)+(S.p27Done?1:0);
  }
  function updateObjective(){
    var n = solvedCount();
    var p = "[" + n + "/7] ";
    if(!S.p21Done) setObjective(p + "Đối chiếu cuống vé G7 với sổ cuống vé ở quầy và sơ đồ ghế (chấm đỏ G7).");
    else if(!S.p22Done) setObjective(p + "Cầm Đèn pin quầy vé, vào Phòng chiếu và soi khe đệm rách dưới ghế G7.");
    else if(!S.p23Done) setObjective(p + "Cầm Mẩu phim nhựa, tới Máy chiếu 35mm cuối Phòng chiếu để lắp khớp răng phim.");
    else if(!S.p24Done) setObjective(p + "Quay tay máy chiếu đều trong vạch xanh để đọc đủ 3 khung hình.");
    else if(!S.p25Done) setObjective(p + "Lên Kho áp phích, lấy ấm nước + khăn trên bàn ông Tư rồi soi đèn tách tấm áp phích năm 1962.");
    else if(!S.p26Done) setObjective(p + "Xuống Phòng chiếu, nối 4 sợi dây loa trái theo đúng hình đầu cắm để nghe ghi âm.");
    else if(!S.p27Done) setObjective(p + "Lên Kho áp phích đối chất Ông Tư bằng Cuống vé G7 và Chìa phòng máy.");
    else setObjective("[7/7] Hoàn thành Chương 2: đã có Trang sổ số 2 và Nắp hộp phim tiệm radio Chính Phát.");
  }
  var toastTimer = null;
  function toast(msg){
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2800);
  }
  function pulseItem(id){
    var el = document.querySelector('#inventory .slot[data-item="' + id + '"]');
    if(!el) return;
    el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse");
  }

  /* ================= TÚI ĐỒ & BACKEND ================= */
  function has(id){ return inv.indexOf(id) >= 0; }
  function give(id, quiet){
    if(has(id)) return;
    inv.push(id); renderInv();
    if(!quiet){ sndPickup(); toast("Nhặt được: " + ITEM_NAMES[id]); }
    if(VAT_PHAM_IDS[id] && window.QD){
      QD.pickup(VAT_PHAM_IDS[id]).then(qdRefreshServerInv).catch(function(){});
    }
  }
  function renderInv(){
    var box = $("inventory"); box.innerHTML = "";
    if(!inv.length){ box.innerHTML = '<div class="inv-empty">Túi đồ đang trống.</div>'; updateHeld(); return; }
    inv.forEach(function(id){
      var b = document.createElement("button");
      b.type = "button";
      b.dataset.item = id;
      b.className = "slot filled" + (selected === id ? " selected" : "");
      b.innerHTML = (ICONS[id] || "") + '<span class="nm">' + (ITEM_NAMES[id] || id) + '</span>';
      b.title = ITEM_DESC[id] || ITEM_NAMES[id];
      b.addEventListener("click", function(){
        sndClick();
        selected = (selected === id) ? null : id;
        renderInv();
        if(selected) say("Đang cầm trên tay: " + ITEM_NAMES[id] + ". " + (ITEM_DESC[id] || ""));
        else say("Đã cất vật phẩm vào túi.");
      });
      box.appendChild(b);
    });
    updateHeld();
  }
  function serverSolve(maCauDo, dapAn, onDone, onWrong){
    var called = false;
    function finish(){ if(called) return; called = true; updateObjective(); if(onDone) onDone(); }
    if(window.QD){
      QD.solve(maCauDo, dapAn, maLuu).then(function(r){
        var d = (r && r.data) || {};
        if(d.ma_luu) maLuu = d.ma_luu;
        if(d.correct === true){ qdRefreshServerInv(); finish(); }
        else { toast("Chưa đúng, thử lại."); if(onWrong) onWrong(); }
      }, function(err){
        if(err && err.status === 401){ toast("Chơi khách: kết quả chưa lưu lên máy chủ."); finish(); }
        else { toast("Chưa kiểm tra được: " + (err && err.message ? err.message : "lỗi mạng")); if(onWrong) onWrong(); }
      });
    } else finish();
  }

  /* ================= VISUAL NOVEL DIALOGUE BOX + CUỐN SỔ BÌA ĐEN ================= */
  var VN_PORTRAITS = {
    A: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c2p_vnA" cx="50%" cy="32%" r="68%"><stop offset="0%" stop-color="#353d45"/><stop offset="100%" stop-color="#14171a"/></radialGradient><linearGradient id="c2p_skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5d6bd"/><stop offset="100%" stop-color="#cbb798"/></linearGradient></defs><rect width="68" height="68" fill="url(#c2p_vnA)"/><path d="M12 68 L18 46 Q34 40 50 46 L56 68 Z" fill="#1e2226" stroke="#0f1114" stroke-width="1.6"/><path d="M26 45 L34 59 L42 45 Z" fill="#e6dcc0"/><path d="M32 47 L36 47 L36.5 58 L34 61 L31.5 58 Z" fill="#7d2220"/><ellipse cx="34" cy="28" rx="13" ry="16" fill="url(#c2p_skA)" stroke="#1d1814" stroke-width="1.6"/><path d="M21 25 C20 12 27 8 35 9 C44 9 48 14 47 25 C43 19 37 17 31 18 C26 19 23 22 21 25 Z" fill="#161513"/><circle cx="29" cy="28" r="2.1" fill="#131211"/><circle cx="39" cy="28" r="2.1" fill="#131211"/><path d="M30 37 Q34 36.2 38 37" stroke="#6b4e3d" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
    P: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c2p_vnP" cx="50%" cy="30%" r="68%"><stop offset="0%" stop-color="#4d1e1c"/><stop offset="100%" stop-color="#1b0e0e"/></radialGradient><linearGradient id="c2p_skP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5d5bc"/><stop offset="100%" stop-color="#ccb699"/></linearGradient></defs><rect width="68" height="68" fill="url(#c2p_vnP)"/><path d="M10 68 L16 46 Q34 40 52 46 L58 68 Z" fill="#355a55" stroke="#15211f" stroke-width="1.6"/><path d="M24 45 Q30 53 34 50 Q38 53 44 45" fill="#efe6cf"/><ellipse cx="34" cy="27" rx="15" ry="15" fill="#181512"/><circle cx="48" cy="34" r="6" fill="#181512"/><ellipse cx="34" cy="29" rx="13" ry="15" fill="url(#c2p_skP)" stroke="#221a14" stroke-width="1.6"/><path d="M21 26 Q30 15 46 25 Q42 13 33 13 Q22 14 21 26 Z" fill="#181512"/><circle cx="29" cy="29" r="2.1" fill="#161412"/><circle cx="39" cy="29" r="2.1" fill="#161412"/><path d="M30 37 Q34 39 38 37" stroke="#7d4a40" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
    T: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c2p_vnT" cx="50%" cy="30%" r="68%"><stop offset="0%" stop-color="#46382b"/><stop offset="100%" stop-color="#1c1510"/></radialGradient><linearGradient id="c2p_skT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e3d3ba"/><stop offset="100%" stop-color="#c6b192"/></linearGradient></defs><rect width="68" height="68" fill="url(#c2p_vnT)"/><path d="M10 68 L16 46 Q34 40 52 46 L58 68 Z" fill="#8f8776" stroke="#1c1916" stroke-width="1.6"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="url(#c2p_skT)" stroke="#1f1b16" stroke-width="1.6"/><path d="M20 24 Q22 10 34 9 Q46 10 48 24 Q41 16 27 16 Z" fill="#6b6964"/><circle cx="28.5" cy="28" r="4.3" fill="#ffebb3" fill-opacity=".1" stroke="#3b3228" stroke-width="1.5"/><circle cx="39.5" cy="28" r="4.3" fill="#ffebb3" fill-opacity=".1" stroke="#3b3228" stroke-width="1.5"/><line x1="32.8" y1="28" x2="35.2" y2="28" stroke="#3b3228" stroke-width="1.3"/><circle cx="28.5" cy="28" r="1.5" fill="#141312"/><circle cx="39.5" cy="28" r="1.5" fill="#141312"/><path d="M29 37 Q34 36 39 37" stroke="#614d3d" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>'
  };

  var vnQueue = [], vnIdx = 0, vnDone = null, vnTimer = null, vnFullText = "", vnTyping = false;
  function stopTypewriter(){
    if(vnTimer){ clearInterval(vnTimer); vnTimer = null; }
    vnTyping = false;
    $("chatBody").textContent = vnFullText;
  }
  function showVnLine(idx){
    var line = vnQueue[idx];
    if(!line){ closeVn(); return; }
    $("chatAvatar").innerHTML = VN_PORTRAITS[line.avatar] || VN_PORTRAITS.A;
    $("chatSpeaker").textContent = line.speaker;
    $("chatRole").textContent = line.role || "";
    $("chatChoices").innerHTML = "";
    $("chatNext").style.display = "inline-flex";
    $("chatNext").textContent = (idx < vnQueue.length - 1) ? "Tiếp tục ▸" : "Đóng";
    vnFullText = line.text;
    $("chatBody").textContent = "";
    vnTyping = true;
    var i = 0;
    clearInterval(vnTimer);
    vnTimer = setInterval(function(){
      i += 2;
      $("chatBody").textContent = vnFullText.slice(0, i);
      if(i >= vnFullText.length) stopTypewriter();
    }, 18);
  }
  function closeVn(){
    clearInterval(vnTimer); vnTyping = false;
    $("chatOverlay").classList.remove("open");
    var cb = vnDone; vnDone = null; vnQueue = [];
    if(cb) cb();
  }
  function playDialogue(key, onFinish){
    var sc = DIALOGUE_SCRIPTS[key];
    if(!sc){ if(onFinish) onFinish(); return; }
    vnQueue = sc.lines; vnIdx = 0; vnDone = onFinish || null;
    $("chatOverlay").classList.add("open");
    showVnLine(0);
  }
  function advanceVn(){
    if(!$("chatOverlay").classList.contains("open")) return;
    if(!vnQueue.length){ closeVn(); return; }
    if(vnTyping){ stopTypewriter(); return; }
    vnIdx++;
    if(vnIdx >= vnQueue.length) closeVn();
    else { sndClick(); showVnLine(vnIdx); }
  }
  $("chatNext").addEventListener("click", advanceVn);
  $("chatBody").addEventListener("click", function(){ if(vnQueue.length) advanceVn(); });
  $("chatClose").addEventListener("click", closeVn);

  function openDialogueArchive(){
    vnQueue = []; vnDone = null;
    $("chatAvatar").innerHTML = VN_PORTRAITS.A;
    $("chatSpeaker").textContent = "Cuốn sổ bìa đen · Chương 2";
    $("chatRole").textContent = "Rạp Lệ Thanh · Tiến độ " + solvedCount() + "/7 câu đố";
    $("chatBody").textContent = "Ghi chép manh mối đã xác nhận và các đoạn hội thoại ở rạp Lệ Thanh:";
    $("chatNext").style.display = "none";
    var box = $("chatChoices"); box.innerHTML = "";
    var clues = [];
    clues.push("Cuống vé: Rạp Lệ Thanh 19h30 ngày 24/02, ghế G7. Chú ghi: G7 là ghế, không phải chỗ giấu.");
    if(S.p21Done) clues.push("Sổ cuống vé: ngày 24/02 bán 41 vé, sơ đồ ghế đánh chấm đỏ giữ riêng ghế G7.");
    if(S.saw1975) clues.push("Áp phích sảnh: bản in lại năm 1975, không có dấu quạ (manh mối giả).");
    if(S.p22Done) clues.push("Khe đệm ghế G7: giấu hộp thiếc chứa Chìa phòng máy và Mẩu phim nhựa 35mm.");
    if(S.p24Done) clues.push("3 khung phim chiếu: Tiệm radio Chính Phát -> 224 kg -> Dấu quạ đen.");
    if(S.p25Done) clues.push("Áp phích năm 1962 (Buổi chiếu đầu tiên) trong kho: sau lớp dán chồng có dấu quạ & túi giấy.");
    if(S.p26Done) clues.push("Ghi âm loa trái (Đã biết): chuyến 21/01 cân thật 224 kg (sổ ghi 240 kg, lệch 16 kg).");
    if(S.p27Done) clues.push("Trang sổ số 2 + Nắp hộp phim khắc địa chỉ tiệm radio Chính Phát ở Nhật Tảo.");
    var clueDiv = document.createElement("div");
    clueDiv.className = "vn-clues";
    clueDiv.innerHTML = clues.map(function(c){ return "<div>• " + c + "</div>"; }).join("");
    box.appendChild(clueDiv);

    [
      { k:"2.1", ok:S.talk21, label:"2.1 · Chị Phượng ở quầy vé (đầu chương)" },
      { k:"2.2", ok:S.talk22, label:"2.2 · Ông Tư ở cửa kho áp phích" },
      { k:"2.3", ok:S.talk23, label:"2.3 · Chị Phượng khi rạp cúp điện" },
      { k:"2.4", ok:S.talk24, label:"2.4 · Ông Tư trao Trang sổ số 2 (kết chương)" }
    ].forEach(function(item){
      var b = document.createElement("button");
      b.type = "button"; b.className = "chat-choice";
      b.disabled = !item.ok;
      b.textContent = (item.ok ? "▸ " : "🔒 ") + item.label;
      b.addEventListener("click", function(){ sndClick(); playDialogue(item.k); });
      box.appendChild(b);
    });
    $("chatOverlay").classList.add("open");
  }
  $("btnChat").addEventListener("click", function(){ if(S.started){ sndClick(); openDialogueArchive(); } });

  /* ================= MODAL CHUNG ================= */
  function openModal(html){
    $("closeCard").innerHTML = html;
    $("closeOverlay").classList.add("open");
    $("closeCard").querySelectorAll("[data-close]").forEach(function(el){
      el.addEventListener("click", closeModal);
    });
  }
  function closeModal(){ $("closeOverlay").classList.remove("open"); }
  $("closeOverlay").addEventListener("click", function(e){ if(e.target === $("closeOverlay")) closeModal(); });

  /* ================= CHUYỂN PHÒNG ================= */
  function syncSceneVisuals(){
    var fl = $("lobbyFlashlight");
    if(fl) fl.style.display = has("flashlight") ? "none" : "block";
    var po = $("posterOverlayLayer");
    if(po) po.style.display = S.p25Done ? "none" : "block";
    var lw = $("looseWires");
    if(lw) lw.style.opacity = S.p26Done ? "0.2" : "1";
    var led = $("speakerLed");
    if(led) led.setAttribute("fill", S.p26Done ? "#68b38c" : "#7d2220");
    var beam = $("projectorBeam");
    if(beam) beam.style.display = S.blackout ? "none" : "block";
    if(shellEl) shellEl.classList.toggle("blackout-on", !!S.blackout);
    if(blackoutEl) blackoutEl.classList.toggle("on", S.blackout && S.room !== "A");
  }
  function goRoom(r, startX){
    S.room = r;
    ROOMS.forEach(function(id){ $("scene-" + id).classList.toggle("active", id === r); });
    $("roomName").textContent = ROOM_NAMES[r];
    $("roomTag").textContent = ROOM_NAMES[r];
    playerX = startX == null ? 50 : startX; playerY = 93;
    targetX = playerX; targetY = playerY;
    isWalking = false; pendingAction = null;
    paintPlayer();
    syncSceneVisuals();
  }

  /* ================= 7 CÂU ĐỐ CHƯƠNG 2 ================= */

  /* Câu 2.1: Đối chiếu cuống vé G7 với sổ cuống vé (24/02, 41 vé) và sơ đồ ghế (chấm đỏ G7) */
  function openPuzzle21(){
    if(S.p21Done){
      say("Đã đối chiếu xong: ngày 24/02 bán 41 vé, ghế G7 đánh chấm mực đỏ giữ riêng cho chú Bảo.");
      return;
    }
    var pickedDate = null, pickedSeat = null;
    var ledgerSvg =
      '<svg viewBox="0 0 260 128" fill="none">' +
        '<defs>' +
          '<linearGradient id="c2p_21p" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0e6cc"/><stop offset="100%" stop-color="#cdb98f"/></linearGradient>' +
          '<linearGradient id="c2p_21c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5e211f"/><stop offset="100%" stop-color="#2e0f0e"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="130" cy="116" rx="108" ry="7" fill="#000" opacity=".32"/>' +
        '<rect x="16" y="14" width="228" height="98" rx="6" fill="url(#c2p_21c)" stroke="#1a0c0b" stroke-width="2.2"/>' +
        '<rect x="24" y="20" width="104" height="86" rx="2" fill="url(#c2p_21p)" stroke="#5c4625" stroke-width="1.4"/>' +
        '<rect x="132" y="20" width="104" height="86" rx="2" fill="url(#c2p_21p)" stroke="#5c4625" stroke-width="1.4"/>' +
        '<line x1="130" y1="18" x2="130" y2="108" stroke="#3a2315" stroke-width="2.5"/>' +
        '<text x="76" y="38" text-anchor="middle" fill="#631a1a" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="800">SỔ CUỐNG VÉ</text>' +
        '<text x="76" y="56" text-anchor="middle" fill="#2b1e14" font-family="JetBrains Mono, monospace" font-size="9">23/02 · 38 vé</text>' +
        '<rect x="34" y="64" width="84" height="16" rx="2" fill="#cfa95c" opacity=".35"/>' +
        '<text x="76" y="75" text-anchor="middle" fill="#631a1a" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">24/02 · 41 vé</text>' +
        '<text x="76" y="94" text-anchor="middle" fill="#2b1e14" font-family="JetBrains Mono, monospace" font-size="9">25/02 · 29 vé</text>' +
        '<rect x="144" y="34" width="80" height="48" rx="3" fill="#e6dcc0" stroke="#7a5e34" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="184" y="53" text-anchor="middle" fill="#2b1e14" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">24/02 · 19h30</text>' +
        '<text x="184" y="70" text-anchor="middle" fill="#b82924" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800">GHẾ G7</text>' +
        '<text x="184" y="96" text-anchor="middle" fill="#5c4625" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="700">CUỐNG VÉ ĐỐI CHIẾU</text>' +
      '</svg>';
    var mapSvg =
      '<svg viewBox="0 0 260 128" fill="none">' +
        '<defs>' +
          '<linearGradient id="c2p_21f" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d592"/><stop offset="100%" stop-color="#8a6829"/></linearGradient>' +
          '<linearGradient id="c2p_21m" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#efe6ce"/><stop offset="100%" stop-color="#cbb991"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="130" cy="117" rx="108" ry="6" fill="#000" opacity=".3"/>' +
        '<rect x="18" y="14" width="224" height="98" rx="6" fill="#2b1a13" stroke="url(#c2p_21f)" stroke-width="2.4"/>' +
        '<rect x="26" y="21" width="208" height="84" rx="2" fill="url(#c2p_21m)" stroke="#4f3b22" stroke-width="1.2"/>' +
        '<rect x="68" y="28" width="124" height="12" rx="2" fill="#4f4033"/>' +
        '<text x="130" y="37" text-anchor="middle" fill="#ffebb3" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700">MÀN ẢNH RẠP LỆ THANH</text>' +
        '<g fill="#73634e" stroke="#3d3022" stroke-width="1">' +
          '<rect x="44" y="50" width="38" height="22" rx="4"/><rect x="88" y="50" width="38" height="22" rx="4"/>' +
          '<rect x="132" y="50" width="38" height="22" rx="4" fill="#631a1a" stroke="#b82924" stroke-width="1.8"/>' +
          '<rect x="176" y="50" width="38" height="22" rx="4"/>' +
        '</g>' +
        '<text x="63" y="65" text-anchor="middle" fill="#f5ead0" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">G5</text>' +
        '<text x="107" y="65" text-anchor="middle" fill="#f5ead0" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">G6</text>' +
        '<text x="151" y="65" text-anchor="middle" fill="#ffebb3" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">G7</text>' +
        '<text x="195" y="65" text-anchor="middle" fill="#f5ead0" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">G8</text>' +
        '<circle cx="163" cy="54" r="5.5" fill="#d92b24" stroke="#fff3d6" stroke-width="1.3"/>' +
        '<text x="130" y="93" text-anchor="middle" fill="#631a1a" font-family="Be Vietnam Pro, sans-serif" font-size="9" font-weight="800">Hàng G · Chấm mực đỏ giữ riêng</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.1: Đối chiếu cuống vé &amp; sơ đồ ghế</h2>' +
      '<p class="sub">Cuống vé trên tay: Rạp Lệ Thanh, 19h30 ngày <b>24/02</b>, ghế <b>G7</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bước 1 · Sổ cuống vé</span>' +
          '<div class="puzzle-svg-wrap">' + ledgerSvg + '</div>' +
          '<div class="mg-row" id="p21Dates" style="margin:2px 0">' +
            '<button class="mg-pill" type="button" data-d="23/02">23/02 · 38 vé</button>' +
            '<button class="mg-pill" type="button" data-d="24/02">24/02 · 41 vé</button>' +
            '<button class="mg-pill" type="button" data-d="25/02">25/02 · 29 vé</button>' +
          '</div>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bước 2 · Sơ đồ ghế</span>' +
          '<div class="puzzle-svg-wrap">' + mapSvg + '</div>' +
          '<div class="mg-row" id="p21Seats" style="margin:2px 0">' +
            '<button class="mg-pill" type="button" data-s="G5">G5</button>' +
            '<button class="mg-pill" type="button" data-s="G6">G6</button>' +
            '<button class="mg-pill" type="button" data-s="G7">G7 <span style="color:#e34944">●</span></button>' +
            '<button class="mg-pill" type="button" data-s="G8">G8</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p id="p21Msg" class="sub">Đối chiếu đúng cả ngày chiếu và ghế đánh dấu đỏ rồi xác nhận.</p>' +
      '<button class="btn" id="p21Confirm" type="button" style="margin-top:6px">Xác nhận đối chiếu</button>'
    );
    $("p21Dates").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        sndClick(); pickedDate = b.dataset.d;
        $("p21Dates").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x === b); });
      });
    });
    $("p21Seats").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        sndClick(); pickedSeat = b.dataset.s;
        $("p21Seats").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x === b); });
      });
    });
    $("p21Confirm").addEventListener("click", function(){
      if(pickedDate === "24/02" && pickedSeat === "G7"){
        S.p21Done = true;
        tickClock(10);
        sndSolved();
        give("flashlight");
        syncSceneVisuals();
        serverSolve(9, "g7,24/02", function(){
          closeModal();
          say("Buổi 24/02 có thật (41 vé), ghế G7 được đánh chấm đỏ giữ riêng! Chị Phượng đã cho mượn Đèn pin quầy vé và mở cửa Phòng chiếu.");
          toast("Giải xong Câu 2.1 · Nhận Đèn pin quầy vé");
        });
      } else {
        sndWrong(); tickClock(5);
        $("p21Msg").textContent = "Chưa khớp cuống vé 24/02 và chấm mực đỏ G7! (+5 phút)";
      }
    });
  }

  /* Câu 2.2: Soi đèn pin tìm hộp nhỏ trong khe ghế G7 */
  function openPuzzle22(){
    if(S.p22Done){
      say("Khe đệm dưới ghế G7 đã trống, bạn đã lấy Chìa phòng máy và Mẩu phim nhựa.");
      return;
    }
    if(selected !== "flashlight"){
      if(has("flashlight")){
        pulseItem("flashlight");
        say("Phòng chiếu tối om. Hãy chọn Đèn pin quầy vé trong túi đồ để soi khe dưới hàng ghế G.");
        toast("Chọn Đèn pin quầy vé trong túi rồi bấm lại!");
      } else {
        say("Phòng chiếu rất tối, cần đối chiếu sổ ở quầy vé để mượn đèn pin của chị Phượng trước.");
      }
      return;
    }
    var seatsSvg =
      '<svg viewBox="0 0 420 144" fill="none">' +
        '<defs>' +
          '<linearGradient id="c2p_22bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#190d0e"/><stop offset="100%" stop-color="#0d0808"/></linearGradient>' +
          '<linearGradient id="c2p_22v" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7c2023"/><stop offset="100%" stop-color="#420f11"/></linearGradient>' +
          '<radialGradient id="c2p_22beam" cx="63%" cy="74%" r="36%"><stop offset="0%" stop-color="#ffebb3" stop-opacity=".46"/><stop offset="60%" stop-color="#cfa95c" stop-opacity=".12"/><stop offset="100%" stop-color="#ffebb3" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="420" height="144" rx="8" fill="url(#c2p_22bg)" stroke="#3d221c" stroke-width="1.5"/>' +
        '<rect x="0" y="108" width="420" height="36" fill="#1d1312"/>' +
        '<ellipse cx="210" cy="116" rx="184" ry="8" fill="#000" opacity=".5"/>' +
        '<g stroke="#240809" stroke-width="2">' +
          '<rect x="28" y="24" width="76" height="72" rx="9" fill="url(#c2p_22v)"/>' +
          '<rect x="118" y="24" width="76" height="72" rx="9" fill="url(#c2p_22v)"/>' +
          '<rect x="208" y="24" width="76" height="72" rx="9" fill="url(#c2p_22v)" stroke="#cfa95c" stroke-width="2.2"/>' +
          '<rect x="298" y="24" width="76" height="72" rx="9" fill="url(#c2p_22v)"/>' +
        '</g>' +
        '<g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">' +
          '<text x="66" y="64" fill="#e6dcc0">G5</text><text x="156" y="64" fill="#e6dcc0">G6</text>' +
          '<text x="246" y="64" fill="#ffebb3">G7</text><text x="336" y="64" fill="#e6dcc0">G8</text>' +
        '</g>' +
        '<path d="M222 92 L238 104 L252 95 L268 101" stroke="#140606" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="237" y="96" width="18" height="11" rx="2" fill="#9ea6ad" stroke="#232629" stroke-width="1.4"/>' +
        '<circle cx="246" cy="101" r="2.2" fill="#ffebb3"/>' +
        '<ellipse cx="250" cy="102" rx="88" ry="44" fill="url(#c2p_22beam)"/>' +
        '<text x="210" y="130" text-anchor="middle" fill="#cfa95c" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700">Lia đèn pin dưới đệm hàng ghế G</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.2: Soi đèn pin hàng ghế G</h2>' +
      '<p class="sub">An quỳ xuống lia đèn pin dưới đệm hàng ghế G. Soi nhầm ghế khác sẽ mất thêm thời gian (+5 phút).</p>' +
      '<div class="puzzle-svg-wrap puzzle-svg-wide">' + seatsSvg + '</div>' +
      '<div class="mg-row" id="p22Row">' +
        '<button class="mg-pill" type="button" data-g="G5">Soi ghế G5</button>' +
        '<button class="mg-pill" type="button" data-g="G6">Soi ghế G6</button>' +
        '<button class="mg-pill" type="button" data-g="G7">Soi ghế G7 (đệm rách)</button>' +
        '<button class="mg-pill" type="button" data-g="G8">Soi ghế G8</button>' +
      '</div>' +
      '<p id="p22Msg" class="sub">Chạm ghế cần soi đèn xiên xuống gầm đệm.</p>'
    );
    $("p22Row").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.g === "G7"){
          S.p22Done = true;
          tickClock(10);
          sndSolved();
          bendPickup();
          give("roomkey");
          give("film");
          serverSolve(10, "g7", function(){
            closeModal();
            say("Ánh đèn phản quang từ hộp thiếc trong khe rách ghế G7! Bên trong có Chìa phòng máy và một Mẩu phim nhựa 35mm.");
            toast("Giải xong Câu 2.2 · Nhận Chìa phòng máy & Mẩu phim");
          });
        } else {
          sndWrong(); tickClock(5);
          $("p22Msg").textContent = "Dưới ghế " + b.dataset.g + " chỉ có vỏ hạt dưa, không có gì. (+5 phút)";
        }
      });
    });
  }

  /* Câu 2.3: Lắp cuộn phim vào máy chiếu cho khớp răng phim */
  function openPuzzle23(){
    if(selected !== "film"){
      if(has("film")){
        pulseItem("film");
        say("Máy chiếu đang tháo cuộn phim dở. Hãy chọn Mẩu phim nhựa trong túi đồ để lắp vào.");
        toast("Chọn Mẩu phim nhựa trong túi rồi bấm lại Máy chiếu!");
      } else {
        say("Máy chiếu 35mm cổ chưa có cuộn phim. Hãy kiểm tra hàng ghế G trước.");
      }
      return;
    }
    var head = null, dir = null;
    var filmSvg =
      '<svg viewBox="0 0 260 116" fill="none">' +
        '<defs><linearGradient id="c2p_23s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a3d42"/><stop offset="100%" stop-color="#191b1f"/></linearGradient></defs>' +
        '<ellipse cx="130" cy="104" rx="112" ry="6" fill="#000" opacity=".32"/>' +
        '<rect x="18" y="24" width="224" height="68" rx="4" fill="url(#c2p_23s)" stroke="#cfa95c" stroke-width="1.8"/>' +
        '<g fill="#e6dcc0">' +
          '<rect x="28" y="29" width="10" height="6" rx="1"/><rect x="52" y="29" width="10" height="6" rx="1"/><rect x="76" y="29" width="10" height="6" rx="1"/>' +
          '<rect x="174" y="29" width="10" height="6" rx="1"/><rect x="198" y="29" width="10" height="6" rx="1"/><rect x="222" y="29" width="10" height="6" rx="1"/>' +
          '<rect x="28" y="81" width="10" height="6" rx="1"/><rect x="52" y="81" width="10" height="6" rx="1"/><rect x="76" y="81" width="10" height="6" rx="1"/>' +
          '<rect x="174" y="81" width="10" height="6" rx="1"/><rect x="198" y="81" width="10" height="6" rx="1"/><rect x="222" y="81" width="10" height="6" rx="1"/>' +
        '</g>' +
        '<rect x="28" y="40" width="60" height="36" rx="2" fill="#593524" stroke="#cfa95c" stroke-width="1.4"/>' +
        '<path d="M40 46 L76 70 M76 46 L40 70" stroke="#ffebb3" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="100" y="40" width="60" height="36" rx="2" fill="#2c3138" stroke="#5b616b" stroke-width="1.2"/>' +
        '<text x="130" y="62" text-anchor="middle" fill="#a8a08e" font-family="JetBrains Mono, monospace" font-size="9">35MM</text>' +
        '<rect x="172" y="40" width="60" height="36" rx="2" fill="#23262b" stroke="#5b616b" stroke-width="1.2"/>' +
        '<text x="58" y="18" text-anchor="middle" fill="#ffebb3" font-family="Be Vietnam Pro, sans-serif" font-size="9" font-weight="700">Đầu dấu chéo (X)</text>' +
        '<text x="202" y="18" text-anchor="middle" fill="#9a9da6" font-family="Be Vietnam Pro, sans-serif" font-size="9">Đầu trơn</text>' +
      '</svg>';
    var gearSvg =
      '<svg viewBox="0 0 260 116" fill="none">' +
        '<defs><radialGradient id="c2p_23g" cx="40%" cy="35%" r="65%"><stop offset="0%" stop-color="#f0d592"/><stop offset="55%" stop-color="#cfa95c"/><stop offset="100%" stop-color="#755723"/></radialGradient></defs>' +
        '<ellipse cx="130" cy="105" rx="64" ry="6" fill="#000" opacity=".32"/>' +
        '<circle cx="130" cy="58" r="38" fill="#26292e" stroke="url(#c2p_23g)" stroke-width="4" stroke-dasharray="10 6"/>' +
        '<circle cx="130" cy="58" r="28" fill="#1c1e22" stroke="#8a6829" stroke-width="2"/>' +
        '<circle cx="130" cy="58" r="10" fill="url(#c2p_23g)" stroke="#1b140d" stroke-width="1.6"/>' +
        '<path d="M168 30 A46 46 0 0 1 178 66" fill="none" stroke="#ffebb3" stroke-width="3" stroke-linecap="round"/>' +
        '<polygon points="178,72 170,60 185,61" fill="#ffebb3"/>' +
        '<text x="130" y="16" text-anchor="middle" fill="#ffebb3" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">Mũi tên khắc thân máy: ↻ Thuận chiều</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.3: Lắp phim 35mm khớp răng máy</h2>' +
      '<p class="sub">Trên thân máy khắc mũi tên <b>thuận chiều kim đồng hồ ↻</b>. Đầu mẩu phim có một khung bị đánh <b>dấu chéo (X)</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bước 1 · Chọn đầu phim</span>' +
          '<div class="puzzle-svg-wrap">' + filmSvg + '</div>' +
          '<div class="mg-row" id="p23Head" style="margin:2px 0">' +
            '<button class="mg-pill" type="button" data-h="tail">Đầu trơn</button>' +
            '<button class="mg-pill" type="button" data-h="x">Đầu dấu chéo (X)</button>' +
          '</div>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bước 2 · Chiều bánh răng</span>' +
          '<div class="puzzle-svg-wrap">' + gearSvg + '</div>' +
          '<div class="mg-row" id="p23Dir" style="margin:2px 0">' +
            '<button class="mg-pill" type="button" data-d="ccw">↺ Ngược chiều</button>' +
            '<button class="mg-pill" type="button" data-d="cw">↻ Thuận chiều</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p id="p23Msg" class="sub">Lắp ngược chiều răng sẽ xé phim!</p>' +
      '<button class="btn" id="p23Ok" type="button" style="margin-top:6px">Kéo phim qua khe sáng</button>'
    );
    $("p23Head").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        sndClick(); head = b.dataset.h;
        $("p23Head").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x === b); });
      });
    });
    $("p23Dir").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        sndClick(); dir = b.dataset.d;
        $("p23Dir").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x === b); });
      });
    });
    $("p23Ok").addEventListener("click", function(){
      if(head === "x" && dir === "cw"){
        S.p23Done = true;
        tickClock(10);
        sndSolved();
        serverSolve(19, "dau cheo,khop rang", function(){
          closeModal();
          say("Nghe tiếng tách đều! Răng phim đã khớp hoàn hảo vào bánh răng máy chiếu. Chạm lại Máy chiếu để quay tay đọc khung hình.");
          toast("Giải xong Câu 2.3 · Máy chiếu đã sẵn sàng");
        });
      } else {
        sndWrong(); tickClock(5);
        $("p23Msg").textContent = "Răng phim bị lệch, suýt xé phim! Kiểm tra lại đầu dấu chéo (X) và chiều mũi tên ↻ (+5 phút).";
      }
    });
  }

  /* Câu 2.4: Quay máy đều tay để đọc 3 khung hình -> Kích hoạt biến cố cúp điện */
  function openPuzzle24(){
    var speed = 15, hold = false, prog = 0, timer = null;
    var crankSvg =
      '<svg viewBox="0 0 240 104" fill="none">' +
        '<defs><linearGradient id="c2p_24b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d592"/><stop offset="100%" stop-color="#8a6829"/></linearGradient></defs>' +
        '<rect x="18" y="14" width="204" height="76" rx="8" fill="#1b1c20" stroke="#474238" stroke-width="2"/>' +
        '<circle cx="76" cy="52" r="24" fill="#2a2d33" stroke="#9ea6ad" stroke-width="2.2"/>' +
        '<circle cx="76" cy="52" r="7" fill="url(#c2p_24b)"/>' +
        '<circle cx="152" cy="52" r="20" fill="#2a2d33" stroke="url(#c2p_24b)" stroke-width="2.4"/>' +
        '<line x1="152" y1="52" x2="188" y2="70" stroke="url(#c2p_24b)" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="192" cy="72" r="7" fill="#8c2623" stroke="#240808" stroke-width="1.8"/>' +
        '<text x="120" y="28" text-anchor="middle" fill="#cfa95c" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">MÁY CHIẾU 35MM · TAY QUAY</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.4: Quay tay máy chiếu đọc 3 khung hình</h2>' +
      '<p class="sub">Nhấn giữ hoặc nhấp đều nút <b>Quay tay quay</b> để giữ kim vàng nằm trong <b>vạch xanh</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Màn ảnh 35mm</span>' +
          '<div class="film-screen" id="p24Screen" style="width:100%;min-height:112px;margin:0"><span style="color:#8f8a7e">Màn ảnh đang chờ tốc độ quay ổn định...</span></div>' +
          '<p class="sub" id="p24Prog">Tiến độ đọc phim: 0 / 3 khung hình</p>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bộ điều tốc tay quay</span>' +
          '<div class="puzzle-svg-wrap">' + crankSvg + '</div>' +
          '<div class="gauge-wrap" style="width:100%;margin:4px 0"><div class="gauge-zone"></div><div class="gauge-needle" id="p24Needle"></div></div>' +
          '<button class="btn" id="p24Crank" type="button" style="margin-top:2px;width:100%">↻ Giữ / Nhấp để quay tay quay</button>' +
        '</div>' +
      '</div>'
    );
    var crankBtn = $("p24Crank"), needle = $("p24Needle"), scr = $("p24Screen"), pEl = $("p24Prog");
    function setHold(v){ hold = v; }
    crankBtn.addEventListener("mousedown", function(){ setHold(true); });
    crankBtn.addEventListener("mouseup", function(){ setHold(false); });
    crankBtn.addEventListener("mouseleave", function(){ setHold(false); });
    crankBtn.addEventListener("touchstart", function(e){ e.preventDefault(); setHold(true); }, { passive:false });
    crankBtn.addEventListener("touchend", function(){ setHold(false); });

    timer = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(timer); return; }
      speed += hold ? 4.4 : -3.0;
      speed = Math.max(0, Math.min(96, speed));
      needle.style.left = speed + "%";
      if(speed >= 42 && speed <= 68){
        prog += 2.6;
        if(prog < 34){
          scr.innerHTML = '<b>Khung 1:</b> <span>Bảng hiệu "Tiệm radio Chính Phát"</span>';
          pEl.textContent = "Tiến độ đọc phim: 1 / 3 khung hình (giữ đều tay!)";
        } else if(prog < 68){
          scr.innerHTML = '<b>Khung 2:</b> <span style="color:#f5c96b">Con số: 224 kg</span>';
          pEl.textContent = "Tiến độ đọc phim: 2 / 3 khung hình (sắp xong!)";
        } else {
          scr.innerHTML = '<b>Khung 3:</b> <span style="color:#e36863">Con dấu Quạ Đen</span>';
          pEl.textContent = "Đọc đủ 3 / 3 khung hình!";
        }
        if(prog >= 100){
          clearInterval(timer);
          S.p24Done = true;
          S.blackout = true;
          S.talk23 = true;
          tickClock(10);
          sndBlackout();
          syncSceneVisuals();
          serverSolve(20, "chinh phat,224,dau qua", function(){
            closeModal();
            say("Đã đọc rõ 3 khung hình: Tiệm radio Chính Phát, 224 kg, dấu quạ đen! Đột nhiên cầu dao tổng quá tải, cả rạp CÚP ĐIỆN!");
            toast("Giải xong Câu 2.4 · RẠP CÚP ĐIỆN!");
            playDialogue("2.3");
          });
        }
      } else if(speed > 68){
        scr.innerHTML = '<span style="color:#e0867e">Quay quá nhanh, hình bị nhòe! Thả tay một chút.</span>';
      } else {
        scr.innerHTML = '<span style="color:#8f8a7e">Quay chậm quá, hình giật... Giữ nút quay thêm.</span>';
      }
    }, 65);
  }

  /* Câu 2.5: Tách lớp áp phích năm 1962 bằng hơi nước ấm (Manh mối giả 1975) */
  function openPuzzle25(){
    if(S.p25Done){
      say("Lớp dán chồng trên tấm áp phích năm 1962 đã được tách nguyên vẹn, lộ dấu quạ đen và túi giấy sau áp phích.");
      return;
    }
    if(selected !== "flashlight"){
      pulseItem("flashlight");
      say("Kho đang tối om vì cúp điện. Hãy cầm Đèn pin quầy vé trên tay để soi chân từng tấm áp phích.");
      toast("Chọn Đèn pin quầy vé trong túi rồi bấm lại Kệ áp phích!");
      return;
    }
    if(!S.gotKettle){
      say("Tấm áp phích cũ bị dán chồng rất chặt, kéo khô sẽ rách mất! Hãy kiểm tra Bàn làm việc của ông Tư lấy ấm nước đang sôi và khăn mỏng trước.");
      toast("Lấy ấm nước ấm & khăn mỏng ở Bàn ông Tư trước!");
      return;
    }
    var step = 1, steam = 0, holdSteam = false, sTimer = null;
    var rackSvg =
      '<svg viewBox="0 0 420 132" fill="none">' +
        '<defs>' +
          '<linearGradient id="c2p_25p" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#eee4c8"/><stop offset="100%" stop-color="#c4b086"/></linearGradient>' +
          '<radialGradient id="c2p_25f" cx="78%" cy="62%" r="36%"><stop offset="0%" stop-color="#ffebb3" stop-opacity=".42"/><stop offset="100%" stop-color="#ffebb3" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="420" height="132" rx="8" fill="#1e1712" stroke="#473322" stroke-width="1.6"/>' +
        '<g stroke="#4f3b22" stroke-width="1.6">' +
          '<rect x="28" y="16" width="102" height="100" rx="3" fill="url(#c2p_25p)"/>' +
          '<rect x="36" y="24" width="86" height="58" fill="#5e2420"/><circle cx="79" cy="48" r="14" fill="#d9a85b" opacity=".8"/>' +
          '<rect x="159" y="16" width="102" height="100" rx="3" fill="#c7b692"/>' +
          '<rect x="167" y="24" width="86" height="58" fill="#2f4343"/><circle cx="210" cy="48" r="14" fill="#cfa95c" opacity=".7"/>' +
          '<rect x="290" y="16" width="102" height="100" rx="3" fill="url(#c2p_25p)" stroke="#cfa95c" stroke-width="2"/>' +
          '<rect x="298" y="24" width="86" height="56" fill="#7a2622"/><path d="M372 80 L384 72 L372 70 Z" fill="#cfa95c"/>' +
        '</g>' +
        '<ellipse cx="341" cy="76" rx="74" ry="52" fill="url(#c2p_25f)"/>' +
        '<g font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" text-anchor="middle">' +
          '<text x="79" y="102" fill="#631a1a">TẤM A · 1975</text>' +
          '<text x="210" y="102" fill="#2b1e14">TẤM B · 1979</text>' +
          '<text x="341" y="102" fill="#631a1a">TẤM C · 1962</text>' +
        '</g>' +
      '</svg>';
    var steamSvg =
      '<svg viewBox="0 0 240 132" fill="none">' +
        '<defs><linearGradient id="c2p_25s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0e6cc"/><stop offset="100%" stop-color="#c9b68c"/></linearGradient></defs>' +
        '<rect x="16" y="12" width="208" height="108" rx="6" fill="#241a13" stroke="#4f3724" stroke-width="1.6"/>' +
        '<rect x="74" y="18" width="92" height="96" rx="2" fill="url(#c2p_25s)" stroke="#5c4625" stroke-width="1.6"/>' +
        '<text x="120" y="104" text-anchor="middle" fill="#2b1e14" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">1962</text>' +
        '<circle cx="148" cy="86" r="8" fill="#1a1816"/>' +
        '<path d="M78 22 H162 V74 L148 84 H78 Z" fill="#7c2622" stroke="#36100e" stroke-width="1.5"/>' +
        '<path d="M148 84 L162 74 L148 72 Z" fill="#cfa95c"/>' +
        '<path d="M44 102 Q52 80 46 60 M56 96 Q64 72 58 52 M186 98 Q194 76 188 56" stroke="#e8f1f8" stroke-width="2.4" stroke-linecap="round" opacity=".62"/>' +
        '<text x="120" y="54" text-anchor="middle" fill="#ffebb3" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="800">HƠ HƠI NƯỚC</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.5: Soi &amp; tách áp phích buổi chiếu đầu tiên</h2>' +
      '<p class="sub">Dùng đèn pin soi năm in ở chân từng tấm áp phích. Chọn sai kệ áp phích sẽ mất thêm 5 phút.</p>' +
      '<div id="p25Step1">' +
        '<div class="puzzle-svg-wrap puzzle-svg-wide">' + rackSvg + '</div>' +
        '<div class="mg-row">' +
          '<button class="mg-pill" type="button" data-y="1975">Tấm A · In lại năm 1975</button>' +
          '<button class="mg-pill" type="button" data-y="1979">Tấm B · Phim năm 1979</button>' +
          '<button class="mg-pill" type="button" data-y="1962">Tấm C · Buổi chiếu đầu 1962</button>' +
        '</div>' +
        '<p id="p25Msg1" class="sub">Nhớ lời ông Tư: rạp Lệ Thanh mở cửa buổi chiếu đầu tiên năm nào?</p>' +
      '</div>' +
      '<div id="p25Step2" style="display:none">' +
        '<div class="puzzle-split">' +
          '<div class="puzzle-pane">' +
            '<span class="puzzle-step-tag">Tấm áp phích 1962</span>' +
            '<div class="puzzle-svg-wrap">' + steamSvg + '</div>' +
            '<p class="sub">Phủ khăn mỏng, hơ hơi nước ấm cho mềm keo.</p>' +
          '</div>' +
          '<div class="puzzle-pane">' +
            '<span class="puzzle-step-tag">Tách lớp dán chồng</span>' +
            '<div class="gauge-wrap" style="width:100%;margin:4px 0"><div id="p25Bar" style="height:100%;width:0%;background:linear-gradient(90deg,#b89146,#7fd4a3);transition:width 60ms"></div></div>' +
            '<p id="p25SteamTxt" class="sub">Độ mềm keo: 0%</p>' +
            '<div class="mg-row" style="margin:2px 0">' +
              '<button class="btn ghost" id="p25Dry" type="button" style="margin-top:0">Kéo khô ngay</button>' +
              '<button class="btn" id="p25Steam" type="button" style="margin-top:0">☁ Giữ hơ hơi nước</button>' +
              '<button class="btn" id="p25Peel" type="button" style="display:none;margin-top:0">Tách nhẹ lớp dán chồng</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    $("p25Step1").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.y === "1962"){
          sndClick(); step = 2;
          $("p25Step1").style.display = "none";
          $("p25Step2").style.display = "block";
        } else {
          sndWrong(); tickClock(5);
          $("p25Msg1").textContent = "Tấm năm " + b.dataset.y + " không phải buổi chiếu đầu tiên năm 1962 và không có dấu quạ! (+5 phút)";
        }
      });
    });
    $("p25Dry").addEventListener("click", function(){
      sndWrong();
      $("p25SteamTxt").textContent = "Dừng lại! Kéo khô sẽ làm rách tấm áp phích 1962 như ông Tư dặn. Hãy hơ hơi nước ấm trước.";
    });
    var stBtn = $("p25Steam");
    stBtn.addEventListener("mousedown", function(){ holdSteam = true; });
    stBtn.addEventListener("mouseup", function(){ holdSteam = false; });
    stBtn.addEventListener("mouseleave", function(){ holdSteam = false; });
    stBtn.addEventListener("touchstart", function(e){ e.preventDefault(); holdSteam = true; }, { passive:false });
    stBtn.addEventListener("touchend", function(){ holdSteam = false; });
    sTimer = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(sTimer); return; }
      if(step === 2 && holdSteam && steam < 100){
        steam = Math.min(100, steam + 4.5);
        $("p25Bar").style.width = steam + "%";
        $("p25SteamTxt").textContent = "Độ mềm keo: " + Math.round(steam) + "%";
        if(steam >= 100){
          stBtn.style.display = "none";
          $("p25Dry").style.display = "none";
          $("p25Peel").style.display = "inline-block";
          $("p25SteamTxt").textContent = "Keo đã mềm hoàn toàn! Có thể tách lớp áp phích mới ra nhẹ nhàng.";
        }
      }
    }, 65);
    $("p25Peel").addEventListener("click", function(){
      clearInterval(sTimer);
      S.p25Done = true;
      tickClock(10);
      sndSolved();
      syncSceneVisuals();
      serverSolve(21, "1962,hoi nuoc", function(){
        closeModal();
        say("Tách thành công không rách một mép nào! Góc gấp tấm áp phích 1962 lộ dấu quạ đen và một túi giấy mỏng dán sau mặt lưng.");
        toast("Giải xong Câu 2.5 · Lộ dấu quạ & túi giấy sau áp phích 1962");
      });
    });
  }

  /* Câu 2.6: Nối dây loa trái theo hình đầu cắm (Tròn, Dẹt, Vuông, Chữ thập) */
  function openPuzzle26(){
    if(S.p26Done){
      say("Loa trái đã nối xong và phát lại ghi âm chú Bảo: chuyến 21/01 cân thật 224 kg.");
      return;
    }
    var plugIcons = {
      tron: '<svg viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="9" fill="#23262b" stroke="#cfa95c" stroke-width="2.2"/><circle cx="14" cy="14" r="4.5" fill="#ffebb3"/></svg>',
      det: '<svg viewBox="0 0 28 28" fill="none"><rect x="4" y="6" width="20" height="16" rx="3" fill="#23262b" stroke="#cfa95c" stroke-width="2.2"/><rect x="8" y="12" width="12" height="4" rx="1" fill="#ffebb3"/></svg>',
      vuong: '<svg viewBox="0 0 28 28" fill="none"><rect x="5" y="5" width="18" height="18" rx="2" fill="#23262b" stroke="#cfa95c" stroke-width="2.2"/><rect x="10" y="10" width="8" height="8" fill="#ffebb3"/></svg>',
      chuthap: '<svg viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" fill="#23262b" stroke="#cfa95c" stroke-width="2.2"/><path d="M14 8 V20 M8 14 H20" stroke="#ffebb3" stroke-width="3" stroke-linecap="round"/></svg>'
    };
    var shapes = [
      { id:"tron", label:"Đầu Tròn" },
      { id:"det", label:"Đầu Dẹt" },
      { id:"vuong", label:"Đầu Vuông" },
      { id:"chuthap", label:"Đầu Chữ Thập" }
    ];
    var sockets = [
      { id:"vuong", label:"Ổ Vuông" },
      { id:"chuthap", label:"Ổ Chữ Thập" },
      { id:"tron", label:"Ổ Tròn" },
      { id:"det", label:"Ổ Dẹt" }
    ];
    var panelSvg =
      '<svg viewBox="0 0 420 74" fill="none">' +
        '<defs><linearGradient id="c2p_26m" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a3e45"/><stop offset="100%" stop-color="#1d1f23"/></linearGradient></defs>' +
        '<rect x="6" y="6" width="408" height="62" rx="7" fill="url(#c2p_26m)" stroke="#cfa95c" stroke-width="1.8"/>' +
        '<circle cx="20" cy="20" r="3" fill="#8a6829"/><circle cx="400" cy="20" r="3" fill="#8a6829"/>' +
        '<circle cx="20" cy="54" r="3" fill="#8a6829"/><circle cx="400" cy="54" r="3" fill="#8a6829"/>' +
        '<text x="210" y="24" text-anchor="middle" fill="#ffebb3" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">BẢNG CỔNG LOA TRÁI · RẠP LỆ THANH</text>' +
        '<path d="M58 54 C96 36 122 58 158 44 M262 44 C298 58 324 36 362 54" stroke="#111215" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="176" cy="46" r="8" fill="#15171a" stroke="#cfa95c" stroke-width="1.8"/><rect x="198" y="38" width="16" height="16" rx="2" fill="#15171a" stroke="#cfa95c" stroke-width="1.8"/>' +
        '<rect x="224" y="41" width="18" height="10" rx="2" fill="#15171a" stroke="#cfa95c" stroke-width="1.8"/><circle cx="256" cy="46" r="8" fill="#15171a" stroke="#cfa95c" stroke-width="1.8"/>' +
      '</svg>';
    var pickedWire = null, matched = {};
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.6: Nối 4 dây loa sau màn ảnh</h2>' +
      '<p class="sub">Cả 4 sợi dây loa đều màu đen, nhưng đầu cắm có hình khác nhau. Chọn đầu dây bên trái rồi cắm vào ổ cùng hình bên phải (cắm sai không bị phạt).</p>' +
      '<div class="puzzle-svg-wrap puzzle-svg-wide">' + panelSvg + '</div>' +
      '<div class="wire-grid">' +
        '<div class="wire-col" id="wLeft">' + shapes.map(function(s){ return '<button class="mg-pill wire-btn" type="button" data-w="' + s.id + '">' + plugIcons[s.id] + '<span>' + s.label + '</span></button>'; }).join("") + '</div>' +
        '<div class="wire-col" id="wRight">' + sockets.map(function(s){ return '<button class="mg-pill wire-btn" type="button" data-o="' + s.id + '">' + plugIcons[s.id] + '<span>' + s.label + '</span></button>'; }).join("") + '</div>' +
      '</div>' +
      '<p id="p26Msg" class="sub">Đã nối: 0 / 4 sợi dây.</p>'
    );
    $("wLeft").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(matched[b.dataset.w]) return;
        sndClick(); pickedWire = b.dataset.w;
        $("wLeft").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x === b); });
      });
    });
    $("wRight").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(!pickedWire){ $("p26Msg").textContent = "Hãy chọn một đầu dây ở cột trái trước."; return; }
        if(b.dataset.o === pickedWire){
          sndPickup();
          matched[pickedWire] = true;
          b.classList.add("ok"); b.disabled = true;
          var lb = $("wLeft").querySelector('button[data-w="' + pickedWire + '"]');
          if(lb){ lb.classList.remove("active"); lb.classList.add("ok"); lb.disabled = true; }
          pickedWire = null;
          var cnt = Object.keys(matched).length;
          $("p26Msg").textContent = "Khớp đầu cắm! Đã nối: " + cnt + " / 4 sợi dây.";
          if(cnt === 4){
            S.p26Done = true;
            tickClock(10);
            sndSolved();
            syncSceneVisuals();
            serverSolve(22, "tron,det,vuong,chu thap", function(){
              closeModal();
              say("Loa trái vang lên giọng chú Bảo trong băng ghi âm lén: 'Chuyến 21 tháng 01, sổ ghi 240 kg, cân thật 224 kg'. Đã ghi vào Cuốn sổ bìa đen!");
              toast("Giải xong Câu 2.6 · Đã nghe bằng chứng 224 kg");
            });
          }
        } else {
          sndWrong();
          $("p26Msg").textContent = "Đầu cắm không khớp hình ổ này, thử ổ khác (không bị phạt giờ).";
        }
      });
    });
  }

  /* Câu 2.7: Đối chất Ông Tư bằng Cuống vé G7 chấm đỏ + Chìa phòng máy */
  function openPuzzle27(){
    if(S.p27Done){
      say("Ông Tư đã trao Trang sổ số 2 và Nắp hộp phim khắc địa chỉ tiệm radio Chính Phát.");
      return;
    }
    if(S.nhanhPhu && !S.overtimeDone){
      openModal(
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>Nhánh phụ · Quá giờ 12:10</h2>' +
        '<p>Đã quá 12:10, ông Tư phải khóa rạp. An ở lại phụ ông Tư thu dọn hàng ghế G và nghe ông kể chuyện đêm 24/02 trước khi đối chất lấy trang sổ.</p>' +
        '<button class="btn" id="btnHelpChairs" type="button">Phụ ông Tư thu dọn ghế rạp</button>'
      );
      $("btnHelpChairs").addEventListener("click", function(){
        S.overtimeDone = true;
        sndClick();
        closeModal();
        toast("Đã phụ ông Tư dọn ghế xong. Có thể đối chất ngay!");
        openPuzzle27();
      });
      return;
    }
    var ev1 = false, ev2 = false;
    var tuSvg =
      '<svg viewBox="0 0 240 132" fill="none">' +
        '<defs><radialGradient id="c2p_27bg" cx="50%" cy="38%" r="65%"><stop offset="0%" stop-color="#4d3b2b"/><stop offset="100%" stop-color="#1b140f"/></radialGradient><linearGradient id="c2p_27sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e3d3ba"/><stop offset="100%" stop-color="#c6b192"/></linearGradient></defs>' +
        '<rect x="8" y="8" width="224" height="116" rx="7" fill="url(#c2p_27bg)" stroke="#cfa95c" stroke-width="1.8"/>' +
        '<path d="M84 124 L92 92 Q120 82 148 92 L156 124 Z" fill="#8f8776" stroke="#1b1815" stroke-width="1.8"/>' +
        '<ellipse cx="120" cy="60" rx="20" ry="24" fill="url(#c2p_27sk)" stroke="#1f1b16" stroke-width="1.8"/>' +
        '<path d="M100 54 Q102 34 120 33 Q138 34 140 54 Q130 43 110 43 Z" fill="#6f6d67"/>' +
        '<circle cx="112" cy="60" r="6" fill="#ffebb3" fill-opacity=".1" stroke="#3b3228" stroke-width="1.6"/>' +
        '<circle cx="128" cy="60" r="6" fill="#ffebb3" fill-opacity=".1" stroke="#3b3228" stroke-width="1.6"/>' +
        '<line x1="118" y1="60" x2="122" y2="60" stroke="#3b3228" stroke-width="1.5"/>' +
        '<circle cx="112" cy="60" r="2" fill="#141312"/><circle cx="128" cy="60" r="2" fill="#141312"/>' +
        '<path d="M113 73 Q120 71.5 127 73" stroke="#5e4939" stroke-width="1.8" stroke-linecap="round"/>' +
        '<text x="120" y="24" text-anchor="middle" fill="#ffebb3" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="800">ÔNG TRẦN VĂN TƯ · CHỦ RẠP</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 2.7: Đối chất Ông Trần Văn Tư</h2>' +
      '<p class="sub">Ông Tư vẫn giữ lời dặn, nói chú Bảo chỉ tới xem phim. Hãy đưa đủ <b>2 bằng chứng</b> về đêm 24/02:</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Nhân chứng đêm 24/02</span>' +
          '<div class="puzzle-svg-wrap">' + tuSvg + '</div>' +
          '<p id="p27Msg" class="sub">Chọn 2 bằng chứng thuyết phục (0/2).</p>' +
        '</div>' +
        '<div class="puzzle-pane" style="justify-content:center">' +
          '<span class="puzzle-step-tag">Xuất trình bằng chứng</span>' +
          '<div class="vn-choices" id="p27Choices" style="width:100%;max-height:none">' +
            '<button class="chat-choice" type="button" data-e="1975">1. Tấm áp phích in lại năm 1975 ở sảnh rạp</button>' +
            '<button class="chat-choice" type="button" data-e="ticket">2. Cuống vé ghế G7 có chấm mực đỏ giữ ghế riêng</button>' +
            '<button class="chat-choice" type="button" data-e="key">3. Chìa khóa phòng máy tìm thấy dưới đệm ghế G7</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    $("p27Choices").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        var e = b.dataset.e;
        if(e === "ticket" && !ev1){
          ev1 = true; b.disabled = true; b.textContent = "✓ " + b.textContent; sndPickup();
          $("p27Msg").textContent = "Ông Tư khựng lại: 'Chấm đỏ giữ ghế thì... cũng có khi khách quen đặt trước.' Cần thêm 1 bằng chứng nữa! (1/2)";
        } else if(e === "key" && !ev2){
          ev2 = true; b.disabled = true; b.textContent = "✓ " + b.textContent; sndPickup();
          $("p27Msg").textContent = "Ông Tư hạ giọng: 'Chìa phòng máy không khán giả nào được giữ...' (1/2)";
        } else if(e === "1975"){
          sndWrong(); tickClock(5);
          $("p27Msg").textContent = "Áp phích 1975 ở sảnh không chứng minh được gì! (+5 phút)";
        }
        if(ev1 && ev2){
          S.p27Done = true;
          S.talk24 = true;
          tickClock(10);
          sndSolved();
          give("page2");
          give("filmlid");
          serverSolve(23, "cuong ve,chia phong may", function(){
            closeModal();
            playDialogue("2.4", finishChapter2);
          });
        }
      });
    });
  }

  function finishChapter2(){
    S.ended = true;
    var secs = Math.max(1, Math.floor((Date.now() - S.startTime) / 1000));
    var mm = Math.floor(secs / 60), ss = secs % 60;
    $("endTime").textContent = mm + ":" + (ss < 10 ? "0" : "") + ss;
    $("endHints").textContent = String(S.hintsUsed);
    $("endOverlay").classList.add("open");
    qdSave(true);
  }

  function openBreakerBox(){
    if(!S.blackout && !S.breakerFixed){
      say("Hộp cầu dao điện trong Kho áp phích. Đèn báo xanh đang sáng ổn định (220V).");
      return;
    }
    if(S.breakerFixed){
      say("Cầu dao đã được cân tải 220V ổn định. Đèn toàn rạp Lệ Thanh đang sáng bình thường.");
      return;
    }
    var circuits = [
      { id:"A", name:"Mạch A · Đèn sảnh rạp", v:60, bad:false, on:false },
      { id:"B", name:"Mạch B · Đèn phòng chiếu", v:90, bad:false, on:false },
      { id:"C", name:"Mạch C · Đèn kho áp phích", v:70, bad:false, on:false },
      { id:"D", name:"Mạch D · Máy chiếu cũ (khét mùi)", v:110, bad:true, on:false }
    ];
    function totalV(){
      return circuits.reduce(function(sum, c){ return sum + (c.on ? c.v : 0); }, 0);
    }
    function renderBreaker(msg){
      var v = totalV();
      var gaugeColor = v === 220 ? "#63c782" : (v > 220 ? "#e04338" : "#cfa95c");
      var pct = Math.min(100, Math.round((v / 330) * 100));
      var svg =
        '<svg viewBox="0 0 220 130" fill="none">' +
          '<rect x="10" y="8" width="200" height="114" rx="6" fill="#17191d" stroke="#3c4048" stroke-width="2"/>' +
          '<text x="110" y="28" text-anchor="middle" fill="#c7b998" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700">ĐỒNG HỒ TẢI ĐIỆN RẠP</text>' +
          '<rect x="28" y="42" width="164" height="16" rx="4" fill="#0c0d10" stroke="#33373f"/>' +
          '<rect x="28" y="42" width="' + Math.round(1.64 * pct) + '" height="16" rx="4" fill="' + gaugeColor + '"/>' +
          '<line x1="137" y1="38" x2="137" y2="62" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="2 2"/>' +
          '<text x="110" y="86" text-anchor="middle" fill="' + gaugeColor + '" font-family="JetBrains Mono,monospace" font-size="22" font-weight="800">' + v + 'V</text>' +
          '<text x="110" y="106" text-anchor="middle" fill="#9a9da6" font-family="Be Vietnam Pro,sans-serif" font-size="9.5">Mức chuẩn an toàn: đúng 220V (tránh mạch chập)</text>' +
        '</svg>';
      openModal(
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>Nhiệm vụ phụ · Cân tải cầu dao (220V)</h2>' +
        '<p class="sub">Quá tải điện sau lượt chiếu phim khiến cầu dao tổng nhảy ngắt. Hãy chọn đúng các mạch đèn đạt đúng <b>220V</b> (ngắt mạch bị chập) rồi gạt cầu dao tổng:</p>' +
        '<div class="puzzle-split">' +
          '<div class="puzzle-pane">' +
            '<span class="puzzle-step-tag">Bước 1 · Đồng hồ tải</span>' +
            '<div class="puzzle-svg-wrap">' + svg + '</div>' +
            '<p class="sub" id="breakerMsg" style="min-height:1.4em">' + (msg || "Gợi ý: tổng công suất các mạch đèn không chập phải vừa khít 220V.") + '</p>' +
          '</div>' +
          '<div class="puzzle-pane" style="justify-content:center">' +
            '<span class="puzzle-step-tag">Bước 2 · Bật/tắt từng mạch</span>' +
            '<div style="display:flex;flex-direction:column;gap:7px;width:100%">' +
              circuits.map(function(c, idx){
                return '<button class="btn ' + (c.on ? '' : 'ghost') + ' small" type="button" data-sw="' + idx + '" style="justify-content:space-between;width:100%">' +
                  '<span>' + c.name + ' (+' + c.v + 'V)</span>' +
                  '<span style="font-family:JetBrains Mono,monospace">' + (c.on ? 'BẬT ●' : 'TẮT ○') + '</span>' +
                '</button>';
              }).join("") +
              '<button class="btn" type="button" id="btnMainBreaker" style="margin-top:6px;width:100%">Gạt cầu dao tổng</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
      $("closeCard").querySelectorAll("[data-sw]").forEach(function(b){
        b.addEventListener("click", function(){
          var idx = parseInt(b.getAttribute("data-sw"), 10);
          circuits[idx].on = !circuits[idx].on;
          sndClick();
          renderBreaker("");
        });
      });
      $("btnMainBreaker").addEventListener("click", function(){
        var hasBad = circuits.some(function(c){ return c.bad && c.on; });
        var curV = totalV();
        if(hasBad){
          circuits.forEach(function(c){ c.on = false; });
          sndWrong();
          shake($("closeCard"));
          renderBreaker("Xẹt lửa! Mạch D (máy chiếu cũ) đang bị chập làm nhảy cầu dao tổng. Hãy ngắt Mạch D!");
          return;
        }
        if(curV !== 220){
          sndWrong();
          shake($("closeCard"));
          renderBreaker("Tổng tải đang là " + curV + "V (cần đúng 220V). Hãy điều chỉnh lại các công tắc mạch!");
          return;
        }
        S.blackout = false;
        S.breakerFixed = true;
        sndOk();
        if(shellEl) shellEl.classList.remove("blackout-on");
        if(blackoutEl) blackoutEl.classList.remove("on");
        syncSceneVisuals();
        renderClock();
        closeModal();
        say("Tách! Cầu dao 220V đóng êm ru, đèn toàn bộ Kho áp phích và Rạp Lệ Thanh bật sáng ngay lập tức!");
        toast("Đã sửa cầu dao thành công! Toàn rạp có điện trở lại.");
      });
    }
    renderBreaker("");
  }

  /* ================= HÀNH ĐỘNG HOTSPOT ================= */
  var ACTIONS = {
    breakerBox: openBreakerBox,
    ticketDesk: function(){
      if(!S.p21Done) openPuzzle21();
      else say("Chị Phượng khẽ gật đầu sau quầy vé: 'Có ai lạ hỏi thuê kho, em báo anh liền.'", "Chị Phượng:");
    },
    seatMap: function(){
      openPuzzle21();
    },
    lobbyPoster: function(){
      S.saw1975 = true;
      sndClick();
      var poster1975Svg =
        '<svg viewBox="0 0 220 144" fill="none">' +
          '<defs><linearGradient id="c2p_lp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#efe6ce"/><stop offset="100%" stop-color="#c9b68c"/></linearGradient></defs>' +
          '<rect x="26" y="8" width="168" height="128" rx="5" fill="#2a1813" stroke="#cfa95c" stroke-width="2.4"/>' +
          '<rect x="34" y="15" width="152" height="114" fill="url(#c2p_lp)" stroke="#4f3b22" stroke-width="1.2"/>' +
          '<rect x="42" y="22" width="136" height="64" fill="#63221f" stroke="#240c0b" stroke-width="1.4"/>' +
          '<circle cx="110" cy="48" r="18" fill="#e5b869" opacity=".88"/>' +
          '<path d="M42 86 L80 54 L112 72 L144 56 L178 86 Z" fill="#231715"/>' +
          '<text x="110" y="103" text-anchor="middle" fill="#2b1c14" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800">BẾN SƯƠNG MÙ</text>' +
          '<text x="110" y="120" text-anchor="middle" fill="#8c201d" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">BẢN IN LẠI: 1975</text>' +
        '</svg>';
      openModal(
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>Tủ áp phích sảnh rạp</h2>' +
        '<div class="puzzle-svg-wrap">' + poster1975Svg + '</div>' +
        '<p>Tấm áp phích phim <b>Bến Sương Mù</b> đóng khung kính ở sảnh. Ở chân áp phích in rõ dòng chữ: <b>Bản in lại năm 1975</b>, không hề có dấu quạ đen.</p>' +
        '<p class="sub">Đây là manh mối giả! Buổi chiếu đầu tiên của Rạp Lệ Thanh là năm <b>1962</b>, và tấm áp phích gốc nằm trong Kho áp phích.</p>' +
        '<button class="btn" type="button" data-close>Ghi nhớ vào sổ</button>'
      );
      say("Tấm áp phích ở sảnh là bản in lại năm 1975, không có dấu quạ. Bản gốc năm 1962 phải ở trong kho.");
    },
    doorToHall: function(){
      if(!S.p21Done){
        say("Chưa đối chiếu xong cuống vé với sổ ở quầy. Hãy kiểm tra Quầy vé và Sơ đồ ghế trước khi vào phòng chiếu.");
        toast("Hoàn thành Câu 2.1 ở quầy vé trước!");
        return;
      }
      sndClick();
      goRoom("B", ENTRY_X.B_LEFT);
      say("Phòng chiếu đang chiếu buổi trưa với ánh đèn tắt tối. Hàng ghế G nằm ngay giữa phòng.");
    },
    doorBackKho: function(){
      if(!has("roomkey")){
        say("Cửa nhỏ sau quầy dẫn vào Kho áp phích đang khóa. Cần tìm Chìa phòng máy trước.");
        return;
      }
      enterKho();
    },
    doorToLobby: function(){
      sndClick();
      goRoom("A", ENTRY_X.A_RIGHT);
      say("Quay lại Sảnh rạp và quầy vé.");
    },
    seatG7: function(){
      openPuzzle22();
    },
    projector: function(){
      if(!S.p23Done) openPuzzle23();
      else if(!S.p24Done) openPuzzle24();
      else say("Máy chiếu đã ngừng chạy vì cúp điện. Ba khung hình đã ghi rõ vào sổ: Tiệm radio Chính Phát, 224 kg, dấu quạ đen.");
    },
    speakerLeft: function(){
      if(!S.p24Done){
        say("Loa trái sau màn ảnh bị mất tiếng từ đầu buổi chiếu, có 4 sợi dây đen tháo rời. Cứ kiểm tra ghế G7 và máy chiếu trước đã.");
        return;
      }
      openPuzzle26();
    },
    doorToKho: function(){
      if(!has("roomkey")){
        say("Cửa lên Kho áp phích và phòng máy đang khóa. Chìa phòng máy có thể giấu gần ghế G7.");
        return;
      }
      enterKho();
    },
    doorBackHall: function(){
      sndClick();
      goRoom("B", ENTRY_X.B_RIGHT);
      say("Quay lại Phòng chiếu.");
    },
    posterRack: function(){
      if(!S.p24Done){
        say("Kệ áp phích cổ chất cao tới trần. Nên xem mẩu phim nhựa trên máy chiếu ở Phòng chiếu trước để chắc chắn manh mối.");
        return;
      }
      openPuzzle25();
    },
    tuDesk: function(){
      if(!S.gotKettle){
        S.gotKettle = true;
        sndPickup();
        say("Trên bàn ông Tư có ấm nước đang sôi bốc hơi và một chiếc khăn mỏng. Quá hợp để hơ mềm keo tách áp phích cũ mà không làm rách!");
        toast("Đã sẵn sàng dùng Ấm nước ấm & Khăn mỏng ở Kệ áp phích");
      } else {
        say("Bàn làm việc của ông Tư có ấm nước đang sôi, khăn mỏng và chồng hộp phim cũ.");
      }
    },
    ongTu: function(){
      if(!S.p25Done && !S.p26Done){
        say("Ông Tư nhìn An dè chừng. Hãy tách tấm áp phích năm 1962 trong kho hoặc nối loa trái nghe bằng chứng 224 kg rồi mới đối chất ông.", "Ông Tư:");
        return;
      }
      openPuzzle27();
    }
  };

  function enterKho(){
    sndClick();
    goRoom("C", ENTRY_X.C);
    if(!S.talk22){
      S.talk22 = true;
      playDialogue("2.2");
    } else {
      say("Kho áp phích và phòng máy của ông Tư.");
    }
  }

  /* ================= GẮN SỰ KIỆN HOTSPOT & ĐI BỘ ================= */
  function setupHotspots(){
    document.querySelectorAll(".hotspot").forEach(function(el){
      el.addEventListener("click", function(e){
        e.stopPropagation();
        if(!S.started || anyModalOpen()) return;
        var act = el.dataset.act;
        if(!ACTIONS[act]) return;
        var left = parseFloat(el.style.left) + parseFloat(el.style.width) / 2;
        showRingFor(el);
        walkTo(left, 93, ACTIONS[act], act);
      });
    });
    shellEl.addEventListener("click", function(e){
      if(!S.started || anyModalOpen()) return;
      if(e.target.closest(".hotspot, .nav-arrow, .vn-overlay")) return;
      var r = shellEl.getBoundingClientRect();
      var xPct = ((e.clientX - r.left) / r.width) * 100;
      var yPct = ((e.clientY - r.top) / r.height) * 100;
      showMarker(xPct, Math.max(84, Math.min(97, yPct)));
      walkTo(xPct, Math.max(84, Math.min(97, yPct)));
    });
    $("navLeft").addEventListener("click", function(){
      if(!S.started || anyModalOpen()) return;
      if(S.room === "B") walkTo(6, 93, ACTIONS.doorToLobby);
      else if(S.room === "C") walkTo(6, 93, ACTIONS.doorBackHall);
      else toast("Đang ở phòng ngoài cùng bên trái (Sảnh rạp).");
    });
    $("navRight").addEventListener("click", function(){
      if(!S.started || anyModalOpen()) return;
      if(S.room === "A") walkTo(90, 93, ACTIONS.doorToHall);
      else if(S.room === "B") walkTo(92, 93, ACTIONS.doorToKho);
      else toast("Đang ở phòng trong cùng (Kho áp phích).");
    });
    window.addEventListener("keydown", function(e){
      if(e.key === "Escape"){
        if($("chatOverlay").classList.contains("open")) closeVn();
        else if($("closeOverlay").classList.contains("open")) closeModal();
        return;
      }
      if($("chatOverlay").classList.contains("open") && (e.key === "e" || e.key === "E" || e.key === " " || e.key === "Enter")){
        e.preventDefault(); advanceVn(); return;
      }
      if(!S.started || anyModalOpen()) return;
      if(e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keyDir = -1;
      else if(e.key === "ArrowRight" || e.key === "d" || e.key === "D") keyDir = 1;
      else if(e.key === "e" || e.key === "E"){
        var best = null, bestD = 16;
        document.querySelectorAll("#scene-" + S.room + " .hotspot:not(.taken)").forEach(function(h){
          var cx = parseFloat(h.style.left) + parseFloat(h.style.width) / 2;
          var d = Math.abs(cx - playerX);
          if(d < bestD){ bestD = d; best = h; }
        });
        if(best) best.click();
      }
    });
    window.addEventListener("keyup", function(e){
      if(["ArrowLeft","a","A","ArrowRight","d","D"].indexOf(e.key) >= 0) keyDir = 0;
    });
  }

  /* ================= GỢI Ý ================= */
  function currentHint(){
    if(!S.p21Done) return "Câu 2.1: Chạm Quầy vé hoặc Sơ đồ ghế, chọn ngày 24/02 (41 vé) và ghế chấm đỏ G7.";
    if(!S.p22Done) return "Câu 2.2: Chọn Đèn pin quầy vé trong túi, vào Phòng chiếu và soi khe đệm rách dưới ghế G7.";
    if(!S.p23Done) return "Câu 2.3: Chọn Mẩu phim nhựa trong túi, chạm Máy chiếu 35mm, đặt đầu dấu chéo (X) và xoay thuận chiều kim đồng hồ.";
    if(!S.p24Done) return "Câu 2.4: Chạm lại Máy chiếu, giữ nút quay đều trong vùng xanh để đọc đủ 3 khung hình.";
    if(!S.p25Done) return "Câu 2.5: Lên Kho áp phích, chạm Bàn ông Tư lấy ấm nước sôi, cầm Đèn pin soi Kệ áp phích chọn tấm năm 1962 và hơ hơi nước ấm.";
    if(!S.p26Done) return "Câu 2.6: Xuống Phòng chiếu, chạm Loa trái sau màn ảnh và nối 4 sợi dây theo đúng hình đầu cắm (tròn, dẹt, vuông, chữ thập).";
    return "Câu 2.7: Lên Kho áp phích, chạm Ông Tư và đưa 2 bằng chứng: Cuống vé G7 chấm đỏ + Chìa khóa phòng máy.";
  }
  /* Gợi ý do ux-common.js quản lý (một bộ đếm duy nhất). Chương chỉ cung cấp nội dung. */
  window.QD_CHAPTER_HINT = function(){ return S.started ? currentHint() : ""; };
  window.QD_ON_HINT_USED = function(n){ S.hintsUsed = n; };

  /* ================= THANH TRÊN ================= */
  $("btnSound").addEventListener("click", function(){
    S.sound = !S.sound;
    $("soundLabel").textContent = S.sound ? "Âm thanh: bật" : "Âm thanh: tắt";
    if(S.sound) sndClick();
  });
  $("btnRestart").addEventListener("click", function(){ location.reload(); });
  $("btnAgain").addEventListener("click", function(){ location.reload(); });
  $("btnStart").addEventListener("click", function(){
    S.started = true;
    S.talk21 = true;
    if(!S.startTime) S.startTime = Date.now();
    $("introOverlay").classList.remove("open");
    ac(); sndClick();
    give("ticket", true);
    paintPlayer();
    renderClock();
    updateObjective();
    say("Rạp chiếu phim Lệ Thanh, Chợ Lớn (10:30). Trên tay An là cuống vé ghế G7 từ cuối Chương 1.");
    playDialogue("2.1");
  });

  /* ================= LƯU / TẢI GAME CHƯƠNG 2 QUA BACKEND ================= */
  var CAU_DO_FLAGS = {
    9:"p21Done", 10:"p22Done", 19:"p23Done", 20:"p24Done",
    21:"p25Done", 22:"p26Done", 23:"p27Done"
  };
  function errText(err, viec){
    return err.status === 401 ? "Cần đăng nhập để " + viec + "." : viec.charAt(0).toUpperCase() + viec.slice(1) + " thất bại: " + (err.message || "lỗi kết nối");
  }
  function qdSave(done){
    var body = {
      ma_chuong: 2,
      ma_phong_hien_tai: ROOM_TO_MA_PHONG[S.room],
      thoi_gian_choi: Math.floor((S.started ? Date.now() - S.startTime : 0) / 1000),
      so_goi_y_da_dung: S.hintsUsed,
      da_hoan_thanh: !!done,
      cau_do_da_giai: Object.keys(CAU_DO_FLAGS).filter(function(ma){ return S[CAU_DO_FLAGS[ma]]; }).map(Number)
    };
    if(maLuu) body.ma_luu = maLuu;
    QD.saveGame(body).then(function(res){
      if(res && res.data && res.data.ma_luu) maLuu = res.data.ma_luu;
      if(window.QD_UX_SAVE_EXTRA) QD_UX_SAVE_EXTRA(maLuu, { clockMin:S.clockMin, blackout:S.blackout, breakerFixed:S.breakerFixed, nhanhPhu:S.nhanhPhu, overtimeDone:S.overtimeDone, gotKettle:S.gotKettle, saw1975:S.saw1975, inv: inv.slice() });
      toast(done ? "Đã lưu: Chương 2 hoàn thành." : "Đã lưu tiến trình Chương 2 lên máy chủ.");
      qdRefreshServerInv();
      if(done){
        QD.api("leaderboard", {
          method: "POST",
          body: { ma_chuong: 2, ma_luu: maLuu }
        }).catch(function(){});
      }
    }, function(err){ toast(errText(err, "lưu game")); });
  }
  function qdLoad(){
    QD.loadGame(2).then(function(res){
      var d = (res && res.data) || {};
      if(d.ma_chuong !== 2){ toast("Bản lưu gần nhất không phải Chương 2."); return; }
      maLuu = d.ma_luu;
      var cnt = 0;
      Object.keys(CAU_DO_FLAGS).forEach(function(ma){ S[CAU_DO_FLAGS[ma]] = false; });
      (d.tien_do_cau_do || []).forEach(function(t){
        if(t.da_hoan_thanh && CAU_DO_FLAGS[t.ma_cau_do]){
          S[CAU_DO_FLAGS[t.ma_cau_do]] = true; cnt++;
        }
      });
      S.talk21 = true;
      S.talk22 = S.p22Done;
      S.blackout = S.p24Done;
      S.talk23 = S.p24Done;
      S.talk24 = S.p27Done;
      var ex = window.QD_UX_LOAD_EXTRA ? QD_UX_LOAD_EXTRA(maLuu) : null;
      if(ex){
        if(typeof ex.clockMin === "number") S.clockMin = ex.clockMin;
        if(typeof ex.blackout === "boolean") S.blackout = ex.blackout;
        if(typeof ex.breakerFixed === "boolean") S.breakerFixed = ex.breakerFixed;
        if(typeof ex.nhanhPhu === "boolean") S.nhanhPhu = ex.nhanhPhu;
        if(typeof ex.overtimeDone === "boolean") S.overtimeDone = ex.overtimeDone;
        if(typeof ex.gotKettle === "boolean") S.gotKettle = ex.gotKettle;
        if(typeof ex.saw1975 === "boolean") S.saw1975 = ex.saw1975;
      } else {
        S.clockMin = 630 + cnt * 10;
      }
      S.hintsUsed = d.so_goi_y_da_dung || 0;
      window.QD_HINTS_USED_BASE = S.hintsUsed;
      S.startTime = Date.now() - (d.thoi_gian_choi || 0) * 1000;
      S.ended = !!d.da_hoan_thanh; S.started = true;
      $("introOverlay").classList.remove("open");
      inv = ["ticket"];
      if(ex && Array.isArray(ex.inv)) ex.inv.forEach(function(id){ if(ITEM_NAMES[id] && !has(id)) inv.push(id); });
      if(S.p21Done) inv.push("flashlight");
      if(S.p22Done){ inv.push("roomkey"); inv.push("film"); }
      if(S.p27Done){ inv.push("page2"); inv.push("filmlid"); }
      selected = null;
      renderInv();
      renderClock();
      goRoom(MA_PHONG_TO_ROOM[d.ma_phong_hien_tai] || "A", 45);
      updateObjective();
      say("Đã tải bản lưu Chương 2. Tiếp tục tìm Trang sổ số 2 ở rạp Lệ Thanh.");
      toast("Đã tải tiến trình Chương 2.");
    }).catch(function(err){
      toast(err.status === 404 && /ban luu/i.test(err.message || "") ? "Chưa có bản lưu Chương 2 nào trên máy chủ." : errText(err, "tải game"));
    });
  }
  function qdRefreshServerInv(){
    var box = $("serverInv");
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){
      $("gameUser").textContent = "Chưa đăng nhập: cần đăng nhập để tiếp tục Chương 2.";
      if(box) box.textContent = "Chưa đăng nhập: túi đồ trên máy chủ chưa đồng bộ.";
      return;
    }
    QD.getInventory().then(function(res){
      $("gameUser").textContent = "Đã đăng nhập, tiến trình lưu được lên máy chủ.";
      var items = (res && res.data) || [];
      if(!items.length){ box.textContent = "Túi đồ trên máy chủ: trống."; return; }
      box.textContent = "Túi đồ trên máy chủ (" + items.length + " loại): " + items.map(function(it){ return it.ten_vat_pham + " × " + (it.so_luong || 1); }).join(", ") + ".";
    }, function(err){
      if(err.status === 401){
        $("gameUser").textContent = "Chưa đăng nhập, chơi khách, không lưu được.";
        box.textContent = "Chưa đăng nhập: túi đồ trên máy chủ chưa đồng bộ.";
      } else {
        $("gameUser").textContent = "Chưa kết nối được máy chủ, chưa lưu được.";
        box.textContent = "Không tải được túi đồ trên máy chủ.";
      }
    });
  }
  window.QD_SNAPSHOT = function(){
    if(!S.started) return null;
    return { chap:2, state:Object.assign({}, S, { elapsedMs: Date.now() - S.startTime }), inv:inv.slice(), maLuu:maLuu, roomName:ROOM_NAMES[S.room]||"Sảnh rạp", progress:($("objectiveText")?$("objectiveText").textContent:""), savedAt:Date.now() };
  };
  window.QD_RESTORE = function(snap){
    if(!snap || !snap.state) return false;
    Object.assign(S, snap.state); S.started = true; S.startTime = Date.now() - (snap.state.elapsedMs || 0);
    window.QD_HINTS_USED_BASE = S.hintsUsed || 0;
    inv = Array.isArray(snap.inv) ? snap.inv.slice() : []; if(snap.maLuu) maLuu = snap.maLuu; selected = null;
    $("introOverlay").classList.remove("open");
    renderInv(); renderClock(); syncSceneVisuals(); goRoom(S.room || "A", 45); updateObjective(); return true;
  };
  window.QD_SERVER_SAVE = function(){ if(S.started) qdSave(false); else toast("Bấm Bước vào sảnh rạp để bắt đầu chơi trước."); };
  window.QD_SERVER_LOAD = qdLoad;

  setupHotspots();
  qdRefreshServerInv();
  renderInv();
})();
