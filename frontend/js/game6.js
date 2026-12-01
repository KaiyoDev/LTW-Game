/* game6.js: Chương 6 "Nhà in Mực Tím trong đêm cuối" (Chương cuối), chuẩn 100% docs/00-cot-truyen.md.
   4 phòng: Phòng biên tập (A), Xưởng in (B), Kho giấy (C), Gác lưu trữ (D).
   Đầy đủ 8/8 câu đố (6.1 -> 6.8), 4 đoạn thoại, biến cố Long tới sớm 08:20, đoàn tụ chú Bảo & kết thúc game. */
(function(){
  "use strict";

  var ICONS = {
    purpleprint: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c6p_ic_pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f2ead6"/><stop offset="100%" stop-color="#d4c7ac"/></linearGradient><radialGradient id="c6p_ic_ink" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7c47a3" stop-opacity=".85"/><stop offset="100%" stop-color="#452161" stop-opacity=".2"/></radialGradient></defs><rect x="9" y="5" width="30" height="38" rx="3" fill="url(#c6p_ic_pp)" stroke="#1d140e" stroke-width="2"/><line x1="14" y1="13" x2="34" y2="13" stroke="#522c6e" stroke-width="1.8" stroke-linecap="round"/><line x1="14" y1="19" x2="29" y2="19" stroke="#522c6e" stroke-width="1.4" stroke-linecap="round"/><circle cx="25" cy="29" r="9" fill="url(#c6p_ic_ink)"/><circle cx="24" cy="29" r="4.5" fill="#522c6e" opacity=".7"/></svg>',
    filekey: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c6p_ic_br" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d58c"/><stop offset="100%" stop-color="#966f2c"/></linearGradient></defs><circle cx="15" cy="16" r="8.5" fill="none" stroke="#1d140e" stroke-width="5.2"/><circle cx="15" cy="16" r="8.5" fill="none" stroke="url(#c6p_ic_br)" stroke-width="3.2"/><line x1="21.5" y1="22.5" x2="39" y2="40" stroke="#1d140e" stroke-width="5.4" stroke-linecap="round"/><line x1="21.5" y1="22.5" x2="39" y2="40" stroke="url(#c6p_ic_br)" stroke-width="3.2" stroke-linecap="round"/><line x1="33" y1="34" x2="39" y2="28" stroke="url(#c6p_ic_br)" stroke-width="3" stroke-linecap="round"/><line x1="29" y1="30" x2="34" y2="25" stroke="url(#c6p_ic_br)" stroke-width="2.6" stroke-linecap="round"/></svg>',
    zinc218: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c6p_ic_zn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b8c2cc"/><stop offset="55%" stop-color="#838e99"/><stop offset="100%" stop-color="#535c66"/></linearGradient></defs><rect x="6" y="10" width="36" height="28" rx="3" fill="url(#c6p_ic_zn)" stroke="#cfa95c" stroke-width="2.2"/><rect x="9" y="13" width="30" height="22" rx="1.5" fill="none" stroke="#1d2228" stroke-width="1" opacity=".55"/><text x="24" y="28" text-anchor="middle" fill="#14181c" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">218</text></svg>',
    copy5: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c6p_ic_c5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7f2fc"/><stop offset="100%" stop-color="#ded2eb"/></linearGradient></defs><rect x="9" y="5" width="30" height="38" rx="2.5" fill="url(#c6p_ic_c5)" stroke="#522c6e" stroke-width="2.2"/><line x1="14" y1="13" x2="34" y2="13" stroke="#522c6e" stroke-width="1.5"/><text x="24" y="28" text-anchor="middle" fill="#3a1c52" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">SAO 5</text><line x1="14" y1="35" x2="30" y2="35" stroke="#7c47a3" stroke-width="1.4"/></svg>',
    page6: '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="c6p_ic_p6" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2ead4"/><stop offset="100%" stop-color="#d6c7a5"/></linearGradient></defs><rect x="9" y="5" width="30" height="38" rx="2.5" fill="url(#c6p_ic_p6)" stroke="#8a6d3b" stroke-width="2.2"/><line x1="14" y1="13" x2="34" y2="13" stroke="#4a3926" stroke-width="1.5"/><line x1="14" y1="19" x2="31" y2="19" stroke="#4a3926" stroke-width="1.4"/><line x1="14" y1="25" x2="26" y2="25" stroke="#4a3926" stroke-width="1.4"/><circle cx="30" cy="33" r="5" fill="#17181c"/><text x="17" y="36" fill="#7d2220" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">T6</text></svg>'
  };
  var ITEM_NAMES = { purpleprint:"Bản in mực tím", filekey:"Chìa tủ hồ sơ", zinc218:"Bản kẽm 218kg", copy5:"Bản sao Trang 5", page6:"Trang sổ số 6" };
  var ITEM_DESC = {
    purpleprint: "Bản in thử dính mực tím từ két nhà thuốc An Bình, kèm cuốn sổ bìa đen có dấu quạ.",
    filekey: "Chìa khóa tủ hồ sơ phòng biên tập sau khi ghép xong 4 dải bản thảo.",
    zinc218: "Bản kẽm thật in con số 218 kg chuyến 18/02, mặt sau có dấu khắc nhỏ của ông Mực.",
    copy5: "Bản in sao rõ nét của Trang sổ số 5 vừa in xong để giao cho công an đối chiếu.",
    page6: "Trang sổ số 6 gốc (25/02: sổ 240 kg, cân thật 214 kg), tổng lệch cả 6 chuyến là 116 kg."
  };
  var VAT_PHAM_IDS = { purpleprint:27, filekey:28, zinc218:29, copy5:30, page6:7 };
  var ROOMS = ["A","B","C","D"];
  var ROOM_NAMES = { A:"Phòng biên tập", B:"Xưởng in", C:"Kho giấy", D:"Gác lưu trữ" };
  var ROOM_TO_MA_PHONG = { A:17, B:18, C:19, D:20 };
  var MA_PHONG_TO_ROOM = { 17:"A", 18:"B", 19:"C", 20:"D" };

  var DIALOGUE_SCRIPTS = {
    "6.1": {
      lines: [
        { avatar:"S", speaker:"Bà Lê Thanh Sương", role:"Biên tập viên · Bạn học cũ chú Bảo (07:30)", text:"Tôi là Sương. Bảo nó viết thư tay cho tôi từ tháng 02, chỉ một câu: khi nào An tìm đủ năm trang thì tới nhà in Mực Tím, mang theo đủ tuần của nó." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Con mang theo năm trang sổ, từ nhà trọ tới nhà thuốc. Còn trang thứ sáu và chú con, theo lời ông Mực, đều ở trong nhà in này." },
        { avatar:"S", speaker:"Bà Lê Thanh Sương", role:"Biên tập viên", text:"Tôi đã hẹn công an 09 giờ. Trước giờ đó, cô cháu mình phải in xong bản sao của Trang sổ số 5, vì đó là trang duy nhất có bản kẽm thật trong xưởng, còn sáu trang gốc thì An giữ bên mình." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Vậy mình in trước, rồi mới lên gác. Ông Mực đâu rồi cô?" },
        { avatar:"S", speaker:"Bà Lê Thanh Sương", role:"Biên tập viên", text:"Ông ấy ở trong xưởng, giữ máy in cho mình từ sáng sớm. Đi nhẹ thôi, nhà in này vách mỏng, nói lớn là trên gác nghe hết." }
      ]
    },
    "6.2": {
      lines: [
        { avatar:"M", speaker:"Ông Đinh Văn Mực", role:"Chủ nhà in Mực Tím · 63 tuổi", text:"Bản kẽm giả này có người mang tới hồi tháng 03, nói là bản sửa của thằng Bảo. Bác nhìn mặt sau không có dấu khắc của bác là bác biết giả, cất riêng ra liền." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Bác giữ cả bản giả luôn hả bác?" },
        { avatar:"M", speaker:"Ông Đinh Văn Mực", role:"Chủ nhà in Mực Tím", text:"Giữ chớ. Đồ giả cũng là bằng chứng, nó chứng minh có người muốn sửa con số một lần nữa, ngay trong nhà in của bác." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Chú con ở trên gác nghe được hết chuyện dưới này không bác?" },
        { avatar:"M", speaker:"Ông Đinh Văn Mực", role:"Chủ nhà in Mực Tím", text:"Nghe được. Nó ho là bác biết nó còn thức. Mấy bữa nay nó ho nhiều hơn, chắc nhớ nhà với nhớ con đó An." }
      ]
    },
    "6.3": {
      lines: [
        { avatar:"A", speaker:"Đặng Minh An", role:"Qua vách ngăn gác lưu trữ", text:"Chú Bảo, con là An đây. Con mang theo năm trang sổ của chú." },
        { avatar:"B", speaker:"Chú Đặng Quốc Bảo", role:"Phía sau vách ngăn · 11 ngày ẩn náu", text:"An hả con. Đúng con rồi! Mười một ngày nay chú chỉ dám chờ đúng đứa cháu này thôi. Vách này mở bằng đòn bẩy bên kho giấy, một mình con kéo không nổi đâu, phải có người giữ tay quay bên này." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Cô Sương ở dưới với con. Chú giữ sức, con xuống kho giấy kéo đòn bẩy mở vách ngay bây giờ!" }
      ]
    },
    "6.4": {
      lines: [
        { avatar:"B", speaker:"Chú Đặng Quốc Bảo", role:"Đoàn tụ trên gác lưu trữ", text:"Mười một ngày nằm trên gác, chú nghe tiếng máy in mỗi đêm mà không dám xuống. Sáu trang đủ hết rồi hả con?" },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Đủ sáu trang, có bản in sao của Trang sổ số 5 mình vừa in xong, có bản kẽm giả của người ta mang tới, có cả sổ nhập kho của nhà thuốc An Bình. Mình không còn là hai chú cháu nói miệng nữa, chú." },
        { avatar:"L", speaker:"Phạm Đức Long", role:"Quản lý kho · Ngoài cửa nhà in", text:"Ông Mực, tôi tới lấy lại bản kẽm của công ty. Mở cửa, chuyện này không liên quan tới nhà in." },
        { avatar:"S", speaker:"Bà Lê Thanh Sương", role:"Biên tập viên", text:"Liên quan từ đêm 28 tháng 02 rồi, anh Long. Tôi là người của tòa báo. Xe công an đang tới đầu hẻm, anh muốn nói gì thì để dành nói trước mặt họ." },
        { avatar:"B", speaker:"Chú Đặng Quốc Bảo", role:"Người giữ sổ giao hàng", text:"An, con đưa sáu trang cho cô Sương giữ. Chú cháu mình xuống nhà, đi bằng cửa chính, không trốn nữa." },
        { avatar:"A", speaker:"Đặng Minh An", role:"Sinh viên báo chí", text:"Dạ. Tuần của chú, con đi hết rồi. Từ hôm nay chú khỏi phải đi một mình nữa." }
      ]
    }
  };

  var S = {
    room:"A", started:false, startTime:0, ended:false,
    clockMin:450, /* 07:30 = 450, 08:20 = 500, 09:00 = 540 */
    longArrived:false, nhanhPhu:false, wrong68:false,
    p61Done:false, p62Done:false, p63Done:false, p64Done:false,
    p65Done:false, p66Done:false, p67Done:false, p68Done:false,
    talk61:false, talk62:false, talk63:false, talk64:false,
    hintsUsed:0, sound:true
  };
  var inv = [], selected = null, maLuu = null;
  function $(id){ return document.getElementById(id); }
  var dialogueEl = $("dialogueText"), toastEl = $("toast");

  function fmtClock(m){ var hh=Math.floor(m/60), mm=m%60; return (hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm; }
  function renderClock(){ var e=$("gameClock"); if(!e) return; e.textContent = fmtClock(S.clockMin) + " / 09:00"; e.classList.toggle("warn", S.longArrived || S.clockMin>=515); }
  function tickClock(mins){ S.clockMin += mins; if(S.clockMin >= 540 && !S.nhanhPhu && !S.p68Done){ S.nhanhPhu = true; toast("Đã 09:00: xe công an tới theo hẹn bà Sương! Vẫn có thể hoàn tất bàn giao bằng chứng."); } renderClock(); }

  /* Player movement */
  var playerEl=$("player"), heldEl=$("heldItem"), markerEl=$("clickMarker"), ringEl=$("targetRing"), shellEl=$("sceneShell");
  var playerX=24, playerY=93, targetX=24, targetY=93, isWalking=false, pendingAction=null, keyDir=0;
  function paintPlayer(){ var sc=0.86+Math.max(0,Math.min(1,(playerY-84)/13))*0.26; playerEl.style.left=playerX+"%"; playerEl.style.top=playerY+"%"; playerEl.style.transform="translate(-50%,-100%) scale("+sc.toFixed(3)+")"; playerEl.style.zIndex=playerY>90?7:6; }
  function updateHeld(){ if(selected && ICONS[selected]){ heldEl.innerHTML=ICONS[selected]; playerEl.classList.add("has-held"); } else { heldEl.innerHTML=""; playerEl.classList.remove("has-held"); } }
  function showMarker(x,y){ markerEl.style.left=x+"%"; markerEl.style.top=y+"%"; markerEl.classList.remove("pop"); void markerEl.offsetWidth; markerEl.classList.add("pop"); }
  function showRingFor(el){ var sr=shellEl.getBoundingClientRect(), r=el.getBoundingClientRect(); ringEl.style.left=(r.left-sr.left)+"px"; ringEl.style.top=(r.top-sr.top)+"px"; ringEl.style.width=r.width+"px"; ringEl.style.height=r.height+"px"; ringEl.classList.add("show"); setTimeout(function(){ ringEl.classList.remove("show"); }, 900); }
  function anyModalOpen(){ return $("introOverlay").classList.contains("open") || $("closeOverlay").classList.contains("open") || $("chatOverlay").classList.contains("open") || $("endOverlay").classList.contains("open"); }
  function walkTo(x,y,after){ var dx=parseFloat(playerEl.style.left),dy=parseFloat(playerEl.style.top); if(!isNaN(dx)) playerX=dx; if(!isNaN(dy)) playerY=dy; targetX=Math.max(6,Math.min(94,x)); targetY=Math.max(84,Math.min(97,y==null?93:y)); pendingAction=after||null; if((after&&Math.abs(targetX-playerX)<14)||Math.abs(targetX-playerX)<1.8){ isWalking=false; playerEl.classList.remove("walking"); if(pendingAction){var f=pendingAction;pendingAction=null;f();} return; } playerEl.classList.toggle("flip",targetX<playerX); isWalking=true; playerEl.classList.add("walking"); }
  var lastT = performance.now();
  function gameLoop(now){ var dt=Math.min(0.05,(now-lastT)/1000); lastT=now; if(S.started&&!anyModalOpen()){ if(keyDir!==0){ pendingAction=null; playerX=Math.max(6,Math.min(94,playerX+keyDir*30*dt)); playerEl.classList.toggle("flip",keyDir<0); playerEl.classList.add("walking"); isWalking=false; paintPlayer(); } else if(isWalking){ var dx=targetX-playerX,dy=targetY-playerY,d=Math.hypot(dx,dy),m=32*dt; if(d<=m){ playerX=targetX; playerY=targetY; isWalking=false; playerEl.classList.remove("walking"); paintPlayer(); if(pendingAction){var f=pendingAction;pendingAction=null;f();} } else { playerX+=(dx/d)*m; playerY+=(dy/d)*m; paintPlayer(); } } else playerEl.classList.remove("walking"); } else playerEl.classList.remove("walking"); requestAnimationFrame(gameLoop); }
  requestAnimationFrame(gameLoop);

  var audioCtx=null;
  function ac(){ if(!S.sound) return null; if(!audioCtx){ var C=window.AudioContext||window.webkitAudioContext; if(C) audioCtx=new C(); } if(audioCtx&&audioCtx.state==="suspended") audioCtx.resume(); return audioCtx; }
  function tone(f,d,t,v,dl){ var c=ac(); if(!c) return; var st=c.currentTime+(dl||0),o=c.createOscillator(),g=c.createGain(); o.type=t||"sine"; o.frequency.setValueAtTime(f,st); g.gain.setValueAtTime(0.0001,st); g.gain.exponentialRampToValueAtTime(v||0.07,st+0.015); g.gain.exponentialRampToValueAtTime(0.0001,st+d); o.connect(g); g.connect(c.destination); o.start(st); o.stop(st+d+0.02); }
  function sndClick(){ tone(520,0.06,"triangle",0.05); }
  function sndPickup(){ tone(520,0.1,"sine",0.07); tone(780,0.14,"sine",0.07,0.08); }
  function sndSolved(){ [440,554,659,880].forEach(function(f,i){ tone(f,0.18,"triangle",0.07,i*0.07); }); }
  function sndWrong(){ tone(180,0.14,"sawtooth",0.06); tone(140,0.16,"sawtooth",0.05,0.1); }

  function say(t,w){ dialogueEl.innerHTML='<span class="who">'+(w||"An:")+'</span> '+t; }
  function solvedCount(){ return (S.p61Done?1:0)+(S.p62Done?1:0)+(S.p63Done?1:0)+(S.p64Done?1:0)+(S.p65Done?1:0)+(S.p66Done?1:0)+(S.p67Done?1:0)+(S.p68Done?1:0); }
  function updateObjective(){
    var n=solvedCount(), p="["+n+"/8] ";
    if(!S.p61Done) $("objectiveText").textContent = p + "Gõ cửa Nhà in Mực Tím, đưa Bản in mực tím và Sổ bìa đen có dấu quạ cho ông Mực.";
    else if(!S.p62Done) $("objectiveText").textContent = p + "Ghép 4 dải bản thảo bị cắt răng cưa trên Bàn biên tập.";
    else if(!S.p63Done) $("objectiveText").textContent = p + "Vào Xưởng in, chọn đúng Bản kẽm thật 218 kg (có dấu khắc mặt sau của ông Mực).";
    else if(!S.p64Done) $("objectiveText").textContent = p + "Giữ kim áp lực Máy in trong vạch đỏ để in bản sao Trang sổ số 5.";
    else if(!S.p65Done) $("objectiveText").textContent = p + "Vào Kho giấy, đẩy xe giấy theo ray chuyển 2 chồng giấy chắn lối lên thang gác.";
    else if(!S.p66Done) $("objectiveText").textContent = p + "Lên Gác lưu trữ, trả lời đúng kỷ niệm chung qua vách ngăn để chú Bảo tin tưởng.";
    else if(!S.p67Done) $("objectiveText").textContent = p + "Xuống Kho giấy, kéo và giữ Đòn bẩy vách ngăn liên tục để cùng chú Bảo & cô Sương mở vách.";
    else if(!S.p68Done) $("objectiveText").textContent = p + "Về Cửa chính Phòng biên tập đối mặt Quản lý Long và giao đúng tờ giấy để giữ bản chính cho công an!";
    else $("objectiveText").textContent = "[8/8] HOÀN THÀNH TOÀN BỘ GAME QUẠ ĐEN (46/46 CÂU ĐỐ)!";
  }
  var toastTimer=null;
  function toast(m){ toastEl.textContent=m; toastEl.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(function(){ toastEl.classList.remove("show"); }, 2900); }
  function has(id){ return inv.indexOf(id)>=0; }
  function give(id,q){ if(has(id)) return; inv.push(id); renderInv(); if(!q){ sndPickup(); toast("Nhặt được: "+ITEM_NAMES[id]); } if(VAT_PHAM_IDS[id]&&window.QD) QD.pickup(VAT_PHAM_IDS[id]).then(qdRefreshServerInv).catch(function(){}); }
  function renderInv(){ var box=$("inventory"); box.innerHTML=""; inv.forEach(function(id){ var b=document.createElement("button"); b.type="button"; b.dataset.item=id; b.className="slot filled"+(selected===id?" selected":""); b.innerHTML=(ICONS[id]||"")+'<span class="nm">'+(ITEM_NAMES[id]||id)+'</span>'; b.title=ITEM_DESC[id]||ITEM_NAMES[id]; b.addEventListener("click", function(){ sndClick(); selected=selected===id?null:id; renderInv(); if(selected) say("Đang cầm: "+ITEM_NAMES[id]+"."); }); box.appendChild(b); }); updateHeld(); }
  function serverSolve(ma, ans, cb, onWrong){ var done=false; function f(){ if(done) return; done=true; updateObjective(); if(cb) cb(); } if(window.QD){ QD.solve(ma, ans, maLuu).then(function(r){ var d=(r&&r.data)||{}; if(d.ma_luu) maLuu=d.ma_luu; if(d.correct===true){ qdRefreshServerInv(); f(); } else { toast("Chưa đúng, thử lại."); if(onWrong) onWrong(); } }, function(err){ if(err && err.status===401){ toast("Chơi khách: kết quả chưa lưu lên máy chủ."); f(); } else { toast("Chưa kiểm tra được: "+(err&&err.message?err.message:"lỗi mạng")); if(onWrong) onWrong(); } }); } else f(); }

  var VN_PORTRAITS = {
    A: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c6p_vn_a" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#2c333b"/><stop offset="100%" stop-color="#14171a"/></radialGradient></defs><rect width="68" height="68" fill="url(#c6p_vn_a)"/><path d="M12 68 L18 46 Q34 40 50 46 L56 68 Z" fill="#1e2226" stroke="#101214" stroke-width="1.5"/><path d="M26 45 L34 59 L42 45 Z" fill="#ebe3cf"/><path d="M32 47 L36 47 L36.5 58 L34 61 L31.5 58 Z" fill="#8c2623"/><ellipse cx="34" cy="28" rx="13" ry="16" fill="#e2d2b8" stroke="#1d1814" stroke-width="1.6"/><path d="M21 25 C20 12 27 8 35 9 C44 9 48 14 47 25 C43 19 37 17 31 18 C26 19 23 22 21 25 Z" fill="#161513"/><circle cx="29" cy="28" r="2" fill="#131211"/><circle cx="39" cy="28" r="2" fill="#131211"/><path d="M30 37 Q34 38 38 37" stroke="#6b4e3d" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
    S: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c6p_vn_s" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#3a2a4a"/><stop offset="100%" stop-color="#1a1322"/></radialGradient></defs><rect width="68" height="68" fill="url(#c6p_vn_s)"/><path d="M12 68 L18 46 Q34 40 50 46 L56 68 Z" fill="#413450" stroke="#16111d" stroke-width="1.5"/><path d="M27 45 L34 56 L41 45 Z" fill="#f0e7d6"/><ellipse cx="34" cy="28" rx="13" ry="15.5" fill="#e6d4bc" stroke="#1f1914" stroke-width="1.6"/><path d="M19 25 Q21 10 34 10 Q47 10 49 25 Q49 36 45 40 Q45 22 40 17 Q34 16 28 17 Q23 22 23 40 Q19 36 19 25 Z" fill="#191616"/><circle cx="29.5" cy="28" r="1.9" fill="#151412"/><circle cx="38.5" cy="28" r="1.9" fill="#151412"/><path d="M30 36.5 Q34 38 38 36.5" stroke="#7d4a40" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
    M: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c6p_vn_m" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#3c264d"/><stop offset="100%" stop-color="#1a1122"/></radialGradient></defs><rect width="68" height="68" fill="url(#c6p_vn_m)"/><path d="M10 68 L16 46 Q34 40 52 46 L58 68 Z" fill="#522c6e" stroke="#1a0e24" stroke-width="1.5"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="#dfd0b8" stroke="#1f1b16" stroke-width="1.6"/><path d="M20 24 Q22 10 34 9 Q46 10 48 24 Q40 16 28 16 Z" fill="#8c8882"/><circle cx="28.5" cy="28" r="4.2" fill="#f2ead6" fill-opacity=".14" stroke="#362f28" stroke-width="1.5"/><circle cx="39.5" cy="28" r="4.2" fill="#f2ead6" fill-opacity=".14" stroke="#362f28" stroke-width="1.5"/><line x1="32.7" y1="28" x2="35.3" y2="28" stroke="#362f28" stroke-width="1.3"/><circle cx="28.5" cy="28" r="1.5" fill="#141312"/><circle cx="39.5" cy="28" r="1.5" fill="#141312"/><path d="M30 37 Q34 38.5 38 37" stroke="#5e4b3c" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
    B: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c6p_vn_b" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#362e24"/><stop offset="100%" stop-color="#181410"/></radialGradient></defs><rect width="68" height="68" fill="url(#c6p_vn_b)"/><path d="M10 68 L16 46 Q34 40 52 46 L58 68 Z" fill="#6b7772" stroke="#1a1e1c" stroke-width="1.5"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="#e0ceb4" stroke="#1f1b16" stroke-width="1.6"/><path d="M20 23 Q22 10 34 9 Q46 10 48 23 Q40 16 28 16 Z" fill="#2b2927"/><circle cx="29" cy="27" r="2" fill="#141312"/><circle cx="39" cy="27" r="2" fill="#141312"/><path d="M29 37 Q34 39.5 39 37" stroke="#5e4b3c" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
    L: '<svg viewBox="0 0 68 68"><defs><radialGradient id="c6p_vn_l" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#3d1b1e"/><stop offset="100%" stop-color="#1a0c0e"/></radialGradient></defs><rect width="68" height="68" fill="url(#c6p_vn_l)"/><path d="M10 68 L16 45 Q34 39 52 45 L58 68 Z" fill="#242022" stroke="#110f10" stroke-width="1.5"/><ellipse cx="34" cy="28" rx="13.5" ry="16" fill="#d4c0a5" stroke="#1c1614" stroke-width="1.6"/><path d="M20 22 Q24 10 34 10 Q44 10 48 22 Q40 15 28 15 Z" fill="#1a1716"/><line x1="25" y1="24" x2="32" y2="26" stroke="#1c1614" stroke-width="1.8" stroke-linecap="round"/><line x1="43" y1="24" x2="36" y2="26" stroke="#1c1614" stroke-width="1.8" stroke-linecap="round"/><circle cx="28.5" cy="28.5" r="2" fill="#141211"/><circle cx="39.5" cy="28.5" r="2" fill="#141211"/><path d="M29 38 Q34 36.5 39 38" stroke="#5e3e34" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>'
  };
  var vnQueue=[], vnIdx=0, vnDone=null, vnTimer=null, vnFull="", vnTyping=false;
  function stopType(){ clearInterval(vnTimer); vnTyping=false; $("chatBody").textContent=vnFull; }
  function showVnLine(i){ var l=vnQueue[i]; if(!l){ closeVn(); return; } $("chatAvatar").innerHTML=VN_PORTRAITS[l.avatar]||VN_PORTRAITS.A; $("chatSpeaker").textContent=l.speaker; $("chatRole").textContent=l.role||""; $("chatChoices").innerHTML=""; $("chatNext").style.display="inline-flex"; $("chatNext").textContent=i<vnQueue.length-1?"Tiếp tục ▸":"Đóng"; vnFull=l.text; $("chatBody").textContent=""; vnTyping=true; var k=0; clearInterval(vnTimer); vnTimer=setInterval(function(){ k+=2; $("chatBody").textContent=vnFull.slice(0,k); if(k>=vnFull.length) stopType(); }, 18); }
  function closeVn(){ clearInterval(vnTimer); vnTyping=false; $("chatOverlay").classList.remove("open"); var cb=vnDone; vnDone=null; vnQueue=[]; if(cb) cb(); }
  function playDialogue(k, cb){ var s=DIALOGUE_SCRIPTS[k]; if(!s){ if(cb) cb(); return; } vnQueue=s.lines; vnIdx=0; vnDone=cb||null; $("chatOverlay").classList.add("open"); showVnLine(0); }
  function advanceVn(){ if(!$("chatOverlay").classList.contains("open")) return; if(!vnQueue.length){ closeVn(); return; } if(vnTyping){ stopType(); return; } vnIdx++; if(vnIdx>=vnQueue.length) closeVn(); else { sndClick(); showVnLine(vnIdx); } }
  $("chatNext").addEventListener("click", advanceVn);
  $("chatBody").addEventListener("click", function(){ if(vnQueue.length) advanceVn(); });
  $("chatClose").addEventListener("click", closeVn);
  $("btnChat").addEventListener("click", function(){
    if(!S.started) return; sndClick(); vnQueue=[]; vnDone=null;
    $("chatAvatar").innerHTML=VN_PORTRAITS.A; $("chatSpeaker").textContent="Cuốn sổ bìa đen · Chương 6";
    $("chatRole").textContent="Nhà in Mực Tím · Tiến độ "+solvedCount()+"/8 câu đố";
    $("chatBody").textContent="Manh mối chặng cuối và các đoạn hội thoại tại Nhà in Mực Tím:"; $("chatNext").style.display="none";
    var box=$("chatChoices"); box.innerHTML="";
    var clues=["Bà Sương hẹn cơ quan công an 09:00 sáng 11/03. Sổ bìa đen ghi kỷ niệm diều hình con quạ bằng giấy báo năm An 10 tuổi."];
    if(S.p62Done) clues.push("Bản thảo ghép đủ 4 dải: xác nhận vụ sửa sổ có tổng cộng 6 chuyến hàng.");
    if(S.p63Done) clues.push("Bản kẽm thật 218 kg (có dấu khắc ông Mực) vs bản kẽm giả 228 kg của người Long đánh tráo.");
    if(S.p64Done) clues.push("Đã in rõ Bản in sao Trang sổ số 5. Quản lý Long tới nhà in sớm lúc 08:20!");
    if(S.p66Done) clues.push("Chú Bảo sau vách ngăn xác nhận kỷ niệm diều quạ giấy báo và chỉ cách mở vách bằng đòn bẩy kho giấy.");
    if(S.p67Done) clues.push("Đã mở vách ngăn, đoàn tụ chú Bảo và lấy Trang sổ số 6 (214 kg, tổng lệch 116 kg).");
    var d=document.createElement("div"); d.className="vn-clues"; d.innerHTML=clues.map(function(c){return "<div>• "+c+"</div>";}).join(""); box.appendChild(d);
    [{k:"6.1",ok:S.talk61,l:"6.1 · Bà Sương ở phòng biên tập"},{k:"6.2",ok:S.talk62,l:"6.2 · Ông Mực & bản kẽm giả"},{k:"6.3",ok:S.talk63,l:"6.3 · Nói chuyện qua vách với chú Bảo"},{k:"6.4",ok:S.talk64,l:"6.4 · Đoàn tụ chú Bảo & Kết thúc game"}].forEach(function(it){
      var b=document.createElement("button"); b.type="button"; b.className="chat-choice"; b.disabled=!it.ok; b.textContent=(it.ok?"▸ ":"🔒 ")+it.l; b.addEventListener("click",function(){ sndClick(); playDialogue(it.k); }); box.appendChild(b);
    });
    $("chatOverlay").classList.add("open");
  });

  function openModal(h){ $("closeCard").innerHTML=h; $("closeOverlay").classList.add("open"); $("closeCard").querySelectorAll("[data-close]").forEach(function(e){ e.addEventListener("click", closeModal); }); }
  function closeModal(){ $("closeOverlay").classList.remove("open"); }
  $("closeOverlay").addEventListener("click", function(e){ if(e.target===$("closeOverlay")) closeModal(); });

  function syncVisuals(){
    var ds = $("ch6DoorSign"); if(ds) ds.textContent = S.p67Done ? "LONG ĐANG GÕ!" : (S.p61Done ? "ĐÃ MỞ" : "KHÓA TRONG");
    var ps = $("paperStacks"); if(ps) ps.setAttribute("transform", S.p65Done ? "translate(-310, 0)" : "");
    var gp = $("gacPartition"), cb = $("chuBaoReveal");
    if(gp) gp.style.display = S.p67Done ? "none" : "block";
    if(cb) cb.style.display = S.p67Done ? "block" : "none";
  }
  function goRoom(r, x){
    if(S.longArrived && S.room !== r) tickClock(5);
    S.room=r; ROOMS.forEach(function(id){ $("scene-"+id).classList.toggle("active", id===r); });
    $("roomName").textContent=ROOM_NAMES[r]; $("roomTag").textContent=ROOM_NAMES[r];
    playerX=x==null?50:x; playerY=93; targetX=playerX; targetY=93; isWalking=false; pendingAction=null;
    paintPlayer(); syncVisuals();
  }

  /* ================= 8 CÂU ĐỐ CHƯƠNG 6 ================= */
  function openPuzzle61(){
    var s1=false, s2=false;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.1: Chứng minh với Ông Đinh Văn Mực</h2>' +
      '<svg class="puz-art" viewBox="0 0 360 108" aria-label="Khe cửa Nhà in Mực Tím">' +
        '<defs>' +
          '<linearGradient id="c6p_61_door" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#473025"/><stop offset="100%" stop-color="#271913"/></linearGradient>' +
          '<linearGradient id="c6p_61_br" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ebd088"/><stop offset="100%" stop-color="#8c672a"/></linearGradient>' +
          '<radialGradient id="c6p_61_gl" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe7a6" stop-opacity=".45"/><stop offset="100%" stop-color="#ffe7a6" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="360" height="108" fill="url(#c6p_61_door)"/>' +
        '<line x1="90" y1="0" x2="90" y2="108" stroke="#1d120d" stroke-width="2"/><line x1="270" y1="0" x2="270" y2="108" stroke="#1d120d" stroke-width="2"/>' +
        '<ellipse cx="180" cy="40" rx="88" ry="26" fill="url(#c6p_61_gl)"/>' +
        '<rect x="116" y="24" width="128" height="24" rx="4" fill="#17100e" stroke="url(#c6p_61_br)" stroke-width="2.2"/>' +
        '<rect x="128" y="33" width="104" height="6" rx="2" fill="#09070a"/>' +
        '<g id="c6p61TokM" opacity="0.45"><rect x="44" y="60" width="118" height="36" rx="4" fill="#ede5cf" stroke="#522c6e" stroke-width="2"/><circle cx="64" cy="78" r="8" fill="#6e3c91" opacity=".75"/><text x="112" y="82" text-anchor="middle" fill="#2c183d" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700">MỰC TÍM</text></g>' +
        '<g id="c6p61TokQ" opacity="0.45"><rect x="198" y="60" width="118" height="36" rx="4" fill="#1b181f" stroke="#cfa95c" stroke-width="2"/><circle cx="218" cy="78" r="7" fill="#0c0b0e" stroke="#cfa95c" stroke-width="1.4"/><text x="266" y="82" text-anchor="middle" fill="#f3d997" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700">SỔ DẤU QUẠ</text></g>' +
      '</svg>' +
      '<p class="sub">Cửa nhà in khóa từ bên trong. Hãy đưa đủ <b>2 vật chứng</b> qua khe cửa để ông Mực tin An là cháu chú Bảo:</p>' +
      '<div class="vn-choices" id="p61Ch">' +
        '<button class="chat-choice" type="button" data-k="m">1. Đưa Bản in thử dính vết mực tím đặc trưng của nhà in Mực Tím</button>' +
        '<button class="chat-choice" type="button" data-k="q">2. Đưa Cuốn sổ bìa đen có khắc dấu con quạ đen của chú Bảo</button>' +
      '</div><p id="p61Msg" class="sub">Đưa lần lượt cả 2 vật chứng qua khe cửa (0/2).</p>'
    );
    $("p61Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.k==="m"&&!s1){ s1=true; b.disabled=true; b.textContent="✓ "+b.textContent; var tm=$("c6p61TokM"); if(tm) tm.setAttribute("opacity","1"); sndPickup(); $("p61Msg").textContent="Ông Mực soi qua khe cửa: 'Đúng mực tím của xưởng bác rồi!' Đưa thêm sổ bìa đen (1/2)."; }
        else if(b.dataset.k==="q"&&!s2){ s2=true; b.disabled=true; b.textContent="✓ "+b.textContent; var tq=$("c6p61TokQ"); if(tq) tq.setAttribute("opacity","1"); sndPickup(); $("p61Msg").textContent="Ông Mực nhìn dấu quạ: 'Đúng con dấu của thằng Bảo!' (1/2)."; }
        if(s1&&s2){
          S.p61Done=true; S.talk61=true; tickClock(10); sndSolved(); syncVisuals();
          serverSolve(41, "muc tim,dau qua", function(){ closeModal(); say("Ông Mực mở cửa nhà in! Bên trong Phòng biên tập, bà Lê Thanh Sương đang chờ An."); toast("Giải xong Câu 6.1"); playDialogue("6.1"); });
        }
      });
    });
  }

  function openPuzzle62(){
    if(S.p62Done){ say("Bản thảo ghép đủ 4 dải xác nhận tổng 6 chuyến hàng bị rút thuốc."); return; }
    var order = [];
    var strips = [
      { id:1, label:"Dải [≈≈] · 'Tôi là Đặng Quốc Bảo, ghi lại sự thật vụ sửa sổ...'" },
      { id:2, label:"Dải [≈≈ / ▲▲] · '...tại Công ty Hòa Bình suốt tháng 01 và 02/1998...'" },
      { id:3, label:"Dải [▲▲ / ◆◆] · '...gồm tổng cộng SÁU chuyến hàng đều bị rút thuốc...'" },
      { id:4, label:"Dải [◆◆] · '...sáu trang sổ dấu quạ đen là bằng chứng duy nhất.'" }
    ];
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.2: Ghép 4 dải bản thảo theo mép răng cưa</h2>' +
      '<p class="sub">Bấm chọn lần lượt 4 dải giấy từ trên xuống dưới sao cho <b>mép răng cưa (≈≈ · ▲▲ · ◆◆)</b> ăn khớp nhau:</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Bàn biên tập · Khớp mép giấy</span>' +
          '<svg viewBox="0 0 260 192" style="width:100%;max-width:250px;height:auto;display:block;border-radius:6px;border:1px solid rgba(255,255,255,.12)" aria-label="4 dải bản thảo bị cắt">' +
            '<defs><linearGradient id="c6p_62_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a281d"/><stop offset="100%" stop-color="#221710"/></linearGradient><linearGradient id="c6p_62_pp" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f2ead6"/><stop offset="100%" stop-color="#dcd0b4"/></linearGradient></defs>' +
            '<rect width="260" height="192" fill="url(#c6p_62_bg)"/>' +
            '<g id="c6p62S1" opacity="0.22"><polygon points="18,14 242,14 242,48 214,54 186,48 158,54 130,48 102,54 74,48 46,54 18,48" fill="url(#c6p_62_pp)" stroke="#522c6e" stroke-width="1.8"/><text x="130" y="36" text-anchor="middle" fill="#2c1b3b" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">1. [≈≈] ĐẶNG QUỐC BẢO</text></g>' +
            '<g id="c6p62S2" opacity="0.22"><polygon points="18,56 46,62 74,56 102,62 130,56 158,62 186,56 214,62 242,56 242,92 222,98 202,92 182,98 162,92 142,98 122,92 102,98 82,92 62,98 42,92 18,98" fill="url(#c6p_62_pp)" stroke="#522c6e" stroke-width="1.8"/><text x="130" y="81" text-anchor="middle" fill="#2c1b3b" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">2. [≈≈ / ▲▲] HÒA BÌNH</text></g>' +
            '<g id="c6p62S3" opacity="0.22"><polygon points="18,104 42,98 62,104 82,98 102,104 122,98 142,104 162,98 182,104 202,98 222,104 242,98 242,136 220,142 198,136 176,142 154,136 132,142 110,136 88,142 66,136 44,142 18,136" fill="url(#c6p_62_pp)" stroke="#522c6e" stroke-width="1.8"/><text x="130" y="125" text-anchor="middle" fill="#2c1b3b" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">3. [▲▲ / ◆◆] SÁU CHUYẾN</text></g>' +
            '<g id="c6p62S4" opacity="0.22"><polygon points="18,144 44,150 66,144 88,150 110,144 132,150 154,144 176,150 198,144 220,150 242,144 242,178 18,178" fill="url(#c6p_62_pp)" stroke="#522c6e" stroke-width="1.8"/><text x="130" y="168" text-anchor="middle" fill="#2c1b3b" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">4. [◆◆] SÁU TRANG SỔ</text></g>' +
          '</svg>' +
          '<p id="p62Msg" class="sub">Đã ghép: 0 / 4 dải.</p>' +
        '</div>' +
        '<div class="puzzle-pane" style="align-items:stretch;justify-content:center">' +
          '<span class="puzzle-step-tag" style="text-align:center">Chọn thứ tự từ trên xuống</span>' +
          '<div class="vn-choices" id="p62List" style="max-height:none;margin:0">' +
            [strips[2], strips[0], strips[3], strips[1]].map(function(st){ return '<button class="chat-choice" type="button" data-id="'+st.id+'" style="font-size:.78rem;padding:7px 9px">'+st.label+'</button>'; }).join("") +
          '</div>' +
        '</div>' +
      '</div>'
    );
    $("p62List").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        var id = parseInt(b.dataset.id, 10);
        if(id === order.length + 1){
          sndPickup(); order.push(id); b.disabled=true; b.textContent="✓ " + b.textContent;
          var sp = $("c6p62S" + id); if(sp) sp.setAttribute("opacity", "1");
          $("p62Msg").textContent = "Khớp mép răng cưa! Đã ghép: " + order.length + " / 4 dải.";
          if(order.length === 4){
            S.p62Done=true; tickClock(10); sndSolved(); give("filekey");
            serverSolve(42, "6 chuyen", function(){ closeModal(); say("Ghép đủ 4 dải bản thảo! Xác nhận tổng 6 chuyến hàng và nhận Chìa tủ hồ sơ. Giờ sang Xưởng in!"); toast("Giải xong Câu 6.2 · Nhận Chìa tủ hồ sơ"); });
          }
        } else { sndWrong(); $("p62Msg").textContent = "Mép răng cưa không khớp nên dải giấy tự trượt ra! Hãy chọn theo ký hiệu mép (≈≈ -> ▲▲ -> ◆◆)."; }
      });
    });
  }

  function openPuzzle63(){
    if(S.p63Done){ say("Đã chọn đúng Bản kẽm thật 218 kg (có dấu khắc ông Mực) và cất riêng bản kẽm giả 228 kg."); return; }
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.3: Đối chiếu 2 bản kẽm với Trang sổ số 5</h2>' +
      '<svg class="puz-art" viewBox="0 0 380 120" aria-label="So sánh 2 bản kẽm 228 kg và 218 kg">' +
        '<defs>' +
          '<linearGradient id="c6p_63_tbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a2a1e"/><stop offset="100%" stop-color="#221710"/></linearGradient>' +
          '<linearGradient id="c6p_63_zn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bec8d1"/><stop offset="55%" stop-color="#87929d"/><stop offset="100%" stop-color="#58616b"/></linearGradient>' +
          '<linearGradient id="c6p_63_br" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ebd088"/><stop offset="100%" stop-color="#8c672a"/></linearGradient>' +
        '</defs>' +
        '<rect width="380" height="120" fill="url(#c6p_63_tbl)"/>' +
        '<ellipse cx="102" cy="100" rx="74" ry="8" fill="#000" opacity=".35"/>' +
        '<rect x="28" y="20" width="148" height="76" rx="4" fill="url(#c6p_63_zn)" stroke="#424a52" stroke-width="2.2"/>' +
        '<rect x="35" y="27" width="134" height="62" rx="2" fill="none" stroke="#22272e" stroke-width="1.2"/>' +
        '<text x="102" y="54" text-anchor="middle" fill="#181c22" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700">228 kg</text>' +
        '<text x="102" y="76" text-anchor="middle" fill="#3a1c1c" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">BẢN KẼM A · MẶT SAU TRƠN</text>' +
        '<ellipse cx="278" cy="100" rx="74" ry="8" fill="#000" opacity=".35"/>' +
        '<rect x="204" y="20" width="148" height="76" rx="4" fill="url(#c6p_63_zn)" stroke="url(#c6p_63_br)" stroke-width="2.4"/>' +
        '<rect x="211" y="27" width="134" height="62" rx="2" fill="none" stroke="#22272e" stroke-width="1.2"/>' +
        '<text x="278" y="54" text-anchor="middle" fill="#181c22" font-family="JetBrains Mono, monospace" font-size="18" font-weight="700">218 kg</text>' +
        '<text x="268" y="76" text-anchor="middle" fill="#2e1642" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700">BẢN KẼM B · DẤU KHẮC</text>' +
        '<circle cx="332" cy="76" r="10" fill="#2b183d" stroke="#cfa95c" stroke-width="1.6"/>' +
        '<text x="332" y="80" text-anchor="middle" fill="#f3d997" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">M</text>' +
      '</svg>' +
      '<p class="sub">Trang sổ số 5 của chú Bảo ghi cân thật chuyến 18/02 là <b>218 kg</b>. Ông Mực luôn khắc dấu nhỏ ở mặt sau mọi bản kẽm mình tự làm.</p>' +
      '<div class="vn-choices" id="p63Ch">' +
        '<button class="chat-choice" type="button" data-ok="0">Bản kẽm A · In con số 228 kg · Mặt sau trơn không dấu khắc</button>' +
        '<button class="chat-choice" type="button" data-ok="1">Bản kẽm B · In con số 218 kg · Mặt sau có dấu khắc nhỏ của ông Mực</button>' +
      '</div><p id="p63Msg" class="sub">Chọn bản kẽm thật để đưa vào máy in.</p>'
    );
    $("p63Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.ok === "1"){
          S.p63Done=true; S.talk62=true; tickClock(10); sndSolved(); give("zinc218");
          serverSolve(43, "218 kg,dau khac", function(){ closeModal(); say("Đúng Bản kẽm thật 218 kg! Cất riêng bản kẽm giả 228 kg làm bằng chứng đánh tráo."); toast("Giải xong Câu 6.3 · Nhận Bản kẽm 218kg"); playDialogue("6.2"); });
        } else { sndWrong(); tickClock(5); $("p63Msg").textContent="Bản kẽm 228 kg là bản giả do người của Long mang tới đánh tráo! (+5 phút)"; }
      });
    });
  }

  function openPuzzle64(){
    if(S.p64Done){ say("Đã in rõ Bản in sao Trang sổ số 5! Quản lý Long đã tới nhà in sớm lúc 08:20, hãy sang Kho giấy ngay!"); return; }
    if(!S.p63Done){ say("Cần chọn đúng Bản kẽm thật 218 kg trên Bàn sắp chữ trước khi đặt vào máy in."); return; }
    var pres = 15, hold = false, prog = 0, tm = null;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.4: Giữ áp lực máy in trong vạch đỏ</h2>' +
      '<p class="sub">Nhấn giữ / nhấp đều tay quay để giữ kim áp lực nằm trong <b>vạch đỏ (40% - 66%)</b> suốt lượt in. Nhẹ quá chữ mờ, mạnh quá giấy rách!</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Đồng hồ áp lực máy in</span>' +
          '<svg viewBox="0 0 220 148" style="width:100%;max-width:210px;height:auto;display:block" aria-label="Đồng hồ áp lực máy in mực tím">' +
            '<defs>' +
              '<linearGradient id="c6p_64_ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3c424d"/><stop offset="100%" stop-color="#1b1e24"/></linearGradient>' +
              '<linearGradient id="c6p_64_br" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d58c"/><stop offset="100%" stop-color="#8c672a"/></linearGradient>' +
              '<linearGradient id="c6p_64_pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#76429e"/><stop offset="100%" stop-color="#381b4f"/></linearGradient>' +
            '</defs>' +
            '<rect x="10" y="6" width="200" height="136" rx="10" fill="url(#c6p_64_ir)" stroke="#111317" stroke-width="2.2"/>' +
            '<rect x="26" y="106" width="168" height="24" rx="10" fill="url(#c6p_64_pk)" stroke="#cfa95c" stroke-width="1.6"/>' +
            '<line x1="38" y1="113" x2="182" y2="113" stroke="#d8b8f0" stroke-width="2" opacity=".45" stroke-linecap="round"/>' +
            '<circle cx="110" cy="60" r="44" fill="url(#c6p_64_br)" stroke="#14161a" stroke-width="2"/>' +
            '<circle cx="110" cy="60" r="37" fill="#17191e" stroke="#2c3038" stroke-width="1.4"/>' +
            '<path d="M80 76 A34 34 0 1 1 140 76" fill="none" stroke="#454c57" stroke-width="6" stroke-linecap="round"/>' +
            '<path d="M98 28 A34 34 0 0 1 129 32" fill="none" stroke="#e04338" stroke-width="7" stroke-linecap="round"/>' +
            '<text x="80" y="88" text-anchor="middle" fill="#9a9da6" font-family="JetBrains Mono, monospace" font-size="8.5">0</text>' +
            '<text x="110" y="42" text-anchor="middle" fill="#f0827a" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700">CHUẨN</text>' +
            '<text x="140" y="88" text-anchor="middle" fill="#9a9da6" font-family="JetBrains Mono, monospace" font-size="8.5">100</text>' +
            '<g id="p64DialNeedle" transform="rotate(-90 110 60)"><line x1="110" y1="60" x2="110" y2="30" stroke="#f5c96b" stroke-width="3" stroke-linecap="round"/></g>' +
            '<circle cx="110" cy="60" r="5" fill="#e8c87e" stroke="#14161a" stroke-width="1.2"/>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane" style="justify-content:center">' +
          '<span class="puzzle-step-tag">Điều khiển tay quay</span>' +
          '<div class="gauge-wrap" style="width:100%"><div class="gauge-zone"></div><div class="gauge-needle" id="p64Nd"></div></div>' +
          '<p id="p64Txt" class="sub">Tiến độ lượt in: 0%</p>' +
          '<button class="btn" id="p64Btn" type="button" style="width:100%;margin-top:4px">↻ Giữ / Nhấp giữ áp lực in</button>' +
        '</div>' +
      '</div>'
    );
    var pb = $("p64Btn");
    pb.addEventListener("mousedown", function(){ hold=true; }); pb.addEventListener("mouseup", function(){ hold=false; }); pb.addEventListener("mouseleave", function(){ hold=false; });
    pb.addEventListener("touchstart", function(e){ e.preventDefault(); hold=true; }, {passive:false}); pb.addEventListener("touchend", function(){ hold=false; });
    tm = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(tm); return; }
      pres += hold ? 4.4 : -3.0; pres = Math.max(0, Math.min(96, pres));
      $("p64Nd").style.left = pres + "%";
      var dn = $("p64DialNeedle");
      if(dn){ var ang = -115 + (pres / 100) * 230; dn.setAttribute("transform", "rotate(" + ang.toFixed(1) + " 110 60)"); }
      if(pres >= 40 && pres <= 66){
        prog = Math.min(100, prog + 3.2);
        $("p64Txt").innerHTML = '<b style="color:#7fd4a3">Áp lực chuẩn trong vạch đỏ! Đang in: ' + Math.round(prog) + '%</b>';
        if(prog >= 100){
          clearInterval(tm); S.p64Done=true; S.longArrived=true; S.clockMin=Math.max(S.clockMin, 500);
          sndSolved(); give("copy5"); renderClock();
          serverSolve(17, "vach do", function(){
            closeModal();
            say("Bản in sao Trang sổ số 5 sắc nét hoàn hảo! Chợt bên ngoài có tiếng xe thắng gấp: QUẢN LÝ LONG TỚI SỚM LÚC 08:20! Ông Mực ra giữ chân ở phòng biên tập, vào Kho giấy mau!");
            toast("Giải xong Câu 6.4 · BIẾN CỐ: Long tới nhà in sớm!");
          });
        }
      } else if(pres > 66) $("p64Txt").textContent = "Áp lực mạnh quá dễ rách giấy! Thả tay một chút.";
      else $("p64Txt").textContent = "Áp lực hơi nhẹ, chữ sẽ mờ... Giữ nút thêm (" + Math.round(prog) + "%).";
    }, 65);
  }

  function openPuzzle65(){
    if(S.p65Done){ say("Hai chồng giấy chắn lối đã được đẩy gọn vào vạch trống, đường lên thang Gác lưu trữ đã thông!"); return; }
    var moved = 0;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.5: Đẩy xe giấy theo ray mở lối lên gác</h2>' +
      '<svg class="puz-art" viewBox="0 0 380 120" aria-label="Sơ đồ ray sắt và xe đẩy giấy kho giấy">' +
        '<defs>' +
          '<linearGradient id="c6p_65_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2c2722"/><stop offset="100%" stop-color="#1b1814"/></linearGradient>' +
          '<linearGradient id="c6p_65_pp" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f0e8d4"/><stop offset="100%" stop-color="#cbbda1"/></linearGradient>' +
        '</defs>' +
        '<rect width="380" height="120" fill="url(#c6p_65_bg)"/>' +
        '<rect x="20" y="54" width="96" height="40" rx="3" fill="#cfa95c" fill-opacity=".08" stroke="#cfa95c" stroke-width="1.8" stroke-dasharray="5 3"/>' +
        '<text x="68" y="77" text-anchor="middle" fill="#f3d997" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">VẠCH TRỐNG</text>' +
        '<g stroke="#8a603e" stroke-width="4"><line x1="334" y1="16" x2="328" y2="96"/><line x1="358" y1="16" x2="352" y2="96"/></g>' +
        '<g stroke="#a87a52" stroke-width="2.6"><line x1="333" y1="32" x2="357" y2="32"/><line x1="331" y1="54" x2="355" y2="54"/><line x1="329" y1="76" x2="353" y2="76"/></g>' +
        '<text x="344" y="13" text-anchor="middle" fill="#f3d997" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="700">THANG</text>' +
        '<line x1="18" y1="98" x2="362" y2="98" stroke="#858e98" stroke-width="3.5"/>' +
        '<line x1="18" y1="106" x2="362" y2="106" stroke="#5c636b" stroke-width="2.5"/>' +
        '<g id="c6p65S1"><rect x="214" y="34" width="44" height="54" rx="2" fill="url(#c6p_65_pp)" stroke="#473d30" stroke-width="1.8"/><line x1="216" y1="52" x2="256" y2="52" stroke="#8c7f68" stroke-width="1.2"/><line x1="216" y1="70" x2="256" y2="70" stroke="#8c7f68" stroke-width="1.2"/><text x="236" y="28" text-anchor="middle" fill="#ede5cf" font-family="JetBrains Mono, monospace" font-size="8.5">C1</text></g>' +
        '<g id="c6p65S2"><rect x="266" y="40" width="44" height="48" rx="2" fill="url(#c6p_65_pp)" stroke="#473d30" stroke-width="1.8"/><line x1="268" y1="56" x2="308" y2="56" stroke="#8c7f68" stroke-width="1.2"/><line x1="268" y1="72" x2="308" y2="72" stroke="#8c7f68" stroke-width="1.2"/><text x="288" y="34" text-anchor="middle" fill="#ede5cf" font-family="JetBrains Mono, monospace" font-size="8.5">C2</text></g>' +
        '<g id="c6p65Cart"><rect x="208" y="88" width="108" height="8" rx="2" fill="#343942" stroke="#14161a" stroke-width="1.5"/><circle cx="226" cy="100" r="5" fill="#2b2f36" stroke="#cfa95c" stroke-width="1.4"/><circle cx="298" cy="100" r="5" fill="#2b2f36" stroke="#cfa95c" stroke-width="1.4"/></g>' +
      '</svg>' +
      '<p class="sub">Hai chồng giấy nặng chắn kín chân thang. Đưa xe đẩy theo ray tới từng chồng, chất lên xe và đẩy về <b>Vạch sơn trống</b>:</p>' +
      '<div class="mg-box" id="p65St">Trạng thái: Còn 2 chồng giấy chắn chân thang.</div>' +
      '<button class="btn" id="p65Push" type="button">Đẩy xe chuyển Chồng giấy 1 về vạch trống</button>'
    );
    $("p65Push").addEventListener("click", function(){
      sndPickup(); moved++;
      if(moved === 1){
        var s1 = $("c6p65S1"), ct = $("c6p65Cart");
        if(s1) s1.setAttribute("transform", "translate(-188, 0)");
        if(ct) ct.setAttribute("transform", "translate(-78, 0)");
        $("p65St").textContent = "Đã chuyển Chồng giấy 1 vào vạch trống! Còn 1 chồng nữa.";
        this.textContent = "Đẩy xe chuyển Chồng giấy 2 về vạch trống";
      } else {
        var s2 = $("c6p65S2"), ct2 = $("c6p65Cart");
        if(s2) s2.setAttribute("transform", "translate(-194, 0)");
        if(ct2) ct2.setAttribute("transform", "translate(-186, 0)");
        S.p65Done=true; tickClock(10); sndSolved(); syncVisuals();
        serverSolve(44, "2 chong giay", function(){ closeModal(); say("Lối lên thang gác đã thông thoáng! Leo lên Gác lưu trữ gặp chú Bảo!"); toast("Giải xong Câu 6.5 · Mở lối lên Gác lưu trữ"); });
      }
    });
  }

  function openPuzzle66(){
    if(S.p66Done){ say("Chú Bảo đã tin An! Xuống Kho giấy giữ Đòn bẩy vách ngăn để mở vách đón chú ra!"); return; }
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.6: Kỷ niệm chung qua vách ngăn gác</h2>' +
      '<svg class="puz-art" viewBox="0 0 380 96" aria-label="Vách gỗ gác lưu trữ và khe ánh sáng">' +
        '<defs>' +
          '<linearGradient id="c6p_66_wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#4d3623"/><stop offset="50%" stop-color="#3a281a"/><stop offset="100%" stop-color="#2b1d12"/></linearGradient>' +
          '<radialGradient id="c6p_66_sl" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe7a6" stop-opacity=".65"/><stop offset="100%" stop-color="#ffe7a6" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect width="380" height="96" fill="url(#c6p_66_wd)"/>' +
        '<g stroke="#1e140c" stroke-width="2"><line x1="76" y1="0" x2="76" y2="96"/><line x1="152" y1="0" x2="152" y2="96"/><line x1="228" y1="0" x2="228" y2="96"/><line x1="304" y1="0" x2="304" y2="96"/></g>' +
        '<ellipse cx="190" cy="48" rx="46" ry="42" fill="url(#c6p_66_sl)"/>' +
        '<rect x="188" y="6" width="4" height="84" fill="#fff0b8" opacity=".85"/>' +
        '<path d="M52 54 L66 42 L78 52 L92 42 L106 54 L78 64 Z" fill="#171412" opacity=".45" stroke="#cfa95c" stroke-width="1"/>' +
        '<text x="292" y="52" text-anchor="middle" fill="#f3d997" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700">TIẾNG CHÚ BẢO SAU VÁCH</text>' +
      '</svg>' +
      '<div class="mg-box"><b>Chú Bảo (giọng khàn sau vách gỗ):</b> "An hả con? Người của Long đã giả giọng người quen hai lần rồi. Hồi con mười tuổi, chú dạy con làm con diều hình gì ở sân thượng nhà trọ cũ?"</div>' +
      '<div class="vn-choices" id="p66Ch">' +
        '<button class="chat-choice" type="button" data-ok="0">1. Diều hình cá chép bằng giấy bóng kính đỏ</button>' +
        '<button class="chat-choice" type="button" data-ok="1">2. Diều hình con quạ bằng giấy báo, bay được đúng một buổi chiều là rách</button>' +
        '<button class="chat-choice" type="button" data-ok="0">3. Diều hình cánh én bằng giấy vở học sinh</button>' +
      '</div><p id="p66Msg" class="sub">Chọn đúng kỷ niệm trong cuốn sổ bìa đen.</p>'
    );
    $("p66Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.ok === "1"){
          S.p66Done=true; S.talk63=true; tickClock(10); sndSolved();
          serverSolve(18, "dieu qua giay bao", function(){ closeModal(); playDialogue("6.3"); toast("Giải xong Câu 6.6 · Xuống Kho giấy kéo đòn bẩy!"); });
        } else { sndWrong(); tickClock(5); $("p66Msg").textContent="Phía sau vách im lặng... Chú không tin! Xem lại cuốn sổ bìa đen (+5 phút)."; }
      });
    });
  }

  function openPuzzle67(){
    if(S.p67Done){ say("Vách ngăn đã mở! Bạn đã gặp lại chú Bảo và giữ Trang sổ số 6. Về Cửa chính đối mặt Quản lý Long!"); return; }
    if(!S.p66Done){ say("Đòn bẩy này nối với vách ngăn trên gác lưu trữ. Hãy lên gác nói chuyện với chú Bảo trước để chú giữ tay quay phía trong!"); return; }
    var hold = false, prog = 0, tm = null;
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.7: Hai người cùng mở vách ngăn</h2>' +
      '<p class="sub">Nhấn <b>giữ liên tục</b> nút Kéo đòn bẩy không thả trong lúc cô Sương và chú Bảo quay hết một vòng tay quay phía trong gác!</p>' +
      '<div class="puzzle-split">' +
        '<div class="puzzle-pane">' +
          '<span class="puzzle-step-tag">Cơ cấu đòn bẩy · Tay quay</span>' +
          '<svg viewBox="0 0 240 144" style="width:100%;max-width:230px;height:auto;display:block" aria-label="Đòn bẩy kho giấy nối tay quay gác lưu trữ">' +
            '<defs>' +
              '<linearGradient id="c6p_67_ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3c424d"/><stop offset="100%" stop-color="#1b1e24"/></linearGradient>' +
              '<linearGradient id="c6p_67_br" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0d58c"/><stop offset="100%" stop-color="#8c672a"/></linearGradient>' +
            '</defs>' +
            '<rect width="240" height="144" rx="8" fill="#17151b" stroke="#2c2933" stroke-width="1.6"/>' +
            '<path d="M62 72 Q120 34 176 72" fill="none" stroke="#858e98" stroke-width="2.6" stroke-dasharray="5 3"/>' +
            '<rect x="30" y="34" width="64" height="84" rx="5" fill="url(#c6p_67_ir)" stroke="url(#c6p_67_br)" stroke-width="2"/>' +
            '<rect x="57" y="46" width="10" height="60" rx="5" fill="#101216"/>' +
            '<g id="p67Arm" transform="rotate(-38 62 76)"><line x1="62" y1="76" x2="62" y2="34" stroke="#c93e38" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="32" r="7" fill="url(#c6p_67_br)" stroke="#1d140e" stroke-width="1.4"/></g>' +
            '<circle cx="62" cy="76" r="8" fill="#23272e" stroke="#cfa95c" stroke-width="1.6"/>' +
            '<g id="p67Wheel" transform="rotate(0 176 76)">' +
              '<circle cx="176" cy="76" r="34" fill="none" stroke="url(#c6p_67_br)" stroke-width="6"/>' +
              '<line x1="176" y1="42" x2="176" y2="110" stroke="#cfa95c" stroke-width="3.5"/>' +
              '<line x1="142" y1="76" x2="210" y2="76" stroke="#cfa95c" stroke-width="3.5"/>' +
              '<circle cx="176" cy="76" r="8" fill="#2b2f36" stroke="#f0d58c" stroke-width="2"/>' +
            '</g>' +
            '<text x="62" y="132" text-anchor="middle" fill="#d8ccb4" font-family="Be Vietnam Pro, sans-serif" font-size="9" font-weight="700">ĐÒN BẨY</text>' +
            '<text x="176" y="132" text-anchor="middle" fill="#d8ccb4" font-family="Be Vietnam Pro, sans-serif" font-size="9" font-weight="700">TAY QUAY GÁC</text>' +
          '</svg>' +
        '</div>' +
        '<div class="puzzle-pane" style="justify-content:center">' +
          '<span class="puzzle-step-tag">Giữ chốt liên tục</span>' +
          '<div class="gauge-wrap" style="width:100%"><div id="p67Bar" style="height:100%;width:0%;background:linear-gradient(90deg,#b89146,#7fd4a3);transition:width 60ms"></div></div>' +
          '<p id="p67Txt" class="sub">Chốt vách ngăn: 0% (thả tay giữa chừng chốt sẽ sập lại!)</p>' +
          '<button class="btn" id="p67Hold" type="button" style="width:100%;margin-top:4px">⬇ Giữ chặt đòn bẩy</button>' +
        '</div>' +
      '</div>'
    );
    var hb = $("p67Hold");
    hb.addEventListener("mousedown", function(){ hold=true; }); hb.addEventListener("mouseup", function(){ hold=false; }); hb.addEventListener("mouseleave", function(){ hold=false; });
    hb.addEventListener("touchstart", function(e){ e.preventDefault(); hold=true; }, {passive:false}); hb.addEventListener("touchend", function(){ hold=false; });
    tm = setInterval(function(){
      if(!$("closeOverlay").classList.contains("open")){ clearInterval(tm); return; }
      if(hold){
        prog = Math.min(100, prog + 3.4);
        $("p67Bar").style.width = prog + "%";
        var arm = $("p67Arm"), wh = $("p67Wheel");
        if(arm) arm.setAttribute("transform", "rotate(" + (-38 + (prog / 100) * 150).toFixed(1) + " 62 76)");
        if(wh) wh.setAttribute("transform", "rotate(" + ((prog / 100) * 360).toFixed(1) + " 176 76)");
        $("p67Txt").innerHTML = '<b style="color:#7fd4a3">Đang giữ chặt đòn bẩy... tay quay trong gác: ' + Math.round(prog) + '%</b>';
        if(prog >= 100){
          clearInterval(tm); S.p67Done=true; tickClock(10); sndSolved(); give("page6"); syncVisuals();
          serverSolve(45, "giu don bay", function(){
            closeModal();
            goRoom("D", 32);
            say("Vách ngăn trượt mở hoàn toàn! An gặp lại chú Đặng Quốc Bảo sau 11 ngày và nhận Trang sổ số 6 (214 kg). Giờ về Cửa chính Phòng biên tập giải quyết Quản lý Long!");
            toast("Giải xong Câu 6.7 · Đoàn tụ chú Bảo & Nhận Trang sổ 6!");
          });
        }
      } else if(prog > 0){
        prog = 0; $("p67Bar").style.width = "0%"; sndWrong();
        var arm0 = $("p67Arm"), wh0 = $("p67Wheel");
        if(arm0) arm0.setAttribute("transform", "rotate(-38 62 76)");
        if(wh0) wh0.setAttribute("transform", "rotate(0 176 76)");
        $("p67Txt").textContent = "Vừa thả tay nên chốt sập lại! Hãy giữ liên tục tới 100%.";
      }
    }, 65);
  }

  function openPuzzle68(){
    if(S.p68Done){ say("Toàn bộ vụ án đã khép lại!"); return; }
    openModal(
      '<button class="close-x" type="button" data-close>✕</button>' +
      '<h2>Câu 6.8: Đối mặt Quản lý Phạm Đức Long</h2>' +
      '<svg class="puz-art" viewBox="0 0 380 104" aria-label="Ba bộ tài liệu trên bàn đối mặt Long">' +
        '<defs>' +
          '<linearGradient id="c6p_68_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#352420"/><stop offset="100%" stop-color="#1e1513"/></linearGradient>' +
          '<linearGradient id="c6p_68_pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3eef8"/><stop offset="100%" stop-color="#d7cbe6"/></linearGradient>' +
          '<linearGradient id="c6p_68_old" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#efe6cc"/><stop offset="100%" stop-color="#cfc2a1"/></linearGradient>' +
        '</defs>' +
        '<rect width="380" height="104" fill="url(#c6p_68_bg)"/>' +
        '<g><rect x="24" y="16" width="96" height="72" rx="3" fill="url(#c6p_68_pp)" stroke="#522c6e" stroke-width="2"/><text x="72" y="46" text-anchor="middle" fill="#3a1c52" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">SAO TRANG 5</text><text x="72" y="64" text-anchor="middle" fill="#522c6e" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="700">RÕ NÉT</text></g>' +
        '<g><rect x="142" y="16" width="96" height="72" rx="3" fill="url(#c6p_68_old)" stroke="#7c47a3" stroke-width="2" stroke-dasharray="4 2"/><ellipse cx="212" cy="64" rx="18" ry="12" fill="#522c6e" opacity=".32"/><text x="190" y="46" text-anchor="middle" fill="#3d2c4a" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">IN THỬ 28/02</text><text x="190" y="64" text-anchor="middle" fill="#6b5848" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="700">MỜ MỘT GÓC</text></g>' +
        '<g><rect x="260" y="16" width="96" height="72" rx="3" fill="url(#c6p_68_old)" stroke="#cfa95c" stroke-width="2.2"/><circle cx="336" cy="70" r="8" fill="#17181c"/><text x="308" y="46" text-anchor="middle" fill="#2c2218" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">6 TRANG GỐC</text><text x="308" y="64" text-anchor="middle" fill="#8c2623" font-family="Be Vietnam Pro, sans-serif" font-size="8.5" font-weight="700">DẤU QUẠ ĐEN</text></g>' +
      '</svg>' +
      '<div class="mg-box"><b>Phạm Đức Long (ngoài cửa):</b> "Giao bản in và bản kẽm của thằng Bảo đây! Tôi không có thời gian đôi co."</div>' +
      '<p class="sub">Xe công an sắp tới đầu hẻm lúc 09:00. Trên bàn có 3 thứ, chọn <b>1 thứ ít giá trị nhất</b> để đánh lạc hướng Long mà vẫn giữ trọn bằng chứng chính cho công an:</p>' +
      '<div class="vn-choices" id="p68Ch">' +
        '<button class="chat-choice" type="button" data-ok="0">1. Giao Bản in sao rõ nét của Trang sổ số 5 vừa in xong</button>' +
        '<button class="chat-choice" type="button" data-ok="1">2. Giao Bản in thử bị mờ một góc từ lượt in đầu đêm 28/02</button>' +
        '<button class="chat-choice" type="button" data-ok="0">3. Giao Bản kẽm giả 228 kg của ngườời ta mang tới</button>' +
      '</div><p id="p68Msg" class="sub">Quyết định cuối cùng của cả vụ án!</p>'
    );
    $("p68Ch").querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if(b.dataset.ok === "1"){
          S.p68Done=true; S.talk64=true; tickClock(10); sndSolved();
          serverSolve(46, "ban in thu bi mo", function(){
            closeModal();
            playDialogue("6.4", function(){
              S.ended = true;
              var secs = Math.max(1, Math.floor((Date.now() - S.startTime)/1000));
              $("endTime").textContent = Math.floor(secs/60) + ":" + (secs%60<10?"0":"") + (secs%60);
              $("endHints").textContent = String(S.hintsUsed);
              $("endOverlay").classList.add("open");
              qdSave(true);
            });
          });
        } else {
          sndWrong();
          if(!S.wrong68){
            S.wrong68 = true; S.clockMin = 530; renderClock();
            closeModal();
            toast("An đã đưa sai! Long mang mất bằng chứng, An phải in lại. Đồng hồ về 08:50.");
            setTimeout(openPuzzle68, 900);
          } else {
            $("p68Msg").textContent = "Long bực bội: 'Không có gì để nói thêm!' An phải giao Bản in thử bị mờ.";
          }
        }
      });
    });
  }

  var ACTIONS = {
    mainDoor: function(){
      if(!S.p61Done) openPuzzle61();
      else if(S.p67Done && !S.p68Done) openPuzzle68();
      else say("Cửa chính Nhà in Mực Tím.");
    },
    editDesk: function(){
      if(!S.p61Done){ say("Cửa nhà in đang khóa ngoài! Hãy gõ cửa đưa bản in mực tím và sổ bìa đen cho ông Mực trước."); return; }
      if(S.p62Done && has("filekey")){
        if(!S.p64Done){
          say("Ngăn kéo tủ hồ sơ trên bàn mở được bằng Chìa tủ hồ sơ, nhưng hãy vào Xưởng in kiểm tra bản kẽm và in Bản sao Trang 5 cùng ông Mực trước đã.");
          return;
        }
        var fkIdx = inv.indexOf("filekey");
        if(fkIdx >= 0){ inv.splice(fkIdx, 1); if(selected === "filekey") selected = null; renderInv(); }
        say("An dùng Chìa tủ hồ sơ mở ngăn kéo bàn biên tập: bên trong có bảng đối chiếu 6 chuyến hàng ông Mực cất giúp chú Bảo. Giờ sang Kho giấy tìm lối lên Gác lưu trữ gặp chú Bảo để lấy bản gốc Trang sổ số 6!");
        toast("Đã dùng Chìa tủ hồ sơ mở ngăn kéo đối chiếu.");
        return;
      }
      openPuzzle62();
    },
    doorToPress: function(){ if(!S.p62Done){ say("Hãy ghép xong 4 dải bản thảo trên Bàn biên tập cùng bà Sương trước khi vào Xưởng in."); return; } sndClick(); goRoom("B", 14); say("Xưởng in nồng mùi mực tím. Ông Đinh Văn Mực đang đứng cạnh bàn sắp chữ và máy in cổ."); },
    backToEdit: function(){ sndClick(); goRoom("A", 86); say("Quay lại Phòng biên tập."); },
    zincTable: function(){ openPuzzle63(); },
    printPress: function(){ openPuzzle64(); },
    doorToPaper: function(){ if(!S.p64Done){ say("Cần in xong Bản sao Trang sổ số 5 trước khi sang Kho giấy tìm lối lên gác."); return; } sndClick(); goRoom("C", 14); say("Kho giấy chất cao ngất. Hai chồng giấy lớn đang chắn lối tới thang lên Gác lưu trữ."); },
    backToPress: function(){ sndClick(); goRoom("B", 86); say("Quay lại Xưởng in."); },
    paperCart: function(){ openPuzzle65(); },
    leverWall: function(){ openPuzzle67(); },
    ladderAttic: function(){ if(!S.p65Done){ say("Hai chồng giấy đang chắn kín chân thang! Hãy đẩy xe giấy theo ray dọn lối trước."); return; } sndClick(); goRoom("D", 14); say(S.p67Done ? "Gác lưu trữ nơi chú Bảo đã ẩn náu 11 ngày." : "Gác lưu trữ yên ắng, có tiếng ho khẽ vọng ra từ phía sau vách ngăn gỗ."); },
    ladderBackPaper: function(){ sndClick(); goRoom("C", 82); say("Trèo xuống Kho giấy."); },
    atticWall: function(){
      if(!S.p66Done) openPuzzle66();
      else if(!S.p67Done) say("Chú Bảo đang chờ bên trong vách! Hãy xuống Kho giấy kéo và giữ Đòn bẩy vách ngăn.");
      else say("Chú Bảo nắm vai An: 'Sáu trang đủ hết rồi. Xuống cửa chính Phòng biên tập gặp cô Sương và đối mặt Long thôi con.'", "Chú Bảo:");
    }
  };

  function setupHotspots(){
    document.querySelectorAll(".hotspot").forEach(function(el){ el.addEventListener("click", function(e){ e.stopPropagation(); if(!S.started||anyModalOpen()) return; var a=ACTIONS[el.dataset.act]; if(!a) return; showRingFor(el); walkTo(parseFloat(el.style.left)+parseFloat(el.style.width)/2, 93, a); }); });
    shellEl.addEventListener("click", function(e){ if(!S.started||anyModalOpen()||e.target.closest(".hotspot,.nav-arrow,.vn-overlay")) return; var r=shellEl.getBoundingClientRect(); var x=((e.clientX-r.left)/r.width)*100, y=Math.max(84,Math.min(97,((e.clientY-r.top)/r.height)*100)); showMarker(x,y); walkTo(x,y); });
    $("navLeft").addEventListener("click", function(){ if(!S.started||anyModalOpen()) return; if(S.room==="B") walkTo(6,93,ACTIONS.backToEdit); else if(S.room==="C") walkTo(6,93,ACTIONS.backToPress); else if(S.room==="D") walkTo(8,93,ACTIONS.ladderBackPaper); });
    $("navRight").addEventListener("click", function(){ if(!S.started||anyModalOpen()) return; if(S.room==="A") walkTo(88,93,ACTIONS.doorToPress); else if(S.room==="B") walkTo(90,93,ACTIONS.doorToPaper); else if(S.room==="C") walkTo(86,93,ACTIONS.ladderAttic); });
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
    return !S.p61Done ? "Câu 6.1: Chạm Cửa chính, đưa cả Bản in mực tím và Cuốn sổ bìa đen có dấu quạ."
      : !S.p62Done ? "Câu 6.2: Chạm Bàn biên tập, ghép 4 dải bản thảo theo đúng mép răng cưa (≈≈ -> ▲▲ -> ◆◆)."
      : !S.p63Done ? "Câu 6.3: Vào Xưởng in, chọn Bản kẽm B (218 kg, có dấu khắc nhỏ của ông Mực ở mặt sau)."
      : !S.p64Done ? "Câu 6.4: Chạm Máy in, giữ kim áp lực trong vạch đỏ (40% - 66%) tới 100%."
      : !S.p65Done ? "Câu 6.5: Vào Kho giấy, bấm đẩy xe chuyển đủ 2 chồng giấy chắn thang về vạch trống."
      : !S.p66Done ? "Câu 6.6: Lên Gác lưu trữ, chạm Vách ngăn và chọn kỷ niệm con diều hình con quạ bằng giấy báo."
      : !S.p67Done ? "Câu 6.7: Xuống Kho giấy, chạm Đòn bẩy vách và nhấn giữ liên tục không thả tới 100%."
      : "Câu 6.8: Về Cửa chính Phòng biên tập, giao Bản in thử bị mờ cho Quản lý Long.";
  };
  window.QD_ON_HINT_USED = function(n){ S.hintsUsed = n; };
  $("btnSound").addEventListener("click", function(){ S.sound=!S.sound; $("soundLabel").textContent=S.sound?"Âm thanh: bật":"Âm thanh: tắt"; });
  $("btnRestart").addEventListener("click", function(){ location.reload(); });
  $("btnStart").addEventListener("click", function(){
    S.started=true; if(!S.startTime) S.startTime=Date.now();
    $("introOverlay").classList.remove("open"); ac(); sndClick();
    give("purpleprint", true); paintPlayer(); renderClock(); updateObjective();
  });

  var CAU_DO_FLAGS = { 41:"p61Done", 42:"p62Done", 43:"p63Done", 17:"p64Done", 44:"p65Done", 18:"p66Done", 45:"p67Done", 46:"p68Done" };
  function errText(err, viec){
    return err && err.status === 401 ? "Cần đăng nhập để " + viec + "." : viec.charAt(0).toUpperCase() + viec.slice(1) + " thất bại: " + ((err && err.message) || "lỗi kết nối");
  }
  function qdSave(done){
    var body = { ma_chuong:6, ma_phong_hien_tai:ROOM_TO_MA_PHONG[S.room], thoi_gian_choi:Math.floor((S.started?Date.now()-S.startTime:0)/1000), so_goi_y_da_dung:S.hintsUsed, da_hoan_thanh:!!done, cau_do_da_giai:Object.keys(CAU_DO_FLAGS).filter(function(m){ return S[CAU_DO_FLAGS[m]]; }).map(Number) };
    if(maLuu) body.ma_luu = maLuu;
    QD.saveGame(body).then(function(r){ if(r&&r.data&&r.data.ma_luu) maLuu=r.data.ma_luu; if(window.QD_UX_SAVE_EXTRA) QD_UX_SAVE_EXTRA(maLuu,{clockMin:S.clockMin,longArrived:S.longArrived,nhanhPhu:S.nhanhPhu,wrong68:S.wrong68,inv:inv.slice()}); toast(done?"Đã lưu: Hoàn thành toàn bộ game Quạ Đen!":"Đã lưu tiến trình Chương 6."); qdRefreshServerInv(); if(done) QD.api("leaderboard",{method:"POST",body:{ma_chuong:6,ma_luu:maLuu}}).catch(function(){}); }, function(err){ toast(errText(err, "lưu game")); });
  }
  function qdLoad(){
    QD.loadGame(6).then(function(res){
      var d=(res&&res.data)||{}; if(d.ma_chuong!==6){ toast("Chưa có bản lưu Chương 6."); return; }
      maLuu=d.ma_luu; Object.keys(CAU_DO_FLAGS).forEach(function(m){ S[CAU_DO_FLAGS[m]]=false; });
      S.hintsUsed = d.so_goi_y_da_dung || 0; window.QD_HINTS_USED_BASE = S.hintsUsed;
      (d.tien_do_cau_do||[]).forEach(function(t){ if(t.da_hoan_thanh&&CAU_DO_FLAGS[t.ma_cau_do]) S[CAU_DO_FLAGS[t.ma_cau_do]]=true; });
      S.talk61=S.p61Done; S.talk62=S.p63Done; S.longArrived=S.p64Done; S.talk63=S.p66Done; S.talk64=S.p68Done;
      var ex = window.QD_UX_LOAD_EXTRA ? QD_UX_LOAD_EXTRA(maLuu) : null;
      if(ex){
        if(typeof ex.clockMin === "number") S.clockMin = ex.clockMin;
        if(typeof ex.longArrived === "boolean") S.longArrived = ex.longArrived;
        if(typeof ex.nhanhPhu === "boolean") S.nhanhPhu = ex.nhanhPhu;
        if(typeof ex.wrong68 === "boolean") S.wrong68 = ex.wrong68;
      }
      S.ended = !!d.da_hoan_thanh; S.started=true; S.startTime=Date.now()-(d.thoi_gian_choi||0)*1000; $("introOverlay").classList.remove("open");
      inv=["purpleprint"]; if(S.p62Done) inv.push("filekey"); if(S.p63Done) inv.push("zinc218"); if(S.p64Done) inv.push("copy5"); if(S.p67Done) inv.push("page6");
      if(ex && Array.isArray(ex.inv)) ex.inv.forEach(function(id){ if(ITEM_NAMES[id] && !has(id)) inv.push(id); });
      renderInv(); renderClock(); goRoom(MA_PHONG_TO_ROOM[d.ma_phong_hien_tai]||"A",45); updateObjective(); toast("Đã tải bản lưu Chương 6.");
    }).catch(function(err){ toast(err && err.status === 404 && /ban luu/i.test(err.message || "") ? "Chưa có bản lưu Chương 6 trên máy chủ." : errText(err, "tải game")); });
  }
  function qdRefreshServerInv(){
    if(window.QD && typeof QD.isLoggedIn === "function" && !QD.isLoggedIn()){ $("gameUser").textContent="Chưa đăng nhập: cần đăng nhập để tiếp tục Chương 6."; $("serverInv").textContent="Chưa đăng nhập: túi đồ máy chủ chưa đồng bộ."; return; }
    QD.getInventory().then(function(res){ $("gameUser").textContent="Đã đăng nhập, lưu được lên máy chủ."; var items=(res&&res.data)||[]; $("serverInv").textContent=items.length?"Túi đồ máy chủ ("+items.length+" loại): "+items.map(function(i){return i.ten_vat_pham;}).join(", "):"Túi đồ máy chủ: trống."; }, function(){ $("gameUser").textContent="Chưa đăng nhập (chơi khách)."; $("serverInv").textContent="Chưa đăng nhập: túi đồ máy chủ chưa đồng bộ."; });
  }
  window.QD_SNAPSHOT = function(){ if(!S.started) return null; return { chap:6, state:Object.assign({}, S, { elapsedMs: Date.now() - S.startTime }), inv:inv.slice(), maLuu:maLuu, roomName:ROOM_NAMES[S.room]||"Phòng biên tập", progress:($("objectiveText")?$("objectiveText").textContent:""), savedAt:Date.now() }; };
  window.QD_RESTORE = function(snap){ if(!snap||!snap.state) return false; Object.assign(S, snap.state); S.started=true; S.startTime=Date.now()-(snap.state.elapsedMs||0); window.QD_HINTS_USED_BASE=S.hintsUsed||0; inv=Array.isArray(snap.inv)?snap.inv.slice():[]; if(snap.maLuu) maLuu=snap.maLuu; selected=null; $("introOverlay").classList.remove("open"); renderInv(); renderClock(); goRoom(S.room||"A",45); updateObjective(); return true; };
  window.QD_SERVER_SAVE = function(){ if(S.started) qdSave(false); else toast("Hãy bắt đầu chơi trước khi lưu."); };
  window.QD_SERVER_LOAD = qdLoad;
  setupHotspots(); qdRefreshServerInv(); renderInv();
})();
