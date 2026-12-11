
(() => {
  "use strict";

  // العبارات الخمسة
  const phrases = [
    "يلا بقي ي مريومههه",
    "قمه القساوه منك حقيقي",
    "ها اتضغطي يسس",
    "ما توقعتك قاسيه لهي درجهه",
    "يلا ي مريومههه"
  ];

  const noButton = document.getElementById("noButton");
  const yesButton = document.getElementById("yesButton");
  const yesStage = document.getElementById("yesStage");
  const reaction = document.getElementById("reaction");

  let noCount = 0;
  let yesScale = 1;

  // زر NO وتكبير YES بلا حد أقصى
  if (noButton && yesButton && yesStage && reaction) {

    noButton.addEventListener("click", () => {

      reaction.textContent =
        phrases[noCount % phrases.length];

      noCount++;

      // زيادة الحجم بنسبة 18% كل مرة
      yesScale *= 1.18;

      yesButton.style.transform =
        `scale(${yesScale})`;

      // زيادة المساحة أسفل NO لمنع التداخل
      const newHeight =
        yesButton.offsetHeight * (yesScale - 1) + 85;

      yesStage.style.height =
        `${Math.max(85, newHeight)}px`;
    });

    yesButton.addEventListener("click", () => {
      window.location.href = "second-page.html";
    });
  }

  // القلوب المتحركة
  const heartContainer =
    document.querySelector(".floating-hearts");

  if (heartContainer) {

    function createFallingHeart() {

      const heart = document.createElement("span");

      heart.className = "floating-heart";
      heart.textContent = "♥";

      const size = Math.random() * 13 + 10;
      const duration = Math.random() * 5 + 6;

      heart.style.left = Math.random() * 100 + "%";
      heart.style.fontSize = size + "px";
      heart.style.animationDuration = duration + "s";

      heartContainer.appendChild(heart);

      window.setTimeout(() => {
        heart.remove();
      }, duration * 1000);
    }

    // قلوب موجودة من أول فتح الصفحة
    for (let i = 0; i < 12; i++) {
      window.setTimeout(createFallingHeart, i * 350);
    }

    // استمرار نزول القلوب
    window.setInterval(createFallingHeart, 650);
  }

  // الموسيقى الحقيقية
  const music = document.getElementById("backgroundMusic");

  if (music) {

    music.volume = 0.35;

    let musicStarted = false;

    async function startMusic() {

      if (musicStarted) return;

      try {
        await music.play();
        musicStarted = true;
      } catch (error) {
        console.log("Waiting for user interaction to play music.");
      }
    }

    // محاولة التشغيل عند فتح الموقع
    startMusic();

    // التشغيل عند أول لمسة إذا منع المتصفح التشغيل التلقائي
    document.addEventListener("pointerdown", startMusic);

    document.addEventListener("keydown", startMusic);
  }

})();
