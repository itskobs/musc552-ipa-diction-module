(function () {
  const VOWELS = {
    "[i]": {
      name: "Close Front Unrounded",
      example: "sì, mio",
      tip: "Forward tongue, relaxed lips—avoid English 'sit' [ɪ].",
      audioSrc: "assets/audio/i.mp3"
    },
    "[e]": {
      name: "Close-Mid Front Unrounded",
      example: "sera, per",
      tip: "Steady vowel—don't glide into English 'say' [eɪ].",
      audioSrc: "assets/audio/e.mp3"
    },
    "[ɛ]": {
      name: "Open-Mid Front Unrounded",
      example: "bello, cielo",
      tip: "Easy jaw drop; keep tongue forward and unspread.",
      audioSrc: "assets/audio/epsilon.mp3"
    },
    "[a]": {
      name: "Open Front/Central Unrounded",
      example: "caro, amare",
      tip: "Open, unhurried jaw release—avoid pulling back/dark.",
      audioSrc: "assets/audio/a.mp3"
    },
    "[ɔ]": {
      name: "Open-Mid Back Rounded",
      example: "core, notte",
      tip: "Gentle lip rounding with open throat space.",
      audioSrc: "assets/audio/open-o.mp3"
    },
    "[o]": {
      name: "Close-Mid Back Rounded",
      example: "ora, amore",
      tip: "Rounded lips held steady—no 'go' [oʊ] off-glide.",
      audioSrc: "assets/audio/o.mp3"
    },
    "[u]": {
      name: "Close Back Rounded",
      example: "tu, luce",
      tip: "Forward lip rounding and steady airflow.",
      audioSrc: "assets/audio/u.mp3"
    }
  };

  const VIDEO_SLOTS = [
    {
      id: "vid-1",
      title: "Video 1: Why IPA & Pure Vowels (~1 min)",
      src: "assets/video/video1-ipa-intro.mp4",
      transcript: "assets/video/video1-transcript.txt"
    },
    {
      id: "vid-2",
      title: "Video 2: Jaw Release & 7 Vowels (~1 min)",
      src: "assets/video/video2-pure-vowels.mp4",
      transcript: "assets/video/video2-transcript.txt"
    },
    {
      id: "vid-3",
      title: "Video 3: Consonants & Legato (~1 min)",
      src: "assets/video/video3-consonants-legato.mp4",
      transcript: "assets/video/video3-transcript.txt"
    },
    {
      id: "vid-4",
      title: "Video 4: Singing an Italian Phrase (~1 min)",
      src: "assets/video/video4-phrase-demo.mp4",
      transcript: "assets/video/video4-transcript.txt"
    }
  ];

  const player = new Audio();
  let activeSymbol = "[a]";

  function playSoundByte(symbol) {
    const info = VOWELS[symbol];
    const statusEl = document.getElementById("audio-byte-status");
    if (!info) return;

    player.src = info.audioSrc;
    player.play().then(() => {
      if (statusEl) statusEl.textContent = `Playing sound byte for ${symbol} (${info.example})`;
    }).catch(() => {
      if (statusEl) {
        statusEl.textContent = `Sound byte slot ready for ${symbol} (${info.audioSrc}) — add audio file or link open-source clip.`;
      }
    });
  }

  function renderVowelChart() {
    const buttonsEl = document.getElementById("ipa-chart-buttons");
    const cardEl = document.getElementById("ipa-active-card");
    if (!buttonsEl || !cardEl) return;

    buttonsEl.innerHTML = "";
    Object.keys(VOWELS).forEach((sym) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ipa-pill" + (sym === activeSymbol ? " active" : "");
      btn.textContent = sym;
      btn.addEventListener("click", () => {
        activeSymbol = sym;
        renderVowelChart();
        playSoundByte(sym);
      });
      buttonsEl.appendChild(btn);
    });

    const v = VOWELS[activeSymbol];
    cardEl.innerHTML = `
      <div class="ipa-card-top">
        <span class="ipa-big">${activeSymbol}</span>
        <div>
          <strong>${v.name}</strong><br />
          <span>Examples: <em>${v.example}</em></span>
        </div>
        <button type="button" id="replay-byte-btn" class="mini-btn">Play Sound Byte</button>
      </div>
      <p class="ipa-tip">${v.tip}</p>
      <p id="audio-byte-status" class="muted-note">Click a vowel or "Play Sound Byte" to audition.</p>
    `;

    const replayBtn = document.getElementById("replay-byte-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => playSoundByte(activeSymbol));
    }
  }

  function renderVideoSlots() {
    const container = document.getElementById("video-slots-grid");
    if (!container) return;

    container.innerHTML = VIDEO_SLOTS.map((vid) => `
      <div class="video-slot-card">
        <div class="video-slot-title">${vid.title}</div>
        <div class="video-placeholder">
          <span>Insert Video: <code>${vid.src}</code></span>
        </div>
        <video controls preload="none" class="lesson-video">
          <source src="${vid.src}" type="video/mp4" />
        </video>
        <div class="slot-actions">
          <a href="${vid.src}" download>Download MP4</a>
          <a href="${vid.transcript}">Transcript</a>
        </div>
      </div>
    `).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderVowelChart();
    renderVideoSlots();
  });
})();
