(function () {
  const STORAGE_KEY = "musc552_differentiated_v5";

  const STEPS = [
    // ==================== LESSON 1 (60 MIN) ====================
    {
      id: "l1-v1",
      lesson: "Lesson 1 (Min 0–15)",
      kind: "video",
      title: "Video 1A: Why IPA & Pure Vowels Beat English Spelling",
      videoFile: "assets/video/lesson1-video1.mp4",
      transcriptFile: "assets/transcripts/lesson1-video1.txt",
      duration: "~55s",
      script:
        "English spelling is unpredictable when you're singing—the same letters can sound completely different from word to word. In Italian, pure vowels stay on one steady vowel shape from start to finish instead of sliding like English diphthongs. In this module, we use International Phonetic Alphabet symbols as a clear map so you know the exact vowel before you sing. Watch out for adding an English glide onto [e] or [o]—keep the sound pure and steady."
    },
    {
      id: "l1-a1",
      lesson: "Lesson 1 (Min 15–25)",
      kind: "sorter",
      title: "Assignment 1A: Diphthong-Trap Sorter (Classify 6 Italian Words)",
      instructions:
        "English speakers instinctively add off-glides to certain Italian vowels. Classify each word's underlined vowel: is it a High-Risk English Glide Trap ([e]→[eɪ], [o]→[oʊ], [u]→[ju]) or a Direct Pure Target ([i], [ɛ], [a])?",
      items: [
        { word: "s<u>e</u>ra (evening) — [e]", answer: "glide" },
        { word: "<u>o</u>ra (now) — [o]", answer: "glide" },
        { word: "t<u>u</u> (you) — [u]", answer: "glide" },
        { word: "c<u>a</u>ro (dear) — [a]", answer: "pure" },
        { word: "b<u>e</u>llo (beautiful) — [ɛ]", answer: "pure" },
        { word: "s<u>ì</u> (yes) — [i]", answer: "pure" }
      ],
      choices: [
        { value: "glide", label: "High-Risk English Glide Trap" },
        { value: "pure", label: "Direct Pure Target (Watch Tension/Openness)" }
      ],
      successMsg:
        "All 6 words classified accurately! Keeping [e], [o], and [u] free of English glides is the #1 habit shift for high-school singers."
    },
    {
      id: "l1-v2",
      lesson: "Lesson 1 (Min 25–35)",
      kind: "video",
      title: "Video 1B: Jaw Release, Tongue Posture & The Seven Italian Vowels",
      videoFile: "assets/video/lesson1-video2.mp4",
      transcriptFile: "assets/transcripts/lesson1-video2.txt",
      duration: "~65s",
      script:
        "To sing pure Italian vowels without strain, start with an easy, unforced jaw release and a forward-resting tongue. Front vowels [i], [e], and [ɛ] stay forward with unrounded lips, while [a] opens with an easy vertical drop without pulling back into the throat. When you move to [ɔ], [o], and [u], use gentle lip rounding and open space so each vowel stays clear and balanced."
    },
    {
      id: "l1-a2",
      lesson: "Lesson 1 (Min 35–45)",
      kind: "matrix",
      title: "Assignment 1B: The 7-Vowel Articulatory Matrix",
      instructions:
        "Using your Italian Vowel Trapezoid (Resources page), match all 7 Italian pure vowels to their correct articulatory category:",
      rows: [
        { symbol: "[i]", example: "mio, sì", answer: "high-front-unrounded" },
        { symbol: "[e]", example: "sera, per", answer: "closemid-front-unrounded" },
        { symbol: "[ɛ]", example: "bello, cielo", answer: "openmid-front-unrounded" },
        { symbol: "[a]", example: "caro, amare", answer: "low-central-unrounded" },
        { symbol: "[ɔ]", example: "core, notte", answer: "openmid-back-rounded" },
        { symbol: "[o]", example: "ora, amore", answer: "closemid-back-rounded" },
        { symbol: "[u]", example: "tu, luce", answer: "high-back-rounded" }
      ],
      options: [
        { value: "high-front-unrounded", label: "High Front — Unrounded" },
        { value: "closemid-front-unrounded", label: "Close-Mid Front — Unrounded" },
        { value: "openmid-front-unrounded", label: "Open-Mid Front — Unrounded" },
        { value: "low-central-unrounded", label: "Low Central/Front — Unrounded" },
        { value: "openmid-back-rounded", label: "Open-Mid Back — Rounded" },
        { value: "closemid-back-rounded", label: "Close-Mid Back — Rounded" },
        { value: "high-back-rounded", label: "High Back — Rounded" }
      ],
      successMsg:
        "7/7 vowels mapped accurately! You can now read any Italian vowel symbol directly off the trapezoid."
    },
    {
      id: "l1-assess",
      lesson: "Lesson 1 (Min 45–60)",
      kind: "quiz",
      title: "Assessment 1: IPA Symbol & Vowel Discrimination Quiz (≥85% Required)",
      instructions:
        "Knowledge Modality Assessment: Answer at least 5 of 6 items correctly (≥85%) to unlock Lesson 2.",
      minCorrect: 5,
      items: [
        {
          q: "1. Which symbol represents the close-mid front unrounded vowel in 'sera'?",
          options: ["[e]", "[ɛ]", "[ɪ]"],
          correct: 0
        },
        {
          q: "2. Which symbol represents the open-mid front unrounded vowel in 'bello'?",
          options: ["[e]", "[ɛ]", "[a]"],
          correct: 1
        },
        {
          q: "3. Which symbol represents the open-mid back rounded vowel in 'notte'?",
          options: ["[o]", "[u]", "[ɔ]"],
          correct: 2
        },
        {
          q: "4. Which English habit most commonly corrupts Italian [o] in 'amore'?",
          options: ["Gliding into [oʊ]", "Using dental [t]", "Dropping the jaw"],
          correct: 0
        },
        {
          q: "5. Which three Italian vowels require forward lip rounding?",
          options: ["[i], [e], [ɛ]", "[ɔ], [o], [u]", "[a], [ɛ], [i]"],
          correct: 1
        },
        {
          q: "6. For a healthy pure Italian [a], how should the jaw and tongue behave?",
          options: [
            "Easy vertical jaw release with forward-resting tongue",
            "Clenched jaw and pulled-back tongue root",
            "Tight horizontal smile"
          ],
          correct: 0
        }
      ],
      successMsg: "Assessment 1 passed (≥85% mastery). Lesson 2 is now unlocked!"
    },

    // ==================== LESSON 2 (60 MIN) ====================
    {
      id: "l2-v1",
      lesson: "Lesson 2 (Min 0–15)",
      kind: "video",
      title: "Video 2A: Clean Onsets & Crisp Consonants Without Breaking Legato",
      videoFile: "assets/video/lesson2-video1.mp4",
      transcriptFile: "assets/transcripts/lesson2-video1.txt",
      duration: "~60s",
      script:
        "Consonants give Italian text crisp clarity, but they shouldn't chop up your vocal line. Think of consonants as quick, efficient stops and releases right on the edge of the vowel so your airflow and legato stay connected. Speak the rhythm cleanly first, then let the vowel carry the sustained line."
    },
    {
      id: "l2-a1",
      lesson: "Lesson 2 (Min 15–25)",
      kind: "sorter",
      title: "Assignment 2A: Studio Rehearsal Fix-It Lab (3 Vocal Diagnostics)",
      instructions:
        "Read each real high-school choir/solo rehearsal problem and select the best vocal pedagogy fix:",
      items: [
        {
          word: "<strong>Case 1 (Glottal Hammering):</strong> A singer slams their vocal folds together on every word starting with a vowel ('amore', 'ora').",
          answer: "onset"
        },
        {
          word: "<strong>Case 2 (Double Consonants):</strong> A singer rushes through 'bello' and 'notte' so they sound like single consonants, losing Italian style.",
          answer: "double"
        },
        {
          word: "<strong>Case 3 (Jaw Locking):</strong> A singer's jaw snaps shut tightly on dental consonants [t], [d], [n], [l], chopping the phrase.",
          answer: "dental"
        }
      ],
      choices: [
        { value: "onset", label: "Coordinate breath flow with a balanced, clean onset—avoid hard glottal attacks" },
        { value: "double", label: "Sustain/linger briefly on the double consonant before a crisp release into the next vowel" },
        { value: "dental", label: "Let the agile tongue tip touch behind the upper teeth while the jaw stays released" }
      ],
      successMsg:
        "All 3 studio diagnostics solved! Agile consonants and balanced onsets keep Italian text crisp without tension."
    },
    {
      id: "l2-v2",
      lesson: "Lesson 2 (Min 25–35)",
      kind: "video",
      title: "Video 2B: Connecting Vowels Through Legato Phrasing",
      videoFile: "assets/video/lesson2-video2.mp4",
      transcriptFile: "assets/transcripts/lesson2-video2.txt",
      duration: "~60s",
      script:
        "Legato singing means connecting vowel to vowel smoothly while keeping your consonants nimble. Don't pause or collapse your vowel shape between syllables—keep the resonance continuous right up to your planned breath. Try speaking the line in rhythm, then singing it smoothly on one connected breath."
    },
    {
      id: "l2-a2",
      lesson: "Lesson 2 (Min 35–45)",
      kind: "breath",
      title: "Assignment 2B: Interactive Breath-Mark Placer (Legato Phrasing)",
      instructions:
        "Click the dashed slots between words to place exactly TWO (2) intentional breath marks (,) at the natural Italian phrase boundaries—do NOT break inside a phrase or before a noun:",
      words: ["Caro", "mio", "ben,", "credimi", "almen,", "senza", "di", "te", "languisce", "il", "cor."],
      validSlots: [2, 4],
      successMsg:
        "Exact phrase placement! Breathing after 'ben,' and 'almen,' preserves both Italian syntax and unbroken legato lines."
    },
    {
      id: "l2-assess",
      lesson: "Lesson 2 (Min 45–60)",
      kind: "performance",
      title: "Assessment 2: Short Vocal Phrase Performance (4-Level Analytic Rubric)",
      instructions:
        "Performance Modality Assessment: Record or perform your 4- to 8-measure Italian excerpt ('Caro mio ben' or assigned phrase). Review the 4-level rubric, complete your pre-submission self-check, and log your submission link or in-class date below to unlock Lesson 3.",
      successMsg: "Assessment 2 performance log saved. Lesson 3 is now unlocked!"
    },

    // ==================== LESSON 3 (60 MIN) ====================
    {
      id: "l3-v1",
      lesson: "Lesson 3 (Min 0–15)",
      kind: "video",
      title: "Video 3A: Transcribing Italian Text into IPA & Marking the Score",
      videoFile: "assets/video/lesson3-video1.mp4",
      transcriptFile: "assets/transcripts/lesson3-video1.txt",
      duration: "~65s",
      script:
        "Before you sing an Italian phrase, write out the IPA transcription above the text and pay close attention to open versus closed vowels—[e] versus [ɛ] and [o] versus [ɔ]. Next, mark your breath spots and phrase direction on the score using clear vocal pedagogy terms. Doing this prep work first makes your singing much more accurate and confident."
    },
    {
      id: "l3-a1",
      lesson: "Lesson 3 (Min 15–30)",
      kind: "ipaBuilder",
      title: "Assignment 3A: Interactive IPA Transcription Lab (Click-to-Build)",
      instructions:
        "Use the clickable IPA symbol keys below to transcribe the stressed vowel of each Italian word (focusing on [e] vs. [ɛ], [o] vs. [ɔ], and pure monophthongs):",
      prompts: [
        { label: "1. Caro (pure 'a')", target: "[a]" },
        { label: "2. mio (high front 'i')", target: "[i]" },
        { label: "3. ben (open 'e')", target: "[ɛ]" },
        { label: "4. sera (closed 'e')", target: "[e]" },
        { label: "5. core (open 'o')", target: "[ɔ]" },
        { label: "6. ora (closed 'o')", target: "[o]" }
      ],
      keys: ["[i]", "[e]", "[ɛ]", "[a]", "[ɔ]", "[o]", "[u]"],
      successMsg:
        "6/6 IPA transcriptions accurate! You successfully distinguished open vs. closed mid vowels."
    },
    {
      id: "l3-v2",
      lesson: "Lesson 3 (Min 30–40)",
      kind: "video",
      title: "Video 3B: Performing the Italian Phrase with Pure Diction & Legato",
      videoFile: "assets/video/lesson3-video2.mp4",
      transcriptFile: "assets/transcripts/lesson3-video2.txt",
      duration: "~55s",
      script:
        "Now let's put everything together in a short Italian phrase. First speak the IPA clearly so every vowel shape and consonant release is locked in. Then sing the phrase with steady vowel purity, clean articulation, and connected legato phrasing from start to finish."
    },
    {
      id: "l3-a2",
      lesson: "Lesson 3 (Min 40–48)",
      kind: "sequencer",
      title: "Assignment 3B: Rehearsal Workflow Sequencer (Order the 5 Steps)",
      instructions:
        "Assign numbers 1 through 5 to put a singer's Italian repertoire preparation routine in the correct pedagogical order:",
      steps: [
        { text: "Transcribe the Italian text into IPA, flagging open/closed vowels ([e]/[ɛ], [o]/[ɔ]).", order: "1" },
        { text: "Mark breath points and legato phrase arcs directly on the musical score.", order: "2" },
        { text: "Speak the text in rhythm with pure vowels and crisp, unforced consonants.", order: "3" },
        { text: "Sing the melody on pure vowels alone (or with piano) to lock in resonance and legato.", order: "4" },
        { text: "Perform the full phrase with text, accompaniment, and expressive musical line.", order: "5" }
      ],
      successMsg:
        "Perfect 1→5 rehearsal sequence! You are ready for the final Analytical Score Markup Assessment."
    },
    {
      id: "l3-assess",
      lesson: "Lesson 3 (Min 48–60)",
      kind: "markup",
      title: "Assessment 3: Annotated Diction & IPA Score Markup (Analytical Modality)",
      instructions:
        "Analytical Modality Assessment: Enter your IPA transcription for 'Caro mio ben, credimi almen' and write your breath, phrasing, and diction annotations using vocal pedagogy terminology. Click 'Finalize Annotated Markup & Complete Module' to finish.",
      successMsg:
        "Congratulations! You have completed all 3 hours (15 sequential steps) of the IPA Lyric Diction module."
    }
  ];

  function getDone() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function setDone(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch {}
  }

  function markComplete(id) {
    const set = new Set(getDone());
    set.add(id);
    setDone(Array.from(set));
    render();
  }

  function updateGateBanner(doneSet) {
    const gate = document.getElementById("assessment-gate-status");
    if (!gate) return;
    const assessIds = ["l1-assess", "l2-assess", "l3-assess"];
    const unlockedCount = assessIds.filter((id) => {
      const idx = STEPS.findIndex((s) => s.id === id);
      return idx > 0 && doneSet.has(STEPS[idx - 1].id);
    }).length;
    gate.textContent = `Unlocked Assessments: ${unlockedCount} of 3 (complete each lesson's videos and interactive assignments in sequence).`;
  }

  function render() {
    const mount =
      document.getElementById("linear-course-container") ||
      document.getElementById("sequenced-module-root");
    const statusBar =
      document.getElementById("progress-summary") ||
      document.getElementById("module-progress-label");
    const progressFill = document.getElementById("progress-fill");
    const doneSet = new Set(getDone());
    updateGateBanner(doneSet);
    if (!mount) return;

    const completedCount = STEPS.filter((s) => doneSet.has(s.id)).length;
    const pct = Math.round((completedCount / STEPS.length) * 100);
    if (statusBar) {
      statusBar.textContent = `Linear Progress: ${completedCount} of ${STEPS.length} steps completed (${pct}%)`;
    }
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
    }

    mount.innerHTML = "";

    STEPS.forEach((step, idx) => {
      const unlocked = idx === 0 || doneSet.has(STEPS[idx - 1].id);
      const isDone = doneSet.has(step.id);

      const box = document.createElement("div");
      box.className = "step-card" + (!unlocked ? " locked" : "") + (isDone ? " completed" : "");
      const badgeClass = isDone ? "badge-done" : unlocked ? "badge-open" : "badge-locked";
      const badgeText = isDone ? "Completed ✓" : unlocked ? "Active" : "Locked";

      box.innerHTML = `
        <div class="step-header">
          <div>
            <span class="muted">${step.lesson}</span>
            <h3 style="margin:0.15rem 0 0;">${step.title}</h3>
          </div>
          <span class="badge ${badgeClass}">${badgeText}</span>
        </div>
        <div class="step-body"></div>
      `;

      const body = box.querySelector(".step-body");

      if (!unlocked) {
        body.innerHTML = `<p class="muted">Complete <strong>${STEPS[idx - 1].title}</strong> first to unlock this step.</p>`;
      } else if (step.kind === "video") {
        body.innerHTML = `
          <div class="media-placeholder">
            <strong>Video Slot (${step.duration}):</strong> <code>${step.videoFile}</code> &bull; Transcript: <code>${step.transcriptFile}</code>
            <video controls preload="none">
              <source src="./${step.videoFile}" type="video/mp4" />
              <track kind="captions" src="./${step.transcriptFile}" srclang="en" label="English" />
            </video>
            <div class="rule-2-links">
              <a class="btn btn-outline" href="./${step.videoFile}" download>Download Video</a>
              <a class="btn btn-outline" href="./${step.transcriptFile}">Transcript</a>
            </div>
          </div>
          <div class="script-box"><strong>Script:</strong> "${step.script}"</div>
          <button type="button" class="btn" id="btn-${step.id}">${isDone ? "Completed ✓" : "Mark Video Watched & Continue"}</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => markComplete(step.id));
      } else if (step.kind === "sorter") {
        const itemsHtml = step.items
          .map(
            (it, i) => `
          <div class="activity-item">
            <div>${it.word}</div>
            <select id="sort-${step.id}-${i}">
              <option value="">-- Select --</option>
              ${step.choices.map((c) => `<option value="${c.value}">${c.label}</option>`).join("")}
            </select>
          </div>`
          )
          .join("");
        body.innerHTML = `
          <p>${step.instructions}</p>
          <div class="activity-grid">${itemsHtml}</div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Check Classification</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          let allFilled = true;
          let allRight = true;
          step.items.forEach((it, i) => {
            const val = body.querySelector(`#sort-${step.id}-${i}`).value;
            if (!val) allFilled = false;
            else if (val !== it.answer) allRight = false;
          });
          if (!allFilled) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Please classify every item before checking.";
          } else if (!allRight) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Some items need adjustment—check which vowels risk English off-glides or review each studio case.";
          } else {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          }
        });
      } else if (step.kind === "matrix") {
        const rowsHtml = step.rows
          .map(
            (r, i) => `
          <div class="activity-item">
            <strong><span class="ipa">${r.symbol}</span></strong> (<em>${r.example}</em>)
            <select id="mat-${step.id}-${i}">
              <option value="">-- Select Position & Rounding --</option>
              ${step.options.map((o) => `<option value="${o.value}">${o.label}</option>`).join("")}
            </select>
          </div>`
          )
          .join("");
        body.innerHTML = `
          <p>${step.instructions}</p>
          <div class="activity-grid">${rowsHtml}</div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Verify 7-Vowel Matrix</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          let missing = false;
          let wrong = 0;
          step.rows.forEach((r, i) => {
            const val = body.querySelector(`#mat-${step.id}-${i}`).value;
            if (!val) missing = true;
            else if (val !== r.answer) wrong++;
          });
          if (missing) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Complete all 7 vowels before verifying.";
          } else if (wrong > 0) {
            msg.style.color = "var(--gold)";
            msg.textContent = `${wrong} vowel(s) need correction—check the Italian Vowel Trapezoid (front/unrounded vs. back/rounded).`;
          } else {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          }
        });
      } else if (step.kind === "breath") {
        const barHtml = step.words
          .map((w, i) => {
            const slot =
              i < step.words.length - 1
                ? `<button type="button" class="breath-slot" data-slot="${i}" title="Toggle breath mark">+</button>`
                : "";
            return `<span>${w}</span>${slot}`;
          })
          .join("");
        body.innerHTML = `
          <p>${step.instructions}</p>
          <div class="breath-bar">${barHtml}</div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Check Breath Placement</button>
        `;
        body.querySelectorAll(".breath-slot").forEach((btn) => {
          btn.addEventListener("click", () => {
            btn.classList.toggle("selected");
            btn.textContent = btn.classList.contains("selected") ? "," : "+";
          });
        });
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          const chosen = Array.from(body.querySelectorAll(".breath-slot.selected")).map((b) =>
            Number(b.getAttribute("data-slot"))
          );
          const match =
            chosen.length === step.validSlots.length &&
            step.validSlots.every((v) => chosen.includes(v));
          if (match) {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          } else {
            msg.style.color = "var(--gold)";
            msg.textContent =
              "Look for the two natural punctuation/phrase boundaries (after 'ben,' and 'almen,') so you don't chop a phrase in half.";
          }
        });
      } else if (step.kind === "ipaBuilder") {
        let activeInput = null;
        const promptsHtml = step.prompts
          .map(
            (p, i) => `
          <div class="activity-item">
            <label for="ipa-${step.id}-${i}"><strong>${p.label}</strong></label>
            <input type="text" id="ipa-${step.id}-${i}" placeholder="Click a symbol below..." readonly />
          </div>`
          )
          .join("");
        const keysHtml = step.keys
          .map((k) => `<button type="button" class="ipa-key" data-key="${k}">${k}</button>`)
          .join("");

        body.innerHTML = `
          <p>${step.instructions}</p>
          <p class="muted">1) Click an input box below, then 2) click an IPA symbol key to insert it:</p>
          <div class="ipa-keyboard">${keysHtml}</div>
          <div class="activity-grid">${promptsHtml}</div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Check IPA Transcriptions</button>
        `;
        const inputs = body.querySelectorAll("input[type='text']");
        if (inputs.length > 0) activeInput = inputs[0];
        inputs.forEach((inp) => {
          inp.addEventListener("focus", () => (activeInput = inp));
          inp.addEventListener("click", () => (activeInput = inp));
        });
        body.querySelectorAll(".ipa-key").forEach((kBtn) => {
          kBtn.addEventListener("click", () => {
            if (activeInput) {
              activeInput.value = kBtn.getAttribute("data-key");
            }
          });
        });
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          let missing = false;
          let wrong = 0;
          step.prompts.forEach((p, i) => {
            const val = body.querySelector(`#ipa-${step.id}-${i}`).value.trim();
            if (!val) missing = true;
            else if (val !== p.target) wrong++;
          });
          if (missing) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Fill in all 6 IPA boxes using the symbol keys.";
          } else if (wrong > 0) {
            msg.style.color = "var(--gold)";
            msg.textContent = `${wrong} symbol(s) need adjustment—double-check open [ɛ]/[ɔ] vs. closed [e]/[o].`;
          } else {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          }
        });
      } else if (step.kind === "sequencer") {
        const shuffled = [step.steps[2], step.steps[0], step.steps[4], step.steps[1], step.steps[3]];
        const rowsHtml = shuffled
          .map(
            (st, i) => `
          <div class="activity-item" style="margin-bottom:0.5rem;">
            <label>
              <select id="seq-${step.id}-${i}" data-expected="${st.order}" style="width:auto; margin-right:0.5rem;">
                <option value="">#</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
              ${st.text}
            </label>
          </div>`
          )
          .join("");
        body.innerHTML = `
          <p>${step.instructions}</p>
          <div>${rowsHtml}</div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Verify Sequence (1–5)</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          let allRight = true;
          shuffled.forEach((_, i) => {
            const sel = body.querySelector(`#seq-${step.id}-${i}`);
            if (sel.value !== sel.getAttribute("data-expected")) allRight = false;
          });
          if (allRight) {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          } else {
            msg.style.color = "var(--gold)";
            msg.textContent = "Check the order: IPA/Score Prep → Speak in Rhythm → Sing on Vowels → Full Performance.";
          }
        });
      } else if (step.kind === "quiz") {
        const qHtml = step.items
          .map(
            (item, qIdx) => `
          <div class="activity-item" style="margin-bottom:0.65rem;">
            <p style="margin:0 0 0.35rem;"><strong>${item.q}</strong></p>
            ${item.options
              .map(
                (opt, oIdx) => `
              <label style="display:block; margin:0.25rem 0; cursor:pointer;">
                <input type="radio" name="qz-${step.id}-${qIdx}" value="${oIdx}" /> ${opt}
              </label>`
              )
              .join("")}
          </div>`
          )
          .join("");
        body.innerHTML = `
          <p>${step.instructions}</p>
          ${qHtml}
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Submit Assessment 1</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          let score = 0;
          let missing = false;
          step.items.forEach((item, qIdx) => {
            const sel = body.querySelector(`input[name="qz-${step.id}-${qIdx}"]:checked`);
            if (!sel) missing = true;
            else if (Number(sel.value) === item.correct) score++;
          });
          if (missing) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Please answer all 6 questions before submitting.";
          } else if (score < step.minCorrect) {
            msg.style.color = "var(--gold)";
            msg.textContent = `Score: ${score}/6. You need at least ${step.minCorrect}/6 (≥85%) to unlock Lesson 2. Review and retry!`;
          } else {
            msg.style.color = "var(--success)";
            msg.textContent = `Score: ${score}/6! ${step.successMsg}`;
            markComplete(step.id);
          }
        });
      } else if (step.kind === "performance") {
        body.innerHTML = `
          <p>${step.instructions}</p>
          <table class="rubric-table">
            <thead>
              <tr><th>Criterion</th><th>4 — Exemplary</th><th>3 — Proficient</th><th>2 — Developing</th><th>1 — Beginning</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Vowel Purity</strong></td><td>Consistent monophthongs; zero glides</td><td>Mostly pure; rare glide</td><td>Noticeable English glides</td><td>Frequent distortion/glides</td></tr>
              <tr><td><strong>Consonants</strong></td><td>Crisp, agile, tension-free</td><td>Clear with minor tension</td><td>Choppy or sluggish</td><td>Unclear or jaw-locked</td></tr>
              <tr><td><strong>Legato Line</strong></td><td>Unbroken airflow &amp; phrasing</td><td>Mostly connected line</td><td>Breaks mid-phrase</td><td>Disconnected syllables</td></tr>
              <tr><td><strong>Intonation</strong></td><td>Accurate pitch &amp; rhythm</td><td>Minor pitch slips</td><td>Inconsistent pitch</td><td>Unsteady pitch/rhythm</td></tr>
            </tbody>
          </table>
          <div class="activity-item">
            <label><input type="checkbox" id="chk1-${step.id}" /> I practiced speaking the IPA in rhythm before singing.</label><br/>
            <label><input type="checkbox" id="chk2-${step.id}" /> I recorded/prepared my 4–8 measure Italian excerpt with accompaniment.</label>
            <input type="text" id="link-${step.id}" placeholder="Paste recording link or type 'In-Class Performance'..." />
          </div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Log Performance Submission &amp; Continue</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          const c1 = body.querySelector(`#chk1-${step.id}`).checked;
          const c2 = body.querySelector(`#chk2-${step.id}`).checked;
          const link = body.querySelector(`#link-${step.id}`).value.trim();
          if (!c1 || !c2 || !link) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Check both preparation boxes and enter your recording link or 'In-Class Performance'.";
          } else {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          }
        });
      } else if (step.kind === "markup") {
        body.innerHTML = `
          <p>${step.instructions}</p>
          <div class="activity-item">
            <label><strong>1. IPA Transcription ('Caro mio ben, credimi almen'):</strong></label>
            <input type="text" id="mk-ipa-${step.id}" placeholder="e.g., [ˈka.ro ˈmi.o ˈbɛn | ˈkre.di.mi al.ˈmɛn]" />
            <label style="display:block; margin-top:0.6rem;"><strong>2. Breath, Phrasing &amp; Diction Annotations (Vocal Pedagogy Terms):</strong></label>
            <textarea id="mk-notes-${step.id}" rows="3" placeholder="Explain where you place breath marks, how you sustain legato, and which vowels need open [ɛ] vs. closed [e]/[o]..."></textarea>
          </div>
          <div id="msg-${step.id}" style="margin:0.5rem 0; font-weight:600;"></div>
          <button type="button" class="btn" id="btn-${step.id}">Finalize Annotated Markup &amp; Complete Module</button>
        `;
        body.querySelector(`#btn-${step.id}`).addEventListener("click", () => {
          const msg = body.querySelector(`#msg-${step.id}`);
          const ipa = body.querySelector(`#mk-ipa-${step.id}`).value.trim();
          const notes = body.querySelector(`#mk-notes-${step.id}`).value.trim();
          if (ipa.length < 8 || notes.length < 20) {
            msg.style.color = "var(--gold)";
            msg.textContent = "Please enter both your IPA transcription and at least a full sentence of pedagogical annotations.";
          } else {
            msg.style.color = "var(--success)";
            msg.textContent = step.successMsg;
            markComplete(step.id);
          }
        });
      }

      mount.appendChild(box);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    const reset =
      document.getElementById("reset-progress-btn") ||
      document.getElementById("reset-sequence-btn");
    if (reset) {
      reset.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        render();
      });
    }
  });
})();
