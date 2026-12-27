import type { Lesson } from "@/types/curriculum";

/**
 * Week 8 English lessons upgraded to the curriculum standard (CLAUDE.md), English-only (no VI):
 * - Monday (`w8-mon-parallel-structure`): Oxford S14 pp. 202-203 (and/or, double conjunctions),
 *   P2 p. 275 (mixed structures) & p. 280 (ellipsis); Khan Academy video 2l2FgUrln1A.
 * - Tuesday (`w8-tue-introductions-hooks`): Writing craft (3-move funnel intro + hooks);
 *   Scribbr video msaynBwwxkA.
 * - Saturday (`w8-sat-cohesion-and-transitions`): Oxford P2 pp. 254-256 (linking) & p. 253
 *   (pronoun cohesion); Scribbr video CpDTxvxuFpM.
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

// ---------------------------------------------------------------------------------------------
// Monday: Parallel Structure (Oxford S14 pp. 202-203 & P2 pp. 275, 280)
// ---------------------------------------------------------------------------------------------

export const W8_MON_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Keep items in a list in the same grammatical form (all -ing verbs, all infinitives, all adjectives, or all nouns).",
    "Balance paired (correlative) conjunctions: both...and, either...or, neither...nor, not only...but also (Oxford S14, pp. 202-203).",
    "Spot and repair faulty parallelism in comparisons and mixed structures (Oxford P2, pp. 275 & 280).",
  ],
  // Khan Academy, verified 2026-12-27: 5:05 (305 s), ~647K views on watch page, oEmbed HTTP 200.
  video: {
    title: "Parallel structure (Khan Academy)",
    videoUrlEn: "2l2FgUrln1A",
    videoUrlVi: "",
    durationMinutes: 5,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/parallel-structure.html",
    missions: [
      {
        id: "w8-mon-sim-1",
        task: "Complete all 5 list and comparison sentences in Part 1 so every item matches the highlighted grammatical pattern.",
        expected: "gerunds (kayaking, hiking, stargazing), adjectives (clear, accurate, concise), infinitives (to warm up, to pass early, to communicate clearly), past verbs, and matching comparisons.",
      },
      {
        id: "w8-mon-sim-2",
        task: "Fix all 3 paired conjunction sentences in Part 2 ('not only...but also', 'either...or', 'both...and').",
        expected: "The words immediately following each half of the paired conjunction must share the same grammatical form.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Khan Academy",
      title: "Parallel structure | Syntax | Khan Academy",
      url: "https://www.youtube.com/watch?v=2l2FgUrln1A",
      note: "Checked 2026-12-27: 5:05 (305 s), ~647K views, oEmbed 200. Explains keeping grammatical patterns balanced across lists, verb phrases, and clauses.",
    },
  ],
  visualModel: {
    description:
      "Parallel structure means giving equal ideas the SAME grammatical shape so sentences read smoothly and clearly.\n1. Lists (Oxford S14, p. 202): Match every item — all -ing ('kayaking, hiking, and stargazing'), all 'to + verb' ('to warm up, to pass early, and to communicate'), or all adjectives ('clear, accurate, and concise').\n2. Paired conjunctions (Oxford S14, p. 203): What follows 'both' must match what follows 'and'; same for 'either...or', 'neither...nor', and 'not only...but also' ('damaged not only satellites but also power lines').\n3. Comparisons & ellipsis (Oxford P2, pp. 275 & 280): Compare like with like ('prefers coding games to playing them', not 'to play them').",
    glossary: [
      { en: "parallel structure", vi: "", note: "using the same grammatical form for two or more linked ideas in a sentence" },
      { en: "faulty parallelism", vi: "", note: "mixing different forms in a list or pair, e.g. 'swimming, biking, and to run'" },
      { en: "paired conjunctions", vi: "", note: "two-part linkers: both...and, either...or, neither...nor, not only...but also" },
      { en: "gerund", vi: "", note: "an -ing verb acting as a noun, e.g. 'coding', 'kayaking'" },
      { en: "infinitive", vi: "", note: "the base verb with 'to', e.g. 'to write', 'to test'" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w8-mon-ps-mc-1",
        prompt: "What does 'parallel structure' mean in English syntax?",
        options: [
          "Using the same grammatical pattern for linked items in a list, pair, or comparison",
          "Making every sentence the exact same number of words",
          "Using two exclamation marks at the end of a sentence",
          "Starting every paragraph with the same word",
        ],
        correctIndex: 0,
        explanation: "Parallel structure balances matching grammatical forms (e.g. all nouns, all -ing forms, or all past-tense verbs).",
        hint: "Think of parallel railway tracks running in matching patterns.",
        teacherNote: "Checks core definition from the Khan Academy video.",
      },
      {
        id: "w8-mon-ps-mc-2",
        prompt: "Which sentence has CORRECT parallel structure?",
        options: [
          "Steve enjoys coding, reading sci-fi, and playing chess.",
          "Steve enjoys coding, to read sci-fi, and chess.",
          "Steve enjoys to code, reading sci-fi, and he plays chess.",
          "Steve enjoys coding, reads sci-fi, and playing chess.",
        ],
        correctIndex: 0,
        explanation: "'Coding', 'reading', and 'playing' are all -ing gerund phrases.",
        hint: "Check the ending of all three activity words.",
        teacherNote: "Classic gerund-vs-infinitive list check.",
      },
      {
        id: "w8-mon-ps-mc-3",
        prompt: "True or False: In a 'not only ... but also ...' sentence, the words right after 'not only' and right after 'but also' should have the same grammatical form.",
        options: [
          "True — matching the two halves keeps the sentence balanced and clear",
          "False — the second half should always switch to a different tense",
          "False — 'not only' can only be used with numbers",
          "True — but only in poetry",
        ],
        correctIndex: 0,
        explanation: "Paired conjunctions act like a balance scale: noun + noun, verb + verb, or adjective + adjective.",
        hint: "Picture 'not only' and 'but also' as the two sides of a balance scale.",
        teacherNote: "Reinforces Oxford S14 p. 203 double conjunctions.",
      },
    ],
    openChecks: [
      {
        id: "w8-mon-ps-oc-1",
        question: "Fix the faulty parallelism in this sentence: \"Our robotics team wants to design a sensor, testing the code, and we will present our results.\"",
        answer: "\"Our robotics team wants to design a sensor, test the code, and present our results.\" (Or: \"...to design a sensor, to test the code, and to present our results.\")",
        insight: "Once 'to' opens the list, you can either repeat 'to' before each verb or share one 'to' across all three base verbs.",
        freeText: true,
        teacherNote: "Verify all three actions share the same base/infinitive form.",
      },
    ],
    flashcards: [
      { id: "w8-mon-ps-fc-1", front: "Parallel list (-ing)", back: "kayaking, hiking, and stargazing" },
      { id: "w8-mon-ps-fc-2", front: "Parallel list (adjectives)", back: "clear, accurate, and concise" },
      { id: "w8-mon-ps-fc-3", front: "Paired conjunctions", back: "both X and Y; either X or Y; neither X nor Y; not only X but also Y" },
      { id: "w8-mon-ps-fc-4", front: "Parallel comparison", back: "She prefers coding games to playing them (gerund vs. gerund)." },
    ],
  },
  practice: {
    kind: "textbook",
    textbookName: "Oxford English Grammar Course: Advanced",
    pageNumber: 202,
    exerciseNumber: "S14 pp. 202-203 (and/or, double conjunctions) & P2 pp. 275, 280 — PDF pp. 214-215, 287, 292",
    description:
      "Original Year 7 practice on parallel lists, paired conjunctions, and comparisons aligned to Oxford S14 (pp. 202-203) and P2 (pp. 275, 280). For extra printable paper practice from your copy of the book, print book pages 202-203, 275, and 280 (PDF pages 214-215, 287, and 292).",
    items: [
      {
        id: "w8-mon-pq-1",
        prompt: "Complete with parallel structure: \"During the hike, we crossed a swing bridge, climbed a ridge, and ___.\"",
        options: ["spotted a kererū", "spotting a kererū", "to spot a kererū", "a kererū was spotted"],
        correctIndex: 0,
        explanation: "'Crossed', 'climbed', and 'spotted' are all active simple-past verbs.",
        hint: "Match the tense and form of 'crossed' and 'climbed'.",
        wrongAnswerNote: "Switching to -ing, 'to + verb', or passive voice breaks the parallel rhythm.",
      },
      {
        id: "w8-mon-pq-2",
        prompt: "Complete: \"The instructions were short, clear, and ___.\"",
        options: ["helpful", "helped us a lot", "with help", "to help"],
        correctIndex: 0,
        explanation: "'Short', 'clear', and 'helpful' are all adjectives.",
        hint: "What part of speech are 'short' and 'clear'?",
        wrongAnswerNote: "Mixing a verb phrase or prepositional phrase into an adjective list breaks parallelism.",
      },
      {
        id: "w8-mon-pq-3",
        prompt: "Complete: \"Before the science fair, Maia plans to print her poster, check her data, and ___.\"",
        options: ["practise her speech", "practising her speech", "she will practise her speech", "practised her speech"],
        correctIndex: 0,
        explanation: "One 'to' governs all three base verbs: 'to print..., check..., and practise...'.",
        hint: "Match 'print' and 'check' (base verbs after 'to').",
        wrongAnswerNote: "Adding '-ing' or a full new clause breaks the infinitive series.",
      },
      {
        id: "w8-mon-pq-4",
        prompt: "Which sentence uses 'both ... and' with correct parallel structure?",
        options: [
          "The ferry ride was both fast and comfortable.",
          "The ferry ride was both fast and it had comfort.",
          "The ferry ride both was fast and comfortable.",
          "The ferry ride was both fast and comfortably.",
        ],
        correctIndex: 0,
        explanation: "'Both' and 'and' link two matching adjectives: 'fast' and 'comfortable'.",
        hint: "Check the exact word after 'both' and the exact word after 'and'.",
        wrongAnswerNote: "'Comfortably' is an adverb, while 'fast' here is an adjective.",
      },
      {
        id: "w8-mon-pq-5",
        prompt: "Which sentence uses 'either ... or' cleanly?",
        options: [
          "You may either email your essay or hand it in at homeroom.",
          "You may either email your essay or handing it in at homeroom.",
          "You may either email your essay or to hand it in at homeroom.",
          "Either you may email your essay or hand it in at homeroom.",
        ],
        correctIndex: 0,
        explanation: "Both sides after 'either' and 'or' are bare base verbs: 'email ... or hand ...'.",
        hint: "Match the verb form right after 'either'.",
        wrongAnswerNote: "Putting 'Either' before 'you may' unbalances the second half ('hand it in' has no 'you may').",
      },
      {
        id: "w8-mon-pq-6",
        prompt: "Which sentence balances 'neither ... nor' correctly?",
        options: [
          "Neither the heavy rain nor the gusty wind stopped the kapa haka festival.",
          "Neither the heavy rain nor blowing wind stopped the kapa haka festival.",
          "Neither the heavy rain nor it was windy stopped the kapa haka festival.",
          "Neither the rain was heavy nor the wind stopped the kapa haka festival.",
        ],
        correctIndex: 0,
        explanation: "Pairs two parallel noun phrases: 'the heavy rain' and 'the gusty wind'.",
        hint: "Look for two matching noun phrases after 'neither' and 'nor'.",
        wrongAnswerNote: "Do not mix a noun phrase with a full clause after 'nor'.",
      },
      {
        id: "w8-mon-pq-7",
        prompt: "Fix the faulty 'not only ... but also' sentence: \"The magnetometer not only measures field strength but also direction is recorded.\"",
        options: [
          "The magnetometer not only measures field strength but also records direction.",
          "The magnetometer not only measures field strength but also recording direction.",
          "The magnetometer not only measures field strength but also to record direction.",
          "The magnetometer measures not only field strength but also records direction.",
        ],
        correctIndex: 0,
        explanation: "Both halves are active present-tense verb phrases: 'measures field strength' and 'records direction'.",
        hint: "Match 'measures field strength' with another active verb phrase.",
        wrongAnswerNote: "Passive 'direction is recorded' clashes with active 'measures field strength'.",
      },
      {
        id: "w8-mon-pq-8",
        prompt: "Choose the parallel comparison:",
        options: [
          "Writing a clear outline takes less time than rewriting a messy draft.",
          "Writing a clear outline takes less time than to rewrite a messy draft.",
          "Writing a clear outline takes less time than if you rewrite a messy draft.",
          "To write a clear outline takes less time than rewriting a messy draft.",
        ],
        correctIndex: 0,
        explanation: "Compares two -ing gerund phrases: 'Writing a clear outline' vs. 'rewriting a messy draft'.",
        hint: "Match the -ing form on both sides of 'than'.",
        wrongAnswerNote: "Mixing 'Writing' with 'to rewrite' breaks comparison parallelism.",
      },
      {
        id: "w8-mon-pq-9",
        prompt: "Which sentence uses parallel adverbs cleanly?",
        options: [
          "The spacecraft slowed smoothly, steadily, and safely.",
          "The spacecraft slowed smoothly, steadily, and with safety.",
          "The spacecraft slowed smoothly, steady, and safely.",
          "The spacecraft slowed in a smooth way, steadily, and safely.",
        ],
        correctIndex: 0,
        explanation: "All three modifiers are -ly adverbs: 'smoothly', 'steadily', and 'safely'.",
        hint: "Check that all three words end in the same adverb pattern.",
        wrongAnswerNote: "'Steady' is an adjective and 'with safety' is a prepositional phrase.",
      },
      {
        id: "w8-mon-pq-10",
        prompt: "Identify which sentence contains FAULTY parallelism:",
        options: [
          "For homework, read chapter four, answer the quiz, and you should check your spelling.",
          "For homework, read chapter four, answer the quiz, and check your spelling.",
          "Our class planted flax, watered the beds, and mulched the paths.",
          "The museum was quiet, spacious, and fascinating.",
        ],
        correctIndex: 0,
        explanation: "The first two items are bare imperatives ('read', 'answer'), but 'you should check' abruptly shifts to a full clause.",
        hint: "Find the ONE sentence whose third item breaks the pattern of the first two.",
        wrongAnswerNote: "The other three sentences keep every item in matching grammatical form.",
      },
      {
        id: "w8-mon-pq-11",
        prompt: "Rewrite this sentence with clean parallel structure: \"Good friends are loyal, listen carefully, and they give honest advice.\"",
        multiline: true,
        placeholder: "Your balanced sentence...",
      },
    ],
  },
};

// ---------------------------------------------------------------------------------------------
// Tuesday: Introductions & Hooks (Writing Craft)
// ---------------------------------------------------------------------------------------------

export const W8_TUE_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Write a 3-step funnel introduction: Hook -> Context Bridge -> Specific, Arguable Thesis.",
    "Choose an effective hook (vivid scene, surprising fact, or thought-provoking question) and avoid dictionary clichés.",
    "Write a clear, defensible thesis statement rather than a flat 'In this essay I will...' announcement.",
  ],
  // Scribbr, verified 2026-12-27: 4:33 (273 s), ~1.6M views on watch page, oEmbed HTTP 200.
  video: {
    title: "How to Write an Eye-Catching Essay Introduction (Scribbr)",
    videoUrlEn: "msaynBwwxkA",
    videoUrlVi: "",
    durationMinutes: 5,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/intro-hook-builder.html",
    missions: [
      {
        id: "w8-tue-sim-1",
        task: "In Part 1, assemble a complete 3-step funnel introduction for both essay prompts (Hook -> Context Bridge -> Thesis).",
        expected: "Each preview starts with a concrete hook, narrows into the debate, and ends with a specific, arguable thesis.",
      },
      {
        id: "w8-tue-sim-2",
        task: "In Part 2, classify all 4 sample hooks and note why dictionary definitions and 'In this essay...' announcements are weak.",
        expected: "Vivid facts and intriguing questions hook readers; dictionary definitions and flat announcements bore them.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Scribbr",
      title: "How to Write an Eye-Catching Essay Introduction | Scribbr",
      url: "https://www.youtube.com/watch?v=msaynBwwxkA",
      note: "Checked 2026-12-27: 4:33 (273 s), ~1.6M views, oEmbed 200. Walks through hooking the reader, giving background context, presenting a focused thesis, and avoiding overly broad or dictionary-definition openings.",
    },
  ],
  visualModel: {
    description:
      "Picture a strong introduction as an upside-down triangle (funnel) moving from broad interest to one sharp claim:\n1. Hook (1 sentence): Grab attention with a surprising fact, a vivid mini-scene, or a thought-provoking question. Avoid 'According to the dictionary...' and 'Since the dawn of time...'.\n2. Context Bridge (1-2 sentences): Narrow down to the real-world debate so the reader knows why the topic matters now.\n3. Thesis Statement (final sentence of intro): State your clear, arguable position and preview your main reasons — never 'In this essay I will talk about...'.",
    glossary: [
      { en: "hook", vi: "", note: "an engaging opening sentence designed to spark curiosity immediately" },
      { en: "context bridge", vi: "", note: "1-2 sentences connecting the hook to the specific essay debate" },
      { en: "thesis statement", vi: "", note: "the clear, arguable central claim at the end of the introduction" },
      { en: "funnel structure", vi: "", note: "moving from a broad engaging opening down to a focused thesis" },
      { en: "announcement trap", vi: "", note: "writing 'In this essay I will discuss...' instead of stating an argument directly" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w8-tue-ih-mc-1",
        prompt: "In the Scribbr video's funnel structure, what is the correct order of an essay introduction?",
        options: [
          "Hook -> Background / context -> Thesis statement",
          "Thesis statement -> Random fact -> Conclusion",
          "Dictionary definition -> Body evidence -> Hook",
          "Summary of all paragraphs -> Thank you -> Hook",
        ],
        correctIndex: 0,
        explanation: "Start broad and engaging (hook), narrow into context, and land on your focused thesis statement.",
        hint: "Picture an upside-down triangle narrowing to a point.",
        teacherNote: "Checks the core 3-part intro sequence.",
      },
      {
        id: "w8-tue-ih-mc-2",
        prompt: "Why does the video advise AGAINST opening an essay with a dictionary definition (e.g. 'Webster's Dictionary defines friendship as...')?",
        options: [
          "It is overused and tells the reader something they already know instead of sparking interest",
          "Dictionaries are usually wrong",
          "It makes the introduction too short",
          "You are not allowed to define technical terms anywhere in an essay",
        ],
        correctIndex: 0,
        explanation: "Everyday dictionary definitions feel clichéd; only define genuinely technical terms in context if needed.",
        hint: "Would a reader feel excited after reading a dictionary definition of an everyday word?",
        teacherNote: "Directly targets a top Year 7 writing cliché.",
      },
      {
        id: "w8-tue-ih-mc-3",
        prompt: "True or False: A strong thesis statement should simply announce your topic ('This essay is about school uniforms') without taking a clear position.",
        options: [
          "False — a thesis must make a specific, arguable claim that someone could debate",
          "True — keep your opinion secret until the conclusion",
          "True — announcements sound more formal",
          "False — a thesis should always be a question",
        ],
        correctIndex: 0,
        explanation: "A thesis states your exact position clearly so every body paragraph has a target to prove.",
        hint: "Could someone disagree with 'This essay is about school uniforms'?",
        teacherNote: "Distinguishes topic announcements from real thesis statements.",
      },
    ],
    openChecks: [
      {
        id: "w8-tue-ih-oc-1",
        question: "Upgrade this weak opening into a vivid hook (1 sentence): \"In this essay I am going to write about why plastic bottles hurt oceans.\"",
        answer: "Example: \"Every minute, the equivalent of a full rubbish truck of plastic tumbles into the world's oceans — much of it single-use bottles used for less than ten minutes.\"",
        insight: "Replacing 'In this essay I am going to...' with a concrete image or fact immediately pulls the reader in.",
        freeText: true,
        teacherNote: "Accept any specific fact, vivid scene, or sharp question with no 'In this essay...' phrasing.",
      },
    ],
    flashcards: [
      { id: "w8-tue-ih-fc-1", front: "Funnel order", back: "1. Hook -> 2. Context Bridge -> 3. Thesis Statement" },
      { id: "w8-tue-ih-fc-2", front: "3 strong hook types", back: "Surprising fact/statistic, vivid mini-scene, or thought-provoking question." },
      { id: "w8-tue-ih-fc-3", front: "3 weak hooks to avoid", back: "Dictionary definitions, 'Since the dawn of time...', and 'In this essay I will...'." },
      { id: "w8-tue-ih-fc-4", front: "Strong thesis test", back: "Is it specific, arguable (someone could disagree), and clear about your main reasons?" },
    ],
  },
  practice: {
    kind: "textbook",
    description:
      "Writing-craft practice on hooks, context bridges, and arguable thesis statements (no workbook needed — all 10 graded questions + 1 intro draft are built in).",
    items: [
      {
        id: "w8-tue-pq-1",
        prompt: "Which opening sentence is the strongest HOOK for an essay on protecting New Zealand's native birds?",
        options: [
          "Before humans arrived in Aotearoa, the dawn chorus was so loud that early sailors heard it kilometres offshore.",
          "According to the dictionary, a bird is a warm-blooded animal with feathers.",
          "In this essay, I will tell you three reasons why birds are important.",
          "Since the beginning of history, animals have lived on Earth.",
        ],
        correctIndex: 0,
        explanation: "A vivid historical detail creates curiosity right away without relying on clichés.",
        hint: "Which sentence makes you picture something surprising?",
        wrongAnswerNote: "Dictionary definitions, 'In this essay...', and 'Since the beginning of history' are weak clichés.",
      },
      {
        id: "w8-tue-pq-2",
        prompt: "Which sentence is a REAL, arguable thesis statement (not just a topic announcement)?",
        options: [
          "Intermediate schools should teach basic coding every week because it builds logical problem-solving, creativity, and digital safety.",
          "This essay will discuss coding in intermediate schools.",
          "Coding is a very popular subject around the world.",
          "Have you ever wondered what coding is?",
        ],
        correctIndex: 0,
        explanation: "It takes a clear stance ('should teach basic coding every week') and previews three defensible reasons.",
        hint: "Which sentence could another person reasonably argue against?",
        wrongAnswerNote: "Facts, questions, and 'This essay will discuss...' are not arguable theses.",
      },
      {
        id: "w8-tue-pq-3",
        prompt: "What is the job of the 'context bridge' between the hook and the thesis?",
        options: [
          "Connect the engaging hook smoothly to the specific debate and explain why it matters",
          "Prove all three body arguments in full detail",
          "List every source in alphabetical order",
          "Repeat the hook in different words",
        ],
        correctIndex: 0,
        explanation: "The bridge narrows the reader's focus from the broad hook down to the exact claim in your thesis.",
        hint: "Think of what a real bridge does between two sides.",
        wrongAnswerNote: "Detailed proof belongs in the body paragraphs, not the introduction.",
      },
      {
        id: "w8-tue-pq-4",
        prompt: "Which hook uses a 'thought-provoking question' effectively (instead of a flat yes/no question)?",
        options: [
          "What would happen to Auckland's morning traffic if half of all intermediate students cycled safely to school?",
          "Do you like riding bikes?",
          "What is a bicycle?",
          "Is traffic bad?",
        ],
        correctIndex: 0,
        explanation: "An open 'What would happen if...' question invites the reader to imagine a real-world scenario.",
        hint: "Avoid simple yes/no questions like 'Do you like...?'",
        wrongAnswerNote: "Simple yes/no or trivial questions do not generate real curiosity.",
      },
      {
        id: "w8-tue-pq-5",
        prompt: "Where does the thesis statement usually sit in a standard essay introduction?",
        options: [
          "At the end of the introduction paragraph",
          "As the very first word of the essay",
          "Hidden inside the second body paragraph",
          "Only in the conclusion",
        ],
        correctIndex: 0,
        explanation: "Placing the thesis at the end of the introduction lets it launch smoothly into the first body paragraph.",
        hint: "Remember the narrow tip at the bottom of the funnel.",
        wrongAnswerNote: "Putting the thesis at the bottom of the intro gives the reader a clear roadmap.",
      },
      {
        id: "w8-tue-pq-6",
        prompt: "Why is \"Since the dawn of time, humans have needed sleep\" a weak hook for an essay on school start times?",
        options: [
          "It is far too broad and states an obvious cliché that takes too long to reach the real topic",
          "It is factually false",
          "It uses too many technical terms",
          "It is a rhetorical question",
        ],
        correctIndex: 0,
        explanation: "Overly sweeping openers ('Since the dawn of time...') waste space before getting to the specific issue.",
        hint: "Does 'the dawn of time' connect directly to intermediate school start times?",
        wrongAnswerNote: "Start close to the actual issue with a vivid fact or scene.",
      },
      {
        id: "w8-tue-pq-7",
        prompt: "Which sentence should be REMOVED from an introduction because it gives away detailed body-paragraph evidence too early?",
        options: [
          "In paragraph two, I will quote Dr Smith's 2023 table showing 42 minutes of REM sleep gained across 18 schools.",
          "Across New Zealand, tired students struggle to focus during first-period maths.",
          "Schools and families increasingly debate whether an 8:30 am bell suits growing adolescents.",
          "Shifting the school day to 9:15 am would boost concentration, mood, and morning safety.",
        ],
        correctIndex: 0,
        explanation: "Save detailed statistics and expert quotes for your body paragraphs — keep the introduction crisp and focused.",
        hint: "Which sentence belongs inside a PEEL body paragraph rather than the intro?",
        wrongAnswerNote: "The other three sentences form a clean Hook -> Bridge -> Thesis funnel.",
      },
      {
        id: "w8-tue-pq-8",
        prompt: "Hook: \"One in three packed school lunches in NZ ends up with single-use plastic wrappers in the bin.\" Which sentence is the best CONTEXT BRIDGE to a thesis on reusable lunchboxes?",
        options: [
          "While pre-packaged snacks save busy parents minutes in the morning, schools are now struggling to manage mountains of daily landfill waste.",
          "Apples and bananas are healthy fruits.",
          "My lunchbox is blue and has three compartments.",
          "Plastic was invented in the nineteenth century.",
        ],
        correctIndex: 0,
        explanation: "It acknowledges both sides of the real-world tension (convenience vs. waste) and leads directly to the thesis.",
        hint: "Look for the sentence that links the lunch-wrapper fact to the school waste debate.",
        wrongAnswerNote: "Personal lunchbox colours or general fruit facts do not bridge toward the argument.",
      },
      {
        id: "w8-tue-pq-9",
        prompt: "How can you fix the weak thesis \"Homework is bad\" so it works for a Year 7 persuasive essay?",
        options: [
          "Replace heavy nightly homework with twenty minutes of daily reading so Year 7 students gain literacy without burning out.",
          "Homework is very, very bad and nobody likes it.",
          "In this essay I will explain that homework is bad.",
          "Homework is a topic that teachers give to students.",
        ],
        correctIndex: 0,
        explanation: "A strong thesis is specific, balanced, and proposes a clear reason or alternative rather than vague emotion.",
        hint: "Look for specificity and clear reasoning.",
        wrongAnswerNote: "Adding 'very, very' does not make a vague opinion into a strong thesis.",
      },
      {
        id: "w8-tue-pq-10",
        prompt: "A writer uses a vivid 1-sentence scene ('The stadium fell silent as the scoreboard blinked 0:03...') to open an essay on teamwork. Which hook technique is this?",
        options: ["A vivid mini-scene / anecdote", "A dictionary definition", "A statistical citation", "A bibliography entry"],
        correctIndex: 0,
        explanation: "Dropping the reader into a concrete moment ('show, don't tell') creates immediate engagement.",
        hint: "It paints a quick picture you can see and hear.",
        wrongAnswerNote: "No numbers or dictionary definitions appear in that sentence.",
      },
      {
        id: "w8-tue-pq-11",
        prompt: "Write a 3-sentence funnel introduction (Hook -> Context Bridge -> Thesis) for this prompt: \"Should every Year 7 student spend one afternoon a week doing outdoor community or environmental projects?\"",
        multiline: true,
        placeholder: "Hook: ...\nContext Bridge: ...\nThesis: ...",
      },
    ],
  },
};

// ---------------------------------------------------------------------------------------------
// Saturday: Cohesion, Transitions & Sentence Variety (Oxford P2 pp. 253-256)
// ---------------------------------------------------------------------------------------------

export const W8_SAT_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Choose accurate transition words for addition, contrast, cause/effect, and examples (Oxford P2, pp. 254-256).",
    "Avoid overusing transitions and punctuate conjunctive adverbs (however, therefore, consequently) without comma splices.",
    "Build cohesion between sentences using clear pronoun links (Oxford P2, p. 253) and varied sentence openings/lengths.",
  ],
  // Scribbr, verified 2026-12-27: ~326K views on watch page, oEmbed HTTP 200.
  video: {
    title: "How to use Transition Words and Sentences in Essays (Scribbr)",
    videoUrlEn: "CpDTxvxuFpM",
    videoUrlVi: "",
    durationMinutes: 5,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/cohesion-lab.html",
    missions: [
      {
        id: "w8-sat-sim-1",
        task: "In Part 1, match all 5 sentences with the exact logical transition (cause/effect, contrast, addition, surprising contrast, example).",
        expected: "Consequently (cause->effect), In contrast (difference), Furthermore (addition), Nevertheless (surprising contrast), for instance (example).",
      },
      {
        id: "w8-sat-sim-2",
        task: "In Part 2, repair all 3 choppy or overstuffed drafts using varied sentence openings and clean pronoun cohesion.",
        expected: "Combining choppy actions and replacing repeated nouns with clear pronouns improves flow without comma splices.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Scribbr",
      title: "How to use Transition Words and Sentences in Essays | Scribbr",
      url: "https://www.youtube.com/watch?v=CpDTxvxuFpM",
      note: "Checked 2026-12-27: ~326K views, oEmbed 200. Explains choosing transitions by logical link, warning not to start every sentence with a transition, and using topic sentences to bridge paragraphs.",
    },
  ],
  visualModel: {
    description:
      "Cohesion is the invisible glue that makes sentences and paragraphs flow smoothly from one idea to the next.\n1. Transition words by job (Oxford P2, pp. 254-256): Addition (furthermore, in addition), Contrast (however, in contrast, nevertheless), Cause/Effect (therefore, consequently, as a result), Example (for instance, for example). Use them ONLY when they clarify the link — never start every sentence with one.\n2. Punctuation check: Conjunctive adverbs (however, therefore, consequently, nevertheless) start a new sentence or follow a semicolon, followed by a comma — NEVER join two sentences with just a comma.\n3. Sentence variety & pronoun cohesion (Oxford P2, p. 253): Mix short punchy sentences with longer complex ones, vary openings (time/place phrases, subordinate clauses), and use clear pronouns to avoid repeating the same noun.",
    glossary: [
      { en: "cohesion", vi: "", note: "how smoothly sentences and paragraphs connect to guide the reader" },
      { en: "transition word", vi: "", note: "a linker showing logical relationship (addition, contrast, cause/effect, example)" },
      { en: "sentence variety", vi: "", note: "mixing sentence lengths and openings so writing does not sound robotic or choppy" },
      { en: "comma splice", vi: "", note: "joining two complete sentences with only a comma (e.g. 'It rained, therefore we stayed in.')" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w8-sat-coh-mc-1",
        prompt: "What important warning does the Scribbr video give about transition words?",
        options: [
          "Do not overuse them — never start every single sentence with a transition phrase; only include one when it makes the meaning clearer",
          "Put at least two transition words in every sentence",
          "Never use transition words in body paragraphs",
          "Only use 'First, Second, Third' in every essay",
        ],
        correctIndex: 0,
        explanation: "Overusing transitions makes writing feel clunky and robotic; use a transition only when the logical link needs a signpost.",
        hint: "Recall the 'But watch out...' tip in the video.",
        teacherNote: "Directly rewards watching the Scribbr video.",
      },
      {
        id: "w8-sat-coh-mc-2",
        prompt: "According to the video, how does a paragraph's topic sentence often act as a transition?",
        options: [
          "It moves the reader smoothly from the point of the previous paragraph to the new paragraph's focus",
          "It repeats the title of the essay word for word",
          "It ends the paragraph with a question mark",
          "It lists three unrelated facts",
        ],
        correctIndex: 0,
        explanation: "A transition topic sentence glances back at the previous section while introducing the new paragraph's focus.",
        hint: "Think of how the video links pre-Braille systems to Braille's invention.",
        teacherNote: "Connects paragraph-level cohesion to sentence transitions.",
      },
      {
        id: "w8-sat-coh-mc-3",
        prompt: "True or False: 'Consequently,' and 'Nevertheless,' can be swapped freely because they show the same logical relationship.",
        options: [
          "False — 'Consequently' shows cause -> effect, while 'Nevertheless' shows a surprising contrast",
          "True — both just mean 'and'",
          "True — both introduce examples",
          "False — neither can start a sentence",
        ],
        correctIndex: 0,
        explanation: "Picking the wrong logical category flips your meaning; always match the transition to the exact relationship.",
        hint: "Compare 'It rained; consequently, we got wet' vs. 'It rained; nevertheless, we played.'",
        teacherNote: "Targets mismatched transition usage.",
      },
    ],
    openChecks: [
      {
        id: "w8-sat-coh-oc-1",
        question: "Combine these three choppy sentences into ONE smooth, varied sentence: \"The bell rang. We packed our laptops. We hurried to the lab.\"",
        answer: "Example: \"When the bell rang, we packed our laptops and hurried to the lab.\"",
        insight: "Starting with a subordinate clause ('When the bell rang,') breaks up repetitive 'Subject + verb' openings.",
        freeText: true,
        teacherNote: "Accept any grammatically sound combined sentence with no comma splice.",
      },
    ],
    flashcards: [
      { id: "w8-sat-coh-fc-1", front: "Cause -> Effect markers", back: "Therefore, / Consequently, / As a result," },
      { id: "w8-sat-coh-fc-2", front: "Contrast markers", back: "However, / In contrast, / Nevertheless, / On the other hand," },
      { id: "w8-sat-coh-fc-3", front: "Addition markers", back: "Furthermore, / In addition, / Moreover," },
      { id: "w8-sat-coh-fc-4", front: "Semicolon + adverb rule", back: "It rained heavily; consequently, the match was postponed." },
    ],
  },
  practice: {
    kind: "textbook",
    textbookName: "Oxford English Grammar Course: Advanced",
    pageNumber: 254,
    exerciseNumber: "P2 pp. 253-256 (Pronoun cohesion & Linking clauses/adverbs) — PDF pp. 265-268",
    description:
      "Original Year 7 practice on transition accuracy, comma-splice avoidance, pronoun cohesion, and sentence variety aligned to Oxford Part 2 (pp. 253-256). For extra printable paper practice from your copy of the book, print book pages 253-256 (PDF pages 265-268).",
    items: [
      {
        id: "w8-sat-pq-1",
        prompt: "Choose the transition that fits the logic: \"The battery dropped below 5%. ___, the drone triggered an automatic return-to-home landing.\"",
        options: ["Consequently,", "However,", "For instance,", "In contrast,"],
        correctIndex: 0,
        explanation: "Low battery CAUSED the automatic landing, so cause-and-effect 'Consequently,' fits.",
        hint: "Is the second sentence a result of the first?",
        wrongAnswerNote: "'However' and 'In contrast' would falsely suggest opposition.",
      },
      {
        id: "w8-sat-pq-2",
        prompt: "Choose the best transition: \"Mars has almost no global magnetic field. ___, Earth is wrapped in a protective magnetosphere.\"",
        options: ["In contrast,", "Therefore,", "Furthermore,", "For example,"],
        correctIndex: 0,
        explanation: "Compares two opposite planetary features -> 'In contrast,'.",
        hint: "Are Mars and Earth being shown as similar or opposite?",
        wrongAnswerNote: "'Therefore' implies Earth has a magnetosphere because Mars does not.",
      },
      {
        id: "w8-sat-pq-3",
        prompt: "Choose the best transition: \"The test was tough. ___, almost the entire class scored above 80%.\"",
        options: ["Nevertheless,", "Therefore,", "In addition,", "For instance,"],
        correctIndex: 0,
        explanation: "Scoring above 80% despite a tough test is a surprising contrast -> 'Nevertheless,'.",
        hint: "Does the result go against what you might expect from a tough test?",
        wrongAnswerNote: "'Therefore' would mean the test's difficulty caused the high scores.",
      },
      {
        id: "w8-sat-pq-4",
        prompt: "Which sentence punctuates 'therefore' WITHOUT a comma splice (Oxford P2, pp. 254-256)?",
        options: [
          "The ferry was delayed; therefore, we caught the bus instead.",
          "The ferry was delayed, therefore, we caught the bus instead.",
          "The ferry was delayed, therefore we caught the bus instead.",
          "The ferry was delayed therefore, we caught the bus instead.",
        ],
        correctIndex: 0,
        explanation: "'Therefore' is a conjunctive adverb, so it needs a semicolon (or full stop) before it and a comma after it.",
        hint: "Can a comma alone join two full sentences before 'therefore'?",
        wrongAnswerNote: "Using only a comma before 'therefore' creates a comma splice.",
      },
      {
        id: "w8-sat-pq-5",
        prompt: "Choose the best addition marker: \"Planting trees along streams cools the water for native fish. ___, the roots stop riverbanks from eroding.\"",
        options: ["Furthermore,", "However,", "Otherwise,", "Instead,"],
        correctIndex: 0,
        explanation: "'Furthermore,' adds a second supporting benefit in the same direction.",
        hint: "Both sentences give benefits of planting trees.",
        wrongAnswerNote: "'However' and 'Instead' signal contrast.",
      },
      {
        id: "w8-sat-pq-6",
        prompt: "Which revision improves sentence variety without losing meaning? Draft: \"Tama opened the gate. Tama heard a rustle. Tama froze on the path.\"",
        options: [
          "Opening the gate, Tama heard a sudden rustle and froze on the path.",
          "Tama opened the gate and Tama heard a rustle and Tama froze on the path.",
          "However, Tama opened the gate. Therefore, Tama heard a rustle. Furthermore, Tama froze.",
          "Gate opened. Rustle heard. Path frozen.",
        ],
        correctIndex: 0,
        explanation: "Varying the opening with a participle phrase ('Opening the gate,') removes repetitive 'Tama... Tama... Tama...' starts.",
        hint: "Look for smooth flow without repeating 'Tama' three times or stuffing fake transitions.",
        wrongAnswerNote: "Fake transitions ('However/Therefore') distort the simple sequence of actions.",
      },
      {
        id: "w8-sat-pq-7",
        prompt: "Which sentence uses a clear cohesive pronoun (Oxford P2, p. 253) instead of clunky repetition?",
        options: [
          "The kākāpō is flightless, yet it can climb tall rimu trees with ease.",
          "The kākāpō is flightless, yet the kākāpō can climb tall rimu trees with ease.",
          "The kākāpō is flightless, yet they can climb tall rimu trees with ease.",
          "The kākāpō is flightless, yet this can climb tall rimu trees with ease.",
        ],
        correctIndex: 0,
        explanation: "Singular 'it' clearly refers back to 'The kākāpō' without repeating the noun.",
        hint: "Check number agreement ('The kākāpō' is singular).",
        wrongAnswerNote: "'They' mismatches singular 'The kākāpō', and 'this' is vague.",
      },
      {
        id: "w8-sat-pq-8",
        prompt: "Which topic sentence best bridges from a paragraph on solar flares to a new paragraph on how engineers protect power grids?",
        options: [
          "While solar flares and CMEs cannot be stopped, engineers have developed practical ways to shield power grids from their effects.",
          "Power grids have many metal wires and towers.",
          "In conclusion, power grids are important.",
          "Furthermore, electricity is very useful.",
        ],
        correctIndex: 0,
        explanation: "The 'While...' clause glances back at the previous paragraph and smoothly launches the new engineering focus.",
        hint: "Look for a sentence that connects BOTH the previous topic and the new topic.",
        wrongAnswerNote: "A good transition topic sentence links old information to new information.",
      },
      {
        id: "w8-sat-pq-9",
        prompt: "Why is this paragraph weak even though every sentence is grammatically correct? \"First, pack water. Second, pack a map. Third, pack a hat. Fourth, pack snacks. Fifth, tell your family.\"",
        options: [
          "Every sentence uses the exact same length and mechanical transition pattern, making it sound robotic",
          "It uses too many semicolons",
          "It has ambiguous pronouns",
          "It uses passive voice",
        ],
        correctIndex: 0,
        explanation: "Varying sentence length and grouping related items creates natural rhythm and better readability.",
        hint: "Read it aloud — how does the rhythm sound?",
        wrongAnswerNote: "Short sentences are great for emphasis, but five identical ones in a row feel choppy.",
      },
      {
        id: "w8-sat-pq-10",
        prompt: "Choose the sentence that uses 'for instance' with clean punctuation:",
        options: [
          "Several Auckland volcanoes — for instance, Maungawhau and Rangitoto — offer panoramic harbour views.",
          "Several Auckland volcanoes for instance Maungawhau and Rangitoto offer views.",
          "Several Auckland volcanoes. For instance, Maungawhau and Rangitoto.",
          "Several Auckland volcanoes, for instance, Maungawhau, and Rangitoto offer views.",
        ],
        correctIndex: 0,
        explanation: "Setting off the interrupting example phrase cleanly keeps the main subject and verb connected.",
        hint: "Check that the sentence is complete (not a fragment) and clearly punctuates the interrupting example.",
        wrongAnswerNote: "'For instance, Maungawhau and Rangitoto.' has no verb — it is a sentence fragment.",
      },
      {
        id: "w8-sat-pq-11",
        prompt: "Rewrite this choppy paragraph into 2 smooth, cohesive sentences using at least one accurate transition and varied openings: \"Solar panels generate clean energy. Solar panels work best in sunny weather. Cloud cover reduces output. Modern batteries store extra power for cloudy days.\"",
        multiline: true,
        placeholder: "Your 2 smooth, cohesive sentences...",
      },
    ],
  },
};
