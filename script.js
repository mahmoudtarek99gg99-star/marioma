(() => {
  const phrases = [
    "يلا بقي ي مريومههه",
    "قمه القساوه منك حقيقي",
    "ها اتضغطي يسس",
    "ما توقعتك قاسيه لهي درجهه",
    "يلا ي مريومههه"
  ];
  let noCount = 0;
  let yesScale = 1;
  const noButton = document.getElementById("noButton");
  const yesButton = document.getElementById("yesButton");
  const reaction = document.getElementById("reaction");

  if (noButton && yesButton) {
    noButton.addEventListener("click", () => {
      reaction.textContent = phrases[noCount % phrases.length];
      noCount++;
      yesScale = Math.min(1 + noCount * 0.19, 2.65);
      yesButton.style.transform = `scale(${yesScale})`;
      yesButton.style.boxShadow = `0 9px ${14 + noCount * 3}px #20b87940`;
      if (noCount >= 5) noButton.textContent = "NO 🙈";
      burstHearts(5);
    });
    yesButton.addEventListener("click", () => {
      burstHearts(18);
      window.setTimeout(() => { window.location.href = "second-page.html"; }, 350);
    });
  }

  // Original synthesized romantic chime: no copyrighted song or external audio file needed.
  let audioContext = null, musicTimer = null, noteIndex = 0, musicOn = false;
  const notes = [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];
  function playNote(freq, start) {
    if (!audioContext) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.045, start + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
    osc.connect(gain); gain.connect(audioContext.destination);
    osc.start(start); osc.stop(start + 0.5);
  }
  function startMusic() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioContext = audioContext || new AudioCtx();
    audioContext.resume();
    musicOn = true;
    const tick = () => {
      if (!musicOn) return;
      playNote(notes[noteIndex % notes.length], audioContext.currentTime);
      noteIndex++;
    };
    tick();
    musicTimer = window.setInterval(tick, 520);
  }
  function stopMusic() {
    musicOn = false;
    if (musicTimer) window.clearInterval(musicTimer);
    musicTimer = null;
  }
  document.querySelectorAll("#musicButton").forEach(button => {
    button.addEventListener("click", () => {
      if (musicOn) {
        stopMusic(); button.textContent = "♫ شغّلي الموسيقى";
      } else {
        startMusic(); button.textContent = "♫ إيقاف الموسيقى";
      }
    });
  });

  function burstHearts(amount) {
    const layer = document.querySelector(".floating-hearts");
    if (!layer) return;
    const symbols = ["♥","♡","💗","💖","✦"];
    for (let i=0;i<amount;i++) {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = symbols[Math.floor(Math.random()*symbols.length)];
      heart.style.left = Math.random()*100 + "%";
      heart.style.animationDuration = (4 + Math.random()*3) + "s";
      heart.style.fontSize = (14 + Math.random()*20) + "px";
      layer.appendChild(heart);
      window.setTimeout(() => heart.remove(), 7500);
    }
  }
  window.setInterval(() => burstHearts(1), 1700);
})();
