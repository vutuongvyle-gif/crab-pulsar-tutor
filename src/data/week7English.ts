import type { Lesson } from "@/types/curriculum";

/**
 * Week 7 English lesson rebuilt on Oxford English Grammar Course: Advanced (private family copy,
 * never committed), matched in docs/english-ingestion/match-report.md. Explanations, examples and
 * exercises are original, written in the book's exercise styles and pitched at Year 7.
 * English only: no Vietnamese fields or video.
 *
 * - Monday (w7-mon-pronoun-agreement):
 *   - Section 9 personal pronouns (book pp. 134-135, PDF pp. 146-147)
 *   - Section 9 reflexive pronouns (book pp. 136-137, PDF pp. 148-149)
 *   - Section 9 singular "they" (book p. 139, PDF p. 151)
 *   - Part 2 pronoun problems / ambiguous reference (book p. 253, PDF p. 265)
 *
 * Concept check follows the Khan Academy video (j9kIACViG60, checked 2026-12-27).
 */

type EnglishStandard = Pick<
  Lesson,
  | "learningIntentions"
  | "video"
  | "requireSimulator"
  | "virtualLab"
  | "teacherResources"
  | "visualModel"
  | "conceptCheck"
  | "practice"
>;

export const W7_MON_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Identify the antecedent of a pronoun and match it in number, person, and case (subject vs. object).",
    "Use reflexive pronouns (myself, himself, themselves) only when the subject and object are the same person or thing.",
    "Use singular 'they/their/them' smoothly with indefinite antecedents (everyone, somebody, anyone).",
    "Spot and rewrite ambiguous or vague pronoun references so only one meaning is possible.",
  ],
  // Khan Academy, verified 2026-12-27: 4:07 (247 s), 580K views on watch page, oEmbed HTTP 200.
  video: {
    title: "Pronoun-antecedent agreement (Khan Academy)",
    videoUrlEn: "j9kIACViG60",
    videoUrlVi: "",
    durationMinutes: 4,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/pronoun-agreement.html",
    missions: [
      {
        id: "w7-mon-sim-1",
        task: "In Part 1, solve at least 5 sentences including one compound-object check (Maia and me / Coach Wiremu or me) and one singular 'they' sentence.",
        expected: "Compound objects drop the other person to test: 'pass to me', 'email me'. 'Everyone' takes singular 'their'; 'somebody' takes 'them'.",
      },
      {
        id: "w7-mon-sim-2",
        task: "In Part 1, notice when a reflexive pronoun ('himself', 'ourselves') is right versus when an object pronoun ('me') is right.",
        expected: "Use a reflexive pronoun only when the subject and object are the same person or group ('Tama taught himself', 'My sister and I cooked dinner ourselves').",
      },
      {
        id: "w7-mon-sim-3",
        task: "In Part 2 (Ambiguity Detective), fix at least 3 ambiguous sentences and note why each original pronoun was confusing.",
        expected: "Repeating the noun ('Maia looked relieved', 'wash the lunchbox'), using direct speech, or naming the real subject ('The library rules state...') removes the ambiguity.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Khan Academy",
      title: "Pronoun-antecedent agreement | Syntax | Khan Academy",
      url: "https://www.youtube.com/watch?v=j9kIACViG60",
      note:
        "Primary lesson video. Checked 2026-12-27: 4:07 (247 s), ~580K views on watch page, oEmbed 200 (embeddable). David and Beth define antecedent as 'the thing that came before', show gender agreement ('Jillian rode her bike; she bought some garlic and a spoon'), and show number agreement by expanding one monkey ('it') to four monkeys ('The monkeys threw snowballs, but they had crummy aim'), noting 'they' is plural and removes gender distinction.",
    },
    {
      platform: "YouTube · Khan Academy",
      title: "Reflexive pronouns | The parts of speech | Grammar | Khan Academy",
      url: "https://www.youtube.com/watch?v=Zoh8XpfcF-c",
      note:
        "Extra video for Oxford S9 pp. 136-137 (reflexives). Checked 2026-12-27: ~567K views on watch page, oEmbed 200. Covers subject = object rule and David's 'sub it out' check ('You can talk to Vidya or me', not 'myself').",
    },
  ],
  visualModel: {
    description:
      "1. Personal pronouns (Oxford S9, pp. 134-135): A pronoun stands in for an antecedent and must agree in number (singular vs. plural) and case. Use subject pronouns (I, he, she, we, they) for the doer, and object pronouns (me, him, her, us, them) for the receiver. In a pair ('Aroha and me'), drop the other name to check.\n2. Reflexive pronouns (Oxford S9, pp. 136-137): Use myself, yourself, himself, herself, itself, ourselves, yourselves, themselves ONLY when the subject and object are the same ('Tama taught himself'). Never use 'myself' just to sound polite ('Email Coach or me', not 'myself').\n3. Singular 'they' (Oxford S9, p. 139): After indefinite singular words like everyone, somebody, or anyone when gender is unknown, modern English uses they / them / their ('Everyone must bring their own raincoat').\n4. Clear reference (Oxford P2, p. 253): If a pronoun could point to two nouns ('Maia texted Zara when she arrived'), name the person directly or rewrite the sentence.",
    glossary: [
      { en: "antecedent", vi: "", note: "the noun or noun phrase that comes before a pronoun and that the pronoun stands in for" },
      { en: "personal pronoun", vi: "", note: "replaces a person or thing: subject (I, he, she, it, we, they) or object (me, him, her, it, us, them)" },
      { en: "reflexive pronoun", vi: "", note: "ends in -self/-selves (myself, himself, themselves); used when subject and object are the same" },
      { en: "singular they", vi: "", note: "using they/them/their for one person whose gender is unknown, e.g. 'Someone left their bag'" },
      { en: "ambiguous reference", vi: "", note: "when a pronoun could refer to more than one antecedent in the sentence" },
      { en: "vague pronoun", vi: "", note: "a pronoun like 'they' or 'it' with no clear noun antecedent at all" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w7-mon-pronoun-agreement-mc-1",
        prompt: "In the Khan Academy video, how do David and Beth define an 'antecedent'?",
        options: [
          "The word that came before — the noun a pronoun stands in for",
          "The verb that follows a pronoun",
          "Any word that ends in -self or -selves",
          "A describing word placed before a noun",
        ],
        correctIndex: 0,
        explanation: "David explains that an antecedent is 'the thing that came before': the earlier noun that the pronoun refers back to.",
        hint: "Think about the prefix 'ante-' (before), which David mentions at the start of the video.",
        teacherNote: "Choosing 'verb' confuses pronoun-antecedent agreement with subject-verb agreement.",
      },
      {
        id: "w7-mon-pronoun-agreement-mc-2",
        prompt: "In the video's example 'Jillian rode her bike; she bought some garlic and a spoon', what happens if you replace 'she' with 'he'?",
        options: [
          "The pronoun no longer agrees with Jillian, so it sounds like a different person bought the garlic",
          "The sentence becomes plural",
          "The verb 'bought' becomes grammatically wrong",
          "Nothing changes in meaning",
        ],
        correctIndex: 0,
        explanation: "Pronouns must agree with their antecedent in gender when relevant; switching 'she' to 'he' breaks the link back to Jillian.",
        hint: "Who would the reader think bought the garlic if the sentence suddenly said 'he'?",
        teacherNote: "Shows whether the student understands why agreement matters for meaning, not just as a rule.",
      },
      {
        id: "w7-mon-pronoun-agreement-mc-3",
        prompt: "When David changes one snowball-throwing monkey into four monkeys, why does Beth say you cannot use 'it' anymore?",
        options: [
          "Because 'four monkeys' is plural, so you must switch to the plural pronoun 'they'",
          "Because 'it' can never refer to animals",
          "Because 'monkeys' is a proper noun",
          "Because 'it' is only used at the start of a sentence",
        ],
        correctIndex: 0,
        explanation: "One monkey takes singular 'it', but four monkeys is plural, so number agreement requires the plural pronoun 'they': 'The monkeys threw snowballs, but they had crummy aim.'",
        hint: "Count how many monkeys are on screen when Beth stops David.",
        teacherNote: "Selecting 'it can never refer to animals' misses that David did use 'it' for a single monkey.",
      },
      {
        id: "w7-mon-pronoun-agreement-mc-4",
        prompt: "True or False: In the video, David says you can only use 'they' for the four monkeys if you know whether the monkeys are male or female.",
        options: [
          "False — David explains that 'they' is plural and removes any gender distinction",
          "True — 'they' is only for groups of males",
          "True — you must write 'he or she' for plural animals",
          "False — 'they' is only used for objects, not animals",
        ],
        correctIndex: 0,
        explanation: "Beth notes we do not know if the monkeys are 'he's or she's', and David adds that 'they' eliminates any gender distinction.",
        hint: "Listen to what David and Beth say right after choosing 'they' for the four monkeys.",
        teacherNote: "Confirms the student watched through the 3:10-3:30 explanation.",
      },
    ],
    openChecks: [
      {
        id: "w7-mon-pronoun-agreement-oc-1",
        question:
          "Use David and Beth's number-agreement rule to fix this sentence and explain your change in one sentence: \"The two kea landed on the car roof, and it pecked at the rubber.\"",
        answer:
          "\"The two kea landed on the car roof, and they pecked at the rubber.\" The antecedent 'the two kea' is plural, so the pronoun must be plural 'they' instead of singular 'it'.",
        insight: "Always trace every pronoun back to its exact antecedent and check singular vs. plural.",
        freeText: true,
        teacherNote: "Check that the student both replaces 'it' with 'they' and names 'the two kea' as the plural antecedent.",
      },
    ],
    flashcards: [
      { id: "w7-mon-pronoun-agreement-fc-1", front: "Antecedent", back: "The noun a pronoun refers back to ('the thing that came before')." },
      { id: "w7-mon-pronoun-agreement-fc-2", front: "Subject vs. object check", back: "In 'Maia and me', drop 'Maia and': 'Pass the ball to me' (object), 'I passed the ball' (subject)." },
      { id: "w7-mon-pronoun-agreement-fc-3", front: "Reflexive pronoun rule", back: "Use -self/-selves only when subject and object are the same person/thing (e.g. 'Tama taught himself')." },
      { id: "w7-mon-pronoun-agreement-fc-4", front: "Singular 'they'", back: "Use they/them/their for an unspecified singular person: 'Everyone forgot their hat.'" },
      { id: "w7-mon-pronoun-agreement-fc-5", front: "Fixing ambiguous pronouns", back: "Name the exact person/object, use direct speech, or rewrite so only one antecedent is possible." },
    ],
  },
  practice: {
    kind: "textbook",
    textbookName: "Oxford English Grammar Course: Advanced",
    pageNumber: 134,
    exerciseNumber: "S9 pp. 134-137, 139 & P2 p. 253 (PDF pp. 146-149, 151, 265)",
    description:
      "Original Year 7 practice aligned to Oxford English Grammar Course: Advanced — Section 9 personal pronouns (pp. 134-135), reflexives (pp. 136-137), singular 'they' (p. 139), and Part 2 pronoun problems (p. 253). For extra printable paper practice from your copy of the book, print book pages 134-137, 139, and 253 (PDF pages 146-149, 151, and 265).",
    items: [
      // --- Foundation & Personal Pronouns (Oxford S9, pp. 134-135) ---
      {
        id: "w7-mon-pq-1",
        prompt: "What is the antecedent of 'them' in: \"Niko borrowed three library books and returned them on Friday.\"?",
        options: ["three library books", "Niko", "Friday", "returned"],
        correctIndex: 0,
        explanation: "'Them' is plural and refers back to 'three library books', the things Niko returned.",
        hint: "Ask: what did Niko return on Friday?",
        wrongAnswerNote: "Choosing 'Niko' or 'Friday' picks a singular noun instead of the plural noun 'three library books'.",
      },
      {
        id: "w7-mon-pq-2",
        prompt: "Choose the correct pronoun: \"The science kit was missing a battery, so we replaced ___ before the experiment.\"",
        options: ["it", "them", "they", "itself"],
        correctIndex: 0,
        explanation: "'A battery' is singular and is the object of 'replaced', so use 'it'.",
        hint: "How many batteries were missing?",
        wrongAnswerNote: "'Them' and 'they' are plural, and 'itself' is reflexive (we and the battery are not the same).",
      },
      {
        id: "w7-mon-pq-3",
        prompt: "Choose the correct form (Oxford S9 personal pronoun case): \"The teacher asked Liam and ___ to set up the projector.\"",
        options: ["me", "I", "myself", "we"],
        correctIndex: 0,
        explanation: "Drop 'Liam and': you say 'The teacher asked me', not 'asked I' or 'asked myself'.",
        hint: "Temporarily remove 'Liam and' from the sentence and read it aloud.",
        wrongAnswerNote: "Many people over-correct 'Liam and me' to 'Liam and I', but after a verb ('asked') you need the object pronoun 'me'.",
      },
      {
        id: "w7-mon-pq-4",
        prompt: "Which sentence uses subject pronouns correctly?",
        options: [
          "Aroha and I are building the model bridge.",
          "Aroha and me are building the model bridge.",
          "Me and Aroha are building the model bridge.",
          "Aroha and myself are building the model bridge.",
        ],
        correctIndex: 0,
        explanation: "Drop 'Aroha and': 'I am building...' uses the subject pronoun 'I', so 'Aroha and I' is standard.",
        hint: "Who is doing the action of 'are building' — subject or object?",
        wrongAnswerNote: "'Me' is an object pronoun and 'myself' cannot act as the subject of a sentence.",
      },
      // --- Reflexive Pronouns (Oxford S9, pp. 136-137) ---
      {
        id: "w7-mon-pq-5",
        prompt: "Complete the sentence: \"After falling off the skateboard, Leo checked ___ for scrapes.\"",
        options: ["himself", "him", "hisself", "themselves"],
        correctIndex: 0,
        explanation: "Leo is both the subject (checker) and the object (person checked), so use the reflexive pronoun 'himself'.",
        hint: "Is Leo checking another boy, or checking Leo?",
        wrongAnswerNote: "'Him' would mean Leo checked a different boy; 'hisself' is not a standard English word.",
      },
      {
        id: "w7-mon-pq-6",
        prompt: "Correct or not? Choose the ONE sentence that uses a reflexive pronoun correctly.",
        options: [
          "We painted the stage backdrop ourselves.",
          "Please send the photo to Hannah or myself.",
          "My brother and myself walked to the dairy.",
          "The players congratulated himself after the match.",
        ],
        correctIndex: 0,
        explanation: "In 'We painted... ourselves', 'we' and 'ourselves' match in person and number. 'Myself' cannot replace 'me' or 'I', and plural 'players' needs 'themselves'.",
        hint: "Check that the -self/-selves word matches the subject in number and is not replacing a plain 'I' or 'me'.",
        wrongAnswerNote: "Using 'myself' in 'to Hannah or myself' or 'My brother and myself' is a very common error — use 'me' or 'I' instead.",
      },
      {
        id: "w7-mon-pq-7",
        prompt: "Choose the right pronoun: \"The automatic door locks ___ ten seconds after you walk through.\"",
        options: ["itself", "it", "themselves", "himself"],
        correctIndex: 0,
        explanation: "The door performs the locking action on the same door, so singular inanimate 'itself' is needed.",
        hint: "The subject ('the automatic door') and the object are the same singular thing.",
        wrongAnswerNote: "'It' would suggest the door locks some other object; 'themselves' is plural.",
      },
      // --- Singular 'they' & Indefinite/Collective Antecedents (Oxford S9, p. 139) ---
      {
        id: "w7-mon-pq-8",
        prompt: "Complete with natural modern English (Oxford S9 singular 'they'): \"Someone left ___ wet umbrella by the classroom door.\"",
        options: ["their", "his", "its", "they"],
        correctIndex: 0,
        explanation: "When the gender of 'someone' is unknown, singular 'their' is natural, inclusive, and standard.",
        hint: "We do not know who owns the umbrella, and we need a possessive word before 'wet umbrella'.",
        wrongAnswerNote: "'His' assumes the owner is male; 'its' is for objects, not people; 'they' is not possessive.",
      },
      {
        id: "w7-mon-pq-9",
        prompt: "Complete: \"If anyone finishes the worksheet early, ask ___ to check the extension puzzle.\"",
        options: ["them", "they", "it", "themselves"],
        correctIndex: 0,
        explanation: "'Anyone' refers to an unspecified person in object position after 'ask', so singular 'them' is the right form.",
        hint: "After the verb 'ask', do you need a subject pronoun or an object pronoun?",
        wrongAnswerNote: "'They' is a subject form; 'themselves' is wrong because the subject ('you', implied) is not the same as 'anyone'.",
      },
      {
        id: "w7-mon-pq-10",
        prompt: "Choose the best agreement when the group acts as one single unit: \"The Year 7 chess team celebrated ___ first regional win.\"",
        options: ["its", "it's", "his", "them"],
        correctIndex: 0,
        explanation: "'The Year 7 chess team' is treated here as one single unit, so the possessive pronoun 'its' (no apostrophe) agrees with it.",
        hint: "Watch out for the apostrophe trap: 'it's' means 'it is'.",
        wrongAnswerNote: "'It's' is a contraction for 'it is', never a possessive pronoun.",
      },
      // --- Ambiguous & Vague Pronoun Reference (Oxford P2, p. 253) ---
      {
        id: "w7-mon-pq-11",
        prompt: "Why is this sentence ambiguous? \"When Ben waved to Noah, he dropped his notebook.\"",
        options: [
          "'He' and 'his' could refer to either Ben or Noah",
          "'Notebook' should be plural",
          "The verb 'dropped' is in the wrong tense",
          "It is missing a reflexive pronoun",
        ],
        correctIndex: 0,
        explanation: "Both 'Ben' and 'Noah' are singular male antecedents, so the reader cannot tell who dropped whose notebook.",
        hint: "Count how many people in the sentence could match 'he'.",
        wrongAnswerNote: "The grammar of the tense and noun number is fine; the problem is two competing antecedents.",
      },
      {
        id: "w7-mon-pq-12",
        prompt: "Which rewrite best fixes the vague pronoun in: \"On the weather app, they predict heavy rain for Auckland tonight.\"?",
        options: [
          "The weather app predicts heavy rain for Auckland tonight.",
          "On the weather app, it predict heavy rain for Auckland tonight.",
          "On the weather app, themselves predict heavy rain for Auckland tonight.",
          "On the weather app, he predicts heavy rain for Auckland tonight.",
        ],
        correctIndex: 0,
        explanation: "In the original sentence, 'they' has no plural noun antecedent. Making 'The weather app' the subject removes the vague pronoun.",
        hint: "Look for a plural noun before 'they' in the original sentence — there isn't one!",
        wrongAnswerNote: "Changing 'they' to 'it' without fixing the verb ('it predict') creates a subject-verb error; 'he' and 'themselves' have no antecedent.",
      },
      // --- Open rewrite challenge ---
      {
        id: "w7-mon-pq-13",
        prompt: "Rewrite this ambiguous sentence so the meaning is 100% clear: \"When the coach spoke to Maya, she looked worried.\"",
        multiline: true,
        placeholder: "Write one clear sentence naming who looked worried...",
      },
    ],
  },
};

