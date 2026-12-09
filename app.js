(function () {
  "use strict";
  const PROGRESS_KEY = "musc552-ipa-completed-videos-v1";
  const PASS_MARK = 8;
  const VOWELS = {
    "[i]": { name: "Close front unrounded", example: "sì, mio", tip: "Keep the tongue forward and the lips relaxed; avoid the English [ɪ] in ‘sit’." },
    "[e]": { name: "Close-mid front unrounded", example: "sera, per", tip: "Hold a steady vowel—do not glide toward the [eɪ] sound in English ‘say’." },
    "[ɛ]": { name: "Open-mid front unrounded", example: "bello, cielo", tip: "Allow an easy jaw drop while keeping the tongue forward." },
    "[a]": { name: "Open front/central unrounded", example: "caro, amare", tip: "Release the jaw easily; avoid pulling the vowel back or darkening it." },
    "[ɔ]": { name: "Open-mid back rounded", example: "core, notte", tip: "Use gentle lip rounding and an open, unforced throat space." },
    "[o]": { name: "Close-mid back rounded", example: "ora, amore", tip: "Keep the rounded lips steady; avoid the off-glide in English ‘go’." },
    "[u]": { name: "Close back rounded", example: "tu, luce", tip: "Keep the lips rounded and airflow steady." }
  };
  const VIDEO_SLOTS = [
    { id: "vid-1", title: "1. Why IPA & pure vowels", src: "assets/video/video1-ipa-intro.mp4", transcript: "assets/video/video1-transcript.txt" },
    { id: "vid-2", title: "2. Jaw release & the seven vowels", src: "assets/video/video2-pure-vowels.mp4", transcript: "assets/video/video2-transcript.txt" },
    { id: "vid-3", title: "3. Consonants & legato", src: "assets/video/video3-consonants-legato.mp4", transcript: "assets/video/video3-transcript.txt" },
    { id: "vid-4", title: "4. Singing an Italian phrase", src: "assets/video/video4-phrase-demo.mp4", transcript: "assets/video/video4-transcript.txt" }
  ];
  const QUESTIONS = [
    { prompt: "Which IPA symbol represents the close front unrounded vowel in Italian sì?", options: ["[i]", "[ɪ]", "[e]", "[u]"], answer: 0, explain: "Italian sì uses the pure close-front vowel [i], not English [ɪ]." },
    { prompt: "Which pair contains the two open-mid vowels in this Italian vowel set?", options: ["[i] and [u]", "[e] and [o]", "[ɛ] and [ɔ]", "[a] and [i]"], answer: 2, explain: "[ɛ] is open-mid front and [ɔ] is open-mid back." },
    { prompt: "What should a singer avoid when sustaining Italian [e]?", options: ["A steady tongue position", "Gliding toward [eɪ]", "Relaxed jaw movement", "Consistent airflow"], answer: 1, explain: "Italian [e] stays steady; avoid the English-style [eɪ] off-glide." },
    { prompt: "Which word is an example of the open-mid front vowel [ɛ]?", options: ["bello", "tu", "ora", "sì"], answer: 0, explain: "The lesson examples include bello and cielo for [ɛ]." },
    { prompt: "For Italian [a], which physical cue best supports a clear, free sound?", options: ["Pull the tongue far back", "Tighten the jaw", "Allow an easy jaw release", "Round the lips strongly"], answer: 2, explain: "An easy jaw release helps keep [a] open without pulling it back or darkening it." },
    { prompt: "How should the lips shape the back vowels [ɔ], [o], and [u]?", options: ["Keep them rounded, without forcing tension", "Spread them wide", "Alternate between rounded and spread", "Hold the jaw completely still"], answer: 0, explain: "These are back rounded vowels; use gentle, comfortable rounding." },
    { prompt: "Which description best distinguishes Italian [o] from the vowel in English ‘go’?", options: ["Italian [o] is always unvoiced", "Italian [o] stays steady rather than adding an [ʊ] glide", "Italian [o] is a diphthong", "Italian [o] uses a spread smile"], answer: 1, explain: "Keep Italian [o] steady and avoid the off-glide often heard in English ‘go’." },
    { prompt: "Which sequence lists the seven pure Italian vowels studied in this module?", options: ["[i, e, ɛ, a, ɔ, o, u]", "[i, ɪ, e, a, ə, o, u]", "[a, e, i, o, u]", "[i, eɪ, ɛ, aʊ, ɔ, o, u]"], answer: 0, explain: "The seven-vowel set is [i, e, ɛ, a, ɔ, o, u]." },
    { prompt: "What does ‘legato’ ask a singer to maintain across a phrase?", options: ["An uninterrupted, connected vocal line", "A separate breath after every syllable", "A diphthong on each long vowel", "Maximum jaw tension"], answer: 0, explain: "Legato means sustaining a connected line while articulating clearly." },
    { prompt: "You finish the lesson videos and submit the knowledge check. What is the next step for sharing your result?", options: ["Assume it was automatically emailed", "Take a screenshot of the visible score and review, then email it to your instructor", "Delete the browser history", "Send only an audio recording"], answer: 1, explain: "The site does not send results automatically. Screenshot the completed result and email it as instructed." }
  ];

  function readProgress() {
    try { const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]"); return Array.isArray(saved) ? saved : []; }
    catch (_) { return []; }
  }
  function isUnlocked() { return VIDEO_SLOTS.every((video) => readProgress().includes(video.id)); }
  function gateRestrictedPages() {
    const path = location.pathname.split("/").pop();
    if ((path === "assessments.html" || path === "resources.html") && !isUnlocked()) {
      const lock = document.getElementById("quiz-lock");
      const area = document.getElementById("quiz-area");
      if (lock) lock.hidden = false;
      if (area) area.hidden = true;
      document.querySelectorAll("[data-gated-link]").forEach((link) => {
        if (link.getAttribute("href") === path) link.setAttribute("aria-disabled", "true");
      });
    }
  }
  function playSoundByte(symbol) {
    const status = document.getElementById("audio-byte-status");
    if (status) status.textContent = `Audio sample for ${symbol} will be available when the sound recordings are added.`;
  }
  function renderVowelChart() {
    const buttons = document.getElementById("ipa-chart-buttons");
    const card = document.getElementById("ipa-active-card");
    if (!buttons || !card) return;
    let active = "[a]";
    function select(symbol) {
      active = symbol;
      buttons.replaceChildren();
      Object.keys(VOWELS).forEach((key) => {
        const button = document.createElement("button"); button.type = "button"; button.className = `ipa-pill${key === active ? " active" : ""}`; button.setAttribute("aria-pressed", String(key === active)); button.textContent = key;
        button.addEventListener("click", () => select(key)); buttons.appendChild(button);
      });
      const vowel = VOWELS[active];
      card.innerHTML = `<div class="ipa-card-top"><span class="ipa-big">${active}</span><div><strong>${vowel.name}</strong><br><span>Examples: <em>${vowel.example}</em></span></div><button type="button" id="replay-byte-btn" class="mini-btn">Hear the cue</button></div><p class="ipa-tip">${vowel.tip}</p><p id="audio-byte-status" class="muted-note" aria-live="polite">Select a symbol to review its sound guidance.</p>`;
      document.getElementById("replay-byte-btn").addEventListener("click", () => playSoundByte(active));
    }
    select(active);
  }
  function renderProgress() {
    const completed = readProgress();
    const count = VIDEO_SLOTS.filter((video) => completed.includes(video.id)).length;
    const label = document.getElementById("progress-label");
    const hint = document.getElementById("progress-hint");
    const fill = document.getElementById("progress-fill");
    const bar = document.querySelector("[role='progressbar']");
    if (label) label.textContent = `${count} of ${VIDEO_SLOTS.length} videos complete`;
    if (hint) hint.textContent = count === VIDEO_SLOTS.length ? "All lessons are complete—your quiz is unlocked." : "Watch each video all the way through to unlock the quiz.";
    if (fill) fill.style.width = `${count / VIDEO_SLOTS.length * 100}%`;
    if (bar) bar.setAttribute("aria-valuenow", String(count));
    const next = document.getElementById("lesson-next"); if (next) next.hidden = count !== VIDEO_SLOTS.length;
  }
  function renderVideoSlots() {
    const container = document.getElementById("video-slots-grid"); if (!container) return;
    const completed = readProgress();
    container.innerHTML = VIDEO_SLOTS.map((video, index) => {
      const isComplete = completed.includes(video.id);
      const canPlay = index === 0 || completed.includes(VIDEO_SLOTS[index - 1].id);
      return `<article class="video-slot-card${isComplete ? " is-complete" : ""}"><div class="video-title-row"><span class="video-index">${String(index + 1).padStart(2, "0")}</span><h3>${video.title}</h3><span class="video-status">${isComplete ? "Complete ✓" : canPlay ? "Ready" : "Locked"}</span></div><video controls preload="metadata" playsinline class="lesson-video" data-video-id="${video.id}" ${canPlay ? "" : "controlslist=nodownload"}><source src="${video.src}" type="video/mp4" /><track kind="captions" label="English captions" srclang="en" src="${video.transcript}" default /><p>Your browser does not support video. <a href="${video.src}">Open the video file</a> or use the transcript.</p></video><p class="video-help">Watch to the end to record completion. Add the MP4 at <code>${video.src}</code>.</p><div class="slot-actions"><a href="${video.transcript}">Open transcript</a></div></article>`;
    }).join("");
    container.querySelectorAll("video[data-video-id]").forEach((player) => {
      player.addEventListener("ended", () => {
        const id = player.dataset.videoId;
        if (!readProgress().includes(id)) {
          const updated = [...readProgress(), id];
          try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated)); } catch (_) { /* Keep this page usable when storage is disabled. */ }
        }
        renderProgress(); renderVideoSlots();
      });
      player.addEventListener("error", () => {
        const help = player.parentElement.querySelector(".video-help");
        if (help) help.textContent = `This video file is not uploaded yet. Add the MP4 at ${VIDEO_SLOTS.find((item) => item.id === player.dataset.videoId).src}.`;
      });
    });
  }
  function renderQuiz() {
    const form = document.getElementById("ipa-quiz-form"); const questionsEl = document.getElementById("quiz-questions"); const area = document.getElementById("quiz-area");
    if (!form || !questionsEl || !area || !isUnlocked()) return;
    area.hidden = false;
    questionsEl.innerHTML = QUESTIONS.map((question, i) => `<fieldset class="question-card" data-question="${i}"><legend><span class="question-number">${String(i + 1).padStart(2, "0")}</span>${question.prompt}</legend><div class="answer-options">${question.options.map((option, j) => `<label><input type="radio" name="q${i}" value="${j}" required><span>${option}</span></label>`).join("")}</div></fieldset>`).join("");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form); let score = 0;
      const review = QUESTIONS.map((question, i) => {
        const selected = Number(data.get(`q${i}`)); const correct = selected === question.answer; if (correct) score++;
        const fieldset = questionsEl.querySelector(`[data-question="${i}"]`); fieldset.classList.toggle("answer-correct", correct); fieldset.classList.toggle("answer-incorrect", !correct);
        fieldset.querySelectorAll("input").forEach((input) => { input.disabled = true; });
        return `<li class="${correct ? "review-correct" : "review-incorrect"}"><strong>${i + 1}. ${correct ? "Correct" : `Review: ${question.options[question.answer]}`}</strong><span>${question.explain}</span></li>`;
      }).join("");
      const results = document.getElementById("quiz-results"); results.hidden = false;
      results.innerHTML = `<p class="eyebrow">YOUR RESULT</p><h2>${score} / ${QUESTIONS.length} correct</h2><p>${score >= PASS_MARK ? "Great work—you met the 80% target." : "Review the explanations below and try again to strengthen your understanding."}</p><h3>Answer review</h3><ol class="answer-review">${review}</ol><button type="button" class="btn btn-outline" id="retake-quiz">Try again</button>`;
      results.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("retake-quiz").addEventListener("click", () => { form.reset(); questionsEl.querySelectorAll("input").forEach((input) => { input.disabled = false; }); questionsEl.querySelectorAll(".question-card").forEach((card) => card.classList.remove("answer-correct", "answer-incorrect")); results.hidden = true; form.scrollIntoView({ behavior: "smooth", block: "start" }); });
    });
  }
  document.addEventListener("DOMContentLoaded", () => { gateRestrictedPages(); renderVowelChart(); renderVideoSlots(); renderProgress(); renderQuiz(); });
})();
