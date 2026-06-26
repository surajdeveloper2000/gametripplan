(function () {
  "use strict";

  // ========================================
  // SNOW
  // ========================================
  function createSnow() {
    const flakes = ["❄", "❅", "❆", "✦", "•"];
    const container = document.getElementById("snowContainer");
    for (let i = 0; i < 30; i++) {
      const el = document.createElement("span");
      el.className = "snowflake";
      el.textContent = flakes[Math.floor(Math.random() * flakes.length)];
      el.style.left = Math.random() * 100 + "%";
      el.style.fontSize = 8 + Math.random() * 12 + "px";
      el.style.animationDuration = 8 + Math.random() * 12 + "s";
      el.style.animationDelay = Math.random() * 10 + "s";
      el.style.opacity = 0.2 + Math.random() * 0.3;
      container.appendChild(el);
    }
  }
  createSnow();

  // ========================================
  // DOM REFS
  // ========================================
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const btnContainer = document.getElementById("btnContainer");
  const funnyMsg = document.getElementById("funnyMsg");
  const msgText = document.getElementById("msgText");
  const finalScreen = document.getElementById("finalScreen");
  const confettiContainer = document.getElementById("confettiContainer");
  const mainCard = document.getElementById("mainCard");

  let isMobile = false;
  let yesBtnMoving = false;
  let clickCount = 0;
  let noClickCount = 0;

  // ========================================
  // DETECT MOBILE
  // ========================================
  function detectMobile() {
    isMobile = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }
  detectMobile();

  // ========================================
  // GET SAFE POSITION INSIDE CONTAINER
  // ========================================
  function getSafePositionInContainer(btnW, btnH) {
    const containerRect = btnContainer.getBoundingClientRect();
    const padding = 8;

    // Container dimensions
    const containerW = containerRect.width;
    const containerH = containerRect.height;

    // Max position
    const maxX = containerW - btnW - padding;
    const maxY = containerH - btnH - padding;

    // Random position
    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    // Clamp
    x = Math.max(padding, Math.min(maxX, x));
    y = Math.max(padding, Math.min(maxY, y));

    return { x, y, containerRect };
  }

  // ========================================
  // MOVE YES BUTTON INSIDE CONTAINER
  // ========================================
  function moveYesBtnInside() {
    if (yesBtnMoving) return;
    yesBtnMoving = true;

    const btnW = yesBtn.offsetWidth || 120;
    const btnH = yesBtn.offsetHeight || 54;

    const pos = getSafePositionInContainer(btnW, btnH);

    // Position relative to container
    yesBtn.style.position = "absolute";
    yesBtn.style.left = pos.x + "px";
    yesBtn.style.top = pos.y + "px";
    yesBtn.style.transform = "translate(0, 0)";
    yesBtn.style.margin = "0";

    // Random effect
    const effect = Math.random();
    if (effect < 0.25) {
      yesBtn.style.transform = `rotate(${(Math.random() - 0.5) * 40}deg) scale(${0.7 + Math.random() * 0.6})`;
      setTimeout(() => {
        yesBtn.style.transform = "translate(0, 0)";
      }, 400);
    } else if (effect < 0.5) {
      yesBtn.style.transform = `scale(1.5)`;
      setTimeout(() => {
        yesBtn.style.transform = "translate(0, 0)";
      }, 350);
    } else if (effect < 0.75) {
      yesBtn.style.transform = `translateY(-20px) scale(1.2)`;
      setTimeout(() => {
        yesBtn.style.transform = "translate(0, 0)";
      }, 400);
    }

    setTimeout(() => {
      yesBtnMoving = false;
    }, 450);
  }

  // ========================================
  // YES BUTTON EVENTS
  // ========================================
  function handleYesClick(e) {
    e.preventDefault();
    e.stopPropagation();
    moveYesBtnInside();
    clickCount++;

    const msgs = [
      "😂 Pakad ke dikhao!",
      "😜 Itni jaldi kya hai?",
      "🙈 Nahi pakad paogi!",
      "🤣 Aur try karo!",
      "😎 Better luck next time!",
      "🥹 Ruk... aata hai!",
      "😆 Again!",
    ];

    if (clickCount % 2 === 0) {
      const msg = msgs[Math.floor(Math.random() * msgs.length)];
      showFunnyMessage(msg);
    }
  }

  // Click
  yesBtn.addEventListener("click", handleYesClick);

  // Touch (mobile)
  yesBtn.addEventListener(
    "touchstart",
    function (e) {
      e.preventDefault();
      handleYesClick(e);
    },
    { passive: false },
  );

  // Hover (desktop) - run away when mouse comes near
  yesBtn.addEventListener("mouseenter", function (e) {
    if (!isMobile && !yesBtnMoving) {
      handleYesClick(e);
    }
  });

  // ========================================
  // FUNNY MESSAGE
  // ========================================
  let msgTimeout = null;

  function showFunnyMessage(msg) {
    if (msgTimeout) {
      clearTimeout(msgTimeout);
      funnyMsg.classList.remove("show");
      funnyMsg.classList.add("hide");
      setTimeout(() => {
        showMsg(msg);
      }, 300);
    } else {
      showMsg(msg);
    }
  }

  function showMsg(msg) {
    msgText.textContent = msg || "Tum mana nahi kar sakte! 😄";
    funnyMsg.classList.remove("hide");
    funnyMsg.classList.add("show");

    msgTimeout = setTimeout(() => {
      funnyMsg.classList.remove("show");
      funnyMsg.classList.add("hide");
      setTimeout(() => {
        msgTimeout = null;
      }, 400);
    }, 2000);
  }

  // ========================================
  // NO BUTTON
  // ========================================
  noBtn.addEventListener("click", function () {
    noClickCount++;

    const msgs = [
      "Tum mana nahi kar sakte! 😄",
      "Arey nahi! YES karo ab! 😜",
      "Mana nahi chalega! YES! 💪",
      "Dekho, YES hi karna hai! 😊",
      "Himachal bulata hai! 🏔️ YES!",
      "Chalo na yaar! YES karo! 🙏",
      "Pakka nahi mana sakte! ❤️",
      "Bas ab YES hi karo! 😂",
      "buddy... YES! 🥹",
      "Maine bola na, YES! 💕",
    ];

    const msg = msgs[Math.min(noClickCount - 1, msgs.length - 1)];
    showFunnyMessage(msg);

    // Move YES button too
    if (Math.random() > 0.4) {
      moveYesBtnInside();
    }

    // After 5 NO clicks -> final
    if (noClickCount >= 5) {
      setTimeout(() => {
        showFinalScreen();
      }, 1500);
    }
  });

  // ========================================
  // FINAL SCREEN
  // ========================================
  function showFinalScreen() {
    finalScreen.classList.add("active");
    fireConfetti(100);
    mainCard.style.opacity = "0.3";
    mainCard.style.pointerEvents = "none";
  }

  function fireConfetti(count = 80) {
    const colors = [
      "#667eea",
      "#764ba2",
      "#11998e",
      "#38ef7d",
      "#f093fb",
      "#f5576c",
      "#4facfe",
      "#f6d365",
    ];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left = Math.random() * 100 + "%";
      el.style.top = "-10px";
      el.style.width = 6 + Math.random() * 10 + "px";
      el.style.height = 6 + Math.random() * 10 + "px";
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      el.style.animationDuration = 2 + Math.random() * 3 + "s";
      el.style.animationDelay = Math.random() * 1.5 + "s";
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      confettiContainer.appendChild(el);
      setTimeout(() => {
        el.remove();
      }, 5000);
    }
  }

  // ========================================
  // RESTART
  // ========================================
  window.restartAll = function () {
    finalScreen.classList.remove("active");
    mainCard.style.opacity = "1";
    mainCard.style.pointerEvents = "auto";

    yesBtn.style.position = "relative";
    yesBtn.style.left = "auto";
    yesBtn.style.top = "auto";
    yesBtn.style.transform = "none";
    yesBtn.style.margin = "0";
    yesBtnMoving = false;

    clickCount = 0;
    noClickCount = 0;
    confettiContainer.innerHTML = "";

    // Reset NO button
    noBtn.style.position = "relative";
    noBtn.style.left = "auto";
    noBtn.style.top = "auto";
    noBtn.style.transform = "none";
  };

  // ========================================
  // KEYBOARD SHORTCUTS
  // ========================================
  document.addEventListener("keydown", function (e) {
    if (e.key === "s" || e.key === "S") {
      fireConfetti(60);
    }
    if (e.key === "r" || e.key === "R") {
      restartAll();
    }
  });

  // ========================================
  // WINDOW RESIZE - reposition YES button if out of bounds
  // ========================================
  window.addEventListener("resize", function () {
    if (yesBtn.style.position === "absolute") {
      const rect = yesBtn.getBoundingClientRect();
      const containerRect = btnContainer.getBoundingClientRect();
      const btnW = yesBtn.offsetWidth || 120;
      const btnH = yesBtn.offsetHeight || 54;

      // Check if button is outside container
      if (
        rect.right > containerRect.right ||
        rect.bottom > containerRect.bottom ||
        rect.left < containerRect.left ||
        rect.top < containerRect.top
      ) {
        const pos = getSafePositionInContainer(btnW, btnH);
        yesBtn.style.left = pos.x + "px";
        yesBtn.style.top = pos.y + "px";
      }
    }
  });

  console.log("🏔️ buddy - Ghoomne chalega?");
  console.log('💡 Tip: Press "S" for confetti!');
  console.log('💡 Tip: Press "R" to restart!');
})();
