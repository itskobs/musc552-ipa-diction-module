(function () {
  const STORAGE_KEY = "musc552_linear_progress_v3";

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
      script:
        "English spelling is unpredictable when you're singing—the same letters can sound completely different from word to word. In Italian, pure vowels stay on one steady vowel shape from start to finish instead of sliding like English diphthongs. In this module, we use International Phonetic Alphabet symbols as a clear map so you know the exact vowel before you sing. Watch out for adding an English glide onto [e] or [o]—keep the sound pure and steady."
    },
    {
      id: "l1-a1",
      lesson: "Lesson 1 (Min 10–20)",
      type: "Assignment",
      title: "Assignment 1A: Multi-Item Diphthong & Vowel-Purity Audit",
      instructions:
        "High-school singers often carry English vowel habits into Italian singing. Complete all three parts below before submitting:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Which Italian vowels are especially prone to unwanted English diphthong off-glides ([eɪ] or [oʊ]) if sung like spoken English?",
          options: [
            "[e] and [o]",
            "Only [i] and [u]",
            "Only [a] and [ɛ]"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — What defines a 'pure vowel' (monophthong) on a sustained pitch?",
          options: [
            "One steady articulatory and acoustic vowel quality from onset to release",
            "Sliding upward at the end of the note into a second vowel sound",
            "Closing the jaw halfway through the beat"
          ],
          correct: 0
        },
        {
          id: "t3",
          prompt: "Part 3 — Why is IPA more reliable than English spelling for a high-school singer learning Italian repertoire?",
          options: [
            "Each IPA symbol maps consistently to a specific sound quality rather than shifting with English spelling rules",
            "IPA removes the need to listen to vowel quality or accompaniment",
            "IPA spells words the same way as English dictionaries"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "All 3 parts completed accurately. You've mapped out how IPA prevents English diphthong glides on sustained vowels."
    },
    {
      id: "l1-v2",
      lesson: "Lesson 1 (Min 20–40)",
      type: "Video",
      title: "Video 1B: Jaw Release, Tongue Posture & Vowel Shapes",
      videoFile: "assets/video/lesson1-video2.mp4",
      transcriptFile: "assets/transcripts/lesson1-video2.txt",
      duration: "~65s",
      script:
        "To sing pure Italian vowels without strain, start with an easy, unforced jaw release and a forward-resting tongue. Front vowels [i], [e], and [ɛ] stay forward with unrounded lips, while [a] opens with an easy vertical drop without pulling back into the throat. When you move to [ɔ], [o], and [u], use gentle lip rounding and open space so each vowel stays clear and balanced."
    },
    {
      id: "l1-a2",
      lesson: "Lesson 1 (Min 30–40)",
      type: "Assignment",
      title: "Assignment 1B: Articulatory & Vowel-Trapezoid Diagnostic",
      instructions:
        "Use your vocal tract and vowel trapezoid concepts to diagnose posture across all three parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — A singer's [a] sounds pinched and dark in the throat. Which physical adjustment addresses the root cause?",
          options: [
            "Allow an easy vertical jaw release and keep the tongue forward without pulling the root back",
            "Pull the tongue root back and lift the shoulders",
            "Clench the teeth lightly to stabilize pitch"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — Which group lists Italian vowels that use lip rounding?",
          options: [
            "[ɔ], [o], and [u]",
            "[i], [e], and [ɛ]",
            "[a], [e], and [i]"
          ],
          correct: 0
        },
        {
          id: "t3",
          prompt: "Part 3 — How does the tongue position generally shift from high front [i] toward low [a]?",
          options: [
            "Tongue height lowers and opens vertically while keeping a released, non-constricted posture",
            "Tongue locks rigidly against the roof of the mouth",
            "Jaw closes tightly as the vowel opens"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "All 3 parts completed accurately. You've connected jaw/tongue release and lip rounding to the Italian vowel space."
    },
    {
      id: "l1-assess",
      lesson: "Lesson 1 (Min 40–60)",
      type: "Assessment",
      title: "Lesson 1 Assessment: IPA Symbol & Vowel Discrimination Checkpoint",
      instructions:
        "Complete this multi-part Lesson 1 check before moving to Lesson 2:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Which pair shows a close-mid vs. open-mid front vowel contrast?",
          options: [
            "[e] (close-mid) vs. [ɛ] (open-mid)",
            "[o] (close-mid) vs. [u] (high)",
            "[a] (low) vs. [i] (high)"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — Which pair shows a close-mid vs. open-mid back rounded vowel contrast?",
          options: [
            "[o] (close-mid) vs. [ɔ] (open-mid)",
            "[ɛ] (open-mid) vs. [a] (low)",
            "[i] (high) vs. [ɛ] (open-mid)"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "Lesson 1 Assessment complete. Lesson 2 is now unlocked."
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
      script:
        "Consonants give Italian text crisp clarity, but they shouldn't chop up your vocal line. Think of consonants as quick, efficient stops and releases right on the edge of the vowel so your airflow and legato stay connected. Speak the rhythm cleanly first, then let the vowel carry the sustained line."
    },
    {
      id: "l2-a1",
      lesson: "Lesson 2 (Min 10–20)",
      type: "Assignment",
      title: "Assignment 2A: Consonant Clarity & Onset Workshop",
      instructions:
        "Evaluate consonant articulation and speak-to-sing preparation across all three parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Why should consonants act as quick, efficient releases into the vowel?",
          options: [
            "They give clear text articulation while letting the vowel sustain resonance and airflow",
            "They replace vowel singing altogether",
            "They force singers to stop breathing between every note"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — What happens when a singer over-holds or tenses a consonant before a vowel?",
          options: [
            "It can stiffen the jaw/tongue and interrupt the smooth flow of the phrase",
            "It automatically improves intonation and legato",
            "It eliminates the need for breath support"
          ],
          correct: 0
        },
        {
          id: "t3",
          prompt: "Part 3 — What is the most effective first step when practicing a new Italian rhythm/text?",
          options: [
            "Speak the text cleanly in rhythm with accurate consonants and vowels before adding full singing demands",
            "Sing at maximum volume immediately without checking consonants",
            "Skip consonants until the final performance"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "All 3 parts completed accurately. You've practiced balancing crisp consonants with unforced vocal production."
    },
    {
      id: "l2-v2",
      lesson: "Lesson 2 (Min 20–40)",
      type: "Video",
      title: "Video 2B: Connecting Vowels Through Legato Phrasing",
      videoFile: "assets/video/lesson2-video2.mp4",
      transcriptFile: "assets/transcripts/lesson2-video2.txt",
      duration: "~60s",
      script:
        "Legato singing means connecting vowel to vowel smoothly while keeping your consonants nimble. Don't pause or collapse your vowel shape between syllables—keep the resonance continuous right up to your planned breath. Try speaking the line in rhythm, then singing it smoothly on one connected breath."
    },
    {
      id: "l2-a2",
      lesson: "Lesson 2 (Min 30–40)",
      type: "Assignment",
      title: "Assignment 2B: Legato Line & Breath-Placement Lab",
      instructions:
        "Apply legato and breath-planning principles across all three parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — How do you maintain legato from one vowel to the next across a phrase?",
          options: [
            "Keep steady airflow and continuous vowel resonance without collapsing into a dead stop between syllables",
            "Drop all breath support after every syllable",
            "Change pitch before deciding on the vowel"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — Where should breaths be planned in a vocal phrase?",
          options: [
            "At intentional phrase/musical punctuation points rather than panicking mid-word or breaking phrase arcs",
            "Randomly in the middle of tied notes or hyphenated syllables",
            "Only after singing for two minutes straight"
          ],
          correct: 0
        },
        {
          id: "t3",
          prompt: "Part 3 — How does speaking in rhythm connect to singing legato?",
          options: [
            "It establishes clear diction and rhythmic pulse first so singing can sustain a smooth, connected line",
            "It replaces singing on the assessment",
            "It encourages rushing past consonants"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "All 3 parts completed accurately. You've connected consonant agility, breath placement, and legato phrasing."
    },
    {
      id: "l2-assess",
      lesson: "Lesson 2 (Min 40–60)",
      type: "Assessment",
      title: "Lesson 2 Assessment: Short Vocal Phrase Performance Checkpoint",
      instructions:
        "Verify your readiness for the 4- to 8-measure Italian phrase performance rubric across both parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Which four areas anchor the Short Vocal Phrase Performance evaluation?",
          options: [
            "Vowel purity, intonation, consonant clarity, and legato phrasing",
            "Costume design, stage lighting, memorization speed, and volume alone",
            "Sight-reading unfamiliar languages without IPA"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — What demonstrates strong preparation before recording or performing your short excerpt?",
          options: [
            "Speaking the text in rhythm, checking pure vowel shapes, and planning breaths before singing through",
            "Recording on the very first unpracticed attempt without checking vowels",
            "Ignoring breath marks on the score"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "Lesson 2 Assessment complete. Lesson 3 is now unlocked."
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
      script:
        "Before you sing an Italian phrase, write out the IPA transcription above the text and pay close attention to open versus closed vowels—[e] versus [ɛ] and [o] versus [ɔ]. Next, mark your breath spots and phrase direction on the score using clear vocal pedagogy terms. Doing this prep work first makes your singing much more accurate and confident."
    },
    {
      id: "l3-a1",
      lesson: "Lesson 3 (Min 10–20)",
      type: "Assignment",
      title: "Assignment 3A: Guided IPA Transcription Practice ('Caro mio ben')",
      instructions:
        "Practice reading and verifying IPA transcription choices for 'Caro mio ben' across all three parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Which IPA transcription reflects standard Italian pronunciation of 'Caro mio ben'?",
          options: [
            "[ˈka.ro ˈmi.o ˈbɛn]",
            "[ˈkeɪ.roʊ ˈmaɪ.oʊ ˈbiːn]",
            "[ˈka.rə ˈmɪ.ə ˈbʌn]"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — In 'ben', which vowel symbol represents the open-mid front vowel?",
          options: [
            "[ɛ]",
            "[e]",
            "[u]"
          ],
          correct: 0
        },
        {
          id: "t3",
          prompt: "Part 3 — Why should you transcribe IPA before singing a phrase?",
          options: [
            "It clarifies exact vowel qualities and prevents guessing from English spelling or glides",
            "It replaces reading rhythm and dynamics",
            "It makes consonants optional"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "All 3 parts completed accurately. You've worked through open/closed vowel transcription on a classic Italian phrase."
    },
    {
      id: "l3-v2",
      lesson: "Lesson 3 (Min 20–40)",
      type: "Video",
      title: "Video 3B: Performing the Italian Phrase with Pure Diction & Legato",
      videoFile: "assets/video/lesson3-video2.mp4",
      transcriptFile: "assets/transcripts/lesson3-video2.txt",
      duration: "~55s",
      script:
        "Now let's put everything together in a short Italian phrase. First speak the IPA clearly so every vowel shape and consonant release is locked in. Then sing the phrase with steady vowel purity, clean articulation, and connected legato phrasing from start to finish."
    },
    {
      id: "l3-a2",
      lesson: "Lesson 3 (Min 30–40)",
      type: "Assignment",
      title: "Assignment 3B: Score Markup & Rehearsal Sequence Builder",
      instructions:
        "Plan how you annotate a musical score and execute a phrase across all three parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Which combination of annotations belongs on an annotated diction & phrasing score?",
          options: [
            "IPA symbols above syllables, breath marks, and legato/phrase-direction cues",
            "Only lyric translations with no breath or phrase markings",
            "Unlabeled highlights with no phonetic or musical notes"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — What is the best order for rehearsing a newly transcribed Italian phrase?",
          options: [
            "Read/speak the IPA and text in rhythm → check vowel shapes and breath spots → sing with legato and accompaniment",
            "Sing full-out immediately → ignore vowel purity → add breath marks at the end",
            "Skip speaking the text and guess vowel openness"
          ],
          correct: 0
        },
        {
          id: "t3",
          prompt: "Part 3 — How does score markup support high-school singers during rehearsal and performance?",
          options: [
            "It gives clear visual reminders of vowel quality, breath placement, and musical line right on the music",
            "It replaces practicing with accompaniment",
            "It shortens note values arbitrarily"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "All 3 parts completed accurately. You've connected IPA transcription, score markup, and rehearsal order."
    },
    {
      id: "l3-assess",
      lesson: "Lesson 3 (Min 40–60)",
      type: "Assessment",
      title: "Lesson 3 Assessment: Annotated Diction & IPA Score Markup Checkpoint",
      instructions:
        "Confirm the core deliverables for Assessment 3 across both parts:",
      tasks: [
        {
          id: "t1",
          prompt: "Part 1 — Which two components are essential to Assessment 3 (Annotated Diction & IPA Score Markup)?",
          options: [
            "Accurate IPA transcription (including [e]/[ɛ] and [o]/[ɔ]) and score markup of breath, phrasing, and diction",
            "A biography of the composer and a list of tempo terms only",
            "An unannotated score with no IPA symbols"
          ],
          correct: 0
        },
        {
          id: "t2",
          prompt: "Part 2 — Why use standard vocal pedagogy terms when annotating breath, phrasing, and diction?",
          options: [
            "They communicate clear, specific vocal and musical intentions that can be consistently evaluated",
            "They make notes harder for a singer or teacher to read",
            "They replace listening to pitch and tone"
          ],
          correct: 0
        }
      ],
      feedbackOk:
        "Lesson 3 Assessment complete. You have finished the full 3-hour linear sequence!"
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
      assessmentGateBanner.textContent = `Unlocked Assessments: ${unlockedAssessments} of 3 (complete each lesson's videos and multi-part assignments in order to unlock).`;
    }

    container.innerHTML = "";

    STEPS.forEach((step, idx) => {
      const unlocked = isUnlocked(idx, completed);
      const isDone = completed.has(step.id);

      const card = document.createElement("div");
      card.className = "step-card" + (!unlocked ? " locked" : "") + (isDone ? " completed" : "");

      let badgeHtml = `<span class="badge badge-locked">Locked</span>`;
      if (isDone) {
        badgeHtml = `<span class="badge badge-done">Completed</span>`;
      } else if (unlocked) {
        badgeHtml = `<span class="badge badge-open">Active (${step.type})</span>`;
      }

      let bodyHtml = "";

      if (!unlocked) {
        bodyHtml = `<p class="muted">Complete <strong>${STEPS[idx - 1].title}</strong> first to unlock this step.</p>`;
      } else if (step.type === "Video") {
        bodyHtml = `
          <div class="media-placeholder">
            <strong>Video Slot (${step.duration}):</strong> Insert <code>${step.videoFile}</code> (and transcript <code>${step.transcriptFile}</code>)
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
          <button type="button" class="btn" data-complete="${step.id}">${isDone ? "Completed" : "Mark Video Watched & Continue"}</button>
        `;
      } else {
        const tasksHtml = step.tasks
          .map((t, tIdx) => {
            const opts = t.options
              .map(
                (opt, oIdx) => `
                <label style="display:block; margin: 0.35rem 0; cursor:pointer;">
                  <input type="radio" name="q-${step.id}-${tIdx}" value="${oIdx}" /> ${opt}
                </label>`
              )
              .join("");
            return `
              <div style="margin-bottom: 1rem; padding: 0.75rem; background: var(--surface-alt); border-radius: 6px;">
                <p style="margin: 0 0 0.4rem;"><strong>${t.prompt}</strong></p>
                ${opts}
              </div>`;
          })
          .join("");

        bodyHtml = `
          <p>${step.instructions}</p>
          ${tasksHtml}
          <div id="fb-${step.id}" style="margin: 0.6rem 0; font-weight: 600;"></div>
          <button type="button" class="btn" id="submit-${step.id}">Submit All Parts</button>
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
            let allAnswered = true;
            let allCorrect = true;

            step.tasks.forEach((t, tIdx) => {
              const chosen = card.querySelector(`input[name="q-${step.id}-${tIdx}"]:checked`);
              if (!chosen) {
                allAnswered = false;
              } else if (Number(chosen.value) !== t.correct) {
                allCorrect = false;
              }
            });

            if (!allAnswered) {
              fbEl.style.color = "var(--gold)";
              fbEl.textContent = "Please answer every part of this assignment before submitting.";
              return;
            }
            if (allCorrect) {
              fbEl.style.color = "var(--success)";
              fbEl.textContent = step.feedbackOk;
              completeStep(step.id);
            } else {
              fbEl.style.color = "var(--gold)";
              fbEl.textContent = "One or more parts need adjustment—review the vowel/diction prompts and try again.";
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
