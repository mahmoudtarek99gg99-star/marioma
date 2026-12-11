
(() => {
  "use strict";

  // العبارات الخمسة، وتبدأ من جديد بعد العبارة الخامسة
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

  // تكبير YES بلا حد أقصى
  if (noButton && yesButton && yesStage) {

    noButton.addEventListener("click", () => {

      // تغيير العبارة مع كل ضغطة NO
      reaction.textContent = phrases[noCount % phrases.length];

      noCount++;

      // زيادة الحجم في كل مرة بدون حد أقصى
      yesScale *= 1.18;

      yesButton.style.transform = `scale(${yesScale})`;

      // حجز مساحة إضافية حتى يظل الزر بعيداً عن NO
      // ويتمدد إلى أسفل بدلاً من الاقتراب منه
      const baseHeight = yesButton.offsetHeight;

      yesStage.style.height =
        `${Math.max(78, baseHeight * yesScale + 20)}px`;

      // تحسين ظل الزر مع زيادة حجمه
      yesButton.style.boxShadow =
        `0 12px 30px rgba(15, 160, 100, 0.25)`;

    });

    // الانتقال للصفحة الثانية عند YES
    yesButton.addEventListener("click", () => {

      window.location.href = "second-page.html";

    });
  }

  // موسيقى أصلية بسيطة يتم توليدها بالكود
  // محاولة التشغيل عند فتح الصفحة
  // واستكمال التشغيل عند أول تفاعل بسبب قيود المتصفح

  let audioContext = null;
  let musicTimer = null;
  let noteIndex = 0;
  let musicStarted = false;

  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880, 698.46
  ];

  function playNote(frequency, startTime) {

    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(
      0.035,
      startTime + 0.04
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + 0.55
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + 0.58);
  }

  async function startMusic() {

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    try {
      await audioContext.resume();

      if (musicStarted) return;

      musicStarted = true;

      function nextNote() {

        if (!audioContext || audioContext.state !== "running") {
          return;
        }

        playNote(
          melody[noteIndex % melody.length],
          audioContext.currentTime
        );

        noteIndex++;
      }

      nextNote();

      musicTimer = window.setInterval(nextNote, 520);

    } catch (error) {
      console.log("Music will start after user interaction.");
    }
  }

  // محاولة تشغيل الموسيقى تلقائياً
  startMusic();

  // لو المتصفح منع التشغيل التلقائي،
  // تبدأ الموسيقى عند أول لمسة أو ضغطة من المستخدم
  document.addEventListener(
    "pointerdown",
    startMusic,
    { once: true }
  );

  document.addEventListener(
    "keydown",
    startMusic,
    { once: true }
  );

})();
