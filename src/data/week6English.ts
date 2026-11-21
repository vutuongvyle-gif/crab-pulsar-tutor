import type { Lesson } from "@/types/curriculum";

/**
 * Week 6 English lessons rebuilt on the Oxford English Grammar Course: Advanced (private family copy,
 * never committed), matched in docs/english-ingestion/match-report.md. Explanations, examples and
 * exercises are original, written in the book's exercise styles (gap-fill, correct or not, choose the
 * correct form, cross out the wrong word, rewrite) and pitched at Year 7. English only: no Vietnamese.
 *
 * - Tuesday: book Section 12 comparison (as ... as; -er/-est or more/most) and Part 2 linking clauses
 *   (conjunctions vs adverbs, no comma splice), plus the lesson's own block vs point-by-point structure.
 * - Saturday: book Section 12 adjective or adverb, adjective order, -ed/-ing adjectives and as ... as,
 *   plus the lesson's own show-don't-tell and figurative language.
 * Concept checks follow the video transcripts (read 2026-11-21).
 */

type EnglishStandard = Pick<
  Lesson,
  "learningIntentions" | "video" | "requireSimulator" | "virtualLab" | "teacherResources" | "visualModel" | "conceptCheck" | "practice"
>;

// ---------------------------------------------------------------------------------------------
// Tuesday: Comparing & contrasting structures
// ---------------------------------------------------------------------------------------------

