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

  
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const musicIcon = document.getElementById("musicIcon");
  const bgMusic = document.getElementById("bgMusic");

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", async () => {
      if (bgMusic.paused) {
        try {
          await bgMusic.play();
          musicLabel.textContent = "Pause About You";
          musicIcon.textContent = "Ⅱ";
          musicToggle.setAttribute("aria-pressed", "true");
        } catch (error) {
          showToast("Lagu gagal diputar. Coba lagi.");
        }
      } else {
        bgMusic.pause();
        musicLabel.textContent = "Play About You";
        musicIcon.textContent = "♫";
        musicToggle.setAttribute("aria-pressed", "false");
           }
         });
        }
     });
    
  


  
