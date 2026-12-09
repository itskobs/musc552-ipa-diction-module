(function () {
  const STORAGE_KEY = "musc552_focus_caro_v7";
  const STATE_KEY = "musc552_focus_view_v7";
  const SEVEN_VOWELS = ["[i]", "[e]", "[ɛ]", "[a]", "[ɔ]", "[o]", "[u]"];

  const SCRIPTS = {
  "lesson1-video1": "[0:00–0:40 | Hook: The English Spelling Trap]\nWelcome to Day 1 of IPA Lyric Diction and Pure Vowels. If you've ever learned an Italian art song or choir piece by writing English \"sound-alikes\" above the notes—like writing \"kah-roh\" or \"bayn\"—you already know how fast that breaks down. English spelling is notoriously unpredictable. Look at the letters O-U-G-H in \"though,\" \"through,\" \"cough,\" and \"tough\"—four completely different vowel sounds from the exact same letters! When you're singing in Italian, guessing from English spelling guarantees inconsistent tone across a choir and awkward vowel shifts in a solo audition.\n\n[0:40–1:30 | What IPA Actually Does for Singers]\nThat's why singers use the International Phonetic Alphabet, or IPA. Think of IPA as a GPS map for your voice: every single symbol inside square brackets represents one exact sound—every time, in every language. This week, we're anchoring everything we do to one classic Italian piece: Giuseppe Giordani's \"Caro mio ben,\" measures 5 through 13. By Day 3, you won't just be guessing how to pronounce \"Caro mio ben, credimi almen, senza di te languisce il cor\"—you'll be able to read the IPA, mark your own score, and sing it with pure Italian tone.\n\n[1:30–2:30 | Pure Monophthongs vs. English Diphthongs]\nThe biggest difference between English and Italian singing is vowel purity. In spoken English, we love diphthongs—vowels that slide from one shape into a second sound before the syllable ends. Listen to what happens when an English speaker sings the word \"say\" or \"no\": \"say-ee\" [eɪ], \"no-oo\" [oʊ]. Now listen to what happens if you carry that habit into \"Caro mio ben\": \"Ca-ro-oo mi-o-oo\" or \"cre-ee-di-mi.\" That extra off-glide instantly breaks the classical Italian line and pulls your pitch slightly out of focus. In Italian, pure vowels are monophthongs: one steady, unchanging vowel shape from the moment you start the note until the moment you release it.\n\n[2:30–3:00 | Live Try-It-With-Me & Next Step]\nTry this with me right now. Sustain the final vowel of \"caro\"—pure [o]—for four slow counts without letting your lips close into an \"oo\" at the end: [o:::::]. Now try the first vowel of \"credimi\"—pure [e]—for four counts without sliding up into \"ee\": [e:::::]. Keep the shape frozen and steady. Next, you'll head into the Ear-Test and Mirror Lab to train your ear on these pure vowels and log your first self-audit.",
  "lesson1-video2": "[0:00–0:45 | Healthy Posture: Jaw & Tongue Release]\nNow that your ear knows the difference between a pure Italian vowel and an English glide, let's look at what's happening inside your mouth and throat. Take a look at the Italian Vowel Trapezoid and our Vocal Tract diagram. Great diction never comes from forcing or over-working your jaw. When high-school singers try to make a \"big, classical sound,\" they often either clench their jaw tightly or pull the back of their tongue down into their throat—which makes the sound muffled and strained. Instead, think of an easy, vertical jaw release—as if you're taking a relaxed bite of an apple—while your tongue tip rests gently right behind your lower front teeth.\n\n[0:45–1:40 | The Front Unrounded Vowels: [i], [e], [ɛ] & Low [a]]\nItalian has seven core pure vowels, and we can map all seven by tongue height and lip shape. Start on the front side of the trapezoid with unrounded, natural lips. Highest and most forward is [i], as in \"mio\" and \"di\"—bright and focused, never slack like English \"sit.\" Drop the tongue slightly for close-mid [e], as in \"credimi\" and \"te\"—steady and pure with no off-glide. Open the jaw a little more for open-mid [ɛ], as in \"ben,\" \"almen,\" and \"senza\"—like the \"eh\" in \"bet,\" without spreading your lips into a wide grin. At the bottom center sits [a], as in \"caro\"—open vertically with a relaxed throat and forward tongue.\n\n[1:40–2:30 | The Back Rounded Vowels: [ɔ], [o], [u]]\nNow move up the back side of the trapezoid, where all three vowels use gentle, forward lip rounding. First is open-mid [ɔ], as in \"cor\" (heart)—open space inside with gently rounded lips, like an open \"aw.\" Next is close-mid [o], as in the end of \"caro\" and \"mio\"—pre-shaped round lips held completely still. At the top back is [u], as in \"luce\" or \"tu\"—forward lip rounding and steady airflow without swallowing the sound back.\n\n[2:30–3:00 | 20-Second Mirror Warm-Up & Next Step]\nWatch yourself in a mirror and chant all seven vowels smoothly on one comfortable pitch: [i] – [e] – [ɛ] – [a] – [ɔ] – [o] – [u]. Notice how your jaw drops smoothly down to [a] and your lips round gently on [ɔ], [o], and [u] while your throat stays completely free. Next, put your eyes and ears to work in the 10-word 7-Button IPA Vowel Drill.",
  "lesson2-video1": "[0:00–0:45 | Why Consonants Make or Break Legato]\nWelcome to Day 2! Yesterday you locked in the seven pure Italian vowels. Today we add consonants and phrasing—because vowels carry your tone, but consonants carry your text. The trick for high-school singers is learning how to make consonants crisp and intelligible in a large hall without letting them stiffen your jaw or chop up your vocal line. Think of Italian consonants as quick, athletic touches right on the front edge of the vowel.\n\n[0:45–1:30 | Balanced Onsets vs. Hard Glottal Attacks]\nFirst, watch words that begin with a vowel—like \"almen\" or \"il\" in \"Caro mio ben.\" In English, we often start vowel words with a hard glottal stroke, slamming the vocal folds together: \"uh-almen.\" Over a whole song, hard glottal attacks cause vocal fatigue and create bumpy breaks in the phrase. Instead, coordinate your breath and vocal folds together for a clean, balanced onset: let the air start smoothly right as the vowel begins, with zero throat thump.\n\n[1:30–2:20 | Dental Consonants [t, d, n, l] & Double Consonants]\nSecond, notice Italian dental consonants: [t], [d], [n], and [l], as in \"credimi,\" \"senza di te,\" and \"languisce.\" Unlike American English, where the tongue pulls further back on the roof of the mouth, Italian dentals are articulated right behind the upper front teeth with a quick, agile tongue tip—leaving your jaw completely relaxed. Even better, Italian has double consonants—written with two letters like \"bello\" or \"notte,\" or built into the \"sc\" sound [ʃː] in \"languisce.\" On a double consonant, you briefly linger on the consonant sound before releasing cleanly into the next vowel. Never rush past a double consonant, and never clench your jaw to make it louder.\n\n[2:20–3:00 | Speak-in-Rhythm Demo & Next Step]\nListen to how crisp and free measures 5 through 8 sound when spoken in rhythm with agile dentals and balanced onsets: \"Ca-ro mio ben, cre-di-mi_al-men, sen-za di te lan-gui-sce_il cor.\" Notice how the tongue does the work while the jaw stays loose. Next, you'll step into the Vocal Coach chair to diagnose four real rehearsal problems and record a short 30-second spoken-rhythm check.",
  "lesson2-video2": "[0:00–0:45 | What Legato Actually Feels Like]\nNow that your consonants are agile and tension-free, let's connect the whole musical line. \"Legato\" literally means \"bound together.\" In Italian singing, legato means spinning one continuous stream of vowel resonance and steady airflow from note to note, letting your consonants ride lightly on top of the breath rather than stopping the sound. If you drop your breath support between syllables—singing \"Ca... ro... mi... o...\"—the phrase dies before it even reaches the cadence.\n\n[0:45–1:40 | Italian Elision Right Inside Your Score]\nLook closely at measures 6 and 8 of our \"Caro mio ben\" score. Do you see those little curved tie marks connecting two words underneath the lyrics—on \"cre-di-mi_al-men\" and \"lan-gui-sce_il\"? That's Italian elision (or synalepha), where two vowels meet across a word boundary and share a single musical note! On \"cre-di-mi_al-men,\" the \"i\" glides quickly into the \"a\" as [mjal]—never break them apart with a glottal stop. On \"lan-gui-sce_il,\" the closed [e] and [i] blend smoothly on one eighth note as [ʃːe͜il]. Handling elisions smoothly is one of the fastest ways to sound like an experienced classical singer.\n\n[1:40–2:30 | Breath Architecture: Planning Intentional Breaths]\nLegato also depends on smart breath planning. Never wait until you're completely out of air and gasp in the middle of a phrase—like breathing between \"senza\" and \"di te.\" Instead, look at the Italian punctuation and musical phrasing: \"Caro mio ben,\" (comma!) \"credimi almen,\" (comma!) \"senza di te languisce il cor.\" Placing two planned, calm breaths—right after \"ben,\" and right after \"almen,\"—gives you plenty of supported air to carry the entire third clause smoothly to \"cor.\"\n\n[2:30–3:00 | Connect & Sing Demo + Next Step]\nListen to the difference when we sing measures 5 through 9 with those exact planned breaths and smooth elisions—keeping every vowel spun forward right up to the comma. Next, you'll map the breaths and elisions directly onto \"Caro mio ben,\" and then prepare your Day 2 Performance Assessment.",
  "lesson3-video1": "[0:00–0:45 | Why Singers Mark Their Scores Before Rehearsal]\nWelcome to Day 3—putting everything together into independent musicianship! Whether you're preparing for an all-state choir audition, solo and ensemble festival, or college voice jury, you won't always have a teacher standing next to you telling you every vowel. Professional singers spend five minutes marking their score with IPA and phrasing cues before they ever sing full-voice. Today, you're going to master that exact workflow on \"Caro mio ben.\"\n\n[0:45–1:45 | The Unstressed Rule & Open vs. Closed Mid Vowels]\nThe trickiest part of Italian IPA transcription is knowing when the letter \"e\" is closed [e] versus open [ɛ], and when \"o\" is closed [o] versus open [ɔ]. Here is a golden rule that immediately solves half of Italian for you: UNSTRESSED \"e\" and \"o\" in Italian are ALWAYS closed—[e] and [o]! That's why the unstressed final \"o\" in \"caro\" and \"mio\" is automatically closed [o], and the unstressed \"e\" at the end of \"languisce\" is automatically closed [e]. You only have to check open versus closed on STRESSED syllables! In \"Caro mio ben,\" our stressed open vowels are [ɛ] in \"ben,\" \"almen,\" and \"senza,\" plus [ɔ] in \"cor.\" Our stressed closed mid vowels are [e] in \"credimi\" and \"te.\"\n\n[1:45–2:35 | How to Annotate a Score Clearly]\nWhen you mark up a score, keep it clean and readable at a glance. First, write the IPA directly above the vocal line, aligning each syllable with its notehead—and underline or highlight open [ɛ]/[ɔ] vs. closed [e]/[o] so your eye catches them early. Second, write a clear comma (,) above the staff wherever you plan to breathe. Third, jot down brief vocal pedagogy reminders—like \"vertical jaw drop on [a],\" \"no glide on [o],\" or \"elide [mjal] smoothly\"—so every rehearsal reinforces healthy technique.\n\n[2:35–3:00 | Next Step]\nBefore we reveal the fully annotated score key, let's test your transcription instincts on open vs. closed mid vowels and the unstressed rule in our 8-question 7-Button IPA Drill.",
  "lesson3-video2": "[0:00–0:45 | Turning Preparation into Effortless Singing]\nYou've mapped the vowels, trained your ear, fixed consonant tension, planned your breaths, and practiced transcribing IPA. Now let's lock in a repeatable 3-stage rehearsal method you can use on any Italian song for the rest of your singing life. Instead of jumping straight into singing full text and hoping for the best, break your practice into three focused rounds.\n\n[0:45–1:35 | Stage 1: Rhythmic IPA Speech & Stage 2: Vowels-Only Legato]\nIn Stage 1, speak the Italian text strictly in rhythm using your marked IPA. Listen for crisp dental consonants, smooth elisions on \"credimi almen\" and \"languisce il,\" and zero glottal slams. Don't worry about pitch yet—just lock in the choreography of your tongue and lips. In Stage 2, strip away all the consonants and sing the melody of measures 5 through 13 on pure vowels alone: \"[a] – [o] – [i] – [o] – [ɛ]...\" This is a classic vocal pedagogy secret: singing on pure vowels immediately exposes any jaw clenching, English off-glides, or breath gaps, and trains your voice to spin one unbroken legato line.\n\n[1:35–2:30 | Stage 3: Full Text + Self-Evaluation]\nIn Stage 3, put the agile consonants right back onto that smooth vowel stream and sing with the piano accompaniment. Keep your planned breaths after \"ben,\" and \"almen,\" calm and unhurried. As you finish, evaluate yourself like a pro using our four rubric pillars: Did my vowels stay pure with zero glides? Were my consonants crisp without jaw tension? Did my legato stay connected? And were my pitch and rhythm steady?\n\n[2:30–3:00 | Final Run-Through & Assessment 3]\nIn the next step, you'll see the full annotated IPA and legato score key for \"Caro mio ben\" and run a timed 3-stage practice session with the piano track. Then you'll complete Assessment 3—your final Annotated Diction and IPA Score Markup submission. Let's sing!"
};

  const VOWELS = {
    "[i]": {
      name: "High Front Unrounded",
      inSong: "mio, credimi, di, languisce, il",
      tip: "Bright and forward with relaxed, unrounded lips—never let it slacken into English 'sit' [ɪ].",
      localAudio: "./assets/audio/vowel-i.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Close_front_unrounded_vowel.ogg/Close_front_unrounded_vowel.ogg.mp3"
    },
    "[e]": {
      name: "Close-Mid Front Unrounded",
      inSong: "credimi, te",
      tip: "Pure, steady closed 'e'—do NOT slide upward into English 'say' [eɪ].",
      localAudio: "./assets/audio/vowel-e.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6c/Close-mid_front_unrounded_vowel.ogg/Close-mid_front_unrounded_vowel.ogg.mp3"
    },
    "[ɛ]": {
      name: "Open-Mid Front Unrounded",
      inSong: "ben, almen, senza",
      tip: "Open 'eh' (like 'bet') with an easy jaw drop and forward tongue tip.",
      localAudio: "./assets/audio/vowel-epsilon.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/71/Open-mid_front_unrounded_vowel.ogg/Open-mid_front_unrounded_vowel.ogg.mp3"
    },
    "[a]": {
      name: "Low Central/Front Unrounded",
      inSong: "caro, almen, senza, languisce",
      tip: "Drop the jaw vertically without pulling the tongue root back into the throat.",
      localAudio: "./assets/audio/vowel-a.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/65/Open_front_unrounded_vowel.ogg/Open_front_unrounded_vowel.ogg.mp3"
    },
    "[ɔ]": {
      name: "Open-Mid Back Rounded",
      inSong: "cor",
      tip: "Gentle forward lip rounding with open throat space—sounds like an open 'aw'.",
      localAudio: "./assets/audio/vowel-open-o.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Open-mid_back_rounded_vowel.ogg/Open-mid_back_rounded_vowel.ogg.mp3"
    },
    "[o]": {
      name: "Close-Mid Back Rounded",
      inSong: "caro, mio",
      tip: "Pre-shape rounded lips and hold completely steady—no English 'no' [oʊ] glide.",
      localAudio: "./assets/audio/vowel-o.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/84/Close-mid_back_rounded_vowel.ogg/Close-mid_back_rounded_vowel.ogg.mp3"
    },
    "[u]": {
      name: "High Back Rounded",
      inSong: "(reference vowel: tu, luce)",
      tip: "Forward lip rounding and buoyant airflow—avoid swallowing the tone.",
      localAudio: "./assets/audio/vowel-u.mp3",
      fallbackAudio: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5d/Close_back_rounded_vowel.ogg/Close_back_rounded_vowel.ogg.mp3"
    }
  };

  const DAYS = [
    { day: 1, label: "Day 1: Pure Vowels", sub: "60 min • Caro mio ben" },
    { day: 2, label: "Day 2: Consonants & Legato", sub: "60 min • Phrasing & Breath" },
    { day: 3, label: "Day 3: Score & Performance", sub: "60 min • IPA & Markup" }
  ];

  const STEPS = [
    // ================= DAY 1 =================
    {
      id: "d1-s1",
      day: 1,
      shortLabel: "Video 1",
      kicker: "Day 1 • Step 1 of 5 (~3 min video)",
      kind: "video",
      title: "Why IPA Beats English Spelling & Breaking the Diphthong Habit",
      videoFile: "assets/video/lesson1-video1.mp4",
      transcriptFile: "assets/transcripts/lesson1-video1.txt",
      script: SCRIPTS["lesson1-video1"]
    },
    {
      id: "d1-s2",
      day: 1,
      shortLabel: "Ear & Mirror",
      kicker: "Day 1 • Step 2 of 5 (~15 min) • Interactive + Teacher Submission",
      kind: "earMirror",
      title: "Ear-Test & Mirror Self-Audit Lab (Submission 1)",
      instructions:
        "Train your ear on the 7 pure vowels, check your posture in a mirror against the vocal tract guide, and generate your Mirror Self-Audit to submit to your instructor."
    },
    {
      id: "d1-s3",
      day: 1,
      shortLabel: "Video 2",
      kicker: "Day 1 • Step 3 of 5 (~3 min video)",
      kind: "video",
      title: "Vocal Tract Mechanics & The 7 Italian Pure Vowels",
      videoFile: "assets/video/lesson1-video2.mp4",
      transcriptFile: "assets/transcripts/lesson1-video2.txt",
      diagramFile: "assets/italian-vowel-trapezoid.jpeg",
      diagramCaption: "Visual Guide: The 7 Italian Pure Vowels (Tongue Position & Lip Rounding)",
      script: SCRIPTS["lesson1-video2"]
    },
    {
      id: "d1-s4",
      day: 1,
      shortLabel: "IPA Drill",
      kicker: "Day 1 • Step 4 of 5 (~15 min) • 10-Word Drill",
      kind: "ipaDrill",
      title: "7-Button IPA Vowel Drill: Spot the Pure Vowel (10 Words)",
      instructions:
        "Look at each Italian word (from Caro mio ben plus 3 new transfer words) and pick the matching symbol from the 7 fixed IPA buttons below. You'll get immediate feedback after every question. Score at least 8/10 to unlock Assessment 1.",
      showChartToggle: true,
      minCorrect: 8,
      questions: [
        {
          wordHtml: `c<span class="hl">a</span>ro`,
          question: "Which pure Italian IPA symbol matches the highlighted open vowel in 'caro' (dear)?",
          expected: "[a]",
          okFeedback: "Correct! Italian 'a' is always pure [a]—drop the jaw vertically without pulling the tongue back.",
          wrongFeedback: "In 'caro', the highlighted vowel is pure low [a] (like 'ah' in father), with a released vertical jaw."
        },
        {
          wordHtml: `m<span class="hl">i</span>o`,
          question: "Which high front unrounded IPA symbol matches the highlighted vowel in 'mio' (my)?",
          expected: "[i]",
          okFeedback: "Correct! [i] is bright and forward with unrounded lips—never let it slacken into English 'sit' [ɪ].",
          wrongFeedback: "In 'mio', the stressed 'i' is high front unrounded [i] (like 'see')."
        },
        {
          wordHtml: `b<span class="hl">e</span>n`,
          question: "In 'Caro mio ben', is the stressed vowel in 'ben' open or closed? Pick its exact IPA symbol.",
          expected: "[ɛ]",
          okFeedback: "Spot on! 'ben' (short for 'bene') uses open-mid [ɛ] (like 'eh' in 'bet') with an easy jaw drop.",
          wrongFeedback: "In 'ben', the stressed vowel is open-mid front unrounded [ɛ] (like 'eh' in 'bet'), not closed [e]."
        },
        {
          wordHtml: `cr<span class="hl">e</span>dimi`,
          question: "Which closed-mid vowel symbol belongs on the stressed syllable of 'credimi' (believe me)?",
          expected: "[e]",
          okFeedback: "Correct! 'credimi' uses pure close-mid [e]—hold it completely steady with zero English 'say' [eɪ] glide.",
          wrongFeedback: "In 'credimi', the stressed 'e' is close-mid [e]—a pure steady vowel with no English off-glide."
        },
        {
          wordHtml: `c<span class="hl">o</span>r`,
          question: "Which rounded open-mid vowel symbol matches 'cor' (heart) at the end of the phrase?",
          expected: "[ɔ]",
          okFeedback: "Correct! 'cor' uses open-mid back rounded [ɔ] (like an open 'aw') with gentle forward lip rounding.",
          wrongFeedback: "In 'cor', the vowel is open-mid back rounded [ɔ] (open 'aw'), not closed [o]."
        },
        {
          wordHtml: `car<span class="hl">o</span>`,
          question: "Unstressed final 'o' in Italian is always closed. Which IPA symbol matches the final vowel of 'caro'?",
          expected: "[o]",
          okFeedback: "Correct! Unstressed Italian 'o' is always pure close-mid [o]—avoid gliding into English 'no' [oʊ].",
          wrongFeedback: "Unstressed final 'o' in Italian is always pure close-mid [o] (rounded lips, no glide)."
        },
        {
          wordHtml: `l<span class="hl">u</span>ce`,
          question: "Transfer word: Which high back rounded IPA symbol matches the highlighted vowel in 'luce' (light)?",
          expected: "[u]",
          okFeedback: "Correct! [u] uses forward lip rounding and buoyant airflow (like 'too', without sliding from [ju]).",
          wrongFeedback: "In 'luce', the 'u' is high back rounded [u] (like 'too')."
        },
        {
          wordHtml: `s<span class="hl">e</span>ra`,
          question: "Transfer word: 'sera' (evening) uses a pure closed 'e'. Which IPA symbol matches it?",
          expected: "[e]",
          okFeedback: "Correct! 'sera' [ˈse.ra] uses pure close-mid [e]—hold it steady without gliding into 'say-rah'.",
          wrongFeedback: "'sera' uses close-mid [e], not open [ɛ]."
        },
        {
          wordHtml: `b<span class="hl">e</span>llo`,
          question: "Transfer word: 'bello' (beautiful) uses an open 'e' before the double 'l'. Which IPA symbol matches?",
          expected: "[ɛ]",
          okFeedback: "Correct! 'bello' [ˈbɛl.lo] uses open-mid [ɛ] with an easy jaw drop.",
          wrongFeedback: "In 'bello', the stressed 'e' is open-mid [ɛ] (like 'bet')."
        },
        {
          wordHtml: `t<span class="hl">u</span>`,
          question: "Transfer word: Which pure high back rounded symbol matches 'tu' (you), avoiding English [ju]?",
          expected: "[u]",
          okFeedback: "Correct! 'tu' is pure [tu]—round the lips early so it never sounds like 'tyoo'.",
          wrongFeedback: "In 'tu', the vowel is pure high back rounded [u]."
        }
      ]
    },
    {
      id: "d1-s5",
      day: 1,
      shortLabel: "Assessment 1",
      kicker: "Day 1 • Step 5 of 5 (~20 min) • Assessment 1 (2 Parts)",
      kind: "audioMatch",
      title: "Assessment 1: 7-Part Audio-to-IPA Matching & Diphthong-Fix Transfer",
      instructions:
        "Part A: Listen to all 7 shuffled pure vowel sound clips and match each one to its IPA symbol (≥6/7 required). Part B: Write concise diphthong-fix explanations for 3 Italian words to submit to your instructor.",
      minCorrect: 6
    },

    // ================= DAY 2 =================
    {
      id: "d2-s1",
      day: 2,
      shortLabel: "Video 1",
      kicker: "Day 2 • Step 1 of 5 (~3 min video)",
      kind: "video",
      title: "Clean Onsets, Dental Consonants & Double Consonants",
      videoFile: "assets/video/lesson2-video1.mp4",
      transcriptFile: "assets/transcripts/lesson2-video1.txt",
      script: SCRIPTS["lesson2-video1"]
    },
    {
      id: "d2-s2",
      day: 2,
      shortLabel: "Vocal Coach",
      kicker: "Day 2 • Step 2 of 5 (~15 min) • Diagnostics + Audio Submission",
      kind: "vocalCoach",
      title: "Be the Vocal Coach & 30-Second Spoken-Rhythm Submission",
      instructions:
        "Part A: Diagnose 4 real rehearsal habits on 'Caro mio ben'. Part B: Record a 30-second spoken-rhythm audio clip of mm. 5–13 (crisp dental consonants, zero glottal slams) and log your submission using the rubric below.",
      cases: [
        {
          id: "c1",
          title: "Case 1 — Hard Glottal on 'almen'",
          desc: "A singer slams their vocal folds together every time they sing the opening vowel of 'almen'.",
          expected: "onset",
          options: [
            { value: "onset", label: "Coordinate steady breath flow with a balanced, clean vowel onset" },
            { value: "jaw", label: "Close the teeth tightly before every vowel" },
            { value: "louder", label: "Sing twice as loudly to push through the throat" }
          ]
        },
        {
          id: "c2",
          title: "Case 2 — Jaw-Locking on 'credimi'",
          desc: "The singer's jaw snaps shut on dental [d] and [t], making the phrase sound choppy and tense.",
          expected: "dental",
          options: [
            { value: "dental", label: "Let the agile tongue tip tap behind the upper teeth while the jaw stays released" },
            { value: "skip", label: "Leave out all consonants until the final measure" },
            { value: "stiff", label: "Hold the consonant for a full beat before opening" }
          ]
        },
        {
          id: "c3",
          title: "Case 3 — Rushed Double Consonant in 'languisce'",
          desc: "The singer glosses over the doubled 'sc' [ʃː] in 'languisce', losing authentic Italian crispness.",
          expected: "double",
          options: [
            { value: "double", label: "Linger briefly on the doubled [ʃː] with steady air before releasing cleanly into the vowel" },
            { value: "clench", label: "Clench the jaw and shout the consonant aggressively" },
            { value: "drop", label: "Skip the 'sc' sound and sing 'langui-e'" }
          ]
        },
        {
          id: "c4",
          title: "Case 4 — Stopping Airflow Between Syllables",
          desc: "The singer pauses and drops breath energy between 'Ca-ro' and 'mi-o'.",
          expected: "legato",
          options: [
            { value: "legato", label: "Speak the phrase smoothly in rhythm, then spin continuous vowel airflow from note to note" },
            { value: "breath", label: "Take a quick gasp after every single syllable" },
            { value: "glide", label: "Add an English 'w' glide between every word" }
          ]
        }
      ]
    },
    {
      id: "d2-s3",
      day: 2,
      shortLabel: "Video 2",
      kicker: "Day 2 • Step 3 of 5 (~3 min video)",
      kind: "video",
      title: "Vowel-to-Vowel Legato, Elision & Breath Architecture",
      videoFile: "assets/video/lesson2-video2.mp4",
      transcriptFile: "assets/transcripts/lesson2-video2.txt",
      script: SCRIPTS["lesson2-video2"]
    },
    {
      id: "d2-s4",
      day: 2,
      shortLabel: "Breath & Elision",
      kicker: "Day 2 • Step 4 of 5 (~15 min) • Interactive Score Lab",
      kind: "breath",
      title: "Breath-Mark & Italian Elision Mapper: Caro mio ben",
      instructions:
        "Study mm. 5–13 of the clean score below. Part A: Click the dashed '+' slots to place exactly TWO (2) intentional comma breaths at natural phrase boundaries. Part B: Identify how the two score elisions (mi_al and sce_il) blend on one note.",
      words: ["Caro", "mio", "ben,", "credimi", "almen,", "senza", "di", "te", "languisce", "il", "cor."],
      validSlots: [2, 4]
    },
    {
      id: "d2-s5",
      day: 2,
      shortLabel: "Assessment 2",
      kicker: "Day 2 • Step 5 of 5 (~25 min) • Assessment 2 (Performance + Self-Evaluation)",
      kind: "performance",
      title: "Assessment 2: Short Vocal Phrase Performance & Self-Assessment Scorecard",
      instructions:
        "Rehearse and record (or prepare for class) measures 5–13 of 'Caro mio ben' using the clean score and practice tracks below. Rate your own performance on the 4-level rubric, write one concrete revision goal, and submit your recording link or in-class date to unlock Day 3."
    },

    // ================= DAY 3 =================
    {
      id: "d3-s1",
      day: 3,
      shortLabel: "Video 1",
      kicker: "Day 3 • Step 1 of 5 (~3 min video)",
      kind: "video",
      title: "Transcribing Open vs. Closed Vowels & Annotating a Score",
      videoFile: "assets/video/lesson3-video1.mp4",
      transcriptFile: "assets/transcripts/lesson3-video1.txt",
      script: SCRIPTS["lesson3-video1"]
    },
    {
      id: "d3-s2",
      day: 3,
      shortLabel: "IPA Drill 2",
      kicker: "Day 3 • Step 2 of 5 (~15 min) • 8-Question Rule & Transfer Drill",
      kind: "ipaDrill",
      title: "Open vs. Closed Mid Vowels & The Unstressed Rule (8 Questions)",
      instructions:
        "Before revealing the annotated score key, apply both the open/closed mid-vowel distinctions and the Italian Unstressed Rule (unstressed e/o are ALWAYS closed!) across Caro mio ben and 3 new repertoire words. Score ≥6/8 to continue.",
      showChartToggle: false,
      minCorrect: 6,
      questions: [
        {
          wordHtml: `cr<span class="hl">e</span>dimi`,
          question: "Which IPA symbol belongs on the stressed vowel of 'credimi'?",
          expected: "[e]",
          okFeedback: "Correct! 'credimi' uses close-mid [e]—steady and bright, no diphthong glide.",
          wrongFeedback: "In 'credimi', the stressed vowel is close-mid [e] (closed, not open [ɛ])."
        },
        {
          wordHtml: `alm<span class="hl">e</span>n`,
          question: "In 'almen' (short for 'almeno'), which IPA symbol matches the stressed 'e'?",
          expected: "[ɛ]",
          okFeedback: "Correct! In lyric diction for 'Caro mio ben', 'almen' takes open-mid [ɛ] (matching 'ben').",
          wrongFeedback: "In 'almen', the stressed 'e' is open-mid [ɛ] (like 'ben')."
        },
        {
          wordHtml: `s<span class="hl">e</span>nza`,
          question: "Which IPA symbol matches the stressed vowel in 'senza' (without)?",
          expected: "[ɛ]",
          okFeedback: "Correct! 'senza' takes open-mid front unrounded [ɛ] before [ntsa].",
          wrongFeedback: "'senza' uses open-mid [ɛ] (like 'eh' in 'bet')."
        },
        {
          wordHtml: `t<span class="hl">e</span>`,
          question: "Is the stressed pronoun 'te' (you) open or closed? Pick its exact IPA symbol.",
          expected: "[e]",
          okFeedback: "Correct! Italian 'te' is always pure close-mid [e]—hold it steady without gliding into 'tay'.",
          wrongFeedback: "Italian 'te' is always pure close-mid [e] (closed, not open [ɛ])."
        },
        {
          wordHtml: `languisc<span class="hl">e</span>`,
          question: "Unstressed Rule check: The final 'e' in 'languisce' is UNSTRESSED. Which IPA symbol must it be?",
          expected: "[e]",
          okFeedback: "Correct! Unstressed 'e' in Italian is ALWAYS closed [e] (here elided smoothly with 'il' as [ʃːe͜il]).",
          wrongFeedback: "Remember the Unstressed Rule from Video 3A: unstressed 'e' in Italian is ALWAYS closed [e]."
        },
        {
          wordHtml: `am<span class="hl">o</span>re`,
          question: "Transfer word: In 'amore' (love), the stressed 'o' is pure and closed. Which IPA symbol matches?",
          expected: "[o]",
          okFeedback: "Correct! 'amore' [a.ˈmo.re] uses pure close-mid [o]—keep it steady with zero [oʊ] glide.",
          wrongFeedback: "In 'amore', the stressed 'o' is close-mid [o] (closed, not open [ɔ])."
        },
        {
          wordHtml: `n<span class="hl">o</span>tte`,
          question: "Transfer word: In 'notte' (night), the stressed 'o' is open before the double 't'. Pick its symbol.",
          expected: "[ɔ]",
          okFeedback: "Correct! 'notte' [ˈnɔt.te] uses open-mid back rounded [ɔ].",
          wrongFeedback: "In 'notte', the stressed 'o' is open-mid back rounded [ɔ]."
        },
        {
          wordHtml: `ciel<span class="hl">o</span>`,
          question: "Unstressed Rule check: The final 'o' in 'cielo' (sky) is UNSTRESSED. Which IPA symbol must it be?",
          expected: "[o]",
          okFeedback: "Correct! Unstressed 'o' in Italian is ALWAYS closed [o].",
          wrongFeedback: "Remember the Unstressed Rule: unstressed 'o' in Italian is ALWAYS closed [o]."
        }
      ]
    },
    {
      id: "d3-s3",
      day: 3,
      shortLabel: "Video 2",
      kicker: "Day 3 • Step 3 of 5 (~3 min video)",
      kind: "video",
      title: "The 3-Stage Rehearsal Method: Speak, Vowels-Only, Perform",
      videoFile: "assets/video/lesson3-video2.mp4",
      transcriptFile: "assets/transcripts/lesson3-video2.txt",
      script: SCRIPTS["lesson3-video2"]
    },
    {
      id: "d3-s4",
      day: 3,
      shortLabel: "Run-Through",
      kicker: "Day 3 • Step 4 of 5 (~15 min) • Annotated Key + 3-Stage Lab",
      kind: "runThrough",
      title: "Guided 3-Stage Speak-to-Sing Rehearsal Lab (Annotated Key)",
      instructions:
        "Compare your earlier work against the official annotated IPA & legato score key below. Use the 60-second timer and piano track to complete all three stages, then log which measure improved the most."
    },
    {
      id: "d3-s5",
      day: 3,
      shortLabel: "Assessment 3",
      kicker: "Day 3 • Step 5 of 5 (~25 min) • Assessment 3 (Analytical Submission)",
      kind: "markup",
      title: "Assessment 3: Annotated Diction & IPA Score Markup Submission",
      instructions:
        "Complete your final IPA transcription and vocal pedagogy score annotations for 'Caro mio ben' (mm. 5–13). Review the 4-level rubric, generate your formatted submission sheet, and copy or download the .txt file to submit to your instructor."
    }
  ];

  const audioPlayer = new Audio();
  let timerInterval = null;

  function loadDone() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveDone(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch {}
  }

  function loadCurrentIndex(doneSet) {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const idxByHash = STEPS.findIndex((s) => s.id === hash);
      if (idxByHash >= 0 && isUnlocked(idxByHash, doneSet)) {
        return idxByHash;
      }
    }
    try {
      const saved = Number(localStorage.getItem(STATE_KEY));
      if (!Number.isNaN(saved) && saved >= 0 && saved < STEPS.length && isUnlocked(saved, doneSet)) {
        return saved;
      }
    } catch {}
    const firstOpen = STEPS.findIndex((s) => !doneSet.has(s.id));
    return firstOpen === -1 ? STEPS.length - 1 : firstOpen;
  }

  function saveCurrentIndex(idx) {
    try {
      localStorage.setItem(STATE_KEY, String(idx));
    } catch {}
  }

  function isUnlocked(idx, doneSet) {
    if (idx === 0) return true;
    return doneSet.has(STEPS[idx - 1].id);
  }

  function playVowel(sym, statusEl, customLabel) {
    const info = VOWELS[sym];
    if (!info) return;
    const msg = customLabel || `Playing pure vowel ${sym} (${info.name})...`;
    if (statusEl) statusEl.textContent = msg;
    audioPlayer.onerror = null;
    audioPlayer.src = info.localAudio;
    audioPlayer.play().catch(() => {
      audioPlayer.src = info.fallbackAudio;
      audioPlayer.play().catch(() => {
        if (statusEl) statusEl.textContent = customLabel ? "Tap Play again if audio was blocked." : `Audio ready for ${sym} — tap again to play.`;
      });
    });
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function wireReceiptButtons(copyId, dlId, textId, filename) {
    const copyBtn = document.getElementById(copyId);
    const dlBtn = document.getElementById(dlId);
    const txtEl = document.getElementById(textId);
    if (copyBtn && txtEl) {
      copyBtn.onclick = () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(txtEl.textContent).then(() => {
            copyBtn.textContent = "Copied ✓";
            setTimeout(() => (copyBtn.textContent = "Copy for Submission"), 2500);
          });
        }
      };
    }
    if (dlBtn && txtEl) {
      dlBtn.onclick = () => downloadTextFile(filename, txtEl.textContent);
    }
  }

  // ==================== RESOURCES SOUNDBOARD ====================
  function initSoundboard() {
    const keysEl = document.getElementById("soundboard-keys");
    const dispEl = document.getElementById("soundboard-display");
    if (!keysEl || !dispEl) return;

    let active = "[a]";
    function draw() {
      keysEl.innerHTML = SEVEN_VOWELS
        .map(
          (sym) =>
            `<button type="button" class="ipa-key" style="${
              sym === active ? "background:var(--navy);color:#fff;" : ""
            }" data-sym="${sym}">${sym}</button>`
        )
        .join("");

      const v = VOWELS[active];
      dispEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <span class="ipa" style="font-size:1.35rem;">${active}</span>
            <strong style="margin-left:0.5rem;">${v.name}</strong>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="sb-play-btn">&#9654; Play Pure ${active}</button>
        </div>
        <p style="margin:0.55rem 0 0.25rem;"><strong>In <em>Caro mio ben</em>:</strong> <em>${v.inSong}</em></p>
        <p style="margin:0 0 0.35rem;"><strong>Vocal Cue:</strong> ${v.tip}</p>
        <div class="muted" id="sb-status" style="font-size:0.83rem;">Click any IPA symbol to hear the phonetic model.</div>
      `;

      keysEl.querySelectorAll(".ipa-key").forEach((btn) => {
        btn.addEventListener("click", () => {
          active = btn.getAttribute("data-sym");
          draw();
          playVowel(active, document.getElementById("sb-status"));
        });
      });

      const playBtn = document.getElementById("sb-play-btn");
      if (playBtn) {
        playBtn.addEventListener("click", () => playVowel(active, document.getElementById("sb-status")));
      }
    }
    draw();
  }

  // ==================== ASSESSMENTS PAGE ====================
  function initAssessmentsPage() {
    const statusEl = document.getElementById("assessment-gate-status");
    const cardsEl = document.getElementById("assessment-cards");
    if (!statusEl || !cardsEl) return;

    const doneSet = loadDone();
    const list = [
      {
        stepId: "d1-s5",
        title: "Assessment 1: 7-Part Audio Matching & Diphthong-Fix",
        modality: "Knowledge Modality • Day 1",
        desc: "Match 7 shuffled pure vowel sound clips to their IPA symbols (≥85%) + submit 3 diphthong-fix explanations."
      },
      {
        stepId: "d2-s5",
        title: "Assessment 2: Short Vocal Phrase Performance",
        modality: "Performance Modality • Day 2",
        desc: "Perform or record mm. 5–13 of Caro mio ben with a 4-level analytic rubric + student self-assessment scorecard."
      },
      {
        stepId: "d3-s5",
        title: "Assessment 3: Annotated Diction & IPA Score Markup",
        modality: "Analytical Modality • Day 3",
        desc: "Submit complete IPA transcription, open/closed cues, breath/elision notes, and pedagogy commentary."
      }
    ];

    let unlockedCount = 0;
    cardsEl.innerHTML = list
      .map((a) => {
        const idx = STEPS.findIndex((s) => s.id === a.stepId);
        const unlocked = isUnlocked(idx, doneSet);
        const completed = doneSet.has(a.stepId);
        if (unlocked) unlockedCount++;

        const badge = completed
          ? `<span class="step-dot done" style="cursor:default;">Completed ✓</span>`
          : unlocked
          ? `<span class="step-dot current" style="cursor:default;">Unlocked</span>`
          : `<span class="step-dot locked" style="cursor:default;">Locked</span>`;

        const action = unlocked
          ? `<a class="btn btn-gold btn-sm" href="lessons.html#${a.stepId}">Open in Focus Mode &rarr;</a>`
          : `<span class="muted" style="font-size:0.83rem;">Finish earlier steps in Lessons to unlock.</span>`;

        return `
          <div class="activity-box" style="display:flex; flex-direction:column; gap:0.5rem;">
            <div>${badge}</div>
            <h3 style="margin:0;">${a.title}</h3>
            <div class="muted" style="font-size:0.82rem;">${a.modality}</div>
            <p style="margin:0; font-size:0.9rem;">${a.desc}</p>
            <div style="margin-top:auto; padding-top:0.5rem;">${action}</div>
          </div>
        `;
      })
      .join("");

    statusEl.textContent = `Unlocked Assessments: ${unlockedCount} of 3 (complete each day's 3-minute videos and practice labs in order).`;
  }

  // ==================== FOCUS MODE (LESSONS PAGE) ====================
  function initFocusMode() {
    const stage = document.getElementById("focus-stage");
    const dayTabsEl = document.getElementById("day-tabs");
    const dotsEl = document.getElementById("step-dots");
    const fillEl = document.getElementById("progress-fill");
    const summaryEl = document.getElementById("progress-summary");
    if (!stage || !dayTabsEl || !dotsEl) return;

    let doneSet = loadDone();
    let currentIdx = loadCurrentIndex(doneSet);

    function goTo(idx) {
      if (idx < 0 || idx >= STEPS.length) return;
      if (!isUnlocked(idx, doneSet)) return;
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      currentIdx = idx;
      saveCurrentIndex(idx);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function completeCurrent(autoAdvance) {
      doneSet.add(STEPS[currentIdx].id);
      saveDone(doneSet);
      if (autoAdvance && currentIdx < STEPS.length - 1) {
        goTo(currentIdx + 1);
      } else {
        renderTopBar();
        const nextBtn = document.getElementById("nav-next");
        if (nextBtn) nextBtn.disabled = false;
        const navNote = document.getElementById("nav-status-note");
        if (navNote) navNote.textContent = "Step completed ✓";
      }
    }

    function renderTopBar() {
      const step = STEPS[currentIdx];
      const total = STEPS.length;
      const doneCount = STEPS.filter((s) => doneSet.has(s.id)).length;
      const pct = Math.round((doneCount / total) * 100);

      if (fillEl) fillEl.style.width = `${pct}%`;
      if (summaryEl) {
        summaryEl.textContent = `Overall Progress: ${doneCount} of ${total} steps completed (${pct}%) • Currently on Day ${step.day}`;
      }

      dayTabsEl.innerHTML = DAYS.map((d) => {
        const firstIdxOfDay = STEPS.findIndex((s) => s.day === d.day);
        const dayUnlocked = isUnlocked(firstIdxOfDay, doneSet);
        const isCurrentDay = step.day === d.day;
        const cls = "day-tab" + (isCurrentDay ? " active" : "") + (!dayUnlocked ? " locked" : "");
        const lockIcon = dayUnlocked ? "" : " 🔒";
        return `
          <button type="button" class="${cls}" data-day-idx="${firstIdxOfDay}" ${dayUnlocked ? "" : "disabled"}>
            ${d.label}${lockIcon}
            <small>${d.sub}</small>
          </button>`;
      }).join("");

      dayTabsEl.querySelectorAll(".day-tab").forEach((btn) => {
        btn.addEventListener("click", () => goTo(Number(btn.getAttribute("data-day-idx"))));
      });

      const daySteps = STEPS.map((s, i) => ({ s, i })).filter((obj) => obj.s.day === step.day);
      dotsEl.innerHTML = daySteps
        .map(({ s, i }) => {
          const unlocked = isUnlocked(i, doneSet);
          const done = doneSet.has(s.id);
          const isCur = i === currentIdx;
          const cls =
            "step-dot" + (isCur ? " current" : done ? " done" : !unlocked ? " locked" : "");
          return `<button type="button" class="${cls}" data-step-idx="${i}" ${unlocked ? "" : "disabled"}>${
            done ? "✓ " : ""
          }${s.shortLabel}</button>`;
        })
        .join("");

      dotsEl.querySelectorAll(".step-dot").forEach((btn) => {
        btn.addEventListener("click", () => goTo(Number(btn.getAttribute("data-step-idx"))));
      });
    }

    function renderFooterNav(step) {
      const isDone = doneSet.has(step.id);
      const hasPrev = currentIdx > 0;
      const hasNext = currentIdx < STEPS.length - 1;
      const nextUnlocked = hasNext && isUnlocked(currentIdx + 1, doneSet);

      return `
        <div class="focus-nav">
          <button type="button" class="btn btn-outline" id="nav-prev" ${hasPrev ? "" : "disabled"}>&larr; Previous Step</button>
          <span class="muted" id="nav-status-note" style="font-size:0.84rem;">${
            isDone ? "Step completed ✓" : "Complete this step to unlock Next"
          }</span>
          ${
            hasNext
              ? `<button type="button" class="btn btn-gold" id="nav-next" ${
                  nextUnlocked ? "" : "disabled"
                }>Next Step &rarr;</button>`
              : `<a class="btn btn-gold" href="assessments.html">View All Assessments &rarr;</a>`
          }
        </div>
      `;
    }

    function bindFooterNav() {
      const prev = document.getElementById("nav-prev");
      const next = document.getElementById("nav-next");
      if (prev) prev.addEventListener("click", () => goTo(currentIdx - 1));
      if (next) next.addEventListener("click", () => goTo(currentIdx + 1));
    }

    function render() {
      renderTopBar();
      const step = STEPS[currentIdx];
      const isDone = doneSet.has(step.id);

      let bodyHtml = "";

      if (step.kind === "video") {
        const diagHtml = step.diagramFile
          ? `
          <div class="lesson-figure">
            <strong>${step.diagramCaption}</strong>
            <img src="./${step.diagramFile}" alt="${step.diagramCaption}" />
            <div class="rule2-row">
              <a class="btn btn-outline btn-sm" href="./${step.diagramFile}" download>Download Chart</a>
            </div>
          </div>`
          : "";

        bodyHtml = `
          <div class="media-box">
            <strong>3-Minute Instructional Video</strong> <span class="muted">(<code>${step.videoFile}</code>)</span>
            <video controls preload="none">
              <source src="./${step.videoFile}" type="video/mp4" />
              <track kind="captions" src="./${step.transcriptFile}" srclang="en" label="English" />
            </video>
            <div class="rule2-row">
              <a class="btn btn-outline btn-sm" href="./${step.videoFile}" download>Download Video (MP4)</a>
              <a class="btn btn-outline btn-sm" href="./${step.transcriptFile}" target="_blank">Open Full Transcript (.txt)</a>
            </div>
            <details class="transcript-toggle">
              <summary>Read Full 3-Minute Transcript / Recording Script</summary>
              <div class="transcript-body">${step.script}</div>
            </details>
          </div>
          ${diagHtml}
          <div style="margin-top:1rem;">
            <button type="button" class="btn" id="complete-video-btn">${
              isDone ? "Watched ✓ (Click to Advance)" : "I've Watched This Video &rarr;"
            }</button>
          </div>
        `;
      } else if (step.kind === "earMirror") {
        bodyHtml = `
          <p>${step.instructions}</p>
          <div class="media-box">
            <strong>1. Listen &amp; Imitate (7 Pure Italian Vowels):</strong>
            <div class="ipa-keys" id="ear-keys">
              ${SEVEN_VOWELS
                .map((sym) => `<button type="button" class="ipa-key" data-sym="${sym}">${sym}</button>`)
                .join("")}
            </div>
            <div id="ear-status" class="muted" style="font-size:0.85rem;">Tap any IPA button above to hear the pure vowel model.</div>
            <div style="margin-top:0.75rem;">
              <strong>Instructor Contrast Track (Pure vs. English Glide):</strong>
              <audio controls preload="none"><source src="./assets/audio/audio1-contrast.mp3" type="audio/mpeg" /></audio>
              <div class="rule2-row"><a class="btn btn-outline btn-sm" href="./assets/audio/audio1-contrast.mp3" download>Download Contrast Audio</a></div>
            </div>
          </div>
          <div class="lesson-figure">
            <strong>2. Mirror Posture Reference: Healthy Jaw &amp; Tongue Release</strong>
            <img src="./assets/vocal-tract-a.jpeg" alt="Vocal tract posture diagram comparing healthy Italian [a] with tense vocal habits" />
            <div class="rule2-row">
              <a class="btn btn-outline btn-sm" href="./assets/vocal-tract-a.jpeg" download>Download Diagram</a>
            </div>
          </div>
          <div class="part-section">
            <span class="part-badge">Part A — Quick Ear Discrimination Check</span>
            <div class="grid-2">
              <div class="activity-box">
                <strong>Q1. Sustaining Italian [o] in <em>caro</em>:</strong>
                <select id="ear-q1">
                  <option value="">-- Choose your answer --</option>
                  <option value="pure">Hold one steady rounded vowel shape with zero [ʊ] off-glide</option>
                  <option value="glide">Gradually close into 'oo' [oʊ] at the end of the note</option>
                </select>
              </div>
              <div class="activity-box">
                <strong>Q2. Avoiding Throat Tension on [a]:</strong>
                <select id="ear-q2">
                  <option value="">-- Choose your answer --</option>
                  <option value="drop">Easy vertical jaw drop with tongue tip resting behind lower teeth</option>
                  <option value="pull">Pull the tongue root back toward the throat for a darker sound</option>
                </select>
              </div>
            </div>
          </div>
          <div class="part-section">
            <span class="part-badge">Part B — Teacher Submission: Mirror Self-Audit Reflection</span>
            <details class="rubric-drawer">
              <summary>View Grading Rubric (Mirror Self-Audit — 9 Points)</summary>
              <table class="rubric-table">
                <thead><tr><th>Criterion</th><th>3 — Exemplary</th><th>2 — Proficient</th><th>1 — Needs Work</th></tr></thead>
                <tbody>
                  <tr><td><strong>Mirror Practice</strong></td><td>Completes full 7-vowel mirror chant &amp; identifies a specific vowel</td><td>Completes chant; general observation</td><td>Incomplete practice</td></tr>
                  <tr><td><strong>Physical Diagnosis</strong></td><td>Accurately names jaw, tongue, or lip habit observed</td><td>Names a habit vaguely</td><td>No physical detail</td></tr>
                  <tr><td><strong>Vocal Fix</strong></td><td>States a clear, healthy pedagogical adjustment</td><td>Gives partial fix</td><td>Missing or tense fix</td></tr>
                </tbody>
              </table>
            </details>
            <div class="activity-box">
              <label style="display:block; margin-bottom:0.45rem; font-size:0.92rem;">
                <input type="checkbox" id="mirror-chk" /> I chanted all 7 vowels ([i]–[e]–[ɛ]–[a]–[ɔ]–[o]–[u]) in front of a mirror for at least 3 minutes.
              </label>
              <label for="mirror-vowel"><strong>Which vowel felt trickiest in the mirror?</strong></label>
              <select id="mirror-vowel">
                <option value="">-- Select a vowel --</option>
                ${SEVEN_VOWELS.map((s) => `<option value="${s}">${s} — ${VOWELS[s].name}</option>`).join("")}
              </select>
              <label for="mirror-note" style="display:block; margin-top:0.6rem;"><strong>What physical habit did you notice (jaw, tongue, or lips), and how did you fix it?</strong></label>
              <textarea id="mirror-note" rows="3" placeholder="e.g., On [a], I noticed my jaw stayed half-closed and my tongue pulled back. When I dropped my jaw vertically and kept my tongue tip behind my bottom teeth, the tone sounded much freer..."></textarea>
            </div>
            <div id="ear-receipt-wrap" class="submission-receipt" style="display:none;">
              <strong>Ready to Submit to Your Instructor (Mirror Self-Audit):</strong>
              <pre id="ear-receipt-text"></pre>
              <div class="rule2-row">
                <button type="button" class="btn btn-outline btn-sm" id="ear-copy-btn">Copy for Submission</button>
                <button type="button" class="btn btn-outline btn-sm" id="ear-dl-btn">Download .txt</button>
              </div>
            </div>
          </div>
          <div id="step-fb" class="feedback"></div>
          <button type="button" class="btn btn-gold" id="submit-ear-btn" style="margin-top:0.75rem;">Generate Mirror Audit &amp; Complete Lab</button>
        `;
      } else if (step.kind === "ipaDrill") {
        const refToggle = step.showChartToggle
          ? `
          <details class="transcript-toggle" style="margin-bottom:0.85rem;">
            <summary>Need a hint? Toggle the 7 Italian Pure Vowels Chart</summary>
            <img src="./assets/italian-vowel-trapezoid.jpeg" alt="7 Italian Pure Vowels Trapezoid" style="width:100%; border-radius:6px; margin-top:0.6rem;" />
          </details>`
          : "";

        bodyHtml = `
          <p>${step.instructions}</p>
          ${refToggle}
          <div id="drill-workspace">
            <div class="drill-header">
              <span class="drill-pill" id="drill-counter">Question 1 of ${step.questions.length}</span>
              <span class="drill-pill" id="drill-score">Score: 0 / ${step.questions.length}</span>
            </div>
            <div class="drill-prompt-card" id="drill-prompt-card"></div>
            <div class="muted" style="font-size:0.85rem; margin-bottom:0.25rem;">Choose the matching IPA symbol:</div>
            <div class="ipa-deck-7" id="drill-deck">
              ${SEVEN_VOWELS
                .map((sym) => `<button type="button" class="ipa-deck-btn" data-sym="${sym}">${sym}</button>`)
                .join("")}
            </div>
            <div id="drill-feedback" style="display:none;"></div>
            <div id="drill-controls" style="margin-top:0.85rem; display:none;"></div>
          </div>
        `;
      } else if (step.kind === "audioMatch") {
        bodyHtml = `
          <p>${step.instructions}</p>
          <span class="part-badge">Part A — 7-Part Audio-to-IPA Matching Quiz (≥6/7 Required)</span>
          <div class="drill-header" style="margin-top:0.5rem;">
            <span class="drill-pill" id="match-progress">Matched: 0 / 7</span>
            <span class="drill-pill" id="match-status">Select a Sound Clip below to listen</span>
          </div>
          <div class="match-bank-wrap">
            <div class="muted" style="font-size:0.85rem; margin-bottom:0.35rem;">
              <strong>IPA Symbol Bank</strong> (click a Sound Clip first, then click its matching symbol — buttons are silent during the quiz):
            </div>
            <div class="ipa-deck-7" id="match-bank">
              ${SEVEN_VOWELS
                .map((sym) => `<button type="button" class="ipa-deck-btn" data-sym="${sym}">${sym}</button>`)
                .join("")}
            </div>
          </div>
          <div class="match-list" id="match-list"></div>
          <div id="match-summary" style="display:none;"></div>
          <div id="match-actions" style="margin-top:0.8rem; display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button type="button" class="btn" id="submit-match-btn">Check 7-Part Audio Match</button>
            <button type="button" class="btn btn-outline btn-sm" id="clear-match-btn">Clear Selections</button>
          </div>

          <div class="part-section">
            <span class="part-badge">Part B — Teacher Submission: Diphthong-Fix Short Explanations</span>
            <details class="rubric-drawer">
              <summary>View Assessment 1 Grading Rubric</summary>
              <table class="rubric-table">
                <thead><tr><th>Component</th><th>3 — Mastery</th><th>2 — Developing</th><th>1 — Beginning</th></tr></thead>
                <tbody>
                  <tr><td><strong>7-Part Audio Match</strong></td><td>6–7 / 7 (≥85%) accurate</td><td>4–5 / 7 accurate</td><td>0–3 / 7 accurate</td></tr>
                  <tr><td><strong>Diphthong Fixes (3 Words)</strong></td><td>Names English glide trap &amp; exact pure vowel fix for all 3</td><td>Accurate on 2 words or partial cues</td><td>Confuses spelling with IPA</td></tr>
                </tbody>
              </table>
            </details>
            <div class="activity-box">
              <p style="margin:0 0 0.6rem; font-size:0.9rem;">For each word below, explain in 1 sentence what English glide trap to avoid and how to keep the Italian vowel pure:</p>
              <label for="df-1"><strong>1. <em>caro</em> (final 'o'):</strong></label>
              <input type="text" id="df-1" placeholder="e.g., Avoid gliding into English [oʊ]; keep lips pre-rounded on pure [o]..." />
              <label for="df-2" style="display:block; margin-top:0.55rem;"><strong>2. <em>credimi</em> (stressed 'e'):</strong></label>
              <input type="text" id="df-2" placeholder="e.g., Avoid sliding upward into [eɪ]; hold pure close-mid [e] steady..." />
              <label for="df-3" style="display:block; margin-top:0.55rem;"><strong>3. <em>tu</em> (vowel 'u'):</strong></label>
              <input type="text" id="df-3" placeholder="e.g., Avoid English [ju] ('tyoo'); round lips forward immediately into pure [u]..." />
            </div>
            <div id="a1-receipt-wrap" class="submission-receipt" style="display:none;">
              <strong>Assessment 1 Complete — Ready to Submit to Your Instructor:</strong>
              <pre id="a1-receipt-text"></pre>
              <div class="rule2-row">
                <button type="button" class="btn btn-outline btn-sm" id="a1-copy-btn">Copy for Submission</button>
                <button type="button" class="btn btn-outline btn-sm" id="a1-dl-btn">Download .txt</button>
              </div>
            </div>
            <div id="a1-fb" class="feedback"></div>
            <button type="button" class="btn btn-gold" id="finalize-a1-btn" style="margin-top:0.75rem;">Finalize Assessment 1 &amp; Unlock Day 2</button>
          </div>
        `;
      } else if (step.kind === "vocalCoach") {
        bodyHtml = `
          <p>${step.instructions}</p>
          <span class="part-badge">Part A — 4 Studio Rehearsal Diagnostics</span>
          <div class="grid-2" style="margin-top:0.65rem;">
            ${step.cases
              .map(
                (c, i) => `
              <div class="activity-box">
                <h3 style="font-size:0.98rem;">${c.title}</h3>
                <p style="font-size:0.87rem; margin:0 0 0.4rem;">${c.desc}</p>
                <select id="vc-${i}">
                  <option value="">-- Choose Vocal Fix --</option>
                  ${c.options.map((o) => `<option value="${o.value}">${o.label}</option>`).join("")}
                </select>
              </div>`
              )
              .join("")}
          </div>
          <div class="part-section">
            <span class="part-badge">Part B — Teacher Submission: 30-Second Spoken-Rhythm Audio Check</span>
            <details class="rubric-drawer">
              <summary>View Spoken-Rhythm Audio Rubric (9 Points)</summary>
              <table class="rubric-table">
                <thead><tr><th>Criterion</th><th>3 — Exemplary</th><th>2 — Proficient</th><th>1 — Needs Work</th></tr></thead>
                <tbody>
                  <tr><td><strong>Balanced Onsets</strong></td><td>Clean breath-coordinated onset on <em>almen</em> &amp; <em>il</em>; zero glottal slams</td><td>Mostly clean; 1 slight glottal</td><td>Repeated hard glottal attacks</td></tr>
                  <tr><td><strong>Dental &amp; Double Consonants</strong></td><td>Crisp tongue-tip [t, d, n, l] &amp; clear doubled [ʃː] in <em>languisce</em></td><td>Clear consonants with minor tension</td><td>Rushed or jaw-locked consonants</td></tr>
                  <tr><td><strong>Rhythmic Flow</strong></td><td>Accurate score rhythm (mm. 5–13) with steady pulse</td><td>Minor rhythmic hesitations</td><td>Unsteady rhythm or stops</td></tr>
                </tbody>
              </table>
            </details>
            <div class="activity-box">
              <label for="vc-cue"><strong>1. Your 1-Sentence Choir Coaching Cue:</strong></label>
              <input type="text" id="vc-cue" placeholder="e.g., Let your tongue tip tap lightly behind your top teeth on 'credimi' while your jaw stays completely loose..." />
              <label style="display:block; margin-top:0.65rem; font-size:0.92rem;">
                <input type="checkbox" id="vc-audio-chk" /> I recorded a 30-second spoken-rhythm clip of <em>Caro mio ben</em> (mm. 5–13) checking for crisp dentals and balanced onsets.
              </label>
              <label for="vc-audio-link" style="display:block; margin-top:0.45rem;"><strong>2. Recording Link (or type 'Submitted via LMS / In-Class'):</strong></label>
              <input type="text" id="vc-audio-link" placeholder="Paste Google Drive / Voice Memo link or type 'Submitted via LMS'..." />
            </div>
          </div>
          <div id="step-fb" class="feedback"></div>
          <button type="button" class="btn btn-gold" id="submit-vc-btn" style="margin-top:0.75rem;">Submit Coaching Fixes &amp; Spoken-Rhythm Log</button>
        `;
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
        bodyHtml = `
          <p>${step.instructions}</p>
          <div class="lesson-figure">
            <strong>Sheet Music Reference (<em>Caro mio ben</em>, mm. 5&ndash;13):</strong>
            <img src="./assets/caro-mio-ben-clean.png" alt="Clean musical score excerpt of Caro mio ben measures 5 to 13" />
          </div>
          <span class="part-badge">Part A — Place Exactly 2 Planned Comma Breaths</span>
          <div class="breath-bar">${barHtml}</div>
          <div class="part-section">
            <span class="part-badge">Part B — Spot the 2 Italian Elisions in the Score</span>
            <div class="grid-2" style="margin-top:0.5rem;">
              <div class="activity-box">
                <strong>1. In measure 6 (<em>cre-di-mi_al-men</em>):</strong>
                <p style="font-size:0.86rem; margin:0.25rem 0 0.35rem;">How should the tied syllables <em>mi_al</em> be sung on one eighth note?</p>
                <select id="el-1">
                  <option value="">-- Select --</option>
                  <option value="mjal">Glide smoothly as one syllable [mjal] with zero glottal stop</option>
                  <option value="break">Stop the airflow and insert a hard glottal before 'al'</option>
                </select>
              </div>
              <div class="activity-box">
                <strong>2. In measure 8 (<em>lan-gui-sce_il</em>):</strong>
                <p style="font-size:0.86rem; margin:0.25rem 0 0.35rem;">How should <em>sce_il</em> connect across the eighth note?</p>
                <select id="el-2">
                  <option value="">-- Select --</option>
                  <option value="elide">Blend closed [e] smoothly into [i] as [ʃːe͜il] on one connected breath</option>
                  <option value="breathe">Take a quick catch-breath between 'languisce' and 'il'</option>
                </select>
              </div>
            </div>
          </div>
          <div class="media-box">
            <strong>Listen &amp; Speak Along (Vocal Model):</strong>
            <audio controls preload="none"><source src="./assets/audio/audio3-vocal-model.mp3" type="audio/mpeg" /></audio>
            <div class="rule2-row"><a class="btn btn-outline btn-sm" href="./assets/audio/audio3-vocal-model.mp3" download>Download Vocal Model</a></div>
          </div>
          <div id="step-fb" class="feedback"></div>
          <button type="button" class="btn btn-gold" id="submit-breath-btn" style="margin-top:0.75rem;">Check Breaths &amp; Elisions</button>
        `;
      } else if (step.kind === "performance") {
        bodyHtml = `
          <p>${step.instructions}</p>
          <div class="lesson-figure">
            <strong>Performance Score Excerpt (mm. 5&ndash;13, Key of C):</strong>
            <img src="./assets/caro-mio-ben-clean.png" alt="Caro mio ben score excerpt" />
            <div class="rule2-row">
              <a class="btn btn-outline btn-sm" href="./assets/caro-mio-ben-clean.png" download>Download Excerpt (PNG)</a>
              <a class="btn btn-outline btn-sm" href="./assets/docs/Caro-mio-ben-C.pdf" download>Download Full Score (PDF)</a>
            </div>
          </div>
          <div class="grid-2">
            <div class="media-box" style="margin:0;">
              <strong>Vocal Demonstration Track:</strong>
              <audio controls preload="none"><source src="./assets/audio/audio3-vocal-model.mp3" type="audio/mpeg" /></audio>
              <div class="rule2-row"><a class="btn btn-outline btn-sm" href="./assets/audio/audio3-vocal-model.mp3" download>Download MP3</a></div>
            </div>
            <div class="media-box" style="margin:0;">
              <strong>Piano Accompaniment Track:</strong>
              <audio controls preload="none"><source src="./assets/audio/audio4-piano-track.mp3" type="audio/mpeg" /></audio>
              <div class="rule2-row"><a class="btn btn-outline btn-sm" href="./assets/audio/audio4-piano-track.mp3" download>Download MP3</a></div>
            </div>
          </div>
          <details class="rubric-drawer" open>
            <summary>Assessment 2 — 4-Level Analytic Performance Rubric</summary>
            <table class="rubric-table">
              <thead>
                <tr><th>Criterion</th><th>4 — Exemplary</th><th>3 — Proficient</th><th>2 — Developing</th><th>1 — Beginning</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Vowel Purity</strong></td><td>Steady monophthongs; no glides</td><td>Mostly pure; rare glide</td><td>Noticeable English glides</td><td>Frequent distortion</td></tr>
                <tr><td><strong>Consonants</strong></td><td>Crisp, agile, tension-free</td><td>Clear; minor tension</td><td>Choppy or hard onsets</td><td>Unclear or jaw-locked</td></tr>
                <tr><td><strong>Legato &amp; Breath</strong></td><td>Unbroken airflow, breaths &amp; elisions</td><td>Mostly connected line</td><td>Mid-phrase breaks</td><td>Disconnected syllables</td></tr>
                <tr><td><strong>Pitch &amp; Rhythm</strong></td><td>Accurate pitch &amp; pulse</td><td>Minor slips</td><td>Inconsistent pitch</td><td>Unsteady throughout</td></tr>
              </tbody>
            </table>
          </details>
          <div class="part-section">
            <span class="part-badge">Student Self-Assessment Scorecard &amp; Submission Log</span>
            <p class="muted" style="margin:0.25rem 0 0.5rem;">Listen back to your recording and rate yourself (1–4) on each rubric criterion:</p>
            <div class="self-rate-grid">
              <div class="activity-box">
                <label for="sr-1"><strong>Vowel Purity (1–4)</strong></label>
                <select id="sr-1"><option value="">-- Rate --</option><option value="4">4 — Exemplary</option><option value="3">3 — Proficient</option><option value="2">2 — Developing</option><option value="1">1 — Beginning</option></select>
              </div>
              <div class="activity-box">
                <label for="sr-2"><strong>Consonants (1–4)</strong></label>
                <select id="sr-2"><option value="">-- Rate --</option><option value="4">4 — Exemplary</option><option value="3">3 — Proficient</option><option value="2">2 — Developing</option><option value="1">1 — Beginning</option></select>
              </div>
              <div class="activity-box">
                <label for="sr-3"><strong>Legato &amp; Breath (1–4)</strong></label>
                <select id="sr-3"><option value="">-- Rate --</option><option value="4">4 — Exemplary</option><option value="3">3 — Proficient</option><option value="2">2 — Developing</option><option value="1">1 — Beginning</option></select>
              </div>
              <div class="activity-box">
                <label for="sr-4"><strong>Pitch &amp; Rhythm (1–4)</strong></label>
                <select id="sr-4"><option value="">-- Rate --</option><option value="4">4 — Exemplary</option><option value="3">3 — Proficient</option><option value="2">2 — Developing</option><option value="1">1 — Beginning</option></select>
              </div>
            </div>
            <div class="activity-box">
              <label for="perf-goal"><strong>One Specific Revision Goal for Next Time:</strong></label>
              <input type="text" id="perf-goal" placeholder="e.g., Keep my [o] steady in m. 5 without gliding and stay calmer on the breath after 'almen,'..." />
              <label style="display:block; margin:0.65rem 0 0.35rem;"><input type="checkbox" id="perf-c1" /> I spoke the phrase in rhythm and checked pure vowels before recording.</label>
              <label style="display:block; margin-bottom:0.5rem;"><input type="checkbox" id="perf-c2" /> I recorded/prepared mm. 5–13 of <em>Caro mio ben</em> with accompaniment.</label>
              <input type="text" id="perf-link" placeholder="Paste your recording link or type 'In-Class Performance'..." />
            </div>
            <div id="perf-receipt-wrap" class="submission-receipt" style="display:none;">
              <strong>Assessment 2 Scorecard — Ready to Submit to Your Instructor:</strong>
              <pre id="perf-receipt-text"></pre>
              <div class="rule2-row">
                <button type="button" class="btn btn-outline btn-sm" id="perf-copy-btn">Copy for Submission</button>
                <button type="button" class="btn btn-outline btn-sm" id="perf-dl-btn">Download .txt</button>
              </div>
            </div>
          </div>
          <div id="step-fb" class="feedback"></div>
          <button type="button" class="btn btn-gold" id="submit-perf-btn" style="margin-top:0.75rem;">Generate Scorecard &amp; Unlock Day 3</button>
        `;
      } else if (step.kind === "runThrough") {
        bodyHtml = `
          <p>${step.instructions}</p>
          <div class="lesson-figure">
            <strong>Annotated Rehearsal Score Key (mm. 5&ndash;13):</strong>
            <img src="./assets/caro-mio-ben-annotated.png" alt="Annotated Caro mio ben score with IPA symbols and breath marks" />
            <div class="rule2-row">
              <a class="btn btn-outline btn-sm" href="./assets/caro-mio-ben-annotated.png" download>Download Annotated Key (PNG)</a>
            </div>
          </div>
          <div class="timer-pill">
            <span>Practice Timer: <strong id="timer-display">01:00</strong></span>
            <button type="button" class="btn btn-gold btn-sm" id="timer-start-btn">Start 60s Run</button>
          </div>
          <div class="media-box">
            <strong>Piano Accompaniment Track:</strong>
            <audio controls preload="none"><source src="./assets/audio/audio4-piano-track.mp3" type="audio/mpeg" /></audio>
            <div class="rule2-row"><a class="btn btn-outline btn-sm" href="./assets/audio/audio4-piano-track.mp3" download>Download Piano Track</a></div>
          </div>
          <div class="activity-box">
            <label style="display:block; margin:0.35rem 0;"><input type="checkbox" id="rt-1" /> <strong>Stage 1 (Speak IPA):</strong> Spoke mm. 5–13 in rhythm with agile dental consonants and elisions.</label>
            <label style="display:block; margin:0.35rem 0;"><input type="checkbox" id="rt-2" /> <strong>Stage 2 (Vowels Only):</strong> Sang the melody on pure vowels only to lock in jaw release and legato.</label>
            <label style="display:block; margin:0.35rem 0;"><input type="checkbox" id="rt-3" /> <strong>Stage 3 (Full Text + Piano):</strong> Sang with full Italian text, planned comma breaths, and accompaniment.</label>
            <label for="rt-note" style="display:block; margin-top:0.65rem;"><strong>Which specific measure or syllable improved the most after Stage 2 (Vowels-Only)?</strong></label>
            <input type="text" id="rt-note" placeholder="e.g., Measure 8 ('languisce il') felt much smoother once I connected the vowels first..." />
          </div>
          <div id="step-fb" class="feedback"></div>
          <button type="button" class="btn btn-gold" id="submit-rt-btn" style="margin-top:0.75rem;">Complete 3-Stage Rehearsal Lab</button>
        `;
      } else if (step.kind === "markup") {
        bodyHtml = `
          <p>${step.instructions}</p>
          <details class="rubric-drawer" open>
            <summary>Assessment 3 — 4-Level Annotated Diction &amp; Score Markup Rubric</summary>
            <table class="rubric-table">
              <thead>
                <tr><th>Criterion</th><th>4 — Exemplary</th><th>3 — Proficient</th><th>2 — Developing</th><th>1 — Beginning</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>IPA Accuracy</strong></td><td>≥95% accurate IPA across mm. 5–13</td><td>85–94% accurate (1–2 slips)</td><td>70–84% accurate</td><td>&lt;70% or incomplete</td></tr>
                <tr><td><strong>Open/Closed &amp; Unstressed</strong></td><td>All [e]/[ɛ] &amp; [o]/[ɔ] + unstressed rule accurate</td><td>1 open/closed error</td><td>Inconsistent mid vowels</td><td>No open/closed distinction</td></tr>
                <tr><td><strong>Breaths &amp; Elisions</strong></td><td>Marks both phrase breaths &amp; both elisions</td><td>Valid breaths; misses 1 elision</td><td>Incomplete markup</td><td>Breaths break syntax</td></tr>
                <tr><td><strong>Pedagogy Terms</strong></td><td>Specific terms (monophthong, jaw release, dental, legato)</td><td>Accurate with minor vagueness</td><td>Mostly informal wording</td><td>No pedagogy terms</td></tr>
              </tbody>
            </table>
          </details>
          <div class="activity-box">
            <label for="mk-ipa1"><strong>1. IPA Transcription — Phrase 1 (<em>Caro mio ben, credimi almen</em>):</strong></label>
            <input type="text" id="mk-ipa1" placeholder="e.g., [ˈka.ro ˈmi.o ˈbɛn | ˈkre.di.mjal.ˈmɛn]" />
            <label for="mk-ipa2" style="display:block; margin-top:0.65rem;"><strong>2. IPA Transcription — Phrase 2 (<em>senza di te languisce il cor</em>):</strong></label>
            <input type="text" id="mk-ipa2" placeholder="e.g., [ˈsɛn.tsa di ˈte lan.ˈɡwiʃ.ʃe͜il ˈkɔr]" />
            <label for="mk-breaths" style="display:block; margin-top:0.65rem;"><strong>3. Breath Marks &amp; Elision Decisions (Where do you breathe, and where do vowels elide?):</strong></label>
            <input type="text" id="mk-breaths" placeholder="e.g., Comma breaths after 'ben,' and 'almen,'; smooth elisions on 'mi_al' [mjal] and 'sce_il' [ʃːe͜il]..." />
            <label for="mk-notes" style="display:block; margin-top:0.65rem;"><strong>4. Vocal Pedagogy Annotations (Jaw release, open/closed vowels, consonant agility, legato):</strong></label>
            <textarea id="mk-notes" rows="4" placeholder="Explain your diction and vocal technique cues using standard vocal pedagogy terminology..."></textarea>
          </div>
          <div id="mk-summary-wrap" class="submission-receipt" style="display:none;">
            <strong>Assessment 3 Final Submission Sheet (Copy or Download .txt to Turn In):</strong>
            <pre id="mk-summary-text"></pre>
            <div class="rule2-row">
              <button type="button" class="btn btn-outline btn-sm" id="copy-summary-btn">Copy for Submission</button>
              <button type="button" class="btn btn-outline btn-sm" id="dl-summary-btn">Download .txt</button>
            </div>
          </div>
          <div id="step-fb" class="feedback"></div>
          <button type="button" class="btn btn-gold" id="submit-mk-btn" style="margin-top:0.75rem;">Generate Submission Sheet &amp; Finish Module</button>
        `;
      }

      stage.innerHTML = `
        <span class="step-kicker">${step.kicker}</span>
        <h2>${step.title}</h2>
        ${bodyHtml}
        ${renderFooterNav(step)}
      `;

      bindFooterNav();
      bindStepLogic(step);
    }

    function bindStepLogic(step) {
      const fb = document.getElementById("step-fb");

      if (step.kind === "video") {
        document.getElementById("complete-video-btn").addEventListener("click", () => {
          completeCurrent(true);
        });
      } else if (step.kind === "earMirror") {
        const earStatus = document.getElementById("ear-status");
        document.querySelectorAll("#ear-keys .ipa-key").forEach((btn) => {
          btn.addEventListener("click", () => playVowel(btn.getAttribute("data-sym"), earStatus));
        });
        document.getElementById("submit-ear-btn").addEventListener("click", () => {
          const q1 = document.getElementById("ear-q1").value;
          const q2 = document.getElementById("ear-q2").value;
          const chk = document.getElementById("mirror-chk").checked;
          const vowel = document.getElementById("mirror-vowel").value;
          const note = document.getElementById("mirror-note").value.trim();

          if (q1 !== "pure" || q2 !== "drop") {
            fb.className = "feedback warn";
            fb.textContent = "Double-check Part A: Italian [o] holds steady with zero glide, and [a] uses a vertical jaw drop with a forward tongue.";
          } else if (!chk || !vowel || note.length < 15) {
            fb.className = "feedback warn";
            fb.textContent = "Complete Part B: check the mirror practice box, pick your trickiest vowel, and write at least one full sentence describing your physical fix.";
          } else {
            const receipt = `MUSC 552 — Day 1 Submission: Mirror Self-Audit Reflection\nPart A Ear Discrimination Check: 2/2 Correct\nTrickiest Vowel in Mirror: ${vowel} (${VOWELS[vowel].name})\nPhysical Habit & Vocal Fix:\n${note}`;
            document.getElementById("ear-receipt-text").textContent = receipt;
            document.getElementById("ear-receipt-wrap").style.display = "block";
            wireReceiptButtons("ear-copy-btn", "ear-dl-btn", "ear-receipt-text", "Day1_Mirror_Self_Audit.txt");
            fb.className = "feedback ok";
            fb.textContent = "Mirror Self-Audit generated! Copy or download your receipt to submit, then click Next Step.";
            completeCurrent(false);
          }
        });
      } else if (step.kind === "ipaDrill") {
        let qIdx = 0;
        let score = 0;
        const total = step.questions.length;

        const counterEl = document.getElementById("drill-counter");
        const scoreEl = document.getElementById("drill-score");
        const promptCard = document.getElementById("drill-prompt-card");
        const deckBtns = Array.from(document.querySelectorAll("#drill-deck .ipa-deck-btn"));
        const fbBox = document.getElementById("drill-feedback");
        const ctrlBox = document.getElementById("drill-controls");

        function loadDrillQuestion() {
          const q = step.questions[qIdx];
          counterEl.textContent = `Question ${qIdx + 1} of ${total}`;
          scoreEl.textContent = `Score: ${score} / ${total}`;
          promptCard.innerHTML = `
            <div class="drill-word">${q.wordHtml}</div>
            <p class="drill-question">${q.question}</p>
          `;
          fbBox.style.display = "none";
          fbBox.innerHTML = "";
          ctrlBox.style.display = "none";
          ctrlBox.innerHTML = "";
          deckBtns.forEach((b) => {
            b.disabled = false;
            b.classList.remove("is-correct", "is-wrong");
          });
        }

        function finishDrill() {
          const passed = score >= step.minCorrect;
          const pct = Math.round((score / total) * 100);
          promptCard.innerHTML = `
            <div class="drill-word" style="font-size:1.5rem;">${passed ? "Drill Complete ✓" : "Keep Practicing"}</div>
            <p class="drill-question">You scored <strong>${score} / ${total} (${pct}%)</strong>. ${
            passed
              ? "Great work—the next step is now unlocked!"
              : `You need at least ${step.minCorrect}/${total} to unlock the next step.`
          }</p>
          `;
          deckBtns.forEach((b) => {
            b.disabled = true;
            b.classList.remove("is-correct", "is-wrong");
          });
          fbBox.style.display = "none";
          ctrlBox.style.display = "block";
          ctrlBox.innerHTML = `<button type="button" class="btn btn-outline btn-sm" id="drill-retry-btn">Practice Again (Restart Drill)</button>`;
          document.getElementById("drill-retry-btn").addEventListener("click", () => {
            qIdx = 0;
            score = 0;
            loadDrillQuestion();
          });
          if (passed) {
            completeCurrent(false);
          }
        }

        deckBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            const picked = btn.getAttribute("data-sym");
            const q = step.questions[qIdx];
            playVowel(picked, null);

            deckBtns.forEach((b) => {
              b.disabled = true;
              if (b.getAttribute("data-sym") === q.expected) {
                b.classList.add("is-correct");
              }
            });

            if (picked === q.expected) {
              score++;
              scoreEl.textContent = `Score: ${score} / ${total}`;
              fbBox.className = "feedback-banner ok";
              fbBox.innerHTML = `<strong>✓ Right on!</strong> ${q.okFeedback}`;
            } else {
              btn.classList.add("is-wrong");
              fbBox.className = "feedback-banner wrong";
              fbBox.innerHTML = `<strong>Not quite (you picked ${picked}).</strong> ${q.wrongFeedback}`;
            }
            fbBox.style.display = "block";

            const isLast = qIdx === total - 1;
            ctrlBox.style.display = "block";
            ctrlBox.innerHTML = `<button type="button" class="btn btn-gold" id="drill-next-q">${
              isLast ? "See Drill Results &rarr;" : "Next Question &rarr;"
            }</button>`;
            document.getElementById("drill-next-q").addEventListener("click", () => {
              if (isLast) {
                finishDrill();
              } else {
                qIdx++;
                loadDrillQuestion();
              }
            });
          });
        });

        loadDrillQuestion();
      } else if (step.kind === "audioMatch") {
        function shuffle(arr) {
          const copy = arr.slice();
          for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
          }
          return copy;
        }

        let clips = shuffle(SEVEN_VOWELS);
        let assignments = new Array(7).fill(null);
        let selectedClipIdx = 0;
        let graded = false;
        let partAPassed = false;
        let partAScore = 0;

        const progEl = document.getElementById("match-progress");
        const statusEl = document.getElementById("match-status");
        const bankBtns = Array.from(document.querySelectorAll("#match-bank .ipa-deck-btn"));
        const listEl = document.getElementById("match-list");
        const summaryEl = document.getElementById("match-summary");
        const submitBtn = document.getElementById("submit-match-btn");
        const clearBtn = document.getElementById("clear-match-btn");

        function renderMatchUI() {
          const filledCount = assignments.filter(Boolean).length;
          progEl.textContent = graded
            ? `Graded: ${clips.filter((sym, i) => assignments[i] === sym).length} / 7 Correct`
            : `Matched: ${filledCount} / 7`;

          bankBtns.forEach((btn) => {
            const sym = btn.getAttribute("data-sym");
            const used = assignments.includes(sym);
            btn.classList.toggle("is-used", used && !graded);
            btn.disabled = graded;
          });

          listEl.innerHTML = clips
            .map((expectedSym, i) => {
              const picked = assignments[i];
              const isSel = !graded && i === selectedClipIdx;
              let stateCls = isSel ? " is-selected" : "";
              let fbHtml = "";

              if (graded) {
                const ok = picked === expectedSym;
                const info = VOWELS[expectedSym];
                stateCls = ok ? " is-correct" : " is-wrong";
                fbHtml = ok
                  ? `<div class="match-card-fb"><strong>✓ Correct (${expectedSym}):</strong> ${info.name}. ${info.tip}</div>`
                  : `<div class="match-card-fb"><strong>✗ You picked ${picked} — Actual: ${expectedSym}</strong> (${info.name}). ${info.tip}</div>`;
              }

              return `
                <div class="match-card${stateCls}" data-cidx="${i}">
                  <div class="match-card-top">
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                      <button type="button" class="btn btn-sm ${isSel ? "btn-gold" : ""}" data-play-cidx="${i}">&#9654; Play</button>
                      <span class="match-clip-label">Sound Clip ${i + 1}</span>
                    </div>
                    <span class="match-slot-badge ${picked ? "filled" : ""}">${picked || "?"}</span>
                  </div>
                  ${fbHtml}
                </div>
              `;
            })
            .join("");

          listEl.querySelectorAll(".match-card").forEach((card) => {
            card.addEventListener("click", (e) => {
              const idx = Number(card.getAttribute("data-cidx"));
              const isPlayClick = e.target.closest("[data-play-cidx]");
              if (!graded) {
                selectedClipIdx = idx;
                renderMatchUI();
              }
              playVowel(clips[idx], statusEl, `Playing Sound Clip ${idx + 1}...`);
              if (isPlayClick) e.stopPropagation();
            });
          });
        }

        bankBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            if (graded) return;
            const sym = btn.getAttribute("data-sym");
            const prevIdx = assignments.indexOf(sym);
            if (prevIdx !== -1 && prevIdx !== selectedClipIdx) {
              assignments[prevIdx] = null;
            }
            assignments[selectedClipIdx] = sym;
            statusEl.textContent = `Assigned ${sym} to Sound Clip ${selectedClipIdx + 1}`;
            const nextEmpty = assignments.findIndex((val, idx) => !val && idx > selectedClipIdx);
            const anyEmpty = nextEmpty !== -1 ? nextEmpty : assignments.findIndex((val) => !val);
            if (anyEmpty !== -1) selectedClipIdx = anyEmpty;
            renderMatchUI();
          });
        });

        submitBtn.addEventListener("click", () => {
          if (graded) {
            clips = shuffle(SEVEN_VOWELS);
            assignments = new Array(7).fill(null);
            selectedClipIdx = 0;
            graded = false;
            summaryEl.style.display = "none";
            submitBtn.textContent = "Check 7-Part Audio Match";
            clearBtn.style.display = "inline-flex";
            statusEl.textContent = "Clips reshuffled — select a Sound Clip to listen";
            renderMatchUI();
            return;
          }

          const missing = assignments.filter((v) => !v).length;
          if (missing > 0) {
            summaryEl.style.display = "block";
            summaryEl.className = "feedback-banner wrong";
            summaryEl.innerHTML = `<strong>Almost there!</strong> Match all 7 sound clips before checking (${missing} left).`;
            return;
          }

          graded = true;
          partAScore = clips.filter((sym, i) => assignments[i] === sym).length;
          const pct = Math.round((partAScore / 7) * 100);
          partAPassed = partAScore >= step.minCorrect;

          summaryEl.style.display = "block";
          summaryEl.className = partAPassed ? "feedback-banner ok" : "feedback-banner wrong";
          summaryEl.innerHTML = partAPassed
            ? `<strong>Part A Passed ✓ — Score: ${partAScore} / 7 (${pct}%)!</strong> Now complete Part B below to finalize Assessment 1 and unlock Day 2.`
            : `<strong>Part A Score: ${partAScore} / 7 (${pct}%).</strong> You need at least ${step.minCorrect} / 7 (≥85%). Replay missed clips and click <strong>Retake Audio Match</strong>.`;

          submitBtn.textContent = "Retake Audio Match (Reshuffle)";
          clearBtn.style.display = "none";
          statusEl.textContent = "Tap Play on any clip to review its pure vowel sound";
          renderMatchUI();
        });

        clearBtn.addEventListener("click", () => {
          if (graded) return;
          assignments = new Array(7).fill(null);
          selectedClipIdx = 0;
          summaryEl.style.display = "none";
          statusEl.textContent = "Selections cleared — select a Sound Clip to listen";
          renderMatchUI();
        });

        document.getElementById("finalize-a1-btn").addEventListener("click", () => {
          const a1fb = document.getElementById("a1-fb");
          const d1 = document.getElementById("df-1").value.trim();
          const d2 = document.getElementById("df-2").value.trim();
          const d3 = document.getElementById("df-3").value.trim();

          if (!partAPassed) {
            a1fb.className = "feedback warn";
            a1fb.textContent = "Pass Part A (≥6/7 on the 7-Part Audio-to-IPA Matching Quiz) first.";
          } else if (d1.length < 10 || d2.length < 10 || d3.length < 10) {
            a1fb.className = "feedback warn";
            a1fb.textContent = "Write a clear 1-sentence diphthong-fix explanation for all 3 words in Part B.";
          } else {
            const receipt = `MUSC 552 — Assessment 1: Audio-to-IPA Matching & Diphthong-Fix Transfer\nPart A Audio Matching Score: ${partAScore} / 7 (${Math.round((partAScore / 7) * 100)}%)\n\nPart B Diphthong-Fix Explanations:\n1. caro (final 'o'): ${d1}\n2. credimi (stressed 'e'): ${d2}\n3. tu ('u'): ${d3}`;
            document.getElementById("a1-receipt-text").textContent = receipt;
            document.getElementById("a1-receipt-wrap").style.display = "block";
            wireReceiptButtons("a1-copy-btn", "a1-dl-btn", "a1-receipt-text", "Assessment1_IPA_Transfer.txt");
            a1fb.className = "feedback ok";
            a1fb.textContent = "Assessment 1 finalized! Copy or download your sheet to submit, and click Next Step to begin Day 2.";
            completeCurrent(false);
          }
        });

        renderMatchUI();
      } else if (step.kind === "vocalCoach") {
        document.getElementById("submit-vc-btn").addEventListener("click", () => {
          let missing = false;
          let wrong = 0;
          step.cases.forEach((c, i) => {
            const val = document.getElementById(`vc-${i}`).value;
            if (!val) missing = true;
            else if (val !== c.expected) wrong++;
          });
          const cue = document.getElementById("vc-cue").value.trim();
          const chk = document.getElementById("vc-audio-chk").checked;
          const link = document.getElementById("vc-audio-link").value.trim();
          if (missing) {
            fb.className = "feedback warn";
            fb.textContent = "Select a vocal fix for all 4 rehearsal cases in Part A.";
          } else if (wrong > 0) {
            fb.className = "feedback warn";
            fb.textContent = `${wrong} case fix(es) need another look—aim for balanced onsets, agile tongue tip, lingered double [ʃː], and continuous airflow.`;
          } else if (cue.length < 10 || !chk || link.length < 3) {
            fb.className = "feedback warn";
            fb.textContent = "Complete Part B: write your coaching cue, check the 30s spoken-rhythm box, and log your audio link or LMS submission.";
          } else {
            fb.className = "feedback ok";
            fb.textContent = "All 4 coaching cases solved and Spoken-Rhythm submission logged! Click Next Step to continue.";
            completeCurrent(false);
          }
        });
      } else if (step.kind === "breath") {
        document.querySelectorAll(".breath-slot").forEach((btn) => {
          btn.addEventListener("click", () => {
            btn.classList.toggle("selected");
            btn.textContent = btn.classList.contains("selected") ? "," : "+";
          });
        });
        document.getElementById("submit-breath-btn").addEventListener("click", () => {
          const chosen = Array.from(document.querySelectorAll(".breath-slot.selected")).map((b) =>
            Number(b.getAttribute("data-slot"))
          );
          const breathOk =
            chosen.length === step.validSlots.length &&
            step.validSlots.every((v) => chosen.includes(v));
          const el1 = document.getElementById("el-1").value;
          const el2 = document.getElementById("el-2").value;

          if (!breathOk) {
            fb.className = "feedback warn";
            fb.textContent = "Part A: Place exactly 2 breath marks at the natural punctuation points (after 'ben,' and after 'almen,').";
          } else if (el1 !== "mjal" || el2 !== "elide") {
            fb.className = "feedback warn";
            fb.textContent = "Part B: Italian elisions glide smoothly across the word boundary on one note with zero glottal break or mid-word breath.";
          } else {
            fb.className = "feedback ok";
            fb.textContent = "Exact breath placement and elision analysis! Assessment 2 is now unlocked.";
            completeCurrent(false);
          }
        });
      } else if (step.kind === "performance") {
        document.getElementById("submit-perf-btn").addEventListener("click", () => {
          const s1 = document.getElementById("sr-1").value;
          const s2 = document.getElementById("sr-2").value;
          const s3 = document.getElementById("sr-3").value;
          const s4 = document.getElementById("sr-4").value;
          const goal = document.getElementById("perf-goal").value.trim();
          const c1 = document.getElementById("perf-c1").checked;
          const c2 = document.getElementById("perf-c2").checked;
          const link = document.getElementById("perf-link").value.trim();

          if (!s1 || !s2 || !s3 || !s4 || goal.length < 10) {
            fb.className = "feedback warn";
            fb.textContent = "Rate yourself (1–4) on all 4 rubric criteria and write one specific revision goal.";
          } else if (!c1 || !c2 || link.length < 3) {
            fb.className = "feedback warn";
            fb.textContent = "Check both preparation boxes and enter your recording link or 'In-Class Performance'.";
          } else {
            const total = Number(s1) + Number(s2) + Number(s3) + Number(s4);
            const receipt = `MUSC 552 — Assessment 2: Short Vocal Phrase Performance Scorecard\nAnchor Piece: Caro mio ben (mm. 5–13)\nSubmission Link / Format: ${link}\n\nStudent Self-Assessment (Total: ${total}/16):\n- Vowel Purity: ${s1}/4\n- Consonant Agility: ${s2}/4\n- Legato & Breath: ${s3}/4\n- Pitch & Rhythm: ${s4}/4\n\nConcrete Revision Goal:\n${goal}`;
            document.getElementById("perf-receipt-text").textContent = receipt;
            document.getElementById("perf-receipt-wrap").style.display = "block";
            wireReceiptButtons("perf-copy-btn", "perf-dl-btn", "perf-receipt-text", "Assessment2_Performance_Scorecard.txt");
            fb.className = "feedback ok";
            fb.textContent = "Performance & Self-Assessment logged! Day 3 is now unlocked.";
            completeCurrent(false);
          }
        });
      } else if (step.kind === "runThrough") {
        const startBtn = document.getElementById("timer-start-btn");
        const disp = document.getElementById("timer-display");
        startBtn.addEventListener("click", () => {
          if (timerInterval) clearInterval(timerInterval);
          let secs = 60;
          disp.textContent = "01:00";
          timerInterval = setInterval(() => {
            secs--;
            const m = String(Math.floor(secs / 60)).padStart(2, "0");
            const s = String(secs % 60).padStart(2, "0");
            disp.textContent = `${m}:${s}`;
            if (secs <= 0) {
              clearInterval(timerInterval);
              timerInterval = null;
              disp.textContent = "Done!";
            }
          }, 1000);
        });
        document.getElementById("submit-rt-btn").addEventListener("click", () => {
          const ok =
            document.getElementById("rt-1").checked &&
            document.getElementById("rt-2").checked &&
            document.getElementById("rt-3").checked;
          const note = document.getElementById("rt-note").value.trim();
          if (!ok || note.length < 10) {
            fb.className = "feedback warn";
            fb.textContent = "Complete all 3 rehearsal stages and log which measure or syllable improved the most.";
          } else {
            fb.className = "feedback ok";
            fb.textContent = "3-Stage Rehearsal Lab complete! Assessment 3 is now unlocked.";
            completeCurrent(false);
          }
        });
      } else if (step.kind === "markup") {
        document.getElementById("submit-mk-btn").addEventListener("click", () => {
          const ipa1 = document.getElementById("mk-ipa1").value.trim();
          const ipa2 = document.getElementById("mk-ipa2").value.trim();
          const breaths = document.getElementById("mk-breaths").value.trim();
          const notes = document.getElementById("mk-notes").value.trim();
          if (ipa1.length < 8 || ipa2.length < 8 || breaths.length < 10 || notes.length < 20) {
            fb.className = "feedback warn";
            fb.textContent = "Fill in both IPA transcription lines, your breath/elision decisions, and your vocal pedagogy annotations.";
          } else {
            const summary = `MUSC 552 — Assessment 3: Annotated Diction & IPA Score Markup\nAnchor Piece: Caro mio ben (Giuseppe Giordani, Key of C, mm. 5–13)\n\n1. Phrase 1 IPA (Caro mio ben, credimi almen):\n${ipa1}\n\n2. Phrase 2 IPA (senza di te languisce il cor):\n${ipa2}\n\n3. Breath Marks & Elision Decisions:\n${breaths}\n\n4. Vocal Pedagogy Annotations:\n${notes}`;
            document.getElementById("mk-summary-text").textContent = summary;
            document.getElementById("mk-summary-wrap").style.display = "block";
            wireReceiptButtons("copy-summary-btn", "dl-summary-btn", "mk-summary-text", "Assessment3_Annotated_IPA_Markup.txt");
            fb.className = "feedback ok";
            fb.textContent = "Module Complete! Copy or download your Assessment 3 sheet to submit to your instructor.";
            completeCurrent(false);
          }
        });
      }
    }

    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(STATE_KEY);
        doneSet = new Set();
        currentIdx = 0;
        render();
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSoundboard();
    initAssessmentsPage();
    initFocusMode();
  });
})();
