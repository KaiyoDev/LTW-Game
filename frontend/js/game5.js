/* game5.js: Chương 5 "Nhà thuốc An Bình và lọ thuốc không nhãn", chuẩn 100% docs/00-cot-truyen.md.
   3 phòng: Quầy thuốc (A), Phòng pha chế (B), Kho thuốc phía sau (C).
   Đầy đủ 8/8 câu đố (5.1 -> 5.8), câu mã két 4 số duy nhất cả game (xác thực 100% ở server, không lộ dap_an). */
(function(){
  "use strict";

  var ICONS = {
    medlabel: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c5p_ico_lbl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0e8d2"/><stop offset="100%" stop-color="#c9bea2"/></linearGradient></defs><ellipse cx="24" cy="40" rx="14" ry="3" fill="#000" opacity=".28"/><rect x="6" y="11" width="36" height="25" rx="2.5" fill="url(#c5p_ico_lbl)" stroke="#1d140e" stroke-width="2"/><rect x="9" y="14" width="30" height="19" rx="1" fill="none" stroke="#2f5e56" stroke-width="1.2"/><text x="24" y="27" text-anchor="middle" fill="#17332d" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">114</text></svg>',
    bottle: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c5p_ico_btl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#683718"/><stop offset="40%" stop-color="#a86334"/><stop offset="100%" stop-color="#4e260f"/></linearGradient><linearGradient id="c5p_ico_cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2d58f"/><stop offset="100%" stop-color="#8a6526"/></linearGradient></defs><ellipse cx="24" cy="42" rx="11" ry="3" fill="#000" opacity=".32"/><rect x="14" y="15" width="20" height="26" rx="4.5" fill="url(#c5p_ico_btl)" stroke="#1d120b" stroke-width="2"/><rect x="17" y="8" width="14" height="7" rx="1.5" fill="url(#c5p_ico_cap)" stroke="#1d120b" stroke-width="1.6"/><rect x="17" y="22" width="14" height="11" rx="1" fill="#efe4c6" stroke="#5c472e" stroke-width="1"/><line x1="18" y1="18" x2="18" y2="37" stroke="#ffebd2" stroke-width="1.8" stroke-linecap="round" opacity=".6"/></svg>',
    scroll: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c5p_ico_scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3ead0"/><stop offset="100%" stop-color="#cbb98f"/></linearGradient></defs><ellipse cx="24" cy="39" rx="15" ry="3" fill="#000" opacity=".28"/><rect x="9" y="13" width="30" height="22" rx="4" fill="url(#c5p_ico_scr)" stroke="#1d140e" stroke-width="2"/><line x1="14" y1="20" x2="34" y2="20" stroke="#5e4728" stroke-width="1.8" stroke-linecap="round"/><line x1="14" y1="26" x2="29" y2="26" stroke="#8a2d28" stroke-width="1.8" stroke-linecap="round"/></svg>',
    page5: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c5p_ico_pg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5ecd4"/><stop offset="100%" stop-color="#cfbe94"/></linearGradient></defs><ellipse cx="24" cy="43" rx="14" ry="2.8" fill="#000" opacity=".3"/><rect x="10" y="6" width="28" height="35" rx="2" fill="url(#c5p_ico_pg5)" stroke="#1d140e" stroke-width="2"/><line x1="15" y1="14" x2="33" y2="14" stroke="#7c5f38" stroke-width="1.6"/><line x1="15" y1="20" x2="31" y2="20" stroke="#7c5f38" stroke-width="1.6"/><line x1="15" y1="26" x2="25" y2="26" stroke="#7c5f38" stroke-width="1.6"/><circle cx="30" cy="33" r="4.5" fill="#17181c" stroke="#524638" stroke-width="1"/></svg>',
    purpleprint: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c5p_ico_prp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#efe8f4"/><stop offset="100%" stop-color="#c9bad6"/></linearGradient></defs><ellipse cx="24" cy="43" rx="14" ry="2.8" fill="#000" opacity=".3"/><rect x="10" y="6" width="28" height="35" rx="2" fill="url(#c5p_ico_prp)" stroke="#1d140e" stroke-width="2"/><circle cx="25" cy="24" r="7.5" fill="#6b3b8f" opacity=".68"/><circle cx="21" cy="28" r="3.5" fill="#522c6e" opacity=".75"/><line x1="14" y1="13" x2="33" y2="13" stroke="#522c6e" stroke-width="1.4"/></svg>'
  };
  var ITEM_NAMES = { medlabel:"Nhãn lô 114", bottle:"Lọ thuốc 203g", scroll:"Danh sách thùng", page5:"Trang sổ số 5", purpleprint:"Bản in mực tím" };
  var ITEM_DESC = {
    medlabel: "Nhãn thùng thuốc lô 114 giao tại Nhà thuốc An Bình, Quận 10.",
    bottle: "Lọ thuốc lô 114 chỉ nặng 203 gram (thiếu 47 gram), lắc lên nghe tiếng lạch cạch dưới đáy.",
    scroll: "Cuộn giấy lấy từ đáy giả lọ thuốc, ghi số hiệu các thùng bị rút hàng lô 114.",
    page5: "Trang sổ số 5 (18/02: sổ 240 kg, cân thật 218 kg), đóng dấu quạ đen.",
    purpleprint: "Bản in thử còn dính vết mực tím đặc trưng của Nhà in Mực Tím, Quận 1."
  };
  var VAT_PHAM_IDS = { medlabel:25, bottle:8, scroll:26, page5:6, purpleprint:27 };
  var ROOMS = ["A","B","C"];
  var ROOM_NAMES = { A:"Quầy thuốc", B:"Phòng pha chế", C:"Kho thuốc phía sau" };
  var ROOM_TO_MA_PHONG = { A:14, B:15, C:16 };
  var MA_PHONG_TO_ROOM = { 14:"A", 15:"B", 16:"C" };

  var DIALOGUE_SCRIPTS = {
    "5.1": {
      lines: [
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Chủ nhà thuốc An Bình (05:00)", text:"Nhãn thùng này là của lô 114, đúng nhà thuốc của cô. Mà cậu là ai, cầm nhãn thùng của người ta đi hỏi?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Con là An, cháu của chú Đặng Quốc Bảo. Chú con tới đây ngày 27 tháng 02, cân lại lô 114 trước mặt cô." },
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Chủ nhà thuốc An Bình", text:"Đúng. Cân của cô cho 218 kg, giấy ghi 240. Cô không ký theo giấy, cô chỉ ký vào sổ riêng của nhà thuốc này." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Chú con có để lại một trang giấy trong két của cô. Chú dặn, người nhà tới thì hỏi lô đầu tiên lệch cân nhập ngày nào." },
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Chủ nhà thuốc An Bình", text:"Biết phân biệt ngày chở với ngày nhập là đúng người nhà của nó rồi. Sổ nhập kho ở trên quầy, cậu xem đi." }
      ]
    },
    "5.2": {
      lines: [
        { avatar:"K", speaker:"Nguyễn Anh Khoa", role:"Phụ tá nhà thuốc · 26 tuổi", text:"Lọ thuốc nhẹ hơn có chút xíu thì ăn thua gì anh. Thuốc viên nén, lọ này lọ kia lệch nhau là thường." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Lọ thuốc nhẹ hẳn 47 gram so với chuẩn thế này thì không thường đâu anh Khoa. Mà sao anh biết em đang cân lọ của lô 114?" },
        { avatar:"K", speaker:"Nguyễn Anh Khoa", role:"Phụ tá nhà thuốc", text:"Thì anh đứng đây nãy giờ, thấy hết chứ sao." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Em chưa nói số lô với ai ngoài cô Ngọc. Anh nghe được ở đâu vậy?" },
        { avatar:"K", speaker:"Nguyễn Anh Khoa", role:"Phụ tá nhà thuốc", text:"Thì, anh đoán vậy thôi. Anh đi pha thuốc đây, hỏi nhiều quá." }
      ]
    },
    "5.3": {
      lines: [
        { avatar:"A", speaker:"Đặng Minh An", role:"Đối chất tại quầy thuốc", text:"Anh Khoa, sổ giao nhận của công ty ghi người nhận lô 114 là cô Ngọc. Nhưng nét chữ ký đó không phải chữ của cô Ngọc, cô viết chữ g rất khác." },
        { avatar:"K", speaker:"Nguyễn Anh Khoa", role:"Phụ tá nhà thuốc", text:"Cô Ngọc nhờ tôi ký thay bữa đó, bận pha thuốc. Chuyện thường trong nhà thuốc." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Đối chất tại quầy thuốc", text:"Vậy sao sổ nhập kho riêng và cuộn giấy danh sách thùng bị rút đều chỉ đúng thùng anh ký nhận? Anh nhận tiền để im lặng đúng không?" },
        { avatar:"K", speaker:"Nguyễn Anh Khoa", role:"Phụ tá nhà thuốc", text:"Tôi... tôi chỉ nhận một phong bì để không nói chuyện ký thay ra ngoài. Tôi không biết trong thùng thiếu thuốc." },
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Chủ nhà thuốc An Bình", text:"Khoa, từ giờ cậu đứng ở quầy, không vào kho nữa. Chuyện còn lại để công an hỏi cậu." }
      ]
    },
    "5.4": {
      lines: [
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Trước két sắt · Kết chương", text:"Két này chỉ có cô với chú cậu biết cách ra mã. Lô đầu tiên lệch cân nhập vào nhà thuốc ngày 03 tháng 12 năm ngoái." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Trang sổ số 5 ở trong két, chuyến hàng ngày 18 tháng 02. Sổ ghi 240 kg, cân thật 218 kg. Chuyến lệch nhiều nhất tới lúc này, cô Ngọc." },
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Chủ nhà thuốc An Bình", text:"Ừ, chuyến đó thiếu tới hai mươi hai ký. Nó nói chuyến này là chuyến quyết định, vì người ký thay lộ mặt ở chuyến này." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Trong két còn một bản in thử dính mực tím. Chú con muốn con suy ra nhà in Mực Tím ở Quận 1 từ vết mực này." },
        { avatar:"G", speaker:"Dược sĩ Phạm Thị Ngọc", role:"Chủ nhà thuốc An Bình", text:"Đi ban ngày, đi cùng người của tòa báo như nó dặn. Đừng đi một mình, An." }
      ]
    }
  };

  var S = {
    room:"A", started:false, startTime:0, ended:false,
    clockMin:300, /* 05:00 = 300, 07:10 = 430 */
    khoLocked:false, nhanhPhu:false, overtimeDone:false,
    p51Done:false, p52Done:false, p53Done:false, p54Done:false,
    p55Done:false, p56Done:false, p57Done:false, p58Done:false,
    talk51:false, talk52:false, talk53:false, talk54:false,
    hintsUsed:0, sound:true
  };
  var inv = [], selected = null, maLuu = null;
  function $(id){ return document.getElementById(id); }
  var dialogueEl = $("dialogueText"), toastEl = $("toast");

  function fmtClock(m){ var hh=Math.floor(m/60), mm=m%60; return (hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm; }
  function renderClock(){ var e=$("gameClock"); if(!e) return; e.textContent = fmtClock(S.clockMin) + " / 07:10"; e.classList.toggle("warn", S.clockMin>=400 || S.khoLocked); }
  function tickClock(mins){ S.clockMin += mins; if(S.clockMin >= 430 && !S.nhanhPhu && !S.p58Done){ S.nhanhPhu = true; toast("Đã 07:10: xe giao hàng sáng tới! Mở nhánh phụ phụ bà Ngọc kiểm kê kho."); } renderClock(); }

  /* Player movement */
  var playerEl = $("player"), heldEl = $("heldItem"), markerEl = $("clickMarker"), ringEl = $("targetRing"), shellEl = $("sceneShell");
  var playerX = 24, playerY = 93, targetX = 24, targetY = 93, isWalking = false, pendingAction = null, keyDir = 0;
  function paintPlayer(){ var sc = 0.86 + Math.max(0, Math.min(1, (playerY-84)/13))*0.26; playerEl.style.left=playerX+"%"; playerEl.style.top=playerY+"%"; playerEl.style.transform="translate(-50%,-100%) scale("+sc.toFixed(3)+")"; playerEl.style.zIndex=playerY>90?7:6; }
  function updateHeld(){ if(selected && ICONS[selected]){ heldEl.innerHTML=ICONS[selected]; playerEl.classList.add("has-held"); } else { heldEl.innerHTML=""; playerEl.classList.remove("has-held"); } }
  function showMarker(x,y){ markerEl.style.left=x+"%"; markerEl.style.top=y+"%"; markerEl.classList.remove("pop"); void markerEl.offsetWidth; markerEl.classList.add("pop"); }
  function showRingFor(el){ var sr=shellEl.getBoundingClientRect(), r=el.getBoundingClientRect(); ringEl.style.left=(r.left-sr.left)+"px"; ringEl.style.top=(r.top-sr.top)+"px"; ringEl.style.width=r.width+"px"; ringEl.style.height=r.height+"px"; ringEl.classList.add("show"); setTimeout(function(){ ringEl.classList.remove("show"); }, 900); }
  function anyModalOpen(){ return $("introOverlay").classList.contains("open") || $("closeOverlay").classList.contains("open") || $("chatOverlay").classList.contains("open") || $("endOverlay").classList.contains("open"); }
  function walkTo(x,y,after){ var dx=parseFloat(playerEl.style.left),dy=parseFloat(playerEl.style.top); if(!isNaN(dx)) playerX=dx; if(!isNaN(dy)) playerY=dy; targetX=Math.max(6,Math.min(94,x)); targetY=Math.max(84,Math.min(97,y==null?93:y)); pendingAction=after||null; if((after&&Math.abs(targetX-playerX)<14)||Math.abs(targetX-playerX)<1.8){ isWalking=false; playerEl.classList.remove("walking"); if(pendingAction){var f=pendingAction;pendingAction=null;f();} return; } playerEl.classList.toggle("flip", targetX<playerX); isWalking=true; playerEl.classList.add("walking"); }
  var lastT = performance.now();
  function gameLoop(now){ var dt=Math.min(0.05,(now-lastT)/1000); lastT=now; if(S.started && !anyModalOpen()){ if(keyDir!==0){ pendingAction=null; playerX=Math.max(6,Math.min(94,playerX+keyDir*30*dt)); playerEl.classList.toggle("flip",keyDir<0); playerEl.classList.add("walking"); isWalking=false; paintPlayer(); } else if(isWalking){ var dx=targetX-playerX, dy=targetY-playerY, d=Math.hypot(dx,dy), m=32*dt; if(d<=m){ playerX=targetX; playerY=targetY; isWalking=false; playerEl.classList.remove("walking"); paintPlayer(); if(pendingAction){var f=pendingAction;pendingAction=null;f();} } else { playerX+=(dx/d)*m; playerY+=(dy/d)*m; paintPlayer(); } } else playerEl.classList.remove("walking"); } else playerEl.classList.remove("walking"); requestAnimationFrame(gameLoop); }
  requestAnimationFrame(gameLoop);

  var audioCtx = null;
  function ac(){ if(!S.sound) return null; if(!audioCtx){ var C=window.AudioContext||window.webkitAudioContext; if(C) audioCtx=new C(); } if(audioCtx&&audioCtx.state==="suspended") audioCtx.resume(); return audioCtx; }
  function tone(f,d,t,v,dl){ var c=ac(); if(!c) return; var st=c.currentTime+(dl||0), o=c.createOscillator(), g=c.createGain(); o.type=t||"sine"; o.frequency.setValueAtTime(f,st); g.gain.setValueAtTime(0.0001,st); g.gain.exponentialRampToValueAtTime(v||0.07,st+0.015); g.gain.exponentialRampToValueAtTime(0.0001,st+d); o.connect(g); g.connect(c.destination); o.start(st); o.stop(st+d+0.02); }
  function sndClick(){ tone(520,0.06,"triangle",0.05); }
  function sndPickup(){ tone(520,0.1,"sine",0.07); tone(780,0.14,"sine",0.07,0.08); }
  function sndSolved(){ [440,554,659,880].forEach(function(f,i){ tone(f,0.18,"triangle",0.07,i*0.07); }); }
  function sndWrong(){ tone(180,0.14,"sawtooth",0.06); tone(140,0.16,"sawtooth",0.05,0.1); }

  function say(t,w){ dialogueEl.innerHTML = '<span class="who">' + (w||"An:") + '</span> ' + t; }
  function solvedCount(){ return (S.p51Done?1:0)+(S.p52Done?1:0)+(S.p53Done?1:0)+(S.p54Done?1:0)+(S.p55Done?1:0)+(S.p56Done?1:0)+(S.p57Done?1:0)+(S.p58Done?1:0); }
  function updateObjective(){
    var n = solvedCount(), p = "[" + n + "/8] ";
    if(!S.p51Done) $("objectiveText").textContent = p + "Tìm lọ thuốc lô 114 trên kệ bằng nắp khía hình sao và dấu quạ dưới đáy.";
    else if(!S.p52Done) $("objectiveText").textContent = p + "Cân 3 lọ lô 114 trên Cân tiểu ly ở quầy để tìm lọ nhẹ bất thường.";
    else if(!S.p53Done) $("objectiveText").textContent = p + "Vặn ngược chiều đáy giả của Lọ thuốc 203g để lấy cuộn giấy bên trong.";
    else if(!S.p54Done) $("objectiveText").textContent = p + "Đối chất Anh Khoa bằng Sổ nhập kho và Cuộn giấy danh sách thùng.";
    else if(!S.p55Done) $("objectiveText").textContent = p + "Vào Phòng pha chế, nhỏ dung dịch thử đúng vạch 10 ml và giữ yên 3 giây.";
    else if(!S.p56Done) $("objectiveText").textContent = p + "Hơ mặt sau nhãn thùng thuốc trên Đèn cồn để đọc ngày nhập lô đầu tiên.";
    else if(!S.p57Done) $("objectiveText").textContent = p + "Vào Kho thuốc phía sau, nhập mã két sắt 4 số suy từ ngày nhập lô đầu.";
    else if(!S.p58Done) $("objectiveText").textContent = p + "Nghe điện thoại trong kho của Quản lý Long và xử lý khéo để đánh lạc hướng.";
    else $("objectiveText").textContent = "[8/8] Hoàn thành Chương 5: đã có Trang sổ số 5 và Bản in thử dính mực tím!";
  }
  var toastTimer = null;
  function toast(m){ toastEl.textContent=m; toastEl.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(function(){ toastEl.classList.remove("show"); }, 2800); }
  function has(id){ return inv.indexOf(id)>=0; }
  function give(id,q){ if(has(id)) return; inv.push(id); renderInv(); if(!q){ sndPickup(); toast("Nhặt được: "+ITEM_NAMES[id]); } if(VAT_PHAM_IDS[id] && window.QD) QD.pickup(VAT_PHAM_IDS[id]).then(qdRefreshServerInv).catch(function(){}); }
  function renderInv(){ var box=$("inventory"); box.innerHTML=""; inv.forEach(function(id){ var b=document.createElement("button"); b.type="button"; b.dataset.item=id; b.className="slot filled"+(selected===id?" selected":""); b.innerHTML=(ICONS[id]||"")+'<span class="nm">'+(ITEM_NAMES[id]||id)+'</span>'; b.title=ITEM_DESC[id]||ITEM_NAMES[id]; b.addEventListener("click", function(){ sndClick(); selected=selected===id?null:id; renderInv(); if(selected) say("Đang cầm: "+ITEM_NAMES[id]+"."); }); box.appendChild(b); }); updateHeld(); }
  function serverSolve(ma, ans, cb, onWrong){
    if(window.QD){
      QD.solve(ma, ans, maLuu).then(function(r){
        var d = (r && r.data) || {};
        if(d.ma_luu) maLuu = d.ma_luu;
        var ok = d.correct;
        if(ok){ qdRefreshServerInv(); updateObjective(); if(cb) cb(); }
        else if(onWrong) onWrong();
      }, function(err){
        if(err && err.status === 401){ toast("Chơi khách: kết quả chưa lưu lên máy chủ."); updateObjective(); if(cb) cb(); }
        else { toast("Chưa kiểm tra được: " + (err && err.message ? err.message : "lỗi mạng")); if(onWrong) onWrong(); }
      });
    } else { updateObjective(); if(cb) cb(); }
  }

  var VN_PORTRAITS = {
    A: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c5p_vn_bgA" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#2c443f"/><stop offset="100%" stop-color="#101817"/></radialGradient><linearGradient id="c5p_vn_skA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecdac0"/><stop offset="100%" stop-color="#c9b392"/></linearGradient></defs><rect width="68" height="68" fill="url(#c5p_vn_bgA)"/><path d="M10 68 L17 45 Q34 39 51 45 L58 68 Z" fill="#1d2226" stroke="#0d1012" stroke-width="1.6"/><path d="M26 44 L34 59 L42 44 Z" fill="#e6decb"/><path d="M32 47 L36 47 L36.5 58 L34 61 L31.5 58 Z" fill="#8c2523"/><rect x="30" y="38" width="8" height="9" fill="#cbb596"/><ellipse cx="34" cy="27" rx="13" ry="16" fill="url(#c5p_vn_skA)" stroke="#1b1510" stroke-width="1.6"/><path d="M21 24 C20 11 27 7 35 8 C44 8 48 13 47 24 C43 18 37 16 31 17 C26 18 23 21 21 24 Z" fill="#161513"/><path d="M26 24 L31 24.5 M37 24.5 L42 24" stroke="#1d1814" stroke-width="1.4" stroke-linecap="round"/><circle cx="29" cy="28" r="2.1" fill="#121110"/><circle cx="39" cy="28" r="2.1" fill="#121110"/><path d="M30 37 Q34 36.2 38 37" stroke="#6b4e3d" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>',
    G: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c5p_vn_bgG" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#2c4e46"/><stop offset="100%" stop-color="#0f1f1c"/></radialGradient><linearGradient id="c5p_vn_skG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ebd8bd"/><stop offset="100%" stop-color="#c8b191"/></linearGradient></defs><rect width="68" height="68" fill="url(#c5p_vn_bgG)"/><path d="M9 68 L16 45 Q34 39 52 45 L59 68 Z" fill="#e6e3da" stroke="#1b1815" stroke-width="1.6"/><path d="M26 44 L34 58 L42 44" fill="#25423b" stroke="#1b1815" stroke-width="1.2"/><circle cx="34" cy="13" r="8" fill="#1e1c1a" stroke="#100f0e" stroke-width="1.2"/><rect x="30" y="38" width="8" height="9" fill="#c8b191"/><ellipse cx="34" cy="27" rx="13.5" ry="16" fill="url(#c5p_vn_skG)" stroke="#1b1510" stroke-width="1.6"/><path d="M20 24 Q34 10 48 24 Q41 13 27 13 Z" fill="#201e1c"/><path d="M26 24.5 L31 25 M37 25 L42 24.5" stroke="#221c16" stroke-width="1.3" stroke-linecap="round"/><circle cx="29.5" cy="28" r="2" fill="#121110"/><circle cx="38.5" cy="28" r="2" fill="#121110"/><path d="M30 36 Q34 37.2 38 36" stroke="#6b4a40" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>',
    K: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c5p_vn_bgK" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#2a3e3b"/><stop offset="100%" stop-color="#101817"/></radialGradient><linearGradient id="c5p_vn_skK" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e8d6bc"/><stop offset="100%" stop-color="#c4ae8f"/></linearGradient></defs><rect width="68" height="68" fill="url(#c5p_vn_bgK)"/><path d="M11 68 L18 45 Q34 39 50 45 L57 68 Z" fill="#779690" stroke="#16211f" stroke-width="1.6"/><path d="M27 44 L34 55 L41 44" fill="#e2ddd0" stroke="#16211f" stroke-width="1.2"/><rect x="30" y="38" width="8" height="9" fill="#c4ae8f"/><ellipse cx="34" cy="27" rx="13" ry="16" fill="url(#c5p_vn_skK)" stroke="#1b1510" stroke-width="1.6"/><path d="M21 24 Q32 10 47 24 Q40 13 28 13 Z" fill="#181614"/><path d="M25.5 24 L31.5 25.5 M36.5 25.5 L42.5 24" stroke="#1f1914" stroke-width="1.5" stroke-linecap="round"/><circle cx="29.5" cy="28.5" r="2" fill="#121110"/><circle cx="38.5" cy="28.5" r="2" fill="#121110"/><path d="M30 37 Q34 35 38 37" stroke="#6b4a40" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>'
  };
  var vnQueue=[], vnIdx=0, vnDone=null, vnTimer=null, vnFull="", vnTyping=false;
  function stopType(){ clearInterval(vnTimer); vnTyping=false; $("chatBody").textContent = vnFull; }
  function showVnLine(i){ var l=vnQueue[i]; if(!l){ closeVn(); return; } $("chatAvatar").innerHTML=VN_PORTRAITS[l.avatar]||VN_PORTRAITS.A; $("chatSpeaker").textContent=l.speaker; $("chatRole").textContent=l.role||""; $("chatChoices").innerHTML=""; $("chatNext").style.display="inline-flex"; $("chatNext").textContent=i<vnQueue.length-1?"Tiếp tục ▸":"Đóng"; vnFull=l.text; $("chatBody").textContent=""; vnTyping=true; var k=0; clearInterval(vnTimer); vnTimer=setInterval(function(){ k+=2; $("chatBody").textContent=vnFull.slice(0,k); if(k>=vnFull.length) stopType(); }, 18); }
  function closeVn(){ clearInterval(vnTimer); vnTyping=false; $("chatOverlay").classList.remove("open"); var cb=vnDone; vnDone=null; vnQueue=[]; if(cb) cb(); }
  function playDialogue(k, cb){ var s=DIALOGUE_SCRIPTS[k]; if(!s){ if(cb) cb(); return; } vnQueue=s.lines; vnIdx=0; vnDone=cb||null; $("chatOverlay").classList.add("open"); showVnLine(0); }
  function advanceVn(){ if(!$("chatOverlay").classList.contains("open")) return; if(!vnQueue.length){ closeVn(); return; } if(vnTyping){ stopType(); return; } vnIdx++; if(vnIdx>=vnQueue.length) closeVn(); else { sndClick(); showVnLine(vnIdx); } }
  $("chatNext").addEventListener("click", advanceVn);
  $("chatBody").addEventListener("click", function(){ if(vnQueue.length) advanceVn(); });
  $("chatClose").addEventListener("click", closeVn);
  $("btnChat").addEventListener("click", function(){
    if(!S.started) return; sndClick(); vnQueue=[]; vnDone=null;
    $("chatAvatar").innerHTML=VN_PORTRAITS.A; $("chatSpeaker").textContent="Cuốn sổ bìa đen · Chương 5";
    $("chatRole").textContent="Nhà thuốc An Bình · Tiến độ "+solvedCount()+"/8 câu đố";
    $("chatBody").textContent="Manh mối đã ghi nhận và các đoạn hội thoại tại Nhà thuốc An Bình:"; $("chatNext").style.display="none";
    var box=$("chatChoices"); box.innerHTML="";
    var clues=["Sổ nhập kho: Lô 114 dùng nắp khía hình sao (lô 141 dùng nắp khía thẳng). Chuẩn 250g/lọ."];
    if(S.p52Done) clues.push("Cân tiểu ly: 1 lọ lô 114 chỉ nặng 203 gram (thiếu 47 gram).");
    if(S.p53Done) clues.push("Đáy giả lọ 203g (vặn ngược chiều): chứa danh sách thùng bị rút hàng.");
    if(S.p54Done) clues.push("Anh Khoa thừa nhận nhận phong bì để im lặng chuyện người công ty ký thay tên bà Ngọc.");
    if(S.p55Done) clues.push("Thử nghiệm 10 ml (Đã biết): thuốc còn lại là thuốc thật, chỉ bị rút bớt số lượng.");
    if(S.p56Done) clues.push("Hơ đèn cồn hiện chữ chìm: Lô đầu tiên lệch cân nhập vào nhà thuốc ngày 03 tháng 12.");
    if(S.p58Done) clues.push("Trang sổ số 5 (218 kg) + Bản in thử dính mực tím -> Nhà in Mực Tím, Quận 1.");
    var d=document.createElement("div"); d.className="vn-clues"; d.innerHTML=clues.map(function(c){return "<div>• "+c+"</div>";}).join(""); box.appendChild(d);
    [{k:"5.1",ok:S.talk51,l:"5.1 · Bà Ngọc ở quầy thuốc"},{k:"5.2",ok:S.talk52,l:"5.2 · Anh Khoa lộ sơ hở"},{k:"5.3",ok:S.talk53,l:"5.3 · Đối chất anh Khoa"},{k:"5.4",ok:S.talk54,l:"5.4 · Bà Ngọc trước két sắt"}].forEach(function(it){
      var b=document.createElement("button"); b.type="button"; b.className="chat-choice"; b.disabled=!it.ok; b.textContent=(it.ok?"▸ ":"🔒 ")+it.l; b.addEventListener("click",function(){ sndClick(); playDialogue(it.k); }); box.appendChild(b);
    });
    $("chatOverlay").classList.add("open");
  });

  function openModal(h){ $("closeCard").innerHTML=h; $("closeOverlay").classList.add("open"); $("closeCard").querySelectorAll("[data-close]").forEach(function(e){ e.addEventListener("click", closeModal); }); }
  function closeModal(){ $("closeOverlay").classList.remove("open"); }
  $("closeOverlay").addEventListener("click", function(e){ if(e.target===$("closeOverlay")) closeModal(); });

  function syncVisuals(){
    var ph = $("phoneRingTxt"); if(ph) ph.style.display = (S.p57Done && !S.p58Done) ? "block" : "none";
  }
  function goRoom(r, x){ S.room=r; ROOMS.forEach(function(id){ $("scene-"+id).classList.toggle("active", id===r); }); $("roomName").textContent=ROOM_NAMES[r]; $("roomTag").textContent=ROOM_NAMES[r]; playerX=x==null?50:x; playerY=93; targetX=playerX; targetY=93; isWalking=false; pendingAction=null; paintPlayer(); syncVisuals(); }

  /* ================= 8 CÂU ĐỐ CHƯƠNG 5 ================= */
  function openPuzzle51(){
    if(S.p51Done){ say("Đã chọn đúng các lọ thuộc lô 114 (nắp khía hình sao, có dấu quạ dưới đáy)."); return; }
    var svg51 =
      '<svg viewBox="0 0 280 210" style="width:100%;max-width:270px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<linearGradient id="c5p51_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#19332d"/><stop offset="100%" stop-color="#0e1d1a"/></linearGradient>' +
          '<linearGradient id="c5p51_btl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#663517"/><stop offset="38%" stop-color="#a86334"/><stop offset="72%" stop-color="#874a22"/><stop offset="100%" stop-color="#4c250e"/></linearGradient>' +
          '<linearGradient id="c5p51_brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3d894"/><stop offset="100%" stop-color="#8a6526"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="276" height="206" rx="8" fill="url(#c5p51_bg)" stroke="#2d544a" stroke-width="1.5"/>' +
        '<rect x="14" y="156" width="252" height="10" rx="2" fill="#4d3624" stroke="#18100a" stroke-width="1.5"/>' +
        /* Lọ A: nắp thẳng + nhãn mờ 141 + đáy trơn */
        '<g transform="translate(52,0)">' +
          '<ellipse cx="0" cy="156" rx="22" ry="4" fill="#000" opacity=".4"/>' +
          '<rect x="-18" y="84" width="36" height="71" rx="6" fill="url(#c5p51_btl)" stroke="#1b110a" stroke-width="1.8"/>' +
          '<rect x="-12" y="68" width="24" height="16" rx="2" fill="#c2b8a3" stroke="#1b110a" stroke-width="1.5"/>' +
          '<line x1="-6" y1="69" x2="-6" y2="83" stroke="#4f483d" stroke-width="1.2"/><line x1="0" y1="69" x2="0" y2="83" stroke="#4f483d" stroke-width="1.2"/><line x1="6" y1="69" x2="6" y2="83" stroke="#4f483d" stroke-width="1.2"/>' +
          '<rect x="-14" y="102" width="28" height="26" rx="1.5" fill="#e6dcc3" stroke="#5e4a32" stroke-width="1"/>' +
          '<text x="0" y="119" text-anchor="middle" fill="#4d3b27" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" opacity=".7">141</text>' +
          '<line x1="-12" y1="90" x2="-12" y2="146" stroke="#ffebd2" stroke-width="2" stroke-linecap="round" opacity=".55"/>' +
          '<circle cx="0" cy="40" r="14" fill="#132520" stroke="#7d8f8a" stroke-width="1.4"/>' +
          '<line x1="-8" y1="40" x2="8" y2="40" stroke="#d9d1bf" stroke-width="1.6"/>' +
          '<text x="0" y="185" text-anchor="middle" fill="#d9e3df" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700">Lọ A</text>' +
        '</g>' +
        /* Lọ B: nắp thẳng + bong nhãn + đáy xước */
        '<g transform="translate(140,0)">' +
          '<ellipse cx="0" cy="156" rx="22" ry="4" fill="#000" opacity=".4"/>' +
          '<rect x="-18" y="84" width="36" height="71" rx="6" fill="url(#c5p51_btl)" stroke="#1b110a" stroke-width="1.8"/>' +
          '<rect x="-12" y="68" width="24" height="16" rx="2" fill="#c2b8a3" stroke="#1b110a" stroke-width="1.5"/>' +
          '<line x1="-6" y1="69" x2="-6" y2="83" stroke="#4f483d" stroke-width="1.2"/><line x1="0" y1="69" x2="0" y2="83" stroke="#4f483d" stroke-width="1.2"/><line x1="6" y1="69" x2="6" y2="83" stroke="#4f483d" stroke-width="1.2"/>' +
          '<path d="M-13 106 L8 103 L5 123 L-13 125 Z" fill="#dfd5bc" opacity=".55"/>' +
          '<line x1="-12" y1="90" x2="-12" y2="146" stroke="#ffebd2" stroke-width="2" stroke-linecap="round" opacity=".55"/>' +
          '<circle cx="0" cy="40" r="14" fill="#132520" stroke="#7d8f8a" stroke-width="1.4"/>' +
          '<line x1="-8" y1="40" x2="8" y2="40" stroke="#d9d1bf" stroke-width="1.6"/>' +
          '<text x="0" y="185" text-anchor="middle" fill="#d9e3df" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700">Lọ B</text>' +
        '</g>' +
        /* Lọ C: nắp khía hình sao đồng + dấu quạ dưới đáy */
        '<g transform="translate(228,0)">' +
          '<ellipse cx="0" cy="156" rx="22" ry="4" fill="#000" opacity=".4"/>' +
          '<rect x="-18" y="84" width="36" height="71" rx="6" fill="url(#c5p51_btl)" stroke="#1b110a" stroke-width="1.8"/>' +
          '<rect x="-12" y="68" width="24" height="16" rx="2" fill="url(#c5p51_brass)" stroke="#1b110a" stroke-width="1.5"/>' +
          '<path d="M-13 108 L6 105 L10 119 L-12 122 Z" fill="#efe4c6" opacity=".45"/>' +
          '<line x1="-12" y1="90" x2="-12" y2="146" stroke="#ffebd2" stroke-width="2.2" stroke-linecap="round" opacity=".68"/>' +
          '<circle cx="0" cy="40" r="14" fill="#132520" stroke="#cfa95c" stroke-width="1.6"/>' +
          '<polygon points="0,30 3,37 10,40 3,43 0,50 -3,43 -10,40 -3,37" fill="#f3d894"/>' +
          '<text x="0" y="185" text-anchor="middle" fill="#f3d894" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800">Lọ C</text>' +
        '</g>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.1: Tìm lọ thuốc lô 114 bằng hình nắp</h2>' +
      '<p class="sub">Nhãn giấy đã bong, số 114 và 141 dễ nhầm. Sổ nhập kho ghi <b>lô 114 dùng nắp khía hình sao</b> (còn lô 141 nắp thẳng) và lọ của chú Bảo có <b>dấu quạ dưới đáy</b>.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Soi hình nắp &amp; vỏ lọ</span>' + svg51 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center;align-items:stretch">' +
          '<span class="puzzle-step-tag">Chọn đúng lọ lô 114</span>' +
          '<div class="vn-choices" id="p51Ch" style="max-height:none;margin:4px 0">' +
            '<button class="chat-choice" type="button" data-ok="0">Lọ A · Nhãn mờ "141" · Nắp khía thẳng · Đáy trơn</button>' +
            '<button class="chat-choice" type="button" data-ok="0">Lọ B · Bong nhãn · Nắp khía thẳng · Đáy có vết xước</button>' +
            '<button class="chat-choice" type="button" data-ok="1">Lọ C · Bong nhãn · Nắp khía hình sao ✦ · Đáy có dấu quạ khắc nhỏ</button>' +
          '</div>' +
          '<p id="p51Msg" class="sub">Chọn đúng lọ thuộc lô 114.</p>' +
        '</div>' +
      '</div>'
    );
    $("p51Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.ok === "1"){
          S.p51Done = true; tickClock(10); sndSolved();
          serverSolve(35, "nap hinh sao,dau qua", function(){ closeModal(); say("Chính xác! Nắp khía hình sao và dấu quạ khắc nhỏ dưới đáy. Mang 3 lọ lô 114 ra Cân tiểu ly kiểm tra!"); toast("Giải xong Câu 5.1"); });
        } else { sndWrong(); tickClock(5); $("p51Msg").textContent = "Đó là lọ lô 141 nắp khía thẳng (manh mối giả)! (+5 phút)"; }
      });
    });
  }

  function openPuzzle52(){
    if(S.p52Done){ say("Lọ nhẹ bất thường chỉ nặng 203 gram (thiếu 47 gram so với chuẩn 250g)."); return; }
    if(!S.p51Done){ say("Hãy kiểm tra Kệ thuốc tìm đúng lọ của lô 114 trước khi đặt lên cân tiểu ly."); return; }
    var w = {1:false, 2:false, 3:false};
    var svg52 =
      '<svg viewBox="0 0 260 205" style="width:100%;max-width:255px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<linearGradient id="c5p52_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#19332d"/><stop offset="100%" stop-color="#0e1d1a"/></linearGradient>' +
          '<linearGradient id="c5p52_brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f5dc99"/><stop offset="55%" stop-color="#cfa95c"/><stop offset="100%" stop-color="#7c5a22"/></linearGradient>' +
          '<linearGradient id="c5p52_btl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#683718"/><stop offset="40%" stop-color="#a86334"/><stop offset="100%" stop-color="#4d260f"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="256" height="201" rx="8" fill="url(#c5p52_bg)" stroke="#2d544a" stroke-width="1.5"/>' +
        '<ellipse cx="130" cy="182" rx="76" ry="8" fill="#000" opacity=".4"/>' +
        '<rect x="84" y="164" width="92" height="16" rx="4" fill="url(#c5p52_brass)" stroke="#1d140c" stroke-width="1.8"/>' +
        '<rect x="124" y="54" width="12" height="112" rx="3" fill="url(#c5p52_brass)" stroke="#1d140c" stroke-width="1.6"/>' +
        '<circle cx="130" cy="134" r="14" fill="#141a1d" stroke="#cfa95c" stroke-width="2"/>' +
        '<line id="c5p52Needle" x1="130" y1="134" x2="130" y2="123" stroke="#e04338" stroke-width="2.2" stroke-linecap="round"/>' +
        '<g id="c5p52Beam" style="transition:transform .35s ease;transform-origin:130px 64px">' +
          '<line x1="48" y1="64" x2="212" y2="64" stroke="url(#c5p52_brass)" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="130" cy="64" r="6" fill="#f5dc99" stroke="#1d140c" stroke-width="1.5"/>' +
          /* Đĩa trái: Quả cân chuẩn 250g */
          '<line x1="56" y1="66" x2="40" y2="122" stroke="#cfa95c" stroke-width="1.5"/><line x1="56" y1="66" x2="72" y2="122" stroke="#cfa95c" stroke-width="1.5"/>' +
          '<ellipse cx="56" cy="124" rx="26" ry="6" fill="url(#c5p52_brass)" stroke="#1d140c" stroke-width="1.5"/>' +
          '<rect x="44" y="98" width="24" height="23" rx="3" fill="#465159" stroke="#14181b" stroke-width="1.6"/>' +
          '<text x="56" y="114" text-anchor="middle" fill="#f3e6c8" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">250g</text>' +
          /* Đĩa phải: Lọ thuốc đang cân */
          '<line x1="204" y1="66" x2="188" y2="122" stroke="#cfa95c" stroke-width="1.5"/><line x1="204" y1="66" x2="220" y2="122" stroke="#cfa95c" stroke-width="1.5"/>' +
          '<ellipse cx="204" cy="124" rx="26" ry="6" fill="url(#c5p52_brass)" stroke="#1d140c" stroke-width="1.5"/>' +
          '<g id="c5p52Btl" opacity="0">' +
            '<rect x="192" y="82" width="24" height="39" rx="4" fill="url(#c5p52_btl)" stroke="#1b110a" stroke-width="1.6"/>' +
            '<rect x="196" y="74" width="16" height="8" rx="1.5" fill="url(#c5p52_brass)" stroke="#1b110a" stroke-width="1.2"/>' +
            '<line x1="196" y1="86" x2="196" y2="116" stroke="#ffebd2" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>' +
          '</g>' +
        '</g>' +
        '<text id="c5p52Read" x="130" y="30" text-anchor="middle" fill="#f3d997" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">0 g / 250 g</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.2: Cân tiểu ly 3 lọ lô 114</h2>' +
      '<p class="sub">Chuẩn sổ nhập kho là <b>250 gram</b> cả vỏ. Hãy cân lần lượt cả 3 lọ để so sánh:</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Cân tiểu ly đồng thau</span>' + svg52 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center;align-items:stretch">' +
          '<span class="puzzle-step-tag">Đặt từng lọ lên đĩa cân</span>' +
          '<div class="mg-row" style="margin:4px 0">' +
            '<button class="mg-pill" id="w1" type="button">Cân Lọ 1</button>' +
            '<button class="mg-pill" id="w2" type="button">Cân Lọ 2</button>' +
            '<button class="mg-pill" id="w3" type="button">Cân Lọ 3</button>' +
          '</div>' +
          '<div class="mg-box" id="p52Out" style="margin:4px 0;font-size:.84rem">Đĩa cân đang trống (0 g).</div>' +
          '<button class="btn" id="p52Pick" type="button" style="display:none;margin-top:6px">Giữ lại Lọ 3 (203 gram - thiếu 47g)</button>' +
        '</div>' +
      '</div>'
    );
    function showScale(grams, label){
      var beam = $("c5p52Beam"), btl = $("c5p52Btl"), read = $("c5p52Read"), ndl = $("c5p52Needle");
      if(btl) btl.setAttribute("opacity", "1");
      if(beam) beam.style.transform = grams < 250 ? "rotate(-11deg)" : "rotate(0deg)";
      if(ndl) ndl.setAttribute("x2", grams < 250 ? "121" : "130");
      if(read){ read.textContent = label + ": " + grams + " g"; read.setAttribute("fill", grams < 250 ? "#ff9e96" : "#7fd4a3"); }
    }
    function upd(){
      var lines=[];
      if(w[1]) lines.push("• Lọ 1: <b>250 gram</b> (đúng chuẩn)");
      if(w[2]) lines.push("• Lọ 2: <b>250 gram</b> (đúng chuẩn)");
      if(w[3]) lines.push('• Lọ 3: <b style="color:#f0b2ad">203 gram</b> (thiếu hẳn 47 gram!)');
      $("p52Out").innerHTML = lines.join("<br/>");
      if(w[1]&&w[2]&&w[3]) $("p52Pick").style.display="inline-block";
    }
    $("w1").addEventListener("click", function(){ sndClick(); w[1]=true; this.classList.add("ok"); showScale(250, "Lọ 1"); upd(); });
    $("w2").addEventListener("click", function(){ sndClick(); w[2]=true; this.classList.add("ok"); showScale(250, "Lọ 2"); upd(); });
    $("w3").addEventListener("click", function(){ sndPickup(); w[3]=true; this.classList.add("ok"); showScale(203, "Lọ 3"); upd(); });
    $("p52Pick").addEventListener("click", function(){
      S.p52Done=true; S.talk52=true; tickClock(10); sndSolved(); give("bottle");
      serverSolve(16, "203 gram", function(){ closeModal(); say("Lọ 3 chỉ có 203 gram, lắc lên còn nghe tiếng lạch cạch dưới đáy! Anh Khoa bỗng tỏ ra lúng túng..."); toast("Giải xong Câu 5.2 · Nhận Lọ thuốc 203g"); playDialogue("5.2"); });
    });
  }

  function openPuzzle53(){
    if(S.p53Done){ say("Đã mở đáy giả lọ 203g và lấy Cuộn giấy danh sách thùng bị rút."); return; }
    var svg53 =
      '<svg viewBox="0 0 220 190" style="width:100%;max-width:210px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<radialGradient id="c5p53_glass" cx="42%" cy="38%" r="60%"><stop offset="0%" stop-color="#b56c39"/><stop offset="65%" stop-color="#7c421d"/><stop offset="100%" stop-color="#3e1f0c"/></radialGradient>' +
          '<linearGradient id="c5p53_brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3d894"/><stop offset="100%" stop-color="#7c5a22"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="216" height="186" rx="8" fill="#132520" stroke="#2d544a" stroke-width="1.5"/>' +
        '<ellipse cx="110" cy="100" rx="64" ry="64" fill="#000" opacity=".36"/>' +
        '<g id="c5p53Base" style="transition:transform .28s ease;transform-origin:110px 96px">' +
          '<circle cx="110" cy="96" r="58" fill="url(#c5p53_glass)" stroke="#1b110a" stroke-width="2.4"/>' +
          '<circle cx="110" cy="96" r="46" fill="none" stroke="url(#c5p53_brass)" stroke-width="4" stroke-dasharray="8 5"/>' +
          '<circle cx="110" cy="96" r="36" fill="#542b12" stroke="#1b110a" stroke-width="1.8"/>' +
          /* Dấu quạ khắc nhỏ dưới đáy */
          '<path d="M96 98 Q104 86 112 94 Q120 84 126 94 Q118 98 112 104 Q104 102 96 98 Z" fill="#16100c" stroke="#cfa95c" stroke-width="1"/>' +
          '<circle cx="117" cy="91" r="1.4" fill="#f3d894"/>' +
        '</g>' +
        '<path d="M40 76 A74 74 0 0 1 70 34" fill="none" stroke="#f3d894" stroke-width="2" stroke-linecap="round" marker-end="none"/>' +
        '<polygon points="36,80 46,76 38,68" fill="#f3d894"/>' +
        '<text x="110" y="174" text-anchor="middle" fill="#d9e3df" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700">Đáy giả có vòng khía đồng</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.3: Mở đáy giả của lọ thuốc 203g</h2>' +
      '<p class="sub">Đáy lọ có vòng khía mảnh và dấu quạ khắc nhỏ. Vặn xuôi chiều kim đồng hồ thì vòng khía càng siết chặt hơn.</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Quan sát đáy lọ 203g</span>' + svg53 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center">' +
          '<span class="puzzle-step-tag">Chọn hướng vặn vòng khía</span>' +
          '<button class="btn ghost" id="p53CW" type="button" style="width:100%;margin-top:4px">↻ Vặn thuận chiều kim đồng hồ</button>' +
          '<button class="btn" id="p53CCW" type="button" style="width:100%;margin-top:6px">↺ Vặn ngược chiều kim đồng hồ</button>' +
          '<p id="p53Msg" class="sub" style="margin-top:8px">Thử hướng vặn để mở đáy giả.</p>' +
        '</div>' +
      '</div>'
    );
    $("p53CW").addEventListener("click", function(){
      sndWrong();
      var b = $("c5p53Base"); if(b){ b.style.transform = "rotate(12deg)"; setTimeout(function(){ if(b) b.style.transform = "rotate(0deg)"; }, 220); }
      $("p53Msg").textContent="Vặn xuôi chiều làm vòng khía càng chặt thêm! Thử chiều ngược lại.";
    });
    $("p53CCW").addEventListener("click", function(){
      var b = $("c5p53Base"); if(b) b.style.transform = "rotate(-45deg)";
      S.p53Done=true; tickClock(10); sndSolved(); give("scroll");
      serverSolve(36, "nguoc chieu", function(){ closeModal(); say("Đáy giả bật mở! Bên trong là Cuộn giấy ghi số hiệu các thùng bị rút hàng của lô 114. Giờ tới đối chất Anh Khoa!"); toast("Giải xong Câu 5.3 · Nhận Danh sách thùng"); });
    });
  }

  function openPuzzle54(){
    if(S.p54Done){ say("Anh Khoa đã thừa nhận nhận phong bì để im lặng chuyện ký thay."); return; }
    if(!S.p53Done){ say("Cần mở đáy giả lọ thuốc 203g lấy Cuộn giấy danh sách thùng trước khi đối chất anh Khoa."); return; }
    var e1=false, e2=false;
    var svg54 =
      '<svg viewBox="0 0 240 190" style="width:100%;max-width:235px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<linearGradient id="c5p54_pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3ead2"/><stop offset="100%" stop-color="#d2c29d"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="236" height="186" rx="8" fill="#132420" stroke="#2d544a" stroke-width="1.5"/>' +
        '<rect x="16" y="18" width="208" height="72" rx="4" fill="url(#c5p54_pg)" stroke="#1d140e" stroke-width="1.8"/>' +
        '<text x="26" y="36" fill="#2d4c44" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="800">SỔ NHẬP KHO · BÀ NGỌC</text>' +
        '<path d="M30 66 Q44 44 54 64 Q62 56 72 62 Q82 76 76 80 Q68 82 74 66 L108 62" fill="none" stroke="#1f3b66" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="158" y="68" fill="#5e4a32" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">218 kg</text>' +
        '<rect x="16" y="102" width="208" height="72" rx="4" fill="#e6dcc6" stroke="#8c2623" stroke-width="1.8"/>' +
        '<text x="26" y="120" fill="#8c2623" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="800">SỔ CÔNG TY · KÝ THAY?</text>' +
        '<path d="M30 148 L48 136 L60 150 L74 140 L94 152 L114 142" fill="none" stroke="#2a2420" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="158" y="150" fill="#8c2623" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">240 kg</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.4: Đối chất Anh Nguyễn Anh Khoa</h2>' +
      '<p class="sub">Khoa chối quanh rằng cô Ngọc nhờ ký thay. Đưa đủ <b>2 bằng chứng</b> để Khoa phải nhận tội:</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Đối chiếu chữ ký &amp; số cân</span>' + svg54 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center;align-items:stretch">' +
          '<span class="puzzle-step-tag">Trình 2 bằng chứng</span>' +
          '<div class="vn-choices" id="p54Ch" style="max-height:none;margin:4px 0">' +
            '<button class="chat-choice" type="button" data-e="s">1. Sổ nhập kho riêng có chữ ký mẫu của bà Ngọc (khác hẳn chữ ký trên sổ công ty)</button>' +
            '<button class="chat-choice" type="button" data-e="x">2. Lọ thuốc lô 141 nắp thẳng</button>' +
            '<button class="chat-choice" type="button" data-e="c">3. Cuộn giấy danh sách thùng bị rút hàng khớp đúng thùng Khoa ký nhận</button>' +
          '</div>' +
          '<p id="p54Msg" class="sub">Chọn 2 bằng chứng (0/2).</p>' +
        '</div>' +
      '</div>'
    );
    $("p54Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.e==="s"&&!e1){ e1=true; b.disabled=true; b.textContent="✓ "+b.textContent; sndPickup(); $("p54Msg").textContent="Khoa chống chế: 'Cô Ngọc bận nên nhờ tôi ký thay.' Cần thêm 1 bằng chứng nữa! (1/2)"; }
        else if(b.dataset.e==="c"&&!e2){ e2=true; b.disabled=true; b.textContent="✓ "+b.textContent; sndPickup(); $("p54Msg").textContent="Khoa tái mặt nhìn số hiệu thùng mình ký nhận... (1/2)"; }
        else if(b.dataset.e==="x"){ sndWrong(); tickClock(5); $("p54Msg").textContent="Lọ lô 141 không liên quan! (+5 phút)"; }
        if(e1 && e2){
          S.p54Done=true; S.khoLocked=true; S.talk53=true; tickClock(10); sndSolved(); renderClock();
          serverSolve(37, "so nhap kho,cuon giay", function(){
            closeModal();
            playDialogue("5.3", function(){
              toast("BIẾN CỐ: Long vừa gọi, Khoa khóa trái cửa kho! Vào Phòng pha chế làm câu 5.5 & 5.6.");
              say("Quản lý Long vừa gọi điện tới nhà thuốc, Khoa khóa trái cửa kho 10 phút! Hãy sang Phòng pha chế làm dung dịch thử 10 ml và hơ nhãn trên đèn cồn.");
            });
          });
        }
      });
    });
  }

  function openPuzzle55(){
    if(S.p55Done){ say("Dung dịch thử đổi màu xanh nhạt: thuốc còn lại là thuốc thật, chỉ bị rút bớt số lượng."); return; }
    if(!S.p54Done){ say("Hãy hoàn tất việc đối chất anh Khoa ở Quầy thuốc trước."); return; }
    var ml = 0, hold = false, steady = 0, tm = null;
    var svg55 =
      '<svg viewBox="0 0 210 215" style="width:100%;max-width:205px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<linearGradient id="c5p55_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#172e29"/><stop offset="100%" stop-color="#0d1b18"/></linearGradient>' +
          '<linearGradient id="c5p55_gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#d4f2f7" stop-opacity=".42"/><stop offset="35%" stop-color="#7eb3bf" stop-opacity=".16"/><stop offset="100%" stop-color="#e3f8fc" stop-opacity=".48"/></linearGradient>' +
          '<linearGradient id="c5p55_lq" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#3c8a9e"/><stop offset="50%" stop-color="#6cc2d4"/><stop offset="100%" stop-color="#2e6f80"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="206" height="211" rx="8" fill="url(#c5p55_bg)" stroke="#2d544a" stroke-width="1.5"/>' +
        /* Ống nhỏ giọt bóp cao su phía trên */
        '<ellipse cx="105" cy="24" rx="11" ry="13" fill="#8c2d29" stroke="#1b100e" stroke-width="1.6"/>' +
        '<rect x="99" y="34" width="12" height="24" rx="2" fill="#d9f0f5" opacity=".75" stroke="#18272b" stroke-width="1.3"/>' +
        '<polygon points="101,58 109,58 105,69" fill="#d9f0f5" opacity=".85"/>' +
        '<circle id="c5p55Dot" cx="105" cy="82" r="3.8" fill="#7fd4e6" opacity="0"/>' +
        /* Ống đong thủy tinh chia vạch 10 ml */
        '<ellipse cx="105" cy="196" rx="34" ry="5" fill="#000" opacity=".42"/>' +
        '<rect x="74" y="188" width="62" height="8" rx="3" fill="#7c9ea6" stroke="#152226" stroke-width="1.5"/>' +
        '<rect x="83" y="80" width="44" height="108" rx="4" fill="url(#c5p55_gl)" stroke="#cfeef5" stroke-width="1.8"/>' +
        '<rect id="c5p55Liq" x="85" y="186" width="40" height="0" rx="2" fill="url(#c5p55_lq)"/>' +
        /* Vùng vạch đỏ 10 ml (tương ứng 68% - 82% chiều cao ống) */
        '<rect x="85" y="99" width="40" height="15" fill="#e04338" opacity=".24"/>' +
        '<line x1="78" y1="106" x2="132" y2="106" stroke="#e04338" stroke-width="2.6" stroke-linecap="round"/>' +
        '<text x="142" y="110" fill="#ff9e96" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">10 ml</text>' +
        '<g stroke="#cfeef5" stroke-width="1.2" opacity=".75">' +
          '<line x1="85" y1="128" x2="97" y2="128"/><line x1="85" y1="148" x2="97" y2="148"/><line x1="85" y1="168" x2="97" y2="168"/>' +
        '</g>' +
        '<line x1="90" y1="86" x2="90" y2="182" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".5"/>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.5: Nhỏ giọt đúng vạch đỏ 10 ml (giữ 3 giây)</h2>' +
      '<p class="sub">Nhấn giữ nút <b>Bóp ống nhỏ giọt</b> cho mức dung dịch dâng tới đúng <b>vạch đỏ (10 ml)</b> rồi thả tay giữ yên 3 giây. Quá vạch sẽ phải pha lại!</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Ống đong chia vạch 10 ml</span>' + svg55 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center;align-items:stretch">' +
          '<span class="puzzle-step-tag">Điều chỉnh lượng thuốc thử</span>' +
          '<div class="gauge-wrap" style="margin:6px 0"><div class="gauge-zone"></div><div id="p55Fill" style="height:100%;width:0%;background:#5fa8b8;transition:width 60ms"></div></div>' +
          '<p id="p55Txt" class="sub">Mức dung dịch: 0.0 ml · Đích: 10.0 ml (vạch đỏ)</p>' +
          '<div class="mg-row" style="margin:8px 0 0"><button class="btn" id="p55Drop" type="button" style="margin-top:0">💧 Giữ để nhỏ giọt</button><button class="btn ghost" id="p55Reset" type="button" style="margin-top:0">Đổ bỏ pha lại</button></div>' +
        '</div>' +
      '</div>'
    );
    function syncTube(){
      var liq = $("c5p55Liq"), dot = $("c5p55Dot");
      var h = Math.max(0, Math.min(104, ml * 1.04));
      if(liq){ liq.setAttribute("y", String(186 - h)); liq.setAttribute("height", String(h)); }
      if(dot){ dot.setAttribute("opacity", hold ? "0.95" : "0"); dot.setAttribute("cy", String(78 + ((Date.now()/18) % 30))); }
    }
    var db = $("p55Drop");
    db.addEventListener("mousedown", function(){ hold=true; }); db.addEventListener("mouseup", function(){ hold=false; }); db.addEventListener("mouseleave", function(){ hold=false; });
    db.addEventListener("touchstart", function(e){ e.preventDefault(); hold=true; }, {passive:false}); db.addEventListener("touchend", function(){ hold=false; });
    $("p55Reset").addEventListener("click", function(){ sndClick(); ml=0; steady=0; $("p55Fill").style.width="0%"; syncTube(); $("p55Txt").textContent="Mức dung dịch: 0.0 ml · Đích: 10.0 ml (vạch đỏ)"; });
    tm = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(tm); return; }
      if(hold){ ml = Math.min(100, ml + 2.4); steady = 0; $("p55Fill").style.width = ml + "%"; }
      if(ml > 82){ hold=false; ml=0; steady=0; sndWrong(); $("p55Fill").style.width="0%"; syncTube(); $("p55Txt").textContent="Vượt quá vạch 10 ml làm hỏng mẫu thử! Nhỏ lại từ từ nhé."; return; }
      syncTube();
      if(!hold && ml >= 72 && ml <= 82){
        steady += 0.065;
        $("p55Txt").innerHTML = '<b style="color:#7fd4a3">Đúng vạch 10 ml! Giữ yên... ' + steady.toFixed(1) + ' / 3.0 giây</b>';
        if(steady >= 3.0){
          clearInterval(tm); S.p55Done=true; S.khoLocked=false; tickClock(10); sndSolved(); renderClock();
          serverSolve(38, "10ml,3s", function(){ closeModal(); say("Dung dịch chuyển màu xanh nhạt: thuốc thật chỉ bị rút số lượng! Bà Ngọc đã mở khóa cửa Kho thuốc phía sau."); toast("Giải xong Câu 5.5 · Mở cửa Kho thuốc"); });
        }
      } else {
        $("p55Txt").textContent = "Mức dung dịch: " + (ml/7.5).toFixed(1) + " ml (mục tiêu: vạch đỏ 10 ml)";
      }
    }, 65);
  }

  function openPuzzle56(){
    if(S.p56Done){ say("Chữ chìm trên nhãn thuốc đã rõ: Lô đầu tiên lệch cân nhập ngày 03 tháng 12."); return; }
    if(!S.p55Done){
      say("Cần hoàn thành Câu 5.5 (dung dịch thử 10 ml) để bà Ngọc cho vào kho thuốc phía sau, nơi có đèn cồn và nhãn thùng lô đầu.");
      toast("Cần Câu 5.5 trước!");
      return;
    }
    var dist = 90, heat = 0, tm = null;
    var svg56 =
      '<svg viewBox="0 0 220 210" style="width:100%;max-width:215px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<radialGradient id="c5p56_glow" cx="50%" cy="62%" r="48%"><stop offset="0%" stop-color="#ffd27a" stop-opacity=".46"/><stop offset="100%" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="c5p56_gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#d4f2f7" stop-opacity=".42"/><stop offset="50%" stop-color="#8cbdc9" stop-opacity=".22"/><stop offset="100%" stop-color="#e3f8fc" stop-opacity=".5"/></linearGradient>' +
          '<linearGradient id="c5p56_brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3d894"/><stop offset="100%" stop-color="#7c5a22"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="216" height="206" rx="8" fill="#132420" stroke="#2d544a" stroke-width="1.5"/>' +
        '<ellipse cx="110" cy="134" rx="82" ry="62" fill="url(#c5p56_glow)"/>' +
        /* Nhãn giấy hơ phía trên ngọn lửa (dịch chuyển theo dist) */
        '<g id="c5p56Paper" transform="translate(0, 0)">' +
          '<rect x="44" y="24" width="132" height="44" rx="3" fill="#efe4c6" stroke="#4f3a22" stroke-width="1.8"/>' +
          '<rect id="c5p56Scorch" x="48" y="28" width="124" height="36" rx="2" fill="#e04338" opacity="0"/>' +
          '<text id="c5p56Ink" x="110" y="51" text-anchor="middle" fill="#6b3c1b" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" opacity="0.06">NHẬP: 03 / 12</text>' +
        '</g>' +
        /* Ngọn lửa đèn cồn xanh-vàng */
        '<path d="M110 144 Q92 120 110 96 Q128 120 110 144 Z" fill="#ff9d2e" opacity=".92"/>' +
        '<path d="M110 143 Q99 126 110 108 Q121 126 110 143 Z" fill="#ffd966"/>' +
        '<path d="M110 142 Q104 132 110 122 Q116 132 110 142 Z" fill="#6ec6ff"/>' +
        /* Thân đèn cồn thủy tinh + cổ đồng */
        '<ellipse cx="110" cy="192" rx="38" ry="6" fill="#000" opacity=".42"/>' +
        '<rect x="100" y="142" width="20" height="10" rx="2" fill="url(#c5p56_brass)" stroke="#1d140c" stroke-width="1.4"/>' +
        '<path d="M78 190 L86 154 Q110 148 134 154 L142 190 Q110 196 78 190 Z" fill="url(#c5p56_gl)" stroke="#c7e2e8" stroke-width="1.8"/>' +
        '<path d="M82 188 L86 170 Q110 166 134 170 L138 188 Q110 193 82 188 Z" fill="#5da6bd" opacity=".48"/>' +
        '<line x1="90" y1="158" x2="87" y2="184" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".55"/>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.6: Hơ nhãn thùng thuốc trên đèn cồn</h2>' +
      '<p class="sub">Mặt sau nhãn viết bằng mực chìm. Giữ khoảng cách <b>an toàn (40% - 65%)</b> phía trên ngọn lửa đèn cồn để chữ hiện ra (sát quá dưới 25% giấy sẽ cháy!).</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Hơ mực chìm trên đèn cồn</span>' + svg56 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center;align-items:stretch">' +
          '<span class="puzzle-step-tag">Chỉnh độ cao tờ nhãn (40 - 65)</span>' +
          '<input class="freq-slider" id="p56Sl" type="range" min="10" max="100" value="90" />' +
          '<div class="gauge-wrap" style="margin:6px 0"><div id="p56Bar" style="height:100%;width:0%;background:#cfa95c;transition:width 80ms"></div></div>' +
          '<p id="p56Txt" class="sub">Khoảng cách: xa ngọn lửa (kéo thanh về khoảng giữa 40 - 65).</p>' +
        '</div>' +
      '</div>'
    );
    function syncLamp(){
      var pp = $("c5p56Paper"), ink = $("c5p56Ink"), sc = $("c5p56Scorch");
      var dy = Math.round((100 - dist) * 0.42);
      if(pp) pp.setAttribute("transform", "translate(0, " + dy + ")");
      if(ink) ink.setAttribute("opacity", String(0.06 + (heat/100)*0.94));
      if(sc) sc.setAttribute("opacity", dist < 25 ? "0.45" : "0");
    }
    $("p56Sl").addEventListener("input", function(){ dist = parseInt(this.value, 10); syncLamp(); });
    syncLamp();
    tm = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(tm); return; }
      if(dist < 25){ sndWrong(); tickClock(5); heat=0; dist=80; $("p56Sl").value="80"; $("p56Bar").style.width="0%"; syncLamp(); $("p56Txt").textContent="Sát lửa quá suýt cháy giấy (+5 phút)! Kéo thanh về khoảng giữa (40 - 65)."; }
      else if(dist >= 40 && dist <= 65){
        heat = Math.min(100, heat + 4);
        $("p56Bar").style.width = heat + "%";
        syncLamp();
        $("p56Txt").innerHTML = '<b style="color:#f5d88e">Đúng khoảng cách an toàn! Chữ chìm đang hiện: ' + Math.round(heat) + '%</b>';
        if(heat >= 100){
          clearInterval(tm); S.p56Done=true; tickClock(10); sndSolved();
          serverSolve(39, "03/12", function(){ closeModal(); say("Dòng chữ chìm hiện rõ: 'Lô đầu tiên lệch cân, nhập ngày 03 tháng 12'. Đã có manh mối mở két sắt 4 số trong Kho thuốc!"); toast("Giải xong Câu 5.6 · Ngày nhập: 03/12"); });
        }
      } else {
        syncLamp();
        $("p56Txt").textContent = "Hơi xa ngọn lửa (khoảng cách " + dist + "). Kéo về khoảng 40 - 65.";
      }
    }, 80);
  }

  /* Câu 5.7: Két sắt 4 số duy nhất cả game (xác thực hoàn toàn ở server!) */
  function openPuzzle57(){
    if(S.p57Done){ say("Két sắt đã mở! Bạn đã lấy Trang sổ số 5. Điện thoại trong kho đang reo!"); return; }
    if(!S.p56Done){ say("Cần hơ nhãn thùng trên Đèn cồn ở Phòng pha chế để biết ngày tháng nhập lô đầu tiên trước khi xoay mã két."); return; }
    var code = "", dialDeg = 0;
    var svg57 =
      '<svg viewBox="0 0 220 220" style="width:100%;max-width:210px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<linearGradient id="c5p57_steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3c464d"/><stop offset="50%" stop-color="#2a3136"/><stop offset="100%" stop-color="#171c1f"/></linearGradient>' +
          '<linearGradient id="c5p57_brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f5dc99"/><stop offset="50%" stop-color="#cfa95c"/><stop offset="100%" stop-color="#7c5a22"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="110" cy="210" rx="84" ry="7" fill="#000" opacity=".45"/>' +
        '<rect x="16" y="14" width="188" height="194" rx="10" fill="url(#c5p57_steel)" stroke="#0f1214" stroke-width="3"/>' +
        '<rect x="30" y="28" width="160" height="166" rx="5" fill="#232a2f" stroke="#5b6870" stroke-width="1.8"/>' +
        /* Đinh tán thép */
        '<g fill="#75848e" stroke="#111518" stroke-width="1">' +
          '<circle cx="24" cy="24" r="3"/><circle cx="196" cy="24" r="3"/>' +
          '<circle cx="24" cy="198" r="3"/><circle cx="196" cy="198" r="3"/>' +
          '<circle cx="24" cy="111" r="2.6"/><circle cx="196" cy="111" r="2.6"/>' +
        '</g>' +
        /* Khung cửa sổ mã 4 số đồng bộ với safeDisp */
        '<rect x="54" y="38" width="112" height="28" rx="4" fill="#0e1215" stroke="#cfa95c" stroke-width="1.5"/>' +
        '<text id="c5p57Code" x="110" y="57" text-anchor="middle" fill="#f5d88e" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" letter-spacing="4">----</text>' +
        /* Núm xoay đồng thau */
        '<polygon points="110,74 105,83 115,83" fill="#e04338"/>' +
        '<g id="c5p57Dial" style="transition:transform .2s ease;transform-origin:110px 128px">' +
          '<circle cx="110" cy="128" r="40" fill="#15191d" stroke="url(#c5p57_brass)" stroke-width="3.5"/>' +
          '<circle cx="110" cy="128" r="29" fill="#21272c" stroke="#876931" stroke-width="1.6" stroke-dasharray="4 5"/>' +
          '<line x1="110" y1="90" x2="110" y2="102" stroke="#f5dc99" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="110" cy="128" r="12" fill="url(#c5p57_brass)" stroke="#1b140c" stroke-width="1.6"/>' +
        '</g>' +
        /* Tay gạt thép-đồng bên phải */
        '<rect x="166" y="106" width="12" height="44" rx="5" fill="url(#c5p57_brass)" stroke="#1b140c" stroke-width="1.5"/>' +
        '<text x="110" y="185" text-anchor="middle" fill="#a8b5bd" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">KÉT AN BÌNH · 4 SỐ</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.7: Két sắt 4 số nhà thuốc An Bình</h2>' +
      '<p class="sub">Mã két gồm 4 số suy từ <b>ngày và tháng nhập lô hàng đầu tiên bị lệch cân</b> (câu đố nhập mã 4 số duy nhất cả game).</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane"><span class="puzzle-step-tag">Cửa két thép đinh tán</span>' + svg57 + '</div>' +
        '<div class="puzzle-pane" style="justify-content:center">' +
          '<div class="safe-display" id="safeDisp" style="margin:0 auto 6px;width:100%;max-width:210px;padding:6px 0;min-height:46px;font-size:1.7rem">----</div>' +
          '<div class="pad" id="safePad" style="margin-top:2px;gap:6px">' +
            '1,2,3,4,5,6,7,8,9,Xóa,0,Mở'.split(",").map(function(k){ return '<button type="button" data-k="'+k+'" style="height:40px">'+k+'</button>'; }).join("") +
          '</div>' +
          '<p id="safeMsg" class="sub" style="margin-top:6px">Nhập đủ 4 số rồi bấm Mở.</p>' +
        '</div>' +
      '</div>'
    );
    function upd(){
      var txt = (code + "----").slice(0,4);
      $("safeDisp").textContent = txt;
      var cSvg = $("c5p57Code"); if(cSvg) cSvg.textContent = txt;
      var dl = $("c5p57Dial"); if(dl) dl.style.transform = "rotate(" + dialDeg + "deg)";
    }
    $("safePad").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        var k = b.dataset.k; sndClick();
        if(k === "Xóa"){ code = code.slice(0,-1); dialDeg -= 36; upd(); return; }
        if(k === "Mở"){
          if(code.length < 4){ $("safeMsg").textContent="Cần nhập đủ 4 chữ số!"; return; }
          serverSolve(15, code, function(){
            S.p57Done=true; tickClock(10); sndSolved(); give("page5"); syncVisuals();
            closeModal(); say("Cánh két bật mở! Bên trong là Trang sổ số 5 và bản in thử dính mực tím. Đột nhiên ĐIỆN THOẠI TRONG KHO REO VANG!");
            toast("Giải xong Câu 5.7 · Điện thoại kho đang reo!");
          }, function(){
            sndWrong(); tickClock(5); code=""; dialDeg = 0; upd();
            $("safeMsg").textContent = "Mã két không đúng! Xem lại ngày và tháng ở Câu 5.6 (+5 phút).";
          });
          return;
        }
        if(code.length < 4){ code += k; dialDeg += 36; upd(); }
      });
    });
  }

  function openPuzzle58(){
    if(S.p58Done){ say("Quản lý Long đã cúp máy và không quay lại nhà thuốc sáng nay nữa."); return; }
    if(S.nhanhPhu && !S.overtimeDone){
      openModal('<button class="close-x" type="button" data-close>✕</button><h2>Nhánh phụ · Xe giao hàng sáng 07:10</h2><p>Xe giao hàng buổi sáng đã tới! An phụ bà Ngọc kiểm kê xong lô mới rồi quay lại xử lý cuộc gọi.</p><button class="btn" id="btnKiemKe" type="button">Hoàn tất kiểm kê cùng bà Ngọc</button>');
      $("btnKiemKe").addEventListener("click", function(){ S.overtimeDone=true; S.clockMin=440; renderClock(); closeModal(); openPuzzle58(); });
      return;
    }
    if(!S.p57Done){ say("Điện thoại trong kho đang im lặng."); return; }
    var svg58 =
      '<svg viewBox="0 0 220 155" style="width:100%;max-width:210px;height:auto;display:block;margin:0 auto">' +
        '<defs>' +
          '<linearGradient id="c5p58_ph" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2d3338"/><stop offset="100%" stop-color="#14171a"/></linearGradient>' +
        '</defs>' +
        '<rect x="2" y="2" width="216" height="151" rx="8" fill="#13211e" stroke="#2d544a" stroke-width="1.5"/>' +
        '<ellipse cx="110" cy="134" rx="58" ry="7" fill="#000" opacity=".42"/>' +
        '<path d="M68 130 L78 86 Q110 76 142 86 L152 130 Z" fill="url(#c5p58_ph)" stroke="#0d0f11" stroke-width="2.2"/>' +
        '<circle cx="110" cy="108" r="18" fill="#101316" stroke="#cfa95c" stroke-width="2"/>' +
        '<circle cx="110" cy="108" r="6" fill="#cfa95c"/>' +
        '<path d="M58 76 Q110 50 162 76" stroke="#111417" stroke-width="13" stroke-linecap="round" fill="none"/>' +
        '<path d="M62 73 Q110 52 158 73" stroke="#454e57" stroke-width="2" stroke-linecap="round" fill="none" opacity=".6"/>' +
        '<path d="M44 58 Q36 42 50 30 M176 58 Q184 42 170 30" stroke="#e04338" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
        '<path d="M34 62 Q24 40 42 22 M186 62 Q196 40 178 22" stroke="#ff9e96" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".7"/>' +
        '<text x="110" y="26" text-anchor="middle" fill="#ff9e96" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="800">ĐƯỜNG DÂY TỪ QUẢN LÝ LONG</text>' +
      '</svg>';
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 5.8: Cuộc gọi bất ngờ của Quản lý Long</h2>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Điện thoại kho thuốc</span>' + svg58 +
          '<div class="mg-box" style="margin:4px 0 0;font-size:.82rem"><b>Quản lý Long:</b> "Ai nghe máy đó? Két sắt nhà thuốc có còn giữ giấy tờ gì của thằng Bảo không?"</div>' +
        '</div>' +
        '<div class="puzzle-pane" style="justify-content:center;align-items:stretch">' +
          '<span class="puzzle-step-tag">Chọn câu trả lời an toàn</span>' +
          '<div class="vn-choices" id="p58Ch" style="max-height:none;margin:4px 0">' +
            '<button class="chat-choice" type="button" data-ok="0">1. "Két trống trơn rồi anh Long ơi, không có giấy tờ nào của ông Bảo đâu."</button>' +
            '<button class="chat-choice" type="button" data-ok="1">2. "Dạ tôi là nhân viên giao hàng tới giao lô buổi sáng, cô Ngọc đang bận kiểm thùng, tôi không biết két nào hết."</button>' +
            '<button class="chat-choice" type="button" data-ok="0">3. "Chú Bảo giao hết cho công an rồi, anh đừng hỏi nữa."</button>' +
          '</div>' +
          '<p id="p58Msg" class="sub">Chọn sai Long sẽ sinh nghi (+15 phút).</p>' +
        '</div>' +
      '</div>'
    );
    $("p58Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.ok === "1"){
          S.p58Done=true; S.talk54=true; tickClock(10); sndSolved(); give("purpleprint"); syncVisuals();
          serverSolve(40, "nhan vien giao hang", function(){
            closeModal(); playDialogue("5.4", function(){
              S.ended = true;
              var secs = Math.max(1, Math.floor((Date.now() - S.startTime)/1000));
              $("endTime").textContent = Math.floor(secs/60) + ":" + (secs%60<10?"0":"") + (secs%60);
              $("endHints").textContent = String(S.hintsUsed);
              $("endOverlay").classList.add("open");
              qdSave(true);
            });
          });
        } else { sndWrong(); tickClock(15); $("p58Msg").textContent="Long sinh nghi vì câu trả lời lộ liễu! Hãy giả làm nhân viên giao hàng bình thường (+15 phút)."; }
      });
    });
  }

  var ACTIONS = {
    medShelf: function(){ openPuzzle51(); },
    scaleCounter: function(){
      if(!S.p52Done) openPuzzle52();
      else if(!S.p53Done) openPuzzle53();
      else say("Cân tiểu ly và Sổ nhập kho trên quầy thuốc của bà Ngọc.");
    },
    npcKhoa: function(){ openPuzzle54(); },
    doorToLab: function(){ if(!S.p54Done){ say("Hãy giải quyết xong việc kiểm tra lọ thuốc và đối chất anh Khoa ở Quầy thuốc trước."); return; } sndClick(); goRoom("B", 14); say("Phòng pha chế sáng sớm, trên bàn có ống nhỏ giọt 10 ml và đèn cồn."); },
    backToPharmacy: function(){ if(S.khoLocked){ toast("Cửa bị khóa tạm thời trong 10 phút! Làm xong Câu 5.5 ở Phòng pha chế bà Ngọc sẽ mở cửa."); return; } sndClick(); goRoom("A", 86); say("Quay lại Quầy thuốc."); },
    dropperBench: function(){ openPuzzle55(); },
    alcoholLamp: function(){ openPuzzle56(); },
    doorToStorage: function(){ if(S.khoLocked || !S.p55Done){ toast("Cửa Kho thuốc đang khóa! Làm xong dung dịch thử 10 ml (Câu 5.5) bà Ngọc sẽ mở khóa."); return; } sndClick(); goRoom("C", 14); say("Kho thuốc phía sau: thùng hàng lô 114, két sắt 4 số và điện thoại bàn."); },
    backToLab: function(){ sndClick(); goRoom("B", 86); say("Quay lại Phòng pha chế."); },
    safeBox: function(){ openPuzzle57(); },
    khoPhone: function(){ openPuzzle58(); }
  };

  function setupHotspots(){
    document.querySelectorAll(".hotspot").forEach(function(el){ el.addEventListener("click", function(e){ e.stopPropagation(); if(!S.started||anyModalOpen()) return; var a=ACTIONS[el.dataset.act]; if(!a) return; showRingFor(el); walkTo(parseFloat(el.style.left)+parseFloat(el.style.width)/2, 93, a); }); });
    shellEl.addEventListener("click", function(e){ if(!S.started||anyModalOpen()||e.target.closest(".hotspot,.nav-arrow,.vn-overlay")) return; var r=shellEl.getBoundingClientRect(); var x=((e.clientX-r.left)/r.width)*100, y=Math.max(84,Math.min(97,((e.clientY-r.top)/r.height)*100)); showMarker(x,y); walkTo(x,y); });
    $("navLeft").addEventListener("click", function(){ if(!S.started||anyModalOpen()) return; if(S.room==="B") walkTo(6,93,ACTIONS.backToPharmacy); else if(S.room==="C") walkTo(6,93,ACTIONS.backToLab); });
    $("navRight").addEventListener("click", function(){ if(!S.started||anyModalOpen()) return; if(S.room==="A") walkTo(88,93,ACTIONS.doorToLab); else if(S.room==="B") walkTo(90,93,ACTIONS.doorToStorage); });
    window.addEventListener("keydown", function(e){
      if(e.key==="Escape"){ if($("chatOverlay").classList.contains("open")) closeVn(); else if($("closeOverlay").classList.contains("open")) closeModal(); return; }
      if($("chatOverlay").classList.contains("open") && ["e","E"," ","Enter"].indexOf(e.key)>=0){ e.preventDefault(); advanceVn(); return; }
      if(!S.started||anyModalOpen()) return;
      if(e.key==="ArrowLeft"||e.key==="a"||e.key==="A") keyDir=-1; else if(e.key==="ArrowRight"||e.key==="d"||e.key==="D") keyDir=1;
      else if(e.key==="e"||e.key==="E"){ var b=null,bd=16; document.querySelectorAll("#scene-"+S.room+" .hotspot").forEach(function(h){ var d=Math.abs(parseFloat(h.style.left)+parseFloat(h.style.width)/2-playerX); if(d<bd){bd=d;b=h;} }); if(b) b.click(); }
    });
    window.addEventListener("keyup", function(e){ if(["ArrowLeft","a","A","ArrowRight","d","D"].indexOf(e.key)>=0) keyDir=0; });
  }

  /* Gợi ý do ux-common.js quản lý; chương chỉ cung cấp nội dung. */
  window.QD_CHAPTER_HINT = function(){
    if(!S.started) return "";
    return !S.p51Done ? "Câu 5.1: Chạm Kệ thuốc, chọn Lọ C (nắp khía hình sao ✦ và có dấu quạ khắc dưới đáy)."
      : !S.p52Done ? "Câu 5.2: Chạm Cân tiểu ly, cân cả 3 lọ rồi giữ Lọ 3 nặng 203 gram."
      : !S.p53Done ? "Câu 5.3: Chạm lại Cân tiểu ly/quầy, vặn ngược chiều kim đồng hồ để mở đáy giả lọ thuốc."
      : !S.p54Done ? "Câu 5.4: Chạm Anh Khoa, đưa 2 bằng chứng: Sổ nhập kho chữ ký mẫu bà Ngọc + Cuộn giấy danh sách thùng."
      : !S.p55Done ? "Câu 5.5: Vào Phòng pha chế, nhỏ giọt dừng đúng vạch đỏ 10 ml và giữ yên 3 giây."
      : !S.p56Done ? "Câu 5.6: Chạm Đèn cồn, giữ thanh khoảng cách ở vùng giữa (40 - 65) để hiện chữ chìm ngày 03 tháng 12."
      : !S.p57Done ? "Câu 5.7: Vào Kho thuốc, nhập 4 chữ số ngày và tháng nhập lô đầu tiên từ Câu 5.6 (DDMM)."
      : "Câu 5.8: Chạm Điện thoại đang reo, chọn phương án giả làm nhân viên giao hàng buổi sáng.";
  };
  window.QD_ON_HINT_USED = function(n){ S.hintsUsed = n; };
  $("btnSound").addEventListener("click", function(){ S.sound=!S.sound; $("soundLabel").textContent=S.sound?"Âm thanh: bật":"Âm thanh: tắt"; });
  $("btnRestart").addEventListener("click", function(){ location.reload(); });
  $("btnAgain").addEventListener("click", function(){ location.reload(); });
  $("btnStart").addEventListener("click", function(){
    S.started=true; S.talk51=true; if(!S.startTime) S.startTime=Date.now();
    $("introOverlay").classList.remove("open"); ac(); sndClick();
    give("medlabel", true); paintPlayer(); renderClock(); updateObjective();
    playDialogue("5.1");
  });

  var CAU_DO_FLAGS = { 35:"p51Done", 16:"p52Done", 36:"p53Done", 37:"p54Done", 38:"p55Done", 39:"p56Done", 15:"p57Done", 40:"p58Done" };
  function errText(err, viec){
    return err && err.status === 401 ? "Cần đăng nhập để " + viec + "." : viec.charAt(0).toUpperCase() + viec.slice(1) + " thất bại: " + ((err && err.message) || "lỗi kết nối");
  }
  function qdSave(done){
    var body = { ma_chuong:5, ma_phong_hien_tai:ROOM_TO_MA_PHONG[S.room], thoi_gian_choi:Math.floor((S.started?Date.now()-S.startTime:0)/1000), so_goi_y_da_dung:S.hintsUsed, da_hoan_thanh:!!done, cau_do_da_giai:Object.keys(CAU_DO_FLAGS).filter(function(m){ return S[CAU_DO_FLAGS[m]]; }).map(Number) };
    if(maLuu) body.ma_luu = maLuu;
    QD.saveGame(body).then(function(r){ if(r&&r.data&&r.data.ma_luu) maLuu=r.data.ma_luu; if(window.QD_UX_SAVE_EXTRA) QD_UX_SAVE_EXTRA(maLuu,{clockMin:S.clockMin,khoLocked:S.khoLocked,nhanhPhu:S.nhanhPhu,overtimeDone:S.overtimeDone,inv:inv.slice()}); toast(done?"Đã lưu: Chương 5 hoàn thành.":"Đã lưu tiến trình Chương 5."); qdRefreshServerInv(); if(done) QD.api("leaderboard",{method:"POST",body:{ma_chuong:5,ma_luu:maLuu}}).catch(function(){}); }, function(err){ toast(errText(err, "lưu game")); });
  }
  function qdLoad(){
    QD.loadGame(5).then(function(res){
      var d=(res&&res.data)||{}; if(d.ma_chuong!==5){ toast("Chưa có bản lưu Chương 5."); return; }
      maLuu=d.ma_luu; Object.keys(CAU_DO_FLAGS).forEach(function(m){ S[CAU_DO_FLAGS[m]]=false; });
      S.hintsUsed = d.so_goi_y_da_dung || 0; window.QD_HINTS_USED_BASE = S.hintsUsed;
      (d.tien_do_cau_do||[]).forEach(function(t){ if(t.da_hoan_thanh&&CAU_DO_FLAGS[t.ma_cau_do]) S[CAU_DO_FLAGS[t.ma_cau_do]]=true; });
      S.talk51=true; S.talk52=S.p52Done; S.talk53=S.p54Done; S.talk54=S.p58Done; S.khoLocked=S.p54Done&&!S.p55Done;
      var ex = window.QD_UX_LOAD_EXTRA ? QD_UX_LOAD_EXTRA(maLuu) : null;
      if(ex){
        if(typeof ex.clockMin === "number") S.clockMin = ex.clockMin;
        if(typeof ex.khoLocked === "boolean") S.khoLocked = ex.khoLocked;
        if(typeof ex.nhanhPhu === "boolean") S.nhanhPhu = ex.nhanhPhu;
        if(typeof ex.overtimeDone === "boolean") S.overtimeDone = ex.overtimeDone;
      }
      S.ended = !!d.da_hoan_thanh; S.started=true; S.startTime=Date.now()-(d.thoi_gian_choi||0)*1000; $("introOverlay").classList.remove("open");
      inv=["medlabel"]; if(S.p52Done) inv.push("bottle"); if(S.p53Done) inv.push("scroll"); if(S.p57Done) inv.push("page5"); if(S.p58Done) inv.push("purpleprint");
      if(ex && Array.isArray(ex.inv)) ex.inv.forEach(function(id){ if(ITEM_NAMES[id] && !has(id)) inv.push(id); });
      renderInv(); renderClock(); goRoom(MA_PHONG_TO_ROOM[d.ma_phong_hien_tai]||"A",45); updateObjective(); toast("Đã tải bản lưu Chương 5.");
    }).catch(function(err){ toast(err && err.status === 404 && /ban luu/i.test(err.message || "") ? "Chưa có bản lưu Chương 5 trên máy chủ." : errText(err, "tải game")); });
  }
  function qdRefreshServerInv(){
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){ $("gameUser").textContent="Chưa đăng nhập: cần đăng nhập để tiếp tục Chương 5."; $("serverInv").textContent="Chưa đăng nhập: túi đồ máy chủ chưa đồng bộ."; return; }
    QD.getInventory().then(function(res){ $("gameUser").textContent="Đã đăng nhập, lưu được lên máy chủ."; var items=(res&&res.data)||[]; $("serverInv").textContent=items.length?"Túi đồ máy chủ ("+items.length+" loại): "+items.map(function(i){return i.ten_vat_pham;}).join(", "):"Túi đồ máy chủ: trống."; }, function(){ $("gameUser").textContent="Chưa đăng nhập (chơi khách)."; $("serverInv").textContent="Chưa đăng nhập: túi đồ máy chủ chưa đồng bộ."; });
  }
  window.QD_SNAPSHOT = function(){ if(!S.started) return null; return { chap:5, state:Object.assign({}, S, { elapsedMs: Date.now() - S.startTime }), inv:inv.slice(), maLuu:maLuu, roomName:ROOM_NAMES[S.room]||"Quầy thuốc", progress:($("objectiveText")?$("objectiveText").textContent:""), savedAt:Date.now() }; };
  window.QD_RESTORE = function(snap){ if(!snap||!snap.state) return false; Object.assign(S, snap.state); S.started=true; S.startTime=Date.now()-(snap.state.elapsedMs||0); window.QD_HINTS_USED_BASE=S.hintsUsed||0; inv=Array.isArray(snap.inv)?snap.inv.slice():[]; if(snap.maLuu) maLuu=snap.maLuu; selected=null; $("introOverlay").classList.remove("open"); renderInv(); renderClock(); goRoom(S.room||"A",45); updateObjective(); return true; };
  window.QD_SERVER_SAVE = function(){ if(S.started) qdSave(false); else toast("Hãy bắt đầu chơi trước khi lưu."); };
  window.QD_SERVER_LOAD = qdLoad;
  setupHotspots(); qdRefreshServerInv(); renderInv();
})();
