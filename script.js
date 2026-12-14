document.addEventListener("DOMContentLoaded", () => {
  const openLetterButton = document.getElementById("openLetter");
  const letter = document.getElementById("letter");
  const envelope = document.getElementById("envelope");
  const loveButton = document.getElementById("loveButton");
  const surpriseMessage = document.getElementById("surpriseMessage");
  const toast = document.getElementById("toast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function showerHearts(amount = 20) {
    const choices = ["♡", "💗", "💕", "💖", "🌸", "✨"];

    for (let i = 0; i < amount; i++) {
      const item = document.createElement("span");
      item.className = "floating-heart";
      item.textContent = choices[Math.floor(Math.random() * choices.length)];
      item.style.left = Math.random() * 100 + "vw";
      item.style.fontSize = (16 + Math.random() * 22) + "px";
      item.style.setProperty("--duration", (3 + Math.random() * 3) + "s");
      document.body.appendChild(item);
      setTimeout(() => item.remove(), 6500);
    }
  }

  if (openLetterButton && letter && envelope) {
    openLetterButton.addEventListener("click", () => {
      const opening = letter.hidden;
      letter.hidden = !opening;
      envelope.textContent = opening ? "💝" : "💌";

      const hint = openLetterButton.querySelector(".tap-hint");
      if (hint) {
        hint.textContent = opening ? "surat terbuka ♡" : "tap to open";
      }

      if (opening) {
        letter.scrollIntoView({ behavior: "smooth", block: "center" });
        showerHearts(12);
      }
    });
  }

  if (loveButton && surpriseMessage) {
    loveButton.addEventListener("click", () => {
      surpriseMessage.textContent =
        "A little reminder: you are appreciated, Lava. ♡";
      showerHearts(32);
      showToast("Sending a little love to Lava 💗");
    });
  }

  let audioContext = null;
  let musicTimer = null;
  let musicIsPlaying = false;
  let step = 0;

  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const musicIcon = document.getElementById("musicIcon");

  const chords = [
    [261.63, 329.63, 392, 493.88],
    [220, 261.63, 329.63, 392],
    [174.61, 220, 261.63, 329.63],
    [196, 246.94, 293.66, 349.23]
  ];

  function playTone(frequency, start, duration, volume, type = "sine") {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    filter.type = "lowpass";
    filter.frequency.value = 1200;

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playLofiStep() {
    if (!musicIsPlaying || !audioContext) return;

    const now = audioContext.currentTime;
    const chord = chords[Math.floor(step / 4) % chords.length];
    const note = chord[step % chord.length];

    if (step % 4 === 0) {
      chord.forEach((frequency, index) => {
        playTone(frequency, now, 1.65, 0.018 / (index + 1), "triangle");
      });
      playTone(chord[0] / 2, now, 1.2, 0.045);
    }

    playTone(note * 2, now, 0.42, 0.012);
    step++;
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", async () => {
      try {
        if (!audioContext) {
          const AudioClass = window.AudioContext || window.webkitAudioContext;
          if (!AudioClass) {
            showToast("Browser tidak mendukung audio.");
            return;
          }
          audioContext = new AudioClass();
        }

        if (musicIsPlaying) {
          musicIsPlaying = false;
          clearInterval(musicTimer);
          await audioContext.suspend();
          musicLabel.textContent = "Play lofi";
          musicIcon.textContent = "♫";
          musicToggle.setAttribute("aria-pressed", "false");
        } else {
          await audioContext.resume();
          musicIsPlaying = true;
          playLofiStep();
          musicTimer = setInterval(playLofiStep, 620);
          musicLabel.textContent = "Pause lofi";
          musicIcon.textContent = "Ⅱ";
          musicToggle.setAttribute("aria-pressed", "true");
        }
      } catch (error) {
        showToast("Audio belum bisa diputar. Coba lagi.");
      }
    });
  }
});
