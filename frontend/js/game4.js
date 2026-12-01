/* game4.js: Chương 4 "Chuyến xe đò lúc nửa đêm", chuẩn 100% docs/00-cot-truyen.md.
   3 phòng: Quầy vé và sảnh chờ (A), Sân đỗ xe (B), Khoang xe đò số 7 (C).
   Đầy đủ 7/7 câu đố (4.1 -> 4.7), 4 đoạn thoại, biến cố đổi giờ 00:15, nhánh phụ Mỹ Tho. */
(function(){
  "use strict";

  var ICONS = {
    busticket: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c4p_ic_tk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e7efe1"/><stop offset="100%" stop-color="#bfd0b5"/></linearGradient></defs><ellipse cx="24" cy="39" rx="16" ry="3" fill="#000" opacity=".28"/><path d="M6 15 Q6 13 8 13 L40 13 Q42 13 42 15 L42 20 A4 4 0 0 0 42 28 L42 33 Q42 35 40 35 L8 35 Q6 35 6 33 L6 28 A4 4 0 0 0 6 20 Z" fill="url(#c4p_ic_tk)" stroke="#1d2b22" stroke-width="2"/><line x1="14" y1="14" x2="14" y2="34" stroke="#53735e" stroke-width="1.2" stroke-dasharray="2 2"/><text x="27" y="27" text-anchor="middle" fill="#1b2b21" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">XE 7</text></svg>',
    torch: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c4p_ic_tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#535e69"/><stop offset="100%" stop-color="#22282e"/></linearGradient><linearGradient id="c4p_ic_br" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0d48a"/><stop offset="100%" stop-color="#9e7832"/></linearGradient></defs><ellipse cx="24" cy="39" rx="15" ry="3" fill="#000" opacity=".28"/><rect x="7" y="18" width="23" height="12" rx="3" fill="url(#c4p_ic_tr)" stroke="#11151a" stroke-width="2"/><line x1="13" y1="19" x2="13" y2="29" stroke="#7d8a96" stroke-width="1.2"/><line x1="18" y1="19" x2="18" y2="29" stroke="#7d8a96" stroke-width="1.2"/><path d="M29 17 L40 12 L40 36 L29 31 Z" fill="url(#c4p_ic_br)" stroke="#1c150c" stroke-width="2"/><line x1="39" y1="14" x2="39" y2="34" stroke="#fff4cc" stroke-width="2"/></svg>',
    boxlabel: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c4p_ic_bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0e4c6"/><stop offset="100%" stop-color="#cfbda0"/></linearGradient></defs><ellipse cx="24" cy="39" rx="15" ry="3" fill="#000" opacity=".28"/><rect x="7" y="12" width="34" height="24" rx="2.5" fill="url(#c4p_ic_bl)" stroke="#3d2f1c" stroke-width="2"/><rect x="10" y="15" width="28" height="18" fill="none" stroke="#9e7f48" stroke-width="1"/><text x="24" y="27" text-anchor="middle" fill="#2b2015" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">11/02</text></svg>',
    page4: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c4p_ic_p4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3ead2"/><stop offset="100%" stop-color="#d4c49e"/></linearGradient></defs><ellipse cx="24" cy="43" rx="13" ry="2.5" fill="#000" opacity=".28"/><rect x="10" y="6" width="28" height="36" rx="2" fill="url(#c4p_ic_p4)" stroke="#3d2e1b" stroke-width="2"/><line x1="15" y1="14" x2="33" y2="14" stroke="#7d6b4d" stroke-width="1.5"/><line x1="15" y1="20" x2="31" y2="20" stroke="#7d6b4d" stroke-width="1.5"/><line x1="15" y1="26" x2="26" y2="26" stroke="#8c2623" stroke-width="1.5"/><circle cx="31" cy="34" r="4.5" fill="#17181c" stroke="#5c4b32" stroke-width="1"/></svg>',
    medlabel: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c4p_ic_ml" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8f3f5"/><stop offset="100%" stop-color="#bfd6db"/></linearGradient></defs><ellipse cx="24" cy="39" rx="15" ry="3" fill="#000" opacity=".28"/><rect x="7" y="12" width="34" height="24" rx="2.5" fill="url(#c4p_ic_ml)" stroke="#1f424a" stroke-width="2"/><rect x="7" y="12" width="34" height="6" rx="1.5" fill="#2d6370"/><text x="24" y="29" text-anchor="middle" fill="#18363d" font-family="Be Vietnam Pro, sans-serif" font-size="7.5" font-weight="800">AN BÌNH</text></svg>'
  };
  var ITEM_NAMES = { busticket:"Vé xe số 7", torch:"Đèn pin bến xe", boxlabel:"Nhãn hộp đồ", page4:"Trang sổ số 4", medlabel:"Nhãn thuốc An Bình" };
  var ITEM_DESC = {
    busticket: "Vé xe đò đã dùng tuyến Sài Gòn đi Cần Thơ, xe số 7, ghế 03 ngày 26/02, có dấu soát vé Mỹ Tho.",
    torch: "Đèn pin của bến xe chị Hai cho mượn, dùng soi biển số xe và gầm ghế khoang xe tối.",
    boxlabel: "Nhãn dán hộp đồ nghề của chú Bảo ghi tay: 'Đồ của chuyến 11 tháng 02'.",
    page4: "Trang sổ số 4 (11/02: sổ 240 kg, cân thật 222 kg), đóng dấu quạ đen.",
    medlabel: "Nhãn thùng thuốc lô 114 ghi nơi giao: Nhà thuốc An Bình, Quận 10."
  };
  var VAT_PHAM_IDS = { busticket:22, torch:23, boxlabel:24, page4:5, medlabel:25 };
  var ROOMS = ["A","B","C"];
  var ROOM_NAMES = { A:"Quầy vé và sảnh chờ", B:"Sân đỗ xe", C:"Khoang xe đò số 7" };
  var ROOM_TO_MA_PHONG = { A:11, B:12, C:13 };
  var MA_PHONG_TO_ROOM = { 11:"A", 12:"B", 13:"C" };

  var DIALOGUE_SCRIPTS = {
    "4.1": {
      lines: [
        { avatar:"H", speaker:"Chị Đỗ Thị Hai", role:"Quầy vé · Bến xe Chợ Lớn (23:10)", text:"Vé đã dùng rồi cậu. Vé này qua cửa soát rồi, cậu cầm lại làm gì?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Vé này là của chú em, đi chuyến 26 tháng 02, xe số 7. Chú em dặn, ai cầm vé này tới thì mới được nhận hộp đồ chú để lại trên xe." },
        { avatar:"H", speaker:"Chị Đỗ Thị Hai", role:"Quầy vé · Bến xe Chợ Lớn", text:"Sổ bán vé của chị còn đây. Đêm 26 tháng 02, xe số 7 có một khách xuống ở Mỹ Tho, không đi hết tuyến. Đúng là lạ, chị nhớ vì khách đó trả đủ tiền cả tuyến." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Đó là chú em. Bác Năm tài xế còn ở bến không chị?" },
        { avatar:"H", speaker:"Chị Đỗ Thị Hai", role:"Quầy vé · Bến xe Chợ Lớn", text:"Xe của ổng ở sân sau. Mà bữa nay xe xuất bến sớm, cậu lẹ chân lên. Sân tối, hai xe cùng màu, nhìn biển số cho kỹ vô." }
      ]
    },
    "4.2": {
      lines: [
        { avatar:"N", speaker:"Tài xế Võ Văn Năm", role:"Tài xế xe số 7 · 45 tuổi", text:"Cậu là ai mà leo lên xe của tôi?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Em là An, cháu của anh Bảo. Đây là vé đã dùng của chú em, chuyến 26 tháng 02, đúng xe của anh." },
        { avatar:"N", speaker:"Tài xế Võ Văn Năm", role:"Tài xế xe số 7", text:"Nó dặn tôi, chỉ đưa hộp cho người nhà cầm vé này. Cậu nói được câu đó thì đúng người rồi." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Sao anh không giao hộp cho công ty khi chú em mất liên lạc?" },
        { avatar:"N", speaker:"Tài xế Võ Văn Năm", role:"Tài xế xe số 7", text:"Công ty tới hỏi hai lần. Tôi nói xe dọn rồi, không còn gì. Hộp của khách gửi, giao cho công ty là thất đức của nghề tài xế." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Anh cho em mở hộp ngay trên xe này. Xe sắp chạy, em không mang hộp đi đâu hết." }
      ]
    },
    "4.3": {
      lines: [
        { avatar:"H", speaker:"Chị Đỗ Thị Hai", role:"Qua loa bến xe · 23:55", text:"Xe số 7 đi Cần Thơ đổi giờ, xuất bến lúc 00 giờ 15. Hành khách ra sân, tài xế kiểm tra máy." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Chị Hai, em còn việc trên xe số 7. Chị giữ cửa sảnh thêm mười phút dùm em được không?" },
        { avatar:"H", speaker:"Chị Đỗ Thị Hai", role:"Quầy vé · Bến xe Chợ Lớn", text:"Chị giữ cửa thì được, mà máy xe nổ rồi là anh Năm không cho ai lên xuống nữa đâu. Cậu còn ra khỏi xe lần nào nữa thì tính cho kỹ." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Em hiểu rồi. Từ giờ em làm hết việc ngay trong khoang xe, không đi lại nữa." }
      ]
    },
    "4.4": {
      lines: [
        { avatar:"N", speaker:"Tài xế Võ Văn Năm", role:"Khoang xe số 7 · Kết chương", text:"Trang giấy này nó giấu trong hộp, dặn tôi có ai hỏi thì nói không biết. Tôi giữ đúng mười hai ngày rồi đó cậu." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Trang sổ số 4, chuyến hàng ngày 11 tháng 02. Sổ ghi 240 kg, cân thật 222 kg. Kèm theo là nhãn thùng thuốc, nơi giao là nhà thuốc An Bình ở quận 10." },
        { avatar:"N", speaker:"Tài xế Võ Văn Năm", role:"Tài xế xe số 7", text:"Nó xuống xe ở Mỹ Tho giữa đêm, đi bộ về phía bến phà. Tôi tưởng nó đi gặp người quen. Giờ nghe cậu kể, chắc nó đi tránh mặt ai đó." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Chú em đi tránh mặt thật, mà vẫn để lại đường cho em đi theo. Cảm ơn anh đã giữ hộp tới hôm nay." },
        { avatar:"N", speaker:"Tài xế Võ Văn Năm", role:"Tài xế xe số 7", text:"Xe chạy bây giờ. Cậu xuống lẹ đi, còn tới nhà thuốc thì đi ban ngày, đừng đi đêm như tôi với chú cậu." }
      ]
    }
  };

  var S = {
    room:"A", started:false, startTime:0, ended:false,
    clockMin:1390, /* 23:10 = 1390, 23:55 = 1435, 00:15 = 1455, 00:30 = 1470 */
    limitMin:1470, busEvent:false, leaveCount:0, nhanhPhu:false, overtimeDone:false,
    p41Done:false, p42Done:false, p43Done:false, p44Done:false, p45Done:false, p46Done:false, p47Done:false,
    talk41:false, talk42:false, talk43:false, talk44:false,
    hintsUsed:0, sound:true
  };
  var inv = [], selected = null, maLuu = null;
  function $(id){ return document.getElementById(id); }
  var dialogueEl = $("dialogueText"), toastEl = $("toast");

  function fmtClock(m){
    var mod = ((m % 1440) + 1440) % 1440;
    var hh = Math.floor(mod / 60), mm = mod % 60;
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }
  function renderClock(){
    var el = $("gameClock"); if(!el) return;
    el.textContent = fmtClock(S.clockMin) + " / " + fmtClock(S.limitMin);
    el.classList.toggle("warn", S.busEvent || S.clockMin >= S.limitMin - 20);
  }
  function tickClock(mins){
    S.clockMin += mins;
    if(S.clockMin >= 1470 && !S.nhanhPhu && !S.p47Done && S.p43Done){
      S.nhanhPhu = true;
      toast("Xe số 7 tới giờ xuất bến! Mở nhánh phụ đi cùng xe tới trạm dừng Mỹ Tho.");
    }
    renderClock();
  }

  /* Player movement */
  var playerEl = $("player"), heldEl = $("heldItem"), markerEl = $("clickMarker"), ringEl = $("targetRing"), shellEl = $("sceneShell");
  var playerX = 24, playerY = 93, targetX = 24, targetY = 93, isWalking = false, pendingAction = null, keyDir = 0;
  function paintPlayer(){
    var sc = 0.86 + Math.max(0, Math.min(1, (playerY - 84) / 13)) * 0.26;
    playerEl.style.left = playerX + "%"; playerEl.style.top = playerY + "%";
    playerEl.style.transform = "translate(-50%,-100%) scale(" + sc.toFixed(3) + ")";
    playerEl.style.zIndex = playerY > 90 ? 7 : 6;
  }
  function updateHeld(){
    if(selected && ICONS[selected]){ heldEl.innerHTML = ICONS[selected]; playerEl.classList.add("has-held"); }
    else { heldEl.innerHTML = ""; playerEl.classList.remove("has-held"); }
  }
  function showMarker(x,y){ markerEl.style.left=x+"%"; markerEl.style.top=y+"%"; markerEl.classList.remove("pop"); void markerEl.offsetWidth; markerEl.classList.add("pop"); }
  function showRingFor(el){
    var sr = shellEl.getBoundingClientRect(), r = el.getBoundingClientRect();
    ringEl.style.left=(r.left-sr.left)+"px"; ringEl.style.top=(r.top-sr.top)+"px"; ringEl.style.width=r.width+"px"; ringEl.style.height=r.height+"px";
    ringEl.classList.add("show"); setTimeout(function(){ ringEl.classList.remove("show"); }, 900);
  }
  function anyModalOpen(){ return $("introOverlay").classList.contains("open") || $("closeOverlay").classList.contains("open") || $("chatOverlay").classList.contains("open") || $("endOverlay").classList.contains("open"); }
  function walkTo(x, y, after){
    var domX = parseFloat(playerEl.style.left), domY = parseFloat(playerEl.style.top);
    if(!isNaN(domX)) playerX = domX;
    if(!isNaN(domY)) playerY = domY;
    targetX = Math.max(6, Math.min(94, x)); targetY = Math.max(84, Math.min(97, y == null ? 93 : y));
    pendingAction = after || null;
    if((after && Math.abs(targetX - playerX) < 14) || Math.abs(targetX - playerX) < 1.8){ isWalking = false; playerEl.classList.remove("walking"); if(pendingAction){ var f = pendingAction; pendingAction = null; f(); } return; }
    playerEl.classList.toggle("flip", targetX < playerX);
    isWalking = true; playerEl.classList.add("walking");
  }
  var lastT = performance.now();
  function gameLoop(now){
    var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    if(S.started && !anyModalOpen()){
      if(keyDir !== 0){ pendingAction = null; playerX = Math.max(6, Math.min(94, playerX + keyDir * 30 * dt)); playerEl.classList.toggle("flip", keyDir < 0); playerEl.classList.add("walking"); isWalking = false; paintPlayer(); }
      else if(isWalking){
        var dx = targetX - playerX, dy = targetY - playerY, dist = Math.hypot(dx, dy), move = 32 * dt;
        if(dist <= move){ playerX = targetX; playerY = targetY; isWalking = false; playerEl.classList.remove("walking"); paintPlayer(); if(pendingAction){ var f = pendingAction; pendingAction = null; f(); } }
        else { playerX += (dx/dist)*move; playerY += (dy/dist)*move; paintPlayer(); }
      } else playerEl.classList.remove("walking");
    } else playerEl.classList.remove("walking");
    requestAnimationFrame(gameLoop);
  }
  requestAnimationFrame(gameLoop);

  /* Audio */
  var audioCtx = null;
  function ac(){ if(!S.sound) return null; if(!audioCtx){ var C = window.AudioContext || window.webkitAudioContext; if(C) audioCtx = new C(); } if(audioCtx && audioCtx.state === "suspended") audioCtx.resume(); return audioCtx; }
  function tone(f, d, t, v, dl){ var c = ac(); if(!c) return; var st = c.currentTime + (dl||0), o = c.createOscillator(), g = c.createGain(); o.type = t||"sine"; o.frequency.setValueAtTime(f, st); g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(v||0.07, st+0.015); g.gain.exponentialRampToValueAtTime(0.0001, st+d); o.connect(g); g.connect(c.destination); o.start(st); o.stop(st+d+0.02); }
  function sndClick(){ tone(520, 0.06, "triangle", 0.05); }
  function sndPickup(){ tone(520, 0.1, "sine", 0.07); tone(780, 0.14, "sine", 0.07, 0.08); }
  function sndSolved(){ [440,554,659,880].forEach(function(f,i){ tone(f, 0.18, "triangle", 0.07, i*0.07); }); }
  function sndWrong(){ tone(180, 0.14, "sawtooth", 0.06); tone(140, 0.16, "sawtooth", 0.05, 0.1); }

  function say(t, w){ dialogueEl.innerHTML = '<span class="who">' + (w || "An:") + '</span> ' + t; }
  function solvedCount(){ return (S.p41Done?1:0)+(S.p42Done?1:0)+(S.p43Done?1:0)+(S.p44Done?1:0)+(S.p45Done?1:0)+(S.p46Done?1:0)+(S.p47Done?1:0); }
  function updateObjective(){
    var n = solvedCount(), p = "[" + n + "/7] ";
    if(!S.p41Done) $("objectiveText").textContent = p + "Nghiêng Bảng giờ xe bị mưa nhòe dưới đèn sảnh để đọc giờ xe số 7.";
    else if(!S.p42Done) $("objectiveText").textContent = p + "Đối chiếu vé xe đã dùng với Sổ bán vé của chị Hai tại quầy vé.";
    else if(!S.p43Done) $("objectiveText").textContent = p + "Cầm Đèn pin bến xe ra Sân đỗ tối, soi biển số & chắn bùn tìm đúng Xe số 7.";
    else if(!S.p44Done) $("objectiveText").textContent = p + "Trong khoang xe, cầm Đèn pin chỉnh Gương chiếu hậu rọi xuống gầm ghế sau.";
    else if(!S.p45Done) $("objectiveText").textContent = p + "Kéo Hộp đồ nghề dưới Ghế 03 và trượt 3 chốt theo đúng 3 mũi tên khắc chìm.";
    else if(!S.p46Done) $("objectiveText").textContent = p + "Nghe cuộn băng rè theo 3 mốc (đầu băng, phút 2, phút 4) để ghép câu hoàn chỉnh.";
    else if(!S.p47Done) $("objectiveText").textContent = p + "Đối chất Tài xế Năm bằng Vé xe đã dùng và Nhãn hộp đồ chuyến 11/02.";
    else $("objectiveText").textContent = "[7/7] Hoàn thành Chương 4: đã có Trang sổ số 4 và Nhãn thuốc An Bình!";
  }
  var toastTimer = null;
  function toast(m){ toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2800); }
  function pulseItem(id){ var el = document.querySelector('#inventory .slot[data-item="' + id + '"]'); if(!el) return; el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); }

  function has(id){ return inv.indexOf(id) >= 0; }
  function give(id, q){
    if(has(id)) return;
    inv.push(id); renderInv();
    if(!q){ sndPickup(); toast("Nhặt được: " + ITEM_NAMES[id]); }
    if(VAT_PHAM_IDS[id] && window.QD) QD.pickup(VAT_PHAM_IDS[id]).then(qdRefreshServerInv).catch(function(){});
  }
  function renderInv(){
    var box = $("inventory"); box.innerHTML = "";
    inv.forEach(function(id){
      var b = document.createElement("button"); b.type = "button"; b.dataset.item = id;
      b.className = "slot filled" + (selected === id ? " selected" : "");
      b.innerHTML = (ICONS[id] || "") + '<span class="nm">' + (ITEM_NAMES[id] || id) + '</span>';
      b.title = ITEM_DESC[id] || ITEM_NAMES[id];
      b.addEventListener("click", function(){ sndClick(); selected = selected === id ? null : id; renderInv(); if(selected) say("Đang cầm: " + ITEM_NAMES[id] + "."); });
      box.appendChild(b);
    });
    updateHeld();
  }
  function serverSolve(ma, ans, cb, onWrong){
    var done = false; function f(){ if(done) return; done = true; updateObjective(); if(cb) cb(); }
    if(window.QD){
      QD.solve(ma, ans, maLuu).then(function(r){
        var d = (r && r.data) || {};
        if(d.ma_luu) maLuu = d.ma_luu;
        if(d.correct === true){ qdRefreshServerInv(); f(); }
        else { toast("Chưa đúng, thử lại."); if(onWrong) onWrong(); }
      }, function(err){
        if(err && err.status === 401){ toast("Chơi khách: kết quả chưa lưu lên máy chủ."); f(); }
        else { toast("Chưa kiểm tra được: " + (err && err.message ? err.message : "lỗi mạng")); if(onWrong) onWrong(); }
      });
    } else f();
  }

  /* Visual Novel Dialogue */
  var VN_PORTRAITS = {
    A: '<svg viewBox="0 0 68 68"><defs><linearGradient id="c4p_vn_aBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#192530"/><stop offset="100%" stop-color="#0e141a"/></linearGradient><linearGradient id="c4p_vn_aSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#eadbc4"/><stop offset="100%" stop-color="#cfb998"/></linearGradient></defs><rect width="68" height="68" fill="url(#c4p_vn_aBg)"/><path d="M12 68 L18 46 Q34 40 50 46 L56 68 Z" fill="#1e242b" stroke="#0d1014" stroke-width="1.6"/><path d="M26 45 L34 59 L42 45 Z" fill="#e4dcc8"/><path d="M32 47 L36 47 L36.5 58 L34 61 L31.5 58 Z" fill="#8c2623"/><ellipse cx="34" cy="28" rx="13" ry="16" fill="url(#c4p_vn_aSk)" stroke="#1d1814" stroke-width="1.6"/><path d="M21 25 C20 12 27 8 35 9 C44 9 48 14 47 25 C43 19 37 17 31 18 C26 19 23 22 21 25 Z" fill="#161513"/><circle cx="29" cy="28" r="2.1" fill="#131211"/><circle cx="39" cy="28" r="2.1" fill="#131211"/><path d="M30 37 Q34 36.2 38 37" stroke="#6b4e3d" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
    H: '<svg viewBox="0 0 68 68"><defs><linearGradient id="c4p_vn_hBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1c2b34"/><stop offset="100%" stop-color="#10191f"/></linearGradient><linearGradient id="c4p_vn_hSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8d6bc"/><stop offset="100%" stop-color="#ccb494"/></linearGradient></defs><rect width="68" height="68" fill="url(#c4p_vn_hBg)"/><path d="M10 68 L16 46 Q34 40 52 46 L58 68 Z" fill="#49707f" stroke="#18252b" stroke-width="1.6"/><path d="M27 44 L34 56 L41 44" fill="#d9e5e8" stroke="#1c2a30" stroke-width="1.2"/><ellipse cx="34" cy="24" rx="15.5" ry="15" fill="#181614"/><ellipse cx="34" cy="28" rx="13" ry="15" fill="url(#c4p_vn_hSk)" stroke="#1f1812" stroke-width="1.6"/><path d="M21 25 Q32 13 47 25 Q40 13 28 13 Z" fill="#181614"/><circle cx="29.5" cy="28" r="2.1" fill="#151412"/><circle cx="38.5" cy="28" r="2.1" fill="#151412"/><path d="M30 36 Q34 37.5 38 36" stroke="#7d4a40" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
    N: '<svg viewBox="0 0 68 68"><defs><linearGradient id="c4p_vn_nBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#221f1c"/><stop offset="100%" stop-color="#12100e"/></linearGradient><linearGradient id="c4p_vn_nSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e0c8a8"/><stop offset="100%" stop-color="#bfa380"/></linearGradient></defs><rect width="68" height="68" fill="url(#c4p_vn_nBg)"/><path d="M10 68 L16 45 Q34 39 52 45 L58 68 Z" fill="#5e4a38" stroke="#1c150f" stroke-width="1.6"/><path d="M26 44 L34 57 L42 44" fill="#d9cbb3" stroke="#241c15" stroke-width="1.2"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="url(#c4p_vn_nSk)" stroke="#1c1712" stroke-width="1.6"/><path d="M20 23 Q22 10 34 9 Q46 10 48 23 Q40 16 28 16 Z" fill="#1f1d1b"/><line x1="25" y1="23" x2="31" y2="23.5" stroke="#181513" stroke-width="1.6" stroke-linecap="round"/><line x1="37" y1="23.5" x2="43" y2="23" stroke="#181513" stroke-width="1.6" stroke-linecap="round"/><circle cx="29" cy="27.5" r="2.1" fill="#141312"/><circle cx="39" cy="27.5" r="2.1" fill="#141312"/><path d="M27.5 36.5 Q34 34.5 40.5 36.5" stroke="#2a221b" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>'
  };
  var vnQueue=[], vnIdx=0, vnDone=null, vnTimer=null, vnFull="", vnTyping=false;
  function stopType(){ clearInterval(vnTimer); vnTyping=false; $("chatBody").textContent = vnFull; }
  function showVnLine(i){
    var l = vnQueue[i]; if(!l){ closeVn(); return; }
    $("chatAvatar").innerHTML = VN_PORTRAITS[l.avatar] || VN_PORTRAITS.A;
    $("chatSpeaker").textContent = l.speaker; $("chatRole").textContent = l.role || "";
    $("chatChoices").innerHTML = ""; $("chatNext").style.display = "inline-flex";
    $("chatNext").textContent = i < vnQueue.length - 1 ? "Tiếp tục ▸" : "Đóng";
    vnFull = l.text; $("chatBody").textContent = ""; vnTyping = true;
    var k = 0; clearInterval(vnTimer);
    vnTimer = setInterval(function(){ k += 2; $("chatBody").textContent = vnFull.slice(0, k); if(k >= vnFull.length) stopType(); }, 18);
  }
  function closeVn(){ clearInterval(vnTimer); vnTyping=false; $("chatOverlay").classList.remove("open"); var cb=vnDone; vnDone=null; vnQueue=[]; if(cb) cb(); }
  function playDialogue(k, cb){ var s = DIALOGUE_SCRIPTS[k]; if(!s){ if(cb) cb(); return; } vnQueue = s.lines; vnIdx = 0; vnDone = cb || null; $("chatOverlay").classList.add("open"); showVnLine(0); }
  function advanceVn(){ if(!$("chatOverlay").classList.contains("open")) return; if(!vnQueue.length){ closeVn(); return; } if(vnTyping){ stopType(); return; } vnIdx++; if(vnIdx >= vnQueue.length) closeVn(); else { sndClick(); showVnLine(vnIdx); } }
  $("chatNext").addEventListener("click", advanceVn);
  $("chatBody").addEventListener("click", function(){ if(vnQueue.length) advanceVn(); });
  $("chatClose").addEventListener("click", closeVn);
  $("btnChat").addEventListener("click", function(){
    if(!S.started) return; sndClick(); vnQueue=[]; vnDone=null;
    $("chatAvatar").innerHTML = VN_PORTRAITS.A;
    $("chatSpeaker").textContent = "Cuốn sổ bìa đen · Chương 4";
    $("chatRole").textContent = "Bến xe Chợ Lớn · Tiến độ " + solvedCount() + "/7 câu đố";
    $("chatBody").textContent = "Manh mối đã ghi nhận và các đoạn hội thoại đêm ở Bến xe Chợ Lớn:";
    $("chatNext").style.display = "none";
    var box = $("chatChoices"); box.innerHTML = "";
    var clues = ["Vé xe đò: Xe số 7 đi Cần Thơ, ghế 03 ngày 26/02, có dấu soát vé Mỹ Tho."];
    if(S.p41Done) clues.push("Bảng giờ xe: Xe số 7 (53K-4187) chạy đêm 26/02 và đêm nay xuất bến sớm lúc 00:15.");
    if(S.p42Done) clues.push("Sổ bán vé chị Hai: xác nhận ghế 03 xuống ở Mỹ Tho, nhận Đèn pin bến xe.");
    if(S.p43Done) clues.push("Xe số 7 có dấu quạ khắc ở đầu vết xước chắn bùn (Xe số 9 là manh mối giả).");
    if(S.p44Done) clues.push("Gương chiếu hậu: hộp đồ nằm lệch phía cửa dưới ghế 03, quai hướng ra ngoài.");
    if(S.p45Done) clues.push("Hộp đồ nghề mở bằng 3 chốt (trái, xuống, phải), có nhãn ghi 'Đồ của chuyến 11 tháng 02'.");
    if(S.p46Done) clues.push("Băng ghi âm (Đã biết): 'Thùng thuốc giao ở nhà thuốc An Bình, người nhận ký thay, đừng tin chữ ký đó.'");
    if(S.p47Done) clues.push("Trang sổ số 4 (222 kg) + Nhãn thùng thuốc lô 114 giao tại Nhà thuốc An Bình, Quận 10.");
    var d = document.createElement("div"); d.className = "vn-clues"; d.innerHTML = clues.map(function(c){ return "<div>• "+c+"</div>"; }).join(""); box.appendChild(d);
    [{k:"4.1",ok:S.talk41,l:"4.1 · Chị Hai ở quầy vé"},{k:"4.2",ok:S.talk42,l:"4.2 · Tài xế Năm ở đầu xe"},{k:"4.3",ok:S.talk43,l:"4.3 · Loa bến xe đổi giờ 00:15"},{k:"4.4",ok:S.talk44,l:"4.4 · Tài xế Năm trao Trang sổ 4"}].forEach(function(it){
      var b = document.createElement("button"); b.type="button"; b.className="chat-choice"; b.disabled=!it.ok;
      b.textContent = (it.ok ? "▸ " : "🔒 ") + it.l;
      b.addEventListener("click", function(){ sndClick(); playDialogue(it.k); });
      box.appendChild(b);
    });
    $("chatOverlay").classList.add("open");
  });

  function openModal(h){ $("closeCard").innerHTML = h; $("closeOverlay").classList.add("open"); $("closeCard").querySelectorAll("[data-close]").forEach(function(e){ e.addEventListener("click", closeModal); }); }
  function closeModal(){ $("closeOverlay").classList.remove("open"); }
  $("closeOverlay").addEventListener("click", function(e){ if(e.target === $("closeOverlay")) closeModal(); });

  function syncVisuals(){
    var fl = $("stationFlashlight"); if(fl) fl.style.display = has("torch") ? "none" : "block";
    var tp = $("busTapeArt"); if(tp) tp.style.opacity = S.p45Done ? "1" : "0.35";
  }
  function goRoom(r, x){
    S.room = r; ROOMS.forEach(function(id){ $("scene-"+id).classList.toggle("active", id===r); });
    $("roomName").textContent = ROOM_NAMES[r]; $("roomTag").textContent = ROOM_NAMES[r];
    playerX = x == null ? 50 : x; playerY = 93; targetX = playerX; targetY = 93; isWalking = false; pendingAction = null;
    paintPlayer(); syncVisuals();
  }

  /* ================= 7 CÂU ĐỐ CHƯƠNG 4 ================= */
  function openPuzzle41(){
    if(S.p41Done){ say("Bảng giờ xe: Xe số 7 (53K-4187) chạy đêm 26/02 và đêm nay xuất bến sớm lúc 00:15."); return; }
    var ang = 10;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 4.1: Nghiêng bảng giờ xe dưới ánh đèn</h2>' +
      '<p class="sub">Mực bị mưa nhòe không đọc thẳng được. Nghiêng bảng dưới đèn sảnh cho tới khi ánh sáng chiếu xiên làm nổi dòng chữ chìm.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">BẢNG GIỜ XE · DƯỚI ĐÈN SẢNH</span>' +
          '<svg viewBox="0 0 280 210" style="width:100%;max-width:270px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c4p_41_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0e1821"/><stop offset="100%" stop-color="#192630"/></linearGradient>' +
              '<linearGradient id="c4p_41_wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5a4534"/><stop offset="100%" stop-color="#2b1f16"/></linearGradient>' +
              '<linearGradient id="c4p_41_paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ebe1c6"/><stop offset="100%" stop-color="#d2c39f"/></linearGradient>' +
              '<linearGradient id="c4p_41_beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7a6" stop-opacity=".42"/><stop offset="100%" stop-color="#e3c378" stop-opacity="0"/></linearGradient>' +
            '</defs>' +
            '<rect x="0" y="0" width="280" height="210" rx="8" fill="url(#c4p_41_bg)" stroke="#2b3d4a" stroke-width="1.5"/>' +
            '<path d="M120 14 L160 14 L151 2 L129 2 Z" fill="#23473e" stroke="#101a17" stroke-width="1.5"/>' +
            '<circle cx="140" cy="17" r="4.5" fill="#fff2c2"/>' +
            '<polygon id="p41Beam" points="134,20 146,20 198,194 82,194" fill="url(#c4p_41_beam)"/>' +
            '<g id="p41Board" transform="translate(140,122) skewX(-6)">' +
              '<rect x="-104" y="-66" width="208" height="132" rx="5" fill="#000" opacity=".32" transform="translate(3,4)"/>' +
              '<rect x="-104" y="-66" width="208" height="132" rx="5" fill="url(#c4p_41_wood)" stroke="#16100b" stroke-width="2.2"/>' +
              '<rect x="-95" y="-57" width="190" height="114" rx="2" fill="url(#c4p_41_paper)" stroke="#705d3d" stroke-width="1.2"/>' +
              '<text x="0" y="-39" text-anchor="middle" fill="#1e272e" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="800">BẢNG GIỜ XE CHỢ LỚN</text>' +
              '<line x1="-84" y1="-31" x2="84" y2="-31" stroke="#7d7057" stroke-width="1.2"/>' +
              '<text x="-82" y="-15" fill="#3a342a" font-family="JetBrains Mono, monospace" font-size="8.6">Xe 04 · Mỹ Tho   · 22:30</text>' +
              '<text x="-82" y="2" fill="#3a342a" font-family="JetBrains Mono, monospace" font-size="8.6">Xe 09 · Cần Thơ  · 23:00</text>' +
              '<path d="M-86 10 Q-20 4 44 10 Q86 8 88 26 Q80 42 20 40 Q-50 44 -86 34 Z" fill="#3d5c70" opacity=".46"/>' +
              '<text id="p41Smudge" x="-82" y="26" fill="#223542" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" opacity=".75">Xe 07 · Cần Thơ · [NHÒE MƯA]</text>' +
              '<g id="p41Hidden" opacity="0.06">' +
                '<rect x="-86" y="12" width="172" height="32" rx="3" fill="#231c12" opacity=".88"/>' +
                '<text x="0" y="26" text-anchor="middle" fill="#f7de94" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700">Xe 07 (53K-4187) · 26/02</text>' +
                '<text x="0" y="39" text-anchor="middle" fill="#ffcf6b" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">ĐÊM NAY XUẤT BẾN: 00:15</text>' +
              '</g>' +
            '</g>' +
            '<text id="p41AngleLbl" x="262" y="24" text-anchor="end" fill="#e3c378" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">10°</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">CHỈNH GÓC NGHIÊNG ÁNH ĐÈN</span>' +
          '<div id="p41Txt" style="min-height:68px;color:#b4b7c0;font-size:.86rem;line-height:1.5;text-align:center">Góc nghiêng 10° · Chỉ thấy vết mực nhòe nước mưa...</div>' +
          '<div style="width:100%">' +
            '<input class="freq-slider" id="p41Sl" type="range" min="0" max="90" value="10" />' +
            '<div style="display:flex;justify-content:space-between;font-size:.72rem;color:#8f939a;font-family:JetBrains Mono,monospace"><span>0°</span><span>45°</span><span>90°</span></div>' +
          '</div>' +
          '<button class="btn" id="p41Ok" type="button" style="width:100%;margin-top:4px">Ghi nhận giờ xuất bến</button>' +
        '</div>' +
      '</div>'
    );
    function update41Art(a){
      var dist = Math.abs(a - 60);
      var clarity = dist <= 8 ? 1 : Math.max(0.06, 1 - (dist - 8) / 28);
      var skew = ((a - 45) * 0.22).toFixed(1);
      var bx1 = 140 + (a - 45) * 1.4;
      var board = $("p41Board"), beam = $("p41Beam"), hid = $("p41Hidden"), sm = $("p41Smudge"), lbl = $("p41AngleLbl");
      if(board) board.setAttribute("transform", "translate(140,122) skewX(" + skew + ")");
      if(beam) beam.setAttribute("points", "134,20 146,20 " + (bx1 + 64).toFixed(0) + ",196 " + (bx1 - 64).toFixed(0) + ",196");
      if(hid) hid.setAttribute("opacity", clarity.toFixed(2));
      if(sm) sm.setAttribute("opacity", (1 - clarity * 0.85).toFixed(2));
      if(lbl) lbl.textContent = a + "°";
    }
    update41Art(ang);
    $("p41Sl").addEventListener("input", function(){
      ang = parseInt(this.value, 10);
      update41Art(ang);
      if(ang >= 52 && ang <= 68){
        $("p41Txt").innerHTML = '<b style="color:#f5d88e">Góc ' + ang + '° · Ánh đèn chiếu xiên hiện rõ chữ chìm!</b><br/>Xe số 7 (53K-4187): chạy đêm 26/02 (23:45). Đêm nay xuất bến sớm lúc <b>00:15</b>.';
      } else {
        $("p41Txt").textContent = "Góc nghiêng " + ang + "° · Chữ vẫn nhòe, thử chỉnh góc ánh sáng xiên hơn.";
      }
    });
    $("p41Ok").addEventListener("click", function(){
      if(ang >= 52 && ang <= 68){
        S.p41Done = true; tickClock(10); sndSolved();
        serverSolve(13, "00:15", function(){
          closeModal(); say("Đã đọc rõ chữ chìm: Xe số 7 (53K-4187) chạy đêm 26/02 và đêm nay đổi giờ xuất bến sớm lúc 00:15!");
          toast("Giải xong Câu 4.1");
        });
      } else { sndWrong(); $("p41Txt").textContent = "Chưa nhìn rõ chữ chìm! Hãy nghiêng bảng khoảng 55° - 65°."; }
    });
  }

  function openPuzzle42(){
    if(S.p42Done){ say("Chị Hai đã xác nhận sổ bán vé và cho mượn Đèn pin bến xe."); return; }
    var pSeat = null, pStop = null;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 4.2: Đối chiếu Sổ bán vé với vé đã dùng</h2>' +
      '<p class="sub">Vé của chú Bảo ghi xe số 7, ngày 26/02. Chọn đúng 2 chi tiết khớp với ghi chú bút đỏ trong sổ của chị Hai:</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">VÉ ĐÃ DÙNG &amp; SỔ CHỊ HAI</span>' +
          '<svg viewBox="0 0 280 212" style="width:100%;max-width:270px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c4p_42_desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3c2f24"/><stop offset="100%" stop-color="#221912"/></linearGradient>' +
              '<linearGradient id="c4p_42_page" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#efe5cc"/><stop offset="100%" stop-color="#d5c6a3"/></linearGradient>' +
              '<linearGradient id="c4p_42_tkt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e2ecdc"/><stop offset="100%" stop-color="#c3d4b8"/></linearGradient>' +
            '</defs>' +
            '<rect x="0" y="0" width="280" height="212" rx="8" fill="url(#c4p_42_desk)" stroke="#17110c" stroke-width="1.8"/>' +
            '<!-- Sổ bán vé mở ra -->' +
            '<rect x="18" y="16" width="244" height="114" rx="4" fill="#4f3327" stroke="#18100b" stroke-width="2"/>' +
            '<rect x="24" y="21" width="232" height="104" rx="2" fill="url(#c4p_42_page)" stroke="#7a6745" stroke-width="1"/>' +
            '<line x1="140" y1="21" x2="140" y2="125" stroke="#9e8b67" stroke-width="1.5"/>' +
            '<text x="82" y="37" text-anchor="middle" fill="#231c15" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="800">SỔ BÁN VÉ · 26/02</text>' +
            '<line x1="32" y1="43" x2="132" y2="43" stroke="#9c8b6d" stroke-width="1"/>' +
            '<text x="32" y="59" fill="#3a332a" font-family="JetBrains Mono, monospace" font-size="8">Ghế 01 · Cần Thơ</text>' +
            '<text x="32" y="77" fill="#8c2623" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700">Ghế 03 · Xe 07 *</text>' +
            '<ellipse cx="52" cy="74" rx="22" ry="9" fill="none" stroke="#a82c26" stroke-width="1.4"/>' +
            '<text x="32" y="95" fill="#3a332a" font-family="JetBrains Mono, monospace" font-size="8">Ghế 09 · Vĩnh Long</text>' +
            '<text x="198" y="37" text-anchor="middle" fill="#8c2623" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="800">GHI CHÚ BÚT ĐỎ</text>' +
            '<line x1="148" y1="43" x2="248" y2="43" stroke="#9c8b6d" stroke-width="1"/>' +
            '<text x="150" y="61" fill="#7d221d" font-family="Be Vietnam Pro, sans-serif" font-size="8" font-weight="700">Khách trả đủ tuyến</text>' +
            '<text x="150" y="77" fill="#7d221d" font-family="Be Vietnam Pro, sans-serif" font-size="8" font-weight="700">nhưng xuống sớm:</text>' +
            '<rect x="152" y="86" width="88" height="22" rx="3" fill="none" stroke="#a82c26" stroke-width="1.6" stroke-dasharray="3 2"/>' +
            '<text x="196" y="100" text-anchor="middle" fill="#8c2623" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">MỸ THO</text>' +
            '<!-- Vé xe đã dùng của chú Bảo đặt bên dưới -->' +
            '<g transform="translate(36, 140)">' +
              '<rect x="3" y="4" width="208" height="54" rx="4" fill="#000" opacity=".32"/>' +
              '<path d="M4 0 L204 0 Q208 0 208 4 L208 19 A5 5 0 0 0 208 35 L208 50 Q208 54 204 54 L4 54 Q0 54 0 50 L0 35 A5 5 0 0 0 0 19 L0 4 Q0 0 4 0 Z" fill="url(#c4p_42_tkt)" stroke="#293d30" stroke-width="1.8"/>' +
              '<line x1="56" y1="3" x2="56" y2="51" stroke="#53735e" stroke-width="1.2" stroke-dasharray="3 2"/>' +
              '<text x="28" y="24" text-anchor="middle" fill="#1d3024" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">XE 07</text>' +
              '<text x="28" y="38" text-anchor="middle" fill="#3a5443" font-family="JetBrains Mono, monospace" font-size="7.5">26/02</text>' +
              '<text x="66" y="20" fill="#1b2b21" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="800">SÀI GÒN - CẦN THƠ · GHẾ 03</text>' +
              '<text x="66" y="34" fill="#364a3e" font-family="JetBrains Mono, monospace" font-size="7.8">ĐÃ QUA CỬA SOÁT VÉ</text>' +
              '<g transform="translate(158, 36) rotate(-10)">' +
                '<rect x="-32" y="-10" width="64" height="18" rx="2" fill="none" stroke="#9e2a24" stroke-width="1.4"/>' +
                '<text x="0" y="2" text-anchor="middle" fill="#9e2a24" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700">MỸ THO</text>' +
              '</g>' +
            '</g>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">CHỌN 2 CHI TIẾT KHỚP SỔ</span>' +
          '<div style="width:100%;text-align:left">' +
            '<div style="font-size:.82rem;margin-bottom:4px"><b>1. Số ghế ghi trên vé &amp; sổ:</b></div>' +
            '<div class="mg-row" id="p42S" style="margin:6px 0 12px"><button class="mg-pill" type="button" data-v="01">Ghế 01</button><button class="mg-pill" type="button" data-v="03">Ghế 03</button><button class="mg-pill" type="button" data-v="09">Ghế 09</button></div>' +
            '<div style="font-size:.82rem;margin-bottom:4px"><b>2. Trạm dừng xuống giữa đường:</b></div>' +
            '<div class="mg-row" id="p42T" style="margin:6px 0 10px"><button class="mg-pill" type="button" data-v="MT">Mỹ Tho</button><button class="mg-pill" type="button" data-v="VL">Vĩnh Long</button><button class="mg-pill" type="button" data-v="CT">Cần Thơ</button></div>' +
          '</div>' +
          '<p id="p42Msg" class="sub">Chọn đủ 2 chi tiết khớp nhau rồi xác nhận.</p>' +
          '<button class="btn" id="p42Ok" type="button" style="width:100%;margin-top:4px">Đối chiếu với chị Hai</button>' +
        '</div>' +
      '</div>'
    );
    $("p42S").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ sndClick(); pSeat = b.dataset.v; $("p42S").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x===b); }); }); });
    $("p42T").querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ sndClick(); pStop = b.dataset.v; $("p42T").querySelectorAll("button").forEach(function(x){ x.classList.toggle("active", x===b); }); }); });
    $("p42Ok").addEventListener("click", function(){
      if(pSeat === "03" && pStop === "MT"){
        S.p42Done = true; tickClock(10); sndSolved(); give("torch"); syncVisuals();
        serverSolve(14, "ghe 03,my tho", function(){
          closeModal(); say("Chị Hai gật đầu xác nhận đúng vé chú Bảo, cho An mượn Đèn pin bến xe và mở cửa ra Sân đỗ.");
          toast("Giải xong Câu 4.2 · Nhận Đèn pin bến xe");
        });
      } else { sndWrong(); tickClock(5); $("p42Msg").textContent = "Chưa khớp sổ bán vé! Xem lại số ghế 03 và điểm xuống Mỹ Tho (+5 phút)."; }
    });
  }

  function inspectBus(num){
    if(!S.p43Done && selected !== "torch"){
      if(has("torch")){ pulseItem("torch"); say("Sân đỗ tối om sau mưa. Chọn Đèn pin bến xe trong túi đồ để soi biển số và chắn bùn!"); toast("Chọn Đèn pin bến xe trong túi!"); }
      else say("Sân tối quá, cần mượn đèn pin ở quầy vé chị Hai trước.");
      return;
    }
    if(num === 9){
      sndWrong(); tickClock(5);
      openModal(
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>Xe đò số 9 · Biển số 53K-4189</h2>' +
        '<svg viewBox="0 0 360 148" style="width:100%;max-width:360px;height:auto;display:block;margin:10px auto;border-radius:8px">' +
          '<defs>' +
            '<linearGradient id="c4p_43_bus" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c576b"/><stop offset="100%" stop-color="#152c38"/></linearGradient>' +
            '<radialGradient id="c4p_43_spot" cx="50%" cy="52%" r="48%"><stop offset="0%" stop-color="#fff2c2" stop-opacity=".35"/><stop offset="72%" stop-color="#e3c378" stop-opacity=".08"/><stop offset="100%" stop-color="#05080d" stop-opacity=".86"/></radialGradient>' +
          '</defs>' +
          '<rect x="0" y="0" width="360" height="148" fill="#0d151d"/>' +
          '<rect x="18" y="16" width="324" height="114" rx="10" fill="url(#c4p_43_bus)" stroke="#101d24" stroke-width="2.5"/>' +
          '<rect x="19" y="54" width="322" height="24" fill="#dfd4ba"/>' +
          '<rect x="114" y="57" width="132" height="18" rx="3" fill="#172026" stroke="#4f606b" stroke-width="1.2"/>' +
          '<text x="180" y="69.5" text-anchor="middle" fill="#f3d98c" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">XE SỐ 9 · 53K-4189</text>' +
          '<path d="M126 130 A54 46 0 0 1 234 130" fill="#11171c" stroke="#090d10" stroke-width="5"/>' +
          '<path d="M148 96 Q178 86 210 95" fill="none" stroke="#b5c2c9" stroke-width="2" stroke-linecap="round"/>' +
          '<text x="180" y="114" text-anchor="middle" fill="#e07b72" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">CHỈ CÓ VẾT XƯỚC TRƠN · KHÔNG DẤU QUẠ</text>' +
          '<rect x="0" y="0" width="360" height="148" fill="url(#c4p_43_spot)"/>' +
        '</svg>' +
        '<p>Chắn bùn có vết xước cong nhưng <b>không có dấu quạ khắc</b> ở đầu vết, và sổ giờ cho thấy xe 9 không chạy đêm 26/02. Đây là manh mối giả! (+5 phút)</p>' +
        '<button class="btn" type="button" data-close>Quay lại soi xe khác</button>'
      );
      return;
    }
    if(S.p43Done){ goRoom("C", 16); say("Bước lại lên Khoang xe đò số 7."); return; }
    S.p43Done = true; S.busEvent = true; S.limitMin = 1455; S.clockMin = Math.max(S.clockMin, 1435);
    S.talk42 = true; S.talk43 = true;
    sndSolved(); renderClock();
    serverSolve(30, "xe 7,dau qua", function(){
      goRoom("C", 16);
      toast("Giải xong Câu 4.3 · BIẾN CỐ: Xe đổi giờ xuất bến 00:15!");
      playDialogue("4.2", function(){ playDialogue("4.3"); });
    });
  }

  function openPuzzle44(){
    if(S.p44Done){ say("Gương chiếu hậu đã rọi rõ vị trí hộp đồ nằm lệch phía cửa dưới ghế 03."); return; }
    if(selected !== "torch"){ pulseItem("torch"); say("Cầm Đèn pin bến xe chiếu về phía gương chiếu hậu rồi xoay chỉnh góc gương."); toast("Chọn Đèn pin bến xe trong túi!"); return; }
    var g = 5;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 4.4: Chỉnh gương chiếu hậu soi gầm ghế sau</h2>' +
      '<p class="sub">Xoay gương chiếu hậu từ từ cho tới khi vệt sáng đèn pin phản chiếu xuống đúng gầm ghế 03.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">PHẢN CHIẾU ĐÈN PIN TRONG KHOANG</span>' +
          '<svg viewBox="0 0 280 206" style="width:100%;max-width:270px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c4p_44_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#131e26"/><stop offset="100%" stop-color="#0b1116"/></linearGradient>' +
              '<linearGradient id="c4p_44_seat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6b4637"/><stop offset="100%" stop-color="#3a231b"/></linearGradient>' +
              '<linearGradient id="c4p_44_ray" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7a6" stop-opacity=".68"/><stop offset="100%" stop-color="#e3c378" stop-opacity=".08"/></linearGradient>' +
            '</defs>' +
            '<rect x="0" y="0" width="280" height="206" rx="8" fill="url(#c4p_44_bg)" stroke="#293945" stroke-width="1.5"/>' +
            '<rect x="0" y="166" width="280" height="40" fill="#1c2026"/>' +
            '<line x1="0" y1="166" x2="280" y2="166" stroke="#0a0d10" stroke-width="2"/>' +
            '<!-- Đèn pin chiếu lên gương -->' +
            '<rect x="16" y="114" width="26" height="9" rx="2.5" transform="rotate(-36 29 118)" fill="#3b454e" stroke="#111519" stroke-width="1.5"/>' +
            '<line x1="38" y1="112" x2="88" y2="42" stroke="#ffe7a6" stroke-width="3" opacity=".55" stroke-dasharray="5 3"/>' +
            '<!-- Gương chiếu hậu xoay theo góc -->' +
            '<line x1="88" y1="0" x2="88" y2="38" stroke="#36404a" stroke-width="3"/>' +
            '<g id="p44Mirror" transform="translate(88,42) rotate(5)">' +
              '<rect x="-22" y="-5" width="44" height="10" rx="3" fill="#232930" stroke="#cfa95c" stroke-width="1.6"/>' +
              '<line x1="-18" y1="4" x2="18" y2="4" stroke="#b5cad6" stroke-width="2"/>' +
            '</g>' +
            '<!-- Tia phản chiếu -->' +
            '<polygon id="p44Beam" points="88,44 268,26 268,54" fill="url(#c4p_44_ray)"/>' +
            '<!-- Ghế 03 & Hộp đồ dưới gầm -->' +
            '<rect x="184" y="88" width="64" height="60" rx="7" fill="url(#c4p_44_seat)" stroke="#1b110c" stroke-width="2"/>' +
            '<rect x="192" y="148" width="6" height="20" fill="#22272c"/><rect x="234" y="148" width="6" height="20" fill="#22272c"/>' +
            '<text x="216" y="118" text-anchor="middle" fill="#f3d997" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">GHẾ 03</text>' +
            '<g id="p44Box" opacity="0.22">' +
              '<rect x="198" y="150" width="38" height="18" rx="2.5" fill="#465763" stroke="#cfa95c" stroke-width="1.6"/>' +
              '<path d="M210 159 Q217 164 224 159" fill="none" stroke="#f5de96" stroke-width="1.8"/>' +
            '</g>' +
            '<text id="p44AngLbl" x="262" y="22" text-anchor="end" fill="#e3c378" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">5°</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">XOAY GÓC GƯƠNG CHIẾU HẬU</span>' +
          '<div id="p44Txt" class="sub" style="min-height:66px;font-size:.86rem !important">Góc gương: 5° · Ánh sáng đang rọi lên trần xe...</div>' +
          '<div style="width:100%">' +
            '<input class="freq-slider" id="p44Sl" type="range" min="0" max="90" value="5" />' +
            '<div style="display:flex;justify-content:space-between;font-size:.72rem;color:#8f939a;font-family:JetBrains Mono,monospace"><span>0°</span><span>45°</span><span>90°</span></div>' +
          '</div>' +
          '<button class="btn" id="p44Ok" type="button" style="width:100%;margin-top:4px">Ghi nhớ vị trí hộp đồ</button>' +
        '</div>' +
      '</div>'
    );
    function update44Art(val){
      var hit = val >= 38 && val <= 56;
      var ty = 22 + (val / 90) * 195;
      var mir = $("p44Mirror"), bm = $("p44Beam"), bx = $("p44Box"), lb = $("p44AngLbl");
      if(mir) mir.setAttribute("transform", "translate(88,42) rotate(" + (val * 0.55).toFixed(1) + ")");
      if(bm) bm.setAttribute("points", "88,44 268," + (ty - 16).toFixed(0) + " 268," + (ty + 18).toFixed(0));
      if(bx) bx.setAttribute("opacity", hit ? "1" : "0.22");
      if(lb) lb.textContent = val + "°";
    }
    update44Art(g);
    $("p44Sl").addEventListener("input", function(){
      g = parseInt(this.value, 10);
      update44Art(g);
      if(g >= 38 && g <= 56) $("p44Txt").innerHTML = '<b style="color:#7fd4a3">Góc ' + g + '° · Thấy rõ hộp đồ dưới gầm ghế 03!</b> Hộp nằm lệch phía cửa, quai hướng ra ngoài.';
      else $("p44Txt").textContent = "Góc gương: " + g + "° · Chưa thấy dưới gầm ghế sau.";
    });
    $("p44Ok").addEventListener("click", function(){
      if(g >= 38 && g <= 56){
        S.p44Done = true; tickClock(10); sndSolved();
        serverSolve(31, "guong chieu hau", function(){ closeModal(); say("Đã xác định chính xác hộp đồ dưới ghế 03, quai hướng ra ngoài! Chạm vào Ghế 03 để kéo hộp ra mở."); toast("Giải xong Câu 4.4"); });
      } else { sndWrong(); $("p44Txt").textContent = "Chưa rọi trúng gầm ghế 03! Chỉnh góc khoảng 40° - 55°."; }
    });
  }

  function openPuzzle45(){
    if(S.p45Done){ say("Hộp đồ nghề đã mở, bạn đã lấy Nhãn hộp đồ và máy ghi âm."); return; }
    if(!S.p44Done){ say("Gầm ghế rất tối, hãy dùng đèn pin chỉnh Gương chiếu hậu ở đầu xe để nhìn rõ vị trí hộp đồ trước."); return; }
    var d1="", d2="", d3="";
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 4.5: Trượt 3 chốt hộp đồ theo 3 mũi tên</h2>' +
      '<p class="sub">Nắp hộp giữ bằng 3 chốt trượt cơ học, mỗi chốt có mũi tên khắc chìm: <b>Chốt trước (← Trái)</b>, <b>Chốt bên (↓ Xuống)</b>, <b>Chốt sau (→ Phải)</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">HỘP ĐỒ NGHỀ THÉP · 3 CHỐT TRƯỢT</span>' +
          '<svg viewBox="0 0 280 206" style="width:100%;max-width:270px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c4p_45_steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4c5c69"/><stop offset="55%" stop-color="#313c45"/><stop offset="100%" stop-color="#1d242b"/></linearGradient>' +
              '<linearGradient id="c4p_45_brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0d589"/><stop offset="100%" stop-color="#9c7530"/></linearGradient>' +
            '</defs>' +
            '<rect x="0" y="0" width="280" height="206" rx="8" fill="#10151b" stroke="#26313b" stroke-width="1.5"/>' +
            '<ellipse cx="140" cy="186" rx="108" ry="10" fill="#000" opacity=".4"/>' +
            '<!-- Thân hộp sắt đinh tán -->' +
            '<rect x="36" y="28" width="208" height="148" rx="10" fill="url(#c4p_45_steel)" stroke="#11161b" stroke-width="2.5"/>' +
            '<rect x="46" y="38" width="188" height="128" rx="6" fill="none" stroke="#647785" stroke-width="1.2" stroke-dasharray="4 3"/>' +
            '<circle cx="48" cy="40" r="3" fill="#232c33" stroke="#7d909e" stroke-width="1"/><circle cx="232" cy="40" r="3" fill="#232c33" stroke="#7d909e" stroke-width="1"/>' +
            '<circle cx="48" cy="164" r="3" fill="#232c33" stroke="#7d909e" stroke-width="1"/><circle cx="232" cy="164" r="3" fill="#232c33" stroke="#7d909e" stroke-width="1"/>' +
            '<!-- Chốt 1: Trên / Trước (←) -->' +
            '<rect x="96" y="46" width="88" height="24" rx="4" fill="#182026" stroke="#536673" stroke-width="1.4"/>' +
            '<text x="140" y="39" text-anchor="middle" fill="#e5dac0" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">CHỐT TRƯỚC (←)</text>' +
            '<g id="p45L1" transform="translate(0,0)"><rect x="128" y="49" width="24" height="18" rx="3" fill="url(#c4p_45_brass)" stroke="#21180b" stroke-width="1.5"/></g>' +
            '<!-- Chốt 2: Bên phải (↓) -->' +
            '<rect x="196" y="76" width="24" height="58" rx="4" fill="#182026" stroke="#536673" stroke-width="1.4"/>' +
            '<text x="184" y="108" text-anchor="end" fill="#e5dac0" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">CHỐT BÊN (↓)</text>' +
            '<g id="p45L2" transform="translate(0,0)"><rect x="199" y="94" width="18" height="22" rx="3" fill="url(#c4p_45_brass)" stroke="#21180b" stroke-width="1.5"/></g>' +
            '<!-- Chốt 3: Dưới / Sau (→) -->' +
            '<rect x="96" y="136" width="88" height="24" rx="4" fill="#182026" stroke="#536673" stroke-width="1.4"/>' +
            '<text x="140" y="130" text-anchor="middle" fill="#e5dac0" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">CHỐT SAU (→)</text>' +
            '<g id="p45L3" transform="translate(0,0)"><rect x="128" y="139" width="24" height="18" rx="3" fill="url(#c4p_45_brass)" stroke="#21180b" stroke-width="1.5"/></g>' +
            '<!-- Nhãn khắc giữa nắp -->' +
            '<rect x="64" y="88" width="66" height="30" rx="3" fill="#232c33" stroke="#8597a6" stroke-width="1"/>' +
            '<text x="97" y="106" text-anchor="middle" fill="#cfa95c" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">11 / 02</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">GẠT 3 CHỐT CƠ HỌC</span>' +
          '<div style="width:100%;display:flex;flex-direction:column;gap:8px;text-align:left;font-size:.84rem">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span><b>1. Chốt trước:</b></span><span><button class="mg-pill" data-c="1" data-d="L">← Trái</button> <button class="mg-pill" data-c="1" data-d="R">→ Phải</button></span></div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span><b>2. Chốt bên:</b></span><span><button class="mg-pill" data-c="2" data-d="U">↑ Lên</button> <button class="mg-pill" data-c="2" data-d="D">↓ Xuống</button></span></div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span><b>3. Chốt sau:</b></span><span><button class="mg-pill" data-c="3" data-d="L">← Trái</button> <button class="mg-pill" data-c="3" data-d="R">→ Phải</button></span></div>' +
          '</div>' +
          '<p id="p45Msg" class="sub">Trượt đúng hướng cả 3 chốt rồi bật nắp hộp.</p>' +
          '<button class="btn" id="p45Ok" type="button" style="width:100%;margin-top:4px">Bật nắp hộp đồ</button>' +
        '</div>' +
      '</div>'
    );
    $("closeCard").querySelectorAll("button[data-c]").forEach(function(b){
      b.addEventListener("click", function(){
        sndClick(); var c = b.dataset.c;
        if(c==="1"){ d1 = b.dataset.d; var l1 = $("p45L1"); if(l1) l1.setAttribute("transform", d1==="L" ? "translate(-26,0)" : "translate(26,0)"); }
        else if(c==="2"){ d2 = b.dataset.d; var l2 = $("p45L2"); if(l2) l2.setAttribute("transform", d2==="U" ? "translate(0,-14)" : "translate(0,14)"); }
        else { d3 = b.dataset.d; var l3 = $("p45L3"); if(l3) l3.setAttribute("transform", d3==="L" ? "translate(-26,0)" : "translate(26,0)"); }
        $("closeCard").querySelectorAll('button[data-c="'+c+'"]').forEach(function(x){ x.classList.toggle("active", x===b); });
      });
    });
    $("p45Ok").addEventListener("click", function(){
      if(d1==="L" && d2==="D" && d3==="R"){
        S.p45Done = true; tickClock(10); sndSolved(); give("boxlabel"); syncVisuals();
        serverSolve(32, "trai,xuong,phai", function(){
          closeModal(); say("Cả 3 chốt trượt mượt! Nắp hộp bật mở: có Nhãn hộp ghi tay 'Đồ của chuyến 11 tháng 02' và một máy ghi âm có cuộn băng rè.");
          toast("Giải xong Câu 4.5 · Nhận Nhãn hộp đồ");
        });
      } else { sndWrong(); $("p45Msg").textContent = "Chốt còn kẹt! Nhớ: Trái (←) · Xuống (↓) · Phải (→)."; }
    });
  }

  function openPuzzle46(){
    if(S.p46Done){ say("Đoạn băng ghép đủ 3 mảnh: 'Thùng thuốc giao ở nhà thuốc An Bình, người nhận ký thay, đừng tin chữ ký đó.'"); return; }
    if(!S.p45Done){ say("Cần mở Hộp đồ nghề dưới Ghế 03 trước mới lấy được máy ghi âm."); return; }
    var s1=false, s2=false, s3=false;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 4.6: Nghe cuộn băng rè theo 3 mốc thời gian</h2>' +
      '<p class="sub">Nghe một mạch sẽ bị tiếng rè át mất. Tua tới đúng 3 mốc ghi trên vỏ băng: <b>Đầu băng (00:00)</b>, <b>Phút thứ 2 (02:00)</b>, <b>Phút thứ 4 (04:00)</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">MÁY GHI ÂM CASSETTE 1998</span>' +
          '<svg viewBox="0 0 280 198" style="width:100%;max-width:270px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c4p_46_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#343940"/><stop offset="100%" stop-color="#191c20"/></linearGradient>' +
              '<linearGradient id="c4p_46_lbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ebe1c6"/><stop offset="100%" stop-color="#cbbba0"/></linearGradient>' +
            '</defs>' +
            '<rect x="0" y="0" width="280" height="198" rx="8" fill="#0d1117" stroke="#27313b" stroke-width="1.5"/>' +
            '<rect x="20" y="16" width="240" height="126" rx="8" fill="url(#c4p_46_body)" stroke="#0e1013" stroke-width="2.4"/>' +
            '<rect x="34" y="26" width="212" height="72" rx="4" fill="url(#c4p_46_lbl)" stroke="#5c4d35" stroke-width="1.4"/>' +
            '<rect x="34" y="26" width="212" height="16" rx="3" fill="#8c2623"/>' +
            '<text x="140" y="37" text-anchor="middle" fill="#f5ead2" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">BĂNG CHÚ BẢO · C60</text>' +
            '<!-- Cửa sổ cuộn băng 2 trục -->' +
            '<rect x="66" y="48" width="148" height="42" rx="4" fill="#15181c" stroke="#424a52" stroke-width="1.6"/>' +
            '<circle cx="102" cy="69" r="15" fill="#262c33" stroke="#9ea8b2" stroke-width="1.8"/>' +
            '<circle cx="102" cy="69" r="5" fill="#e5dac0"/>' +
            '<circle cx="178" cy="69" r="15" fill="#262c33" stroke="#9ea8b2" stroke-width="1.8"/>' +
            '<circle cx="178" cy="69" r="5" fill="#e5dac0"/>' +
            '<line x1="117" y1="69" x2="163" y2="69" stroke="#69533c" stroke-width="3"/>' +
            '<!-- Thanh mốc tua băng 00:00 · 02:00 · 04:00 -->' +
            '<line x1="42" y1="122" x2="238" y2="122" stroke="#535d66" stroke-width="3" stroke-linecap="round"/>' +
            '<circle id="p46Dot0" cx="56" cy="122" r="5.5" fill="#2c333b" stroke="#cfa95c" stroke-width="1.5"/>' +
            '<circle id="p46Dot2" cx="140" cy="122" r="5.5" fill="#2c333b" stroke="#cfa95c" stroke-width="1.5"/>' +
            '<circle id="p46Dot4" cx="224" cy="122" r="5.5" fill="#2c333b" stroke="#cfa95c" stroke-width="1.5"/>' +
            '<polygon id="p46Head" points="56,108 51,115 61,115" fill="#e04338"/>' +
            '<text x="56" y="160" text-anchor="middle" fill="#c7ccd4" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">00:00</text>' +
            '<text x="140" y="160" text-anchor="middle" fill="#c7ccd4" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">02:00</text>' +
            '<text x="224" y="160" text-anchor="middle" fill="#c7ccd4" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">04:00</text>' +
            '<text x="140" y="182" text-anchor="middle" fill="#8f96a0" font-family="Be Vietnam Pro, sans-serif" font-size="8.2">Bấm từng mốc để lọc tiếng rè</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">CHỌN 3 MỐC NGHE LỌC RÈ</span>' +
          '<div class="mg-row" style="margin:2px 0">' +
            '<button class="mg-pill" id="m0" type="button">▶ 00:00</button>' +
            '<button class="mg-pill" id="m2" type="button">▶ 02:00</button>' +
            '<button class="mg-pill" id="m4" type="button">▶ 04:00</button>' +
          '</div>' +
          '<div class="mg-box" id="p46Out" style="width:100%;min-height:84px;margin:4px 0;font-size:.82rem;line-height:1.5">Chưa nghe mốc nào...</div>' +
          '<button class="btn" id="p46Ok" type="button" style="display:none;width:100%;margin-top:2px">Ghi câu hoàn chỉnh vào sổ</button>' +
        '</div>' +
      '</div>'
    );
    function upd(headX){
      var lines = [];
      if(s1) lines.push('• 00:00: "Thùng thuốc giao ở nhà thuốc An Bình,"');
      if(s2) lines.push('• 02:00: "người nhận ký thay,"');
      if(s3) lines.push('• 04:00: "đừng tin chữ ký đó."');
      $("p46Out").innerHTML = lines.join("<br/>");
      var d0 = $("p46Dot0"), d2 = $("p46Dot2"), d4 = $("p46Dot4"), hd = $("p46Head");
      if(d0 && s1) d0.setAttribute("fill", "#68b38c");
      if(d2 && s2) d2.setAttribute("fill", "#68b38c");
      if(d4 && s3) d4.setAttribute("fill", "#68b38c");
      if(hd && headX) hd.setAttribute("points", headX + ",108 " + (headX - 5) + ",115 " + (headX + 5) + ",115");
      if(s1 && s2 && s3) $("p46Ok").style.display = "inline-block";
    }
    $("m0").addEventListener("click", function(){ sndPickup(); s1=true; this.classList.add("ok"); upd(56); });
    $("m2").addEventListener("click", function(){ sndPickup(); s2=true; this.classList.add("ok"); upd(140); });
    $("m4").addEventListener("click", function(){ sndPickup(); s3=true; this.classList.add("ok"); upd(224); });
    $("p46Ok").addEventListener("click", function(){
      S.p46Done = true; tickClock(10); sndSolved();
      serverSolve(33, "ky thay,an binh", function(){
        closeModal(); say("Ghép đủ 3 mảnh băng: 'Thùng thuốc giao ở nhà thuốc An Bình, người nhận ký thay, đừng tin chữ ký đó.' Giờ đối chất Tài xế Năm!");
        toast("Giải xong Câu 4.6 · Đã ghi đầu mối nhà thuốc An Bình");
      });
    });
  }

  function openPuzzle47(){
    if(S.p47Done){ say("Tài xế Năm đã trao Trang sổ số 4 và Nhãn thùng thuốc An Bình."); return; }
    if(!S.p46Done){ say("Hãy mở hộp đồ dưới ghế 03 và nghe hết 3 mốc băng ghi âm trước khi đối chất tài xế Năm."); return; }
    if(S.nhanhPhu && !S.overtimeDone){
      openModal('<button class="close-x" type="button" data-close>✕</button><h2>Nhánh phụ · Trạm dừng Mỹ Tho</h2><p>Xe số 7 đã lăn bánh! An mua vé đi cùng xe tới trạm dừng Mỹ Tho lúc 02:00 sáng để hoàn tất đối chất với tài xế Năm.</p><button class="btn" id="btnMyTho" type="button">Tiếp tục đối chất ở trạm Mỹ Tho</button>');
      $("btnMyTho").addEventListener("click", function(){ S.overtimeDone = true; closeModal(); openPuzzle47(); });
      return;
    }
    var e1=false, e2=false;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 4.7: Đối chất Tài xế Võ Văn Năm</h2>' +
      '<p class="sub">Anh Năm nói hộp đồ chỉ là đồ nghề thường. Đưa đủ <b>2 bằng chứng</b> để anh thừa nhận chú Bảo gửi bằng chứng chuyến 11/02:</p>' +
      '<svg viewBox="0 0 420 88" style="width:100%;max-width:420px;height:auto;display:block;margin:8px auto">' +
        '<defs>' +
          '<linearGradient id="c4p_47_bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#19232c"/><stop offset="100%" stop-color="#11161c"/></linearGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="420" height="88" rx="8" fill="url(#c4p_47_bg)" stroke="#2c3a47" stroke-width="1.5"/>' +
        '<rect x="14" y="12" width="64" height="64" rx="6" fill="#211d18" stroke="#cfa95c" stroke-width="1.5"/>' +
        '<path d="M22 76 L27 56 Q46 50 65 56 L70 76 Z" fill="#5e4a38"/>' +
        '<ellipse cx="46" cy="37" rx="12" ry="14" fill="#dcc6a8" stroke="#1b1611" stroke-width="1.4"/>' +
        '<path d="M34 32 Q36 22 46 21 Q56 22 58 32 Q51 26 41 26 Z" fill="#1e1c1a"/>' +
        '<circle cx="42" cy="36" r="1.8" fill="#131210"/><circle cx="50" cy="36" r="1.8" fill="#131210"/>' +
        '<path d="M40 44 Q46 42.5 52 44" stroke="#2a221b" stroke-width="2" fill="none"/>' +
        '<rect id="p47Slot1" x="96" y="18" width="146" height="52" rx="6" fill="#141a21" stroke="#4f606e" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text id="p47Lbl1" x="169" y="47" text-anchor="middle" fill="#8f99a3" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">BẰNG CHỨNG 1</text>' +
        '<rect id="p47Slot2" x="256" y="18" width="146" height="52" rx="6" fill="#141a21" stroke="#4f606e" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text id="p47Lbl2" x="329" y="47" text-anchor="middle" fill="#8f99a3" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">BẰNG CHỨNG 2</text>' +
      '</svg>' +
      '<div class="vn-choices" id="p47Ch">' +
        '<button class="chat-choice" type="button" data-e="v">1. Vé xe số 7 đã dùng (chú Bảo xuống giữa đường ở Mỹ Tho)</button>' +
        '<button class="chat-choice" type="button" data-e="x">2. Biển số xe số 9 đậu ngoài sân</button>' +
        '<button class="chat-choice" type="button" data-e="l">3. Nhãn hộp đồ ghi tay: "Đồ của chuyến 11 tháng 02"</button>' +
      '</div>' +
      '<p id="p47Msg" class="sub">Chọn 2 bằng chứng (0/2).</p>'
    );
    $("p47Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.e === "v" && !e1){
          e1=true; b.disabled=true; b.textContent="✓ "+b.textContent; sndPickup();
          var s1el = $("p47Slot1"), l1el = $("p47Lbl1");
          if(s1el){ s1el.setAttribute("stroke", "#68b38c"); s1el.setAttribute("stroke-dasharray", ""); s1el.setAttribute("fill", "#172b23"); }
          if(l1el){ l1el.setAttribute("fill", "#c9f0d8"); l1el.textContent = "✓ VÉ XE SỐ 7 (MỸ THO)"; }
          $("p47Msg").textContent="Anh Năm gật đầu: 'Xuống ở Mỹ Tho thì đúng rồi.' Cần thêm 1 bằng chứng nữa! (1/2)";
        }
        else if(b.dataset.e === "l" && !e2){
          e2=true; b.disabled=true; b.textContent="✓ "+b.textContent; sndPickup();
          var s2el = $("p47Slot2"), l2el = $("p47Lbl2");
          if(s2el){ s2el.setAttribute("stroke", "#68b38c"); s2el.setAttribute("stroke-dasharray", ""); s2el.setAttribute("fill", "#172b23"); }
          if(l2el){ l2el.setAttribute("fill", "#c9f0d8"); l2el.textContent = "✓ NHÃN CHUYẾN 11/02"; }
          $("p47Msg").textContent="Anh Năm nhìn nhãn hộp: 'Đồ của chuyến 11/02...' (1/2)";
        }
        else if(b.dataset.e === "x"){ sndWrong(); tickClock(5); $("p47Msg").textContent="Xe số 9 không liên quan gì tới hộp đồ này! (+5 phút)"; }
        if(e1 && e2){
          S.p47Done = true; S.talk44 = true; tickClock(10); sndSolved(); give("page4"); give("medlabel");
          serverSolve(34, "ve xe,nhan hop", function(){
            closeModal(); playDialogue("4.4", function(){
              S.ended = true;
              var secs = Math.max(1, Math.floor((Date.now() - S.startTime)/1000));
              $("endTime").textContent = Math.floor(secs/60) + ":" + (secs%60<10?"0":"") + (secs%60);
              $("endHints").textContent = String(S.hintsUsed);
              $("endOverlay").classList.add("open");
              qdSave(true);
            });
          });
        }
      });
    });
  }

  var ACTIONS = {
    ticketBooth: function(){ openPuzzle42(); },
    scheduleBoard: function(){ openPuzzle41(); },
    doorToYard: function(){ if(!S.p41Done || !S.p42Done){ say("Hãy đọc bảng giờ xe (Câu 4.1) và đối chiếu sổ bán vé (Câu 4.2) ở quầy chị Hai để mượn đèn pin trước khi ra sân đỗ tối."); return; } sndClick(); goRoom("B", 12); say("Sân đỗ xe ướt mưa lúc nửa đêm. Hai chiếc xe đò màu xanh đậu gần nhau."); },
    backToStation: function(){ sndClick(); goRoom("A", 86); say("Quay lại sảnh chờ Bến xe Chợ Lớn."); },
    bus9: function(){ inspectBus(9); },
    bus7: function(){ inspectBus(7); },
    exitBus: function(){
      if(S.nhanhPhu && S.overtimeDone){ toast("Xe đò số 7 đã lăn bánh rời bến Chợ Lớn, không thể xuống sân nữa!"); return; }
      if(S.busEvent){ S.leaveCount++; if(S.leaveCount > 2){ toast("Máy xe đã nổ, anh Năm đóng cửa xe không cho ra ngoài nữa!"); return; } toast("Cẩn thận: đã rời khoang xe " + S.leaveCount + "/2 lần cho phép."); }
      sndClick(); goRoom("B", 72); say("Bước xuống sân đỗ xe.");
    },
    rearMirror: function(){ openPuzzle44(); },
    driverNam: function(){ openPuzzle47(); },
    seatBox: function(){ openPuzzle45(); },
    busTape: function(){ openPuzzle46(); }
  };

  function setupHotspots(){
    document.querySelectorAll(".hotspot").forEach(function(el){
      el.addEventListener("click", function(e){ e.stopPropagation(); if(!S.started || anyModalOpen()) return; var a = ACTIONS[el.dataset.act]; if(!a) return; showRingFor(el); walkTo(parseFloat(el.style.left)+parseFloat(el.style.width)/2, 93, a); });
    });
    shellEl.addEventListener("click", function(e){ if(!S.started || anyModalOpen() || e.target.closest(".hotspot,.nav-arrow,.vn-overlay")) return; var r = shellEl.getBoundingClientRect(); var x = ((e.clientX-r.left)/r.width)*100, y = Math.max(84, Math.min(97, ((e.clientY-r.top)/r.height)*100)); showMarker(x,y); walkTo(x,y); });
    $("navLeft").addEventListener("click", function(){ if(!S.started || anyModalOpen()) return; if(S.room==="B") walkTo(6,93,ACTIONS.backToStation); else if(S.room==="C") walkTo(6,93,ACTIONS.exitBus); });
    $("navRight").addEventListener("click", function(){ if(!S.started || anyModalOpen()) return; if(S.room==="A") walkTo(88,93,ACTIONS.doorToYard); else if(S.room==="B") walkTo(74,93,ACTIONS.bus7); });
    window.addEventListener("keydown", function(e){
      if(e.key==="Escape"){ if($("chatOverlay").classList.contains("open")) closeVn(); else if($("closeOverlay").classList.contains("open")) closeModal(); return; }
      if($("chatOverlay").classList.contains("open") && ["e","E"," ","Enter"].indexOf(e.key)>=0){ e.preventDefault(); advanceVn(); return; }
      if(!S.started || anyModalOpen()) return;
      if(e.key==="ArrowLeft"||e.key==="a"||e.key==="A") keyDir=-1; else if(e.key==="ArrowRight"||e.key==="d"||e.key==="D") keyDir=1;
      else if(e.key==="e"||e.key==="E"){ var b=null,bd=16; document.querySelectorAll("#scene-"+S.room+" .hotspot").forEach(function(h){ var d=Math.abs(parseFloat(h.style.left)+parseFloat(h.style.width)/2-playerX); if(d<bd){bd=d;b=h;} }); if(b) b.click(); }
    });
    window.addEventListener("keyup", function(e){ if(["ArrowLeft","a","A","ArrowRight","d","D"].indexOf(e.key)>=0) keyDir=0; });
  }

  /* Gợi ý do ux-common.js quản lý; chương chỉ cung cấp nội dung. */
  window.QD_CHAPTER_HINT = function(){
    if(!S.started) return "";
    return !S.p41Done ? "Câu 4.1: Chạm Bảng giờ xe, kéo góc nghiêng khoảng 60° để đọc dòng chữ chìm 00:15."
      : !S.p42Done ? "Câu 4.2: Chạm Quầy vé chị Hai, chọn Ghế 03 và điểm xuống Mỹ Tho."
      : !S.p43Done ? "Câu 4.3: Chọn Đèn pin bến xe trong túi, ra Sân đỗ chạm Xe số 7 (bên phải)."
      : !S.p44Done ? "Câu 4.4: Cầm Đèn pin chạm Gương chiếu hậu, chỉnh góc khoảng 45°."
      : !S.p45Done ? "Câu 4.5: Chạm Ghế 03, trượt 3 chốt: Trái (←), Xuống (↓), Phải (→)."
      : !S.p46Done ? "Câu 4.6: Chạm Máy ghi âm, bấm nghe đủ 3 mốc 00:00, 02:00 và 04:00."
      : "Câu 4.7: Chạm Tài xế Năm, đưa 2 bằng chứng: Vé xe xuống Mỹ Tho và Nhãn hộp đồ chuyến 11/02.";
  };
  window.QD_ON_HINT_USED = function(n){ S.hintsUsed = n; };
  $("btnSound").addEventListener("click", function(){ S.sound=!S.sound; $("soundLabel").textContent=S.sound?"Âm thanh: bật":"Âm thanh: tắt"; });
  $("btnRestart").addEventListener("click", function(){ location.reload(); });
  $("btnAgain").addEventListener("click", function(){ location.reload(); });
  $("btnStart").addEventListener("click", function(){
    S.started=true; S.talk41=true; if(!S.startTime) S.startTime=Date.now();
    $("introOverlay").classList.remove("open"); ac(); sndClick();
    give("busticket", true); paintPlayer(); renderClock(); updateObjective();
    playDialogue("4.1");
  });

  var CAU_DO_FLAGS = { 13:"p41Done", 14:"p42Done", 30:"p43Done", 31:"p44Done", 32:"p45Done", 33:"p46Done", 34:"p47Done" };
  function errText(err, viec){
    return err && err.status === 401 ? "Cần đăng nhập để " + viec + "." : viec.charAt(0).toUpperCase() + viec.slice(1) + " thất bại: " + ((err && err.message) || "lỗi kết nối");
  }
  function qdSave(done){
    var body = { ma_chuong:4, ma_phong_hien_tai:ROOM_TO_MA_PHONG[S.room], thoi_gian_choi:Math.floor((S.started?Date.now()-S.startTime:0)/1000), so_goi_y_da_dung:S.hintsUsed, da_hoan_thanh:!!done, cau_do_da_giai:Object.keys(CAU_DO_FLAGS).filter(function(m){ return S[CAU_DO_FLAGS[m]]; }).map(Number) };
    if(maLuu) body.ma_luu = maLuu;
    QD.saveGame(body).then(function(r){ if(r&&r.data&&r.data.ma_luu) maLuu=r.data.ma_luu; if(window.QD_UX_SAVE_EXTRA) QD_UX_SAVE_EXTRA(maLuu,{clockMin:S.clockMin,busEvent:S.busEvent,leaveCount:S.leaveCount,nhanhPhu:S.nhanhPhu,overtimeDone:S.overtimeDone,limitMin:S.limitMin,inv:inv.slice()}); toast(done?"Đã lưu: Chương 4 hoàn thành.":"Đã lưu tiến trình Chương 4."); qdRefreshServerInv(); if(done) QD.api("leaderboard",{method:"POST",body:{ma_chuong:4,ma_luu:maLuu}}).catch(function(){}); }, function(err){ toast(errText(err, "lưu game")); });
  }
  function qdLoad(){
    QD.loadGame(4).then(function(res){
      var d = (res&&res.data)||{}; if(d.ma_chuong!==4){ toast("Chưa có bản lưu Chương 4."); return; }
      maLuu = d.ma_luu; Object.keys(CAU_DO_FLAGS).forEach(function(m){ S[CAU_DO_FLAGS[m]]=false; });
      S.hintsUsed = d.so_goi_y_da_dung || 0; window.QD_HINTS_USED_BASE = S.hintsUsed;
      (d.tien_do_cau_do||[]).forEach(function(t){ if(t.da_hoan_thanh&&CAU_DO_FLAGS[t.ma_cau_do]) S[CAU_DO_FLAGS[t.ma_cau_do]]=true; });
      S.talk41=true; S.talk42=S.p43Done; S.talk43=S.p43Done; S.busEvent=S.p43Done; S.talk44=S.p47Done;
      var ex = window.QD_UX_LOAD_EXTRA ? QD_UX_LOAD_EXTRA(maLuu) : null;
      if(ex){
        if(typeof ex.clockMin === "number") S.clockMin = ex.clockMin;
        if(typeof ex.busEvent === "boolean") S.busEvent = ex.busEvent;
        if(typeof ex.leaveCount === "number") S.leaveCount = ex.leaveCount;
        if(typeof ex.nhanhPhu === "boolean") S.nhanhPhu = ex.nhanhPhu;
        if(typeof ex.overtimeDone === "boolean") S.overtimeDone = ex.overtimeDone;
        if(typeof ex.limitMin === "number") S.limitMin = ex.limitMin;
      }
      S.ended = !!d.da_hoan_thanh; S.started=true; S.startTime=Date.now()-(d.thoi_gian_choi||0)*1000; $("introOverlay").classList.remove("open");
      inv=["busticket"]; if(S.p42Done) inv.push("torch"); if(S.p45Done) inv.push("boxlabel"); if(S.p47Done){ inv.push("page4"); inv.push("medlabel"); }
      if(ex && Array.isArray(ex.inv)) ex.inv.forEach(function(id){ if(ITEM_NAMES[id] && !has(id)) inv.push(id); });
      renderInv(); renderClock(); goRoom(MA_PHONG_TO_ROOM[d.ma_phong_hien_tai]||"A",45); updateObjective(); toast("Đã tải bản lưu Chương 4.");
    }).catch(function(err){ toast(err && err.status === 404 && /ban luu/i.test(err.message || "") ? "Chưa có bản lưu Chương 4 trên máy chủ." : errText(err, "tải game")); });
  }
  function qdRefreshServerInv(){
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){ $("gameUser").textContent="Chưa đăng nhập: cần đăng nhập để tiếp tục Chương 4."; $("serverInv").textContent="Chưa đăng nhập: túi đồ máy chủ chưa đồng bộ."; return; }
    QD.getInventory().then(function(res){ $("gameUser").textContent="Đã đăng nhập, lưu được lên máy chủ."; var items=(res&&res.data)||[]; $("serverInv").textContent=items.length?"Túi đồ máy chủ ("+items.length+" loại): "+items.map(function(i){return i.ten_vat_pham;}).join(", "):"Túi đồ máy chủ: trống."; }, function(){ $("gameUser").textContent="Chưa đăng nhập (chơi khách)."; $("serverInv").textContent="Chưa đăng nhập: túi đồ máy chủ chưa đồng bộ."; });
  }
  window.QD_SNAPSHOT = function(){ if(!S.started) return null; return { chap:4, state:Object.assign({}, S, { elapsedMs: Date.now() - S.startTime }), inv:inv.slice(), maLuu:maLuu, roomName:ROOM_NAMES[S.room]||"Sảnh chờ", progress:($("objectiveText")?$("objectiveText").textContent:""), savedAt:Date.now() }; };
  window.QD_RESTORE = function(snap){ if(!snap||!snap.state) return false; Object.assign(S, snap.state); S.started=true; S.startTime=Date.now()-(snap.state.elapsedMs||0); window.QD_HINTS_USED_BASE=S.hintsUsed||0; inv=Array.isArray(snap.inv)?snap.inv.slice():[]; if(snap.maLuu) maLuu=snap.maLuu; selected=null; $("introOverlay").classList.remove("open"); renderInv(); renderClock(); goRoom(S.room||"A",45); updateObjective(); return true; };
  window.QD_SERVER_SAVE = function(){ if(S.started) qdSave(false); else toast("Hãy bắt đầu chơi trước khi lưu."); };
  window.QD_SERVER_LOAD = qdLoad;
  setupHotspots(); qdRefreshServerInv(); renderInv();
})();
