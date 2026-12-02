/* game.js: Chương 1 "Căn phòng khóa trái ở hẻm 41", chuẩn 100% docs/00-cot-truyen.md.
   3 phòng: Phòng trọ số 4 (A), Hành lang và cầu thang (B), Sân thượng phơi đồ (C).
   Đầy đủ 8/8 câu đố (1.1 -> 1.8), 4 đoạn thoại, đồng hồ 08:00 -> 09:40, biến cố 09:10, nhánh phụ.
   Đáp án đối chiếu ở server qua action=solve. Chỉ dùng id có sẵn trong game.html. */
(function(){
  "use strict";

  /* ================= DỮ LIỆU CHƯƠNG ================= */
  var ICONS = {
    hook: '<svg viewBox="0 0 48 48" fill="none" stroke="#c8c2b2" stroke-width="3.2" stroke-linecap="round"><path d="M24 6 q8 0 8 7 q0 6-8 7 v6"/><path d="M8 38 L24 26 L40 38 Z"/><path d="M24 38 q-6 0-6 5"/></svg>',
    dongkey: '<svg viewBox="0 0 48 48" fill="none" stroke="#cfa95c" stroke-width="3.4" stroke-linecap="round"><circle cx="15" cy="15" r="8"/><line x1="21" y1="21" x2="40" y2="40"/><line x1="33" y1="33" x2="39" y2="27"/><line x1="38" y1="38" x2="43" y2="32"/></svg>',
    mirror: '<svg viewBox="0 0 48 48" fill="none"><ellipse cx="24" cy="18" rx="11" ry="13" fill="#cfd8dc" stroke="#8f7a53" stroke-width="3"/><line x1="24" y1="31" x2="24" y2="44" stroke="#8f7a53" stroke-width="4" stroke-linecap="round"/></svg>',
    tape: '<svg viewBox="0 0 48 48" fill="none"><rect x="6" y="12" width="36" height="24" rx="3" fill="#23252b" stroke="#cfa95c" stroke-width="2.4"/><rect x="11" y="16" width="26" height="10" rx="1.5" fill="#e5d7b4"/><circle cx="17" cy="21" r="3" fill="#18191e"/><circle cx="31" cy="21" r="3" fill="#18191e"/><path d="M14 36 L17 30 H31 L34 36" stroke="#8f94a0" stroke-width="2"/></svg>',
    page1: '<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="6" width="28" height="36" rx="2" fill="#efe6cc" stroke="#8a6d3b" stroke-width="2.4"/><line x1="15" y1="15" x2="33" y2="15" stroke="#8a6d3b" stroke-width="2"/><line x1="15" y1="21" x2="33" y2="21" stroke="#8a6d3b" stroke-width="2"/><circle cx="31" cy="34" r="4" fill="#17181c"/></svg>'
  };
  var ITEM_NAMES = {
    hook: "Móc áo uốn cong",
    dongkey: "Chìa đồng",
    mirror: "Gương cầm tay",
    tape: "Cuộn băng ghi âm",
    page1: "Trang sổ số 1"
  };
  var ITEM_DESC = {
    hook: "Móc áo uốn cong thành móc câu trên dây phơi hành lang, kéo được đồ dưới gầm giường.",
    dongkey: "Chìa khóa nhỏ bằng đồng từ ngăn đáy chậu cây giấy, mở ngăn kéo số 6 tủ áo.",
    mirror: "Gương cầm tay nhỏ từ ngăn đáy chậu cây giấy, hứng được vệt nắng soi khe tối.",
    tape: "Cuộn băng cassette nhỏ lấy từ hộp thiếc dưới gầm giường. Lắp vào máy radio cassette trên bàn viết để nghe.",
    page1: "Trang sổ số 1 (19/01: sổ 240 kg, cân thật 226 kg), kẹp cuống vé rạp Lệ Thanh ghế G7."
  };
  /* ma_vat_pham trong bảng VAT_PHAM (backend/db/seed.sql) */
  var VAT_PHAM_IDS = { hook:9, dongkey:1, page1:2, mirror:10 };
  var ROOMS = ["A","B","C"];
  var ROOM_NAMES = { A:"Phòng trọ số 4", B:"Hành lang và cầu thang", C:"Sân thượng phơi đồ" };
  var ROOM_TO_MA_PHONG = { A:1, B:2, C:3 };
  var ENTRY_X = { A:88, A_WIN:12, B:13, B_STAIRS:82, C:82 };

  /* ================= 4 ĐOẠN THOẠI CHÍNH CHƯƠNG 1 ================= */
  var DIALOGUE_SCRIPTS = {
    "1.1": {
      title: "Đoạn thoại 1.1 · Đầu chương",
      lines: [
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ · Hẻm 41 (08:00)", text:"Phòng này bà chỉ mở khóa ngoài thôi đó An. Chốt trong chú con gài, bà không phá, phá là mang tiếng với người thuê sau." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Con trèo cửa sổ vào như hồi nhỏ được không bà?" },
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ", text:"Được, mà nhớ nè, ai hỏi thì cứ nói phòng chưa có người thuê. Mười ngày nay có hai người tới hỏi rồi, mặt mày không giống người đi thuê trọ đâu." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Chú con có dặn gì bà trước khi đi không?" },
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ", text:"Nó chỉ dặn một câu, sân thượng nhớ tưới cây dùm, tưới vừa hai vạch ca thôi kẻo úng rễ. Người sắp bỏ đi mà còn lo chậu cây giấy, con nghe có lạ không." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Không lạ đâu bà. Chú con giấu gì cũng giấu gần cây của chú." }
      ]
    },
    "1.2": {
      title: "Đoạn thoại 1.2 · Tý ở hành lang",
      lines: [
        { avatar:"T", speaker:"Lê Văn Tý", role:"Cháu bà Sáu Lành · Hành lang", text:"Anh An, cái móc áo này em thấy chú Bảo uốn sẵn từ tháng trước. Em hỏi thì chú nói, đồ dưới gầm giường thì phải kéo, thò tay vào là kẹt." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Chú còn dặn em chuyện gì nữa không?" },
        { avatar:"T", speaker:"Lê Văn Tý", role:"Cháu bà Sáu Lành", text:"Chú dặn ảnh gia đình thì đừng treo ngược. Em không hiểu, ảnh treo xuôi đó giờ mà anh." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Ảnh treo xuôi, nhưng người trong ảnh thì nhìn về phía chậu cây. Hồi nhỏ chú hay giấu thư sau lưng ảnh rồi soi đèn mới đọc được." },
        { avatar:"T", speaker:"Lê Văn Tý", role:"Cháu bà Sáu Lành", text:"Vậy để em canh cầu thang cho. Có người lạ lên là em huýt sáo liền." }
      ]
    },
    "1.3": {
      title: "Đoạn thoại 1.3 · Biến cố 09:10",
      lines: [
        { avatar:"!", speaker:"Người đàn ông lạ", role:"Qua điện thoại bàn hành lang · 09:10", text:"Tôi hỏi phòng số 4. Nghe nói người thuê cũ đi rồi. Tôi muốn tới xem phòng chiều nay." },
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ", text:"Phòng đó chưa dọn xong cậu ơi, đồ đạc còn nguyên, chưa cho thuê được đâu." },
        { avatar:"!", speaker:"Người đàn ông lạ", role:"Qua điện thoại bàn", text:"Đồ còn nguyên thì tốt. Nửa tiếng nữa tôi ghé, bà đừng cho ai vào trước." },
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ", text:"Cậu ghé thì ghé, cổng nhà trọ 09 giờ 40 là tôi khóa, trễ là đứng ngoài đó." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Nói nhỏ", text:"Bà nói đúng ý chú rồi. Từ giờ con chỉ ra vào bằng cửa sổ thôi." }
      ]
    },
    "1.4": {
      title: "Đoạn thoại 1.4 · Kết chương",
      lines: [
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ · Sân thượng", text:"Ống nhựa này chú con dặn bà, có ai hỏi thì nói là ống đựng hạt giống. Bà giữ đúng lời dặn, không mở ra lần nào." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Trong ống là một trang sổ của chú, đóng dấu quạ đen, kẹp cuống vé xem phim ở rạp Lệ Thanh. Chú muốn con tới rạp đó tiếp theo." },
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ", text:"Vậy là nó còn sống, phải không con?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Con chưa dám chắc. Nhưng người viết trang này viết rất tỉnh táo, nét chữ không run. Chú đang chờ con đi hết tuần của chú." },
        { avatar:"S", speaker:"Bà Sáu Lành", role:"Chủ nhà trọ", text:"Đi đi con. Cổng bà mở hé thêm mười phút nữa thôi đó." }
      ]
    }
  };

  /* ================= STATE ================= */
  var S = {
    room:"A", started:false, startTime:0, ended:false,
    clockMin:480, /* 08:00 = 480, 09:10 = 550, 09:40 = 580 */
    event0910:false, nhanhPhu:false,
    boltOpen:false, hookGot:false, tinOpen:false, photoDone:false,
    potDone:false, mirrorGot:false, tapeDone:false, paperDone:false,
    pipeDone:false, strangerDone:false,
    talk11:false, talk12:false, talk13:false, talk14:false,
    hintsUsed:0, sound:true
  };
  var inv = [];
  var selected = null;
  var maLuu = null;

  /* ================= DOM ================= */
  function $(id){ return document.getElementById(id); }
  var dialogueEl = $("dialogueText"), toastEl = $("toast");

  /* ================= ĐỒNG HỒ CHƯƠNG ================= */
  function fmtClock(m){
    var hh = Math.floor(m / 60), mm = m % 60;
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }
  function renderClock(){
    var el = $("gameClock");
    if(!el) return;
    el.textContent = fmtClock(S.clockMin) + " / 09:40";
    el.classList.toggle("warn", S.clockMin >= 550);
  }
  function tickClock(mins){
    S.clockMin += mins;
    if(S.clockMin >= 580 && !S.nhanhPhu && !S.pipeDone){
      S.nhanhPhu = true;
      toast("Đã tới 09:40: bà Sáu khóa cổng! Kích hoạt nhánh phụ nhờ Tý giữ trang sổ.");
    }
    renderClock();
  }

  /* ================= NHÂN VẬT: di chuyển + cầm nắm ================= */
  var playerEl = $("player"), heldEl = $("heldItem"), markerEl = $("clickMarker"), ringEl = $("targetRing"), shellEl = $("sceneShell");
  var playerX = 24, playerY = 93, targetX = 24, targetY = 93;
  var isWalking = false, pendingAction = null, pendingActName = null, keyDir = 0;
  var PICKUP_ACTS = { bed:1, wire:1, pot:1, tank:1 };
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
  function walkTo(x, y, after, actName){
    var domX = parseFloat(playerEl.style.left), domY = parseFloat(playerEl.style.top);
    if(!isNaN(domX)) playerX = domX;
    if(!isNaN(domY)) playerY = domY;
    targetX = Math.max(6, Math.min(94, x));
    targetY = Math.max(84, Math.min(97, y == null ? 93 : y));
    pendingAction = after || null;
    pendingActName = actName || null;
    if(after && Math.abs(targetX - playerX) < 14){
      isWalking = false;
      playerEl.classList.remove("walking");
      arrive();
      return;
    }
    showMarker(targetX, targetY);
    if(Math.abs(targetX - playerX) > 0.8) playerEl.classList.toggle("flip", targetX < playerX);
    isWalking = true;
    playerEl.classList.add("walking");
  }
  function arrive(){
    isWalking = false;
    playerEl.classList.remove("walking");
    paintPlayer();
    if(pendingAction){
      var fn = pendingAction, an = pendingActName;
      pendingAction = null; pendingActName = null;
      if(an && PICKUP_ACTS[an]) bendPickup();
      setTimeout(fn, (an && PICKUP_ACTS[an]) ? 240 : 60);
    }
  }
  var lastTs = 0;
  function loop(ts){
    var dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    if(S.started && !anyModalOpen()){
      if(keyDir !== 0){
        pendingAction = null; isWalking = false;
        playerX = Math.max(6, Math.min(94, playerX + keyDir * 28 * dt));
        targetX = playerX; targetY = playerY;
        playerEl.classList.toggle("flip", keyDir < 0);
        playerEl.classList.add("walking");
        paintPlayer();
      } else if(isWalking){
        var dx = targetX - playerX, dy = targetY - playerY;
        var d = Math.sqrt(dx*dx + dy*dy);
        if(d < 0.8){ playerX = targetX; playerY = targetY; arrive(); }
        else {
          var sp = 44 * dt;
          playerX += dx / d * Math.min(sp, d);
          playerY += dy / d * Math.min(sp * 0.55, Math.abs(dy));
          playerEl.classList.add("walking");
          paintPlayer();
        }
      } else playerEl.classList.remove("walking");
    }
    requestAnimationFrame(loop);
  }
  paintPlayer();
  requestAnimationFrame(loop);
  document.addEventListener("keydown", function(e){
    if($("chatOverlay").classList.contains("open") && (e.key === "e" || e.key === "E")){
      e.preventDefault();
      var nxt = $("chatNext");
      if(nxt && !nxt.classList.contains("hidden")) nxt.click();
      return;
    }
    if(e.key === "Escape"){
      if($("closeOverlay").classList.contains("open")) closeModal();
      if($("chatOverlay").classList.contains("open")) closeChat();
      return;
    }
    if(!S.started || anyModalOpen()) return;
    if(e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keyDir = -1;
    else if(e.key === "ArrowRight" || e.key === "d" || e.key === "D") keyDir = 1;
    else if(e.key === "e" || e.key === "E") interactNearest();
  });
  document.addEventListener("keyup", function(e){
    if(["ArrowLeft","ArrowRight","a","A","d","D"].indexOf(e.key) >= 0) keyDir = 0;
  });
  function interactNearest(){
    var scene = document.querySelector(".scene.active");
    var best = null, bestD = 1e9;
    scene.querySelectorAll(".hotspot").forEach(function(h){
      if(h.style.display === "none") return;
      var d = Math.abs(parseFloat(h.style.left) + parseFloat(h.style.width) / 2 - playerX);
      if(d < bestD){ bestD = d; best = h; }
    });
    if(best) best.click();
  }
  shellEl.addEventListener("click", function(e){
    if(!S.started || anyModalOpen()) return;
    if(e.target.closest(".hotspot") || e.target.closest(".player")) return;
    var r = shellEl.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * 100;
    var y = (e.clientY - r.top) / r.height * 100;
    if(y < 58) y = 93;
    walkTo(x, Math.max(86, Math.min(97, y)), null, null);
  });

  /* ================= ÂM THANH (Web Audio) ================= */
  var actx = null;
  function ac(){ if(!actx){ try{ actx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ actx = null; } } if(actx && actx.state === "suspended") actx.resume(); return actx; }
  function tone(f, t, dur, type, g){
    if(!S.sound) return; var c = ac(); if(!c) return;
    var o = c.createOscillator(), gn = c.createGain();
    o.type = type || "sine"; o.frequency.value = f;
    gn.gain.setValueAtTime(g || 0.08, c.currentTime + (t || 0));
    gn.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + (t || 0) + dur);
    o.connect(gn); gn.connect(c.destination);
    o.start(c.currentTime + (t || 0)); o.stop(c.currentTime + (t || 0) + dur + 0.05);
  }
  function sndClick(){ tone(620, 0, 0.06, "triangle", 0.05); }
  function sndPickup(){ tone(523,0,0.12,"sine",0.08); tone(784,0.09,0.18,"sine",0.08); }
  function sndError(){ tone(140,0,0.22,"sawtooth",0.06); }
  function sndUnlock(){ tone(392,0,0.1,"square",0.05); tone(587,0.1,0.14,"square",0.05); tone(880,0.22,0.3,"sine",0.07); }
  function sndBell(){ tone(440, 0, 0.45, "sine", 0.11); tone(880, 0, 0.35, "triangle", 0.05); }
  function sndPhoneRing(){ tone(740, 0, 0.12, "square", 0.05); tone(620, 0.14, 0.12, "square", 0.05); }

  /* ================= GIAO DIỆN PHỤ & HỘI THOẠI ================= */
  var typeTimer = null;
  function say(text){
    clearInterval(typeTimer);
    dialogueEl.textContent = "";
    var i = 0;
    typeTimer = setInterval(function(){
      i++;
      dialogueEl.textContent = text.slice(0, i);
      if(i >= text.length) clearInterval(typeTimer);
    }, 11);
  }
  var toastTimer = null;
  function toast(text){
    toastEl.textContent = text; toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2800);
  }
  function openModal(html){ $("closeCard").innerHTML = html; $("closeOverlay").classList.add("open"); bindClose(); }
  function closeModal(){ $("closeOverlay").classList.remove("open"); }
  function bindClose(){
    $("closeCard").querySelectorAll("[data-close]").forEach(function(b){
      b.addEventListener("click", function(){ sndClick(); closeModal(); });
    });
  }
  $("closeOverlay").addEventListener("click", function(e){ if(e.target === this) closeModal(); });
  function setObjective(t){ $("objectiveText").textContent = t; }
  function solvedCount(){
    return Object.keys(CAU_DO_FLAGS).filter(function(ma){ return S[CAU_DO_FLAGS[ma]]; }).length;
  }
  function updateObjective(){
    var n = solvedCount();
    var p = "[" + n + "/8] ";
    if(S.strangerDone){ setObjective(p + "Hoàn thành Chương 1! Đã giữ an toàn Trang sổ số 1."); return; }
    if(!S.boltOpen){ setObjective(p + "Mở chốt cửa gỗ bên phải theo rãnh chữ L để ra Hành lang."); return; }
    if(!S.hookGot && !S.tinOpen){ setObjective(p + "Ra Hành lang lấy vật có móc trên dây phơi để kéo hộp thiếc dưới gầm giường."); return; }
    if(!S.tinOpen){ setObjective(p + "Về Phòng trọ số 4, chọn Móc áo uốn cong trong túi đồ để kéo hộp thiếc dưới gầm giường."); return; }
    if(!S.photoDone){ setObjective(p + "Kiểm tra Bức ảnh gia đình treo cạnh bàn viết (thử soi dưới đèn bàn)."); return; }
    if(!S.potDone){ setObjective(p + "Làm theo dòng chữ sau ảnh với Chậu cây giấy trong phòng."); return; }
    if(!S.tapeDone){ setObjective(p + "Chạm bàn viết, bật Radio cassette nghe cuộn băng và đếm tiếng chuông."); return; }
    if(!S.paperDone){ setObjective(p + "Chọn Chìa đồng trong túi đồ để mở ngăn kéo tương ứng ở Tủ áo gỗ."); return; }
    if(!S.pipeDone){ setObjective(p + "Qua Cửa sổ lên Sân thượng, chọn Gương cầm tay soi khe tối dưới bồn nước."); return; }
    setObjective(p + "Quay lại Phòng trọ số 4 qua Cửa sổ, trả lời người lạ đứng ngoài hành lang.");
  }
  function pulseItem(id){
    var el = document.querySelector('#inventory .slot[data-item="' + id + '"]');
    if(!el) return;
    el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse");
    toast("Hãy bấm chọn " + ITEM_NAMES[id] + " ở Túi đồ rồi chạm lại!");
  }
  function shake(el){ el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }

  /* Khung hội thoại Visual Novel #chatOverlay (chân dung SVG + gõ từng chữ) */
  var PORTRAITS = {
    A: '<svg viewBox="0 0 80 80"><defs><radialGradient id="c1chr_pA_bg" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#2c3d38"/><stop offset="100%" stop-color="#101513"/></radialGradient><linearGradient id="c1chr_pA_skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5caa8"/><stop offset="55%" stop-color="#d6b593"/><stop offset="100%" stop-color="#b58f6c"/></linearGradient><linearGradient id="c1chr_pA_hair" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#302b27"/><stop offset="45%" stop-color="#1b1816"/><stop offset="100%" stop-color="#0e0c0b"/></linearGradient><linearGradient id="c1chr_pA_jacket" x1="0" y1="0" x2="1" y2="0.8"><stop offset="0%" stop-color="#4e6961"/><stop offset="50%" stop-color="#394f49"/><stop offset="100%" stop-color="#24332f"/></linearGradient><linearGradient id="c1chr_pA_shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0e8d4"/><stop offset="100%" stop-color="#c9bea2"/></linearGradient><linearGradient id="c1chr_pA_strap" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c5f41"/><stop offset="100%" stop-color="#453220"/></linearGradient><linearGradient id="c1chr_pA_brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d58c"/><stop offset="100%" stop-color="#9e7832"/></linearGradient></defs><rect width="80" height="80" fill="url(#c1chr_pA_bg)"/><path d="M13 80 Q40 56 67 80 Z" fill="url(#c1chr_pA_jacket)" stroke="#18130f" stroke-width="2" stroke-linejoin="round"/><polygon points="31,59 40,77 49,59" fill="url(#c1chr_pA_shirt)" stroke="#18130f" stroke-width="1.4"/><path d="M31 59 L24 68 L35 72 Z M49 59 L56 68 L45 72 Z" fill="#4a635b" stroke="#18130f" stroke-width="1.4" stroke-linejoin="round"/><path d="M54 61 L23 80" stroke="#18130f" stroke-width="6.2" stroke-linecap="round"/><path d="M54 61 L23 80" stroke="url(#c1chr_pA_strap)" stroke-width="3.8" stroke-linecap="round"/><rect x="37" y="68" width="6" height="6.5" rx="1" transform="rotate(32 40 71)" fill="url(#c1chr_pA_brass)" stroke="#18130f" stroke-width="1"/><rect x="34" y="48" width="12" height="14" rx="3" fill="url(#c1chr_pA_skin)" stroke="#18130f" stroke-width="1.6"/><path d="M34.5 53 Q40 58 45.5 53 V56 Q40 60 34.5 56 Z" fill="#8f6c4f" opacity=".5"/><ellipse cx="24" cy="38" rx="3.2" ry="5" fill="#cfa988" stroke="#18130f" stroke-width="1.5"/><ellipse cx="56" cy="38" rx="3.2" ry="5" fill="#cfa988" stroke="#18130f" stroke-width="1.5"/><path d="M25 32 C25 14 55 14 55 32 L54 44 C53.5 52 46 57 40 57 C34 57 26.5 52 26 44 Z" fill="url(#c1chr_pA_skin)" stroke="#18130f" stroke-width="2"/><path d="M46 42 Q52 47 44 55 Q51 52 53.5 44 Z" fill="#9c785a" opacity=".36"/><path d="M23.5 34 C22 13 36 8 46.5 10 C55.5 12 58 22 56.5 34.5 C52 23.5 45.5 21 37 23 C31 24.5 27 28.5 23.5 34 Z" fill="url(#c1chr_pA_hair)" stroke="#18130f" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 17 Q38 25 43.5 22 M41 15 Q46 21 51 21" stroke="#18130f" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M30 16 Q38 11 49 13.5" stroke="#4a433d" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".6"/><path d="M29.5 33 Q33.2 31.6 37 33.8 M43 33.8 Q46.8 31.6 50.5 33" stroke="#18130f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="33.5" cy="39" r="2.4" fill="#14110e"/><circle cx="46.5" cy="39" r="2.4" fill="#14110e"/><circle cx="32.8" cy="38.2" r=".7" fill="#f5efe0"/><circle cx="45.8" cy="38.2" r=".7" fill="#f5efe0"/><path d="M40 38.5 L39 45.5 L41.5 46" stroke="#8f6c4f" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M35 50.5 Q40 49.5 45 50.5" stroke="#6b4a38" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    S: '<svg viewBox="0 0 80 80"><defs><radialGradient id="c1chr_pS_bg" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#3b2633"/><stop offset="100%" stop-color="#140d11"/></radialGradient><linearGradient id="c1chr_pS_skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0c4a6"/><stop offset="55%" stop-color="#cca98a"/><stop offset="100%" stop-color="#ab8869"/></linearGradient><linearGradient id="c1chr_pS_hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4d4845"/><stop offset="50%" stop-color="#2e2a28"/><stop offset="100%" stop-color="#1a1716"/></linearGradient><linearGradient id="c1chr_pS_ao" x1="0" y1="0" x2="1" y2="0.8"><stop offset="0%" stop-color="#7a4c64"/><stop offset="50%" stop-color="#5d384c"/><stop offset="100%" stop-color="#3c2231"/></linearGradient><linearGradient id="c1chr_pS_pin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d68e"/><stop offset="100%" stop-color="#9e7832"/></linearGradient></defs><rect width="80" height="80" fill="url(#c1chr_pS_bg)"/><path d="M13 80 Q40 56 67 80 Z" fill="url(#c1chr_pS_ao)" stroke="#18130f" stroke-width="2" stroke-linejoin="round"/><path d="M31 62 Q40 70 49 62" fill="none" stroke="#2a1621" stroke-width="1.6"/><line x1="40" y1="66" x2="40" y2="80" stroke="#2a1621" stroke-width="1.6"/><circle cx="40" cy="72" r="1.8" fill="#e6dec8" stroke="#18130f" stroke-width=".7"/><line x1="8" y1="29" x2="26" y2="46" stroke="url(#c1chr_pS_pin)" stroke-width="2.4" stroke-linecap="round"/><circle cx="8" cy="29" r="2.6" fill="#ebd088" stroke="#18130f" stroke-width="1"/><circle cx="19.5" cy="39" r="9.5" fill="url(#c1chr_pS_hair)" stroke="#18130f" stroke-width="1.7"/><path d="M14 36 Q19 33 24 37 M14 42 Q19 40 24 43" stroke="#a6a19c" stroke-width="1.2" fill="none" opacity=".75"/><rect x="34" y="48" width="12" height="14" rx="3" fill="url(#c1chr_pS_skin)" stroke="#18130f" stroke-width="1.6"/><path d="M34.5 53 Q40 58 45.5 53 V56 Q40 60 34.5 56 Z" fill="#8c6a4d" opacity=".45"/><ellipse cx="25" cy="38" rx="3" ry="4.8" fill="#cca98a" stroke="#18130f" stroke-width="1.4"/><ellipse cx="55.5" cy="38" rx="3" ry="4.8" fill="#cca98a" stroke="#18130f" stroke-width="1.4"/><circle cx="25" cy="43" r="1.6" fill="#e8cc84" stroke="#18130f" stroke-width=".7"/><circle cx="55.5" cy="43" r="1.6" fill="#e8cc84" stroke="#18130f" stroke-width=".7"/><path d="M26 32 C26 15 55 15 55 32 L54 44 C53.5 52 46 57 40 57 C34 57 26.5 52 26 44 Z" fill="url(#c1chr_pS_skin)" stroke="#18130f" stroke-width="2"/><path d="M46 42 Q52 47 44 55 Q51 52 53.5 44 Z" fill="#9c7a5c" opacity=".36"/><path d="M31 45 Q33 48 34.5 50 M49 45 Q47 48 45.5 50" stroke="#8f6c4f" stroke-width="1" fill="none" opacity=".65"/><path d="M24.8 33.5 C25.5 14.5 41 11 55.5 20.5 C57 25.5 56.5 31 55 34.5 C49 24.5 39 23.5 24.8 33.5 Z" fill="url(#c1chr_pS_hair)" stroke="#18130f" stroke-width="1.6" stroke-linejoin="round"/><path d="M29 24 Q39 17 51 22 M33 20 Q42 16 49 18.5" stroke="#b3aea8" stroke-width="1.2" fill="none" opacity=".7"/><path d="M30.5 33 Q33.8 31.8 37.2 34 M43.5 34 Q46.8 31.8 50.2 33" stroke="#2c2724" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="34" cy="39" r="2.3" fill="#14110e"/><circle cx="46.8" cy="39" r="2.3" fill="#14110e"/><circle cx="33.4" cy="38.3" r=".65" fill="#f5efe0"/><circle cx="46.2" cy="38.3" r=".65" fill="#f5efe0"/><path d="M40.2 38.5 L39.2 45 L41.5 45.5" stroke="#8f6c4f" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M35.2 50.5 Q40 49.2 44.8 50.5" stroke="#6b4a38" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>',
    T: '<svg viewBox="0 0 80 80"><defs><radialGradient id="c1chr_pT_bg" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#233742"/><stop offset="100%" stop-color="#0d1418"/></radialGradient><linearGradient id="c1chr_pT_skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e3c8aa"/><stop offset="55%" stop-color="#d4b493"/><stop offset="100%" stop-color="#b5906e"/></linearGradient><linearGradient id="c1chr_pT_hair" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#332e2a"/><stop offset="45%" stop-color="#1d1a18"/><stop offset="100%" stop-color="#100e0d"/></linearGradient><linearGradient id="c1chr_pT_polo" x1="0" y1="0" x2="1" y2="0.8"><stop offset="0%" stop-color="#608194"/><stop offset="50%" stop-color="#486575"/><stop offset="100%" stop-color="#2e4450"/></linearGradient></defs><rect width="80" height="80" fill="url(#c1chr_pT_bg)"/><path d="M13 80 Q40 56 67 80 Z" fill="url(#c1chr_pT_polo)" stroke="#18130f" stroke-width="2" stroke-linejoin="round"/><polygon points="33,59 40,75 47,59" fill="url(#c1chr_pT_skin)" stroke="#18130f" stroke-width="1.3"/><path d="M32 59 L26 68 L36 70 Z M48 59 L54 68 L44 70 Z" fill="#6b8ea3" stroke="#18130f" stroke-width="1.4" stroke-linejoin="round"/><line x1="40" y1="73" x2="40" y2="80" stroke="#1f313b" stroke-width="1.5"/><circle cx="40" cy="76.5" r="1.4" fill="#e6dec8" stroke="#18130f" stroke-width=".6"/><rect x="34" y="48" width="12" height="14" rx="3" fill="url(#c1chr_pT_skin)" stroke="#18130f" stroke-width="1.6"/><path d="M34.5 53 Q40 58 45.5 53 V56 Q40 60 34.5 56 Z" fill="#8f6c4f" opacity=".5"/><ellipse cx="24" cy="38" rx="3.2" ry="4.8" fill="#cca988" stroke="#18130f" stroke-width="1.5"/><ellipse cx="56" cy="38" rx="3.2" ry="4.8" fill="#cca988" stroke="#18130f" stroke-width="1.5"/><path d="M25 32 C25 14 55 14 55 32 L54 44 C53.5 52 46 57 40 57 C34 57 26.5 52 26 44 Z" fill="url(#c1chr_pT_skin)" stroke="#18130f" stroke-width="2"/><path d="M46 42 Q52 47 44 55 Q51 52 53.5 44 Z" fill="#a88363" opacity=".36"/><ellipse cx="31.5" cy="45" rx="3.5" ry="1.8" fill="#c78d73" opacity=".28"/><ellipse cx="48.5" cy="45" rx="3.5" ry="1.8" fill="#c78d73" opacity=".28"/><path d="M23.5 34.5 C21.5 18 30 9.5 41.5 10.5 C51.5 11 58.5 18 56.5 34.5 C53 25 47.5 21 41.5 22.5 C37.5 23.5 35 26.5 32.5 24 C28.5 25.5 26 29.5 23.5 34.5 Z" fill="url(#c1chr_pT_hair)" stroke="#18130f" stroke-width="1.6" stroke-linejoin="round"/><path d="M34 12 Q39 18 44 14.5 M45 13 Q50 19 54 23" stroke="#453f3a" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".6"/><path d="M37.5 21 Q41 27.5 45 22.5" stroke="#18130f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M29.5 33 Q33 31.4 37 33.4 M43 33.4 Q47 31.4 50.5 33" stroke="#18130f" stroke-width="1.9" fill="none" stroke-linecap="round"/><circle cx="33.5" cy="39" r="2.4" fill="#14110e"/><circle cx="46.5" cy="39" r="2.4" fill="#14110e"/><circle cx="32.8" cy="38.2" r=".7" fill="#f5efe0"/><circle cx="45.8" cy="38.2" r=".7" fill="#f5efe0"/><path d="M40 38.5 L39 45 L41.3 45.4" stroke="#967458" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M35 50 Q40 52 45.2 49.8" stroke="#6b4a38" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>',
    "!": '<svg viewBox="0 0 80 80"><defs><radialGradient id="c1chr_pX_bg" cx="50%" cy="30%" r="72%"><stop offset="0%" stop-color="#4a1c1a"/><stop offset="55%" stop-color="#211011"/><stop offset="100%" stop-color="#0b0809"/></radialGradient><linearGradient id="c1chr_pX_coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2a2b30"/><stop offset="50%" stop-color="#17181c"/><stop offset="100%" stop-color="#0b0c0e"/></linearGradient><linearGradient id="c1chr_pX_hat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#383432"/><stop offset="60%" stop-color="#1d1b1c"/><stop offset="100%" stop-color="#0d0c0d"/></linearGradient><radialGradient id="c1chr_pX_eye" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff8a7a"/><stop offset="55%" stop-color="#d9443b"/><stop offset="100%" stop-color="#7a1612"/></radialGradient></defs><rect width="80" height="80" fill="url(#c1chr_pX_bg)"/><path d="M8 80 Q24 58 40 60 Q56 58 72 80 Z" fill="url(#c1chr_pX_coat)" stroke="#09090b" stroke-width="2"/><path d="M22 61 L30 50 L36 69 L28 73 Z M58 61 L50 50 L44 69 L52 73 Z" fill="#232429" stroke="#0d0d10" stroke-width="1.6" stroke-linejoin="round"/><path d="M23 61 L30 51 M57 61 L50 51" stroke="#6e3a36" stroke-width="1" opacity=".6"/><path d="M26 36 C26 24 54 24 54 36 L52 49 C51 55 45 59 40 59 C35 59 29 55 28 49 Z" fill="#121215" stroke="#08080a" stroke-width="1.6"/><path d="M27 42 Q30 52 38 56" stroke="#5c2d29" stroke-width="1.2" fill="none" opacity=".55"/><path d="M24 27 L27 14 Q40 9 53 14 L56 27 Z" fill="url(#c1chr_pX_hat)" stroke="#0a0a0c" stroke-width="1.6" stroke-linejoin="round"/><path d="M25.5 23.5 Q40 20.5 54.5 23.5 L55.5 27 Q40 24 24.5 27 Z" fill="#5e2421"/><path d="M11 31 Q40 20 69 31 Q40 35 11 31 Z" fill="url(#c1chr_pX_hat)" stroke="#0a0a0c" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 30.5 Q40 22.5 64 30.5" stroke="#78423c" stroke-width="1" fill="none" opacity=".55"/><path d="M29 37 L37 38.5 M43 38.5 L51 37" stroke="#09090b" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="33.5" cy="41.5" rx="2.7" ry="1.9" fill="url(#c1chr_pX_eye)"/><ellipse cx="46.5" cy="41.5" rx="2.7" ry="1.9" fill="url(#c1chr_pX_eye)"/><circle cx="33.5" cy="41.5" r=".8" fill="#ffe8d6"/><circle cx="46.5" cy="41.5" r=".8" fill="#ffe8d6"/></svg>',
    B: '<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1a1712"/><circle cx="40" cy="40" r="26" fill="#2b241a" stroke="#cfa95c" stroke-width="2"/><path d="M28 52 q-2-14 8-20 q3-8 12-9 q9 0 11 7 q8 3 7 12 q-1 8-7 10 z" fill="#111216"/><circle cx="50" cy="31" r="2.2" fill="#f5e3a8"/></svg>'
  };
  var chatQueue = [], chatIdx = 0, chatDoneCb = null, chatTypeTimer = null, chatFullText = "";
  function finishChatTyping(){
    if(chatTypeTimer){ clearInterval(chatTypeTimer); chatTypeTimer = null; }
    $("chatBody").textContent = chatFullText;
  }
  function closeChat(){
    if(chatTypeTimer){ clearInterval(chatTypeTimer); chatTypeTimer = null; }
    $("chatOverlay").classList.remove("open");
    chatQueue = [];
    if(typeof chatDoneCb === "function"){
      var cb = chatDoneCb; chatDoneCb = null; cb();
    }
  }
  function paintChatStep(){
    var line = chatQueue[chatIdx];
    if(!line){ closeChat(); return; }
    if(chatTypeTimer){ clearInterval(chatTypeTimer); chatTypeTimer = null; }
    $("chatAvatar").innerHTML = PORTRAITS[line.avatar] || PORTRAITS.A;
    $("chatSpeaker").textContent = line.speaker || "";
    $("chatRole").textContent = line.role || "";
    $("chatChoices").innerHTML = "";
    chatFullText = line.text || "";
    $("chatBody").textContent = "";
    var i = 0;
    chatTypeTimer = setInterval(function(){
      i += 2;
      $("chatBody").textContent = chatFullText.slice(0, i);
      if(i >= chatFullText.length){ clearInterval(chatTypeTimer); chatTypeTimer = null; }
    }, 16);
    var nxt = $("chatNext");
    nxt.classList.remove("hidden");
    nxt.textContent = (chatIdx >= chatQueue.length - 1) ? "Đóng [E]" : "Tiếp tục [E] ▸";
  }
  function advanceChat(){
    if(chatTypeTimer){ finishChatTyping(); return; }
    if(!chatQueue.length){ closeChat(); return; }
    sndClick();
    chatIdx++;
    if(chatIdx >= chatQueue.length) closeChat();
    else paintChatStep();
  }
  function playDialogue(scriptKey, onFinish){
    var sc = DIALOGUE_SCRIPTS[scriptKey];
    if(!sc){ if(onFinish) onFinish(); return; }
    chatQueue = sc.lines.slice();
    chatIdx = 0;
    chatDoneCb = onFinish || null;
    paintChatStep();
    $("chatOverlay").classList.add("open");
  }
  function openDialogueArchive(){
    if(chatTypeTimer){ clearInterval(chatTypeTimer); chatTypeTimer = null; }
    chatQueue = [];
    var clues = [
      "• Lời bà Sáu: phòng chưa cho thuê lại, đồ đạc trong phòng là của bà cho mượn. Cổng khóa lúc 09:40."
    ];
    if(S.photoDone) clues.push("• Sau bức ảnh gia đình: Xoay chậu cây theo vết xước trên nền, cây khát nước thì sổ cũng khát.");
    if(S.potDone) clues.push("• Ngăn đáy chậu cây: đã lấy Chìa đồng và Gương cầm tay.");
    if(S.tapeDone) clues.push("• Cuộn băng: 6 tiếng chuông nhà thờ (ngăn kéo số 6 tủ áo). Sau 09:10 chỉ đi qua Cửa sổ.");
    if(S.paperDone) clues.push("• Tờ giấy gấp nếp cũ: hình Bồn nước trên sân thượng, mũi tên chỉ xuống chân bồn.");
    if(S.pipeDone) clues.push("• Trang sổ số 1 (19/01): sổ 240 kg, cân thật 226 kg. Kẹp cuống vé rạp Lệ Thanh ghế G7.");

    var items = [
      { key:"1.1", label:"Đoạn thoại 1.1: Bà Sáu Lành ở cửa phòng số 4" },
      { key:"1.2", label:"Đoạn thoại 1.2: Tý ở hành lang (sau câu 1.3)", locked:!S.talk12 },
      { key:"1.3", label:"Đoạn thoại 1.3: Cuộc điện thoại lạ lúc 09:10", locked:!S.talk13 },
      { key:"1.4", label:"Đoạn thoại 1.4: Bà Sáu Lành kết chương", locked:!S.talk14 }
    ];
    $("chatAvatar").innerHTML = PORTRAITS.B;
    $("chatSpeaker").textContent = "Cuốn sổ bìa đen · Chương 1 (" + solvedCount() + "/8 câu)";
    $("chatRole").textContent = "Đồng hồ: " + fmtClock(S.clockMin) + " / 09:40";
    $("chatBody").innerHTML = '<div class="vn-clues">' + clues.map(function(c){ return "<div>" + c + "</div>"; }).join("") + "</div>";
    var chBox = $("chatChoices");
    chBox.innerHTML = "";
    items.forEach(function(it){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chat-choice";
      b.disabled = !!it.locked;
      b.textContent = it.locked ? (it.label + " (Chưa mở)") : it.label;
      if(!it.locked){
        b.addEventListener("click", function(){ playDialogue(it.key); });
      }
      chBox.appendChild(b);
    });
    $("chatNext").classList.add("hidden");
    $("chatOverlay").classList.add("open");
  }
  $("chatNext").addEventListener("click", advanceChat);
  $("chatBody").addEventListener("click", function(){
    if(chatQueue.length) advanceChat();
  });
  $("chatClose").addEventListener("click", function(){ sndClick(); closeChat(); });
  $("chatOverlay").addEventListener("click", function(e){ if(e.target === this) closeChat(); });
  $("btnChat").addEventListener("click", function(){ sndClick(); openDialogueArchive(); });

  /* ================= TÚI ĐỒ ================= */
  function has(id){ return inv.indexOf(id) >= 0; }
  function addItem(id){
    if(has(id)) return;
    inv.push(id); renderInv(); sndPickup();
    toast("Đã nhặt: " + ITEM_NAMES[id]);
  }
  function removeItem(id){
    var i = inv.indexOf(id);
    if(i < 0) return;
    inv.splice(i, 1);
    if(selected === id) selected = null;
    renderInv();
  }
  function renderInv(){
    var box = $("inventory"); box.innerHTML = "";
    updateHeld();
    if(inv.length === 0){
      box.innerHTML = '<div class="inv-empty">Túi trống. Chạm vào đồ vật trong phòng, An sẽ tự bước tới kiểm tra hoặc nhặt.</div>';
      return;
    }
    inv.forEach(function(id){
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-item", id);
      b.className = "slot filled" + (selected === id ? " selected" : "");
      b.innerHTML = ICONS[id] + '<span class="nm">' + ITEM_NAMES[id] + "</span>";
      b.setAttribute("aria-label", ITEM_NAMES[id]);
      b.addEventListener("click", function(){
        sndClick();
        if(selected === id){ selected = null; say("An cất " + ITEM_NAMES[id].toLowerCase() + " lại vào túi."); }
        else { selected = id; say("An cầm " + ITEM_NAMES[id].toLowerCase() + " trên tay phải. " + ITEM_DESC[id]); }
        renderInv();
      });
      box.appendChild(b);
    });
  }

  /* ================= SERVER: nhặt đồ và giải đố ================= */
  function serverUnavailable(err){
    return !err.status || err.status === 401 || err.status === 404;
  }
  function serverPickup(id){
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){
      return Promise.resolve(true);
    }
    return QD.api("pickup", { method:"POST", body:{ ma_vat_pham: VAT_PHAM_IDS[id] } }).then(function(){
      qdRefreshServerInv();
      return true;
    }, function(err){
      if(serverUnavailable(err)){ return true; }
      toast("Server từ chối nhặt đồ: " + err.message);
      return false;
    });
  }
  function serverSolve(maCauDo, thaoTac, onOk, onFail){
    var body = { ma_cau_do: maCauDo, dap_an: thaoTac };
    if(maLuu) body.ma_luu = maLuu;
    QD.api("solve", { method:"POST", body: body }).then(function(res){
      var d = (res && res.data) || {};
      if(d.ma_luu) maLuu = d.ma_luu;
      if(d.correct !== true){ sndError(); onFail("Chưa đúng, thử lại."); return; }
      var v = d.vat_pham_thuong;
      var ma = (v && typeof v === "object") ? v.ma_vat_pham : v;
      Object.keys(VAT_PHAM_IDS).forEach(function(k){ if(VAT_PHAM_IDS[k] === Number(ma)) addItem(k); });
      tickClock(10);
      qdRefreshServerInv();
      onOk();
      updateObjective();
    }, function(err){
      sndError();
      if(err.status === 401) onFail("Cần đăng nhập để giải đố.");
      else if(serverUnavailable(err)) onFail("Chưa kiểm tra được vì chưa kết nối server (" + err.message + ").");
      else onFail("Server báo: " + err.message + ".");
    });
  }

  /* ================= PHÒNG & ĐỒ HỌA TRẠNG THÁI ================= */
  function syncSceneVisuals(){
    if($("deskLampGlow")) $("deskLampGlow").style.display = S.photoDone ? "block" : "none";
    if($("tinUnderBed")) $("tinUnderBed").style.display = S.tinOpen ? "none" : "block";
    if($("potDoneGlow")) $("potDoneGlow").style.display = S.potDone ? "block" : "none";
    if($("hookOnWire")) $("hookOnWire").style.display = S.hookGot ? "none" : "block";
    if($("phoneRingGlow")) $("phoneRingGlow").style.display = S.event0910 ? "block" : "none";
    if($("pipesUnderTank")) $("pipesUnderTank").style.display = S.pipeDone ? "block" : "none";
    if($("doorGlow")) $("doorGlow").style.display = S.boltOpen ? "block" : "none";
  }
  function setupHotspots(){
    $("roomName").textContent = ROOM_NAMES[S.room];
    $("roomTag").textContent = ROOM_NAMES[S.room];
    $("navLeft").style.display = "none";
    $("navRight").style.display = "none";
    renderClock();
    syncSceneVisuals();
  }
  function goRoom(r, entryX){
    S.room = r;
    ROOMS.forEach(function(k){ $("scene-" + k).classList.toggle("active", k === r); });
    $("roomName").textContent = ROOM_NAMES[r];
    $("roomTag").textContent = ROOM_NAMES[r];
    isWalking = false; pendingAction = null; playerEl.classList.remove("walking");
    if(typeof entryX === "number"){ playerX = entryX; targetX = entryX; }
    playerY = 93; targetY = 93; paintPlayer();
    say(ROOM_NAMES[r]);
    sndClick();
  }

  /* ================= CÂU ĐỐ 1.1: chốt cửa rãnh chữ L ================= */
  var BOLT_MOVES = { keo:"Kéo thẳng ra", xuong:"Đẩy xuống", trai:"Trượt sang trái", phai:"Trượt sang phải" };
  var BOLT_POS = { "":[114,48], keo:[114,48], xuong:[114,126], trai:[50,126], phai:[114,126] };
  function boltSVG(lastMove){
    var k = BOLT_POS[lastMove] || BOLT_POS[""];
    var rodShift = (lastMove === "trai") ? -24 : 0;
    return '<svg viewBox="0 0 180 180" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p11_wood" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#6e4930"/><stop offset="48%" stop-color="#4f321f"/><stop offset="100%" stop-color="#311d11"/>' +
        '</linearGradient>' +
        '<linearGradient id="p11_plate" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#5c4b3b"/><stop offset="50%" stop-color="#3a2f26"/><stop offset="100%" stop-color="#221b15"/>' +
        '</linearGradient>' +
        '<linearGradient id="p11_rod" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#e5ca84"/><stop offset="45%" stop-color="#b48d43"/><stop offset="100%" stop-color="#664b1d"/>' +
        '</linearGradient>' +
        '<radialGradient id="p11_brass" cx="35%" cy="32%" r="65%">' +
          '<stop offset="0%" stop-color="#f7e2a4"/><stop offset="52%" stop-color="#c99e4c"/><stop offset="100%" stop-color="#6b4d1b"/>' +
        '</radialGradient>' +
        '<radialGradient id="p11_knob" cx="34%" cy="30%" r="68%">' +
          '<stop offset="0%" stop-color="#fff0bc"/><stop offset="40%" stop-color="#d8ae58"/><stop offset="82%" stop-color="#8f6724"/><stop offset="100%" stop-color="#4d340f"/>' +
        '</radialGradient>' +
      '</defs>' +
      /* Đổ bóng tiếp xúc bản gỗ cửa */
      '<rect x="11" y="13" width="162" height="160" rx="10" fill="#000" opacity=".36"/>' +
      /* Bản gỗ gụ cũ có vân gỗ */
      '<rect x="8" y="8" width="162" height="160" rx="10" fill="url(#p11_wood)" stroke="#1d140e" stroke-width="2.6"/>' +
      '<path d="M16 26 Q62 20 112 28 T164 24 M16 54 Q74 60 120 50 T164 56 M16 146 Q78 140 132 148 T164 144" stroke="#2a180d" stroke-width="1.3" fill="none" opacity=".34"/>' +
      '<path d="M18 86 Q60 92 108 82 T162 88 M18 118 Q68 112 126 120 T162 116" stroke="#855a3b" stroke-width="1" fill="none" opacity=".2"/>' +
      /* Mặt khóa kim loại gắn trên cửa */
      '<rect x="24" y="24" width="124" height="128" rx="7" fill="#000" opacity=".28"/>' +
      '<rect x="22" y="22" width="124" height="128" rx="7" fill="url(#p11_plate)" stroke="#1b140e" stroke-width="2.2"/>' +
      '<rect x="25" y="25" width="118" height="122" rx="5" fill="none" stroke="#8f785a" stroke-width="1" opacity=".35"/>' +
      /* 4 ốc vít đồng thau ở 4 góc */
      '<g stroke="#24160b" stroke-width="1.3">' +
        '<circle cx="33" cy="33" r="5.5" fill="url(#p11_brass)"/><line x1="29.5" y1="31" x2="36.5" y2="35" stroke-width="1.5"/>' +
        '<circle cx="135" cy="33" r="5.5" fill="url(#p11_brass)"/><line x1="132" y1="36" x2="138" y2="30" stroke-width="1.5"/>' +
        '<circle cx="33" cy="139" r="5.5" fill="url(#p11_brass)"/><line x1="30" y1="141" x2="36" y2="137" stroke-width="1.5"/>' +
        '<circle cx="135" cy="139" r="5.5" fill="url(#p11_brass)"/><line x1="132.5" y1="135.5" x2="137.5" y2="142.5" stroke-width="1.5"/>' +
      '</g>' +
      /* Thanh chốt đồng trượt sang phải */
      '<rect x="' + (122 + rodShift) + '" y="76" width="48" height="22" rx="4" fill="#000" opacity=".3"/>' +
      '<rect x="' + (120 + rodShift) + '" y="74" width="48" height="22" rx="4" fill="url(#p11_rod)" stroke="#24160b" stroke-width="2"/>' +
      '<line x1="' + (124 + rodShift) + '" y1="79" x2="' + (164 + rodShift) + '" y2="79" stroke="#fff3c4" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>' +
      /* Rãnh chữ L khoét sâu có viền vát kim loại và vết xước mòn bóng */
      '<path d="M114 46 V126 H48" stroke="#7d6952" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>' +
      '<path d="M114 46 V126 H48" stroke="#15100c" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M114 46 V126 H48" stroke="#080604" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      /* Vết xước mòn bóng dọc rãnh L */
      '<path d="M104 54 V116 H58" stroke="#d9be82" stroke-width="1.4" stroke-dasharray="6 4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      /* Bóng tiếp xúc + Tay nắm chốt bằng đồng thau phay */
      '<circle cx="' + (k[0] + 3) + '" cy="' + (k[1] + 4) + '" r="15" fill="#000" opacity=".46"/>' +
      '<circle cx="' + k[0] + '" cy="' + k[1] + '" r="14.5" fill="url(#p11_knob)" stroke="#24160b" stroke-width="2.4"/>' +
      '<circle cx="' + k[0] + '" cy="' + k[1] + '" r="9.5" fill="none" stroke="#6b4a18" stroke-width="1.3" stroke-dasharray="2.5 2"/>' +
      '<ellipse cx="' + (k[0] - 4.5) + '" cy="' + (k[1] - 5) + '" rx="4.5" ry="2.6" transform="rotate(-28 ' + (k[0] - 4.5) + ' ' + (k[1] - 5) + ')" fill="#fff8dc" opacity=".68"/>' +
      '</svg>';
  }
  function openBolt(){
    var moves = [];
    openModal('<button class="close-x" type="button" data-close>✕</button>' +
      "<h2>Chốt cửa gài theo rãnh chữ L</h2>" +
      '<p class="sub">Cạnh chốt trong có một rãnh xước cũ hình chữ L. Tay nắm chốt mòn bóng đúng hai đoạn của rãnh. Làm 2 thao tác liên tiếp.</p>' +
      '<div class="clockface" id="boltFace" style="width:178px;height:178px;margin:8px auto;">' + boltSVG("") + "</div>" +
      '<div class="steppers" style="gap:8px;margin-top:6px;">' +
        Object.keys(BOLT_MOVES).map(function(k){ return '<button class="btn ghost small" type="button" data-bolt="' + k + '">' + BOLT_MOVES[k] + "</button>"; }).join("") +
      "</div>" +
      '<p class="sub" id="boltMsg" style="min-height:1.4em;margin-top:8px;"></p>');
    $("closeCard").querySelectorAll("[data-bolt]").forEach(function(b){
      b.addEventListener("click", function(){
        if(moves.length >= 2) return;
        var mv = b.getAttribute("data-bolt");
        moves.push(mv); sndClick();
        $("boltFace").innerHTML = boltSVG(mv);
        $("boltMsg").textContent = "Đã làm: " + moves.map(function(m){ return BOLT_MOVES[m].toLowerCase(); }).join(", ") + ".";
        if(moves.length < 2) return;
        serverSolve(1, moves.join(","), function(){
          S.boltOpen = true;
          syncSceneVisuals();
          closeModal(); sndUnlock();
          setObjective("Ra Hành lang lấy móc áo uốn cong trên dây phơi để kéo hộp thiếc dưới gầm giường.");
          say("An mở cửa ra hành lang lần đầu tiên.");
        }, function(msg){
          moves = [];
          shake($("closeCard"));
          $("boltFace").innerHTML = boltSVG("");
          $("boltMsg").textContent = msg + " Chốt trở về chỗ cũ.";
        });
      });
    });
  }

  /* ================= CÂU ĐỐ 1.3: Bức ảnh gia đình soi đèn bàn ================= */
  function photoSVG(lit){
    return '<svg viewBox="0 0 264 176" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p13_frame" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#694329"/><stop offset="50%" stop-color="#472b19"/><stop offset="100%" stop-color="#29170c"/>' +
        '</linearGradient>' +
        '<linearGradient id="p13_mat" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#ebe0c5"/><stop offset="100%" stop-color="#cfc09c"/>' +
        '</linearGradient>' +
        '<radialGradient id="p13_sepia" cx="46%" cy="42%" r="68%">' +
          '<stop offset="0%" stop-color="#dfd0ae"/><stop offset="62%" stop-color="#b9a075"/><stop offset="100%" stop-color="#846b47"/>' +
        '</radialGradient>' +
        '<linearGradient id="p13_pot" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#b5744a"/><stop offset="55%" stop-color="#8d5331"/><stop offset="100%" stop-color="#5e331b"/>' +
        '</linearGradient>' +
        '<radialGradient id="p13_lampGlow" cx="50%" cy="48%" r="62%">' +
          '<stop offset="0%" stop-color="#fff6c7" stop-opacity=".92"/><stop offset="48%" stop-color="#f2ca6d" stop-opacity=".55"/><stop offset="100%" stop-color="#8c5a20" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<clipPath id="p13_clip"><rect x="28" y="24" width="208" height="128" rx="2"/></clipPath>' +
      '</defs>' +
      /* Bóng khung ảnh */
      '<rect x="13" y="13" width="244" height="156" rx="6" fill="#000" opacity=".42"/>' +
      /* Khung gỗ gụ cổ */
      '<rect x="8" y="8" width="244" height="156" rx="5" fill="url(#p13_frame)" stroke="#1b110a" stroke-width="2.4"/>' +
      '<line x1="10" y1="10" x2="22" y2="20" stroke="#24150c" stroke-width="1.4"/><line x1="250" y1="10" x2="238" y2="20" stroke="#24150c" stroke-width="1.4"/>' +
      '<line x1="10" y1="162" x2="22" y2="152" stroke="#24150c" stroke-width="1.4"/><line x1="250" y1="162" x2="238" y2="152" stroke="#24150c" stroke-width="1.4"/>' +
      /* Viền giấy bo ảnh */
      '<rect x="20" y="18" width="224" height="140" rx="2" fill="url(#p13_mat)" stroke="#5c472d" stroke-width="1.4"/>' +
      /* Bức ảnh sepia Sài Gòn 1998 */
      '<g clip-path="url(#p13_clip)">' +
        '<rect x="28" y="24" width="208" height="128" fill="url(#p13_sepia)"/>' +
        /* Tường sân thượng & nền gạch sepia */
        '<rect x="28" y="24" width="208" height="84" fill="#c7b28a" opacity=".55"/>' +
        '<line x1="28" y1="108" x2="236" y2="108" stroke="#6f5839" stroke-width="1.5"/>' +
        '<path d="M56 108 L40 152 M104 108 L96 152 M152 108 L158 152 M200 108 L216 152" stroke="#7d6443" stroke-width="1" opacity=".42"/>' +
        /* Chú Bảo đứng bên trái (nét vẽ Rusty Lake) */
        '<ellipse cx="96" cy="144" rx="24" ry="5" fill="#3a2a19" opacity=".32"/>' +
        '<path d="M74 144 L78 96 Q96 88 114 96 L118 144 Z" fill="#5e4933" stroke="#261b10" stroke-width="1.8"/>' +
        '<polygon points="89,93 96,108 103,93" fill="#dfd2b4" stroke="#261b10" stroke-width="1.2"/>' +
        /* Cánh tay chú Bảo chỉ xuống chân chậu cây giấy */
        '<path d="M111 102 L144 121" stroke="#5e4933" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M111 102 L144 121" stroke="#261b10" stroke-width="1.6" fill="none"/>' +
        '<circle cx="147" cy="123" r="4" fill="#d4be98" stroke="#261b10" stroke-width="1.4"/>' +
        /* Đầu & khuôn mặt chú Bảo */
        '<rect x="91" y="79" width="10" height="12" rx="3" fill="#c9b18a"/>' +
        '<path d="M82 62 C82 45 110 45 110 62 L109 73 C109 80 102 84 96 84 C90 84 83 80 83 73 Z" fill="#d8c39d" stroke="#261b10" stroke-width="1.8"/>' +
        '<path d="M81 62 C81 44 96 40 108 46 C112 50 112 57 110 63 C104 55 92 53 81 62 Z" fill="#35281c"/>' +
        '<path d="M87 62 L93 63 M99 63 L105 62" stroke="#261b10" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="90" cy="67" r="1.8" fill="#1e150c"/><circle cx="102" cy="67" r="1.8" fill="#1e150c"/>' +
        '<path d="M92 76 Q96 75 100 76" stroke="#5c422c" stroke-width="1.4" fill="none"/>' +
        /* Chậu hoa giấy bên phải */
        '<ellipse cx="182" cy="144" rx="22" ry="5" fill="#3a2a19" opacity=".36"/>' +
        '<polygon points="164,114 200,114 194,143 170,143" fill="url(#p13_pot)" stroke="#2a190e" stroke-width="1.8"/>' +
        '<rect x="160" y="109" width="44" height="7" rx="2" fill="#a8673e" stroke="#2a190e" stroke-width="1.6"/>' +
        /* Thân gỗ, lá nhiều lớp & hoa giấy 3 cánh tông sepia */
        '<path d="M182 109 C180 94 176 82 170 72 M182 109 C185 93 192 84 198 76 M182 95 C182 82 184 70 185 60" stroke="#47301e" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="168" cy="78" rx="9" ry="5" transform="rotate(-24 168 78)" fill="#586346" stroke="#2a3020" stroke-width="1.2"/>' +
        '<ellipse cx="196" cy="80" rx="9" ry="5" transform="rotate(22 196 80)" fill="#626e4e" stroke="#2a3020" stroke-width="1.2"/>' +
        '<ellipse cx="183" cy="66" rx="8" ry="5" fill="#4f5a3e" stroke="#2a3020" stroke-width="1.2"/>' +
        '<g transform="translate(172 68)"><ellipse cx="0" cy="-3" rx="3.4" ry="4.5" fill="#9c5548"/><ellipse cx="-3" cy="2" rx="3.4" ry="4" transform="rotate(-40 -3 2)" fill="#874539"/><ellipse cx="3" cy="2" rx="3.4" ry="4" transform="rotate(40 3 2)" fill="#ad6355"/><circle cx="0" cy="0.5" r="1.3" fill="#efe0ba"/></g>' +
        '<g transform="translate(193 70)"><ellipse cx="0" cy="-3" rx="3.2" ry="4.2" fill="#9c5548"/><ellipse cx="-3" cy="2" rx="3.2" ry="3.8" transform="rotate(-40 -3 2)" fill="#874539"/><ellipse cx="3" cy="2" rx="3.2" ry="3.8" transform="rotate(40 3 2)" fill="#ad6355"/><circle cx="0" cy="0.5" r="1.2" fill="#efe0ba"/></g>' +
        /* Ánh đèn bàn vàng ấm soi xuyên từ mặt sau ảnh */
        (lit ? (
          '<rect x="28" y="24" width="208" height="128" fill="url(#p13_lampGlow)"/>' +
          '<rect x="42" y="42" width="180" height="90" rx="4" fill="#fff7d6" fill-opacity=".46" stroke="#9e6d2c" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<text x="132" y="72" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#4a3118">"Xoay chậu cây theo vết xước</text>' +
          '<text x="132" y="92" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#4a3118">trên nền, cây khát nước</text>' +
          '<text x="132" y="112" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#4a3118">thì sổ cũng khát."</text>'
        ) : (
          /* Vết bóng kính + nét bút chì mờ ẩn */
          '<polygon points="28,24 106,24 62,152 28,152" fill="#fff8e0" opacity=".12"/>' +
          '<text x="132" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#4f3b24" opacity=".68">Sài Gòn · 1998</text>'
        )) +
      '</g>' +
      '<rect x="28" y="24" width="208" height="128" rx="2" fill="none" stroke="#3b2816" stroke-width="1.8"/>' +
      '</svg>';
  }
  function openPhoto(){
    if(S.photoDone){
      openModal('<button class="close-x" type="button" data-close>✕</button>' +
        "<h2>Bức ảnh gia đình</h2>" +
        '<div style="width:264px;max-width:100%;height:176px;margin:8px auto;">' + photoSVG(true) + '</div>' +
        '<p>Trong ảnh, chú Bảo đứng cạnh chậu cây giấy và tay chỉ xuống chân chậu.</p>' +
        '<p class="sub" style="color:#7fb3a5">Dòng chữ bút chì sau ảnh: <b>"Xoay chậu cây theo vết xước trên nền, cây khát nước thì sổ cũng khát."</b></p>' +
        '<button class="btn" type="button" data-close>Đã rõ</button>');
      return;
    }
    var busy = false;
    openModal('<button class="close-x" type="button" data-close>✕</button>' +
      "<h2>Bức ảnh gia đình</h2>" +
      '<div style="width:264px;max-width:100%;height:176px;margin:8px auto;">' + photoSVG(false) + '</div>' +
      '<p>Bức ảnh treo cạnh bàn viết. Mặt sau ảnh có vết bút chì rất mờ, nhìn thẳng không đọc được. Trên bàn viết có đèn bàn còn cắm điện.</p>' +
      '<button class="btn" type="button" id="btnSoiAnh">Tháo ảnh xuống, bật đèn bàn soi mặt sau</button>' +
      '<p class="sub" id="photoMsg"></p>');
    $("btnSoiAnh").addEventListener("click", function(){
      if(busy) return;
      busy = true;
      serverSolve(3, "soi den", function(){
        S.photoDone = true;
        syncSceneVisuals();
        closeModal();
        setObjective("Xoay chậu cây giấy theo vết xước và tưới tới vạch thứ hai.");
        say("Dưới ánh đèn bàn, dòng chữ sau ảnh hiện lên: 'Xoay chậu cây theo vết xước trên nền, cây khát nước thì sổ cũng khát.'");
        if(!S.talk12){
          S.talk12 = true;
          setTimeout(function(){ playDialogue("1.2"); }, 500);
        }
      }, function(msg){
        busy = false;
        $("photoMsg").textContent = msg;
      });
    });
  }

  /* ================= CÂU ĐỐ 1.4: Chậu cây giấy xoay theo vết xước ================= */
  var POT_SCRATCH = 5;
  function potSVG(pos){
    var a = pos * 45, scratch = POT_SCRATCH * 45;
    var aligned = (pos === POT_SCRATCH);
    return '<svg viewBox="0 0 200 200" style="width:100%;height:100%">' +
      '<defs>' +
        '<radialGradient id="p14_tile" cx="45%" cy="40%" r="65%"><stop offset="0%" stop-color="#d2c3a4"/><stop offset="72%" stop-color="#a89778"/><stop offset="100%" stop-color="#7c6d54"/></radialGradient>' +
        '<radialGradient id="p14_soil" cx="45%" cy="40%" r="60%"><stop offset="0%" stop-color="#4e3524"/><stop offset="100%" stop-color="#2a1b12"/></radialGradient>' +
        '<linearGradient id="p14_rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c47548"/><stop offset="55%" stop-color="#9a532f"/><stop offset="100%" stop-color="#6b361c"/></linearGradient>' +
      '</defs>' +
      /* Nền gạch bông nhìn từ trên xuống */
      '<circle cx="100" cy="100" r="94" fill="url(#p14_tile)" stroke="#3b2f23" stroke-width="3"/>' +
      '<line x1="100" y1="8" x2="100" y2="192" stroke="#5a4b38" stroke-width="1" opacity=".28"/>' +
      '<line x1="8" y1="100" x2="192" y2="100" stroke="#5a4b38" stroke-width="1" opacity=".28"/>' +
      /* Vết xước cong trên nền gạch + đầu khấc mục tiêu */
      '<g transform="rotate(' + (scratch - 48) + ' 100 100)">' +
        '<path d="M100 17 A83 83 0 0 1 158 41" stroke="#4a3a28" stroke-width="3.2" fill="none" stroke-dasharray="5 3.5" stroke-linecap="round"/>' +
      '</g>' +
      '<g transform="rotate(' + scratch + ' 100 100)">' +
        '<polygon points="100,26 94,14 106,14" fill="' + (aligned ? "#e04338" : "#2e2016") + '"/>' +
        '<line x1="100" y1="10" x2="100" y2="29" stroke="' + (aligned ? "#e04338" : "#2e2016") + '" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      /* Đổ bóng tiếp xúc dưới đáy chậu */
      '<circle cx="103" cy="105" r="64" fill="#000" opacity=".26"/>' +
      /* Chậu đất nung & tán hoa giấy xoay theo góc pos */
      '<g transform="rotate(' + a + ' 100 100)">' +
        '<circle cx="100" cy="100" r="62" fill="url(#p14_rim)" stroke="#422112" stroke-width="3"/>' +
        '<circle cx="100" cy="100" r="51" fill="url(#p14_soil)" stroke="#63331b" stroke-width="2"/>' +
        /* Hạt đất nhỏ */
        '<circle cx="78" cy="84" r="2.2" fill="#6e4b34" opacity=".6"/><circle cx="122" cy="118" r="2.6" fill="#6e4b34" opacity=".55"/><circle cx="84" cy="122" r="2" fill="#6e4b34" opacity=".5"/>' +
        /* Tán lá hoa giấy nhiều lớp có gân */
        '<path d="M100 100 C82 78 76 56 92 48 C108 56 108 78 100 100 Z" fill="#2f5637" stroke="#1b3320" stroke-width="1.4"/>' +
        '<path d="M100 100 C118 82 140 78 146 94 C138 110 116 108 100 100 Z" fill="#3d6c45" stroke="#1e3823" stroke-width="1.4"/>' +
        '<path d="M100 100 C84 114 62 114 58 98 C66 84 86 88 100 100 Z" fill="#35603d" stroke="#1b3320" stroke-width="1.4"/>' +
        '<path d="M100 100 C106 118 116 136 100 142 C86 134 90 116 100 100 Z" fill="#2a4c31" stroke="#172b1b" stroke-width="1.4"/>' +
        '<line x1="100" y1="98" x2="94" y2="58" stroke="#5c9163" stroke-width="1.1" opacity=".65"/>' +
        '<line x1="100" y1="100" x2="136" y2="94" stroke="#6aa372" stroke-width="1.1" opacity=".65"/>' +
        /* Cụm hoa giấy 3 cánh đỏ tím + nhụy kem */
        '<g transform="translate(86 68)"><ellipse cx="0" cy="-4" rx="4.5" ry="6" fill="#c94158"/><ellipse cx="-4" cy="3" rx="4.5" ry="5.5" transform="rotate(-45 -4 3)" fill="#b3344a"/><ellipse cx="4" cy="3" rx="4.5" ry="5.5" transform="rotate(45 4 3)" fill="#dc576d"/><circle cx="0" cy="1" r="1.8" fill="#f7e5b4"/></g>' +
        '<g transform="translate(124 92)"><ellipse cx="0" cy="-4" rx="4" ry="5.5" fill="#d44d63"/><ellipse cx="-3.5" cy="2.5" rx="4" ry="5" transform="rotate(-45 -3.5 2.5)" fill="#b3344a"/><ellipse cx="3.5" cy="2.5" rx="4" ry="5" transform="rotate(45 3.5 2.5)" fill="#e3667b"/><circle cx="0" cy="1" r="1.6" fill="#f7e5b4"/></g>' +
        '<g transform="translate(74 102)"><ellipse cx="0" cy="-3.5" rx="3.8" ry="5" fill="#c94158"/><ellipse cx="-3" cy="2.5" rx="3.8" ry="4.5" transform="rotate(-45 -3 2.5)" fill="#a82d42"/><ellipse cx="3" cy="2.5" rx="3.8" ry="4.5" transform="rotate(45 3 2.5)" fill="#dc576d"/><circle cx="0" cy="1" r="1.5" fill="#f7e5b4"/></g>' +
        /* Thân gỗ trung tâm */
        '<circle cx="100" cy="100" r="6" fill="#5e3d26" stroke="#2c1a0e" stroke-width="1.6"/>' +
        /* Mấu nhựa nổi trên vành chậu để canh khớp vết xước */
        '<rect x="93" y="32" width="14" height="12" rx="3" fill="' + (aligned ? "#ffd25a" : "#f0e6cc") + '" stroke="#2b1a0e" stroke-width="2.2"/>' +
        '<line x1="100" y1="34" x2="100" y2="42" stroke="' + (aligned ? "#b82820" : "#7a6345") + '" stroke-width="2" stroke-linecap="round"/>' +
      '</g></svg>';
  }
  function jugSVG(level){
    var clamped = Math.max(0, Math.min(3.25, level));
    /* Vạch 1 = y114, Vạch 2 = y82, Vạch 3 = y50 (cách mép trên 50px, KHÔNG BAO GIỜ bị cắt số 3) */
    var waterH = (clamped / 3) * 96;
    var waterY = 146 - waterH;
    return '<svg viewBox="0 0 156 168" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p14_cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f5efe0"/><stop offset="65%" stop-color="#e5dbc2"/><stop offset="100%" stop-color="#cbbda0"/></linearGradient>' +
        '<linearGradient id="p14_water" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#69b6dc"/><stop offset="100%" stop-color="#2e6f99"/></linearGradient>' +
        '<clipPath id="p14_clip"><rect x="26" y="26" width="82" height="120" rx="8"/></clipPath>' +
      '</defs>' +
      /* Quai cầm ca men bên phải */
      '<path d="M108 46 H126 C137 46 140 60 140 82 C140 104 137 118 126 118 H108" fill="none" stroke="#3a281b" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M108 46 H126 C135 46 138 60 138 82 C138 104 135 118 126 118 H108" fill="none" stroke="#e4d9bf" stroke-width="4.5" stroke-linecap="round"/>' +
      /* Đổ bóng đáy ca */
      '<ellipse cx="67" cy="154" rx="44" ry="6" fill="#000" opacity=".32"/>' +
      /* Thân ca tưới men trắng */
      '<rect x="22" y="22" width="90" height="128" rx="10" fill="url(#p14_cup)" stroke="#3a281b" stroke-width="3.5"/>' +
      /* Mực nước xanh dâng lên trong ca */
      '<g clip-path="url(#p14_clip)">' +
        (waterH > 1 ? (
          '<rect x="24" y="' + waterY.toFixed(1) + '" width="86" height="' + (waterH + 4).toFixed(1) + '" fill="url(#p14_water)"/>' +
          '<ellipse cx="67" cy="' + waterY.toFixed(1) + '" rx="42" ry="4" fill="#a6dcf5" opacity=".75"/>'
        ) : "") +
      '</g>' +
      /* Vệt sáng men bóng bên trái */
      '<rect x="30" y="30" width="7" height="110" rx="3.5" fill="#ffffff" opacity=".32"/>' +
      /* 3 vạch chia đỏ rõ nét (1, 2, 3) không bao giờ chạm mép */
      [1,2,3].map(function(v){
        var y = 146 - v * 32;
        var hit = Math.abs(clamped - v) <= 0.22;
        return '<line x1="24" y1="' + y + '" x2="54" y2="' + y + '" stroke="' + (hit ? "#ff4e42" : "#9e2a24") + '" stroke-width="' + (hit ? "3.5" : "2.6") + '" stroke-linecap="round"/>' +
               '<text x="61" y="' + (y + 5) + '" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="800" fill="' + (hit ? "#b82820" : "#2e2016") + '">Vạch ' + v + "</text>";
      }).join("") +
      /* Viền miệng ca trên cùng */
      '<rect x="19" y="18" width="96" height="9" rx="4" fill="#d9ceb4" stroke="#3a281b" stroke-width="2.5"/>' +
      "</svg>";
  }
  function levelToMark(level){
    var m = Math.round(level);
    return (m >= 1 && m <= 3 && Math.abs(level - m) <= 0.22) ? "vach" + m : "lech";
  }
  function openPot(){
    if(!S.photoDone){
      say("An chưa biết phải xoay chậu đến vết nào và rót bao nhiêu nước. Hãy soi mặt sau Bức ảnh gia đình trước (Câu 1.3).");
      toast("Cần Câu 1.3 (Bức ảnh gia đình) trước!");
      return;
    }
    var pos = 0, level = 0, pourTimer = null, busy = false;
    openModal('<button class="close-x" type="button" data-close>✕</button>' +
      "<h2>Chậu cây giấy xoay theo vết xước</h2>" +
      '<p class="sub">Xoay chậu khớp đầu vết xước trên nền gạch, rồi giữ nút rót nước đúng vạch cần tưới.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">BƯỚC 1 · XOAY CHẬU</span>' +
          '<div class="clockface" id="potFace">' + potSVG(0) + "</div>" +
          '<div class="steppers">' +
            '<button class="btn ghost small" type="button" id="potLeft">← Xoay trái</button>' +
            '<button class="btn ghost small" type="button" id="potRight">Xoay phải →</button>' +
          "</div>" +
          '<p class="sub" id="potAlignMsg">Xoay mấu nhựa khớp đầu vết xước.</p>' +
        "</div>" +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">BƯỚC 2 · RÓT NƯỚC</span>' +
          '<div class="jug-face" id="jugFace">' + jugSVG(0) + "</div>" +
          '<button class="btn small" type="button" id="potPour" style="width:100%;">Giữ để rót nước (thả để dừng)</button>' +
          '<p class="sub" id="potMsg">Thả tay khi mực nước chạm đúng vạch.</p>' +
        "</div>" +
      "</div>");
    function turn(dir){
      if(busy || pourTimer) return;
      pos = (pos + dir + 8) % 8; sndClick();
      $("potFace").innerHTML = potSVG(pos);
      if(pos === POT_SCRATCH){
        sndPickup();
        $("potAlignMsg").textContent = "Tách! Mấu nhựa đã khớp đầu vết xước. Giờ hãy giữ nút rót nước.";
        $("potAlignMsg").style.color = "#f5c96b";
      } else {
        $("potAlignMsg").textContent = "Chưa khớp đầu vết xước.";
        $("potAlignMsg").style.color = "";
      }
    }
    $("potLeft").onclick = function(){ turn(-1); };
    $("potRight").onclick = function(){ turn(1); };
    function startPour(e){
      e.preventDefault();
      if(busy || pourTimer) return;
      level = 0;
      pourTimer = setInterval(function(){
        level += 0.045;
        $("jugFace").innerHTML = jugSVG(level);
        if(level > 3.2) stopPour();
      }, 70);
    }
    function stopPour(){
      if(!pourTimer) return;
      clearInterval(pourTimer); pourTimer = null;
      busy = true;
      serverSolve(4, "nac" + pos + "," + levelToMark(level), function(){
        S.potDone = true;
        syncSceneVisuals();
        /* Ngăn đáy chậu thưởng cả Chìa đồng (server đã thêm) và Gương cầm tay */
        serverPickup("mirror").then(function(){
          S.mirrorGot = true;
          addItem("mirror");
        });
        closeModal();
        setObjective("Đã nhận Chìa đồng và Gương cầm tay. Nghe cuộn băng trên radio cassette ở bàn viết.");
        say("Ngăn dưới đáy chậu bật mở: An lấy được một Chìa khóa nhỏ bằng đồng và một Gương cầm tay.");
      }, function(msg){
        busy = false;
        level = 0;
        $("jugFace").innerHTML = jugSVG(0);
        $("potMsg").textContent = msg + " Nước đã đổ ra, làm lại.";
      });
    }
    var pour = $("potPour");
    pour.addEventListener("pointerdown", startPour);
    pour.addEventListener("pointerup", stopPour);
    pour.addEventListener("pointerleave", stopPour);
  }

  /* ================= CÂU ĐỐ 1.5: Cuộn băng tiếng mưa & tiếng chuông ================= */
  function tapeDeckSVG(){
    return '<svg viewBox="0 0 320 144" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p15_body" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#454850"/><stop offset="48%" stop-color="#2a2c32"/><stop offset="100%" stop-color="#17181c"/>' +
        '</linearGradient>' +
        '<linearGradient id="p15_chrome" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#878d96"/><stop offset="50%" stop-color="#d2d7de"/><stop offset="100%" stop-color="#6e737b"/>' +
        '</linearGradient>' +
        '<linearGradient id="p15_bay" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#14161a"/><stop offset="100%" stop-color="#252830"/>' +
        '</linearGradient>' +
        '<linearGradient id="p15_label" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#efe3c4"/><stop offset="100%" stop-color="#cfb98c"/>' +
        '</linearGradient>' +
        '<radialGradient id="p15_vu" cx="50%" cy="68%" r="72%">' +
          '<stop offset="0%" stop-color="#ffe79e"/><stop offset="55%" stop-color="#d99b38"/><stop offset="100%" stop-color="#6e4312"/>' +
        '</radialGradient>' +
        '<radialGradient id="p15_knob" cx="35%" cy="35%" r="65%">' +
          '<stop offset="0%" stop-color="#7c828c"/><stop offset="60%" stop-color="#3d4149"/><stop offset="100%" stop-color="#191b1f"/>' +
        '</radialGradient>' +
      '</defs>' +
      /* Đổ bóng tiếp xúc chân máy radio */
      '<ellipse cx="160" cy="138" rx="146" ry="5" fill="#000" opacity=".42"/>' +
      /* Tay xách gập phía trên */
      '<path d="M52 16 V9 Q52 5 57 5 H263 Q268 5 268 9 V16" fill="none" stroke="#52565f" stroke-width="4" stroke-linecap="round"/>' +
      /* Thân máy radio cassette 1998 */
      '<rect x="12" y="15" width="296" height="120" rx="9" fill="url(#p15_body)" stroke="#0d0e11" stroke-width="2.5"/>' +
      '<rect x="16" y="19" width="288" height="7" rx="2" fill="url(#p15_chrome)" opacity=".85"/>' +
      /* Ốc tán 4 góc mặt máy */
      '<g fill="#727780" stroke="#111216" stroke-width="1">' +
        '<circle cx="22" cy="34" r="2.6"/><circle cx="298" cy="34" r="2.6"/>' +
        '<circle cx="22" cy="126" r="2.6"/><circle cx="298" cy="126" r="2.6"/>' +
      '</g>' +
      /* Loa lưới kim loại bên trái */
      '<rect x="26" y="34" width="68" height="86" rx="6" fill="#14161a" stroke="#4f545e" stroke-width="1.6"/>' +
      '<g stroke="#363a42" stroke-width="2.4" stroke-linecap="round">' +
        '<line x1="34" y1="44" x2="86" y2="44"/><line x1="34" y1="53" x2="86" y2="53"/>' +
        '<line x1="34" y1="62" x2="86" y2="62"/><line x1="34" y1="71" x2="86" y2="71"/>' +
        '<line x1="34" y1="80" x2="86" y2="80"/><line x1="34" y1="89" x2="86" y2="89"/>' +
        '<line x1="34" y1="98" x2="86" y2="98"/><line x1="34" y1="107" x2="86" y2="107"/>' +
      '</g>' +
      '<circle cx="60" cy="77" r="22" fill="none" stroke="#22252b" stroke-width="1.5" opacity=".7"/>' +
      /* Hộc băng cassette chính giữa với 2 cuộn băng có răng */
      '<rect x="104" y="34" width="122" height="72" rx="6" fill="url(#p15_bay)" stroke="#686e78" stroke-width="1.8"/>' +
      /* Thân vỏ cuộn băng bên trong */
      '<rect x="112" y="42" width="106" height="56" rx="4" fill="#23201c" stroke="#0d0e11" stroke-width="1.6"/>' +
      '<rect x="118" y="47" width="94" height="34" rx="2" fill="url(#p15_label)" stroke="#6b5634" stroke-width="1.2"/>' +
      '<text x="165" y="57" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#4f3b21">TAPE · SAIGON 1998</text>' +
      /* Cửa sổ băng từ & 2 trục cuốn */
      '<rect x="131" y="61" width="68" height="16" rx="3" fill="#181512" stroke="#5e4b2c" stroke-width="1.2"/>' +
      '<circle cx="146" cy="69" r="9.5" fill="#3a2819" stroke="#181512" stroke-width="1.2"/>' +
      '<circle cx="146" cy="69" r="5" fill="#e5d7b4" stroke="#1d1812" stroke-width="1.2" stroke-dasharray="2 1.8"/>' +
      '<circle cx="146" cy="69" r="2" fill="#141518"/>' +
      '<circle cx="184" cy="69" r="8" fill="#3a2819" stroke="#181512" stroke-width="1.2"/>' +
      '<circle cx="184" cy="69" r="5" fill="#e5d7b4" stroke="#1d1812" stroke-width="1.2" stroke-dasharray="2 1.8"/>' +
      '<circle cx="184" cy="69" r="2" fill="#141518"/>' +
      '<path d="M132 98 L139 87 H191 L198 98" fill="#191714" stroke="#4f483e" stroke-width="1.2"/>' +
      /* Vệt sáng kính nắp hộc băng */
      '<polygon points="107,37 154,37 128,103 107,103" fill="#ffffff" opacity=".08"/>' +
      /* Hàng phím cơ PLAY / STOP / REW / FF dưới hộc băng */
      '<g stroke="#0e0f12" stroke-width="1.4">' +
        '<rect x="106" y="112" width="22" height="13" rx="2" fill="#525760"/>' +
        '<rect x="132" y="112" width="22" height="13" rx="2" fill="#b83b36"/>' +
        '<rect x="158" y="112" width="22" height="13" rx="2" fill="#525760"/>' +
        '<rect x="184" y="112" width="22" height="13" rx="2" fill="#525760"/>' +
        '<rect x="210" y="112" width="16" height="13" rx="2" fill="#3f434b"/>' +
      '</g>' +
      /* Đồng hồ VU màu hổ phách ấm bên phải + núm vặn âm lượng */
      '<rect x="236" y="34" width="58" height="36" rx="4" fill="url(#p15_vu)" stroke="#141518" stroke-width="2"/>' +
      '<path d="M244 62 A24 24 0 0 1 286 62" fill="none" stroke="#3b2208" stroke-width="1.4"/>' +
      '<line x1="252" y1="45" x2="254" y2="50" stroke="#3b2208" stroke-width="1.2"/>' +
      '<line x1="265" y1="42" x2="265" y2="48" stroke="#3b2208" stroke-width="1.2"/>' +
      '<line x1="278" y1="45" x2="276" y2="50" stroke="#9e1b18" stroke-width="1.4"/>' +
      '<line x1="265" y1="66" x2="276" y2="45" stroke="#1d140e" stroke-width="1.8" stroke-linecap="round"/>' +
      '<text x="265" y="65" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" font-weight="700" fill="#3b2208">VU</text>' +
      /* Núm xoay âm lượng */
      '<circle cx="267" cy="100" r="16" fill="#000" opacity=".36"/>' +
      '<circle cx="265" cy="98" r="15" fill="url(#p15_knob)" stroke="#0f1014" stroke-width="2"/>' +
      '<circle cx="265" cy="98" r="10.5" fill="none" stroke="#8b919c" stroke-width="1" stroke-dasharray="2 2.5"/>' +
      '<line x1="265" y1="98" x2="273" y2="90" stroke="#f0d58c" stroke-width="2.2" stroke-linecap="round"/>' +
      '</svg>';
  }
  function openTape(){
    if(!S.tinOpen){
      say("Trên bàn viết có đèn bàn, cuốn sổ bìa đen trống ruột khắc dấu quạ đen và chiếc radio cassette (chưa có cuộn băng).");
      return;
    }
    if(S.tapeDone){
      say("Cuộn băng phát 6 tiếng chuông nhà thờ. Ngăn kéo nhỏ cần mở là ngăn số 6.");
      return;
    }
    if(has("tape") && selected !== "tape"){
      pulseItem("tape");
      say("Khay băng của máy radio cassette đang trống. Hãy chọn Cuộn băng ghi âm trong túi đồ (phím số) rồi tương tác lại với bàn viết để lắp băng.");
      return;
    }
    var userCount = 0, playing = false, hasPlayed = false, busy = false, timers = [];
    openModal('<button class="close-x" type="button" data-close>✕</button>' +
      "<h2>Radio cassette &amp; Cuộn băng</h2>" +
      '<p class="sub">Bấm "Phát cuộn băng" để nghe hết tiếng mưa, rồi bấm nút "Đếm chuông" mỗi khi chuông nhà thờ kêu (đèn chuông sẽ sáng theo từng nhịp).</p>' +
      '<div style="width:312px;max-width:100%;height:140px;margin:6px auto;">' + tapeDeckSVG() + '</div>' +
      '<div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:6px 0;">' +
        '<div class="bell-lamp" id="bellLamp" style="margin:0;flex-shrink:0;width:44px;height:44px;font-size:1.15rem;">🔔</div>' +
        '<p class="radio-line" id="tapeStatus" style="margin:0;text-align:left;font-size:.94rem;">Bấm "Phát cuộn băng" để nghe...</p>' +
      '</div>' +
      '<div class="steppers" style="gap:8px;margin-top:6px;">' +
        '<button class="btn ghost small" type="button" id="btnPlayTape">Phát cuộn băng</button>' +
        '<button class="btn small" type="button" id="btnCountBell" disabled>Đếm chuông (<span id="bellCount">0</span>)</button>' +
      '</div>' +
      '<button class="btn small" type="button" id="btnSubmitBell" style="margin-top:8px;">Ghi số tiếng chuông vào sổ</button>' +
      '<p class="sub" id="tapeMsg" style="min-height:1.3em;margin-top:6px;"></p>');
    function clearTimers(){ timers.forEach(clearTimeout); timers = []; }
    $("closeCard").querySelectorAll("[data-close]").forEach(function(b){
      b.addEventListener("click", clearTimers);
    });
    $("btnPlayTape").addEventListener("click", function(){
      if(playing) return;
      playing = true; hasPlayed = true; userCount = 0;
      $("bellCount").textContent = "0";
      $("btnCountBell").disabled = false;
      $("tapeStatus").textContent = "Đang phát tiếng mưa rào...";
      $("tapeMsg").textContent = "";
      tone(180, 0, 1.0, "triangle", 0.04);
      for(var i = 0; i < 6; i++){
        (function(idx){
          timers.push(setTimeout(function(){
            sndBell();
            var lamp = $("bellLamp");
            if(lamp) lamp.classList.add("ring");
            $("tapeStatus").textContent = "Boong... (tiếng chuông nhà thờ vang lên)";
            timers.push(setTimeout(function(){
              if(lamp) lamp.classList.remove("ring");
            }, 340));
          }, 1200 + idx * 720));
        })(i);
      }
      timers.push(setTimeout(function(){
        $("tapeStatus").textContent = 'Giọng chú Bảo: "Đếm chuông thì biết ngăn nào."';
        playing = false;
      }, 1200 + 6 * 720 + 250));
    });
    $("btnCountBell").addEventListener("click", function(){
      if(!hasPlayed){ $("tapeMsg").textContent = "Hãy bấm Phát cuộn băng trước rồi mới đếm tiếng chuông."; return; }
      userCount++;
      sndClick();
      $("bellCount").textContent = String(userCount);
    });
    $("btnSubmitBell").addEventListener("click", function(){
      if(busy || playing) return;
      if(userCount <= 0){ $("tapeMsg").textContent = "Hãy phát băng và bấm đếm số tiếng chuông trước."; return; }
      busy = true;
      serverSolve(5, String(userCount), function(){
        S.tapeDone = true;
        removeItem("tape");
        tickClock(5); /* nghe hết băng +5 phút */
        closeModal();
        /* Kích hoạt Biến cố giữa chương 09:10 */
        S.event0910 = true;
        S.talk13 = true;
        if(S.clockMin < 550) S.clockMin = 550;
        renderClock();
        syncSceneVisuals();
        sndPhoneRing();
        setObjective("Biến cố 09:10! Từ giờ chỉ ra vào bằng Cửa sổ. Dùng Chìa đồng mở ngăn số 6 của tủ áo.");
        playDialogue("1.3");
      }, function(msg){
        busy = false;
        userCount = 0;
        $("bellCount").textContent = "0";
        $("tapeMsg").textContent = msg + " Bấm phát lại băng để đếm kỹ.";
      });
    });
  }

  /* ================= CÂU ĐỐ 1.6: Tủ áo 6 ngăn & Tờ giấy gấp theo nếp cũ ================= */
  function paperUnfoldedSVG(){
    return '<svg viewBox="0 0 220 186" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p16_paper" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#f6eed8"/><stop offset="56%" stop-color="#e9dcb8"/><stop offset="100%" stop-color="#d2be90"/>' +
        '</linearGradient>' +
        '<linearGradient id="p16_curl" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#c2ac7c"/><stop offset="100%" stop-color="#f3e9cc"/>' +
        '</linearGradient>' +
      '</defs>' +
      /* Bóng tiếp xúc tờ giấy trên mặt gỗ */
      '<polygon points="33,19 195,19 195,165 177,174 33,174" fill="#000" opacity=".36"/>' +
      /* Tờ giấy cũ ố vàng có góc dưới phải hơi cong */
      '<path d="M28 14 H190 V156 L172 169 H28 Z" fill="url(#p16_paper)" stroke="#5c4427" stroke-width="2.4" stroke-linejoin="round"/>' +
      /* Góc giấy cuộn nhẹ */
      '<polygon points="190,156 172,169 175,154" fill="url(#p16_curl)" stroke="#5c4427" stroke-width="1.5" stroke-linejoin="round"/>' +
      /* Vết ố cũ & đường kẻ mờ */
      '<circle cx="158" cy="48" r="14" fill="#bda574" opacity=".18"/>' +
      '<circle cx="62" cy="126" r="18" fill="#bda574" opacity=".15"/>' +
      /* Nếp gấp chéo cũ (vệt tối + vệt sáng + nét đứt) */
      '<line x1="29" y1="15" x2="178" y2="162" stroke="#8c7148" stroke-width="3" opacity=".32"/>' +
      '<line x1="31" y1="14" x2="180" y2="161" stroke="#fff9e6" stroke-width="1.4" opacity=".55"/>' +
      '<line x1="30" y1="15" x2="179" y2="162" stroke="#7d6038" stroke-width="1.6" stroke-dasharray="6 4"/>' +
      /* Mũi tên gợi ý hướng gập chéo */
      '<path d="M74 64 Q102 44 128 70" fill="none" stroke="#9e2a24" stroke-width="1.8" stroke-dasharray="3 3" opacity=".7"/>' +
      '<polygon points="131,73 123,71 129,65" fill="#9e2a24" opacity=".75"/>' +
      /* 4 mảnh chữ viết tay ở 4 góc (cách mép >= 18px) */
      '<text x="44" y="42" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="800" fill="#3a2918">Bồn</text>' +
      '<text x="134" y="42" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="800" fill="#3a2918">nước</text>' +
      '<text x="44" y="152" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="800" fill="#3a2918">Sân</text>' +
      '<text x="116" y="152" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="800" fill="#3a2918">thượng</text>' +
      /* Nét phác thảo dở dang ở 2 nửa */
      '<path d="M46 112 H76 M142 66 H172" stroke="#6b5132" stroke-width="1.5" stroke-dasharray="3 2" opacity=".6"/>' +
      '</svg>';
  }
  function paperFoldedSVG(){
    return '<svg viewBox="0 0 220 186" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p16_foldBack" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#d5c298"/><stop offset="100%" stop-color="#b49c6e"/>' +
        '</linearGradient>' +
        '<linearGradient id="p16_foldFront" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#f5ecd4"/><stop offset="58%" stop-color="#e6d6b0"/><stop offset="100%" stop-color="#cbb584"/>' +
        '</linearGradient>' +
        '<linearGradient id="p16_tank" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#9aaab3"/><stop offset="42%" stop-color="#6e7f88"/><stop offset="100%" stop-color="#445259"/>' +
        '</linearGradient>' +
      '</defs>' +
      /* Bóng đổ tờ giấy gấp */
      '<polygon points="30,22 194,172 30,172" fill="#000" opacity=".4"/>' +
      /* Mép giấy lớp dưới hơi lộ */
      '<polygon points="28,16 190,164 190,169 26,169" fill="url(#p16_foldBack)" stroke="#5c4427" stroke-width="1.8" stroke-linejoin="round"/>' +
      /* Mặt giấy tam giác sau khi gấp chéo */
      '<polygon points="26,16 188,166 26,166" fill="url(#p16_foldFront)" stroke="#4f391f" stroke-width="2.4" stroke-linejoin="round"/>' +
      /* Đường nếp gấp nổi dọc cạnh huyền */
      '<line x1="28" y1="19" x2="185" y2="164" stroke="#fff9e6" stroke-width="2" opacity=".6"/>' +
      '<line x1="26" y1="21" x2="181" y2="164" stroke="#7d6038" stroke-width="1.2" opacity=".45"/>' +
      /* Hình vẽ tay chi tiết Bồn nước sân thượng */
      '<g transform="translate(46 72)">' +
        /* Trụ gạch kê bồn */
        '<rect x="6" y="42" width="12" height="16" fill="#9a5236" stroke="#2c190e" stroke-width="1.6"/>' +
        '<rect x="44" y="42" width="12" height="16" fill="#9a5236" stroke="#2c190e" stroke-width="1.6"/>' +
        /* Thân bồn inox có gân ngang & nắp bồn */
        '<rect x="4" y="8" width="54" height="35" rx="6" fill="url(#p16_tank)" stroke="#232a2e" stroke-width="2"/>' +
        '<line x1="5" y1="20" x2="57" y2="20" stroke="#2c353a" stroke-width="1.2" opacity=".65"/>' +
        '<line x1="5" y1="31" x2="57" y2="31" stroke="#2c353a" stroke-width="1.2" opacity=".65"/>' +
        '<rect x="19" y="2" width="24" height="7" rx="2" fill="#82929b" stroke="#232a2e" stroke-width="1.6"/>' +
        '<rect x="10" y="11" width="6" height="28" rx="3" fill="#ffffff" opacity=".24"/>' +
        /* Mũi tên đỏ đậm chỉ thẳng vào khe dưới chân bồn */
        '<path d="M31 45 V70" stroke="#b82820" stroke-width="4" stroke-linecap="round"/>' +
        '<polygon points="31,77 22,64 40,64" fill="#b82820" stroke="#4a110e" stroke-width="1.2" stroke-linejoin="round"/>' +
      '</g>' +
      /* Nhãn viết tay gọn trong góc giấy */
      '<text x="116" y="154" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#4a3118">Bồn nước sân thượng</text>' +
      '</svg>';
  }
  function openWardrobe(){
    if(S.paperDone){
      openModal('<button class="close-x" type="button" data-close>✕</button>' +
        "<h2>Tủ áo · Ngăn số 6</h2>" +
        '<div style="width:220px;height:186px;margin:8px auto;">' + paperFoldedSVG() + '</div>' +
        '<p>Tờ giấy gấp theo nếp cũ ghép thành hình <b>bồn nước trên sân thượng</b> với mũi tên chỉ xuống chân bồn.</p>' +
        '<button class="btn" type="button" data-close>Đóng</button>');
      return;
    }
    if(!S.tapeDone){
      say("Tủ áo của chú Bảo có sáu ngăn kéo nhỏ đánh số từ 1 đến 6, khóa bằng chìa đồng. Nghe cuộn băng trước để biết ngăn nào.");
      return;
    }
    if(selected !== "dongkey"){
      if(has("dongkey")){ pulseItem("dongkey"); say("Ngăn kéo số 6 khóa bằng chìa đồng nhỏ. Hãy chọn Chìa đồng trong túi đồ rồi chạm lại vào tủ áo."); }
      else say("Ngăn kéo số 6 khóa bằng chìa đồng nhỏ.");
      return;
    }
    var folded = false, busy = false;
    openModal('<button class="close-x" type="button" data-close>✕</button>' +
      "<h2>Ngăn số 6 · Tờ giấy gấp theo nếp cũ</h2>" +
      '<p class="sub">Dùng Chìa đồng mở ngăn số 6, lấy tờ giấy có 4 mảnh chữ rời ở 4 góc. Gấp 2 góc đối diện chồng lên nhau theo đúng nếp cũ.</p>' +
      '<div class="clockface" id="paperFace" style="width:220px;height:186px;margin:8px auto;">' + paperUnfoldedSVG() + '</div>' +
      '<button class="btn" type="button" id="btnFoldPaper">Gập góc trái trên xuống góc phải dưới</button>' +
      '<p class="sub" id="paperMsg" style="min-height:1.3em;margin-top:6px;"></p>');
    $("btnFoldPaper").addEventListener("click", function(){
      if(busy) return;
      if(!folded){
        folded = true;
        sndClick();
        $("paperFace").innerHTML = paperFoldedSVG();
        $("btnFoldPaper").textContent = "Ghi hình ghép vào sổ (Bồn nước sân thượng)";
        $("paperMsg").textContent = "Bốn mảnh ghép thành hình bồn nước trên sân thượng, mũi tên chỉ xuống chân bồn.";
        return;
      }
      busy = true;
      serverSolve(6, "gap theo nep cu", function(){
        S.paperDone = true;
        removeItem("dongkey");
        closeModal();
        setObjective("Trèo qua Cửa sổ ra hành lang, lên Sân thượng cầm Gương cầm tay soi khe tối dưới bồn nước.");
        say("Hình ghép hiện ra: Bồn nước trên sân thượng, mũi tên chỉ xuống chân bồn. Lên Sân thượng thôi!");
      }, function(msg){
        busy = false;
        $("paperMsg").textContent = msg;
      });
    });
  }

  /* ================= CÂU ĐỐ 1.7: Soi gương dưới bồn nước & Chọn ống dấu quạ ================= */
  function tankDarkSVG(){
    return '<svg viewBox="0 0 280 156" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p17_tankTop" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#7c8b92"/><stop offset="100%" stop-color="#3f4b52"/>' +
        '</linearGradient>' +
        '<linearGradient id="p17_brickD" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#6b3926"/><stop offset="65%" stop-color="#4d2618"/><stop offset="100%" stop-color="#2e160d"/>' +
        '</linearGradient>' +
        '<radialGradient id="p17_abyss" cx="50%" cy="55%" r="65%">' +
          '<stop offset="0%" stop-color="#191c20"/><stop offset="100%" stop-color="#090a0c"/>' +
        '</radialGradient>' +
      '</defs>' +
      /* Khung nền khe tối */
      '<rect x="6" y="6" width="268" height="144" rx="8" fill="url(#p17_abyss)" stroke="#3b434a" stroke-width="2.4"/>' +
      /* Đáy bồn nước inox ở trên */
      '<rect x="8" y="8" width="264" height="24" rx="4" fill="url(#p17_tankTop)" stroke="#1a2024" stroke-width="2"/>' +
      '<line x1="14" y1="24" x2="266" y2="24" stroke="#222a2e" stroke-width="1.5" opacity=".7"/>' +
      /* Hai trụ gạch kê bồn 2 bên */
      '<rect x="8" y="32" width="38" height="96" fill="url(#p17_brickD)" stroke="#1b100a" stroke-width="2"/>' +
      '<path d="M8 52 H46 M8 72 H46 M8 92 H46 M8 112 H46 M27 32 V52 M18 52 V72 M32 72 V92 M22 92 V112" stroke="#24130b" stroke-width="1.3" opacity=".65"/>' +
      '<rect x="234" y="32" width="38" height="96" fill="url(#p17_brickD)" stroke="#1b100a" stroke-width="2"/>' +
      '<path d="M234 52 H272 M234 72 H272 M234 92 H272 M234 112 H272 M252 32 V52 M244 52 V72 M258 72 V92 M248 92 V112" stroke="#24130b" stroke-width="1.3" opacity=".65"/>' +
      /* Sàn bê tông sân thượng */
      '<rect x="8" y="124" width="264" height="24" rx="3" fill="#2c3034" stroke="#14171a" stroke-width="1.8"/>' +
      /* Bóng mờ 2 ống ẩn trong tối */
      '<rect x="62" y="96" width="66" height="22" rx="6" fill="#14171b" opacity=".7"/>' +
      '<rect x="152" y="96" width="66" height="22" rx="6" fill="#14171b" opacity=".7"/>' +
      /* Chữ thông báo rõ nét */
      '<text x="140" y="76" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="13" font-weight="700" fill="#a9a292">Tối om, chưa thấy rõ bên trong</text>' +
      '</svg>';
  }
  function tankLitSVG(){
    return '<svg viewBox="0 0 280 156" style="width:100%;height:100%">' +
      '<defs>' +
        '<linearGradient id="p17_tankLit" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#8a9aa2"/><stop offset="100%" stop-color="#48555c"/>' +
        '</linearGradient>' +
        '<linearGradient id="p17_brickL" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#8f4c32"/><stop offset="60%" stop-color="#693420"/><stop offset="100%" stop-color="#3c1d11"/>' +
        '</linearGradient>' +
        '<linearGradient id="p17_beam" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#fff4c2" stop-opacity=".62"/><stop offset="58%" stop-color="#f2cf7e" stop-opacity=".28"/><stop offset="100%" stop-color="#f2cf7e" stop-opacity=".04"/>' +
        '</linearGradient>' +
        '<radialGradient id="p17_pool" cx="50%" cy="62%" r="60%">' +
          '<stop offset="0%" stop-color="#fff2b8" stop-opacity=".46"/><stop offset="100%" stop-color="#22262b" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<linearGradient id="p17_pvc1" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#c3cdd2"/><stop offset="45%" stop-color="#94a1a8"/><stop offset="100%" stop-color="#5a656b"/>' +
        '</linearGradient>' +
        '<linearGradient id="p17_pvc2" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#d2dce0"/><stop offset="45%" stop-color="#a2afb6"/><stop offset="100%" stop-color="#626e75"/>' +
        '</linearGradient>' +
      '</defs>' +
      /* Khung khe có vệt nắng vàng phản chiếu */
      '<rect x="6" y="6" width="268" height="144" rx="8" fill="#202429" stroke="#cfa95c" stroke-width="2.6"/>' +
      '<rect x="46" y="32" width="188" height="94" fill="url(#p17_pool)"/>' +
      /* Đáy bồn nước */
      '<rect x="8" y="8" width="264" height="24" rx="4" fill="url(#p17_tankLit)" stroke="#1a2024" stroke-width="2"/>' +
      /* Hai trụ gạch + bóng trụ đổ vào khe */
      '<rect x="46" y="32" width="14" height="92" fill="#000" opacity=".28"/>' +
      '<rect x="220" y="32" width="14" height="92" fill="#000" opacity=".28"/>' +
      '<rect x="8" y="32" width="38" height="96" fill="url(#p17_brickL)" stroke="#1b100a" stroke-width="2"/>' +
      '<path d="M8 52 H46 M8 72 H46 M8 92 H46 M8 112 H46 M27 32 V52 M18 52 V72 M32 72 V92 M22 92 V112" stroke="#2c160d" stroke-width="1.3" opacity=".6"/>' +
      '<rect x="234" y="32" width="38" height="96" fill="url(#p17_brickL)" stroke="#1b100a" stroke-width="2"/>' +
      '<path d="M234 52 H272 M234 72 H272 M234 92 H272 M234 112 H272 M252 32 V52 M244 52 V72 M258 72 V92 M248 92 V112" stroke="#2c160d" stroke-width="1.3" opacity=".6"/>' +
      /* Sàn bê tông sân thượng */
      '<rect x="8" y="124" width="264" height="24" rx="3" fill="#464a4f" stroke="#181b1e" stroke-width="1.8"/>' +
      /* Vệt nắng vàng xiên từ gương cầm tay rọi thẳng vào khe */
      '<polygon points="46,32 146,32 234,124 84,124" fill="url(#p17_beam)"/>' +
      /* ỐNG BÊN TRÁI: Ống PVC trơn có mép giấy báo cũ ló nhẹ ở nắp */
      '<ellipse cx="95" cy="117" rx="37" ry="5" fill="#000" opacity=".42"/>' +
      '<rect x="58" y="88" width="66" height="26" rx="5" fill="url(#p17_pvc1)" stroke="#1c2024" stroke-width="2"/>' +
      /* Mép giấy báo cũ gấp tư ló nhẹ */
      '<polygon points="116,93 128,91 129,109 116,107" fill="#e5d7b4" stroke="#5c4a2e" stroke-width="1.2"/>' +
      '<line x1="120" y1="96" x2="126" y2="96" stroke="#7d6a4c" stroke-width="1"/><line x1="120" y1="101" x2="126" y2="101" stroke="#7d6a4c" stroke-width="1"/>' +
      '<rect x="112" y="85" width="16" height="32" rx="3" fill="#7d8a91" stroke="#1c2024" stroke-width="2"/>' +
      '<line x1="63" y1="93" x2="108" y2="93" stroke="#ffffff" stroke-width="2" opacity=".32" stroke-linecap="round"/>' +
      /* ỐNG BÊN PHẢI: Ống PVC chống nước đóng dấu QUẠ ĐEN sắc nét */
      '<ellipse cx="187" cy="117" rx="37" ry="5" fill="#000" opacity=".42"/>' +
      '<rect x="150" y="88" width="66" height="26" rx="5" fill="url(#p17_pvc2)" stroke="#1c2024" stroke-width="2"/>' +
      '<rect x="204" y="85" width="16" height="32" rx="3" fill="#8d9aa1" stroke="#1c2024" stroke-width="2"/>' +
      '<line x1="155" y1="93" x2="200" y2="93" stroke="#ffffff" stroke-width="2" opacity=".36" stroke-linecap="round"/>' +
      /* Dấu quạ đen đóng rõ trên ống phải */
      '<circle cx="180" cy="101" r="10.5" fill="#ede4cc" stroke="#17181c" stroke-width="1.6"/>' +
      '<path d="M174 106 q0-6 4-8 q2-3 5-3 q4 0 4 3 q3 1 2 5 q-1 3-3 3 z" fill="#141518"/>' +
      '<circle cx="183.5" cy="97.5" r="1" fill="#f5e3a8"/>' +
      /* Nhãn phân biệt trái / phải */
      '<text x="93" y="140" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#d8d4c8">Ống trái (trơn)</text>' +
      '<text x="185" y="140" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#f5c96b">Ống phải (dấu quạ)</text>' +
      '</svg>';
  }
  function openTank(){
    if(S.pipeDone){
      if(!S.strangerDone){ openStranger(); return; }
      say("Hai ống nhựa dưới bồn nước đã kéo ra. An đã lấy được Trang sổ số 1 từ ống có dấu quạ đen.");
      return;
    }
    if(selected === "hook"){
      say("Khe dưới bồn nước tối om và kẹt sát ống dẫn, khều bừa sẽ làm rơi hoặc hỏng nhầm ống! Cần soi sáng vào khe nhìn rõ bên trong trước đã.");
      toast("Khe quá tối, cần soi sáng trước khi lấy ống!");
      return;
    }
    if(selected !== "mirror"){
      if(has("mirror")){ pulseItem("mirror"); say("Dưới bồn nước có khe hẹp tối om, nhìn mắt thường không thấy gì. Thử dùng thứ gì phản chiếu được ánh nắng."); }
      else say("Dưới bồn nước có khe hẹp tối om, thò tay hay khều bừa đều không thấy gì. Cần một vật phản chiếu ánh nắng vào khe.");
      return;
    }
    var lit = false, busy = false;
    openModal('<button class="close-x" type="button" data-close>✕</button>' +
      "<h2>Khe tối dưới bồn nước</h2>" +
      '<p class="sub" id="tankDesc">Xoay gương cầm tay để hứng vệt nắng sáng xiên qua dây phơi, rọi thẳng vào khe tối dưới bồn nước.</p>' +
      '<div class="clockface" id="tankFace" style="width:280px;max-width:100%;height:156px;margin:8px auto;">' + tankDarkSVG() + '</div>' +
      '<button class="btn" type="button" id="btnAimMirror">Xoay gương hứng vệt nắng rọi vào khe</button>' +
      '<div class="steppers" id="pipeChoices" style="display:none;gap:8px;margin-top:8px;">' +
        '<button class="btn ghost small" type="button" data-pipe="bao cu">Kéo &amp; mở ống bên trái</button>' +
        '<button class="btn small" type="button" data-pipe="dau qua den">Kéo &amp; mở ống bên phải</button>' +
      '</div>' +
      '<p class="sub" id="tankMsg" style="min-height:1.3em;margin-top:6px;"></p>');
    $("btnAimMirror").addEventListener("click", function(){
      if(lit) return;
      lit = true;
      sndClick();
      $("btnAimMirror").style.display = "none";
      $("tankDesc").textContent = "Vệt nắng phản chiếu rọi thẳng vào khe! Có hai ống nhựa chống nước giống hệt nhau: một ống trơn, một ống đóng dấu quạ đen trên nắp.";
      $("tankFace").innerHTML = tankLitSVG();
      $("pipeChoices").style.display = "flex";
    });
    $("closeCard").querySelectorAll("[data-pipe]").forEach(function(b){
      b.addEventListener("click", function(){
        if(busy) return;
        var val = b.getAttribute("data-pipe");
        if(val !== "dau qua den"){
          sndError();
          shake($("closeCard"));
          $("tankMsg").textContent = "Ống bên trái chỉ đựng một tờ báo cũ gấp tư, không có dấu quạ đen (manh mối giả)!";
          return;
        }
        busy = true;
        serverSolve(7, "dau qua den", function(){
          S.pipeDone = true;
          removeItem("mirror");
          syncSceneVisuals();
          if(S.nhanhPhu){
            tickClock(30);
            say("Nhánh phụ (10:10): nhờ Tý lấy dây cước buộc lại ống nhựa, An vẫn giữ được Trang sổ số 1!");
          } else {
            say("Trong ống có dấu quạ đen là Trang sổ số 1 (19/01: sổ 240 kg, cân thật 226 kg), kẹp cuống vé rạp Lệ Thanh ghế G7!");
          }
          setObjective("Đã có Trang sổ số 1! Trả lời người đàn ông lạ để khép lại Chương 1.");
          openModal(
            '<div style="text-align:center;padding:6px 0">' +
              '<div style="display:inline-block;padding:4px 12px;border-radius:4px;background:rgba(130,217,154,.14);border:1px solid #82d99a;color:#82d99a;font-family:JetBrains Mono,monospace;font-size:.74rem;font-weight:700;letter-spacing:.14em;margin-bottom:10px">ĐÃ TÌM THẤY TRANG SỔ SỐ 1</div>' +
              '<h2 style="padding-right:0">Trang sổ số 1 &amp; Cuống vé ghế G7</h2>' +
              '<p style="padding-right:0;margin:10px 0 16px">An vừa cất Trang sổ số 1 vào túi thì nghe tiếng bước chân nặng nề vọng lên từ hành lang: người đàn ông lạ đã tới hỏi dò về giấy tờ của chú Bảo!</p>' +
              '<button class="btn" type="button" id="btnFaceStrangerNow">Đối mặt người lạ để kết thúc Chương 1 →</button>' +
            '</div>'
          );
          var fBtn = $("btnFaceStrangerNow");
          if(fBtn) fBtn.addEventListener("click", function(){ sndClick(); openStranger(); });
        }, function(msg){
          busy = false;
          $("tankMsg").textContent = msg;
        });
      });
    });
  }

  /* ================= CÂU ĐỐ 1.8: Nói dối người lạ qua cửa sổ (3 lựa chọn) ================= */
  var STRANGER_CHOICES = [
    "Nhận mình là cháu ruột của ông Đặng Quốc Bảo, tới dọn đồ giúp chú.",
    "Nói mình là người dọn phòng thuê, phòng chưa cho thuê lại, đồ đạc là của bà Sáu cho người thuê mượn.",
    "Nói phòng đã cho người mới thuê từ hôm qua và toàn bộ đồ đạc là của chủ mới."
  ];
  function openStranger(){
    var busy = false;
    function renderChoices(){
      openModal('<button class="close-x" type="button" data-close>✕</button>' +
        "<h2>Đối mặt người đàn ông lạ</h2>" +
        "<p>Người đàn ông lạ tới xem phòng sớm hơn lời hẹn, đứng ngoài hành lang và hỏi gặng qua cửa sổ xem trong phòng có giấy tờ gì của người thuê cũ không.</p>" +
        '<p class="sub">Hãy nhớ lại lời bà Sáu Lành dặn và chọn cách trả lời tự nhiên nhất:</p>' +
        STRANGER_CHOICES.map(function(text, i){
          return '<button class="btn ghost" type="button" data-choice="' + (i + 1) + '" style="display:block;width:100%;margin:7px 0;text-align:left">' + text + "</button>";
        }).join("") +
        '<p class="sub" id="strangerMsg"></p>');
      $("closeCard").querySelectorAll("[data-choice]").forEach(function(b){
        b.addEventListener("click", function(){
          if(busy) return;
          busy = true;
          var ch = b.getAttribute("data-choice");
          serverSolve(8, ch, function(){
            S.strangerDone = true;
            closeModal();
            finishChapter();
          }, function(){
            busy = false;
            tickClock(5);
            sndError();
            var failTitle = ch === "1" ? "AN BỊ PHÁT HIỆN THÂN PHẬN!" : "NGƯỜI LẠ PHÁT HIỆN NÓI DỐI!";
            var failText = ch === "1"
              ? "Vừa nghe An nhận là cháu chú Bảo, người đàn ông lạ lập tức thò tay qua song cửa sổ chụp chặt lấy cổ tay An, giật phăng Trang sổ số 1: \"Ra là mày là cháu thằng Bảo! Đưa giấy tờ đây!\""
              : "Người đàn ông lạ liếc thẳng qua khe cửa sổ thấy đồ đạc chú Bảo vẫn còn nguyên, cười lạnh rồi chặn ngang lối ra: \"Nói dối dở lắm. Bà chủ nhà mới bảo đồ còn nguyên mà!\"";
            openModal(
              '<div style="text-align:center;padding:6px 0">' +
                '<div style="display:inline-block;padding:4px 12px;border-radius:4px;background:rgba(224,67,56,.18);border:1px solid #e04338;color:#ff7e75;font-family:JetBrains Mono,monospace;font-size:.74rem;font-weight:700;letter-spacing:.14em;margin-bottom:10px">THẤT BẠI · BỊ PHÁT HIỆN</div>' +
                '<h2 style="padding-right:0;color:#ff6257">' + failTitle + '</h2>' +
                '<p style="padding-right:0;margin:10px 0 18px">' + failText + '</p>' +
                '<button class="btn" type="button" id="btnRetryStranger">Quay lại chọn câu trả lời khác (+5 phút)</button>' +
              '</div>'
            );
            shake($("closeCard"));
            var rb = $("btnRetryStranger");
            if(rb) rb.addEventListener("click", function(){ sndClick(); renderChoices(); });
          });
        });
      });
    }
    renderChoices();
  }

  /* ================= KẾT CHƯƠNG ================= */
  function fmtTime(ms){
    var s = Math.floor(ms / 1000);
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }
  function finishChapter(){
    if(S.ended) return;
    S.ended = true;
    S.talk14 = true;
    sndUnlock();
    say("Người lạ bỏ đi trước khi bà Sáu khóa cổng. An mang Trang sổ số 1 ra khỏi nhà trọ an toàn.");
    playDialogue("1.4", function(){
      $("endTime").textContent = fmtTime(Date.now() - S.startTime);
      $("endHints").textContent = S.hintsUsed;
      $("endOverlay").classList.add("open");
      qdSave(true);
    });
  }

  /* ================= HOTSPOT ================= */
  var ACTIONS = {
    /* ---- Phòng trọ số 4 (A) ---- */
    door: function(){
      if(S.event0910){
        say("Sau cuộc gọi 09:10 không được mở cửa chính nữa! Hãy đi qua Cửa sổ bên trái.");
        return;
      }
      if(!S.boltOpen){ openBolt(); return; }
      goRoom("B", ENTRY_X.B);
    },
    window: function(){
      if(S.pipeDone && S.event0910 && !S.strangerDone){ openStranger(); return; }
      if(S.event0910){
        goRoom("B", ENTRY_X.B);
        return;
      }
      if(S.boltOpen){
        say("Cửa chính đã mở chốt rồi, cứ đi ra hành lang bằng cửa chính cho tự nhiên.");
        return;
      }
      say("Bệ cửa sổ bên trong cao ngang ngực, trèo ngược ra ngoài sáng sớm dễ gây tiếng động hàng xóm thấy. Hãy mở chốt cửa chính bên phải.");
    },
    photo: function(){ openPhoto(); },
    table: function(){ openTape(); },
    pot: function(){
      if(S.potDone){ say("Ngăn dưới đáy chậu cây giấy đã mở. Trong ngăn từng chứa Chìa đồng và Gương cầm tay."); return; }
      openPot();
    },
    bed: function(){
      if(S.tinOpen){ say("Hộp thiếc dưới gầm giường đã kéo ra và mở xong."); return; }
      if(selected){
        var usedId = selected;
        var used = ITEM_NAMES[selected].toLowerCase();
        serverSolve(2, String(VAT_PHAM_IDS[selected]), function(){
          S.tinOpen = true;
          removeItem(usedId);
          addItem("tape");
          syncSceneVisuals();
          setObjective("Đã mở hộp thiếc! Soi đèn Bức ảnh gia đình trên tường hoặc nghe cuộn băng trên Radio cassette ở bàn viết.");
          say("An luồn " + used + " vào gầm kéo hộp thiếc ra (đầu móc bị cong gãy nên bỏ đi). Trong hộp có Cuộn băng ghi âm nhỏ kèm mẩu giấy gấp tư ghi 4 chữ: 'Nghe hết đoạn mưa.'");
        }, function(msg){ say("An làm động tác thử rồi lắc đầu. " + msg); });
        return;
      }
      if(has("hook")){ pulseItem("hook"); say("Gầm giường sắt quá thấp và sâu sát tường, thò tay vào là kẹt. Có thể dùng vật dài có đầu móc trong túi đồ để khều hộp thiếc ra."); return; }
      say("Gầm giường sắt rất thấp và sâu sát tường, thò tay vào là kẹt tay không với tới hộp thiếc. Cần tìm một vật dài có đầu móc để khều ra.");
    },
    wardrobe: function(){ openWardrobe(); },

    /* ---- Hành lang và cầu thang (B) ---- */
    roomDoor: function(){
      if(S.event0910){
        say("Người lạ sắp tới, An trèo qua cửa sổ vào lại Phòng trọ số 4.");
        goRoom("A", ENTRY_X.A_WIN);
        if(S.pipeDone && !S.strangerDone){
          setTimeout(function(){ if(!S.strangerDone && !anyModalOpen()) openStranger(); }, 420);
        }
        return;
      }
      goRoom("A", ENTRY_X.A);
    },
    phone: function(){
      if(S.talk13) playDialogue("1.3");
      else say("Điện thoại bàn dùng chung của nhà trọ Sáu Lành ở hành lang.");
    },
    wire: function(){
      if(S.hookGot){ say("Trên dây phơi chỉ còn vài chiếc móc áo thường."); return; }
      serverPickup("hook").then(function(ok){
        if(!ok) return;
        S.hookGot = true;
        syncSceneVisuals();
        addItem("hook");
        setObjective("Về Phòng trọ số 4, cầm Móc áo uốn cong kéo hộp thiếc dưới gầm giường.");
        say("An với tay lấy chiếc móc áo uốn cong thành móc câu trên dây phơi.");
      });
    },
    ty: function(){
      S.talk12 = true;
      playDialogue("1.2");
    },
    stairsUp: function(){
      goRoom("C", ENTRY_X.C);
    },

    /* ---- Sân thượng phơi đồ (C) ---- */
    baSau: function(){
      if(S.pipeDone){ S.talk14 = true; playDialogue("1.4"); }
      else say("Bà Sáu đang phơi đồ trên sân thượng: 'Cây giấy chú con quý lắm, nhớ tưới vừa hai vạch ca thôi nghe con. Dưới gầm bồn nước bụi bặm lắm đừng chui vào dơ áo.'", "Bà Sáu Lành:");
    },
    tank: function(){ openTank(); },
    stairsDown: function(){
      goRoom("B", ENTRY_X.B_STAIRS);
    }
  };

  document.querySelectorAll(".hotspot").forEach(function(h){
    h.addEventListener("click", function(e){
      if(!S.started || anyModalOpen()) return;
      e.stopPropagation();
      var act = h.getAttribute("data-act");
      if(!ACTIONS[act] || h.style.display === "none") return;
      showRingFor(h);
      var standX = Math.max(9, Math.min(91, parseFloat(h.style.left) + parseFloat(h.style.width) / 2));
      var doAct = function(){ sndClick(); ACTIONS[act](); };
      if(Math.abs(playerX - standX) < 4 && !isWalking){ doAct(); return; }
      walkTo(standX, 93, doAct, act);
    });
  });

  /* ================= GỢI Ý ================= */
  function currentHint(){
    if(!S.boltOpen) return "Câu 1.1: Chạm cửa gỗ bên phải, đẩy chốt xuống rồi trượt sang trái theo rãnh chữ L.";
    if(!S.hookGot) return "Câu 1.2: Ra hành lang, lấy chiếc móc áo uốn cong trên dây phơi.";
    if(!S.tinOpen) return "Câu 1.2: Cầm Móc áo uốn cong trong túi đồ rồi chạm vào gầm giường sắt để kéo hộp thiếc ra.";
    if(!S.photoDone) return "Câu 1.3: Chạm vào Bức ảnh gia đình trên tường, tháo xuống soi dưới đèn bàn.";
    if(!S.potDone) return "Câu 1.4: Chạm Chậu cây giấy trong phòng, xoay khớp vết xước rồi giữ nút rót nước tới đúng vạch 2.";
    if(!S.tapeDone) return "Câu 1.5: Chạm bàn viết, bật radio cassette nghe hết đoạn mưa và bấm đếm đủ số tiếng chuông nhà thờ.";
    if(!S.paperDone) return "Câu 1.6: Cầm Chìa đồng mở ngăn kéo số 6 ở tủ áo, rồi gập 2 góc đối diện tờ giấy theo nếp cũ.";
    if(!S.pipeDone) return "Câu 1.7: Lên Sân thượng, cầm Gương cầm tay rọi nắng vào khe tối dưới bồn nước và chọn ống có dấu quạ đen.";
    return "Câu 1.8: Về Phòng số 4 bằng cửa sổ, nói dối người lạ khớp 2 chi tiết bà Sáu dặn (chọn phương án 2).";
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
    S.talk11 = true;
    if(!S.startTime) S.startTime = Date.now();
    $("introOverlay").classList.remove("open");
    ac(); sndClick();
    paintPlayer();
    updateObjective();
    say("Nhà trọ Sáu Lành, hẻm 41 Nguyễn Trãi, Q5 (08:00). An vừa trèo cửa sổ vào Phòng trọ số 4.");
    playDialogue("1.1");
  });

  /* ================= LƯU / TẢI GAME QUA BACKEND ================= */
  var CAU_DO_FLAGS = {
    1:"boltOpen", 2:"tinOpen", 3:"photoDone", 4:"potDone",
    5:"tapeDone", 6:"paperDone", 7:"pipeDone", 8:"strangerDone"
  };
  var MA_PHONG_TO_ROOM = { 1:"A", 2:"B", 3:"C" };
  function errText(err, viec){
    return err.status === 401 ? "Cần đăng nhập để " + viec + "." : viec.charAt(0).toUpperCase() + viec.slice(1) + " thất bại: " + (err.message || "lỗi kết nối");
  }
  function qdSave(done){
    var body = {
      ma_chuong: 1,
      ma_phong_hien_tai: ROOM_TO_MA_PHONG[S.room],
      thoi_gian_choi: Math.floor((S.started ? Date.now() - S.startTime : 0) / 1000),
      so_goi_y_da_dung: S.hintsUsed,
      da_hoan_thanh: !!done,
      cau_do_da_giai: Object.keys(CAU_DO_FLAGS).filter(function(ma){ return S[CAU_DO_FLAGS[ma]]; }).map(Number)
    };
    if(maLuu) body.ma_luu = maLuu;
    QD.saveGame(body).then(function(res){
      if(res && res.data && res.data.ma_luu) maLuu = res.data.ma_luu;
      if(window.QD_UX_SAVE_EXTRA) QD_UX_SAVE_EXTRA(maLuu, { clockMin:S.clockMin, event0910:S.event0910, nhanhPhu:S.nhanhPhu, inv:inv.slice() });
      toast(done ? "Đã lưu: Chương 1 hoàn thành." : "Đã lưu tiến trình Chương 1 lên máy chủ.");
      qdRefreshServerInv();
      if(done){
        QD.api("leaderboard", {
          method: "POST",
          body: {
            ma_chuong: 1,
            ma_luu: maLuu
          }
        }).catch(function(){});
      }
    }, function(err){ toast(errText(err, "lưu game")); });
  }
  function applyServerInv(items){
    inv = [];
    items.forEach(function(it){
      Object.keys(VAT_PHAM_IDS).forEach(function(k){ if(VAT_PHAM_IDS[k] === Number(it.ma_vat_pham)) inv.push(k); });
    });
    S.hookGot = has("hook");
    S.mirrorGot = has("mirror");
    selected = null;
    renderInv();
    syncSceneVisuals();
  }
  function qdLoad(){
    QD.loadGame(1).then(function(res){
      var d = (res && res.data) || {};
      if(d.ma_chuong !== 1){ toast("Bản lưu gần nhất không phải Chương 1."); return; }
      maLuu = d.ma_luu;
      var solvedCount = 0;
      Object.keys(CAU_DO_FLAGS).forEach(function(ma){ S[CAU_DO_FLAGS[ma]] = false; });
      (d.tien_do_cau_do || []).forEach(function(t){
        if(t.da_hoan_thanh && CAU_DO_FLAGS[t.ma_cau_do]){
          S[CAU_DO_FLAGS[t.ma_cau_do]] = true;
          solvedCount++;
        }
      });
      S.talk11 = true;
      S.talk12 = S.photoDone;
      S.event0910 = S.tapeDone;
      S.talk13 = S.tapeDone;
      S.talk14 = S.strangerDone;
      var ex = window.QD_UX_LOAD_EXTRA ? QD_UX_LOAD_EXTRA(maLuu) : null;
      if(ex){
        if(typeof ex.clockMin === "number") S.clockMin = ex.clockMin;
        if(typeof ex.event0910 === "boolean") S.event0910 = ex.event0910;
        if(typeof ex.nhanhPhu === "boolean") S.nhanhPhu = ex.nhanhPhu;
      } else {
        S.clockMin = S.event0910 ? Math.max(550, 480 + solvedCount * 10) : (480 + solvedCount * 10);
      }
      S.hintsUsed = d.so_goi_y_da_dung || 0;
      window.QD_HINTS_USED_BASE = S.hintsUsed;
      S.startTime = Date.now() - (d.thoi_gian_choi || 0) * 1000;
      S.ended = !!d.da_hoan_thanh; S.started = true;
      $("introOverlay").classList.remove("open");
      renderClock();
      goRoom(MA_PHONG_TO_ROOM[d.ma_phong_hien_tai] || "A", 45);
      return QD.getInventory().then(function(r){
        applyServerInv((r && r.data) || []);
        if(ex && Array.isArray(ex.inv)){
          ex.inv.forEach(function(id){ if(ITEM_NAMES[id] && !has(id)) inv.push(id); });
        }
        if(S.potDone && !S.tapeDone && !has("tape")) inv.push("tape");
        renderInv();
        syncSceneVisuals();
        qdRefreshServerInv();
        updateObjective();
        say("Đã tải bản lưu. Tiếp tục tìm Trang sổ số 1.");
        toast("Đã tải tiến trình Chương 1.");
      });
    }).catch(function(err){
      toast(err.status === 404 && /ban luu/i.test(err.message || "") ? "Chưa có bản lưu nào trên máy chủ." : errText(err, "tải game"));
    });
  }
  function qdRefreshServerInv(){
    var box = $("serverInv");
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){
      $("gameUser").textContent = "Chế độ khách: chơi thử Chương 1, không lưu tiến trình.";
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
    return { chap:1, state:Object.assign({}, S, { elapsedMs: Date.now() - S.startTime }), inv:inv.slice(), maLuu:maLuu, roomName:ROOM_NAMES[S.room]||"Phòng trọ số 4", progress:($("objectiveText")?$("objectiveText").textContent:""), savedAt:Date.now() };
  };
  window.QD_RESTORE = function(snap){
    if(!snap || !snap.state) return false;
    Object.assign(S, snap.state); S.started = true; S.startTime = Date.now() - (snap.state.elapsedMs || 0);
    window.QD_HINTS_USED_BASE = S.hintsUsed || 0;
    inv = Array.isArray(snap.inv) ? snap.inv.slice() : []; if(snap.maLuu) maLuu = snap.maLuu; selected = null;
    $("introOverlay").classList.remove("open");
    renderInv(); renderClock(); syncSceneVisuals(); goRoom(S.room || "A", 45); updateObjective(); return true;
  };
  window.QD_SERVER_SAVE = function(){ if(S.started) qdSave(false); else toast("Bấm Bước vào phòng trọ để bắt đầu chơi trước."); };
  window.QD_SERVER_LOAD = qdLoad;

  setupHotspots();
  qdRefreshServerInv();
  renderInv();
})();
