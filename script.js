
// عناصر الموقع
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");
const enterBtn = document.getElementById("enterBtn");
const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");
const wishBtn = document.getElementById("wishBtn");
const wishResult = document.getElementById("wishResult");
const celebrateBtn = document.getElementById("celebrateBtn");

// فتح المملكة
enterBtn.addEventListener("click", () => {
  welcome.style.transition = "opacity 1s, transform 1s";
  welcome.style.opacity = "0";
  welcome.style.transform = "scale(1.1)";

  setTimeout(() => {
    welcome.classList.add("hidden");
    mainContent.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    createSparkles();
    confetti();
  }, 900);
});

// نجوم متحركة
function createSparkles() {
  const layer = document.getElementById("sparkles");
  const symbols = ["✧", "♡", "✦", "⋆", "✩"];

  for (let i = 0; i < 35; i++) {
    const star = document.createElement("span");
    star.className = "sparkle";
    star.textContent = symbols[
      Math.floor(Math.random() * symbols.length)
    ];

    star.style.left = Math.random() * 100 + "%";
    star.style.fontSize = (10 + Math.random() * 18) + "px";
    star.style.animationDuration = (7 + Math.random() * 12) + "s";
    star.style.animationDelay = Math.random() * 10 + "s";

    layer.appendChild(star);
  }
}

// فتح الهدية
giftBtn.addEventListener("click", () => {
  giftBtn.querySelector(".gift-emoji").textContent = "💝";
  giftBtn.querySelector(".gift-hint").textContent = "SURPRISE UNLOCKED";

  giftMessage.classList.remove("hidden");

  giftBtn.disabled = true;
  confetti();
});

// أمنيات جوجو
const wishes = [
  "أتمنى أن تضحكي حتى تتعب خدودك من الفرح. ♡",
  "كل حلم خبأتيه في قلبك سيجد طريقه إليكِ.",
  "أتمنى أن تكون أيامك ألطف من كل ما تتمنين.",
  "لتكن سنتك الجديدة مليئة بالمفاجآت الجميلة.",
  "أتمنى أن يحبك العالم بالطريقة التي تستحقينها.",
  "أمنيتك القادمة أجمل مما تتخيلين، ثقي بذلك. ✨",
  "لتظل عيناكِ تلمعان بالفرح في كل يوم.",
  "أتمنى لكِ لحظات لا تنسين جمالها أبدًا.",
  "سنة جديدة من النجاحات والحب والدلال يا أميرة."
];

wishBtn.addEventListener("click", () => {
  const randomWish = wishes[
    Math.floor(Math.random() * wishes.length)
  ];

  wishResult.style.opacity = "0";

  setTimeout(() => {
    wishResult.textContent = randomWish;
    wishResult.style.opacity = "1";
  }, 200);

  wishResult.style.transition = "opacity .4s";
  confetti();
});

// الاحتفال بالقصاصات والقلوب
function confetti() {
  const symbols = ["🎀", "💗", "✨", "🌸", "👑", "💖", "✧"];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("div");
    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.position = "fixed";
    piece.style.zIndex = "9999";
    piece.style.pointerEvents = "none";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.top = "-30px";
    piece.style.fontSize = (15 + Math.random() * 18) + "px";

    document.body.appendChild(piece);

    const duration = 2000 + Math.random() * 2500;
    const x = (Math.random() - 0.5) * 250;
    const rotation = Math.random() * 720;

    const animation = piece.animate([
      { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
      {
        transform: `translate(${x}px, 110vh) rotate(${rotation}deg)`,
        opacity: 0
      }
    ], {
      duration,
      easing: "ease-in",
      fill: "forwards"
    });

    animation.onfinish = () => piece.remove();
  }
}

// الاحتفال الكبير
celebrateBtn.addEventListener("click", () => {
  confetti();

  celebrateBtn.textContent = "أحلى أميرة وأحلى عيد ميلاد! 👑💗";

  celebrateBtn.disabled = true;

  setTimeout(() => {
    celebrateBtn.textContent = "كل عام وأنتِ بخير يا جوجو ♡";
    celebrateBtn.disabled = false;
  }, 3000);
});

// تشغيل النجوم من البداية
createSparkles();