export const W6_TUE_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Form comparatives and superlatives correctly (cuter, bigger, shorter, shinier, more magnificent).",
    "Use contrast words accurately and punctuate them correctly: whereas, while, although, however, despite.",
    "Plan a comparison paragraph using block or point-by-point structure.",
  ],
  // Khan Academy, checked 2026-11-21 on the YouTube watch page: 7:40 (460 s), 150,946 views, embeddable.
  video: {
    title: "Forming comparative and superlative modifiers (Khan Academy)",
    videoUrlEn: "Mxblg8xKBoc",
    videoUrlVi: "",
    durationMinutes: 8,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/comparison-lab.html",
    missions: [
      {
        id: "w6-tue-sim-1",
        task: "In Part 1, find the rule for at least five adjectives. Make sure one of them doubles its last letter and one changes y to i.",
        expected: "For example big → bigger, biggest (double the consonant) and funny → funnier, funniest (y → i).",
      },
      {
        id: "w6-tue-sim-2",
        task: "In Part 2, try all four contrast words on the rugby and football facts. Which two do not work, and why?",
        expected: "\"however\" after a comma (a comma splice) and \"Despite\" + a whole clause. \"whereas\" and \"Although\" both work.",
      },
      {
        id: "w6-tue-sim-3",
        task: "Use the cats and dogs facts. Write one sentence with whereas and one with However.",
        expected: "Cats sleep most of the day, whereas dogs need a long walk every day. / Cats sleep most of the day. However, dogs need a long walk every day.",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Khan Academy",
      title: "Forming comparative and superlative modifiers",
      url: "https://www.youtube.com/watch?v=Mxblg8xKBoc",
      note:
        "The lesson video. Checked 2026-11-21: 7:40, 150,946 views, oEmbed 200, playable in embeds. Transcript read in full: one syllable ending in e adds -r/-st (cute, cuter, cutest, 01:30); one syllable, one vowel, one final consonant doubles it (big, bigger, biggest, 02:14); two vowels or two final consonants just add -er/-est (sweet, short, 03:50); two syllables ending in y change y to i (shiny, shinier, 04:30); longer words use more/most (magnificent, 05:12). The video simplifies: some two-syllable words also take -er (quieter, simpler), so the questions avoid those words.",
    },
    {
      platform: "YouTube · BBC Learning English",
      title: "Grammar: Linking words of contrast - BBC English Masterclass",
      url: "https://www.youtube.com/watch?v=M_2N2Ts8DxQ",
      note:
        "Extra video for the contrast-words part. Checked 2026-11-21: 3:03, 115,373 views, embeddable. Transcript read: however (new clause, comma), although/though/even though (subordinate clause), despite/in spite of (+ noun or -ing), while/whilst (joins two contrasting clauses).",
    },
  ],
  visualModel: {
    description:
      "Comparing two things: add -er or use more (Kiri is taller than Tama; this book is more interesting). Comparing three or more: add -est or use most (the tallest in the class). Spelling: cute → cuter, big → bigger, short → shorter, shiny → shinier, magnificent → more magnificent. Same amount: as tall as.\nContrasting: whereas, while and although join two clauses in one sentence with a comma. However starts a new sentence (or follows a semicolon) and is followed by a comma. Despite is followed by a noun or an -ing word, never a whole clause.\nStructure: block = all about A, then all about B. Point-by-point = one feature at a time for both.",
    glossary: [
      { en: "comparative", vi: "", note: "the form used to compare two things: taller, more careful" },
      { en: "superlative", vi: "", note: "the form used to pick out one from three or more: tallest, most careful" },
      { en: "contrast word", vi: "", note: "a word that shows a difference: whereas, while, although, however, despite" },
      { en: "comma splice", vi: "", note: "two sentences joined only by a comma, e.g. \"It rained, however we played.\" (wrong)" },
      { en: "block structure", vi: "", note: "a comparison that covers all points about one subject, then all points about the other" },
      { en: "point-by-point structure", vi: "", note: "a comparison that moves back and forth between subjects, one feature at a time" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w6-tue-compare-contrast-mc-1",
        prompt: "In the video, cute becomes cuter and cutest. Which rule explains this?",
        options: [
          "It has one syllable and ends in e, so just add -r and -st",
          "Double the last letter and add -er",
          "Change the e to i and add -er",
          "Put more and most in front",
        ],
        correctIndex: 0,
        explanation: "Cute already ends in e, so you only add -r (cuter) and -st (cutest).",
        hint: "Look at the last letter of cute.",
        teacherNote: "Choosing \"double the last letter\" mixes up the cute rule with the big → bigger rule.",
      },
      {
        id: "w6-tue-compare-contrast-mc-2",
        prompt: "Why does big become bigger, not biger?",
        options: [
          "It has one syllable and one vowel, and ends in one consonant, so the consonant doubles",
          "All short words double their last letter",
          "Because big ends in e",
          "Because big is irregular, like good → better",
        ],
        correctIndex: 0,
        explanation: "One syllable + one vowel + one final consonant: double it. Short and sweet do not double (shorter, sweeter) because they have two final consonants or two vowels.",
        hint: "The video compares big with short and sweet.",
        teacherNote: "\"All short words double\" overgeneralises: short → shorter, sweet → sweeter.",
      },
      {
        id: "w6-tue-compare-contrast-mc-3",
        prompt: "Using the video's rule, what is the comparative of shiny?",
        options: ["shinier", "shinyer", "shinnier", "shineyer"],
        correctIndex: 0,
        explanation: "Shiny has two syllables and ends in y, so the y changes to i: shinier, shiniest.",
        hint: "What happens to the y?",
        teacherNote: "\"shinyer\" keeps the y; the y → i spelling change is the point of this rule.",
      },
      {
        id: "w6-tue-compare-contrast-mc-4",
        prompt: "The video says long words like magnificent use more and most. Which phrase is correct?",
        options: ["the most magnificent castle", "the magnificentest castle", "the more magnificentest castle", "the most magnificenter castle"],
        correctIndex: 0,
        explanation: "Long adjectives keep their form and take most in front: the most magnificent castle.",
        hint: "Long words do not get an ending.",
        teacherNote: "Any option with both most/more and an ending shows the student is doubling up the comparison.",
      },
    ],
    openChecks: [
      {
        id: "w6-tue-compare-contrast-open-1",
        question: "At the end of the video, the presenter compares two gross meals using a new two-syllable word ending in y. Use the same rule with tiny: what are its comparative and superlative, and why?",
        answer: "tinier and tiniest. Tiny has two syllables and ends in y, so the y changes to i before -er and -est, just like shiny → shinier.",
        insight: "Knowing the rule lets you form comparatives of words you have never seen before.",
        freeText: true,
        teacherNote: "\"more tiny\" shows the student is defaulting to more instead of checking syllables and the final letter.",
      },
    ],
    flashcards: [
      { id: "w6-tue-compare-contrast-fc-1", front: "Block structure", back: "All points about Subject A, then all points about Subject B." },
      { id: "w6-tue-compare-contrast-fc-2", front: "Point-by-point structure", back: "Alternates between Subject A and Subject B, one feature at a time." },
      { id: "w6-tue-compare-contrast-fc-3", front: "Contrast transition words", back: "whereas, however, on the other hand, in contrast." },
      { id: "w6-tue-compare-contrast-fc-4", front: "big, shiny, magnificent", back: "bigger / biggest; shinier / shiniest; more / most magnificent" },
      { id: "w6-tue-compare-contrast-fc-5", front: "However vs whereas", back: "\"It rained. However, we played.\" / \"I like tea, whereas she likes coffee.\"" },
    ],
  },
  practice: {
    kind: "textbook",
    description:
      "Build comparatives, choose and punctuate contrast words, then plan a comparison using block or point-by-point structure.",
    items: [
      {
        id: "w6-tue-pq-1",
        prompt: "Which is the comparative of hot?",
        options: ["hotter", "hoter", "hottest", "hotest"],
        correctIndex: 0,
        explanation: "Hot has one syllable, one vowel and ends in one consonant, so the t doubles: hotter. Hottest is the superlative.",
        hint: "Is it comparing two things or picking out one from many?",
        wrongAnswerNote: "\"hoter\" forgets to double the t; \"hottest\" is the superlative, not the comparative.",
      },
      {
        id: "w6-tue-pq-2",
        prompt: "Complete: \"Kiri is ___ than her brother.\"",
        options: ["taller", "more tall", "tallest", "the tallest"],
        correctIndex: 0,
        explanation: "Two people are compared with than, and tall is a short word: taller.",
        hint: "\"than\" tells you it is a comparison of two.",
        wrongAnswerNote: "Superlatives (tallest) pick one from a group and never go with than.",
      },
      {
        id: "w6-tue-pq-3",
        prompt: "Complete: \"Mount Everest is the ___ mountain in the world.\"",
        options: ["highest", "higher", "most high", "more higher"],
        correctIndex: 0,
        explanation: "One mountain is picked out from all the mountains in the world, so it is the superlative: highest.",
        hint: "How many mountains are being compared?",
        wrongAnswerNote: "\"more higher\" uses two comparison markers at once.",
      },
      {
        id: "w6-tue-pq-4",
        prompt: "Correct or not? Choose the one correct sentence.",
        options: [
          "This puzzle is easier than the last one.",
          "This puzzle is more easier than the last one.",
          "This puzzle is easyer than the last one.",
          "This puzzle is the easiest than the last one.",
        ],
        correctIndex: 0,
        explanation: "Easy has two syllables and ends in y: easier. Never use more with an -er word.",
        hint: "Easy follows the same rule as shiny.",
        wrongAnswerNote: "\"more easier\" doubles the comparison; \"the easiest than\" mixes a superlative with than.",
      },
      {
        id: "w6-tue-pq-5",
        prompt: "Which sentence means the two bags weigh the same?",
        options: ["My bag is as heavy as yours.", "My bag is heavier than yours.", "My bag is not as heavy as yours.", "My bag is the heaviest."],
        correctIndex: 0,
        explanation: "as ... as means the same amount: as heavy as.",
        hint: "Which pattern shows equal amounts?",
        wrongAnswerNote: "\"not as heavy as\" means less heavy, not the same.",
      },
      {
        id: "w6-tue-pq-6",
        prompt: "Complete: \"Tama loves winter, ___ his sister prefers summer.\"",
        options: ["whereas", "however", "despite", "in spite of"],
        correctIndex: 0,
        explanation: "Whereas joins two contrasting clauses in one sentence after a comma.",
        hint: "You need a word that can join two clauses after a comma.",
        wrongAnswerNote: "However after a comma makes a comma splice; despite and in spite of cannot be followed by a whole clause.",
      },
      {
        id: "w6-tue-pq-7",
        prompt: "Which sentence is punctuated correctly?",
        options: [
          "It was raining. However, we played outside.",
          "It was raining, however we played outside.",
          "It was raining however, we played outside.",
          "It was raining, however, we played outside.",
        ],
        correctIndex: 0,
        explanation: "However is not a joining word, so it starts a new sentence (or follows a semicolon) and is followed by a comma.",
        hint: "Can however join two sentences with only commas?",
        wrongAnswerNote: "A comma before however still leaves two sentences stuck together with a comma: a comma splice.",
      },
      {
        id: "w6-tue-pq-8",
        prompt: "Complete: \"___ the rain, we played outside.\"",
        options: ["Despite", "Although", "However", "Whereas"],
        correctIndex: 0,
        explanation: "\"the rain\" is a noun, not a clause, so you need despite (or in spite of).",
        hint: "Is \"the rain\" a whole clause with a verb?",
        wrongAnswerNote: "Although needs a clause with a verb: \"Although it was raining, ...\".",
      },
      {
        id: "w6-tue-pq-9",
        prompt: "Which word CANNOT complete this sentence? \"___ he was tired, he finished his homework.\"",
        options: ["Although", "Even though", "Though", "Despite"],
        correctIndex: 3,
        explanation: "\"he was tired\" is a clause, and despite cannot be followed by a clause. The other three can.",
        hint: "Three of these can introduce a clause. One needs a noun or -ing word.",
        wrongAnswerNote: "Although, even though and though all introduce a clause correctly; check what follows despite.",
      },
      {
        id: "w6-tue-pq-10",
        prompt: "Which sentence means the same as \"Cats are quieter than dogs.\"?",
        options: ["Dogs are not as quiet as cats.", "Dogs are as quiet as cats.", "Cats are not as quiet as dogs.", "Dogs are the quietest."],
        correctIndex: 0,
        explanation: "If cats are quieter, then dogs are not as quiet as cats.",
        hint: "Turn the comparison around: start with dogs.",
        wrongAnswerNote: "\"Cats are not as quiet as dogs\" reverses the meaning.",
      },
      {
        id: "w6-tue-pq-11",
        prompt: "A paragraph describes everything about cats first, then everything about dogs. Which structure is this?",
        options: ["Block structure", "Point-by-point structure", "Chronological order", "Cause and effect"],
        correctIndex: 0,
        explanation: "All of A, then all of B, is block structure.",
        hint: "Does it switch back and forth, or finish one subject first?",
        wrongAnswerNote: "Point-by-point would switch between cats and dogs for each feature.",
      },
      {
        id: "w6-tue-pq-12",
        prompt: "Ana writes: \"Of my three friends, Sione is the funnier.\" What should it be?",
        options: [
          "the funniest, because there are three friends",
          "the more funny",
          "the funnyest",
          "It is already correct.",
        ],
        correctIndex: 0,
        explanation: "With three or more, use the superlative: the funniest.",
        hint: "How many friends are being compared?",
        wrongAnswerNote: "The comparative is for two things; \"funnyest\" forgets the y → i change.",
      },
      {
        id: "w6-tue-compare-contrast-ta-1",
        prompt: "Plan a block-structure paragraph comparing two sports of your choice. List the points you would cover for Sport A, then Sport B.",
        multiline: true,
        placeholder: "Sport A: ...\nSport B: ...",
      },
      {
        id: "w6-tue-compare-contrast-ta-2",
        prompt: "Combine these two sentences using a contrast transition word: 'Football is played with feet. Basketball is played with hands.'",
        multiline: true,
        placeholder: "Type your combined sentence...",
      },
      {
        id: "w6-tue-compare-contrast-ta-3",
        prompt:
          "Identify whether this paragraph uses block or point-by-point structure, and explain why: 'Cats are independent and sleep most of the day. Dogs, on the other hand, are social and need daily walks.'",
        multiline: true,
        placeholder: "Structure: ...\nReason: ...",
      },
      {
        id: "w6-tue-compare-contrast-ta-4",
        prompt: "Write one sentence comparing two school subjects using a comparative (for example harder, more interesting) and the word whereas.",
        multiline: true,
        placeholder: "Type your sentence...",
      },
    ],
  },
};

