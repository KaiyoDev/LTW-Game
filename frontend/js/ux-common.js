/* ux-common.js: Nâng cấp UX dùng chung cho cả 6 chương Quạ Đen.
   - Đồng hồ đếm thời gian chơi thực (00:00) trên topbar.
   - Di chuyển bàn phím WASD + Mũi tên 4 hướng mượt + thanh nút điều hướng (← ↑ ↓ →, Nhặt F, Tương tác E).
   - Ẩn đoạn mô tả thừa dưới túi đồ, rút gọn tooltip đồ vật (không spoil đáp án).
   - Dùng sai vật phẩm -> báo lỗi ngắn gọn, không phát lại thoại cốt truyện.
   - Quản lý lượt gợi ý (3 lượt miễn phí) + Nạp tiền giả lập thêm gợi ý + Hint ngắn gọn không lộ đáp án. */
(function(){
  "use strict";

  function $(id){ return document.getElementById(id); }

  /* 1. Bảng hợp lệ: hotspot data-act -> mảng item id được phép dùng lên đồ vật đó */
  var VALID_ITEM_USES = {
    /* Chương 1 */
    bed: ["hook"],
    table: ["tape"],
    wardrobe: ["dongkey"],
    tank: ["mirror", "hook"],
    /* Chương 2 */
    seatG7: ["flashlight"],
    projector: ["film"],
    posterRack: ["flashlight"],
    doorBackKho: ["roomkey"],
    doorToKho: ["roomkey"],
    ongTu: ["ticket", "roomkey"],
    /* Chương 3 */
    repairBench: ["radio"],
    narrowPipe: ["magnetline", "magnet", "string"],
    airVent: ["driver", "screw"],
    /* Chương 4 */
    bus7: ["torch"],
    bus9: ["torch"],
    rearMirror: ["torch"],
    driverNam: ["busticket", "boxlabel"],
    /* Chương 5 */
    scaleCounter: ["bottle"],
    npcKhoa: ["scroll"],
    /* Chương 6 */
    mainDoor: ["purpleprint"],
    printPress: ["zinc218"]
  };

  /* Danh sách hotspot có thể nhặt nhanh bằng phím F */
  var PICKUP_ACTS = {
    wire:1, bed:1, pot:1, tank:1,
    ticketDesk:1, seatG7:1, tuDesk:1,
    radioShelf:1, toolBox:1, narrowPipe:1,
    ticketBooth:1, seatBox:1,
    medShelf:1, scaleCounter:1,
    zincTable:1
  };

  /* Gợi ý ngắn gọn, không quá chi tiết / không lộ đáp án */
  var SHORT_HINTS = {
    1: [
      "Quan sát kỹ rãnh xước quanh chốt cửa phòng.",
      "Tìm một vật dài có đầu móc ở khu vực hành lang.",
      "Bức ảnh trên tường có điều lạ ở mặt sau khi gặp ánh sáng.",
      "Kiểm tra vết xước dưới chân chậu cây và vạch trên ca nước.",
      "Nghe hết cuộn băng trên bàn để chú ý âm thanh lặp lại.",
      "Mở ngăn kéo tương ứng trong tủ áo và xem nếp gấp cũ của tờ giấy.",
      "Tận dụng ánh nắng trên sân thượng để soi xuống khe tối dưới bồn nước.",
      "Trả lời người lạ khớp đúng những gì bà Sáu Lành đã dặn."
    ],
    2: [
      "Đối chiếu ngày chiếu trên cuống vé với sổ và sơ đồ ở quầy vé.",
      "Dùng nguồn sáng kiểm tra kỹ hàng ghế chú Bảo đã ngồi.",
      "Chú ý ký hiệu ở đầu mẩu phim và mũi tên vẽ tay trên máy chiếu.",
      "Giữ tay quay đều trong vùng ổn định để đọc từng khung hình.",
      "Kiểm tra năm in ở chân áp phích và làm mềm lớp keo trước khi tách.",
      "Các dây loa cùng màu nhưng hình dạng đầu cắm khác nhau.",
      "Chỉ một bằng chứng là chưa đủ để ông Tư thay đổi câu trả lời."
    ],
    3: [
      "Bìa trong cuốn sổ bìa đen có ghi cách gõ cửa riêng của chú Bảo.",
      "So sánh giờ ghi ở mép sổ nhận máy với lời kể của ông Chính.",
      "Kiểm tra mặt dưới từng chiếc radio trong kho rồi thử dò chỗ bớt rè.",
      "Quan sát kỹ hình dáng chân cắm của ổ trống trên mạch radio.",
      "Nghe kỹ các lần cân trong cuộn băng và lấy giá trị ở giữa.",
      "Thử ghép hai món đồ trên bàn sửa chữa để lấy vật rơi trong ống hẹp.",
      "Sắp xếp các thùng gỗ sao cho chồng thùng đứng vững nhất.",
      "Mở nắp ống thông gió và tận dụng luồng gió để đẩy vật bên trong ra."
    ],
    4: [
      "Thử đổi góc chiếu sáng khi đọc bảng giờ xe bị nhòe nước mưa.",
      "Đối chiếu thông tin trên vé đã dùng với sổ ghi chép ở quầy.",
      "Kiểm tra kỹ biển số và dấu khắc nhỏ trên chắn bùn từng xe.",
      "Tận dụng gương trong khoang xe để phản chiếu ánh đèn xuống gầm ghế.",
      "Mỗi chốt trên hộp đồ có ký hiệu hướng trượt riêng.",
      "Thay vì nghe liền mạch, hãy tua tới từng mốc thời gian rõ tiếng.",
      "Dùng cùng lúc hai bằng chứng từ chuyến đi để thuyết phục tài xế."
    ],
    5: [
      "Nhãn giấy đã bong, hãy phân biệt lô thuốc bằng đặc điểm trên nắp và đáy lọ.",
      "Đặt lần lượt các lọ cùng lô lên cân tiểu ly để tìm điểm bất thường.",
      "Thử vặn đáy lọ theo chiều ngược với thông thường.",
      "Đem chữ ký mẫu và danh sách vừa tìm được ra đối chất.",
      "Nhỏ dung dịch thật chậm để dừng đúng vạch đỏ rồi giữ yên.",
      "Dùng nhiệt lượng ở khoảng cách vừa phải để chữ chìm hiện ra.",
      "Mã két liên quan trực tiếp tới ngày tháng vừa tìm thấy trên nhãn.",
      "Đừng nhắc tới két sắt hay chú Bảo, hãy đóng vai một người ghé kho bình thường."
    ],
    6: [
      "Đưa những dấu hiệu chứng minh bạn là người nhà chú Bảo qua khe cửa.",
      "Ghép các dải giấy dựa vào hình dạng mép cắt trước khi đọc chữ.",
      "Đối chiếu số cân với Trang sổ số 5 và kiểm tra dấu khắc mặt sau bản kẽm.",
      "Giữ kim áp lực máy in ổn định trong khoảng đánh dấu.",
      "Dùng xe đẩy trên ray để giải phóng lối đi tới thang gác.",
      "Nhắc đúng kỷ niệm tuổi thơ ghi trong cuốn sổ bìa đen.",
      "Cơ cấu vách ngăn cần giữ đòn bẩy liên tục không thả giữa chừng.",
      "Chọn tờ giấy ít giá trị nhất để đánh lạc hướng Long mà vẫn giữ đủ bản chính."
    ]
  };

  function detectChapter(){
    var m = window.location.pathname.match(/game(\d)\.html/i);
    return m ? parseInt(m[1], 10) : 1;
  }

  function injectStyles(){
    var st = document.createElement("style");
    st.textContent =
      ".live-timer{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:999px;font-size:.82rem;font-weight:700;background:rgba(14,16,17,.82);border:1px solid rgba(127,179,165,.42);color:#9be0cc;white-space:nowrap;font-variant-numeric:tabular-nums}" +
      ".hint-badge{display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:rgba(207,169,92,.25);color:#f5d88e;font-size:.72rem;font-weight:700}" +
      ".topup-pill{padding:5px 10px;min-height:36px;border-radius:999px;background:rgba(207,169,92,.14);border:1px solid rgba(207,169,92,.45);color:#f5d88e;font-size:.78rem;font-weight:700}" +
      ".topup-pill:hover{background:rgba(207,169,92,.26)}" +
      ".dpad-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:rgba(14,16,17,.74);border:1px solid rgba(210,198,170,.14);border-radius:12px;padding:8px 12px}" +
      ".dpad-group{display:flex;align-items:center;gap:6px;flex-wrap:wrap}" +
      ".pad-btn{min-width:38px;height:36px;min-height:36px;padding:0 10px;border-radius:9px;border:1px solid rgba(210,198,170,.22);background:rgba(226,221,208,.06);color:#ece5d3;font-size:.82rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:5px;user-select:none;-webkit-user-select:none}" +
      ".pad-btn:active,.pad-btn.on{background:rgba(207,169,92,.28);border-color:#f5c96b;color:#fff4d2}" +
      ".pad-btn.act{border-color:rgba(127,179,165,.45);color:#b9efe0}" +
      ".pad-btn.pick{border-color:rgba(207,169,92,.45);color:#f5d88e}" +
      ".topup-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}" +
      ".topup-card{padding:12px;border-radius:12px;border:1px solid rgba(210,198,170,.22);background:rgba(226,221,208,.05);color:#ece5d3;text-align:center}" +
      ".topup-card:hover{border-color:#f5c96b;background:rgba(245,201,107,.14)}" +
      ".topup-card b{display:block;font-size:1.05rem;color:#f5d88e;margin-bottom:4px}" +
      /* Vùng sáng nổi bật khi nhân vật đi tới gần đồ vật */
      ".hotspot.near{box-shadow:inset 0 0 0 2px rgba(245,209,118,.86),0 0 20px rgba(245,209,118,.36),inset 0 0 26px rgba(255,236,178,.24);animation:nearGlow 1.4s ease-in-out infinite}" +
      ".hotspot.near::after{opacity:1;transform:translateX(-50%) translateY(0);border-color:#f5c96b;color:#fff4d2}" +
      "@keyframes nearGlow{0%,100%{box-shadow:inset 0 0 0 2px rgba(245,209,118,.7),0 0 14px rgba(245,209,118,.26),inset 0 0 18px rgba(255,236,178,.16)}50%{box-shadow:inset 0 0 0 2.5px rgba(255,224,138,.98),0 0 26px rgba(245,209,118,.52),inset 0 0 30px rgba(255,236,178,.3)}}" +
      /* Khung chọn nút bằng bàn phím bên trong modal giải đố */
      "#closeCard button.kbd-focus{outline:2px solid #f5c96b!important;outline-offset:2px;box-shadow:0 0 0 4px rgba(245,201,107,.28)!important}" +
      ".modal-kbd-tip{margin-top:10px;font-size:.74rem;color:var(--ink-soft);opacity:.85}";
    document.head.appendChild(st);
  }

  /* 2. Xóa đoạn mô tả thừa dưới túi đồ & bỏ spoil trên tooltip đồ vật */
  function cleanUI(){
    var invServer = $("serverInv");
    if(invServer) invServer.style.display = "none";
    document.querySelectorAll(".save-hint").forEach(function(el){ el.style.display = "none"; });

    document.querySelectorAll(".hotspot").forEach(function(h){
      var lbl = h.getAttribute("aria-label") || "";
      /* Bỏ phần gợi ý trong ngoặc đơn và sau dấu · / : */
      var clean = lbl.replace(/\s*\([^)]*\)/g, "").replace(/\s*·.*$/, "").replace(/\s*:.*$/, "").trim();
      if(clean) h.setAttribute("aria-label", clean);
    });
  }

  /* 3. Đồng hồ đếm thời gian chơi thực (00:00) */
  function initLiveTimer(){
    var clock = $("gameClock");
    if(!clock || $("liveTimer")) return;
    var el = document.createElement("span");
    el.id = "liveTimer";
    el.className = "live-timer";
    el.title = "Thời gian chơi thực tế (tính điểm xếp hạng)";
    el.textContent = "⏱ 00:00";
    clock.insertAdjacentElement("afterend", el);

    var elapsed = 0;
    setInterval(function(){
      var intro = $("introOverlay"), end = $("endOverlay");
      if(intro && intro.classList.contains("open")) return;
      if(end && end.classList.contains("open")) return;
      if(typeof window.QD_SNAPSHOT === "function"){
        var snap = window.QD_SNAPSHOT();
        if(snap && snap.state && typeof snap.state.elapsedMs === "number"){
          elapsed = Math.max(0, Math.floor(snap.state.elapsedMs / 1000));
        } else {
          elapsed++;
        }
      } else {
        elapsed++;
      }
      var mm = Math.floor(elapsed / 60), ss = elapsed % 60;
      el.textContent = "⏱ " + (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
    }, 1000);
  }

  /* 4. Điều khiển bàn phím WASD + Mũi tên 4 hướng mượt + nút điều hướng ảo + F nhặt / E tương tác */
  function initSmoothControls(){
    var playerEl = $("player");
    var shellEl = $("sceneShell");
    if(!playerEl || !shellEl) return;

    var keys = { left:false, right:false, up:false, down:false };
    function modalOpen(){
      return ["introOverlay","closeOverlay","chatOverlay","endOverlay"].some(function(id){
        var el = $(id); return el && el.classList.contains("open");
      });
    }
    function setKeyFromEvent(e, down){
      var k = e.key;
      if(k === "ArrowLeft" || k === "a" || k === "A"){ keys.left = down; return true; }
      if(k === "ArrowRight" || k === "d" || k === "D"){ keys.right = down; return true; }
      if(k === "ArrowUp" || k === "w" || k === "W"){ keys.up = down; return true; }
      if(k === "ArrowDown" || k === "s" || k === "S"){ keys.down = down; return true; }
      return false;
    }

    function triggerNearest(onlyPickup){
      if(modalOpen()) return;
      if(!onlyPickup && currentNear && currentNear.offsetParent !== null && !currentNear.classList.contains("taken")){
        currentNear.click();
        return;
      }
      var activeScene = document.querySelector(".scene.active");
      if(!activeScene) return;
      var px = parseFloat(playerEl.style.left) || 24;
      var best = null, bestD = 22;
      activeScene.querySelectorAll(".hotspot:not(.taken)").forEach(function(h){
        var act = h.dataset.act || "";
        if(onlyPickup && !PICKUP_ACTS[act]) return;
        var cx = parseFloat(h.style.left) + parseFloat(h.style.width) / 2;
        var d = Math.abs(cx - px);
        if(d < bestD){ bestD = d; best = h; }
      });
      if(best){
        best.click();
      } else {
        var t = $("toast");
        if(t){
          t.textContent = onlyPickup ? "Không có đồ vật nhặt được ở gần đây." : "Hãy đi lại gần đồ vật hơn để tương tác.";
          t.classList.add("show");
          setTimeout(function(){ t.classList.remove("show"); }, 1800);
        }
      }
    }

    window.addEventListener("keydown", function(e){
      if(modalOpen()) return;
      if(setKeyFromEvent(e, true)){
        e.preventDefault();
        e.stopImmediatePropagation();
      } else if(e.key === "f" || e.key === "F"){
        e.preventDefault();
        e.stopImmediatePropagation();
        triggerNearest(true);
      } else if(e.key === "e" || e.key === "E"){
        e.preventDefault();
        e.stopImmediatePropagation();
        triggerNearest(false);
      }
    }, true);

    window.addEventListener("keyup", function(e){
      if(setKeyFromEvent(e, false)){
        e.stopImmediatePropagation();
      }
    }, true);

    window.addEventListener("blur", function(){ keys.left = keys.right = keys.up = keys.down = false; });

    /* Cập nhật vùng sáng (.near) cho đồ vật gần nhân vật nhất */
    var currentNear = null;
    function updateNearbyGlow(){
      var activeScene = document.querySelector(".scene.active");
      if(!activeScene || modalOpen()){
        if(currentNear){ currentNear.classList.remove("near"); currentNear = null; }
        return;
      }
      var px = parseFloat(playerEl.style.left); if(isNaN(px)) px = 24;
      var best = null, bestD = 16;
      activeScene.querySelectorAll(".hotspot:not(.taken)").forEach(function(h){
        var left = parseFloat(h.style.left) || 0;
        var width = parseFloat(h.style.width) || 0;
        var cx = left + width / 2;
        var inside = px >= left - 3 && px <= left + width + 3;
        var d = inside ? Math.abs(cx - px) * 0.45 : Math.abs(cx - px);
        if(d < bestD){ bestD = d; best = h; }
      });
      if(best !== currentNear){
        if(currentNear) currentNear.classList.remove("near");
        currentNear = best;
        if(currentNear) currentNear.classList.add("near");
      }
    }

    /* Vòng lặp 60fps riêng cho WASD/Mũi tên 4 hướng mượt + cập nhật vùng sáng đồ vật */
    var last = performance.now();
    function tick(now){
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if(!modalOpen() && (keys.left || keys.right || keys.up || keys.down)){
        var dx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
        var dy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
        var px = parseFloat(playerEl.style.left); if(isNaN(px)) px = 24;
        var py = parseFloat(playerEl.style.top); if(isNaN(py)) py = 93;
        if(dx !== 0){
          px = Math.max(6, Math.min(94, px + dx * 34 * dt));
          playerEl.classList.toggle("flip", dx < 0);
        }
        if(dy !== 0){
          py = Math.max(84, Math.min(97, py + dy * 14 * dt));
        }
        var sc = 0.86 + Math.max(0, Math.min(1, (py - 84) / 13)) * 0.26;
        playerEl.style.left = px + "%";
        playerEl.style.top = py + "%";
        playerEl.style.transform = "translate(-50%,-100%) scale(" + sc.toFixed(3) + ")";
        playerEl.style.zIndex = py > 90 ? 7 : 6;
        playerEl.classList.add("walking");
        /* Cập nhật quầng đèn pin ở Chương 2 nếu đang cúp điện */
        var bm = $("blackoutMask");
        if(bm && bm.classList.contains("on")){
          bm.style.setProperty("--fx", px.toFixed(1) + "%");
          bm.style.setProperty("--fy", (py - 22).toFixed(1) + "%");
        }
      }
      updateNearbyGlow();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* Thanh nút điều hướng trực quan (← ↑ ↓ → + Nhặt F + Tương tác E) */
    var oldHint = document.querySelector(".controls-hint");
    if(oldHint){
      var bar = document.createElement("div");
      bar.className = "dpad-bar";
      bar.innerHTML =
        '<div class="dpad-group">' +
          '<button class="pad-btn" type="button" data-dir="left" title="Đi trái (A / ←)">←</button>' +
          '<button class="pad-btn" type="button" data-dir="up" title="Đi lên (W / ↑)">↑</button>' +
          '<button class="pad-btn" type="button" data-dir="down" title="Đi xuống (S / ↓)">↓</button>' +
          '<button class="pad-btn" type="button" data-dir="right" title="Đi phải (D / →)">→</button>' +
          '<span style="font-size:.76rem;color:var(--ink-soft);margin-left:4px">WASD / Mũi tên</span>' +
        '</div>' +
        '<div class="dpad-group">' +
          '<button class="pad-btn pick" type="button" id="btnPadPick">Nhặt đồ (F)</button>' +
          '<button class="pad-btn act" type="button" id="btnPadAct">Tương tác (E)</button>' +
        '</div>';
      oldHint.replaceWith(bar);

      bar.querySelectorAll("[data-dir]").forEach(function(btn){
        var dir = btn.dataset.dir;
        function start(ev){ ev.preventDefault(); keys[dir] = true; btn.classList.add("on"); }
        function stop(){ keys[dir] = false; btn.classList.remove("on"); }
        btn.addEventListener("mousedown", start);
        btn.addEventListener("mouseup", stop);
        btn.addEventListener("mouseleave", stop);
        btn.addEventListener("touchstart", start, { passive:false });
        btn.addEventListener("touchend", stop);
      });
      $("btnPadPick").addEventListener("click", function(){ triggerNearest(true); });
      $("btnPadAct").addEventListener("click", function(){ triggerNearest(false); });
    }
  }

  /* 5. Dùng sai đồ vật -> báo lỗi ngắn gọn, KHÔNG hiện lại thoại cốt truyện */
  function initWrongItemGuard(){
    var shell = $("sceneShell");
    if(!shell) return;
    shell.addEventListener("click", function(e){
      var hs = e.target.closest(".hotspot");
      if(!hs) return;
      var selSlot = document.querySelector("#inventory .slot.selected");
      if(!selSlot) return; /* Không cầm đồ -> cho phép tương tác cốt truyện bình thường */

      var itemId = selSlot.dataset.item || "";
      var act = hs.dataset.act || "";
      var allowed = VALID_ITEM_USES[act];
      /* Chi chan khi hotspot nay that su la diem dung vat pham. Cua va NPC khong co
         trong VALID_ITEM_USES nen van tuong tac binh thuong khi dang cam do. */
      if(allowed && allowed.indexOf(itemId) === -1){
        e.preventDefault();
        e.stopImmediatePropagation();
        var dEl = $("dialogueText");
        if(dEl) dEl.innerHTML = '<span class="who">Hệ thống:</span> Vật phẩm đang cầm không dùng được ở đây.';
        var tEl = $("toast");
        if(tEl){
          tEl.textContent = "Sai vật phẩm! Hãy chọn đúng đồ hoặc bỏ chọn để quan sát.";
          tEl.classList.add("show");
          setTimeout(function(){ tEl.classList.remove("show"); }, 2200);
        }
        try {
          var C = window.AudioContext || window.webkitAudioContext;
          if(C){
            var ctx = new C(), o = ctx.createOscillator(), g = ctx.createGain();
            o.type = "sawtooth"; o.frequency.setValueAtTime(175, ctx.currentTime);
            g.gain.setValueAtTime(0.05, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
            o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.16);
          }
        } catch(err){}
      }
    }, true);
  }

  /* 6. Hệ thống lượt gợi ý + Nạp tiền giả lập mua thêm gợi ý + Hint ngắn gọn */
  function initHintsAndTopup(){
    var btnHint = $("btnHint");
    if(!btnHint) return;
    var chap = detectChapter();
    var hintCount = 3;
    var usedCount = 0;
    var loggedIn = false;

    function usedTotal(){
      var base = (typeof window.QD_HINTS_USED_BASE === "number") ? window.QD_HINTS_USED_BASE : 0;
      return base + usedCount;
    }
    function notifyHintUsed(){
      if(typeof window.QD_ON_HINT_USED === "function"){
        try { window.QD_ON_HINT_USED(usedTotal()); } catch(e){}
      }
    }

    var badge = document.createElement("span");
    badge.className = "hint-badge";
    badge.id = "hintCountBadge";
    badge.textContent = "3";
    btnHint.appendChild(badge);

    var topupBtn = document.createElement("button");
    topupBtn.type = "button";
    topupBtn.className = "topup-pill";
    topupBtn.id = "btnTopupHint";
    topupBtn.textContent = "+ Nạp gợi ý";
    btnHint.insertAdjacentElement("afterend", topupBtn);

    function syncBadge(){ badge.textContent = String(hintCount); }
    function loadGuestHints(){
      try {
        var v = localStorage.getItem("qd_guest_hints");
        if(v === null){ localStorage.setItem("qd_guest_hints", "3"); return 3; }
        return Math.max(0, parseInt(v, 10) || 0);
      } catch(e){ return 3; }
    }
    function saveGuestHints(n){ try { localStorage.setItem("qd_guest_hints", String(n)); } catch(e){} }

    if(window.QD && typeof QD.isLoggedIn === "function" && QD.isLoggedIn()){
      QD.api("me").then(function(res){
        if(res && res.data){
          loggedIn = true;
          hintCount = parseInt(res.data.luot_goi_y, 10) || 0;
          syncBadge();
        }
      }, function(){
        loggedIn = false;
        hintCount = loadGuestHints();
        syncBadge();
      });
    } else {
      loggedIn = false;
      hintCount = loadGuestHints();
      syncBadge();
    }

    function openCustomModal(html){
      var ov = $("closeOverlay"), card = $("closeCard");
      if(!ov || !card) return;
      card.innerHTML = html;
      ov.classList.add("open");
      card.querySelectorAll("[data-close]").forEach(function(b){
        b.addEventListener("click", function(){ ov.classList.remove("open"); });
      });
    }

    function openTopupModal(){
      openCustomModal(
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>Nạp thêm lượt gợi ý (Demo)</h2>' +
        '<p class="sub">Hiện còn <b>' + hintCount + ' lượt gợi ý</b>. Chọn gói nạp giả lập để tiếp tục điều tra:</p>' +
        '<div class="topup-grid">' +
          '<button class="topup-card" type="button" data-pack="5"><b>+5 lượt gợi ý</b><span>10.000đ · MoMo / QR Demo</span></button>' +
          '<button class="topup-card" type="button" data-pack="15"><b>+15 lượt gợi ý</b><span>20.000đ · Tiết kiệm nhất</span></button>' +
        '</div>' +
        '<p id="topupMsg" class="sub">Đây là chức năng mô phỏng phục vụ đồ án, không trừ tiền thật.</p>'
      );
      $("closeCard").querySelectorAll("[data-pack]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var pack = parseInt(btn.dataset.pack, 10);
          if(loggedIn && window.QD){
            QD.api("topup_hints", { method:"POST", body:{ goi:pack } }).then(function(r){
              hintCount = (r && r.data && r.data.luot_goi_y != null) ? r.data.luot_goi_y : (hintCount + pack);
              syncBadge();
              $("closeOverlay").classList.remove("open");
              var t = $("toast"); if(t){ t.textContent = "Nạp thành công +" + pack + " lượt gợi ý (Demo)!"; t.classList.add("show"); setTimeout(function(){ t.classList.remove("show"); }, 2500); }
            }, function(){ $("topupMsg").textContent = "Lỗi kết nối máy chủ khi nạp gợi ý."; });
          } else {
            hintCount += pack;
            saveGuestHints(hintCount);
            syncBadge();
            $("closeOverlay").classList.remove("open");
            var t = $("toast"); if(t){ t.textContent = "Nạp thành công +" + pack + " lượt gợi ý (Khách Demo)!"; t.classList.add("show"); setTimeout(function(){ t.classList.remove("show"); }, 2500); }
          }
        });
      });
    }

    topupBtn.addEventListener("click", openTopupModal);

    /* Chặn nút Gợi ý mặc định để trừ lượt & hiển thị hint ngắn gọn không spoil */
    btnHint.addEventListener("click", function(e){
      var intro = $("introOverlay");
      if(intro && intro.classList.contains("open")) return;
      e.preventDefault();
      e.stopImmediatePropagation();

      if(hintCount <= 0){
        openTopupModal();
        return;
      }

      /* Luôn hiển thị gợi ý ngắn gọn không lộ đáp án (SHORT_HINTS),
         lấy đúng chỉ số câu chưa giải hiện tại từ QD_CHAPTER_HINT (hoặc #objectiveText) để không bao giờ lệch câu. */
      var list = SHORT_HINTS[chap] || SHORT_HINTS[1];
      var idx = -1;
      if(typeof window.QD_CHAPTER_HINT === "function"){
        try {
          var rawHint = window.QD_CHAPTER_HINT() || "";
          var sm = rawHint.match(/Câu\s+\d+\.(\d+)/i);
          if(sm) idx = parseInt(sm[1], 10) - 1;
        } catch(e){}
      }
      if(idx < 0 || idx >= list.length){
        var objText = ($("objectiveText") && $("objectiveText").textContent) || "";
        var m = objText.match(/\[(\d+)\/(\d+)\]/);
        idx = m ? parseInt(m[1], 10) : 0;
      }
      var shortText = list[Math.max(0, Math.min(idx, list.length - 1))] || "Hãy quan sát kỹ các đồ vật xung quanh và đối chiếu với sổ ghi chép.";

      function showHintModal(){
        openCustomModal(
          '<button class="close-x" type="button" data-close>✕</button>' +
          '<h2>Gợi ý ngắn</h2>' +
          '<p>' + shortText + '</p>' +
          '<p class="sub">Lượt gợi ý còn lại: <b>' + hintCount + '</b></p>' +
          '<button class="btn" type="button" data-close>Đã hiểu</button>'
        );
      }

      if(loggedIn && window.QD){
        QD.api("use_hint", { method:"POST" }).then(function(r){
          hintCount = (r && r.data && r.data.luot_goi_y != null) ? r.data.luot_goi_y : Math.max(0, hintCount - 1);
          usedCount++;
          syncBadge();
          notifyHintUsed();
          showHintModal();
        }, function(err){
          if(err && err.status === 402){ hintCount = 0; syncBadge(); openTopupModal(); }
          else {
            var t = $("toast");
            if(t){ t.textContent = "Không kết nối được máy chủ để trừ lượt gợi ý. Thử lại sau."; t.classList.add("show"); setTimeout(function(){ t.classList.remove("show"); }, 2600); }
          }
        });
      } else {
        hintCount = Math.max(0, hintCount - 1);
        usedCount++;
        saveGuestHints(hintCount);
        syncBadge();
        notifyHintUsed();
        showHintModal();
      }
    }, true);
  }

  /* 7. Chơi câu đố trong modal (#closeOverlay) hoàn toàn bằng bàn phím:
        - Mũi tên / WASD: chọn qua lại giữa các nút
        - Enter / Space / E: bấm (hoặc giữ) nút đang chọn
        - Phím số 1..9: bấm nhanh nút tương ứng (hoặc nhập thẳng mã két 4 số ở Chương 5)
        - Thanh trượt (range): ← / → để kéo mượt */
  function initModalKeyboard(){
    var ov = $("closeOverlay"), card = $("closeCard");
    if(!ov || !card) return;
    var focusIdx = 0;
    var holdingBtn = null;

    function getBtns(){
      return Array.prototype.slice.call(card.querySelectorAll("button:not(.close-x):not([disabled])")).filter(function(b){
        return b.offsetParent !== null;
      });
    }
    function applyFocus(idx){
      var btns = getBtns();
      btns.forEach(function(b){ b.classList.remove("kbd-focus"); });
      if(!btns.length) return null;
      focusIdx = ((idx % btns.length) + btns.length) % btns.length;
      btns[focusIdx].classList.add("kbd-focus");
      return btns[focusIdx];
    }

    function clearKbdFocus(){
      card.querySelectorAll(".kbd-focus").forEach(function(b){ b.classList.remove("kbd-focus"); });
    }
    card.addEventListener("pointerdown", clearKbdFocus);

    var obs = new MutationObserver(function(){
      if(ov.classList.contains("open")){
        focusIdx = -1;
        clearKbdFocus();
        if(!card.querySelector(".modal-kbd-tip")){
          var tip = document.createElement("div");
          tip.className = "modal-kbd-tip";
          tip.textContent = "Bàn phím: W A S D / ↑ ↓ ← → thao tác trực tiếp · Space / Enter giữ hoặc xác nhận · 1-9 chọn nhanh · Esc đóng";
          card.appendChild(tip);
        }
      }
    });
    obs.observe(ov, { attributes:true, attributeFilter:["class"] });
    obs.observe(card, { childList:true });

    window.addEventListener("keydown", function(e){
      if(!ov.classList.contains("open")) return;
      if(e.target && (e.target.tagName === "INPUT" && e.target.type !== "range" || e.target.tagName === "TEXTAREA")) return;

      /* Nếu đang ở két sắt 4 số (.pad): phím 0-9, Backspace, Enter nhập trực tiếp */
      var safePad = card.querySelector("#safePad");
      if(safePad){
        if(/^[0-9]$/.test(e.key)){
          var kb = safePad.querySelector('button[data-k="' + e.key + '"]');
          if(kb){ e.preventDefault(); kb.click(); }
          return;
        }
        if(e.key === "Backspace"){
          var del = safePad.querySelector('button[data-k="Xóa"]');
          if(del){ e.preventDefault(); del.click(); }
          return;
        }
        if(e.key === "Enter"){
          var op = safePad.querySelector('button[data-k="Mở"]');
          if(op){ e.preventDefault(); op.click(); }
          return;
        }
      }

      /* Nếu có thanh trượt range trong modal: bấm thẳng ← / → hoặc A / D để kéo trực tiếp */
      var slider = card.querySelector('input[type="range"]');
      if(slider && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "a" || e.key === "A" || e.key === "d" || e.key === "D")){
        e.preventDefault();
        var step = parseFloat(slider.step) || 2;
        var goRight = (e.key === "ArrowRight" || e.key === "d" || e.key === "D");
        slider.value = String(parseFloat(slider.value) + (goRight ? step * 2 : -step * 2));
        slider.dispatchEvent(new Event("input", { bubbles:true }));
        return;
      }

      var btns = getBtns();
      if(!btns.length) return;

      /* Thao tác trực tiếp theo hướng bàn phím (chốt cửa chữ L, xoay chậu cây, trượt chốt hộp...) */
      function findBtnByRe(re){
        return btns.find(function(b){ return re.test((b.textContent || "").toLowerCase()); });
      }
      var isDown = (e.key === "ArrowDown" || e.key === "s" || e.key === "S");
      var isUp = (e.key === "ArrowUp" || e.key === "w" || e.key === "W");
      var isLeft = (e.key === "ArrowLeft" || e.key === "a" || e.key === "A");
      var isRight = (e.key === "ArrowRight" || e.key === "d" || e.key === "D");

      var dirMatch = null;
      if(isDown) dirMatch = findBtnByRe(/đẩy xuống|xuống|↓|thả nam châm/);
      else if(isUp) dirMatch = findBtnByRe(/kéo thẳng|lên|↑|kéo lên từ từ/);
      else if(isLeft) dirMatch = findBtnByRe(/sang trái|xoay trái|ngược chiều|←|↺/);
      else if(isRight) dirMatch = findBtnByRe(/sang phải|xoay phải|thuận chiều|→|↻/);

      function firePress(el){
        if(typeof PointerEvent === "function"){
          el.dispatchEvent(new PointerEvent("pointerdown", { bubbles:true, pointerId:1, pointerType:"mouse", isPrimary:true }));
        }
        el.dispatchEvent(new MouseEvent("mousedown", { bubbles:true }));
      }
      function fireRelease(el){
        if(typeof PointerEvent === "function"){
          el.dispatchEvent(new PointerEvent("pointerup", { bubbles:true, pointerId:1, pointerType:"mouse", isPrimary:true }));
        }
        el.dispatchEvent(new MouseEvent("mouseup", { bubbles:true }));
      }

      if(dirMatch){
        e.preventDefault();
        var di = btns.indexOf(dirMatch);
        if(di >= 0) applyFocus(di);
        if(!e.repeat){
          holdingBtn = dirMatch;
          firePress(dirMatch);
          dirMatch.click();
        }
        return;
      }

      /* Phím số 1..9 bấm nhanh nút tương ứng */
      if(/^[1-9]$/.test(e.key)){
        var n = parseInt(e.key, 10) - 1;
        if(btns[n]){
          e.preventDefault();
          applyFocus(n);
          btns[n].click();
        }
        return;
      }

      if(isRight || isDown){
        e.preventDefault();
        applyFocus(focusIdx + 1);
      } else if(isLeft || isUp){
        e.preventDefault();
        applyFocus(focusIdx - 1);
      } else if(e.key === "Enter" || e.key === " " || e.key === "e" || e.key === "E"){
        e.preventDefault();
        var cur = btns[focusIdx] || applyFocus(0);
        if(!cur) return;
        if(!e.repeat){
          holdingBtn = cur;
          firePress(cur);
          cur.click();
        }
      }
    }, true);

    window.addEventListener("keyup", function(e){
      if(holdingBtn && ["Enter"," ","e","E","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","W","a","A","s","S","d","D"].indexOf(e.key) >= 0){
        if(typeof PointerEvent === "function"){
          holdingBtn.dispatchEvent(new PointerEvent("pointerup", { bubbles:true, pointerId:1, pointerType:"mouse", isPrimary:true }));
        }
        holdingBtn.dispatchEvent(new MouseEvent("mouseup", { bubbles:true }));
        holdingBtn = null;
      }
    }, true);
  }

  /* 8. Phím số 1..9 chọn nhanh vật phẩm trong túi đồ + phím 0/Esc cất đồ + bảng phím tắt gọn bên phải */
  function initInventoryHotkeys(){
    var invEl = $("inventory");
    if(!invEl) return;

    function badgeSlots(){
      var slots = invEl.querySelectorAll(".slot.filled");
      slots.forEach(function(sl, i){
        var k = sl.querySelector(".slot-key");
        if(!k){
          k = document.createElement("span");
          k.className = "slot-key";
          sl.appendChild(k);
        }
        k.textContent = String(i + 1);
      });
    }
    badgeSlots();
    if("MutationObserver" in window){
      new MutationObserver(badgeSlots).observe(invEl, { childList:true, subtree:false });
    }

    /* Cập nhật nhãn Túi đồ có gợi ý phím 1-9 */
    var invHead = document.querySelector(".inv-label, .inv-title, .inventory-title, .inv-head");
    if(invHead && invHead.textContent.indexOf("1") === -1){
      invHead.textContent = "TÚI ĐỒ · PHÍM 1–9";
    }

    /* Thêm hộp phím tắt gọn ở cột phải */
    var side = document.querySelector(".game-side");
    if(side && !$("kbdLegend")){
      var leg = document.createElement("div");
      leg.id = "kbdLegend";
      leg.className = "kbd-legend";
      leg.innerHTML =
        '<div class="kbd-legend-title">ĐIỀU KHIỂN NHANH</div>' +
        '<div class="kbd-grid">' +
          '<span><kbd>WASD</kbd> / <kbd>↑↓←→</kbd> Di chuyển</span>' +
          '<span><kbd>E</kbd> Tương tác</span>' +
          '<span><kbd>F</kbd> Nhặt đồ gần</span>' +
          '<span><kbd>1</kbd>–<kbd>9</kbd> Chọn / cất đồ</span>' +
          '<span><kbd>0</kbd> / <kbd>Esc</kbd> Bỏ cầm đồ</span>' +
        '</div>';
      side.appendChild(leg);
    }

    function modalOpen(){
      return ["introOverlay","closeOverlay","chatOverlay","endOverlay"].some(function(id){
        var el = $(id); return el && el.classList.contains("open");
      });
    }

    window.addEventListener("keydown", function(e){
      if(modalOpen()) return;
      var tag = (e.target && e.target.tagName || "").toUpperCase();
      if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if(/^[1-9]$/.test(e.key)){
        var idx = parseInt(e.key, 10) - 1;
        var slots = invEl.querySelectorAll(".slot.filled");
        if(slots[idx]){
          e.preventDefault();
          slots[idx].click();
        }
        return;
      }
      if(e.key === "0" || e.key === "Escape"){
        var sel = invEl.querySelector(".slot.selected");
        if(sel){
          e.preventDefault();
          sel.click();
        }
      }
    });
  }

  /* Truong phu luu o localStorage gan theo tai khoan + ma_luu (khong doi DB). */
  function getExtraAccKey(){
    var logged = (window.QD && typeof QD.isLoggedIn === "function" && QD.isLoggedIn()) ||
      (function(){ try { return localStorage.getItem("qd_logged_in") === "1"; } catch(e){ return false; } })();
    if(!logged) return "";
    var u = (window.QD && typeof QD.getUser === "function" && QD.getUser()) || "";
    if(!u){ try { u = localStorage.getItem("qd_user") || ""; } catch(e){} }
    return encodeURIComponent(String(u || "").trim().toLowerCase());
  }
  /* Tai khoan tai thoi diem mo trang: tranh ghi cheo khi doi tk giua tab. */
  var OWNER_ACC = getExtraAccKey();
  window.QD_UX_OWNER = OWNER_ACC;
  window.QD_UX_SAVE_EXTRA = function(maLuu, state){
    var acc = getExtraAccKey();
    if(!maLuu || !acc || acc !== OWNER_ACC) return;
    try { localStorage.setItem("qd_save_extra_u_" + acc + "_" + maLuu, JSON.stringify(state || {})); } catch(e){}
  };
  window.QD_UX_LOAD_EXTRA = function(maLuu){
    var acc = getExtraAccKey();
    if(!maLuu || !acc) return null;
    try {
      var s = localStorage.getItem("qd_save_extra_u_" + acc + "_" + maLuu);
      return s ? JSON.parse(s) : null;
    } catch(e){ return null; }
  };

  /* 9. Dẫn chuyện mở đầu dạng 3 thẻ slide (Bối cảnh -> Manh mối & Mục tiêu -> Cách chơi nhanh) cho cả 6 chương */
  var STORY_BRIEFS = {
    1: {
      stamp: "CHƯƠNG 01 · 10/03/1998 · 08:00 SÁNG",
      place: "Nhà trọ Sáu Lành · Hẻm 41 Nguyễn Trãi, Quận 5",
      cta: "Trèo cửa sổ vào Phòng trọ số 4 →",
      slides: [
        {
          kicker: "PHẦN 1 / 3 · MỞ ĐẦU VỤ ÁN",
          title: "Chú Bảo biến mất cùng sự thật sau 6 chuyến hàng",
          body: "Chú Đặng Quốc Bảo giữ sổ giao hàng của Công ty Vận tải Hòa Bình. Chú phát hiện quản lý Phạm Đức Long sửa số cân để rút thuốc đắt tiền tuồn ra chợ đen. Trước khi mất tích, chú xé 6 trang sổ thật đóng dấu quạ đen, giấu dọc tuyến đường cuối cùng."
        },
        {
          kicker: "PHẦN 2 / 3 · NHIỆM VỤ CHƯƠNG 1",
          title: "Tìm Trang sổ số 1 trước mốc 09:40",
          body: "Bạn vào vai Đặng Minh An, cháu chú Bảo. Phòng trọ số 4 của chú bị gài chốt từ bên trong, có người lạ liên tục dò hỏi. Hãy trèo cửa sổ vào phòng, lần theo thói quen của chú Bảo để lấy Trang sổ số 1 và vật dẫn đường sang địa điểm kế tiếp."
        },
        {
          kicker: "PHẦN 3 / 3 · CÁCH ĐIỀU TRA NHANH",
          title: "3 thao tác cơ bản để phá án",
          guide: true
        }
      ]
    },
    2: {
      stamp: "CHƯƠNG 02 · 10/03/1998 · 10:30 TRƯA",
      place: "Rạp chiếu bóng Lệ Thanh (1962) · Chợ Lớn",
      cta: "Bước vào sảnh rạp Lệ Thanh →",
      slides: [
        {
          kicker: "PHẦN 1 / 3 · DẪN CHUYỆN TỪ CHƯƠNG 1",
          title: "Cuống vé ghế G7 dẫn tới rạp chiếu bóng cũ",
          body: "Kẹp cùng Trang sổ số 1 là cuống vé rạp Lệ Thanh hàng ghế G7 ngày 24/02. Chú Bảo từng hẹn gặp người quen tại buổi chiếu muộn ở đây trước khi biến mất."
        },
        {
          kicker: "PHẦN 2 / 3 · NHIỆM VỤ CHƯƠNG 2",
          title: "Giải mã cuộn phim 35mm & tìm Trang sổ số 2 (hạn 12:10)",
          body: "Đối chiếu sổ vé ở quầy chị Phượng, mượn đèn pin soi kỹ hàng ghế G7, lắp phim lên máy chiếu 35mm và cẩn thận khi cả rạp đột ngột cúp điện giữa chừng."
        },
        {
          kicker: "PHẦN 3 / 3 · LƯU Ý ĐIỀU TRA",
          title: "Đèn pin & bằng chứng đối chất",
          guide: true
        }
      ]
    },
    3: {
      stamp: "CHƯƠNG 03 · 10/03/1998 · 14:00 CHIỀU",
      place: "Tiệm sửa radio Chính Phát · Khu Nhật Tảo, Quận 10",
      cta: "Tới trước cửa sắt tiệm radio →",
      slides: [
        {
          kicker: "PHẦN 1 / 3 · DẪN CHUYỆN TỪ CHƯƠNG 2",
          title: "Nắp hộp phim khắc tay chỉ về khu chợ điện tử Nhật Tảo",
          body: "Ông Tư ở rạp Lệ Thanh đã trao Trang sổ số 2 cùng nắp hộp phim có khắc địa chỉ tiệm radio Chính Phát. Nơi đây chú Bảo từng gửi sửa một chiếc radio cũ mang theo bí mật."
        },
        {
          kicker: "PHẦN 2 / 3 · NHIỆM VỤ CHƯƠNG 3",
          title: "Gõ đúng mật hiệu, dò sóng & lấy Trang sổ số 3 (hạn 16:20)",
          body: "Gõ cửa theo nhịp riêng chú Bảo ghi trong sổ bìa đen, tìm đúng chiếc radio của chú trong kho linh kiện, ghép đồ lấy chiếc vít rơi và cẩn thận khi đàn em của Long tới tiệm."
        },
        {
          kicker: "PHẦN 3 / 3 · LƯU Ý ĐIỀU TRA",
          title: "Ghép đồ & quan sát kỹ mạch điện",
          guide: true
        }
      ]
    },
    4: {
      stamp: "CHƯƠNG 04 · 10/03/1998 · 23:10 ĐÊM MƯA",
      place: "Bến xe Chợ Lớn · Tuyến Sài Gòn - Cần Thơ",
      cta: "Bước vào sảnh chờ bến xe →",
      slides: [
        {
          kicker: "PHẦN 1 / 3 · DẪN CHUYỆN TỪ CHƯƠNG 3",
          title: "Tấm vé xe đò cũ kẹp trong ống thông gió",
          body: "Rời khu Nhật Tảo cùng Trang sổ số 3, An cầm trong tay tấm vé xe đò chuyến đêm Sài Gòn - Cần Thơ. Dưới cơn mưa đêm 23:10, chuyến xe sắp xuất bến sớm hơn lịch."
        },
        {
          kicker: "PHẦN 2 / 3 · NHIỆM VỤ CHƯƠNG 4",
          title: "Tìm đúng xe số 7 & mở hộp đồ 3 chốt (hạn 00:30)",
          body: "Soi bảng giờ bị mưa nhòe, đối chiếu sổ bán vé để mượn đèn pin, phân biệt xe số 7 thật với xe số 9 đánh lạc hướng và thuyết phục tài xế Năm bằng 2 bằng chứng."
        },
        {
          kicker: "PHẦN 3 / 3 · LƯU Ý ĐIỀU TRA",
          title: "Đua với giờ xuất bến",
          guide: true
        }
      ]
    },
    5: {
      stamp: "CHƯƠNG 05 · 11/03/1998 · 05:00 RẠNG SÁNG",
      place: "Nhà thuốc An Bình · Quận 10",
      cta: "Bước vào quầy thuốc An Bình →",
      slides: [
        {
          kicker: "PHẦN 1 / 3 · DẪN CHUYỆN TỪ CHƯƠNG 4",
          title: "Nhãn thùng thuốc lô 114 dẫn về điểm tiêu thụ",
          body: "Sau đêm mưa ở bến xe Chợ Lớn, An đã có 4 trang sổ và nhãn thùng thuốc lô 114. Trời vừa hửng sáng 05:00, An tìm tới Nhà thuốc An Bình nơi lô thuốc bị rút ruột được giao tới."
        },
        {
          kicker: "PHẦN 2 / 3 · NHIỆM VỤ CHƯƠNG 5",
          title: "Lật tẩy lọ thuốc thiếu cân & mở két sắt 4 số (hạn 07:10)",
          body: "Dùng cân tiểu ly tìm lọ thuốc nhẹ bất thường, đối chất phụ tá Khoa, hơ nhãn mực chìm trên đèn cồn để tìm ngày tháng mở chiếc két sắt 4 số duy nhất trong cả vụ án."
        },
        {
          kicker: "PHẦN 3 / 3 · LƯU Ý ĐIỀU TRA",
          title: "Cẩn thận cuộc gọi bất ngờ của Long",
          guide: true
        }
      ]
    },
    6: {
      stamp: "CHƯƠNG 06 · 11/03/1998 · 07:30 SÁNG",
      place: "Nhà in Mực Tím · Quận 1 · Hồi kết",
      cta: "Tới cửa Nhà in Mực Tím →",
      slides: [
        {
          kicker: "PHẦN 1 / 3 · DẪN CHUYỆN TỪ CHƯƠNG 5",
          title: "Bản in thử dính mực tím & giờ kiểm tra sổ 09:00",
          body: "Chỉ còn 90 phút trước giờ thanh tra kiểm tra sổ sách. Bản in thử dính mực tím từ két sắt Nhà thuốc An Bình chỉ thẳng tới Nhà in Mực Tím ở Quận 1, nơi chú Bảo đang ẩn náu suốt 11 ngày."
        },
        {
          kicker: "PHẦN 2 / 3 · NHIỆM VỤ CHƯƠNG CUỐI",
          title: "In bản sao, mở vách gác lưu trữ & đoàn tụ chú Bảo (hạn 09:00)",
          body: "Chứng minh thân phận với ông Mực, ghép bản thảo, chọn đúng bản kẽm 218 kg để in bản sao Trang 5, mở lối lên gác gặp chú Bảo và xử lý cuộc đối đầu cuối cùng với quản lý Long."
        },
        {
          kicker: "PHẦN 3 / 3 · SẴN SÀNG PHÁ ÁN",
          title: "Hoàn tất 6 trang sổ quạ đen",
          guide: true
        }
      ]
    }
  };

  function initStoryBriefing(){
    var ov = $("introOverlay");
    var startBtn = $("btnStart");
    if(!ov || !startBtn) return;
    var chap = detectChapter();
    var data = STORY_BRIEFS[chap] || STORY_BRIEFS[1];
    var card = ov.querySelector(".card, .modal, .close-card") || ov.firstElementChild;
    if(!card) return;

    /* Giữ nguyên #btnStart ẩn bên trong để kích hoạt đúng logic startChapter của từng game*.js */
    startBtn.style.display = "none";
    var wrap = document.createElement("div");
    wrap.className = "brief-wrap";
    var step = 0;

    function finishBrief(){
      startBtn.click();
    }

    function renderSlide(){
      var s = data.slides[step];
      var isLast = step === data.slides.length - 1;
      var dots = data.slides.map(function(_, i){
        return '<span class="brief-dot' + (i === step ? ' on' : '') + '"></span>';
      }).join("");
      var bodyHtml = s.guide
        ? '<div class="brief-guide">' +
            '<div class="bg-row"><span class="bg-ic">🚶</span><div><b>Di chuyển:</b> Chạm thẳng xuống sàn, dùng phím <code>WASD / Mũi tên</code> (PC) hoặc thanh mũi tên cảm ứng (Mobile).</div></div>' +
            '<div class="bg-row"><span class="bg-ic">✨</span><div><b>Tương tác:</b> Lại gần đồ vật sẽ tự phát sáng viền vàng. Chạm vào vật hoặc bấm <code>E</code> (tương tác) / <code>F</code> (nhặt đồ).</div></div>' +
            '<div class="bg-row"><span class="bg-ic">🎒</span><div><b>Túi đồ &amp; Gợi ý:</b> Chạm vật phẩm hoặc bấm phím <code>1–9</code> để cầm trên tay. Cần định hướng? Bấm nút <b>Gợi ý</b> trên thanh đỏ.</div></div>' +
          '</div>'
        : '<p class="brief-body">' + s.body + '</p>';

      wrap.innerHTML =
        '<div class="brief-top">' +
          '<span class="brief-stamp">' + data.stamp + '</span>' +
          '<button class="brief-skip" type="button" id="briefSkip">Bỏ qua ✕</button>' +
        '</div>' +
        '<div class="brief-place">' + data.place + '</div>' +
        '<div class="brief-kicker">' + s.kicker + '</div>' +
        '<h2 class="brief-title">' + s.title + '</h2>' +
        bodyHtml +
        '<div class="brief-foot">' +
          '<div class="brief-dots">' + dots + '</div>' +
          '<div class="brief-btns">' +
            (step > 0 ? '<button class="btn ghost small" type="button" id="briefPrev">← Quay lại</button>' : '') +
            '<button class="btn small" type="button" id="briefNext">' + (isLast ? data.cta : 'Tiếp tục →') + '</button>' +
          '</div>' +
        '</div>';

      var skip = $("briefSkip"), prev = $("briefPrev"), next = $("briefNext");
      if(skip) skip.onclick = finishBrief;
      if(prev) prev.onclick = function(){ step = Math.max(0, step - 1); renderSlide(); };
      if(next) next.onclick = function(){ if(isLast) finishBrief(); else { step++; renderSlide(); } };
    }

    /* Ẩn nội dung tĩnh cũ trong card, giữ nguyên #btnStart trong DOM */
    Array.prototype.forEach.call(card.children, function(ch){
      if(ch !== startBtn) ch.style.display = "none";
    });
    card.appendChild(wrap);
    renderSlide();

    /* Hỗ trợ bấm Enter / mũi tên phải để qua nhanh các thẻ dẫn chuyện */
    window.addEventListener("keydown", function(e){
      if(!ov.classList.contains("open")) return;
      if(e.key === "Enter" || e.key === "ArrowRight"){
        e.preventDefault();
        if(step >= data.slides.length - 1) finishBrief();
        else { step++; renderSlide(); }
      } else if(e.key === "ArrowLeft" && step > 0){
        e.preventDefault();
        step--;
        renderSlide();
      } else if(e.key === "Escape"){
        e.preventDefault();
        finishBrief();
      }
    });
  }

  /* 10. Tự động lưu (Auto-Save) + Quản lý 3 ô lưu (Multi-Slot) gắn theo từng tài khoản.
         Khách chưa đăng nhập chỉ chơi thử, không lưu vào trình duyệt và không đọc được bản lưu của tài khoản cũ. */
  function initAutoAndSlotSaves(){
    var chap = detectChapter();
    var FRESH_KEY = "qd_fresh_ch_" + chap;

    /* Dọn sạch key lưu cũ không gắn tài khoản (nếu còn sót từ phiên bản trước) */
    try {
      localStorage.removeItem("qd_autosave_ch_" + chap);
      for(var legacy = 1; legacy <= 3; legacy++){
        localStorage.removeItem("qd_slot_ch_" + chap + "_" + legacy);
      }
    } catch(e){}

    function getAccountKey(){
      var logged = (window.QD && typeof QD.isLoggedIn === "function" && QD.isLoggedIn()) ||
        (function(){ try { return localStorage.getItem("qd_logged_in") === "1"; } catch(e){ return false; } })();
      if(!logged) return "";
      var u = (window.QD && typeof QD.getUser === "function" && QD.getUser()) || "";
      if(!u){ try { u = localStorage.getItem("qd_user") || ""; } catch(e){} }
      u = encodeURIComponent(String(u || "").trim().toLowerCase());
      return u;
    }
    /* Tai khoan tai thoi diem mo trang: chi tu dong luu khi khong bi doi tk giua cho. */
    var ownerAcc = getAccountKey();
    var GUEST_AUTO_KEY = chap === 1 ? "qd_autosave_guest_ch_1" : "";
    function autoKey(){
      var acc = getAccountKey();
      if(acc) return "qd_autosave_u_" + acc + "_ch_" + chap;
      return GUEST_AUTO_KEY;
    }
    function slotKey(n){
      var acc = getAccountKey();
      return acc ? ("qd_slot_u_" + acc + "_ch_" + chap + "_" + n) : "";
    }
    function readJson(k){ if(!k) return null; try{ var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; }catch(e){ return null; } }
    function writeJson(k, obj){ if(!k) return; try{ localStorage.setItem(k, JSON.stringify(obj)); }catch(e){} }
    function delKey(k){ if(!k) return; try{ localStorage.removeItem(k); }catch(e){} }
    function fmtSavedTime(ts){
      if(!ts) return "";
      var d = new Date(ts);
      var hh = ("0" + d.getHours()).slice(-2), mm = ("0" + d.getMinutes()).slice(-2);
      return hh + ":" + mm + " · " + d.getDate() + "/" + (d.getMonth() + 1);
    }
    function showToast(msg){
      var t = $("toast");
      if(t){ t.textContent = msg; t.classList.add("show"); setTimeout(function(){ t.classList.remove("show"); }, 2400); }
    }

    function doAutoSave(){
      if(getAccountKey() !== ownerAcc) return;
      var ak = autoKey();
      if(!ak || typeof window.QD_SNAPSHOT !== "function") return;
      var snap = window.QD_SNAPSHOT();
      if(!snap || !snap.state || !snap.state.started) return;
      if(snap.state.ended){ delKey(ak); return; }
      if(!ownerAcc){
        snap = Object.assign({}, snap, { maLuu: null, guest: true });
      }
      writeJson(ak, snap);
    }

    var chapFile = chap === 1 ? "game.html" : ("game" + chap + ".html");
    var authHref = "auth.html?next=" + encodeURIComponent(chapFile);

    /* Nút Đăng nhập ngay trên thanh topbar khi đang chơi khách (lưu ngay tiến trình trước khi chuyển) */
    if(!ownerAcc){
      var topActions = document.querySelector(".top-actions, .bar-actions, .topbar .actions") || ($("btnSave") && $("btnSave").parentElement);
      if(topActions && !$("btnGuestLogin")){
        var gl = document.createElement("a");
        gl.id = "btnGuestLogin";
        gl.className = "tbtn";
        gl.href = authHref;
        gl.textContent = "Đăng nhập";
        gl.style.borderColor = "rgba(224,67,56,.85)";
        gl.style.background = "rgba(224,67,56,.22)";
        gl.style.color = "#ffffff";
        gl.style.fontWeight = "800";
        gl.addEventListener("click", function(){
          doAutoSave();
          try { if(chap === 1) sessionStorage.setItem("qd_resume_guest_ch1", "1"); } catch(e){}
        });
        topActions.appendChild(gl);
      }
    }

    /* Tự động khôi phục:
       - Khách ở Chương 1: tự khôi phục bản chơi thử riêng (qd_autosave_guest_ch_1), KHÔNG đọc bản lưu của tài khoản khác.
       - Tài khoản đã đăng nhập:
         + Nếu vừa bấm "Đăng nhập" trong lúc chơi thử Chương 1 (qd_resume_guest_ch1=1): chuyển thẳng tiến trình đang chơi dở sang tài khoản luôn!
         + Ngược lại: khôi phục bản lưu riêng của tài khoản; nếu chưa có mà có bản chơi thử của khách -> hỏi tiếp tục hay chơi mới. */
    var isFresh = false;
    var resumeGuestNow = false;
    try {
      isFresh = sessionStorage.getItem(FRESH_KEY) === "1";
      sessionStorage.removeItem(FRESH_KEY);
      resumeGuestNow = sessionStorage.getItem("qd_resume_guest_ch1") === "1";
      sessionStorage.removeItem("qd_resume_guest_ch1");
    } catch(e){}
    if(!isFresh && typeof window.QD_RESTORE === "function"){
      var guestSnapImmediate = (ownerAcc && GUEST_AUTO_KEY && resumeGuestNow) ? readJson(GUEST_AUTO_KEY) : null;
      if(guestSnapImmediate && guestSnapImmediate.state && !guestSnapImmediate.state.ended){
        var claimedNow = Object.assign({}, guestSnapImmediate, { maLuu: null, guest: false });
        if(window.QD_RESTORE(claimedNow)){
          writeJson(autoKey(), claimedNow);
          delKey(GUEST_AUTO_KEY);
          showToast("Đã đăng nhập và tiếp tục đúng tiến trình bạn đang chơi dở!");
        }
      } else {
      var curAuto = readJson(autoKey());
      if(curAuto && curAuto.state && !curAuto.state.ended){
        if(window.QD_RESTORE(curAuto)){
          showToast(ownerAcc ? "Đã tự động khôi phục tiến trình của tài khoản." : "Đã khôi phục tiến trình chơi thử Chương 1 trên trình duyệt.");
        }
      } else if(ownerAcc && GUEST_AUTO_KEY){
        var guestSnap = readJson(GUEST_AUTO_KEY);
        if(guestSnap && guestSnap.state && !guestSnap.state.ended){
          var ovG = $("closeOverlay"), cardG = $("closeCard");
          if(ovG && cardG){
            cardG.innerHTML =
              '<button class="close-x" type="button" data-close>✕</button>' +
              '<h2>Tiếp tục phần chơi thử Chương 1?</h2>' +
              '<p class="sub">Trình duyệt đang có tiến trình chơi thử ở <b>' + (guestSnap.roomName || "Chương 1") + '</b> (' + fmtSavedTime(guestSnap.savedAt) + '). Bạn có muốn chuyển tiến trình này sang tài khoản <b>' + decodeURIComponent(ownerAcc) + '</b> để chơi tiếp không?</p>' +
              '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">' +
                '<button class="btn small" type="button" id="btnClaimGuest">Tiếp tục phần chơi thử →</button>' +
                '<button class="btn ghost small" type="button" id="btnDropGuest">Bắt đầu mới từ đầu</button>' +
              '</div>';
            ovG.classList.add("open");
            cardG.querySelectorAll("[data-close]").forEach(function(b){ b.onclick = function(){ ovG.classList.remove("open"); }; });
            var btnC = $("btnClaimGuest"), btnD = $("btnDropGuest");
            if(btnC) btnC.onclick = function(){
              var claimed = Object.assign({}, guestSnap, { maLuu: null, guest: false });
              if(window.QD_RESTORE(claimed)){
                writeJson(autoKey(), claimed);
                delKey(GUEST_AUTO_KEY);
                ovG.classList.remove("open");
                showToast("Đã chuyển tiếp tiến trình chơi thử sang tài khoản!");
              }
            };
            if(btnD) btnD.onclick = function(){
              delKey(GUEST_AUTO_KEY);
              ovG.classList.remove("open");
              showToast("Đã bắt đầu mới Chương 1.");
            };
          }
        }
      }
      }
    }

    /* Tự động lưu định kỳ mỗi 3 giây, sau mỗi thao tác và ngay khi thoát trang (chỉ khi đã đăng nhập) */
    setInterval(doAutoSave, 3000);
    document.addEventListener("click", function(e){
      if(e.target.closest("#sceneShell, #closeCard, #inventory")) setTimeout(doAutoSave, 350);
    });
    window.addEventListener("beforeunload", doAutoSave);
    document.addEventListener("visibilitychange", function(){ if(document.hidden) doAutoSave(); });

    /* Nút Chơi lại (#btnRestart và #btnAgain): xóa sạch bản lưu tự động của tài khoản hiện tại để chơi lại từ đầu */
    ["btnRestart", "btnAgain", "btnReset"].forEach(function(id){
      var b = $(id);
      if(b){
        b.addEventListener("click", function(){
          delKey(autoKey());
          try { sessionStorage.setItem(FRESH_KEY, "1"); } catch(err){}
        }, true);
      }
    });

    /* Modal Quản lý nhiều bản lưu (chỉ dành cho tài khoản đã đăng nhập) */
    function openSaveManager(mode){
      var ov = $("closeOverlay"), card = $("closeCard");
      if(!ov || !card) return;
      var acc = getAccountKey();
      if(acc !== (window.QD_UX_OWNER || "")){
        card.innerHTML =
          '<button class="close-x" type="button" data-close>✕</button>' +
          '<h2>Tài khoản đã đổi</h2>' +
          '<p class="sub">Trình duyệt vẫn giữ tiến trình của tài khoản cũ. Hãy tải lại trang để chuyển đổi tài khoản sạch, tránh ghi chéo bản lưu.</p>';
        ov.classList.add("open");
        card.querySelectorAll("[data-close]").forEach(function(b){ b.onclick = function(){ ov.classList.remove("open"); }; });
        return;
      }
      if(!acc){
        card.innerHTML =
          '<button class="close-x" type="button" data-close>✕</button>' +
          '<h2>Cần đăng nhập để lưu game</h2>' +
          '<p class="sub">Chế độ khách chỉ dùng để chơi thử và không lưu tiến trình trên trình duyệt. Hãy đăng nhập hoặc tạo tài khoản để sử dụng tự động lưu, 3 ô lưu riêng và đồng bộ tiến trình.</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">' +
            '<a class="btn small" id="btnModalGuestLogin" href="' + authHref + '">Đăng nhập / Đăng ký</a>' +
            '<button class="btn ghost small" type="button" data-close>Tiếp tục chơi thử</button>' +
          '</div>';
        ov.classList.add("open");
        var mlBtn = $("btnModalGuestLogin");
        if(mlBtn) mlBtn.addEventListener("click", function(){ doAutoSave(); try { if(chap === 1) sessionStorage.setItem("qd_resume_guest_ch1", "1"); } catch(e){} });
        card.querySelectorAll("[data-close]").forEach(function(b){ b.onclick = function(){ ov.classList.remove("open"); }; });
        return;
      }

      var ak = autoKey();
      var autoSnap = readJson(ak);
      var rowsHtml = [1, 2, 3].map(function(n){
        var sn = readJson(slotKey(n));
        var meta = sn
          ? ('<span>' + (sn.roomName || ("Chương " + chap)) + ' · ' + fmtSavedTime(sn.savedAt) + '</span>')
          : '<span style="color:#6e727d">Ô trống</span>';
        return '<div class="save-slot-row">' +
          '<div class="save-slot-info"><b>Ô LƯU ' + n + '</b>' + meta + '</div>' +
          '<div class="save-slot-btns">' +
            '<button class="btn small" type="button" data-sv-save="' + n + '">Lưu</button>' +
            '<button class="btn ghost small" type="button" data-sv-load="' + n + '"' + (sn ? '' : ' disabled style="opacity:.4"') + '>Tải</button>' +
            (sn ? '<button class="btn ghost small" type="button" data-sv-del="' + n + '">Xóa</button>' : '') +
          '</div>' +
        '</div>';
      }).join("");

      card.innerHTML =
        '<button class="close-x" type="button" data-close>✕</button>' +
        '<h2>' + (mode === "load" ? "Tải bản lưu" : "Quản lý bản lưu") + ' · Chương ' + chap + '</h2>' +
        '<p class="sub">Tài khoản <b>' + acc + '</b>: tiến trình được <b>tự động lưu</b> riêng cho tài khoản này và có thêm 3 ô lưu thủ công:</p>' +
        '<div class="save-slots">' +
          '<div class="save-slot-row auto">' +
            '<div class="save-slot-info"><b>TỰ ĐỘNG LƯU (AUTO)</b>' +
              (autoSnap ? ('<span>' + (autoSnap.roomName || ("Chương " + chap)) + ' · ' + fmtSavedTime(autoSnap.savedAt) + '</span>') : '<span style="color:#6e727d">Chưa có tiến trình dở</span>') +
            '</div>' +
            '<div class="save-slot-btns">' +
              '<button class="btn ghost small" type="button" id="svLoadAuto"' + (autoSnap ? '' : ' disabled style="opacity:.4"') + '>Tải</button>' +
            '</div>' +
          '</div>' +
          rowsHtml +
        '</div>' +
        '<div class="save-cloud-bar">' +
          '<button class="btn ghost small" type="button" id="svCloudSave">Lưu đồng bộ tài khoản</button>' +
          '<button class="btn ghost small" type="button" id="svCloudLoad">Tải bản lưu tài khoản</button>' +
        '</div>';
      ov.classList.add("open");

      card.querySelectorAll("[data-close]").forEach(function(b){ b.onclick = function(){ ov.classList.remove("open"); }; });
      card.querySelectorAll("[data-sv-save]").forEach(function(b){
        b.onclick = function(){
          var n = b.getAttribute("data-sv-save");
          var snap = typeof window.QD_SNAPSHOT === "function" ? window.QD_SNAPSHOT() : null;
          if(!snap){ showToast("Hãy bắt đầu chơi trước khi lưu."); return; }
          writeJson(slotKey(n), snap);
          writeJson(autoKey(), snap);
          showToast("Đã lưu vào Ô lưu " + n + "!");
          openSaveManager(mode);
        };
      });
      card.querySelectorAll("[data-sv-load]").forEach(function(b){
        b.onclick = function(){
          var n = b.getAttribute("data-sv-load");
          var sn = readJson(slotKey(n));
          if(sn && typeof window.QD_RESTORE === "function"){
            window.QD_RESTORE(sn);
            writeJson(autoKey(), sn);
            ov.classList.remove("open");
            showToast("Đã tải Ô lưu " + n + "!");
          }
        };
      });
      card.querySelectorAll("[data-sv-del]").forEach(function(b){
        b.onclick = function(){
          var n = b.getAttribute("data-sv-del");
          delKey(slotKey(n));
          showToast("Đã xóa Ô lưu " + n + ".");
          openSaveManager(mode);
        };
      });
      var la = $("svLoadAuto");
      if(la) la.onclick = function(){
        if(autoSnap && typeof window.QD_RESTORE === "function"){
          window.QD_RESTORE(autoSnap);
          ov.classList.remove("open");
          showToast("Đã tải bản lưu tự động!");
        }
      };
      var cs = $("svCloudSave"), cl = $("svCloudLoad");
      if(cs) cs.onclick = function(){ ov.classList.remove("open"); if(typeof window.QD_SERVER_SAVE === "function") window.QD_SERVER_SAVE(); };
      if(cl) cl.onclick = function(){ ov.classList.remove("open"); if(typeof window.QD_SERVER_LOAD === "function") window.QD_SERVER_LOAD(); };
    }

    var btnSave = $("btnSave"), btnLoad = $("btnLoad");
    if(btnSave){
      btnSave.addEventListener("click", function(e){
        e.preventDefault(); e.stopImmediatePropagation();
        openSaveManager("save");
      }, true);
    }
    if(btnLoad){
      btnLoad.addEventListener("click", function(e){
        e.preventDefault(); e.stopImmediatePropagation();
        openSaveManager("load");
      }, true);
    }
  }

  /* 11. Giữ Mục tiêu ở mức tổng quan không spoil từng bước (để người chơi tự suy luận, cần thì bấm Gợi ý) */
  var CHAPTER_GOALS = {
    1: {
      active: "Điều tra nhà trọ hẻm 41, lần theo dấu vết của chú Bảo để tìm Trang sổ số 1 trước 09:40.",
      done: "Hoàn thành Chương 1! Đã giữ an toàn Trang sổ số 1."
    },
    2: {
      active: "Điều tra rạp chiếu bóng Lệ Thanh theo manh mối từ cuống vé để tìm Trang sổ số 2.",
      done: "Hoàn thành Chương 2! Đã lấy được Trang sổ số 2."
    },
    3: {
      active: "Điều tra tiệm radio Chính Phát ở khu Nhật Tảo để tìm Trang sổ số 3.",
      done: "Hoàn thành Chương 3! Đã lấy được Trang sổ số 3."
    },
    4: {
      active: "Lần theo chuyến xe đò đêm tại Bến xe Chợ Lớn để tìm Trang sổ số 4.",
      done: "Hoàn thành Chương 4! Đã lấy được Trang sổ số 4."
    },
    5: {
      active: "Điều tra lô thuốc bất thường tại Nhà thuốc An Bình để tìm Trang sổ số 5.",
      done: "Hoàn thành Chương 5! Đã lấy được Trang sổ số 5."
    },
    6: {
      active: "Lần theo dấu vết tại Nhà in Mực Tím để đoàn tụ chú Bảo và hoàn tất 6 trang sổ trước 09:00.",
      done: "Hoàn thành Chương 6! Đã thu thập trọn bộ 6 trang sổ quạ đen."
    }
  };

  function initGeneralObjectives(){
    var el = $("objectiveText");
    if(!el) return;
    var chap = detectChapter();
    var goal = CHAPTER_GOALS[chap] || CHAPTER_GOALS[1];
    var updating = false;

    function normalizeGoal(){
      if(updating) return;
      var txt = el.textContent || "";
      var m = txt.match(/\[(\d+)\/(\d+)\]/);
      var prefix = m ? ("[" + m[1] + "/" + m[2] + "] ") : "";
      var isDone = m && parseInt(m[1], 10) >= parseInt(m[2], 10);
      var target = prefix + (isDone ? goal.done : goal.active);
      if(txt !== target){
        updating = true;
        el.textContent = target;
        updating = false;
      }
    }
    normalizeGoal();
    if("MutationObserver" in window){
      new MutationObserver(normalizeGoal).observe(el, { childList:true, characterData:true, subtree:true });
    }
  }

  /* 12. Cổng đăng nhập cho Chương 2–6: khách chỉ chơi thử miễn phí Chương 1, cần đăng nhập để chơi tiếp */
  function initChapterLoginGate(){
    var chap = detectChapter();
    if(chap <= 1) return;

    function showGate(){
      var ov = $("introOverlay");
      if(!ov) return;
      var card = ov.querySelector(".card, .modal, .close-card") || ov.firstElementChild;
      if(!card) return;
      ov.classList.add("open");
      card.innerHTML =
        '<div class="brief-wrap">' +
          '<div class="brief-top">' +
            '<span class="brief-stamp">CHƯƠNG 0' + chap + ' · YÊU CẦU TÀI KHOẢN</span>' +
          '</div>' +
          '<h2 class="brief-title">Đăng nhập để tiếp tục điều tra Chương ' + chap + '</h2>' +
          '<p class="brief-body">Chế độ khách chỉ mở miễn phí <b>Chương 1</b> để trải nghiệm. Hãy đăng nhập hoặc tạo tài khoản miễn phí để mở khóa trọn bộ <b>Chương 2 đến Chương 6</b>, tự động lưu tiến trình riêng và ghi danh Bảng xếp hạng.</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">' +
            '<a class="btn small" href="auth.html?next=' + encodeURIComponent(chap === 1 ? "game.html" : ("game" + chap + ".html")) + '">Đăng nhập / Đăng ký →</a>' +
            '<a class="btn ghost small" href="game.html">Chơi thử Chương 1</a>' +
            '<a class="btn ghost small" href="index.html">Về trang chủ</a>' +
          '</div>' +
        '</div>';
    }

    var loggedLocal = (window.QD && typeof QD.isLoggedIn === "function" && QD.isLoggedIn()) ||
      (function(){ try { return localStorage.getItem("qd_logged_in") === "1"; } catch(e){ return false; } })();
    if(!loggedLocal){
      showGate();
      return;
    }
    if(window.QD && typeof QD.api === "function"){
      QD.api("me").catch(function(err){
        if(err && err.status === 401){
          if(QD.clearSession) QD.clearSession();
          showGate();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function(){
    injectStyles();
    cleanUI();
    initLiveTimer();
    initSmoothControls();
    initWrongItemGuard();
    initHintsAndTopup();
    initModalKeyboard();
    initInventoryHotkeys();
    initStoryBriefing();
    initAutoAndSlotSaves();
    initGeneralObjectives();
    initChapterLoginGate();
  });
})();
