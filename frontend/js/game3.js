/* game3.js: Chương 3 "Tiệm radio Chính Phát ở Nhật Tảo", chuẩn 100% docs/00-cot-truyen.md.
   4 phòng: Mặt tiền và quầy tiệm (A), Bàn sửa chữa (B), Kho linh kiện (C), Gác xép nhỏ (D).
   Đầy đủ 8/8 câu đố (3.1 -> 3.8), 4 đoạn thoại, kết hợp vật phẩm, biến cố Lợi tới tiệm, nhánh phụ 16:20.
   Đáp án đối chiếu ở server qua action=solve. */
(function(){
  "use strict";

  /* ================= DỮ LIỆU CHƯƠNG 3 ================= */
  var ICONS = {
    filmlid: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="16" fill="#6f777d" stroke="#c8c2b2" stroke-width="2.4"/><circle cx="24" cy="24" r="10" fill="#4a5056" stroke="#9ea6ad" stroke-width="1.5"/><text x="24" y="27" text-anchor="middle" fill="#efe6cc" font-size="7" font-weight="700">CP</text></svg>',
    radio: '<svg viewBox="0 0 48 48" fill="none"><rect x="6" y="14" width="36" height="24" rx="4" fill="#272a30" stroke="#cfa95c" stroke-width="2.2"/><circle cx="16" cy="27" r="6" fill="#141518" stroke="#6c727a" stroke-width="1.5"/><circle cx="32" cy="27" r="6" fill="#141518" stroke="#6c727a" stroke-width="1.5"/><rect x="14" y="17" width="20" height="4" fill="#e2d1a0"/></svg>',
    driver: '<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round"><line x1="10" y1="38" x2="26" y2="22" stroke="#c8ced4" stroke-width="3"/><line x1="25" y1="23" x2="36" y2="12" stroke="#b83b36" stroke-width="7"/></svg>',
    magnet: '<svg viewBox="0 0 48 48" fill="none"><path d="M14 36 V20 A10 10 0 0 1 34 20 V36" stroke="#c73c36" stroke-width="6" stroke-linecap="round"/><line x1="14" y1="32" x2="14" y2="38" stroke="#d9dfe4" stroke-width="6"/><line x1="34" y1="32" x2="34" y2="38" stroke="#d9dfe4" stroke-width="6"/></svg>',
    string: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="14" fill="#c7b285" stroke="#6b5634" stroke-width="2.6"/><circle cx="24" cy="24" r="6" fill="#3a2e1f"/><path d="M36 28 Q42 36 34 42" stroke="#e3d3aa" stroke-width="2.4" fill="none"/></svg>',
    magnetline: '<svg viewBox="0 0 48 48" fill="none"><path d="M24 6 Q28 14 24 22" stroke="#e3d3aa" stroke-width="2.6" fill="none"/><path d="M16 38 V28 A8 8 0 0 1 32 28 V38" stroke="#c73c36" stroke-width="5" stroke-linecap="round"/><line x1="16" y1="35" x2="16" y2="40" stroke="#d9dfe4" stroke-width="5"/><line x1="32" y1="35" x2="32" y2="40" stroke="#d9dfe4" stroke-width="5"/></svg>',
    screw: '<svg viewBox="0 0 48 48" fill="none" stroke="#d4dce3" stroke-width="3.2" stroke-linecap="round"><rect x="16" y="10" width="16" height="6" rx="2" fill="#9ea6ad"/><line x1="24" y1="16" x2="24" y2="38"/><line x1="19" y1="22" x2="29" y2="24"/><line x1="19" y1="29" x2="29" y2="31"/></svg>',
    page3: '<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="6" width="28" height="36" rx="2" fill="#efe6cc" stroke="#8a6d3b" stroke-width="2.4"/><line x1="15" y1="15" x2="33" y2="15" stroke="#8a6d3b" stroke-width="2"/><line x1="15" y1="21" x2="33" y2="21" stroke="#8a6d3b" stroke-width="2"/><circle cx="31" cy="34" r="4" fill="#17181c"/></svg>',
    busticket: '<svg viewBox="0 0 48 48" fill="none"><rect x="6" y="13" width="36" height="22" rx="3" fill="#dce6d5" stroke="#476652" stroke-width="2.4"/><text x="24" y="27" text-anchor="middle" fill="#1e2d24" font-size="9.5" font-weight="700">XE 7</text></svg>'
  };
  var ITEM_NAMES = {
    filmlid: "Nắp hộp phim",
    radio: "Radio chú Bảo",
    driver: "Tua vít nhỏ",
    magnet: "Nam châm nhỏ",
    string: "Cuộn dây dù",
    magnetline: "Nam châm dây",
    screw: "Vít nắp ống",
    page3: "Trang sổ số 3",
    busticket: "Vé xe số 7"
  };
  var ITEM_DESC = {
    filmlid: "Nắp hộp phim từ rạp Lệ Thanh, mặt trong khắc địa chỉ tiệm radio Chính Phát ở Nhật Tảo.",
    radio: "Chiếc radio cassette của chú Bảo (có dấu khắc quạ nhỏ dưới đáy của ông Chính).",
    driver: "Tua vít nhỏ lấy từ hộp dụng cụ trên bàn sửa chữa, dùng mở nắp ống thông gió.",
    magnet: "Thỏi nam châm nhỏ trên bàn sửa chữa. Có thể kết hợp với Cuộn dây dù.",
    string: "Cuộn dây dù trên bàn sửa chữa. Có thể buộc vào Nam châm nhỏ.",
    magnetline: "Nam châm buộc chắc vào đầu dây dù, thả xuống ống nhựa hẹp để hút vít sắt.",
    screw: "Chiếc vít sắt giữ nắp ống thông gió vừa kéo lên từ ống nhựa hẹp.",
    page3: "Trang sổ số 3 (05/02: sổ 240 kg, cân thật 220 kg), đóng dấu quạ đen.",
    busticket: "Vé xe đò đã dùng tuyến Sài Gòn đi Cần Thơ, xe số 7 ngày 26/02."
  };
  var VAT_PHAM_IDS = { filmlid:15, radio:16, driver:17, magnet:18, string:19, magnetline:20, screw:21, page3:4, busticket:22 };
  var ROOMS = ["A","B","C","D"];
  var ROOM_NAMES = { A:"Mặt tiền và quầy tiệm", B:"Bàn sửa chữa", C:"Kho linh kiện", D:"Gác xép nhỏ" };
  var ROOM_TO_MA_PHONG = { A:8, B:9, C:10, D:7 };
  var MA_PHONG_TO_ROOM = { 8:"A", 9:"B", 10:"C", 7:"D" };
  var ENTRY_X = { A_LEFT:18, A_RIGHT:84, B_LEFT:14, B_RIGHT:84, C_LEFT:14, C_RIGHT:82, D_LEFT:14 };

  /* ================= 4 ĐOẠN THOẠI CHÍNH CHƯƠNG 3 ================= */
  var DIALOGUE_SCRIPTS = {
    "3.1": {
      title: "Đoạn thoại 3.1 · Ông Chính ở quầy tiệm",
      lines: [
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát · 54 tuổi", text:"Nắp hộp phim này là chữ của thằng Bảo, nó khắc chữ bằng đầu tua vít, nét nào cũng nghiêng qua phải. Con là cháu nó hả?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Dạ, cháu là An. Chú cháu mang radio tới đây ngày 25 tháng 02, phải không bác?" },
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát", text:"Đúng ngày đó. Sổ nhận máy của bác ghi rõ. Nó dặn bác, máy sửa xong chỉ giao cho người nhà, ai nhận thay cũng nói chưa sửa xong." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Cháu chỉ xin xem chiếc máy đó với gác xép của tiệm. Cháu không đụng máy của khách khác đâu bác." },
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát", text:"Được. Mà nhớ, máy của bác sửa, bác khắc một dấu nhỏ dưới đáy. Máy không có dấu thì không phải máy bác đã sửa, đừng mất công mở." }
      ]
    },
    "3.2": {
      title: "Đoạn thoại 3.2 · Mai ở bàn sửa chữa",
      lines: [
        { avatar:"M", speaker:"Trần Ngọc Mai", role:"Cháu ông Chính · 16 tuổi", text:"Anh An, anh vặn núm tần số hoài vậy, radio này rè là do ăng ten, không phải do núm đâu." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Anh không tìm đài. Anh tìm chỗ hết rè. Chú anh ghi trong sổ: chỗ nào hết rè, chỗ đó có tiếng người." },
        { avatar:"M", speaker:"Trần Ngọc Mai", role:"Phụ tiệm radio", text:"À, bữa chú Bảo cũng ngồi vặn y chang vậy cả buổi sáng. Chú nói nghe đài thì ai cũng nghe tiếng nhạc, còn nghe chỗ hết rè mới nghe được chuyện trong kho." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Em nhớ dai vậy là giúp anh nhiều lắm đó Mai." },
        { avatar:"M", speaker:"Trần Ngọc Mai", role:"Phụ tiệm radio", text:"Em phụ tiệm này ba năm rồi, khách nào lạ là em nhớ hết. Anh cứ làm đi, có ai lạ tới em gọi lớn lên cho anh nghe." }
      ]
    },
    "3.3": {
      title: "Đoạn thoại 3.3 · Biến cố: Lợi tới nhận radio",
      lines: [
        { avatar:"L", speaker:"Trần Văn Lợi", role:"Thủ kho ca đêm · Công ty Hòa Bình", text:"Ông Chính, tôi tới nhận chiếc radio của anh Bảo ở kho. Công ty kêu thu hồi đồ của nhân viên đã nghỉ." },
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát", text:"Máy đó chưa sửa xong cậu ơi. Tụ điện cháy, đặt hàng chưa về." },
        { avatar:"L", speaker:"Trần Văn Lợi", role:"Thủ kho ca đêm", text:"Mười ba ngày rồi mà chưa xong? Anh Bảo nghỉ phép hay nghỉ luôn mà công ty không biết?" },
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát", text:"Tôi chỉ biết sửa máy. Máy chưa xong thì chưa giao, ai tới cũng vậy." },
        { avatar:"M", speaker:"Trần Ngọc Mai", role:"Nói lớn ở quầy giữ chân Lợi", text:"Anh Lợi, tụ điện đợt này giá lên dữ lắm, anh ngồi chờ em lấy sổ giá cho coi nè." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Nói nhỏ sau kệ linh kiện", text:"Đúng như chú dặn trước cả tháng. Họ đang gom lại mọi thứ chú để lại ở ngoài. Thang trên gác bị khiêng ra quầy rồi, phải dùng cách khác lên ống thông gió!" }
      ]
    },
    "3.4": {
      title: "Đoạn thoại 3.4 · Ông Chính ở gác xép, kết chương",
      lines: [
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát · Gác xép", text:"Ống giấy này nằm trong ống thông gió từ bữa đó tới giờ. Bác không leo lên, chân bác yếu, chỉ có nó với con là leo lên đây thôi." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Trang sổ số 3, chuyến hàng ngày 05 tháng 02. Sổ ghi 240 kg, cân thật 220 kg. Kẹp theo là một vé xe đò đã dùng, xe số 7 đi Cần Thơ, ngày 26 tháng 02." },
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát", text:"Nó đi chuyến xe đêm đó thiệt. Tài xế Năm là bạn của bác, người thẳng tính, mà miệng thì kín lắm." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Vậy chương tiếp theo của cháu là bến xe trong đêm. Cháu cảm ơn bác đã giữ đúng lời dặn của chú." },
        { avatar:"C", speaker:"Ông Huỳnh Văn Chính", role:"Chủ tiệm radio Chính Phát", text:"Đi đi con. Cái radio của nó, bác giữ tiếp ở đây. Ai tới hỏi, bác vẫn nói chưa sửa xong." }
      ]
    }
  };

  /* ================= STATE ================= */
  var S = {
    room:"A", started:false, startTime:0, ended:false,
    clockMin:840, /* 14:00 = 840, 16:20 = 980 */
    loiEvent:false, nhanhPhu:false, overtimeDone:false,
    p31Done:false, p32Done:false, p33Done:false, p34Done:false,
    p35Done:false, p36Done:false, p37Done:false, p38Done:false,
    gotTools:false,
    talk31:false, talk32:false, talk33:false, talk34:false,
    hintsUsed:0, sound:true
  };
  var inv = [];
  var selected = null;
  var maLuu = null;

  /* ================= DOM ================= */
  function $(id){ return document.getElementById(id); }
  var dialogueEl = $("dialogueText"), toastEl = $("toast");

  /* ================= ĐỒNG HỒ CHƯƠNG 3 ================= */
  function fmtClock(m){
    var hh = Math.floor(m / 60), mm = m % 60;
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }
  function renderClock(){
    var el = $("gameClock");
    if(!el) return;
    el.textContent = fmtClock(S.clockMin) + " / 16:20";
    el.classList.toggle("warn", S.clockMin >= 950 || S.loiEvent);
  }
  function tickClock(mins){
    S.clockMin += mins;
    if(S.clockMin >= 980 && !S.nhanhPhu && !S.p38Done){
      S.nhanhPhu = true;
      toast("Đã 16:20: ông Chính phải đi giao máy! Mở nhánh phụ đi cùng ông rồi quay lại lúc 17:00.");
    }
    renderClock();
  }

  /* ================= NHÂN VẬT: DI CHUYỂN + CẦM ĐỒ ================= */
  var playerEl = $("player"), heldEl = $("heldItem"), markerEl = $("clickMarker"), ringEl = $("targetRing"), shellEl = $("sceneShell");
  var playerX = 24, playerY = 93, targetX = 24, targetY = 93;
  var isWalking = false, pendingAction = null, keyDir = 0;
  function playerScale(){ return 0.86 + Math.max(0, Math.min(1, (playerY - 84) / 13)) * 0.26; }
  function paintPlayer(){
    playerEl.style.left = playerX + "%";
    playerEl.style.top = playerY + "%";
    playerEl.style.transform = "translate(-50%,-100%) scale(" + playerScale().toFixed(3) + ")";
    playerEl.style.zIndex = playerY > 90 ? 7 : 6;
  }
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
  function walkTo(x, y, after){
    var domX = parseFloat(playerEl.style.left), domY = parseFloat(playerEl.style.top);
    if(!isNaN(domX)) playerX = domX;
    if(!isNaN(domY)) playerY = domY;
    targetX = Math.max(6, Math.min(94, x));
    targetY = Math.max(84, Math.min(97, y == null ? 93 : y));
    pendingAction = after || null;
    if((after && Math.abs(targetX - playerX) < 14) || (Math.abs(targetX - playerX) < 1.8 && Math.abs(targetY - playerY) < 1.8)){
      isWalking = false; playerEl.classList.remove("walking");
      if(pendingAction){ var fn = pendingAction; pendingAction = null; fn(); }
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
        pendingAction = null;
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
          if(pendingAction){ var fn = pendingAction; pendingAction = null; fn(); }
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
  function sndKnock(){ tone(165, 0.09, "triangle", 0.12); tone(95, 0.08, "sine", 0.09, 0.01); }
  function sndPickup(){ tone(520, 0.1, "sine", 0.07); tone(780, 0.14, "sine", 0.07, 0.08); }
  function sndSolved(){ [440, 554, 659, 880].forEach(function(f, i){ tone(f, 0.2, "triangle", 0.07, i * 0.075); }); }
  function sndWrong(){ tone(190, 0.14, "sawtooth", 0.06); tone(150, 0.18, "sawtooth", 0.05, 0.11); }

  /* ================= HIỂN THỊ & MỤC TIÊU ================= */
  function say(text, who){
    dialogueEl.innerHTML = '<span class="who">' + (who || "An:") + '</span> ' + text;
  }
  function setObjective(t){ $("objectiveText").textContent = t; }
  function solvedCount(){
    return (S.p31Done?1:0)+(S.p32Done?1:0)+(S.p33Done?1:0)+(S.p34Done?1:0)+
           (S.p35Done?1:0)+(S.p36Done?1:0)+(S.p37Done?1:0)+(S.p38Done?1:0);
  }
  function updateObjective(){
    var n = solvedCount(), p = "[" + n + "/8] ";
    if(!S.p31Done) setObjective(p + "Gõ cửa tiệm Chính Phát theo nhịp riêng chú Bảo (hai tiếng, nghỉ, ba tiếng).");
    else if(!S.p32Done) setObjective(p + "Xem Sổ nhận máy trên quầy và đối chiếu giờ nhận máy ngày 25/02 với ông Chính.");
    else if(!has("radio")) setObjective(p + "Vào Kho linh kiện, lật đáy 2 chiếc radio chọn đúng chiếc có dấu khắc quạ nhỏ.");
    else if(!S.p33Done) setObjective(p + "Mang Radio chú Bảo ra Bàn sửa chữa, vặn núm tần số tới khoảng hết rè.");
    else if(!S.p34Done) setObjective(p + "Lắp đúng tụ điện 3 chân (chân giữa dài hơn) vào mạch radio trên Bàn sửa chữa.");
    else if(!S.p35Done) setObjective(p + "Nghe cuộn băng cân hàng trong radio và ghi lại con số cân ở giữa.");
    else if(!S.p36Done) setObjective(p + "Lấy Nam châm + Dây dù ở Bàn sửa chữa, ghép lại rồi kéo chiếc vít trong ống hẹp ở Kho.");
    else if(!S.p37Done) setObjective(p + "Lên Gác xép nhỏ, xếp 4 thùng đồ cũ từ to tới nhỏ thành bậc thang tới ống thông gió.");
    else if(!S.p38Done) setObjective(p + "Dùng Tua vít + Vít mở nắp ống thông gió, quay quạt tay đều đẩy ống giấy ra.");
    else setObjective("[8/8] Hoàn thành Chương 3: đã có Trang sổ số 3 và Vé xe đò số 7!");
  }
  var toastTimer = null;
  function toast(msg){
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2900);
  }
  function pulseItem(id){
    var el = document.querySelector('#inventory .slot[data-item="' + id + '"]');
    if(!el) return;
    el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse");
  }

  /* ================= TÚI ĐỒ & KẾT HỢP VẬT PHẨM ================= */
  function has(id){ return inv.indexOf(id) >= 0; }
  function removeItem(id){
    var idx = inv.indexOf(id);
    if(idx >= 0) inv.splice(idx, 1);
    if(selected === id) selected = null;
  }
  function give(id, quiet){
    if(has(id)) return;
    inv.push(id); renderInv();
    if(!quiet){ sndPickup(); toast("Nhặt được: " + ITEM_NAMES[id]); }
    if(VAT_PHAM_IDS[id] && window.QD){
      QD.pickup(VAT_PHAM_IDS[id]).then(qdRefreshServerInv).catch(function(){});
    }
  }
  function updateCombineBtn(){
    var btn = $("btnCombine");
    if(!btn) return;
    btn.classList.toggle("show", has("magnet") && has("string") && !has("magnetline"));
  }
  $("btnCombine").addEventListener("click", function(){
    if(isWalking || keyDir !== 0){
      toast("An phải đứng yên mới kết hợp được hai vật phẩm!");
      return;
    }
    if(has("magnet") && has("string")){
      removeItem("magnet");
      removeItem("string");
      give("magnetline");
      selected = "magnetline";
      renderInv();
      say("An buộc chắc thỏi nam châm nhỏ vào đầu dây dù! Giờ có thể thả xuống ống nhựa hẹp trong kho.");
      toast("Đã kết hợp: Nam châm buộc dây!");
    }
  });
  function renderInv(){
    var box = $("inventory"); box.innerHTML = "";
    updateCombineBtn();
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
        /* Hỗ trợ bấm chọn trực tiếp Nam châm <-> Dây dù để ghép */
        if((selected === "magnet" && id === "string") || (selected === "string" && id === "magnet")){
          $("btnCombine").click();
          return;
        }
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

  /* ================= VISUAL NOVEL DIALOGUE BOX ================= */
  var VN_PORTRAITS = {
    A: '<svg viewBox="0 0 68 68"><rect width="68" height="68" fill="#1b1f22"/><path d="M12 68 L18 46 Q34 40 50 46 L56 68 Z" fill="#1e2226"/><path d="M26 45 L34 59 L42 45 Z" fill="#e4dcc8"/><path d="M32 47 L36 47 L36.5 58 L34 61 L31.5 58 Z" fill="#7d2220"/><ellipse cx="34" cy="28" rx="13" ry="16" fill="#e2d5be" stroke="#1d1a16" stroke-width="1.5"/><path d="M21 25 C20 12 27 8 35 9 C44 9 48 14 47 25 C43 19 37 17 31 18 C26 19 23 22 21 25 Z" fill="#161513"/><circle cx="29" cy="28" r="2" fill="#131211"/><circle cx="39" cy="28" r="2" fill="#131211"/><path d="M30 37 Q34 36.2 38 37" stroke="#6b4e3d" stroke-width="1.5" fill="none"/></svg>',
    C: '<svg viewBox="0 0 68 68"><rect width="68" height="68" fill="#1f2526"/><path d="M10 68 L16 46 Q34 40 52 46 L58 68 Z" fill="#4f6166"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="#dfd0b8" stroke="#1e1a15" stroke-width="1.5"/><path d="M20 24 Q22 10 34 9 Q46 10 48 24 Q41 17 27 17 Z" fill="#2c2a28"/><rect x="23" y="23" width="9" height="7" rx="1.5" fill="none" stroke="#24211e" stroke-width="1.4"/><rect x="36" y="23" width="9" height="7" rx="1.5" fill="none" stroke="#24211e" stroke-width="1.4"/><line x1="32" y1="26.5" x2="36" y2="26.5" stroke="#24211e" stroke-width="1.3"/><circle cx="27.5" cy="26.5" r="1.5" fill="#141312"/><circle cx="40.5" cy="26.5" r="1.5" fill="#141312"/><path d="M29 37 Q34 36 39 37" stroke="#5e4b3c" stroke-width="1.5" fill="none"/></svg>',
    M: '<svg viewBox="0 0 68 68"><rect width="68" height="68" fill="#22211d"/><path d="M12 68 L18 46 Q34 42 50 46 L56 68 Z" fill="#dfd9cb"/><path d="M44 26 Q56 34 52 50" stroke="#181614" stroke-width="8" stroke-linecap="round" fill="none"/><ellipse cx="34" cy="28" rx="12.5" ry="15" fill="#e5d6be" stroke="#1f1b16" stroke-width="1.5"/><path d="M21 25 Q22 11 34 11 Q46 11 47 25 Q40 18 28 18 Z" fill="#181614"/><circle cx="29.5" cy="28" r="1.9" fill="#151412"/><circle cx="38.5" cy="28" r="1.9" fill="#151412"/><path d="M30 36 Q34 38 38 36" stroke="#7d4a40" stroke-width="1.5" fill="none"/></svg>',
    L: '<svg viewBox="0 0 68 68"><rect width="68" height="68" fill="#261818"/><path d="M10 68 L16 45 Q34 39 52 45 L58 68 Z" fill="#2d2626"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="#d4c0a5" stroke="#1c1614" stroke-width="1.5"/><path d="M20 23 Q23 10 34 10 Q45 10 48 23 Q40 16 28 16 Z" fill="#1a1716"/><line x1="25" y1="24" x2="32" y2="26" stroke="#1c1614" stroke-width="1.8"/><line x1="43" y1="24" x2="36" y2="26" stroke="#1c1614" stroke-width="1.8"/><circle cx="28.5" cy="28.5" r="2" fill="#141211"/><circle cx="39.5" cy="28.5" r="2" fill="#141211"/><path d="M29 38 Q34 36 39 38" stroke="#5c3d32" stroke-width="1.6" fill="none"/></svg>'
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
    $("chatSpeaker").textContent = "Cuốn sổ bìa đen · Chương 3";
    $("chatRole").textContent = "Tiệm radio Chính Phát · Tiến độ " + solvedCount() + "/8 câu đố";
    $("chatBody").textContent = "Ghi chép manh mối đã xác nhận và các đoạn hội thoại tại tiệm Chính Phát:";
    $("chatNext").style.display = "none";
    var box = $("chatChoices"); box.innerHTML = "";
    var clues = [];
    clues.push("Bìa trong sổ bìa đen: 'Gõ như hồi gõ cửa phòng trọ: hai tiếng, nghỉ, ba tiếng.'");
    if(S.p31Done) clues.push("Ông Chính nhận ra nhịp gõ của chú Bảo và dặn: máy đã sửa luôn có dấu khắc nhỏ dưới đáy.");
    if(S.p32Done) clues.push("Sổ nhận máy ngày 25/02 ghi giờ nhận 08:30 sáng (đủ thời gian chú Bảo leo lên gác xép).");
    if(S.p33Done) clues.push("Chỗ hết rè trên radio: 'Trang ba nằm trên đầu, nơi gió đi qua' -> ống thông gió gác xép.");
    if(S.p34Done) clues.push("Đã lắp đúng tụ điện 3 chân (chân giữa dài hơn) giúp radio chạy ổn định.");
    if(S.p35Done) clues.push("Băng cân hàng (Đã biết): 221, 219, 220 kg -> số cân thật chuyến 05/02 là 220 kg.");
    if(S.loiEvent) clues.push("Trần Văn Lợi tới đòi thu hồi radio, bị ông Chính từ chối và Mai giữ chân ở quầy.");
    if(S.p36Done) clues.push("Đã buộc nam châm vào dây dù kéo được chiếc vít sắt từ ống nhựa hẹp.");
    if(S.p38Done) clues.push("Trang sổ số 3 (220 kg) + Vé xe đò số 7 đi Cần Thơ ngày 26/02.");
    var clueDiv = document.createElement("div");
    clueDiv.className = "vn-clues";
    clueDiv.innerHTML = clues.map(function(c){ return "<div>• " + c + "</div>"; }).join("");
    box.appendChild(clueDiv);

    [
      { k:"3.1", ok:S.talk31, label:"3.1 · Ông Chính ở quầy tiệm (đầu chương)" },
      { k:"3.2", ok:S.talk32, label:"3.2 · Mai ở bàn sửa chữa" },
      { k:"3.3", ok:S.talk33, label:"3.3 · Biến cố: Lợi tới đòi nhận radio" },
      { k:"3.4", ok:S.talk34, label:"3.4 · Ông Chính ở gác xép (kết chương)" }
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
    var sign = $("shopLockedSign");
    if(sign) sign.style.display = S.p31Done ? "none" : "block";
    var br = $("benchRadioArt");
    if(br) br.style.opacity = has("radio") ? "1" : "0.32";
    var bc = $("benchCraftItems");
    if(bc) bc.style.display = S.gotTools ? "none" : "block";
    var sg = $("screwGlint");
    if(sg) sg.style.display = S.p36Done ? "none" : "block";
    var lb = $("looseBoxes"), sb = $("stackedBoxes");
    if(lb) lb.style.display = S.p37Done ? "none" : "block";
    if(sb) sb.style.display = S.p37Done ? "block" : "none";
    var vc = $("ventCover");
    if(vc) vc.setAttribute("fill", S.p38Done ? "#16181a" : "#3a4045");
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

  /* ================= 8 CÂU ĐỐ CHƯƠNG 3 ================= */

  /* Câu 3.1: Gõ cửa theo nhịp riêng của chú Bảo (2 tiếng, nghỉ, 3 tiếng) */
  function openPuzzle31(){
    if(S.p31Done){
      say("Cửa tiệm Chính Phát đã mở, ông Chính đang chờ ở quầy gỗ.");
      return;
    }
    var seq = [];
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.1: Gõ cửa theo nhịp riêng chú Bảo</h2>' +
      '<p class="sub">Sổ bìa đen ghi: <i>"Gõ như hồi gõ cửa phòng trọ: <b>hai tiếng, nghỉ, ba tiếng</b>."</i></p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Cửa sắt tiệm Chính Phát</span>' +
          '<svg viewBox="0 0 240 190" style="width:100%;max-width:236px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_31_wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#684932"/><stop offset="100%" stop-color="#382417"/></linearGradient>' +
              '<linearGradient id="c3p_31_glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2cf84"/><stop offset="100%" stop-color="#75684f"/></linearGradient>' +
              '<linearGradient id="c3p_31_brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5dc97"/><stop offset="100%" stop-color="#8a682c"/></linearGradient>' +
            '</defs>' +
            '<rect x="4" y="4" width="232" height="182" rx="8" fill="#181410" stroke="#3a2d22" stroke-width="1.5"/>' +
            '<rect x="52" y="14" width="136" height="142" rx="4" fill="url(#c3p_31_wood)" stroke="#1d140e" stroke-width="2.2"/>' +
            '<rect x="64" y="24" width="112" height="72" rx="2" fill="url(#c3p_31_glass)" stroke="#1d140e" stroke-width="1.8"/>' +
            '<polygon points="66,26 98,26 66,80" fill="#fff6d6" opacity=".25"/>' +
            '<g stroke="#221e1a" stroke-width="2" stroke-linecap="round">' +
              '<line x1="92" y1="24" x2="92" y2="96"/><line x1="120" y1="24" x2="120" y2="96"/><line x1="148" y1="24" x2="148" y2="96"/>' +
              '<line x1="64" y1="60" x2="176" y2="60"/>' +
              '<line x1="64" y1="36" x2="176" y2="84" stroke-width="1.3" opacity=".75"/>' +
              '<line x1="176" y1="36" x2="64" y2="84" stroke-width="1.3" opacity=".75"/>' +
            '</g>' +
            '<g id="p31Bell">' +
              '<line x1="120" y1="14" x2="120" y2="26" stroke="#cfa95c" stroke-width="2"/>' +
              '<path d="M110 26 Q120 21 130 26 L134 38 H106 Z" fill="url(#c3p_31_brass)" stroke="#2b1e14" stroke-width="1.5"/>' +
              '<circle cx="120" cy="40" r="2.5" fill="#7d5f28"/>' +
            '</g>' +
            '<rect x="64" y="104" width="112" height="44" rx="2" fill="#463021" stroke="#1d140e" stroke-width="1.6"/>' +
            '<circle id="p31Ripple" cx="120" cy="126" r="10" fill="none" stroke="#f5dc97" stroke-width="2" opacity="0"/>' +
            '<text x="120" y="129" text-anchor="middle" fill="#f0d9a8" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">KHÓA TRONG</text>' +
            '<g id="p31Dots">' +
              '<circle cx="48" cy="171" r="6" fill="#231e19" stroke="#5e5242" stroke-width="1.4"/>' +
              '<circle cx="77" cy="171" r="6" fill="#231e19" stroke="#5e5242" stroke-width="1.4"/>' +
              '<circle cx="106" cy="171" r="6" fill="#231e19" stroke="#5e5242" stroke-width="1.4"/>' +
              '<circle cx="135" cy="171" r="6" fill="#231e19" stroke="#5e5242" stroke-width="1.4"/>' +
              '<circle cx="164" cy="171" r="6" fill="#231e19" stroke="#5e5242" stroke-width="1.4"/>' +
              '<circle cx="193" cy="171" r="6" fill="#231e19" stroke="#5e5242" stroke-width="1.4"/>' +
            '</g>' +
          '</svg>' +
          '<p class="sub">Gõ đủ 6 nhịp theo đúng dấu hiệu</p>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Ghi nhịp gõ</span>' +
          '<div id="p31Display" style="font-size:1rem;letter-spacing:.08em;min-height:28px;color:#f5d88e;font-weight:700;text-align:center">(Chưa gõ)</div>' +
          '<div class="mg-row" style="margin:4px 0">' +
            '<button class="btn" id="p31Knock" type="button" style="margin-top:0;padding:8px 14px">✊ Gõ cửa</button>' +
            '<button class="btn ghost" id="p31Pause" type="button" style="margin-top:0;padding:8px 12px">⏸ Nghỉ 1 nhịp</button>' +
            '<button class="btn ghost" id="p31Reset" type="button" style="margin-top:0;padding:8px 12px">Làm lại</button>' +
          '</div>' +
          '<p id="p31Msg" class="sub">Bấm đúng trình tự rồi nhấn Gửi nhịp gõ.</p>' +
          '<button class="btn" id="p31Check" type="button" style="margin-top:4px;width:100%">Gửi nhịp gõ</button>' +
        '</div>' +
      '</div>'
    );
    function renderSeq(){
      $("p31Display").textContent = seq.length ? seq.map(function(x){ return x === "K" ? "Cốc" : "[Nghỉ]"; }).join(" · ") : "(Chưa gõ)";
      var dots = $("p31Dots").querySelectorAll("circle");
      for(var i = 0; i < dots.length; i++){
        if(i < seq.length){
          dots[i].setAttribute("fill", seq[i] === "K" ? "#f5c96b" : "#4b6b62");
          dots[i].setAttribute("stroke", seq[i] === "K" ? "#fff2c2" : "#7fd4a3");
        } else {
          dots[i].setAttribute("fill", "#231e19");
          dots[i].setAttribute("stroke", "#5e5242");
        }
      }
    }
    $("p31Knock").addEventListener("click", function(){
      if(seq.length < 6){
        sndKnock(); seq.push("K"); renderSeq();
        var rp = $("p31Ripple");
        if(rp){ rp.setAttribute("opacity", "0.85"); setTimeout(function(){ if(rp) rp.setAttribute("opacity", "0"); }, 180); }
      }
    });
    $("p31Pause").addEventListener("click", function(){ if(seq.length < 6){ sndClick(); seq.push("P"); renderSeq(); } });
    $("p31Reset").addEventListener("click", function(){ sndClick(); seq = []; renderSeq(); });
    $("p31Check").addEventListener("click", function(){
      if(seq.join("") === "KKPKKK"){
        S.p31Done = true;
        S.talk31 = true;
        tickClock(10);
        sndSolved();
        syncSceneVisuals();
        serverSolve(11, "2-nghi-3", function(){
          closeModal();
          say("Cửa tiệm bật mở! Ông Chính nhận ra đúng nhịp gõ của chú Bảo.");
          toast("Giải xong Câu 3.1 · Ông Chính mở cửa tiệm");
          playDialogue("3.1");
        });
      } else {
        sndWrong(); tickClock(5); seq = []; renderSeq();
        $("p31Msg").textContent = "Bên trong không trả lời! Nhớ đúng nhịp: Gõ, Gõ, Nghỉ, Gõ, Gõ, Gõ (+5 phút).";
      }
    });
  }

  /* Câu 3.2: Đối chiếu sổ nhận máy ngày 25/02 (08:30 sáng vs lời kể buổi chiều) */
  function openPuzzle32(){
    if(S.p32Done){
      say("Ông Chính đã xác nhận chú Bảo tới từ 08:30 sáng 25/02 và mở đường vào Bàn sửa chữa, Kho và Gác xép.");
      return;
    }
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.2: Đối chiếu Sổ nhận máy ngày 25/02</h2>' +
      '<p class="sub">Ông Chính kể miệng là chú Bảo tới vào <b>buổi chiều</b>. Hãy đối chiếu với trang sổ nhận máy.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Sổ nhận máy · Bọc vải xanh</span>' +
          '<svg viewBox="0 0 250 185" style="width:100%;max-width:248px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_32_paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3ead2"/><stop offset="100%" stop-color="#dfd1ad"/></linearGradient>' +
              '<linearGradient id="c3p_32_cover" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2e5243"/><stop offset="100%" stop-color="#1b3329"/></linearGradient>' +
            '</defs>' +
            '<rect x="6" y="10" width="238" height="168" rx="6" fill="url(#c3p_32_cover)" stroke="#111f19" stroke-width="2"/>' +
            '<rect x="14" y="16" width="222" height="154" rx="3" fill="url(#c3p_32_paper)" stroke="#8a7450" stroke-width="1.4"/>' +
            '<line x1="22" y1="42" x2="228" y2="42" stroke="#b83b36" stroke-width="1.2" opacity=".7"/>' +
            '<g stroke="#9e8c6a" stroke-width=".9" opacity=".6">' +
              '<line x1="22" y1="66" x2="228" y2="66"/><line x1="22" y1="90" x2="228" y2="90"/>' +
              '<line x1="22" y1="114" x2="228" y2="114"/><line x1="22" y1="138" x2="228" y2="138"/>' +
            '</g>' +
            '<text x="125" y="34" text-anchor="middle" fill="#2b2116" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800">SỔ NHẬN MÁY · 25/02/1998</text>' +
            '<text x="24" y="60" fill="#2d241b" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">Khách: Đặng Quốc Bảo</text>' +
            '<text x="24" y="84" fill="#2d241b" font-family="Be Vietnam Pro, sans-serif" font-size="9.5">Máy: Radio cassette (rè tiếng)</text>' +
            '<text x="24" y="108" fill="#2d241b" font-family="Be Vietnam Pro, sans-serif" font-size="9.5">Ghi chú: Chỉ giao người nhà</text>' +
            '<rect x="22" y="120" width="196" height="24" rx="4" fill="#cfa95c" fill-opacity=".28" stroke="#9c2b27" stroke-width="1.4" stroke-dasharray="4 2"/>' +
            '<text x="30" y="135" fill="#7d1f1c" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">GIỜ NHẬN MÁY: 08:30 SÁNG</text>' +
            '<ellipse cx="212" cy="154" rx="14" ry="6" fill="#233245" opacity=".18"/>' +
            '<text x="24" y="160" fill="#6b5c42" font-family="Be Vietnam Pro, sans-serif" font-size="8.2">Vết mực xanh ở mép trang</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Chọn chi tiết hỏi lại ông Chính</span>' +
          '<div class="vn-choices" id="p32Choices" style="width:100%;max-height:none">' +
            '<button class="chat-choice" type="button" data-v="name">1. Hỏi lại tên khách hàng trên sổ có đúng là Đặng Quốc Bảo không</button>' +
            '<button class="chat-choice" type="button" data-v="0830">2. Chỉ vào vết mực 08:30 sáng: chú tới từ sáng sớm nên có cả buổi sáng lên gác xép</button>' +
            '<button class="chat-choice" type="button" data-v="re">3. Hỏi lại tình trạng radio bị rè tiếng hay hỏng loa</button>' +
          '</div>' +
          '<p id="p32Msg" class="sub">Chọn sai chi tiết đối chiếu, đồng hồ nhảy thêm 5 phút.</p>' +
        '</div>' +
      '</div>'
    );
    $("p32Choices").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.v === "0830"){
          S.p32Done = true;
          tickClock(10);
          sndSolved();
          serverSolve(12, "08:30", function(){
            closeModal();
            say("Ông Chính xem lại sổ rồi gật đầu: 'Đúng rồi, nó tới từ 08 giờ 30 sáng, ở lại gần hết buổi sáng!' Bác mở cửa vải cho An vào trong và lên gác xép.");
            toast("Giải xong Câu 3.2 · Mở Bàn sửa chữa, Kho & Gác xép");
          });
        } else {
          sndWrong(); tickClock(5);
          $("p32Msg").textContent = "Chi tiết đó không mâu thuẫn với lời kể của ông Chính! Hãy nhìn kỹ giờ nhận máy (+5 phút).";
        }
      });
    });
  }

  /* Chọn đúng Radio chú Bảo trong Kho (phân biệt manh mối giả) */
  function openRadioShelf(){
    if(has("radio")){
      say("Bạn đã lấy đúng chiếc Radio của chú Bảo (có dấu khắc quạ dưới đáy). Chiếc còn lại là của khách thường.");
      return;
    }
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Hai chiếc radio cassette giống hệt nhau</h2>' +
      '<p class="sub">Nhớ lời ông Chính dặn: <i>"Máy của bác sửa, bác khắc một dấu nhỏ dưới đáy."</i></p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Kiểm tra mặt đáy vỏ máy</span>' +
          '<svg viewBox="0 0 240 165" style="width:100%;max-width:236px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_rad_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#353840"/><stop offset="100%" stop-color="#1a1c21"/></linearGradient>' +
            '</defs>' +
            '<ellipse cx="120" cy="148" rx="92" ry="8" fill="#000" opacity=".36"/>' +
            '<rect x="24" y="24" width="192" height="114" rx="10" fill="url(#c3p_rad_body)" stroke="#5c626d" stroke-width="2"/>' +
            '<rect x="34" y="34" width="172" height="94" rx="6" fill="#202228" stroke="#3c4048" stroke-width="1.4"/>' +
            '<circle cx="44" cy="44" r="4" fill="#141518" stroke="#6c727c" stroke-width="1.2"/>' +
            '<circle cx="196" cy="44" r="4" fill="#141518" stroke="#6c727c" stroke-width="1.2"/>' +
            '<circle cx="44" cy="118" r="4" fill="#141518" stroke="#6c727c" stroke-width="1.2"/>' +
            '<circle cx="196" cy="118" r="4" fill="#141518" stroke="#6c727c" stroke-width="1.2"/>' +
            '<rect x="64" y="42" width="112" height="22" rx="3" fill="#2a2d34" stroke="#474c56" stroke-width="1.2"/>' +
            '<text x="120" y="56" text-anchor="middle" fill="#8f96a2" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">CASSETTE · DC 6V</text>' +
            '<g id="radBottomArt">' +
              '<text x="120" y="98" text-anchor="middle" fill="#8f96a2" font-family="Be Vietnam Pro, sans-serif" font-size="10">Chọn Radio A hoặc B để lật đáy</text>' +
            '</g>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Lựa chọn trên kệ kho</span>' +
          '<div class="mg-row" style="margin:2px 0;width:100%">' +
            '<button class="mg-pill" id="chkRadA" type="button" style="flex:1">Lật đáy Radio A (trước)</button>' +
            '<button class="mg-pill" id="chkRadB" type="button" style="flex:1">Lật đáy Radio B (sau)</button>' +
          '</div>' +
          '<div class="mg-box" id="radInspect" style="width:100%;margin:4px 0;font-size:.86rem">Chọn một chiếc radio để kiểm tra mặt dưới vỏ máy.</div>' +
        '</div>' +
      '</div>'
    );
    $("chkRadA").addEventListener("click", function(){
      sndWrong(); tickClock(5);
      $("radBottomArt").innerHTML = '<text x="120" y="96" text-anchor="middle" fill="#9ea6ad" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700">MẶT ĐÁY TRƠN NHẴN</text><text x="120" y="112" text-anchor="middle" fill="#e06c64" font-family="Be Vietnam Pro, sans-serif" font-size="8.5">Không có dấu khắc của ông Chính</text>';
      $("radInspect").innerHTML = '<b>Radio A (phía trước):</b> Mặt đáy trơn nhẵn, <b>không có dấu khắc</b>. Đây là máy của khách thường! (Mất 5 phút kiểm tra nhầm).';
    });
    $("chkRadB").addEventListener("click", function(){
      sndPickup();
      $("radBottomArt").innerHTML =
        '<circle cx="120" cy="96" r="22" fill="#cfa95c" fill-opacity=".14" stroke="#cfa95c" stroke-width="1.4" stroke-dasharray="3 2"/>' +
        '<path d="M107 100 Q114 86 126 88 L134 91 L126 95 Q122 104 110 105 Z" fill="#f5dc97" stroke="#6b5222" stroke-width="1.2"/>' +
        '<circle cx="124" cy="91" r="1.4" fill="#181512"/>' +
        '<text x="120" y="124" text-anchor="middle" fill="#f5dc97" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="800">DẤU KHẮC QUẠ NHỎ</text>';
      $("radInspect").innerHTML = '<b>Radio B (phía sau):</b> Dưới đáy vỏ có <b style="color:#f5d88e">dấu khắc hình con quạ nhỏ</b> của ông Chính! Đúng chiếc radio chú Bảo mang tới sửa.<br/><button class="btn" id="takeRadB" type="button" style="width:100%;margin-top:8px">Mang Radio chú Bảo ra Bàn sửa chữa</button>';
      $("takeRadB").addEventListener("click", function(){
        give("radio");
        syncSceneVisuals();
        updateObjective();
        closeModal();
        say("Đã lấy đúng chiếc Radio của chú Bảo! Mang ra Bàn sửa chữa cắm điện và vặn núm tần số.");
      });
    });
  }

  /* Câu 3.3: Vặn núm tần số tới chỗ hết rè (gần cuối dải 82-90 MHz) */
  function openPuzzle33(){
    var val = 20;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.3: Vặn núm tần số tới chỗ hết rè</h2>' +
      '<p class="sub">Trượt núm tần số tìm khoảng tiếng rè nhỏ nhất (không phải đài phát thanh) và giữ đúng chỗ đó.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Mặt số Radio Cassette 1998</span>' +
          '<svg viewBox="0 0 250 165" style="width:100%;max-width:248px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_33_case" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#363a42"/><stop offset="100%" stop-color="#191b20"/></linearGradient>' +
              '<linearGradient id="c3p_33_dial" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b2f1c"/><stop offset="50%" stop-color="#292014"/><stop offset="100%" stop-color="#1c160e"/></linearGradient>' +
              '<linearGradient id="c3p_33_brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5dc97"/><stop offset="100%" stop-color="#8a682c"/></linearGradient>' +
            '</defs>' +
            '<rect x="6" y="8" width="238" height="150" rx="10" fill="url(#c3p_33_case)" stroke="#5c626d" stroke-width="2"/>' +
            '<rect x="18" y="20" width="214" height="58" rx="4" fill="url(#c3p_33_dial)" stroke="#cfa95c" stroke-width="1.6"/>' +
            '<g stroke="#d9b26f" stroke-width="1.2" opacity=".75">' +
              '<line x1="30" y1="54" x2="220" y2="54"/>' +
              '<line x1="30" y1="46" x2="30" y2="54"/><line x1="68" y1="48" x2="68" y2="54"/>' +
              '<line x1="106" y1="46" x2="106" y2="54"/><line x1="144" y1="48" x2="144" y2="54"/>' +
              '<line x1="182" y1="46" x2="182" y2="54"/><line x1="220" y1="46" x2="220" y2="54"/>' +
            '</g>' +
            '<g fill="#f0d9a8" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" text-anchor="middle">' +
              '<text x="30" y="38">10</text><text x="68" y="38">30</text><text x="106" y="38">50</text><text x="144" y="38">70</text><text x="182" y="38">85</text><text x="220" y="38">100</text>' +
            '</g>' +
            '<line id="p33NeedleLine" x1="51" y1="22" x2="51" y2="76" stroke="#e04338" stroke-width="2.6" stroke-linecap="round"/>' +
            '<!-- Sóng tín hiệu & núm xoay đồng -->' +
            '<rect x="18" y="88" width="144" height="56" rx="4" fill="#131618" stroke="#3e444c" stroke-width="1.4"/>' +
            '<path id="p33Wave" d="M24 116 L34 100 L44 132 L54 98 L64 134 L74 102 L84 130 L94 100 L104 132 L114 102 L124 130 L134 99 L144 131 L156 116" stroke="#d9b26f" stroke-width="2" fill="none" stroke-linejoin="round"/>' +
            '<g id="p33Knob" transform="translate(200, 116)">' +
              '<circle cx="0" cy="0" r="24" fill="#23262c" stroke="url(#c3p_33_brass)" stroke-width="2.4"/>' +
              '<circle cx="0" cy="0" r="16" fill="#2e323a" stroke="#4f5560" stroke-width="1.2"/>' +
              '<line x1="0" y1="-15" x2="0" y2="-4" stroke="#f5dc97" stroke-width="3" stroke-linecap="round"/>' +
            '</g>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Dò tần số FM/AM</span>' +
          '<div id="p33Freq" style="font-family:JetBrains Mono,monospace;font-size:1.35rem;font-weight:800;color:#f5d88e">20.0 MHz</div>' +
          '<input class="freq-slider" id="p33Slider" type="range" min="10" max="100" value="20" style="margin:4px 0" />' +
          '<div id="p33Noise" class="sub" style="min-height:44px">Tiếng rè: ██████████ (rất to)</div>' +
          '<button class="btn" id="p33Lock" type="button" style="width:100%;margin-top:4px">Giữ nguyên tần số này</button>' +
        '</div>' +
      '</div>'
    );
    var sl = $("p33Slider");
    function updateTunerVisual(v){
      var x = 30 + ((v - 10) / 90) * 190;
      var nl = $("p33NeedleLine");
      if(nl){ nl.setAttribute("x1", x.toFixed(1)); nl.setAttribute("x2", x.toFixed(1)); }
      var kn = $("p33Knob");
      if(kn) kn.setAttribute("transform", "translate(200, 116) rotate(" + ((v - 10) * 2.8) + ")");
      var wv = $("p33Wave");
      var dist = Math.abs(v - 86);
      if(wv){
        if(dist <= 4){
          wv.setAttribute("d", "M24 116 Q40 106 56 116 T88 116 T120 116 T156 116");
          wv.setAttribute("stroke", "#7fd4a3");
        } else if(dist <= 15){
          wv.setAttribute("d", "M24 116 L38 108 L52 124 L66 108 L80 123 L94 109 L108 123 L122 108 L136 122 L156 116");
          wv.setAttribute("stroke", "#f5c96b");
        } else {
          wv.setAttribute("d", "M24 116 L34 100 L44 132 L54 98 L64 134 L74 102 L84 130 L94 100 L104 132 L114 102 L124 130 L134 99 L144 131 L156 116");
          wv.setAttribute("stroke", "#d9b26f");
        }
      }
    }
    sl.addEventListener("input", function(){
      val = parseInt(sl.value, 10);
      $("p33Freq").textContent = val + ".0 MHz";
      updateTunerVisual(val);
      var dist = Math.abs(val - 86);
      if(dist <= 4){
        tone(540, 0.05, "sine", 0.04);
        $("p33Noise").innerHTML = '<span style="color:#7fd4a3">Tiếng rè nhỏ hẳn! Nghe rõ giọng chú Bảo: "Trang ba nằm trên đầu, nơi gió đi qua..."</span>';
      } else if(dist <= 15){
        tone(240, 0.04, "sawtooth", 0.02);
        $("p33Noise").textContent = "Tiếng rè nhỏ dần... ████ (gần đúng rồi!)";
      } else {
        tone(140 + Math.random() * 50, 0.04, "sawtooth", 0.02);
        $("p33Noise").textContent = "Tiếng rè: ██████████ (rất to)";
      }
    });
    $("p33Lock").addEventListener("click", function(){
      if(Math.abs(val - 86) <= 4){
        S.p33Done = true;
        S.talk32 = true;
        tickClock(10);
        sndSolved();
        give("driver");
        serverSolve(24, "het re", function(){
          closeModal();
          say("Giọng chú Bảo vang rõ từ radio: 'Trang ba nằm trên đầu, nơi gió đi qua.' An cũng lấy thêm chiếc Tua vít nhỏ trong hộp dụng cụ.");
          toast("Giải xong Câu 3.3 · Nhận Tua vít nhỏ");
          playDialogue("3.2");
        });
      } else {
        sndWrong();
        $("p33Noise").textContent = "Chỗ này vẫn còn rè lắm! Hãy kéo về gần cuối dải tần số.";
      }
    });
  }

  /* Câu 3.4: Chọn đúng tụ điện 3 chân có chân giữa dài hơn */
  function openPuzzle34(){
    var parts = [
      { id:"p1", label:"Tụ 2 chân bằng nhau", ok:false, svg:'<svg viewBox="0 0 38 30" width="36" height="28"><rect x="7" y="3" width="24" height="12" rx="3" fill="#3a6b58" stroke="#182b23" stroke-width="1.4"/><line x1="14" y1="15" x2="14" y2="26" stroke="#d4dce3" stroke-width="2.2"/><line x1="24" y1="15" x2="24" y2="26" stroke="#d4dce3" stroke-width="2.2"/></svg>' },
      { id:"p2", label:"Tụ 3 chân bằng nhau", ok:false, svg:'<svg viewBox="0 0 38 30" width="36" height="28"><rect x="6" y="3" width="26" height="12" rx="3" fill="#7d532d" stroke="#2b1b0e" stroke-width="1.4"/><line x1="11" y1="15" x2="11" y2="25" stroke="#d4dce3" stroke-width="2"/><line x1="19" y1="15" x2="19" y2="25" stroke="#d4dce3" stroke-width="2"/><line x1="27" y1="15" x2="27" y2="25" stroke="#d4dce3" stroke-width="2"/></svg>' },
      { id:"p3", label:"Tụ 3 chân, chân giữa ngắn", ok:false, svg:'<svg viewBox="0 0 38 30" width="36" height="28"><rect x="6" y="3" width="26" height="12" rx="3" fill="#4f5663" stroke="#1e2228" stroke-width="1.4"/><line x1="11" y1="15" x2="11" y2="27" stroke="#d4dce3" stroke-width="2"/><line x1="19" y1="15" x2="19" y2="21" stroke="#d4dce3" stroke-width="2"/><line x1="27" y1="15" x2="27" y2="27" stroke="#d4dce3" stroke-width="2"/></svg>' },
      { id:"p4", label:"Tụ 3 chân, chân giữa dài", ok:true, svg:'<svg viewBox="0 0 38 30" width="36" height="28"><rect x="6" y="3" width="26" height="12" rx="3" fill="#2d6352" stroke="#cfa95c" stroke-width="1.4"/><line x1="11" y1="15" x2="11" y2="23" stroke="#d4dce3" stroke-width="2"/><line x1="19" y1="15" x2="19" y2="29" stroke="#f5dc97" stroke-width="2.4"/><line x1="27" y1="15" x2="27" y2="23" stroke="#d4dce3" stroke-width="2"/></svg>' },
      { id:"p5", label:"Tụ 4 chân vuông", ok:false, svg:'<svg viewBox="0 0 38 30" width="36" height="28"><rect x="5" y="3" width="28" height="12" rx="2" fill="#5e3a38" stroke="#261615" stroke-width="1.4"/><line x1="9" y1="15" x2="9" y2="25" stroke="#d4dce3" stroke-width="1.8"/><line x1="15.5" y1="15" x2="15.5" y2="25" stroke="#d4dce3" stroke-width="1.8"/><line x1="22.5" y1="15" x2="22.5" y2="25" stroke="#d4dce3" stroke-width="1.8"/><line x1="29" y1="15" x2="29" y2="25" stroke="#d4dce3" stroke-width="1.8"/></svg>' }
    ];
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.4: Lắp tụ điện vào bảng mạch PCB</h2>' +
      '<p class="sub">Ổ trống trên mạch chính cần một <b>linh kiện ba chân, chân giữa dài hơn hai chân bên</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bảng mạch chính Radio (PCB)</span>' +
          '<svg viewBox="0 0 240 185" style="width:100%;max-width:236px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_34_pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#315747"/><stop offset="100%" stop-color="#1c362b"/></linearGradient>' +
            '</defs>' +
            '<rect x="8" y="8" width="224" height="169" rx="8" fill="url(#c3p_34_pcb)" stroke="#11221b" stroke-width="2.2"/>' +
            '<!-- Đường mạch đồng -->' +
            '<g stroke="#c88a4b" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M24 34 H72 V78 H92"/><path d="M24 148 H84 V120"/><path d="M216 40 H168 V78 H148"/>' +
              '<path d="M120 132 V160 H206"/><path d="M36 96 H72"/><path d="M168 112 H214"/>' +
            '</g>' +
            '<!-- Điện trở & tụ phụ xung quanh -->' +
            '<rect x="26" y="26" width="28" height="14" rx="4" fill="#d9b26f" stroke="#2b1e14" stroke-width="1.4"/>' +
            '<line x1="34" y1="26" x2="34" y2="40" stroke="#9c2b27" stroke-width="2.5"/>' +
            '<line x1="42" y1="26" x2="42" y2="40" stroke="#221e1a" stroke-width="2.5"/>' +
            '<circle cx="196" cy="40" r="12" fill="#262930" stroke="#80878f" stroke-width="1.6"/>' +
            '<circle cx="44" cy="148" r="10" fill="#8c352c" stroke="#2b100d" stroke-width="1.5"/>' +
            '<!-- Ổ trống cần cắm tụ 3 chân (chân giữa dài hơn) -->' +
            '<rect x="74" y="54" width="92" height="84" rx="6" fill="#13261e" stroke="#f5c96b" stroke-width="1.8" stroke-dasharray="4 3"/>' +
            '<text x="120" y="70" text-anchor="middle" fill="#f5dc97" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">C-07 (Ổ TRỐNG)</text>' +
            '<circle cx="96" cy="94" r="5.5" fill="#0b1410" stroke="#cfa95c" stroke-width="2"/>' +
            '<circle cx="120" cy="118" r="6" fill="#0b1410" stroke="#f5dc97" stroke-width="2.2"/>' +
            '<circle cx="144" cy="94" r="5.5" fill="#0b1410" stroke="#cfa95c" stroke-width="2"/>' +
            '<line x1="96" y1="78" x2="96" y2="88" stroke="#7fd4a3" stroke-width="1.6" stroke-dasharray="2 2"/>' +
            '<line x1="120" y1="78" x2="120" y2="112" stroke="#f5dc97" stroke-width="2" stroke-dasharray="2 2"/>' +
            '<line x1="144" y1="78" x2="144" y2="88" stroke="#7fd4a3" stroke-width="1.6" stroke-dasharray="2 2"/>' +
            '<text x="120" y="168" text-anchor="middle" fill="#b7d4c6" font-family="Be Vietnam Pro, sans-serif" font-size="8.5">Chân giữa sâu hơn hai chân bên</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Chọn linh kiện lắp vào</span>' +
          '<div class="vn-choices" id="p34Parts" style="width:100%;max-height:none;gap:5px;margin:2px 0">' +
            parts.map(function(p){
              return '<button class="chat-choice" type="button" data-ok="' + (p.ok ? "1" : "0") + '" style="display:flex;align-items:center;gap:10px;padding:6px 10px">' + p.svg + '<span>' + p.label + '</span></button>';
            }).join("") +
          '</div>' +
          '<p id="p34Msg" class="sub">Chân không khớp sẽ tự bật ra, không mất đồ.</p>' +
        '</div>' +
      '</div>'
    );
    $("p34Parts").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.ok === "1"){
          S.p34Done = true;
          tickClock(10);
          sndSolved();
          serverSolve(25, "3 chan giua dai", function(){
            closeModal();
            say("Tụ 3 chân (chân giữa dài) khớp chặt vào ổ trống! Đóng nắp radio lại, máy đã chạy ổn định để nghe cuộn băng bên trong.");
            toast("Giải xong Câu 3.4 · Radio đã chạy ổn định");
          });
        } else {
          sndWrong();
          $("p34Msg").textContent = "Chân cắm không khớp ổ trống nên tụ tự bật ra. Hãy tìm tụ 3 chân có chân giữa dài hơn!";
        }
      });
    });
  }

  /* Câu 3.5: Nghe đoạn băng 3 lần cân (221, 219, 220 kg) -> Chọn số giữa (220) -> Biến cố Lợi tới */
  function openPuzzle35(){
    var played = false;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.5: Nghe đoạn băng cân hàng trong radio</h2>' +
      '<p class="sub">Cân bàn dao động 1 kg là bình thường. Bằng chứng phải là <b>con số ở giữa</b> của 3 lần cân.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Cuộn băng Cassette · Chú Bảo</span>' +
          '<svg viewBox="0 0 240 160" style="width:100%;max-width:236px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_35_shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#353942"/><stop offset="100%" stop-color="#1a1c21"/></linearGradient>' +
              '<linearGradient id="c3p_35_lbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2e6c8"/><stop offset="100%" stop-color="#d4c298"/></linearGradient>' +
            '</defs>' +
            '<rect x="12" y="14" width="216" height="122" rx="10" fill="url(#c3p_35_shell)" stroke="#626874" stroke-width="2"/>' +
            '<rect x="26" y="24" width="188" height="44" rx="4" fill="url(#c3p_35_lbl)" stroke="#8a7450" stroke-width="1.3"/>' +
            '<rect x="26" y="24" width="188" height="10" rx="2" fill="#8c2623"/>' +
            '<text x="120" y="51" text-anchor="middle" fill="#241c14" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="800">BẢO · CÂN KHO 05/02/98</text>' +
            '<text x="120" y="63" text-anchor="middle" fill="#5e4b34" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700">SIDE A · 60 MIN</text>' +
            '<!-- Cửa sổ cuộn băng & 2 trục cuốn -->' +
            '<rect x="46" y="76" width="148" height="36" rx="5" fill="#14161a" stroke="#545a64" stroke-width="1.5"/>' +
            '<circle cx="78" cy="94" r="14" fill="#3a281c" stroke="#18120c" stroke-width="1.2"/>' +
            '<circle cx="78" cy="94" r="6" fill="#d9d4c7" stroke="#221e1a" stroke-width="1.2"/>' +
            '<circle cx="162" cy="94" r="11" fill="#3a281c" stroke="#18120c" stroke-width="1.2"/>' +
            '<circle cx="162" cy="94" r="6" fill="#d9d4c7" stroke="#221e1a" stroke-width="1.2"/>' +
            '<rect x="98" y="84" width="44" height="20" rx="2" fill="#231c15" stroke="#473c30" stroke-width="1"/>' +
            '<polygon points="50,136 62,118 178,118 190,136" fill="#24272e" stroke="#4c515c" stroke-width="1.4"/>' +
            '<!-- Thanh VU tín hiệu âm thanh -->' +
            '<g id="p35Vu" opacity=".32">' +
              '<rect x="40" y="144" width="26" height="8" rx="2" fill="#68b38c"/>' +
              '<rect x="72" y="144" width="26" height="8" rx="2" fill="#68b38c"/>' +
              '<rect x="104" y="144" width="26" height="8" rx="2" fill="#f5c96b"/>' +
              '<rect x="136" y="144" width="26" height="8" rx="2" fill="#f5c96b"/>' +
              '<rect x="168" y="144" width="26" height="8" rx="2" fill="#e04338"/>' +
            '</g>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Ghi chép bằng chứng</span>' +
          '<div class="mg-box" id="p35TapeBox" style="width:100%;margin:2px 0;font-size:.86rem">' +
            '<i>Bấm nút Nghe cuộn băng để nghe lại 3 lần cân hàng ở kho do chú Bảo ghi âm.</i>' +
          '</div>' +
          '<button class="btn ghost" id="p35Play" type="button" style="width:100%;margin-top:2px">▶ Nghe cuộn băng</button>' +
          '<div class="mg-row" id="p35Nums" style="display:none;margin:4px 0;width:100%">' +
            '<button class="mg-pill" type="button" data-n="219" style="flex:1">219 kg</button>' +
            '<button class="mg-pill" type="button" data-n="220" style="flex:1">220 kg</button>' +
            '<button class="mg-pill" type="button" data-n="221" style="flex:1">221 kg</button>' +
          '</div>' +
          '<p id="p35Msg" class="sub">Chọn đúng số cân thật ở giữa sau khi nghe băng.</p>' +
        '</div>' +
      '</div>'
    );
    $("p35Play").addEventListener("click", function(){
      sndClick(); played = true;
      tone(330, 0.15, "sine", 0.05); tone(440, 0.2, "sine", 0.05, 0.2);
      var vu = $("p35Vu"); if(vu) vu.setAttribute("opacity", "1");
      $("p35TapeBox").innerHTML = '<b>Giọng chú Bảo (trong băng):</b><br/>"Chuyến hàng ngày 05 tháng 02, sổ gốc ghi 240 kg. Cân lần một: <b>221 kg</b>. Cân lần hai: <b>219 kg</b>. Cân lần ba: <b>220 kg</b>."';
      $("p35Nums").style.display = "flex";
    });
    $("p35Nums").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(!played) return;
        if(b.dataset.n === "220"){
          S.p35Done = true;
          S.loiEvent = true;
          S.talk33 = true;
          tickClock(10);
          sndSolved();
          renderClock();
          serverSolve(26, "220", function(){
            closeModal();
            say("Đã ghi vào sổ: cân thật chuyến 05/02 là 220 kg! Chợt chuông cửa tiệm reo vang: Trần Văn Lợi (thủ kho ca đêm) vừa bước vào đòi lấy radio!");
            toast("Giải xong Câu 3.5 · CẢNH BÁO: Lợi tới tiệm!");
            playDialogue("3.3");
          });
        } else {
          sndWrong(); tickClock(5);
          $("p35Msg").textContent = b.dataset.n + " kg không phải con số ở giữa của (221, 219, 220)! Nghe lại và chọn lại (+5 phút).";
        }
      });
    });
  }

  /* Câu 3.6: Kéo vít sắt ra khỏi ống nhựa hẹp bằng Nam châm buộc dây */
  function openPuzzle36(){
    if(S.p36Done){
      say("Ống nhựa hẹp đã trống, bạn đã lấy lại chiếc Vít nắp ống thông gió.");
      return;
    }
    if(!S.p35Done){
      say("Chưa thể lên kế hoạch kéo vít khi chưa nghe cuộn băng (Câu 3.5). Hãy quay lại Bàn sửa chữa nghe cuộn băng trước.");
      toast("Cần Câu 3.5 (Cuộn băng cân) trước!");
      return;
    }
    if(selected !== "magnetline"){
      if(has("magnetline")){
        pulseItem("magnetline");
        say("Chọn Nam châm dây trong túi đồ rồi bấm vào ống nhựa hẹp để thả xuống hút vít.");
        toast("Chọn Nam châm dây trong túi!");
      } else if(has("magnet") && has("string")){
        say("An đã có Nam châm nhỏ và Cuộn dây dù. Hãy bấm nút '✦ Ghép Nam châm + Dây dù' ở góc trên túi đồ (khi đứng yên) trước!");
        toast("Bấm nút Ghép Nam châm + Dây dù ở túi đồ!");
      } else {
        say("Chiếc vít sắt rơi sâu trong ống nhựa hẹp, tay và tua vít đều không tới. Hãy kiểm tra Hộp dụng cụ trên Bàn sửa chữa lấy Nam châm nhỏ và Cuộn dây dù.");
      }
      return;
    }
    var depth = 0, attached = false;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.6: Thả nam châm buộc dây kéo vít sắt</h2>' +
      '<p class="sub">Thả nam châm chạm đáy (100%) để hút chiếc vít sắt, rồi <b>kéo lên từ từ</b> (giật mạnh vít sẽ rơi lại!).</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Mặt cắt ống nhựa hẹp</span>' +
          '<svg viewBox="0 0 210 185" style="width:100%;max-width:206px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_36_pipe" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#3a4348"/><stop offset="45%" stop-color="#69767d"/><stop offset="100%" stop-color="#2c3338"/></linearGradient>' +
            '</defs>' +
            '<rect x="64" y="16" width="82" height="158" rx="8" fill="url(#c3p_36_pipe)" stroke="#1b2024" stroke-width="2.2"/>' +
            '<rect x="76" y="22" width="58" height="146" rx="4" fill="#14171a" stroke="#2c3338" stroke-width="1.4"/>' +
            '<ellipse cx="105" cy="18" rx="41" ry="8" fill="#23292e" stroke="#9ea6ad" stroke-width="1.8"/>' +
            '<!-- Dây dù & Nam châm di chuyển theo depth -->' +
            '<line id="p36Cord" x1="105" y1="14" x2="105" y2="34" stroke="#e2d1a0" stroke-width="2.4" stroke-dasharray="4 2"/>' +
            '<g id="p36Mag" transform="translate(105, 36)">' +
              '<path d="M-11 16 V4 A11 11 0 0 1 11 4 V16" stroke="#c73c36" stroke-width="5.5" stroke-linecap="round" fill="none"/>' +
              '<line x1="-11" y1="12" x2="-11" y2="18" stroke="#e2e8ed" stroke-width="5.5"/>' +
              '<line x1="11" y1="12" x2="11" y2="18" stroke="#e2e8ed" stroke-width="5.5"/>' +
            '</g>' +
            '<!-- Chiếc vít sắt dưới đáy ống -->' +
            '<g id="p36Screw" transform="translate(105, 152)">' +
              '<rect x="-7" y="-4" width="14" height="5" rx="1.5" fill="#d4dce3" stroke="#262b30" stroke-width="1.2"/>' +
              '<line x1="0" y1="1" x2="0" y2="12" stroke="#d4dce3" stroke-width="3.2" stroke-linecap="round"/>' +
              '<circle cx="0" cy="0" r="9" fill="#f5dc97" opacity=".2"/>' +
            '</g>' +
            '<text x="26" y="34" fill="#8f96a2" font-family="JetBrains Mono, monospace" font-size="8.5">0%</text>' +
            '<text x="20" y="160" fill="#f5dc97" font-family="JetBrains Mono, monospace" font-size="8.5">100%</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Điều khiển dây dù</span>' +
          '<div class="gauge-wrap" style="width:100%;margin:4px 0"><div id="p36Bar" style="height:100%;width:0%;background:#cfa95c;transition:width 80ms"></div></div>' +
          '<p id="p36Txt" class="sub" style="min-height:42px">Độ sâu nam châm: 0% · Chưa hút vít</p>' +
          '<div class="mg-row" style="width:100%;margin:4px 0">' +
            '<button class="btn" id="p36Drop" type="button" style="width:100%;margin-top:0">⬇ Thả nam châm xuống</button>' +
            '<button class="btn" id="p36Slow" type="button" style="display:none;width:100%;margin-top:0">⬆ Kéo lên từ từ</button>' +
            '<button class="btn ghost" id="p36Fast" type="button" style="display:none;width:100%;margin-top:4px">⬆⬆ Giật mạnh lên</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    function updatePipeSvg(){
      var y = 36 + (depth / 100) * 98;
      var cord = $("p36Cord"), mag = $("p36Mag"), scr = $("p36Screw");
      if(cord) cord.setAttribute("y2", String(Math.round(y)));
      if(mag) mag.setAttribute("transform", "translate(105, " + Math.round(y) + ")");
      if(scr) scr.setAttribute("transform", attached ? ("translate(105, " + Math.round(y + 20) + ")") : "translate(105, 152)");
    }
    $("p36Drop").addEventListener("click", function(){
      if(attached) return;
      sndClick();
      depth = Math.min(100, depth + 34);
      $("p36Bar").style.width = depth + "%";
      if(depth >= 100){
        attached = true;
        sndPickup();
        $("p36Bar").style.background = "#68b38c";
        $("p36Txt").textContent = "Tách! Nam châm đã hút dính chiếc vít sắt ở đáy ống! Hãy kéo lên từ từ.";
        $("p36Drop").style.display = "none";
        $("p36Slow").style.display = "inline-block";
        $("p36Fast").style.display = "inline-block";
      } else {
        $("p36Txt").textContent = "Độ sâu nam châm: " + depth + "% (thả thêm...)";
      }
      updatePipeSvg();
    });
    $("p36Fast").addEventListener("click", function(){
      sndWrong();
      attached = false; depth = 0;
      $("p36Bar").style.width = "0%"; $("p36Bar").style.background = "#cfa95c";
      $("p36Drop").style.display = "inline-block";
      $("p36Slow").style.display = "none"; $("p36Fast").style.display = "none";
      $("p36Txt").textContent = "Giật nhanh quá khiến vít va vào thành ống rơi xuống lại! Thả nam châm lại từ đầu.";
      updatePipeSvg();
    });
    $("p36Slow").addEventListener("click", function(){
      if(!attached) return;
      sndClick();
      depth = Math.max(0, depth - 34);
      $("p36Bar").style.width = depth + "%";
      $("p36Txt").textContent = "Đang kéo lên chậm rãi... còn " + depth + "%";
      updatePipeSvg();
      if(depth <= 0){
        S.p36Done = true;
        tickClock(10);
        sndSolved();
        give("screw");
        syncSceneVisuals();
        serverSolve(27, "nam cham day du", function(){
          closeModal();
          say("Đã kéo được chiếc Vít nắp ống thông gió lên nguyên vẹn! Giờ leo lên Gác xép nhỏ.");
          toast("Giải xong Câu 3.6 · Nhận Vít nắp ống");
        });
      }
    });
  }

  /* Câu 3.7: Xếp 4 thùng đồ cũ từ to tới nhỏ thành bậc thang */
  function openPuzzle37(){
    if(S.p37Done){
      say("Chồng 4 thùng đồ cũ đã xếp vững chắc từ to tới nhỏ ngay dưới ống thông gió.");
      return;
    }
    var stack = [];
    var boxes = [
      { id:4, name:"Thùng To nhất (4)", w:168, h:34 },
      { id:3, name:"Thùng Vừa (3)", w:134, h:30 },
      { id:2, name:"Thùng Nhỏ (2)", w:102, h:27 },
      { id:1, name:"Thùng Nhỏ nhất (1)", w:74, h:24 }
    ];
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.7: Xếp 4 thùng đồ cũ thành bậc thang</h2>' +
      '<p class="sub">Thang đã bị khiêng ra quầy. Chọn từng thùng đặt từ <b>dưới đáy lên trên đỉnh</b> sao cho vững chắc.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Góc gác xép dưới ống gió</span>' +
          '<div id="p37Stage" style="width:100%"></div>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Chọn thùng đặt lên chồng</span>' +
          '<div class="mg-row" id="p37Btns" style="flex-direction:column;width:100%;gap:6px;margin:2px 0">' +
            '<button class="mg-pill" type="button" data-s="2" style="width:100%">Thùng Nhỏ (2)</button>' +
            '<button class="mg-pill" type="button" data-s="4" style="width:100%">Thùng To nhất (4)</button>' +
            '<button class="mg-pill" type="button" data-s="1" style="width:100%">Thùng Nhỏ nhất (1)</button>' +
            '<button class="mg-pill" type="button" data-s="3" style="width:100%">Thùng Vừa (3)</button>' +
          '</div>' +
          '<p id="p37Msg" class="sub">Đặt thùng to và chắc nhất ở dưới cùng trước.</p>' +
        '</div>' +
      '</div>'
    );
    function redraw(){
      var st = $("p37Stage");
      var y = 166;
      var cratesSvg = stack.map(function(id){
        var bx = boxes.find(function(x){ return x.id === id; });
        y -= bx.h;
        var x = Math.round((230 - bx.w) / 2);
        return '<rect x="' + x + '" y="' + y + '" width="' + bx.w + '" height="' + bx.h + '" rx="3" fill="url(#c3p_37_crate)" stroke="#cfa95c" stroke-width="1.8"/>' +
               '<line x1="' + x + '" y1="' + Math.round(y + bx.h / 2) + '" x2="' + (x + bx.w) + '" y2="' + Math.round(y + bx.h / 2) + '" stroke="#2b1c10" stroke-width="1.3"/>' +
               '<text x="115" y="' + Math.round(y + bx.h / 2 + 4) + '" text-anchor="middle" fill="#fff0cc" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="800">' + bx.name + '</text>';
      }).join("");
      st.innerHTML =
        '<svg viewBox="0 0 230 182" style="width:100%;max-width:228px;height:auto;display:block;margin:0 auto">' +
          '<defs>' +
            '<linearGradient id="c3p_37_crate" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87603d"/><stop offset="100%" stop-color="#4f351f"/></linearGradient>' +
            '<linearGradient id="c3p_37_duct" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#76828a"/><stop offset="100%" stop-color="#3b4247"/></linearGradient>' +
          '</defs>' +
          '<rect x="4" y="4" width="222" height="174" rx="6" fill="#1b1612" stroke="#3a2d22" stroke-width="1.4"/>' +
          '<rect x="64" y="12" width="144" height="30" rx="4" fill="url(#c3p_37_duct)" stroke="#1e2226" stroke-width="1.8"/>' +
          '<rect x="72" y="17" width="44" height="20" rx="2" fill="#2d3338" stroke="#cfa95c" stroke-width="1.3"/>' +
          '<text x="156" y="30" text-anchor="middle" fill="#f5dc97" font-family="Be Vietnam Pro, sans-serif" font-size="8" font-weight="700">ỐNG THÔNG GIÓ</text>' +
          '<line x1="12" y1="166" x2="218" y2="166" stroke="#63482e" stroke-width="3"/>' +
          (cratesSvg || '<text x="115" y="114" text-anchor="middle" fill="#8f8a7e" font-family="Be Vietnam Pro, sans-serif" font-size="10">Chưa đặt thùng nào</text>') +
        '</svg>';
    }
    redraw();
    $("p37Btns").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        var sz = parseInt(b.dataset.s, 10);
        if(stack.indexOf(sz) >= 0) return;
        if(stack.length > 0 && sz > stack[stack.length - 1]){
          sndWrong();
          stack = [];
          $("p37Btns").querySelectorAll("button").forEach(function(x){ x.disabled = false; x.classList.remove("ok"); });
          redraw();
          $("p37Msg").textContent = "Đặt thùng to lên trên thùng nhỏ nên chồng thùng bị đổ! Xếp lại từ thùng to nhất (4 -> 3 -> 2 -> 1).";
          return;
        }
        sndClick();
        stack.push(sz);
        b.disabled = true; b.classList.add("ok");
        redraw();
        if(stack.length === 4){
          S.p37Done = true;
          tickClock(10);
          sndSolved();
          syncSceneVisuals();
          serverSolve(28, "to den nho", function(){
            closeModal();
            say("Chồng 4 thùng đứng vững như bậc thang! An leo lên đỉnh, giờ đã với tới Nắp ống thông gió và Quạt tay quay.");
            toast("Giải xong Câu 3.7 · Đã với tới ống thông gió");
          });
        }
      });
    });
  }

  /* Câu 3.8: Mở nắp ống thông gió + Quay quạt tay đều đẩy ống giấy ra */
  function openPuzzle38(){
    if(S.p38Done){
      say("Ống thông gió đã mở và bạn đã lấy Trang sổ số 3 cùng Vé xe đò số 7.");
      return;
    }
    if(!S.p37Done){
      say("Ống thông gió nằm cao quá tầm tay nửa mét! Hãy xếp 4 thùng đồ cũ dưới sàn thành bậc thang trước.");
      toast("Xếp 4 thùng đồ cũ trước (Câu 3.7)!");
      return;
    }
    if(!S.p34Done || !S.p35Done){
      say("An chưa hiểu rõ mạch radio và chưa nghe cuộn băng. Hãy hoàn thành Câu 3.4 (Tụ điện) và Câu 3.5 (Cuộn băng cân) trước.");
      toast("Cần Câu 3.4 và 3.5 trước!");
      return;
    }
    if(!has("driver") || !has("screw")){
      say("Cần đủ Tua vít nhỏ và Vít nắp ống (từ ống nhựa hẹp trong kho) để tháo nắp ống thông gió mà không làm cong nắp.");
      toast("Cần có Tua vít nhỏ và Vít nắp ống!");
      return;
    }
    if(S.nhanhPhu && !S.overtimeDone){
      openModal(
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>Nhánh phụ · Quá giờ 16:20</h2>' +
        '<p>Đã tới 16:20, ông Chính đóng tiệm đi giao máy ở Chợ Lớn. An đi cùng ông một chuyến, nghe ông kể hết chuyện sáng 25/02 rồi quay lại tiệm lúc 17:00.</p>' +
        '<button class="btn" id="btnOvertime3" type="button">Quay lại gác xép lúc 17:00</button>'
      );
      $("btnOvertime3").addEventListener("click", function(){
        S.overtimeDone = true;
        S.clockMin = 1020; renderClock();
        closeModal();
        openPuzzle38();
      });
      return;
    }
    var opened = false, spd = 12, hold = false, prog = 0, bladeAngle = 0, fTimer = null;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 3.8: Mở nắp ống &amp; quay quạt tay</h2>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Ống thông gió &amp; Quạt tay</span>' +
          '<svg viewBox="0 0 250 165" style="width:100%;max-width:248px;height:auto;display:block">' +
            '<defs>' +
              '<linearGradient id="c3p_38_duct" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#76828a"/><stop offset="50%" stop-color="#535d63"/><stop offset="100%" stop-color="#31373b"/></linearGradient>' +
              '<linearGradient id="c3p_38_brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5dc97"/><stop offset="100%" stop-color="#8a682c"/></linearGradient>' +
            '</defs>' +
            '<rect x="4" y="6" width="242" height="153" rx="8" fill="#181410" stroke="#3a2d22" stroke-width="1.4"/>' +
            '<!-- Thân ống tôn kẽm cắt dọc -->' +
            '<rect x="18" y="42" width="214" height="78" rx="6" fill="url(#c3p_38_duct)" stroke="#1d2124" stroke-width="2.2"/>' +
            '<rect x="26" y="52" width="160" height="58" rx="4" fill="#171b1e" stroke="#2c3236" stroke-width="1.4"/>' +
            '<!-- Luồng gió thổi -->' +
            '<g id="p38Wind" stroke="#a8d8c0" stroke-width="1.8" stroke-linecap="round" opacity="0">' +
              '<line x1="168" y1="68" x2="128" y2="68"/><line x1="172" y1="81" x2="122" y2="81"/><line x1="168" y1="94" x2="132" y2="94"/>' +
            '</g>' +
            '<!-- Ống giấy kẹt trong ống (trượt về bên trái khi prog tăng) -->' +
            '<g id="p38Scroll" transform="translate(136, 72)">' +
              '<rect x="-18" y="-9" width="36" height="18" rx="4" fill="#efe4c6" stroke="#8a6d3b" stroke-width="1.6"/>' +
              '<line x1="-10" y1="-9" x2="-10" y2="9" stroke="#9c2b27" stroke-width="2"/>' +
              '<line x1="10" y1="-9" x2="10" y2="9" stroke="#9c2b27" stroke-width="2"/>' +
            '</g>' +
            '<!-- Nắp lá sách có 1 vít (mở ra ở Bước 2) -->' +
            '<g id="p38CoverGroup">' +
              '<rect x="24" y="48" width="54" height="66" rx="3" fill="#3a4045" stroke="#cfa95c" stroke-width="2"/>' +
              '<g stroke="#1b1f22" stroke-width="2" stroke-linecap="round">' +
                '<line x1="32" y1="60" x2="70" y2="60"/><line x1="32" y1="72" x2="70" y2="72"/>' +
                '<line x1="32" y1="84" x2="70" y2="84"/><line x1="32" y1="96" x2="70" y2="96"/>' +
              '</g>' +
              '<circle cx="51" cy="81" r="4.5" fill="url(#c3p_38_brass)" stroke="#2b1e14" stroke-width="1.2"/>' +
            '</g>' +
            '<!-- Quạt tay quay bên phải -->' +
            '<circle cx="204" cy="81" r="24" fill="#23282c" stroke="#9ea6ad" stroke-width="2"/>' +
            '<g id="p38Blades" transform="translate(204, 81)">' +
              '<path d="M0 -18 L5 0 L0 18 L-5 0 Z" fill="url(#c3p_38_brass)"/>' +
              '<path d="M-18 0 L0 -5 L18 0 L0 5 Z" fill="url(#c3p_38_brass)"/>' +
              '<circle cx="0" cy="0" r="5" fill="#8c2623" stroke="#240b0a" stroke-width="1.2"/>' +
            '</g>' +
            '<text x="125" y="146" text-anchor="middle" fill="#b7c0c8" font-family="Be Vietnam Pro, sans-serif" font-size="8.6">Gió đẩy ống giấy từ phải sang miệng ống</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane">' +
          '<div id="p38Step1" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px">' +
            '<span class="puzzle-step-tag">Bước 1 · Tháo nắp ống</span>' +
            '<p class="sub">An đứng vững trên chồng thùng. Dùng <b>Tua vít nhỏ</b> cùng <b>Vít nắp ống</b> để tháo nắp ống thông gió ra gọn gàng.</p>' +
            '<button class="btn" id="p38Open" type="button" style="width:100%">Tháo nắp ống thông gió</button>' +
          '</div>' +
          '<div id="p38Step2" style="display:none;width:100%">' +
            '<span class="puzzle-step-tag">Bước 2 · Quay quạt tay đều</span>' +
            '<p class="sub" style="margin-top:6px">Nhấn giữ <b>Quay quạt tay</b> giữ kim trong <b>vạch xanh</b> để đẩy ống giấy ra!</p>' +
            '<div class="gauge-wrap" style="margin:10px 0"><div class="gauge-zone"></div><div class="gauge-needle" id="p38Needle"></div></div>' +
            '<p id="p38Prog" class="sub" style="min-height:34px">Ống giấy đã trượt ra: 0%</p>' +
            '<button class="btn" id="p38Fan" type="button" style="width:100%;margin-top:6px">↻ Giữ / Nhấp quay quạt tay</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
    $("p38Open").addEventListener("click", function(){
      sndPickup(); opened = true;
      var cg = $("p38CoverGroup"); if(cg) cg.style.display = "none";
      $("p38Step1").style.display = "none";
      $("p38Step2").style.display = "block";
    });
    var fb = $("p38Fan");
    fb.addEventListener("mousedown", function(){ hold = true; });
    fb.addEventListener("mouseup", function(){ hold = false; });
    fb.addEventListener("mouseleave", function(){ hold = false; });
    fb.addEventListener("touchstart", function(e){ e.preventDefault(); hold = true; }, { passive:false });
    fb.addEventListener("touchend", function(){ hold = false; });
    fTimer = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(fTimer); return; }
      if(!opened) return;
      spd += hold ? 4.4 : -3.0;
      spd = Math.max(0, Math.min(96, spd));
      $("p38Needle").style.left = spd + "%";
      bladeAngle = (bladeAngle + Math.max(4, spd * 0.45)) % 360;
      var bl = $("p38Blades"); if(bl) bl.setAttribute("transform", "translate(204, 81) rotate(" + bladeAngle.toFixed(0) + ")");
      var wn = $("p38Wind"); if(wn) wn.setAttribute("opacity", spd >= 35 ? "0.75" : "0.15");
      var sc = $("p38Scroll"); if(sc) sc.setAttribute("transform", "translate(" + Math.round(136 - prog * 1.02) + ", 72)");
      if(spd >= 40 && spd <= 68){
        prog = Math.min(100, prog + 3.2);
        $("p38Prog").textContent = "Gió thổi đều! Ống giấy đã trượt ra: " + Math.round(prog) + "%";
        if(prog >= 100){
          clearInterval(fTimer);
          S.p38Done = true;
          S.talk34 = true;
          tickClock(10);
          sndSolved();
          give("page3");
          give("busticket");
          syncSceneVisuals();
          serverSolve(29, "quat tay", function(){
            closeModal();
            playDialogue("3.4", finishChapter3);
          });
        }
      } else if(spd > 68){
        $("p38Prog").textContent = "Quay nhanh quá gió xoáy ngược! Thả tay chút.";
      } else {
        $("p38Prog").textContent = "Gió hơi yếu... giữ nút quay thêm (" + Math.round(prog) + "%).";
      }
    }, 65);
  }

  function finishChapter3(){
    if(solvedCount() < 8){
      say("Chưa thể kết thúc chương! An còn câu đố chưa giải. Kiểm tra mục tiêu và hoàn thành đủ 8 câu.");
      toast("Chưa đủ 8 câu đố Chương 3!");
      return;
    }
    S.ended = true;
    var secs = Math.max(1, Math.floor((Date.now() - S.startTime) / 1000));
    var mm = Math.floor(secs / 60), ss = secs % 60;
    $("endTime").textContent = mm + ":" + (ss < 10 ? "0" : "") + ss;
    $("endHints").textContent = String(S.hintsUsed);
    $("endOverlay").classList.add("open");
    qdSave(true);
  }

  /* ================= HÀNH ĐỘNG HOTSPOT ================= */
  var ACTIONS = {
    shopDoor: function(){ openPuzzle31(); },
    counterLedger: function(){
      if(!S.p31Done){
        say("Cửa tiệm đang khóa trong! Hãy gõ cửa tiệm theo nhịp riêng của chú Bảo trước.");
        toast("Gõ cửa tiệm ở bên trái trước (Câu 3.1)!");
        return;
      }
      openPuzzle32();
    },
    curtainToBench: function(){
      if(!S.p32Done){
        say("Ông Chính chưa cho vào phòng sửa chữa. Hãy xem Sổ nhận máy trên quầy và đối chiếu giờ với bác trước.");
        toast("Đối chiếu Sổ nhận máy ở quầy trước (Câu 3.2)!");
        return;
      }
      sndClick(); goRoom("B", ENTRY_X.B_LEFT);
      say("Bàn sửa chữa nồng mùi nhựa thông và dầu máy. Mai đang đứng phụ việc gần kệ tụ điện.");
    },
    backToCounter: function(){ sndClick(); goRoom("A", ENTRY_X.A_RIGHT); say("Quay lại Mặt tiền và quầy tiệm."); },
    repairBench: function(){
      if(!has("radio")){
        say("Bàn sửa chữa đã sẵn sàng, nhưng chiếc radio của chú Bảo đang nằm trong Kho linh kiện bên phải.");
        toast("Vào Kho linh kiện bên phải tìm Radio chú Bảo trước!");
        return;
      }
      if(!S.p33Done) openPuzzle33();
      else if(!S.p34Done) openPuzzle34();
      else if(!S.p35Done) openPuzzle35();
      else say("Chiếc radio chú Bảo đã chạy ổn định. Số cân thật chuyến 05/02 (220 kg) đã ghi vào cuốn sổ.");
    },
    toolBox: function(){
      if(!S.gotTools){
        S.gotTools = true;
        bendPickup();
        give("magnet");
        give("string");
        syncSceneVisuals();
        say("Trên bàn cạnh hộp dụng cụ có một thỏi Nam châm nhỏ và một Cuộn dây dù. Có thể kết hợp chúng ngay trong túi đồ!");
      } else {
        say("Bạn đã lấy Nam châm nhỏ và Cuộn dây dù từ bàn sửa chữa.");
      }
    },
    npcMai: function(){
      if(S.loiEvent) say("Em đang cầm sổ giá tụ điện giữ chân anh Lợi ở ngoài quầy, anh tranh thủ lên gác xép đi!", "Mai:");
      else if(S.talk32) say("Anh cứ làm đi, có ai lạ tới em gọi lớn lên cho anh nghe.", "Mai:");
      else say("Chào anh An, bác Chính nói anh tới tìm chiếc radio của chú Bảo. Máy để trong Kho linh kiện bên phải đó anh.", "Mai:");
    },
    doorToKho: function(){ sndClick(); goRoom("C", ENTRY_X.C_LEFT); say("Kho linh kiện cao tới trần. Trên kệ giữa có hai chiếc radio giống hệt nhau."); },
    backToBench: function(){ sndClick(); goRoom("B", ENTRY_X.B_RIGHT); say("Quay lại Bàn sửa chữa."); },
    radioShelf: function(){ openRadioShelf(); },
    narrowPipe: function(){ openPuzzle36(); },
    ladderUp: function(){
      sndClick(); goRoom("D", ENTRY_X.D_LEFT);
      say("Gác xép nhỏ đầy bụi, ánh nắng chiều hắt qua cửa sổ. Ống thông gió nằm trên cao phía phải.");
    },
    ladderDown: function(){ sndClick(); goRoom("C", ENTRY_X.C_RIGHT); say("Trèo xuống Kho linh kiện."); },
    oldBoxes: function(){ openPuzzle37(); },
    airVent: function(){ openPuzzle38(); }
  };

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
        walkTo(left, 93, ACTIONS[act]);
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
      if(S.room === "B") walkTo(6, 93, ACTIONS.backToCounter);
      else if(S.room === "C") walkTo(6, 93, ACTIONS.backToBench);
      else if(S.room === "D") walkTo(8, 93, ACTIONS.ladderDown);
      else toast("Đang ở phòng ngoài cùng bên trái (Mặt tiền tiệm).");
    });
    $("navRight").addEventListener("click", function(){
      if(!S.started || anyModalOpen()) return;
      if(S.room === "A") walkTo(88, 93, ACTIONS.curtainToBench);
      else if(S.room === "B") walkTo(90, 93, ACTIONS.doorToKho);
      else if(S.room === "C") walkTo(84, 93, ACTIONS.ladderUp);
      else toast("Đang ở phòng trên cùng (Gác xép nhỏ).");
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
    if(!S.p31Done) return "Câu 3.1: Chạm Cửa tiệm bên trái, bấm Gõ, Gõ, Nghỉ 1 nhịp, Gõ, Gõ, Gõ rồi gửi nhịp.";
    if(!S.p32Done) return "Câu 3.2: Chạm Quầy gỗ, chọn chi tiết giờ nhận máy 08:30 sáng ngày 25/02 để hỏi lại ông Chính.";
    if(!has("radio")) return "Vào Kho linh kiện, lật đáy Radio B (phía sau) có dấu khắc hình quạ nhỏ của ông Chính.";
    if(!S.p33Done) return "Câu 3.3: Ra Bàn sửa chữa, kéo thanh tần số tới khoảng 86 MHz (chỗ hết rè) rồi bấm Giữ nguyên.";
    if(!S.p34Done) return "Câu 3.4: Chạm Bàn sửa chữa, chọn đúng tụ điện 3 chân có chân giữa dài hơn hai chân bên.";
    if(!S.p35Done) return "Câu 3.5: Chạm Bàn sửa chữa, bấm Nghe cuộn băng rồi chọn số cân ở giữa là 220 kg.";
    if(!S.p36Done) return "Câu 3.6: Nhặt Nam châm + Dây dù ở Bàn sửa chữa, bấm '✦ Ghép' trong túi đồ, cầm Nam châm dây thả xuống Ống nhựa hẹp ở Kho rồi kéo lên từ từ.";
    if(!S.p37Done) return "Câu 3.7: Lên Gác xép nhỏ, xếp 4 thùng đồ cũ theo thứ tự To nhất (4) -> Vừa (3) -> Nhỏ (2) -> Nhỏ nhất (1).";
    return "Câu 3.8: Chạm Ống thông gió trên Gác xép, tháo nắp bằng Tua vít + Vít, rồi giữ nhịp quay quạt tay trong vùng xanh.";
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
    if(!S.startTime) S.startTime = Date.now();
    $("introOverlay").classList.remove("open");
    ac(); sndClick();
    give("filmlid", true);
    paintPlayer();
    renderClock();
    updateObjective();
    say("Tiệm sửa radio Chính Phát ở khu Nhật Tảo (14:00). Cửa tiệm khóa trong, hãy chạm vào cửa để gõ theo nhịp riêng của chú Bảo.");
  });

  /* ================= LƯU / TẢI GAME CHƯƠNG 3 QUA BACKEND ================= */
  var CAU_DO_FLAGS = {
    11:"p31Done", 12:"p32Done", 24:"p33Done", 25:"p34Done",
    26:"p35Done", 27:"p36Done", 28:"p37Done", 29:"p38Done"
  };
  function errText(err, viec){
    return err.status === 401 ? "Cần đăng nhập để " + viec + "." : viec.charAt(0).toUpperCase() + viec.slice(1) + " thất bại: " + (err.message || "lỗi kết nối");
  }
  function qdSave(done){
    var body = {
      ma_chuong: 3,
      ma_phong_hien_tai: ROOM_TO_MA_PHONG[S.room],
      thoi_gian_choi: Math.floor((S.started ? Date.now() - S.startTime : 0) / 1000),
      so_goi_y_da_dung: S.hintsUsed,
      da_hoan_thanh: !!done,
      cau_do_da_giai: Object.keys(CAU_DO_FLAGS).filter(function(ma){ return S[CAU_DO_FLAGS[ma]]; }).map(Number)
    };
    if(maLuu) body.ma_luu = maLuu;
    QD.saveGame(body).then(function(res){
      if(res && res.data && res.data.ma_luu) maLuu = res.data.ma_luu;
      if(window.QD_UX_SAVE_EXTRA) QD_UX_SAVE_EXTRA(maLuu, { clockMin:S.clockMin, loiEvent:S.loiEvent, nhanhPhu:S.nhanhPhu, overtimeDone:S.overtimeDone, gotTools:S.gotTools, inv:inv.slice() });
      toast(done ? "Đã lưu: Chương 3 hoàn thành." : "Đã lưu tiến trình Chương 3 lên máy chủ.");
      qdRefreshServerInv();
      if(done){
        QD.api("leaderboard", {
          method: "POST",
          body: { ma_chuong: 3, ma_luu: maLuu }
        }).catch(function(){});
      }
    }, function(err){ toast(errText(err, "lưu game")); });
  }
  function qdLoad(){
    QD.loadGame(3).then(function(res){
      var d = (res && res.data) || {};
      if(d.ma_chuong !== 3){ toast("Bản lưu gần nhất không phải Chương 3."); return; }
      maLuu = d.ma_luu;
      var cnt = 0;
      Object.keys(CAU_DO_FLAGS).forEach(function(ma){ S[CAU_DO_FLAGS[ma]] = false; });
      (d.tien_do_cau_do || []).forEach(function(t){
        if(t.da_hoan_thanh && CAU_DO_FLAGS[t.ma_cau_do]){
          S[CAU_DO_FLAGS[t.ma_cau_do]] = true; cnt++;
        }
      });
      S.talk31 = S.p31Done;
      S.talk32 = S.p33Done;
      S.loiEvent = S.p35Done;
      S.talk33 = S.p35Done;
      S.talk34 = S.p38Done;
      var ex = window.QD_UX_LOAD_EXTRA ? QD_UX_LOAD_EXTRA(maLuu) : null;
      if(ex){
        if(typeof ex.clockMin === "number") S.clockMin = ex.clockMin;
        if(typeof ex.loiEvent === "boolean") S.loiEvent = ex.loiEvent;
        if(typeof ex.nhanhPhu === "boolean") S.nhanhPhu = ex.nhanhPhu;
        if(typeof ex.overtimeDone === "boolean") S.overtimeDone = ex.overtimeDone;
        if(typeof ex.gotTools === "boolean") S.gotTools = ex.gotTools;
        if(Array.isArray(ex.inv)) inv = ex.inv.slice();
      } else {
        S.clockMin = 840 + cnt * 10;
      }
      S.hintsUsed = d.so_goi_y_da_dung || 0;
      window.QD_HINTS_USED_BASE = S.hintsUsed;
      S.startTime = Date.now() - (d.thoi_gian_choi || 0) * 1000;
      S.ended = !!d.da_hoan_thanh; S.started = true;
      $("introOverlay").classList.remove("open");
      var hasExInv = !!(ex && Array.isArray(ex.inv) && ex.inv.length);
      if(hasExInv){
        inv = ex.inv.slice();
      } else {
        inv = ["filmlid"];
        if(S.p33Done){ inv.push("radio"); inv.push("driver"); }
        if(S.gotTools && !S.p36Done){ inv.push("magnet"); inv.push("cord"); }
        if(S.p36Done){ S.gotTools = true; inv.push("magnetline"); inv.push("screw"); }
        if(S.p38Done){ inv.push("page3"); inv.push("busticket"); }
      }
      selected = null;
      renderInv();
      renderClock();
      goRoom(MA_PHONG_TO_ROOM[d.ma_phong_hien_tai] || "A", 45);
      updateObjective();
      say("Đã tải bản lưu Chương 3. Tiếp tục tìm Trang sổ số 3 ở tiệm radio Chính Phát.");
      toast("Đã tải tiến trình Chương 3.");
    }).catch(function(err){
      toast(err.status === 404 && /ban luu/i.test(err.message || "") ? "Chưa có bản lưu Chương 3 nào trên máy chủ." : errText(err, "tải game"));
    });
  }
  function qdRefreshServerInv(){
    var box = $("serverInv");
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){
      $("gameUser").textContent = "Chưa đăng nhập: cần đăng nhập để tiếp tục Chương 3.";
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
    return { chap:3, state:Object.assign({}, S, { elapsedMs: Date.now() - S.startTime }), inv:inv.slice(), maLuu:maLuu, roomName:ROOM_NAMES[S.room]||"Mặt tiền tiệm", progress:($("objectiveText")?$("objectiveText").textContent:""), savedAt:Date.now() };
  };
  window.QD_RESTORE = function(snap){
    if(!snap || !snap.state) return false;
    Object.assign(S, snap.state); S.started = true; S.startTime = Date.now() - (snap.state.elapsedMs || 0);
    window.QD_HINTS_USED_BASE = S.hintsUsed || 0;
    inv = Array.isArray(snap.inv) ? snap.inv.slice() : []; if(snap.maLuu) maLuu = snap.maLuu; selected = null;
    $("introOverlay").classList.remove("open");
    renderInv(); renderClock(); syncSceneVisuals(); goRoom(S.room || "A", 45); updateObjective(); return true;
  };
  window.QD_SERVER_SAVE = function(){ if(S.started) qdSave(false); else toast("Bấm Tới trước cửa tiệm để bắt đầu chơi trước."); };
  window.QD_SERVER_LOAD = qdLoad;

  setupHotspots();
  qdRefreshServerInv();
  renderInv();
})();