// ---------------------------------------------------------------------------------------------
// Saturday: Descriptive craft: show, don't tell
// ---------------------------------------------------------------------------------------------

export const W6_SAT_ENGLISH: EnglishStandard = {
  learningIntentions: [
    "Put adjectives in the right order: opinion, size, age, shape, colour, origin, material, purpose.",
    "Choose between -ed and -ing adjectives, and between adjectives and adverbs.",
    "Use the five senses, simile, metaphor and personification to show rather than tell.",
  ],
  // Khan Academy, checked 2026-11-21 on the YouTube watch page: 5:49 (349 s), 269,292 views, embeddable.
  video: {
    title: "Adjective order (Khan Academy)",
    videoUrlEn: "7sHbB9VQBgo",
    videoUrlVi: "",
    durationMinutes: 6,
  },
  requireSimulator: true,
  virtualLab: {
    src: "/sims/description-builder.html",
    missions: [
      {
        id: "w6-sat-sim-1",
        task: "In Part 1, build at least three noun phrases. Which kind of adjective always comes first?",
        expected: "Opinion (for example \"the friendly big brown dog\", \"the comfortable white running shoes\").",
      },
      {
        id: "w6-sat-sim-2",
        task: "Build the phrases for the boots and the table. Write both down.",
        expected: "the new black leather boots; the small round wooden table.",
      },
      {
        id: "w6-sat-sim-3",
        task: "In Part 2, do four sentences. Then explain the difference between bored and boring in your own words.",
        expected: "-ed tells how a person feels (I was bored); -ing describes the thing that causes the feeling (the film was boring).",
      },
    ],
    extensions: [],
  },
  teacherResources: [
    {
      platform: "YouTube · Khan Academy",
      title: "Adjective order",
      url: "https://www.youtube.com/watch?v=7sHbB9VQBgo",
      note:
        "The lesson video. Checked 2026-11-21: 5:49, 269,292 views, oEmbed 200, playable in embeds. Transcript read in full: \"French old white house\" sounds wrong (00:00); the order is determiner, opinion, size, age, shape, colour, origin, material, purpose, then the noun, remembered as \"DOSASCOMP\" (00:57); example \"the cool big old square black Texan leather riding mower\" (03:17); usually no more than three adjectives (03:32); a comma between two adjectives from the same category, \"the exciting, unparalleled green dragon\" (03:48).",
    },
  ],
  visualModel: {
    description:
      "\"Telling\" states a fact directly: \"He was scared.\" \"Showing\" reveals it through sensory detail and action: \"His hands trembled, and his heart hammered against his ribs.\"\nPrecise description needs the right words in the right order. Adjectives go opinion → size → age → shape → colour → origin → material → purpose → noun: \"a lovely little old wooden boat\". Use -ed for how someone feels (bored, amazed) and -ing for what causes it (boring, amazing). Adverbs describe actions: \"she whispered softly\". Similes compare with like or as ... as: \"as quiet as snow\".",
    glossary: [
      { en: "show, don't tell", vi: "", note: "revealing emotion or meaning through sensory detail and action rather than stating it directly" },
      { en: "adjective order", vi: "", note: "opinion, size, age, shape, colour, origin, material, purpose, then the noun" },
      { en: "-ed / -ing adjective", vi: "", note: "-ed = how someone feels (bored); -ing = what causes the feeling (boring)" },
      { en: "metaphor", vi: "", note: "a direct comparison between two things, e.g. \"the classroom was a zoo\"" },
      { en: "simile", vi: "", note: "a comparison using \"like\" or \"as\", e.g. \"as quiet as a mouse\"" },
      { en: "personification", vi: "", note: "giving human qualities to something non-human, e.g. \"the wind whispered\"" },
    ],
  },
  conceptCheck: {
    multipleChoice: [
      {
        id: "w6-sat-show-dont-tell-mc-1",
        prompt: "The video starts with \"French old white house\". What is the correct order?",
        options: ["the old white French house", "the French old white house", "the white old French house", "the old French white house"],
        correctIndex: 0,
        explanation: "Age (old) comes before colour (white), and colour before origin (French).",
        hint: "Age, then colour, then where it is from.",
        teacherNote: "Putting French first treats origin as the most important word; origin comes late, just before material.",
      },
      {
        id: "w6-sat-show-dont-tell-mc-2",
        prompt: "In the video's list, which kind of adjective comes first (after words like the or a)?",
        options: ["Opinion, like cool", "Colour, like black", "Material, like leather", "Purpose, like riding"],
        correctIndex: 0,
        explanation: "Opinion words, which people might disagree about, come straight after the determiner.",
        hint: "Which words could two people disagree about?",
        teacherNote: "Choosing purpose shows confusion with the end of the list: purpose sits right before the noun.",
      },
      {
        id: "w6-sat-show-dont-tell-mc-3",
        prompt: "Where does a purpose word like riding go in a noun phrase?",
        options: [
          "Last, right before the noun: a big old riding mower",
          "First, before every other adjective",
          "Straight after the opinion word",
          "After the noun: a mower riding",
        ],
        correctIndex: 0,
        explanation: "Purpose is the last category, so it sits right next to the noun it describes.",
        hint: "In the video, riding is next to mower.",
        teacherNote: "Placing purpose after the noun suggests the student is following another language's word order.",
      },
      {
        id: "w6-sat-show-dont-tell-mc-4",
        prompt: "The video writes \"the exciting, unparalleled green dragon\" with a comma. Why is the comma there?",
        options: [
          "Exciting and unparalleled are from the same category (both opinions)",
          "Every list of adjectives needs commas",
          "Green is a colour",
          "Dragon is a noun",
        ],
        correctIndex: 0,
        explanation: "Two adjectives from the same category are separated by a comma. Adjectives from different categories (old white French) are not.",
        hint: "What do exciting and unparalleled have in common?",
        teacherNote: "\"Every list needs commas\" misses the video's point that different-category adjectives take no comma.",
      },
    ],
    openChecks: [
      {
        id: "w6-sat-show-dont-tell-open-1",
        question: "The video says you will usually use no more than three adjectives before one noun. Rewrite \"the scary big old dark creepy wooden house\" so it shows rather than tells, using at most three adjectives and one action.",
        answer:
          "Example: \"The old wooden house groaned in the wind, and its dark windows stared at us.\" Fewer, precise adjectives plus an action or sense detail show the mood instead of listing it.",
        insight: "Piling up adjectives tells; choosing a few precise ones and adding action shows.",
        freeText: true,
        teacherNote: "Look for adjectives in the right order (age before material) and at least one verb that does the showing.",
      },
    ],
    flashcards: [
      { id: "w6-sat-show-dont-tell-fc-1", front: "Show, don't tell", back: "Reveal emotion through sensory detail and action, not direct statement" },
      { id: "w6-sat-show-dont-tell-fc-2", front: "Metaphor example", back: "\"The classroom was a zoo.\"" },
      { id: "w6-sat-show-dont-tell-fc-3", front: "Simile example", back: "\"As quiet as a mouse.\"" },
      { id: "w6-sat-show-dont-tell-fc-4", front: "Adjective order", back: "opinion, size, age, shape, colour, origin, material, purpose + noun" },
      { id: "w6-sat-show-dont-tell-fc-5", front: "bored or boring?", back: "I was bored (how I feel). The film was boring (what causes it)." },
    ],
  },
  practice: {
    kind: "textbook",
    description:
      "Put describing words in the right order and form, then turn 'telling' sentences into vivid 'showing' ones.",
    items: [
      {
        id: "w6-sat-pq-1",
        prompt: "Choose the correct order.",
        options: ["a beautiful old wooden box", "an old beautiful wooden box", "a wooden beautiful old box", "a beautiful wooden old box"],
        correctIndex: 0,
        explanation: "Opinion (beautiful), then age (old), then material (wooden).",
        hint: "Opinion first, material last.",
        wrongAnswerNote: "Material always sits close to the noun, after age.",
      },
      {
        id: "w6-sat-pq-2",
        prompt: "Choose the correct order.",
        options: ["two small round cakes", "two round small cakes", "small two round cakes", "two cakes small round"],
        correctIndex: 0,
        explanation: "Number (two), then size (small), then shape (round), then the noun.",
        hint: "Size comes before shape.",
        wrongAnswerNote: "In English, adjectives go before the noun, and size comes before shape.",
      },
      {
        id: "w6-sat-pq-3",
        prompt: "Complete: \"The maths test was really ___.\"",
        options: ["confusing", "confused", "confuse", "confusion"],
        correctIndex: 0,
        explanation: "The test causes the feeling, so -ing: confusing.",
        hint: "Is it describing how someone feels, or the thing that causes the feeling?",
        wrongAnswerNote: "\"The test was confused\" would mean the test itself felt confused.",
      },
      {
        id: "w6-sat-pq-4",
        prompt: "Complete: \"I felt ___ when I forgot my lines in the school play.\"",
        options: ["embarrassed", "embarrassing", "embarrass", "embarrassment"],
        correctIndex: 0,
        explanation: "It describes how I felt, so -ed: embarrassed.",
        hint: "\"I felt ...\" describes a feeling.",
        wrongAnswerNote: "\"embarrassing\" describes the situation, not the person's feeling.",
      },
      {
        id: "w6-sat-pq-5",
        prompt: "Complete: \"The cat crept ___ across the garden.\"",
        options: ["silently", "silent", "silence", "more silent"],
        correctIndex: 0,
        explanation: "The word describes how the cat crept (an action), so it is an adverb: silently.",
        hint: "Does the word describe the cat or the way it moved?",
        wrongAnswerNote: "Adjectives (silent) describe nouns; to describe an action you need the -ly adverb.",
      },
      {
        id: "w6-sat-pq-6",
        prompt: "Complete: \"The soup smells ___.\"",
        options: ["delicious", "deliciously", "deliciousness", "delicioused"],
        correctIndex: 0,
        explanation: "Smells here works like is: it links the soup to a description of the soup, so it takes an adjective.",
        hint: "Could you say \"The soup is ...\" instead?",
        wrongAnswerNote: "After sense verbs like smell, taste, look and sound, use an adjective when you describe the thing itself.",
      },
      {
        id: "w6-sat-pq-7",
        prompt: "Complete: \"She sang ___ at the concert.\"",
        options: ["beautifully", "beautiful", "beauty", "more beautiful"],
        correctIndex: 0,
        explanation: "It tells how she sang, so it is the adverb: beautifully.",
        hint: "Which word answers \"How did she sing?\"",
        wrongAnswerNote: "\"beautiful\" is an adjective; it describes a noun, not a verb.",
      },
      {
        id: "w6-sat-pq-8",
        prompt: "Which sentence is a simile?",
        options: ["The snow was as white as sugar.", "The snow was white.", "The snow was a thick blanket.", "The snow whispered under our boots."],
        correctIndex: 0,
        explanation: "A simile compares using as ... as or like: as white as sugar.",
        hint: "Look for as ... as or like.",
        wrongAnswerNote: "\"a thick blanket\" is a metaphor (no like or as); \"whispered\" is personification.",
      },
      {
        id: "w6-sat-pq-9",
        prompt: "Which sentence 'shows' rather than 'tells'?",
        options: ["She was happy.", "A grin spread across her face as she leapt from her seat.", "She felt joy.", "She was in a good mood."],
        correctIndex: 1,
        explanation: "It reveals the emotion through action and detail instead of naming it.",
        hint: "Which sentence never names the feeling?",
        wrongAnswerNote: "Happy, joy and a good mood all name the feeling, which is telling.",
      },
      {
        id: "w6-sat-pq-10",
        prompt: "'The classroom was a zoo' is an example of a...",
        options: ["simile", "metaphor", "personification", "rhetorical question"],
        correctIndex: 1,
        explanation: "It directly compares the classroom to a zoo without using 'like' or 'as'.",
        hint: "Is there a like or as?",
        wrongAnswerNote: "A simile would need like or as: \"The classroom was like a zoo.\"",
      },
      {
        id: "w6-sat-pq-11",
        prompt: "'The wind whispered through the trees' is an example of...",
        options: ["simile", "metaphor", "personification", "alliteration"],
        correctIndex: 2,
        explanation: "The wind is given the human action of whispering.",
        hint: "Can wind really whisper?",
        wrongAnswerNote: "Giving a human action to something non-human is personification.",
      },
      {
        id: "w6-sat-pq-12",
        prompt: "Which is the best 'showing' version of \"The room was messy\"?",
        options: [
          "Clothes spilled off the chair, and old cereal bowls crusted on the desk.",
          "The room was very messy.",
          "The room was really, really messy.",
          "The room was untidy and messy.",
        ],
        correctIndex: 0,
        explanation: "It lets the reader see the mess (clothes spilling, crusty bowls) instead of naming it.",
        hint: "Which one never uses the word messy?",
        wrongAnswerNote: "Adding very or a second adjective still tells; showing needs concrete detail.",
      },
      {
        id: "w6-sat-show-dont-tell-ta-1",
        prompt: "Transform this 'telling' sentence into 'showing': 'He was scared.'",
        multiline: true,
        placeholder: "Your descriptive passage...",
      },
      {
        id: "w6-sat-show-dont-tell-ta-2",
        prompt: "Transform this 'telling' sentence into 'showing', using at least one of the five senses: 'The kitchen smelled nice.'",
        multiline: true,
        placeholder: "Your descriptive passage...",
      },
      {
        id: "w6-sat-show-dont-tell-ta-3",
        prompt: "Write one simile describing a thunderstorm.",
        placeholder: "Type your simile...",
      },
      {
        id: "w6-sat-show-dont-tell-ta-4",
        prompt: "Write one example of personification describing the sea.",
        placeholder: "Type your sentence...",
      },
    ],
  },
};
