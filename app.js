(function () {
  const STORAGE_KEY = "musc552_linear_progress_v2";

  const STEPS = [
    // ==================== LESSON 1 (60 MIN) ====================
    {
      id: "l1-v1",
      lesson: "Lesson 1 (Min 0–20)",
      type: "Video",
      title: "Video 1A: Why IPA & Pure Vowels Beat English Spelling",
      videoFile: "assets/video/lesson1-video1.mp4",
      transcriptFile: "assets/transcripts/lesson1-video1.txt",
      duration: "~55s",
      script: "English spelling is unpredictable when you're singing—the same letters can sound completely different from word to word. In Italian, pure vowels stay on one steady vowel shape from start to finish instead of sliding like English diphthongs. In this module, we use International Phonetic Alphabet symbols as a clear map so you know the exact vowel before you sing. Watch out for adding an English glide onto [e] or [o]—keep the sound pure and steady."
    },
    {
      id: "l1-a1",
      lesson: "Lesson 1 (Min 10–20)",
      type: "Assignment",
      title: "Assignment 1A: English Diphthong Trap & Pure Vowel Audit",
      prompt: "A high-school singer sings the Italian word 'sera' [ˈse.ra] or 'ora' [ˈo.ra] and adds a noticeable glide toward the end of the vowel (sounding like English 'say' or 'no'). Which transcription and vocal fix accurately addresses this?",
      options: [
        "Transcribe as pure [e] or [o] and sustain a single steady vowel shape without gliding into [ɪ] or [ʊ] at the end",
        "Transcribe with an English diphthong [eɪ] or [oʊ] because singers should match spoken English habits",
        "Close the jaw completely at the end of every word to cut off the sound abruptly"
      ],
      correctIndex: 0,
      feedbackOk: "Strong diction analysis: Italian [e] and [o] are pure monophthongs—holding one steady vowel shape prevents an unwanted English off-glide."
    },
    {
      id: "l1-v2",
      lesson: "Lesson 1 (Min 20–40)",
      type: "Video",
      title: "Video 1B: Jaw Release, Tongue Posture & Vowel Shapes",
      videoFile: "assets/video/lesson1-video2.mp4",
      transcriptFile: "assets/transcripts/lesson1-video2.txt",
      duration: "~65s",
      script: "To sing pure Italian vowels without strain, start with an easy, unforced jaw release and a forward-resting tongue. Front vowels [i], [e], and [ɛ] stay forward with unrounded lips, while [a] opens with an easy vertical drop without pulling back into the throat. When you move to [ɔ], [o], and [u], use gentle lip rounding and open space so each vowel stays clear and balanced."
    },
    {
      id: "l1-a2",
      lesson: "Lesson 1 (Min 30–40)",
      type: "Assignment",
      title: "Assignment 1B: Articulatory Diagnosis (Jaw, Tongue & Lip Shape)",
      prompt: "During warm-ups on Italian [a] and [ɛ], a singer's tone sounds tight and swallowed, and their tongue pulls back toward the pharynx. Which adjustment aligns with healthy vocal pedagogy?",
      options: [
        "Release the jaw easily downward without clenching, keep the tongue forward with its tip near the lower teeth, and avoid pulling the tongue root back",
        "Pull the tongue root back and lift the shoulders to create a 'dark' sound",
        "Stretch the corners of the mouth wide into a tight grin on every open vowel"
      ],
      correctIndex: 0,
      feedbackOk: "Spot on: releasing the jaw easily and keeping the tongue forward prevents pharyngeal constriction and supports free resonance."
    },
    {
      id: "l1-assess",
      lesson: "Lesson 1 (Min 40–60)",
      type: "Assessment",
      title: "Lesson 1 Assessment: IPA Symbol & Vowel Discrimination Checkpoint",
      prompt: "Which set accurately pairs Italian mid vowels with their phonetic distinction (close-mid vs. open-mid) and lip rounding?",
      options: [
        "[e] (close-mid front, unrounded) vs. [ɛ] (open-mid front, unrounded); [o] (close-mid back, rounded) vs. [ɔ] (open-mid back, rounded)",
        "[i] (open-mid back, rounded) vs. [u] (close-mid front, unrounded)",
        "[a] (high back rounded) vs. [e] (low back rounded)"
      ],
      correctIndex: 0,
      feedbackOk: "Accurate: distinguishing close-mid [e]/[o] from open-mid [ɛ]/[ɔ] is essential for clear Italian diction and IPA transcription."
    },

    // ==================== LESSON 2 (60 MIN) ====================
    {
      id: "l2-v1",
      lesson: "Lesson 2 (Min 0–20)",
      type: "Video",
      title: "Video 2A: Clean Onsets & Crisp Consonants Without Breaking Legato",
      videoFile: "assets/video/lesson2-video1.mp4",
      transcriptFile: "assets/transcripts/lesson2-video1.txt",
      duration: "~60s",
      script: "Consonants give Italian text crisp clarity, but they shouldn't chop up your vocal line. Think of consonants as quick, efficient stops and releases right on the edge of the vowel so your airflow and legato stay connected. Speak the rhythm cleanly first, then let the vowel carry the sustained line."
    },
    {
      id: "l2-a1",
      lesson: "Lesson 2 (Min 10–20)",
      type: "Assignment",
      title: "Assignment 2A: Consonant Articulation & Onset Efficiency",
      prompt: "When singing Italian phrases with dental/alveolar consonants ([t], [d], [n], [l]) and double consonants, how should a singer execute the consonant so text stays clear without stiffening the voice?",
      options: [
        "Articulate briskly and efficiently right before the vowel with a released jaw, letting the vowel immediately carry the tone",
        "Lock the jaw and tongue stiffly for two full beats before every consonant",
        "Drop vocal fold phonation and breath support completely between every syllable"
      ],
      correctIndex: 0,
      feedbackOk: "Well reasoned: crisp, agile consonants paired with a released jaw preserve diction without breaking vocal flow."
    },
    {
      id: "l2-v2",
      lesson: "Lesson 2 (Min 20–40)",
      type: "Video",
      title: "Video 2B: Connecting Vowels Through Legato Phrasing",
      videoFile: "assets/video/lesson2-video2.mp4",
      transcriptFile: "assets/transcripts/lesson2-video2.txt",
      duration: "~60s",
      script: "Legato singing means connecting vowel to vowel smoothly while keeping your consonants nimble. Don't pause or collapse your vowel shape between syllables—keep the resonance continuous right up to your planned breath. Try speaking the line in rhythm, then singing it smoothly on one connected breath."
    },
    {
      id: "l2-a2",
      lesson: "Lesson 2 (Min 30–40)",
      type: "Assignment",
      title: "Assignment 2B: Legato Line & Breath Planning Analysis",
      prompt: "A high-school singer runs out of air mid-phrase and sneaks a breath right after a preposition before a musical cadence. What is the strongest pedagogical fix?",
      options: [
        "Plan intentional breaths at natural phrase/syntax boundaries and maintain steady airflow and vowel resonance across intervening syllables",
        "Take a huge, tense gasp after every single word regardless of musical phrasing",
        "Sing the entire phrase at fortissimo without planning breath points"
      ],
      correctIndex: 0,
      feedbackOk: "Correct: intentional phrase-based breath planning and steady airflow keep legato musical and sustainable."
    },
    {
      id: "l2-assess",
      lesson: "Lesson 2 (Min 40–60)",
      type: "Assessment",
      title: "Lesson 2 Assessment: Short Vocal Phrase Performance Checkpoint",
      prompt: "Before recording or singing your 4- to 8-measure Italian phrase for Assessment 2, which preparation sequence best supports vowel purity, intonation, and legato?",
      options: [
        "Speak the text in rhythm with pure vowels and crisp consonants, check pitch/intonation on pure vowels, then sing with connected legato phrasing",
        "Sing at full volume immediately without speaking the text or checking vowel shapes",
        "Focus only on loud dynamics and ignore consonant release and phrase shape"
      ],
      correctIndex: 0,
      feedbackOk: "Right: speaking in rhythm and verifying vowel/pitch alignment before singing builds reliable performance habits."
    },

    // ==================== LESSON 3 (60 MIN) ====================
    {
      id: "l3-v1",
      lesson: "Lesson 3 (Min 0–20)",
      type: "Video",
      title: "Video 3A: Transcribing Italian Text into IPA & Marking the Score",
      videoFile: "assets/video/lesson3-video1.mp4",
      transcriptFile: "assets/transcripts/lesson3-video1.txt",
      duration: "~65s",
      script: "Before you sing an Italian phrase, write out the IPA transcription above the text and pay close attention to open versus closed vowels—[e] versus [ɛ] and [o] versus [ɔ]. Next, mark your breath spots and phrase direction on the score using clear vocal pedagogy terms. Doing this prep work first makes your singing much more accurate and confident."
    },
    {
      id: "l3-a1",
      lesson: "Lesson 3 (Min 10–20)",
      type: "Assignment",
      title: "Assignment 3A: Applied IPA Transcription Check ('Caro mio ben')",
      prompt: "In standard Italian lyric diction, how are the vowels in 'Caro mio ben' transcribed in IPA?",
      options: [
        "[ˈka.ro ˈmi.o ˈbɛn] (pure [a], closed [o], [i], pure [o], and open [ɛ] in 'ben')",
        "[ˈkeɪ.roʊ ˈmaɪ.oʊ ˈbiːn] (English spelling-based diphthongs)",
        "[ˈka.rə ˈmɪ.ə ˈbʌn] (reduced schwa and English lax vowels)"
      ],
      correctIndex: 0,
      feedbackOk: "Exact: [ˈka.ro ˈmi.o ˈbɛn] captures pure Italian vowels and the open-mid [ɛ] in 'ben'."
    },
    {
      id: "l3-v2",
      lesson: "Lesson 3 (Min 20–40)",
      type: "Video",
      title: "Video 3B: Performing the Italian Phrase with Pure Diction & Legato",
      videoFile: "assets/video/lesson3-video2.mp4",
      transcriptFile: "assets/transcripts/lesson3-video2.txt",
      duration: "~55s",
      script: "Now let's put everything together in a short Italian phrase. First speak the IPA clearly so every vowel shape and consonant release is locked in. Then sing the phrase with steady vowel purity, clean articulation, and connected legato phrasing from start to finish."
    },
    {
      id: "l3-a2",
      lesson: "Lesson 3 (Min 30–40)",
      type: "Assignment",
      title: "Assignment 3B: Score Markup & Pedagogical Annotation",
      prompt: "Which score markup set best prepares a singer to execute both accurate diction and expressive musical phrasing on an Italian excerpt?",
      options: [
        "IPA symbols above syllables, breath marks (,) at phrase boundaries, legato/phrasing arcs, and clear vowel-purity reminders",
        "Only a translation with no IPA symbols, no breath marks, and no phrasing cues",
        "Highlighting random words without noting vowel openness/closedness or phrase direction"
      ],
      correctIndex: 0,
      feedbackOk: "Comprehensive: combining IPA transcription with breath marks, phrasing arcs, and diction cues bridges theory and performance."
    },
    {
      id: "l3-assess",
      lesson: "Lesson 3 (Min 40–60)",
      type: "Assessment",
      title: "Lesson 3 Assessment: Annotated Diction & IPA Score Markup Submission",
      prompt: "Which elements must be included in your final Annotated Diction & IPA Score Markup (Assessment 3) for the module?",
      options: [
        "Accurate IPA transcription (including [e]/[ɛ] and [o]/[ɔ] distinctions) plus score annotations of breath, phrasing, and diction using vocal pedagogy terms",
        "Only an unannotated copy of the original score",
        "A list of unrelated English tongue twisters"
      ],
      correctIndex: 0,
      feedbackOk: "Complete: Assessment 3 ties together accurate IPA transcription and informed score annotation for high-school vocal mastery."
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
      // ignore storage errors
    }
  }

  function isUnlocked(index, completedSet) {
    if (index === 0) return true;
    return completedSet.has(STEPS[index - 1].id);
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
      progressText.textContent = `3-Hour Module Progress: ${doneCount} of ${total} steps completed (${pct}%)`;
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
        badgeHtml = `<span class="badge badge-done">Completed ✓</span>`;
      } else if (unlocked) {
        badgeHtml = `<span class="badge badge-open">Active Step (${step.type})</span>`;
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
            <label style="display:block; margin: 0.45rem 0; cursor:pointer;">
              <input type="radio" name="q-${step.id}" value="${oIdx}" /> ${opt}
            </label>`
          )
          .join("");

        bodyHtml = `
          <p><strong>${step.prompt}</strong></p>
          <div>${optionsHtml}</div>
          <div id="fb-${step.id}" style="margin: 0.6rem 0; font-weight: 600;"></div>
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
              fbEl.textContent = "Please select an option before submitting.";
              return;
            }
            if (Number(chosen.value) === step.correctIndex) {
              fbEl.style.color = "var(--success)";
              fbEl.textContent = step.feedbackOk;
              completeStep(step.id);
            } else {
              fbEl.style.color = "var(--gold)";
              fbEl.textContent = "Re-check the diction/pedagogy principles for this step and try again.";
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
