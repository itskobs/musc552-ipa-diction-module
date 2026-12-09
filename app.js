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
        { value: "open
