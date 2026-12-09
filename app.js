(function () {
  const STORAGE_KEY = "musc552_linear_progress_v1";

  const STEPS = [
    // LESSON 1
    {
      id: "l1-v1",
      lesson: "Lesson 1",
      type: "Video",
      title: "Lesson 1 — Video 1: Why IPA & Pure Vowels Beat English Spelling",
      videoFile: "assets/video/lesson1-video1.mp4",
      transcriptFile: "assets/transcripts/lesson1-video1.txt",
      duration: "~55s",
      script: "English spelling is unpredictable when you're singing—the same letters can sound completely different from word to word. In Italian, pure vowels stay on one steady vowel shape from start to finish instead of sliding like English diphthongs. In this module, we use International Phonetic Alphabet symbols as a clear map so you know the exact vowel before you sing. Watch out for adding an English glide onto [e] or [o]—keep the sound pure and steady."
    },
    {
      id: "l1-a1",
      lesson: "Lesson 1",
      type: "Assignment",
      title: "Lesson 1 — Assignment 1: Spot the English Diphthong Trap",
      prompt: "Which Italian vowels must stay pure monophthongs without gliding into English off-glides like [eɪ] or [oʊ]?",
      options: [
        "[e] and [o] (e.g., sera, ora)",
        "Only consonants [t] and [n]",
        "Breath marks at the end of a phrase"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Italian [e] and [o] should stay pure rather than gliding into [eɪ] or [oʊ]."
    },
    {
      id: "l1-v2",
      lesson: "Lesson 1",
      type: "Video",
      title: "Lesson 1 — Video 2: Jaw Release, Tongue Posture & Vowel Shapes",
      videoFile: "assets/video/lesson1-video2.mp4",
      transcriptFile: "assets/transcripts/lesson1-video2.txt",
      duration: "~65s",
      script: "To sing pure Italian vowels without strain, start with an easy, unforced jaw release and a forward-resting tongue. Front vowels [i], [e], and [ɛ] stay forward with unrounded lips, while [a] opens with an easy vertical drop without pulling back into the throat. When you move to [ɔ], [o], and [u], use gentle lip rounding and open space so each vowel stays clear and balanced."
    },
    {
      id: "l1-a2",
      lesson: "Lesson 1",
      type: "Assignment",
      title: "Lesson 1 — Assignment 2: Jaw & Tongue Alignment Check",
      prompt: "What supports a healthy, pure Italian [a] rather than a tense, pulled-back sound?",
      options: [
        "Clenching the jaw and pulling the tongue root back",
        "An easy vertical jaw release with a forward-resting tongue",
        "Tightening the lips into a narrow line"
      ],
      correctIndex: 1,
      feedbackOk: "Correct! An easy vertical jaw release and forward tongue posture prevent constriction."
    },
    {
      id: "l1-assess",
      lesson: "Lesson 1",
      type: "Assessment",
      title: "Lesson 1 — Assessment 1: IPA Symbol & Vowel Discrimination Quiz",
      prompt: "Which pair correctly contrasts a close-mid and open-mid vowel in Italian?",
      options: [
        "[e] (close-mid front) vs. [ɛ] (open-mid front)",
        "[i] (vowel) vs. [l] (consonant)",
        "[a] (low) vs. a breath mark"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! [e]/[ɛ] and [o]/[ɔ] are key open/closed vowel contrasts to transcribe accurately."
    },

    // LESSON 2
    {
      id: "l2-v1",
      lesson: "Lesson 2",
      type: "Video",
      title: "Lesson 2 — Video 1: Clean Onsets & Crisp Consonants Without Breaking Legato",
      videoFile: "assets/video/lesson2-video1.mp4",
      transcriptFile: "assets/transcripts/lesson2-video1.txt",
      duration: "~60s",
      script: "Consonants give Italian text crisp clarity, but they shouldn't chop up your vocal line. Think of consonants as quick, efficient stops and releases right on the edge of the vowel so your airflow and legato stay connected. Speak the rhythm cleanly first, then let the vowel carry the sustained line."
    },
    {
      id: "l2-a1",
      lesson: "Lesson 2",
      type: "Assignment",
      title: "Lesson 2 — Assignment 1: Consonant Clarity Check",
      prompt: "How should singers treat consonants in Italian vocal repertoire?",
      options: [
        "As quick, clean articulations on the edge of the vowel without stopping airflow/legato",
        "As long, heavy stops that break every phrase",
        "By skipping consonants on high notes"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Crisp, efficient consonants preserve intelligibility without breaking legato."
    },
    {
      id: "l2-v2",
      lesson: "Lesson 2",
      type: "Video",
      title: "Lesson 2 — Video 2: Connecting Vowels Through Legato Phrasing",
      videoFile: "assets/video/lesson2-video2.mp4",
      transcriptFile: "assets/transcripts/lesson2-video2.txt",
      duration: "~60s",
      script: "Legato singing means connecting vowel to vowel smoothly while keeping your consonants nimble. Don't pause or collapse your vowel shape between syllables—keep the resonance continuous right up to your planned breath. Try speaking the line in rhythm, then singing it smoothly on one connected breath."
    },
    {
      id: "l2-a2",
      lesson: "Lesson 2",
      type: "Assignment",
      title: "Lesson 2 — Assignment 2: Legato Line Check",
      prompt: "What keeps a legato phrase connected between syllables?",
      options: [
        "Sustaining steady vowel resonance and airflow up to planned breath points",
        "Dropping breath support before every consonant",
        "Changing vowel shape randomly mid-note"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Steady airflow and consistent vowel resonance sustain the legato line."
    },
    {
      id: "l2-assess",
      lesson: "Lesson 2",
      type: "Assessment",
      title: "Lesson 2 — Assessment 2: Short Vocal Phrase Performance Checkpoint",
      prompt: "In Assessment 2 (Short Vocal Phrase Performance), which rubric dimensions are evaluated?",
      options: [
        "Vowel purity, intonation, consonant clarity, and legato phrasing",
        "Memorizing only English translations",
        "Speaking without pitch or rhythm"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Assessment 2 evaluates applied performance across vowel purity, intonation, and legato."
    },

    // LESSON 3
    {
      id: "l3-v1",
      lesson: "Lesson 3",
      type: "Video",
      title: "Lesson 3 — Video 1: Transcribing Italian Text into IPA & Marking the Score",
      videoFile: "assets/video/lesson3-video1.mp4",
      transcriptFile: "assets/transcripts/lesson3-video1.txt",
      duration: "~65s",
      script: "Before you sing an Italian phrase, write out the IPA transcription above the text and pay close attention to open versus closed vowels—[e] versus [ɛ] and [o] versus [ɔ]. Next, mark your breath spots and phrase direction on the score using clear vocal pedagogy terms. Doing this prep work first makes your singing much more accurate and confident."
    },
    {
      id: "l3-a1",
      lesson: "Lesson 3",
      type: "Assignment",
      title: "Lesson 3 — Assignment 1: Score & IPA Prep Check",
      prompt: "What should a singer mark on a score before singing an assigned Italian excerpt?",
      options: [
        "IPA vowel/consonant symbols plus breath, phrasing, and diction cues",
        "Nothing—only read lyrics silently after performing",
        "Random dynamic markings unrelated to the phrase"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Marking IPA symbols alongside breath and phrasing cues prepares accurate execution."
    },
    {
      id: "l3-v2",
      lesson: "Lesson 3",
      type: "Video",
      title: "Lesson 3 — Video 2: Performing the Italian Phrase with Pure Diction & Legato",
      videoFile: "assets/video/lesson3-video2.mp4",
      transcriptFile: "assets/transcripts/lesson3-video2.txt",
      duration: "~55s",
      script: "Now let's put everything together in a short Italian phrase. First speak the IPA clearly so every vowel shape and consonant release is locked in. Then sing the phrase with steady vowel purity, clean articulation, and connected legato phrasing from start to finish."
    },
    {
      id: "l3-a2",
      lesson: "Lesson 3",
      type: "Assignment",
      title: "Lesson 3 — Assignment 2: Speak-to-Sing Workflow Check",
      prompt: "What is the recommended practice order before singing the final phrase?",
      options: [
        "Speak the IPA/text cleanly first, then sing with pure vowels and legato",
        "Sing at maximum volume before checking vowel shapes",
        "Skip consonant articulation on every phrase"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Speaking the IPA cleanly first sets up pure vowels and smooth legato when singing."
    },
    {
      id: "l3-assess",
      lesson: "Lesson 3",
      type: "Assessment",
      title: "Lesson 3 — Assessment 3: Annotated Diction & IPA Score Markup",
      prompt: "What does Assessment 3 require students to complete on a short Italian vocal text/score?",
      options: [
        "IPA transcription of pure/open/closed vowels and score markup of breath, phrasing, and diction",
        "A 10-page history essay on Italian opera houses",
        "Replacing all Italian words with English slang"
      ],
      correctIndex: 0,
      feedbackOk: "Correct! Assessment 3 combines accurate IPA transcription with score annotation of breath, phrasing, and diction."
    }
  ];

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCompleted(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota issues
    }
  }

  function isUnlocked(index, completedSet) {
    if (index === 0) return true;
    const prevId = STEPS[index - 1].id;
    return completedSet.has(prevId);
  }

  function completeStep(stepId) {
    const completed = new Set(loadCompleted());
    completed.add(stepId);
    saveCompleted(Array.from(completed));
    renderLinearCourse();
  }

  function renderLinearCourse() {
    const container = document.getElementById("linear-course-container");
    const progressText = document.getElementById("progress-summary");
    const progressFill = document.getElementById("progress-fill");
    const assessmentGateBanner = document.getElementById("assessment-gate-status");

    if (!container) return;

    const completed = new Set(loadCompleted());
    const total = STEPS.length;
    const doneCount = STEPS.filter((s) => completed.has(s.id)).length;
    const pct = Math.round((doneCount / total) * 100);

    if (progressText) {
      progressText.textContent = `Linear Progress: ${doneCount} of ${total} steps completed (${pct}%)`;
    }
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
    }
    if (assessmentGateBanner) {
      const unlockedAssessments = STEPS.filter(
        (s, idx) => s.type === "Assessment" && isUnlocked(idx, completed)
      ).length;
      assessmentGateBanner.textContent =
        `Unlocked Assessments: ${unlockedAssessments} of 3 (complete each lesson's videos and assignments in order to unlock).`;
    }

    container.innerHTML = "";

    STEPS.forEach((step, idx) => {
      const unlocked = isUnlocked(idx, completed);
      const isDone = completed.has(step.id);

      const card = document.createElement("div");
      card.className = "step-card" + (!unlocked ? " locked" : "") + (isDone ? " completed" : "");

      let badgeHtml = `<span class="badge badge-locked">Locked — Complete Previous Step</span>`;
      if (isDone) {
        badgeHtml = `<span class="badge badge-done">Completed</span>`;
      } else if (unlocked) {
        badgeHtml = `<span class="badge badge-open">Current Step (${step.type})</span>`;
      }

      let bodyHtml = "";

      if (!unlocked) {
        bodyHtml = `<p class="muted">Complete <strong>${STEPS[idx - 1].title}</strong> first to unlock this step.</p>`;
      } else if (step.type === "Video") {
        bodyHtml = `
          <div class="media-placeholder">
            <strong>Video Slot (${step.duration}):</strong> Insert <code>${step.videoFile}</code> (and captions/transcript <code>${step.transcriptFile}</code>)
            <video controls preload="none">
              <source src="./${step.videoFile}" type="video/mp4" />
              <track kind="captions" src="./${step.transcriptFile}" srclang="en" label="English" />
            </video>
            <div class="rule-2-links">
              <a class="btn btn-outline" href="./${step.videoFile}" download>Download Video</a>
              <a class="btn btn-outline" href="./${step.transcriptFile}">Transcript</a>
            </div>
          </div>
          <div class="script-box">
            <strong>Recording Script:</strong> "${step.script}"
          </div>
          <button type="button" class="btn" data-complete="${step.id}">${isDone ? "Completed ✓" : "Mark Video Watched & Continue"}</button>
        `;
      } else {
        const optionsHtml = step.options
          .map(
            (opt, oIdx) => `
            <label style="display:block; margin: 0.35rem 0; cursor:pointer;">
              <input type="radio" name="q-${step.id}" value="${oIdx}" /> ${opt}
            </label>`
          )
          .join("");

        bodyHtml = `
          <p><strong>${step.prompt}</strong></p>
          <div>${optionsHtml}</div>
          <div id="fb-${step.id}" style="margin: 0.5rem 0; font-weight: 600;"></div>
          <button type="button" class="btn" id="submit-${step.id}">Submit ${step.type}</button>
        `;
      }

      card.innerHTML = `
        <div class="step-header">
          <div>
            <span class="muted">${step.lesson} &bull; ${step.type}</span>
            <h3 style="margin: 0.15rem 0 0;">${step.title}</h3>
          </div>
          ${badgeHtml}
        </div>
        ${bodyHtml}
      `;

      container.appendChild(card);

      if (unlocked && step.type === "Video") {
        const btn = card.querySelector(`[data-complete="${step.id}"]`);
        if (btn) {
          btn.addEventListener("click", () => completeStep(step.id));
        }
      } else if (unlocked && step.type !== "Video") {
        const submitBtn = card.querySelector(`#submit-${step.id}`);
        const fbEl = card.querySelector(`#fb-${step.id}`);
        if (submitBtn && fbEl) {
          submitBtn.addEventListener("click", () => {
            const chosen = card.querySelector(`input[name="q-${step.id}"]:checked`);
            if (!chosen) {
              fbEl.style.color = "var(--gold)";
              fbEl.textContent = "Please select an answer before continuing.";
              return;
            }
            if (Number(chosen.value) === step.correctIndex) {
              fbEl.style.color = "var(--success)";
              fbEl.textContent = step.feedbackOk;
              completeStep(step.id);
            } else {
              fbEl.style.color = "var(--gold)";
              fbEl.textContent = "Not quite—review the lesson prompt and try again.";
            }
          });
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLinearCourse();
    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        renderLinearCourse();
      });
    }
  });
})();
