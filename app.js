(function () {
  const VOWEL_DATA = {
    "[i]": {
      label: "[i] — High Front Unrounded",
      examples: "mio, sì, vita",
      posture: "Tongue arched high and forward near the hard palate; lips unrounded without pulling into a wide smile.",
      trap: "Avoid lax English [ɪ] (as in 'sit') or stiff tongue-root tension.",
      cue: "Start with a gentle lip-trill or straw glide into [i] while keeping the jaw easy."
    },
    "[e]": {
      label: "[e] — Close-Mid Front Unrounded",
      examples: "sera, per, bene (closed e)",
      posture: "Tongue slightly lower than [i] but still forward; unrounded lips; steady single vowel quality.",
      trap: "Avoid adding an English off-glide toward [ɪ] / [eɪ] (like 'say').",
      cue: "Keep the vowel steady through the entire note value without tightening the throat."
    },
    "[ɛ]": {
      label: "[ɛ] — Open-Mid Front Unrounded",
      examples: "bello, cielo, terra",
      posture: "More vertical jaw release and slightly lower tongue than [e]; unrounded, relaxed lips.",
      trap: "Avoid spreading the mouth laterally or over-brightening into a twangy sound.",
      cue: "Drop the jaw slightly and keep the tongue tip lightly behind the lower front teeth."
    },
    "[a]": {
      label: "[a] — Low Central-Front Unrounded",
      examples: "amare, caro, anima",
      posture: "Open vertical space with a released jaw and forward-leaning tongue body.",
      trap: "Avoid pulling the tongue back into a dark, hollow [ɑ] or nasalizing.",
      cue: "Think of a relaxed, unhurried vertical drop with clear forward resonance."
    },
    "[ɔ]": {
      label: "[ɔ] — Open-Mid Back Rounded",
      examples: "core, notte, sole",
      posture: "Open vowel space paired with gentle, natural lip rounding and lifted soft palate.",
      trap: "Avoid unrounding into [ɑ] or over-darkening down the throat.",
      cue: "Pair an easy 'yawn/surprise' lift with gentle rounding—never push the larynx down."
    },
    "[o]": {
      label: "[o] — Close-Mid Back Rounded",
      examples: "ora, amore, voce",
      posture: "Higher back tongue posture than [ɔ] with clear, consistent lip rounding.",
      trap: "Avoid gliding into an English [oʊ] diphthong (like 'go').",
      cue: "Lock in the rounded lip shape before phonating so the vowel stays pure."
    },
    "[u]": {
      label: "[u] — High Back Rounded",
      examples: "tu, luce, luna",
      posture: "High back tongue arch with focused forward lip rounding and open throat space.",
      trap: "Avoid sliding from [ju] or collapsing into a tight 'hoot.'",
      cue: "Keep airflow steady and balanced so high/low notes stay connected and resonant."
    }
  };

  const QUIZ_ITEMS = [
    {
      question: "1. What is the most common English habit to avoid when singing Italian [e] and [o]?",
      options: [
        "Adding a diphthongal glide (like [eɪ] or [oʊ]) near the end of the note",
        "Using dental consonants before vowels",
        "Rounding the lips on [u]"
      ],
      correct: 0,
      explanation: "Italian [e] and [o] are pure monophthongs—hold one steady vowel quality rather than gliding into [eɪ] or [oʊ]."
    },
    {
      question: "2. Which vowel pair shows the contrast between close-mid and open-mid front vowels?",
      options: [
        "[i] and [u]",
        "[e] and [ɛ]",
        "[a] and [ɔ]"
      ],
      correct: 1,
      explanation: "[e] is close-mid front and [ɛ] is open-mid front; [o] and [ɔ] are the matching close-mid and open-mid back pair."
    },
    {
      question: "3. Which vocal posture helps keep Italian [a] pure rather than pulled back and dark?",
      options: [
        "Clenching the jaw and pulling the tongue root back",
        "Dropping the jaw easily with a forward, unhurried vowel space",
        "Raising the shoulders on every inhale"
      ],
      correct: 1,
      explanation: "An easy jaw release and forward vowel space prevent throat constriction and keep tone vibrant."
    }
  ];

  function initVowelCoach() {
    const selector = document.getElementById("vowel-selector");
    const display = document.getElementById("vowel-coach-display");
    if (!selector || !display) return;

    const keys = Object.keys(VOWEL_DATA);
    selector.innerHTML = "";

    keys.forEach((symbol, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vowel-btn" + (index === 0 ? " active" : "");
      btn.textContent = symbol;
      btn.addEventListener("click", () => {
        selector.querySelectorAll(".vowel-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderVowel(symbol);
      });
      selector.appendChild(btn);
    });

    function renderVowel(symbol) {
      const item = VOWEL_DATA[symbol];
      display.innerHTML = `
        <h3>${item.label}</h3>
        <p><strong>Italian Examples:</strong> <em>${item.examples}</em></p>
        <p><strong>Articulatory Posture:</strong> ${item.posture}</p>
        <p><strong>English Habit to Avoid:</strong> ${item.trap}</p>
        <p><strong>Studio Cue:</strong> ${item.cue}</p>
      `;
    }

    renderVowel(keys[0]);
  }

  function initMiniQuiz() {
    const container = document.getElementById("ipa-mini-quiz");
    if (!container) return;

    let currentIndex = 0;

    function renderQuestion() {
      const q = QUIZ_ITEMS[currentIndex];
      container.innerHTML = `
        <p><strong>${q.question}</strong></p>
        <div id="quiz-options"></div>
        <div id="quiz-feedback" class="feedback-msg"></div>
        <div style="margin-top: 0.75rem;">
          <button type="button" class="btn btn-outline" id="next-quiz-btn">Next Practice Question</button>
        </div>
      `;

      const optionsDiv = container.querySelector("#quiz-options");
      const feedbackDiv = container.querySelector("#quiz-feedback");

      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = optText;
        btn.addEventListener("click", () => {
          if (idx === q.correct) {
            feedbackDiv.style.color = "var(--success)";
            feedbackDiv.textContent = "Correct — " + q.explanation;
          } else {
            feedbackDiv.style.color = "var(--accent)";
            feedbackDiv.textContent = "Not quite — " + q.explanation;
          }
        });
        optionsDiv.appendChild(btn);
      });

      container.querySelector("#next-quiz-btn").addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % QUIZ_ITEMS.length;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  function initSlotTracker() {
    const summaryEl = document.getElementById("media-slot-summary");
    const slots = document.querySelectorAll(".media-slot");
    if (!summaryEl || slots.length === 0) return;

    let readyCount = 0;
    let pendingCount = 0;

    slots.forEach((slot) => {
      const status = slot.getAttribute("data-status");
      const badge = slot.querySelector(".slot-badge");
      if (status === "ready") {
        readyCount += 1;
        if (badge) {
          badge.className = "slot-badge badge-ready";
          badge.textContent = "Ready";
        }
      } else {
        pendingCount += 1;
        if (badge) {
          badge.className = "slot-badge badge-pending";
          badge.textContent = "Video / Audio Slot — Insert Media";
        }
      }
    });

    summaryEl.textContent =
      `Media Slot Status: ${readyCount} completed / ${pendingCount} pending insertion (Total slots: ${slots.length}).`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initVowelCoach();
    initMiniQuiz();
    initSlotTracker();
  });
})();
