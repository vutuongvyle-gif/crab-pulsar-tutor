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