// ---------------------------------------------------------------------------------------------
// Tuesday: Writing a Strong Conclusion
// ---------------------------------------------------------------------------------------------

export const W7_TUE_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Restate the essay thesis in fresh words rather than copying the introduction word for word.",
    "Synthesise the body paragraphs' main points to show how they connect, without adding brand-new evidence.",
    "End with a memorable closing thought that shows why the argument matters.",
    "Use sharp summing-up discourse markers (Overall, Ultimately, Therefore, Above all) with accurate commas instead of generic clichés.",
  ],
  // Scribbr, verified 2026-12-27: 3:50 (230 s), ~745K views on watch page, oEmbed HTTP 200.
  video: {
    title: "How to Write a Strong Essay Conclusion (Scribbr)",
    videoUrlEn: "2UElC_YZ0Eo",
    videoUrlVi: "",
    durationMinutes: 4,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/conclusion-builder.html",
    missions: [
      {
        id: "w7-tue-sim-1",
        task: "In Part 1, assemble a complete 3-move conclusion for at least two essay topics (Restate Thesis, Synthesise Main Points, Show Why It Matters).",
        expected: "Each finished preview avoids word-for-word thesis copying, mechanical listing, new evidence, and flat sign-offs.",
      },
      {
        id: "w7-tue-sim-2",
        task: "In Part 1, intentionally test one wrong option in Move 2 or Move 3 and note why it weakens the conclusion.",
        expected: "Common traps: adding brand-new evidence in the conclusion, listing points mechanically, or undermining your own stance.",
      },
      {
        id: "w7-tue-sim-3",
        task: "In Part 2 (Discourse Marker & Cliché Doctor), fix at least 3 weak conclusion sentences and notice where the comma goes after opening markers.",
        expected: "Markers like 'Ultimately,', 'Therefore,', 'Overall,' and 'Above all,' take a comma at the start of the sentence and replace weak 'In conclusion, I have discussed...' openers.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Scribbr",
      title: "How to Write a Strong Essay Conclusion | Scribbr",
      url: "https://www.youtube.com/watch?v=2UElC_YZ0Eo",
      note:
        "Primary lesson video. Checked 2026-12-27: 3:50 (230 s), ~745K views on watch page, oEmbed 200 (embeddable). Chapters: 00:27 Step 1 Return to your thesis; 00:56 Step 2 Review your main points; 01:28 Step 3 Show why it matters; 02:13 Common mistakes to avoid (plus bonus tip: avoid generic phrases like 'to sum up' and 'in conclusion' because they sound weak — jump straight into the conclusion or use sharper phrasing).",
    },
  ],
  visualModel: {
    description:
      "A strong conclusion follows 3 clear moves:\n1. Return to your thesis (fresh words): Reword your main claim so it reflects what the essay proved — never copy-paste the introduction.\n2. Synthesise your main points: Tie your body paragraphs together to show how they connect, rather than listing 'first... second... third...' again. Never introduce brand-new evidence or arguments here.\n3. Show why it matters: End confidently on a broader implication, a call to action, or a memorable final thought — never 'Thank you for reading' or 'That is all I have to say.'\n4. Summing-up discourse markers (Oxford P2, pp. 262-269): Skip tired clichés like 'In conclusion, I have discussed...'. Either jump straight into your restated thesis, or use a sharp marker followed by a comma (Overall, / Ultimately, / Therefore, / Above all,).",
    glossary: [
      { en: "thesis", vi: "", note: "the central claim or argument of an essay, introduced at the start and restated at the end" },
      { en: "restate", vi: "", note: "express the same core thesis in fresh words and a new sentence structure" },
      { en: "synthesis", vi: "", note: "weaving separate body points together to show how they support one bigger idea" },
      { en: "closing thought", vi: "", note: "a memorable final implication, call to action, or question showing why the topic matters" },
      { en: "discourse marker", vi: "", note: "a linking word/phrase that guides the reader (e.g. Overall, Ultimately, Therefore, Above all)" },
      { en: "new-evidence trap", vi: "", note: "dropping a brand-new fact, quote, or argument into the conclusion instead of a body paragraph" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w7-tue-strong-conclusions-mc-1",
        prompt: "In the Scribbr video, what are the 3 main steps of writing a strong essay conclusion (in order)?",
        options: [
          "Return to your thesis, review/tie together your main points, and show why it matters",
          "Add a new quote, list your sources, and thank the reader",
          "Copy your introduction, add one new argument, and ask a random question",
          "Write 'In conclusion', repeat every topic sentence word for word, and stop",
        ],
        correctIndex: 0,
        explanation: "The video builds the conclusion in three moves: (1) return to your thesis in fresh words, (2) review how your main points connect, and (3) show why your argument matters.",
        hint: "Think of the three numbered steps shown in the first two minutes of the video.",
        teacherNote: "Checks whether the student retained the core 3-step structure from the video.",
      },
      {
        id: "w7-tue-strong-conclusions-mc-2",
        prompt: "In the 'Common mistakes to avoid' section of the video, what does the presenter advise about generic phrases like 'to sum up' and 'in conclusion'?",
        options: [
          "Avoid them — they are not forbidden, but they can make your writing sound weak, so it is better to jump right in",
          "You must start every essay conclusion with 'In conclusion'",
          "Use both 'To sum up' and 'In conclusion' together for emphasis",
          "Only use them in science reports",
        ],
        correctIndex: 0,
        explanation: "The bonus tip at the end warns that generic phrases like 'to sum up' and 'in conclusion' can make a conclusion sound weak; jumping straight into your restated thesis is stronger.",
        hint: "Listen to the bonus tip near the end of the video.",
        teacherNote: "Directly rewards watching through the final minute of the video.",
      },
      {
        id: "w7-tue-strong-conclusions-mc-3",
        prompt: "True or False: Even if your essay explored different points of view, the video says your own position in the conclusion should still come across clearly and confidently.",
        options: [
          "True — never undermine your own stance at the end",
          "False — a conclusion should stay undecided",
          "False — you should switch sides in the final sentence",
          "True — but only if you add brand-new statistics",
        ],
        correctIndex: 0,
        explanation: "The video stresses that even after exploring other viewpoints, your own position should come across clearly and confidently at the end.",
        hint: "What does the presenter say right before the bonus tip about your own position?",
        teacherNote: "Addresses the common Year 7 mistake of hedging ('maybe it is okay, or maybe not') at the end.",
      },
      {
        id: "w7-tue-strong-conclusions-mc-4",
        prompt: "Which of these is a mistake the video warns you NOT to make in a conclusion?",
        options: [
          "Introducing brand-new arguments or evidence that never appeared in the body",
          "Restating your thesis in fresh wording",
          "Showing the broader importance of your argument",
          "Reviewing how your main points fit together",
        ],
        correctIndex: 0,
        explanation: "New arguments and new evidence belong in the body paragraphs; a conclusion wraps up and synthesises what you already proved.",
        hint: "One option belongs in a body paragraph, not in the conclusion.",
        teacherNote: "Checks the new-evidence boundary.",
      },
    ],
    openChecks: [
      {
        id: "w7-tue-strong-conclusions-oc-1",
        question:
          "A student ends an essay with: \"In conclusion, school gardens are good. Also, carrots have lots of vitamin A. Thank you for reading.\" Name TWO mistakes from the video that this conclusion makes.",
        answer:
          "Any two of: (1) opens with the weak generic phrase 'In conclusion'; (2) introduces brand-new evidence ('carrots have lots of vitamin A') in the conclusion; (3) uses a flat sign-off ('Thank you for reading') instead of showing why the argument matters.",
        insight: "Spotting weak habits in a draft makes it much easier to avoid them in your own writing.",
        freeText: true,
        teacherNote: "Look for at least two distinct errors tied to the video's checklist.",
      },
    ],
    flashcards: [
      { id: "w7-tue-strong-conclusions-fc-1", front: "Move 1: Restate, don't copy", back: "Return to your thesis using fresh words and a new sentence structure." },
      { id: "w7-tue-strong-conclusions-fc-2", front: "Move 2: Synthesise", back: "Connect how your body points work together instead of listing them one by one." },
      { id: "w7-tue-strong-conclusions-fc-3", front: "Move 3: Show why it matters", back: "Close with a broader implication, call to action, or memorable final thought." },
      { id: "w7-tue-strong-conclusions-fc-4", front: "Avoid weak clichés", back: "Skip 'In conclusion, I have discussed...', 'To sum up...', and 'Thank you for reading'." },
      { id: "w7-tue-strong-conclusions-fc-5", front: "Oxford P2 summing-up markers", back: "Overall, / Ultimately, / Therefore, / Above all, — always followed by a comma at the start of a sentence." },
    ],
  },
  practice: {
    kind: "textbook",
    textbookName: "Oxford English Grammar Course: Advanced",
    pageNumber: 262,
    exerciseNumber: "P2 pp. 262-269 (PDF pp. 274-281) — Summing-up discourse markers + Writing craft",
    description:
      "Original Year 7 writing-craft practice on the 3-move conclusion, combined with summing-up discourse markers from Oxford English Grammar Course: Advanced Part 2 (pp. 262-269). For extra printable paper practice on discourse markers from your copy of the book, print book pages 262-269 (PDF pages 274-281).",
    items: [
      // --- Foundation: Move 1 (Restate Thesis) & Structure ---
      {
        id: "w7-tue-pq-1",
        prompt: "Intro thesis: \"Every Year 7 student should learn basic first aid.\" Which opening sentence best RESTATES this thesis in fresh words?",
        options: [
          "Equipping twelve-year-olds with practical first-aid skills prepares them to act calmly in an emergency.",
          "In conclusion, every Year 7 student should learn basic first aid.",
          "First aid kits usually contain bandages, tape, and antiseptic wipes.",
          "Also, swimming lessons should be free at every community pool.",
        ],
        correctIndex: 0,
        explanation: "It keeps the exact same argument using fresh vocabulary and structure, without copying the original sentence.",
        hint: "Look for the sentence that expresses the same claim in new words without adding a new topic.",
        wrongAnswerNote: "Copying the thesis word for word feels repetitive; listing kit items or switching to swimming lessons changes the claim.",
      },
      {
        id: "w7-tue-pq-2",
        prompt: "Why is it better to restate a thesis in fresh words rather than copying it verbatim from the introduction?",
        options: [
          "Fresh wording reflects the evidence you have now proved and avoids sounding repetitive",
          "Teachers forbid using any of the same topic words twice",
          "Copying the thesis makes the paragraph too long",
          "Fresh wording lets you change your mind about the topic",
        ],
        correctIndex: 0,
        explanation: "By the end of the essay, the reader has seen your evidence, so rephrasing the thesis shows how your argument has developed.",
        hint: "What has happened between the introduction and the conclusion?",
        wrongAnswerNote: "You keep the same position (do not change your mind) and key topic nouns are fine — just vary the phrasing.",
      },
      {
        id: "w7-tue-pq-3",
        prompt: "Which sentence falls into the 'new-evidence trap' and does NOT belong in a conclusion?",
        options: [
          "According to a 2025 Auckland Council survey, 68% of residents want more cycleways.",
          "Together, safer routes and healthier habits make cycling a clear win for local schools.",
          "When families feel safe on two wheels, morning traffic eases for the entire neighbourhood.",
          "Investing in bike lanes today shapes how the next generation moves around the city.",
        ],
        correctIndex: 0,
        explanation: "A brand-new survey statistic is fresh evidence that belongs in a body paragraph, not in the conclusion.",
        hint: "Which sentence introduces a specific fact/number that has not been unpacked?",
        wrongAnswerNote: "The other three sentences synthesise ideas or show broader significance — all proper conclusion moves.",
      },
      // --- Application: Move 2 (Synthesis vs. Listing) & Move 3 (Closing Thought) ---
      {
        id: "w7-tue-pq-4",
        prompt: "Body paragraphs covered: (1) school gardens grow fresh food, (2) students learn science outdoors, (3) classes work together. Which sentence SYNTHESISES these points instead of merely listing them?",
        options: [
          "By turning outdoor science lessons into a shared harvest, a school garden connects hands-on learning with healthy eating.",
          "First it grows food, second it teaches science, and third classes work together.",
          "In my essay I wrote one paragraph about food, one about science, and one about teamwork.",
          "Carrots, lettuce, and silverbeet are easy vegetables to grow in Auckland.",
        ],
        correctIndex: 0,
        explanation: "It weaves all three ideas into one connected takeaway instead of reciting them as a numbered list.",
        hint: "Look for the option that shows how the three points link together.",
        wrongAnswerNote: "Numbered lists ('first... second... third...') and 'In my essay I wrote...' repeat mechanically instead of synthesising.",
      },
      {
        id: "w7-tue-pq-5",
        prompt: "Which final sentence is the strongest 'Show why it matters' closing thought for an essay on planting native trees at school?",
        options: [
          "If every school planted just twenty native saplings a year, our cities would echo with tūī song within a decade.",
          "Thank you for reading my persuasive essay about native trees.",
          "That is all I have to say about planting trees.",
          "In conclusion, I have explained three reasons to plant trees.",
        ],
        correctIndex: 0,
        explanation: "It leaves the reader with a vivid, forward-looking real-world picture that makes the argument stick.",
        hint: "Which ending gives the reader something memorable to picture after they finish reading?",
        wrongAnswerNote: "'Thank you for reading' and 'That is all I have to say' are flat sign-offs that drain the essay's impact.",
      },
      {
        id: "w7-tue-pq-6",
        prompt: "Read this ending: \"Perhaps reducing screen time before bed might help some students a little, although maybe it does not matter much.\" What is the main flaw?",
        options: [
          "It undermines the writer's own argument by sounding unsure at the very end",
          "It is too formal for Year 7",
          "It introduces a quotation",
          "It uses too many discourse markers",
        ],
        correctIndex: 0,
        explanation: "Words like 'perhaps', 'might', and 'maybe it does not matter' undo the confidence built across the body paragraphs.",
        hint: "Does the writer sound convinced by their own essay?",
        wrongAnswerNote: "A strong conclusion states the writer's final position clearly and confidently.",
      },
      {
        id: "w7-tue-pq-7",
        prompt: "A writer uses a 'full-circle' closing thought. What does that mean?",
        options: [
          "Connecting the final sentence back to an image or scenario from the introduction's hook with fresh insight",
          "Copying the introduction paragraph word for word at the end",
          "Writing the conclusion before planning the body paragraphs",
          "Ending with a dictionary definition",
        ],
        correctIndex: 0,
        explanation: "Echoing the opening image or question in a new way gives the whole piece a satisfying sense of completion.",
        hint: "Think of a circle returning to where it started — but now the reader knows more.",
        wrongAnswerNote: "Full-circle means echoing the idea with new insight, never copy-pasting the introduction.",
      },
      {
        id: "w7-tue-pq-8",
        prompt: "Which phrase should you AVOID in a formal persuasive conclusion because it talks about the mechanics of your essay instead of the topic itself?",
        options: [
          "\"As I have shown in paragraphs one, two, and three...\"",
          "\"Together, these changes protect both students and staff.\"",
          "\"When communities invest early, everyone benefits.\"",
          "\"Small daily habits add up to lasting change.\"",
        ],
        correctIndex: 0,
        explanation: "Referring to 'paragraphs one, two, and three' pulls the reader out of your argument; focus directly on the ideas instead.",
        hint: "Which option talks about the essay's paragraph numbers instead of the actual topic?",
        wrongAnswerNote: "The other three options stay focused on the real-world argument.",
      },
      // --- Grammar: Oxford P2 Summing-Up Discourse Markers (pp. 262-269) ---
      {
        id: "w7-tue-pq-9",
        prompt: "Choose the sentence that punctuates an opening summing-up discourse marker correctly (Oxford P2, pp. 262-269):",
        options: [
          "Ultimately, clear class rules give every student a fairer chance to learn.",
          "Ultimately clear class rules give every student a fairer chance to learn.",
          "Ultimately; clear class rules give every student a fairer chance to learn.",
          "Ultimately, clear class rules, give every student a fairer chance to learn.",
        ],
        correctIndex: 0,
        explanation: "When a discourse marker like 'Ultimately' opens a sentence, put a single comma right after it.",
        hint: "Where does the comma go after a sentence-opening marker like 'Ultimately' or 'Overall'?",
        wrongAnswerNote: "Omitting the comma, using a semicolon after one word, or adding an extra comma between subject and verb are punctuation errors.",
      },
      {
        id: "w7-tue-pq-10",
        prompt: "Which discourse marker best introduces the single MOST important takeaway at the end of a conclusion?",
        options: ["Above all,", "For example,", "Meanwhile,", "On the other hand,"],
        correctIndex: 0,
        explanation: "'Above all,' signals the most important point of all — ideal for a strong final takeaway.",
        hint: "Which phrase means 'more important than everything else'?",
        wrongAnswerNote: "'For example,' introduces new evidence; 'Meanwhile,' shows simultaneous time; 'On the other hand,' introduces a contrast.",
      },
      {
        id: "w7-tue-pq-11",
        prompt: "Choose the best marker to show a logical result from the evidence already given: \"Daily reading expands vocabulary and builds empathy. ___, schools should protect twenty minutes of quiet reading every day.\"",
        options: ["Therefore,", "However,", "For instance,", "In contrast,"],
        correctIndex: 0,
        explanation: "'Therefore,' links the evidence in the first sentence to the logical conclusion/action in the second.",
        hint: "Is the second sentence a contrast, an example, or a logical result?",
        wrongAnswerNote: "'However,' and 'In contrast,' signal opposition, not a logical conclusion.",
      },
      {
        id: "w7-tue-pq-12",
        prompt: "Which sentence best replaces the weak draft \"In conclusion, overall, to sum up, plastic-free lunches are great\"?",
        options: [
          "Overall, switching to reusable lunchboxes cuts school waste while saving families money every week.",
          "In conclusion, to sum up, plastic-free lunches are great.",
          "Overall switching to reusable lunchboxes is nice.",
          "To sum up, I have talked about plastic-free lunches.",
        ],
        correctIndex: 0,
        explanation: "It keeps a single sharp marker ('Overall,' + comma) and replaces vague 'great' with a concrete synthesis of waste and cost savings.",
        hint: "Use at most ONE crisp discourse marker (with a comma) and concrete ideas.",
        wrongAnswerNote: "Stacking multiple concluding clichés ('In conclusion, overall, to sum up') or missing the comma weakens the sentence.",
      },
      // --- Open writing challenge ---
      {
        id: "w7-tue-pq-13",
        prompt:
          "Draft a 3-sentence conclusion for this essay: Thesis = 'Every intermediate student should learn to swim confidently.' Body points = (1) water safety around NZ beaches, (2) lifelong fitness, (3) confidence in outdoor camps. Include all 3 moves (restate, synthesise, closing thought) and skip 'In conclusion'.",
        multiline: true,
        placeholder: "Sentence 1 (Restate thesis): ...\nSentence 2 (Synthesise): ...\nSentence 3 (Why it matters): ...",
      },
    ],
  },
};

// ---------------------------------------------------------------------------------------------
// Saturday: Narrative Dialogue Conventions & Punctuation (Oxford App. p. 302 & S16 pp. 218-219)
// ---------------------------------------------------------------------------------------------

export const W7_SAT_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Punctuate direct speech accurately with quotation marks, commas, question marks, and exclamation marks (Oxford App. p. 302).",
    "Start a new paragraph every time a different speaker begins talking in a narrative.",
    "Punctuate split (interrupted) dialogue correctly with lowercase continuations.",
    "Convert direct speech into reported (indirect) speech by shifting pronouns, tenses, and question word order (Oxford S16, pp. 218-219).",
  ],
  // Khan Academy, verified 2026-12-27: ~3:00 (180 s), ~269K views on watch page, oEmbed HTTP 200.
  video: {
    title: "Commas in dialogue (Khan Academy)",
    videoUrlEn: "uYoX_Qyknao",
    videoUrlVi: "",
    durationMinutes: 3,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/dialogue-lab.html",
    missions: [
      {
        id: "w7-sat-sim-1",
        task: "In Part 1, solve all 5 direct-speech punctuation sentences (tag before, tag after, question, exclamation, and split dialogue).",
        expected: "Statement before tag takes a landing comma inside quotes; questions and exclamations keep ? or ! without adding a comma; tags stay lowercase.",
      },
      {
        id: "w7-sat-sim-2",
        task: "In Part 2, convert at least 3 direct quotes into reported (indirect) speech, including the reported question from the librarian.",
        expected: "Drop quotation marks, shift pronouns and tenses back (am -> was, will -> would, have -> had), and use statement word order for reported questions.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Khan Academy",
      title: "Commas in dialogue | Punctuation | Grammar | Khan Academy",
      url: "https://www.youtube.com/watch?v=uYoX_Qyknao",
      note:
        "Primary lesson video. Checked 2026-12-27: ~3:00 (180 s), ~269K views on watch page, oEmbed 200. David and Paige explain commas in dialogue using the 'runway' analogy: takeoff comma after the dialogue tag before speech, and landing comma inside the closing quotation marks when a statement is followed by a tag (while ? and ! replace the comma).",
    },
  ],
  visualModel: {
    description:
      "1. Direct speech punctuation (Oxford App. p. 302): Think of dialogue commas like an airport runway. Tag BEFORE speech = takeoff comma outside quotes: Maia said, \"The ferry leaves soon.\" Statement BEFORE tag = landing comma inside quotes: \"The ferry leaves soon,\" said Maia. Keep 'said' lowercase.\n2. Questions & exclamations: Keep ? or ! inside the closing quotes and do NOT add a comma: \"Did you pack it?\" asked Tama.\n3. Split dialogue & new speakers: If a tag interrupts one sentence, keep the second part lowercase (\"If it rains,\" whispered Leo, \"we will wait.\"). Start a NEW paragraph every time the speaker changes.\n4. Reported / indirect speech (Oxford S16, pp. 218-219): Drop quotation marks, shift pronouns (I -> he/she), backshift verb tenses (am -> was, will -> would, have -> had), and turn reported questions into normal statement word order (She asked where my bag was.).",
    glossary: [
      { en: "direct speech", vi: "", note: "a speaker's exact words placed inside quotation marks" },
      { en: "dialogue tag", vi: "", note: "the words identifying who spoke and how, e.g. 'said Maia', 'whispered Leo'" },
      { en: "split dialogue", vi: "", note: "a single spoken sentence interrupted in the middle by a dialogue tag" },
      { en: "reported speech", vi: "", note: "indirect speech telling what someone said without quotation marks (backshifted tense)" },
      { en: "tense backshift", vi: "", note: "moving a verb one step into the past in reported speech (am -> was, will -> would)" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w7-sat-dialogue-punctuation-mc-1",
        prompt: "In the Khan Academy video, what metaphor do David and Paige use to explain commas in dialogue?",
        options: [
          "A runway — a comma helps you 'take off' into dialogue or 'land' out of dialogue into a tag",
          "A traffic light — commas mean stop completely",
          "A bridge that replaces all quotation marks",
          "A fence that goes only outside the sentence",
        ],
        correctIndex: 0,
        explanation: "David and Paige compare dialogue commas to a runway: takeoff after a leading tag ('said, \"...\"') and landing inside the closing quotes before a trailing tag ('\"...,\" said').",
        hint: "Think of the airplane metaphor near the end of the video.",
        teacherNote: "Directly rewards watching the Khan Academy video.",
      },
      {
        id: "w7-sat-dialogue-punctuation-mc-2",
        prompt: "According to the video, when a spoken statement is followed by a dialogue tag (like 'said Paige'), what punctuation replaces the normal full stop inside the quotes?",
        options: ["A comma", "A semicolon", "A colon", "No punctuation at all"],
        correctIndex: 0,
        explanation: "When a statement would normally end with a period/full stop and is followed by a tag, use a comma inside the closing quotation marks instead.",
        hint: "Paige jokes it is almost the only time you can end a sentence with this mark.",
        teacherNote: "Targets the most common Year 7 error: putting a full stop before 'said'.",
      },
      {
        id: "w7-sat-dialogue-punctuation-mc-3",
        prompt: "True or False: If a spoken line is a question or exclamation followed by a tag, you should replace the '?' or '!' with a comma.",
        options: [
          "False — keep '?' or '!' inside the closing quotes and do not add a comma",
          "True — always use a comma before 'asked' or 'shouted'",
          "False — put BOTH '?' and ',' together inside the quotes",
          "True — put the '?' after the dialogue tag instead",
        ],
        correctIndex: 0,
        explanation: "Only a statement's full stop turns into a comma; question marks and exclamation marks stay inside the quotes without an extra comma.",
        hint: "What does David say happens when the dialogue uses other punctuation marks?",
        teacherNote: "Prevents the double-punctuation bug ('\"Really?,\" asked Sam.').",
      },
      {
        id: "w7-sat-dialogue-punctuation-mc-4",
        prompt: "Which sentence follows the video's 'takeoff' runway rule correctly?",
        options: [
          'Paige said, "They are probably pirates."',
          'Paige said "They are probably pirates."',
          'Paige, said "They are probably pirates."',
          'Paige said, "they are probably pirates."',
        ],
        correctIndex: 0,
        explanation: "Put the comma right after 'said', open the quotation marks, capitalise the first spoken word, and close with the full stop inside the quotes.",
        hint: "Check where the comma sits and whether the first spoken word is capitalised.",
        teacherNote: "Tests tag-before-quote punctuation.",
      },
    ],
    openChecks: [
      {
        id: "w7-sat-dialogue-punctuation-oc-1",
        question:
          "Fix ALL punctuation and capitalisation errors in this line of dialogue: \"we missed the ferry.\" Said Tama.",
        answer:
          "\"We missed the ferry,\" said Tama. (Capitalise 'We', change the full stop to a landing comma inside the quotes, and make 'said' lowercase.)",
        insight: "Checking three spots — opening capital, landing punctuation, and lowercase tag — catches almost every dialogue error.",
        freeText: true,
        teacherNote: "Verify all three fixes: 'We', comma inside quotes, lowercase 'said'.",
      },
    ],
    flashcards: [
      { id: "w7-sat-dialogue-punctuation-fc-1", front: "New speaker = new paragraph", back: "Start a new indented/separated paragraph every time a different character speaks." },
      { id: "w7-sat-dialogue-punctuation-fc-2", front: "Tag before speech", back: 'Maia said, "The bus is here." (comma after tag, capital first word).' },
      { id: "w7-sat-dialogue-punctuation-fc-3", front: "Tag after statement", back: '"The bus is here," said Maia. (comma inside quotes, lowercase tag).' },
      { id: "w7-sat-dialogue-punctuation-fc-4", front: "Questions & exclamations", back: '"Are you ready?" asked Leo. (keep ? or ! inside quotes; no extra comma; lowercase tag).' },
      { id: "w7-sat-dialogue-punctuation-fc-5", front: "Reported speech (Oxford S16)", back: 'Drop quotes, shift pronouns & backshift tense: "I will help" -> She said she would help.' },
    ],
  },
  practice: {
    kind: "textbook",
    textbookName: "Oxford English Grammar Course: Advanced",
    pageNumber: 302,
    exerciseNumber: "App. p. 302 (Quotation marks) & S16 pp. 218-219 (Indirect speech) — PDF pp. 314 & 230-231",
    description:
      "Original Year 7 practice on punctuating narrative dialogue (Oxford Appendix, p. 302) and converting direct speech to reported speech (Oxford Section 16, pp. 218-219). For extra printable paper practice from your copy of the book, print book pages 218-219 and 302 (PDF pages 230-231 and 314).",
    items: [
      // --- Direct Speech Punctuation (Oxford App. p. 302) ---
      {
        id: "w7-sat-pq-1",
        prompt: "Which sentence punctuates a spoken statement followed by a dialogue tag correctly?",
        options: [
          '"The tide is coming in fast," warned Kiri.',
          '"The tide is coming in fast." warned Kiri.',
          '"The tide is coming in fast," Warned Kiri.',
          '"The tide is coming in fast", warned Kiri.',
        ],
        correctIndex: 0,
        explanation: "Use a comma inside the closing quotation marks and keep the dialogue tag 'warned' lowercase.",
        hint: "Check both the punctuation inside the quotes and the capitalisation of 'warned'.",
        wrongAnswerNote: "Do not use a full stop before a tag, do not capitalise 'warned', and keep the comma inside the closing quote.",
      },
      {
        id: "w7-sat-pq-2",
        prompt: "Which sentence punctuates a spoken question correctly?",
        options: [
          '"Have you seen my library book?" asked Ben.',
          '"Have you seen my library book?," asked Ben.',
          '"Have you seen my library book," asked Ben?',
          '"Have you seen my library book?" Asked Ben.',
        ],
        correctIndex: 0,
        explanation: "The question mark belongs inside the quotes, no comma is added, and 'asked' remains lowercase.",
        hint: "A question mark already ends the spoken words — does it need a comma too?",
        wrongAnswerNote: "Never combine '?,' and never capitalise 'asked' after a question mark inside dialogue.",
      },
      {
        id: "w7-sat-pq-3",
        prompt: "Which sentence correctly punctuates a tag placed BEFORE the spoken words?",
        options: [
          'Mrs Patel announced, "Our science expo starts at noon."',
          'Mrs Patel announced "Our science expo starts at noon."',
          'Mrs Patel announced, "our science expo starts at noon."',
          'Mrs Patel, announced "Our science expo starts at noon."',
        ],
        correctIndex: 0,
        explanation: "Place a comma after 'announced', open the quotation marks, and capitalise 'Our'.",
        hint: "Use the takeoff comma right after the reporting verb.",
        wrongAnswerNote: "Missing the comma after 'announced' or forgetting the capital 'O' breaks standard dialogue punctuation.",
      },
      {
        id: "w7-sat-pq-4",
        prompt: "Which sentence correctly punctuates an exclamation followed by a dialogue tag?",
        options: [
          '"Look at the green aurora!" gasped Zara.',
          '"Look at the green aurora!," gasped Zara.',
          '"Look at the green aurora!" Gasped Zara.',
          '"Look at the green aurora," gasped Zara!',
        ],
        correctIndex: 0,
        explanation: "Keep '!' inside the closing quotes (no comma) and keep 'gasped' lowercase.",
        hint: "Exclamation marks follow the same rule as question marks in dialogue.",
        wrongAnswerNote: "'Gasped' is part of the same sentence as the quote, so it stays lowercase.",
      },
      {
        id: "w7-sat-pq-5",
        prompt: "Choose the correctly punctuated SPLIT dialogue (one sentence interrupted by a tag):",
        options: [
          '"When the bell rings," reminded Mr Hemi, "stack your chairs neatly."',
          '"When the bell rings," reminded Mr Hemi, "Stack your chairs neatly."',
          '"When the bell rings." reminded Mr Hemi, "stack your chairs neatly."',
          '"When the bell rings," reminded Mr Hemi. "stack your chairs neatly."',
        ],
        correctIndex: 0,
        explanation: "Because 'stack your chairs neatly' continues the same sentence, put a comma after 'Mr Hemi' and keep 'stack' lowercase.",
        hint: "Is 'When the bell rings' a complete sentence on its own, or only the first half?",
        wrongAnswerNote: "Capitalising 'Stack' or putting a full stop after 'Mr Hemi' splits one grammatical sentence incorrectly.",
      },
      {
        id: "w7-sat-pq-6",
        prompt: "Now check a tag between TWO separate spoken sentences. Which one is correct?",
        options: [
          '"We finished the map," said Leo. "Now let us test the route."',
          '"We finished the map," said Leo, "now let us test the route."',
          '"We finished the map." said Leo. "Now let us test the route."',
          '"We finished the map," Said Leo. "Now let us test the route."',
        ],
        correctIndex: 0,
        explanation: "'We finished the map' is a complete sentence, so put a full stop after 'said Leo' and start the new sentence with a capital 'Now'.",
        hint: "Are the two spoken parts one sentence or two complete sentences?",
        wrongAnswerNote: "Using a comma after 'Leo' between two complete sentences creates a comma splice.",
      },
      {
        id: "w7-sat-pq-7",
        prompt: "When writing a narrative conversation between two characters, when must you start a new paragraph?",
        options: [
          "Every time a different character starts speaking",
          "Only when the setting or time changes",
          "After every five lines of text",
          "Only when someone asks a question",
        ],
        correctIndex: 0,
        explanation: "Starting a new paragraph for each new speaker lets readers track who is talking without repeating 'he said / she said' on every line.",
        hint: "Think of the golden rule: 'New speaker, ...'",
        wrongAnswerNote: "Keeping two speakers inside one paragraph makes dialogue confusing to follow.",
      },
      // --- Reported / Indirect Speech (Oxford S16, pp. 218-219) ---
      {
        id: "w7-sat-pq-8",
        prompt: "Convert to reported speech (Oxford S16, pp. 218-219): Maia said, \"I am building a solar oven.\"",
        options: [
          "Maia said that she was building a solar oven.",
          "Maia said that I am building a solar oven.",
          'Maia said that "she was building a solar oven."',
          "Maia said that she were building a solar oven.",
        ],
        correctIndex: 0,
        explanation: "Remove quotation marks, change 'I' to 'she', and backshift 'am' to 'was'.",
        hint: "Check three things: no quotation marks, pronoun shift, and past-tense verb.",
        wrongAnswerNote: "Reported speech never keeps quotation marks around the indirect clause.",
      },
      {
        id: "w7-sat-pq-9",
        prompt: "Convert to reported speech: Coach Wiremu said, \"We will train inside if it rains.\"",
        options: [
          "Coach Wiremu said that they would train inside if it rained.",
          "Coach Wiremu said that we will train inside if it rains.",
          "Coach Wiremu said that they will rained inside.",
          'Coach Wiremu said, "they would train inside if it rained."',
        ],
        correctIndex: 0,
        explanation: "In reported past speech, 'we' shifts to 'they', 'will' shifts to 'would', and 'rains' shifts to 'rained'.",
        hint: "What is the past backshift of 'will'?",
        wrongAnswerNote: "'Will' backshifts to 'would' when the reporting verb ('said') is in the past.",
      },
      {
        id: "w7-sat-pq-10",
        prompt: "Convert to reported speech: Steve told Sam, \"I have solved the last geometry problem.\"",
        options: [
          "Steve told Sam that he had solved the last geometry problem.",
          "Steve told Sam that I have solved the last geometry problem.",
          "Steve told Sam that he has solved the last geometry problem.",
          "Steve told Sam that he solving the last geometry problem.",
        ],
        correctIndex: 0,
        explanation: "Present perfect ('have solved') backshifts to past perfect ('had solved'), and 'I' becomes 'he'.",
        hint: "Shift 'have solved' one step further into the past.",
        wrongAnswerNote: "'Has solved' is still present perfect; past reporting needs 'had solved'.",
      },
      {
        id: "w7-sat-pq-11",
        prompt: "Convert this direct question into a reported question: The teacher asked, \"Where is your workbook?\"",
        options: [
          "The teacher asked where my workbook was.",
          "The teacher asked where was my workbook?",
          "The teacher asked where is your workbook.",
          'The teacher asked, "where my workbook was."',
        ],
        correctIndex: 0,
        explanation: "Reported questions use normal statement word order (subject 'my workbook' before verb 'was') and end with a full stop.",
        hint: "In a reported question, put the subject BEFORE the verb and drop the question mark.",
        wrongAnswerNote: "'Where was my workbook?' keeps inverted question word order and a question mark.",
      },
      {
        id: "w7-sat-pq-12",
        prompt: "Convert this yes/no question into reported speech: Aroha asked, \"Can you come to robotics club?\"",
        options: [
          "Aroha asked if I could come to robotics club.",
          "Aroha asked could I come to robotics club?",
          "Aroha asked that I can come to robotics club.",
          'Aroha asked if "I could come to robotics club."',
        ],
        correctIndex: 0,
        explanation: "Yes/no reported questions use 'if' or 'whether', normal statement word order ('I could'), and backshift 'can' to 'could'.",
        hint: "Yes/no reported questions need 'if' or 'whether' instead of 'that'.",
        wrongAnswerNote: "Do not use 'that' for questions, and do not keep inverted 'could I' order.",
      },
      // --- Open rewrite challenge ---
      {
        id: "w7-sat-pq-13",
        prompt:
          "Rewrite this short exchange with correct dialogue punctuation AND paragraphing (new speaker = new paragraph): Did you see the southern lights last night asked Tama yes they turned the whole sky green replied Maia",
        multiline: true,
        placeholder: "Paragraph 1 (Tama): ...\nParagraph 2 (Maia): ...",
      },
    ],
  },
};
