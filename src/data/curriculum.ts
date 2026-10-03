import type { CurriculumModule, Lesson, WeekMeta } from "@/types/curriculum";

/**
 * Theme metadata for each seeded week — see the Weekly Progress Hub (src/components/
 * WeeklyProgressHub.tsx). Only Week 1 has real lesson content so far; adding Week 2+ here is just
 * a matter of appending an entry and seeding its 7 Lesson objects in LESSONS with `week: 2`.
 */
export const WEEK_META: WeekMeta[] = [
  {
    week: 1,
    title: "Liftoff Week",
    theme: "Building sentence and number foundations — sets, strong verbs, and order of operations.",
  },
];

/** The 6 seeded Maths modules (Vietnam Grade 6 SGK topics, paced against NZ levels). */
export const MODULES: CurriculumModule[] = [
  {
    id: "sets-natural-numbers",
    order: 1,
    name: "Sets & Natural Numbers",
    vietnameseName: "Tập hợp. Số tự nhiên",
    nzLevel: "NZ Curriculum Level 3-4",
    description:
      "Describing sets, set notation, and ordering/place value of natural numbers.",
  },
  {
    id: "exponents",
    order: 2,
    name: "Exponents & Powers",
    vietnameseName: "Lũy thừa với số mũ tự nhiên",
    nzLevel: "NZ Curriculum Level 4",
    description: "Index notation, repeated multiplication, and powers of 10.",
  },
  {
    id: "divisibility",
    order: 3,
    name: "Divisibility & Number Properties",
    vietnameseName: "Tính chia hết. Ước và bội",
    nzLevel: "NZ Curriculum Level 4",
    description: "Factors, multiples, divisibility rules, prime and composite numbers.",
  },
  {
    id: "integers",
    order: 4,
    name: "Integers",
    vietnameseName: "Số nguyên",
    nzLevel: "NZ Curriculum Level 4",
    description: "Positive and negative numbers, the number line, and integer operations.",
  },
  {
    id: "fractions",
    order: 5,
    name: "Fractions",
    vietnameseName: "Phân số",
    nzLevel: "NZ Curriculum Level 4",
    description: "Equivalent fractions, comparing fractions, and the four operations.",
  },
  {
    id: "geometry",
    order: 6,
    name: "Geometry",
    vietnameseName: "Hình học phẳng",
    nzLevel: "NZ Curriculum Level 4",
    description: "Points, lines, angles, and basic plane shapes.",
  },
];

const comingSoonPractice = {
  kind: "textbook" as const,
  textbookName: "TBD",
  pageNumber: 0,
  exerciseNumber: "TBD",
  description: "This lesson's practice set hasn't been written yet.",
  items: [],
};

const comingSoonVideo = {
  title: "Coming soon",
  videoUrlEn: "",
  videoUrlVi: "",
  durationMinutes: 0,
};

export const LESSONS: Lesson[] = [
  // ---------------------------------------------------------------------
  // MONDAY — English Writing: Sentence Architecture & Strong Verbs (READY)
  // ---------------------------------------------------------------------
  {
    id: "w1-mon-sentence-architecture",
    week: 1,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-05",
    subject: "english",
    title: "Sentence Architecture & Strong Verbs",
    learningIntentions: [
      "Identify the subject, verb, and object inside a sentence.",
      "Swap weak, overused verbs (is, get, go, said) for strong, precise verbs.",
      "Combine two short simple sentences into one well-built compound sentence.",
    ],
    video: {
      title: "Subject-verb agreement | Syntax | Khan Academy",
      titleVi: "Cấu trúc câu trong tiếng Anh",
      videoUrlEn: "https://www.youtube.com/watch?v=4fMipjAnlRk",
      videoUrlVi: "https://www.youtube.com/watch?v=CKgCahkAkQ8",
      durationMinutes: 5,
    },
    visualModel: {
      description:
        "A colour-coded sentence diagram: the subject is boxed in blue, the verb in red, and the object in green, showing how 'The dog sprinted across the muddy park' breaks down into its working parts.",
      interactive: {
        kind: "sentence-diagram",
        sentence: "The dog sprinted across the muddy park.",
        parts: [
          { text: "The dog", role: "subject" },
          { text: "sprinted", role: "verb" },
          { text: "across the muddy park", role: "object" },
        ],
      },
      glossary: [
        { en: "subject", vi: "chủ ngữ", note: "the noun doing the action in a sentence" },
        { en: "verb", vi: "động từ", note: "the action or state word in a sentence" },
        { en: "object", vi: "tân ngữ", note: "the noun receiving the action" },
        {
          en: "strong verb",
          vi: "động từ mạnh",
          note: "a precise, vivid verb that replaces a weak or overused one",
        },
        {
          en: "compound sentence",
          vi: "câu ghép",
          note: "two independent clauses joined by a conjunction (and, but, so)",
        },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "mon-mc-1",
          prompt: "Which sentence uses the strongest, most precise verb?",
          options: [
            "The cat went across the room.",
            "The cat crept across the room.",
            "The cat is across the room.",
            "The cat does go across the room.",
          ],
          correctIndex: 1,
          explanation:
            "'Crept' is a precise, vivid verb that shows how the cat moved, while 'went', 'is', and 'does go' are weak or vague.",
        },
        {
          id: "mon-mc-2",
          prompt: "What is the verb in this sentence: 'Steve finished his homework before dinner.'?",
          options: ["Steve", "finished", "homework", "dinner"],
          correctIndex: 1,
          explanation: "'Finished' is the action word — it tells us what Steve did.",
        },
        {
          id: "mon-mc-3",
          prompt: "Which of these is a compound sentence?",
          options: [
            "Steve likes maths.",
            "Steve likes maths, but he loves science.",
            "Maths is hard.",
            "Steve, who is in Year 7, likes maths.",
          ],
          correctIndex: 1,
          explanation:
            "This sentence joins two independent clauses with the conjunction 'but', making it compound.",
        },
        {
          id: "mon-mc-4",
          prompt: "Which word is the strongest replacement for the weak verb in 'She got the ball.'?",
          options: ["had", "grabbed", "did", "was"],
          correctIndex: 1,
          explanation: "'Grabbed' is specific and vivid, showing exactly how she got the ball.",
        },
        {
          id: "mon-mc-5",
          prompt: "In 'The wind howled through the trees,' what is the subject?",
          options: ["howled", "through", "the wind", "the trees"],
          correctIndex: 2,
          explanation: "'The wind' is the noun performing the action (howling).",
        },
      ],
      flashcards: [
        { id: "mon-fc-1", front: "Weak verb: 'said' (angrily)", back: "Strong verb: 'snapped' or 'shouted'" },
        { id: "mon-fc-2", front: "Weak verb: 'walked' (slowly)", back: "Strong verb: 'shuffled' or 'trudged'" },
        { id: "mon-fc-3", front: "What is a subject?", back: "The noun or pronoun doing the action in the sentence." },
        {
          id: "mon-fc-4",
          front: "What is a compound sentence?",
          back: "Two independent clauses joined with 'and', 'but', 'so', or 'or'.",
        },
        { id: "mon-fc-5", front: "Weak verb: 'looked' (quickly)", back: "Strong verb: 'glanced' or 'glimpsed'" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 12,
      exerciseNumber: "Exercise 2A",
      description:
        "Rewrite each sentence using a stronger, more precise verb, then combine the two simple sentences into one compound sentence.",
      items: [
        {
          id: "mon-ta-1",
          prompt: "Rewrite this sentence with a stronger verb: 'The boy went to school quickly.'",
          placeholder: "Type your improved sentence...",
        },
        {
          id: "mon-ta-2",
          prompt: "Rewrite this sentence with a stronger verb: 'The storm was very loud.'",
          placeholder: "Type your improved sentence...",
        },
        {
          id: "mon-ta-3",
          prompt: "Combine these two sentences into one compound sentence: 'Steve studied hard. He passed the test.'",
          placeholder: "Type your combined sentence...",
        },
        {
          id: "mon-ta-4",
          prompt: "Identify the subject, verb, and object in this sentence: 'The teacher explained the lesson.'",
          multiline: true,
          placeholder: "Subject: ... Verb: ... Object: ...",
        },
        {
          id: "mon-ta-5",
          prompt: "Write your own sentence using a strong verb instead of the weak verb 'got'.",
          placeholder: "Type your sentence...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // TUESDAY — English Writing: PEEL Paragraphs (COMING SOON)
  // ---------------------------------------------------------------------
  {
    id: "w1-tue-peel-paragraphs",
    week: 1,
    status: "coming-soon",
    day: "Tuesday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-06",
    subject: "english",
    title: "Paragraph Structure (PEEL) & Argumentation",
    learningIntentions: [
      "Structure a paragraph using Point, Evidence, Explain, Link (PEEL).",
      "Support an opinion with relevant evidence.",
    ],
    video: comingSoonVideo,
    visualModel: { description: "Coming soon.", glossary: [] },
    conceptCheck: { multipleChoice: [], flashcards: [] },
    breakMinutes: 5,
    practice: comingSoonPractice,
  },

  // ---------------------------------------------------------------------
  // WEDNESDAY — Maths: Sets & Natural Numbers (READY, printable A4)
  // ---------------------------------------------------------------------
  {
    id: "w1-wed-sets-natural-numbers",
    week: 1,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-07",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Sets & Natural Numbers",
    learningIntentions: [
      "Describe a set using words, or by listing its elements inside curly brackets { }.",
      "Identify whether a number belongs to the set of natural numbers.",
      "Compare and order natural numbers using NZ place value (ones, tens, hundreds, thousands).",
    ],
    video: {
      title: "Number sets | Fractions | Pre-Algebra | Khan Academy",
      titleVi: "Tập Hợp. Phần Tử Của Tập Hợp",
      videoUrlEn: "https://www.youtube.com/watch?v=Ksu1lo312BM",
      videoUrlVi: "https://www.youtube.com/watch?v=HMOLi8zYJts",
      durationMinutes: 5,
    },
    visualModel: {
      description:
        "A nested circle diagram showing the set of natural numbers N = {0, 1, 2, 3, ...} sitting inside the larger set of whole numbers, with example elements placed inside each circle.",
      glossary: [
        { en: "set", vi: "tập hợp", note: "a well-defined collection of distinct objects, called elements" },
        { en: "element", vi: "phần tử", note: "an individual object that belongs to a set" },
        {
          en: "natural number",
          vi: "số tự nhiên",
          note: "the counting numbers 0, 1, 2, 3, ... used to count whole objects",
        },
        {
          en: "place value",
          vi: "giá trị theo hàng",
          note: "the value of a digit based on its position in a number (ones, tens, hundreds...)",
        },
        { en: "subset", vi: "tập hợp con", note: "a set whose elements all belong to another, larger set" },
      ],
      interactive: {
        kind: "number-line",
        max: 12,
        highlighted: [4, 5, 6, 7, 8, 9],
        caption: "Set A = {4, 5, 6, 7, 8, 9} — the natural numbers greater than 3 and less than 10.",
      },
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "wed-mc-1",
          prompt: "Which of these correctly lists the set $A$ of natural numbers less than 5?",
          options: ["$A = \\{1, 2, 3, 4, 5\\}$", "$A = \\{0, 1, 2, 3, 4\\}$", "$A = \\{5, 6, 7\\}$", "$A = \\{-1, 0, 1\\}$"],
          correctIndex: 1,
          explanation:
            "Natural numbers less than 5 start at 0 (the smallest natural number) and stop before 5, giving $\\{0,1,2,3,4\\}$.",
        },
        {
          id: "wed-mc-2",
          prompt: "Is $7$ an element of the set $B = \\{2, 4, 6, 8\\}$?",
          options: [
            "Yes, because $7$ is odd",
            "No, because $7$ is not in the list",
            "Yes, because $7$ is a natural number",
            "No, because $B$ only has 3 elements",
          ],
          correctIndex: 1,
          explanation:
            "$B$ only contains the even numbers 2, 4, 6, 8 — $7$ is not listed, so it is not an element of $B$.",
        },
        {
          id: "wed-mc-3",
          prompt: "What is the place value of the digit $7$ in $4{,}738$?",
          options: ["7 ones", "7 tens", "7 hundreds", "7 thousands"],
          correctIndex: 1,
          explanation: "In 4,738 the digit 7 sits in the tens column, so its value is 7 tens (70).",
        },
        {
          id: "wed-mc-4",
          prompt: "Which symbol means 'is an element of'?",
          options: ["$\\subset$", "$\\in$", "$\\cup$", "$\\cap$"],
          correctIndex: 1,
          explanation: "The symbol $\\in$ means 'is an element of' a set.",
        },
        {
          id: "wed-mc-5",
          prompt: "Order these natural numbers from smallest to largest: $305,\\ 350,\\ 53,\\ 530$",
          options: ["$53, 305, 350, 530$", "$305, 350, 53, 530$", "$530, 350, 305, 53$", "$53, 530, 305, 350$"],
          correctIndex: 0,
          explanation: "Comparing place values: 53 (two digits) is smallest, then 305, then 350, then 530 (largest).",
        },
      ],
      flashcards: [
        { id: "wed-fc-1", front: "$\\in$", back: "'is an element of' — e.g. $3 \\in \\{1,2,3\\}$" },
        { id: "wed-fc-2", front: "Natural numbers ($\\mathbb{N}$)", back: "$0, 1, 2, 3, 4, 5, ...$ — the counting numbers" },
        {
          id: "wed-fc-3",
          front: "How do you write a set by listing its elements?",
          back: "Inside curly brackets, separated by commas: $\\{a, b, c\\}$",
        },
        {
          id: "wed-fc-4",
          front: "What is a subset?",
          back: "A set where every element also belongs to another set, e.g. $\\{1,2\\} \\subset \\{1,2,3\\}$",
        },
        { id: "wed-fc-5", front: "Place value of 6 in 6,042", back: "6 thousands (6,000)" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "worksheet",
      worksheet: {
        title: "Sets & Natural Numbers — Practice Worksheet",
        topicLabel: "Maths · Sets & Natural Numbers (SGK Toán 6 — Tập hợp, Số tự nhiên)",
        instructions:
          "Show all your working in the space provided. Write your final answer clearly. Ask a parent to check and sign off when you are finished.",
        problems: [
          {
            id: "wed-wp-1",
            prompt: "Write the set $A$ of natural numbers greater than 3 and less than 10, by listing its elements.",
            workingLines: 2,
            bilingualTag: { en: "natural number", vi: "số tự nhiên" },
          },
          {
            id: "wed-wp-2",
            prompt: "Let $B = \\{x \\in \\mathbb{N} \\mid x < 6\\}$. List all the elements of set $B$.",
            workingLines: 2,
            bilingualTag: { en: "element", vi: "phần tử" },
          },
          {
            id: "wed-wp-3",
            prompt: "Write the number $4{,}325$ in expanded (place value) form, e.g. $4{,}325 = 4000 + 300 + 20 + 5$.",
            workingLines: 3,
          },
          {
            id: "wed-wp-4",
            prompt:
              "Arrange these numbers in increasing order, and explain the place-value reasoning you used: $2{,}345;\\ 999;\\ 10{,}020;\\ 2{,}354$.",
            workingLines: 3,
          },
          {
            id: "wed-wp-5",
            prompt:
              "Draw a circle to represent the set $C = \\{\\text{Monday, Wednesday, Friday}\\}$ and label each element inside it.",
            workingLines: 0,
            graphBox: true,
          },
          {
            id: "wed-wp-6",
            prompt:
              "A fruit box contains apples, mangoes, and pears. Let $D$ be the set of fruit types in the box. Write set $D$, then write how many elements it has using the notation $n(D) = \\,?$",
            workingLines: 3,
            bilingualTag: { en: "set", vi: "tập hợp" },
          },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------
  // THURSDAY — Maths: Real-world Number Problems & Order of Operations (READY)
  // ---------------------------------------------------------------------
  {
    id: "w1-thu-order-of-operations",
    week: 1,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-08",
    subject: "maths",
    title: "Real-world Number Problems & Order of Operations",
    learningIntentions: [
      "Apply the order of operations (BEDMAS) to solve multi-step expressions.",
      "Translate a real-world word problem into a numeric expression before solving it.",
      "Check an answer by substituting it back into the original problem.",
    ],
    video: {
      title: "Math Antics - Order Of Operations",
      titleVi: "Thứ tự thực hiện phép tính - Toán lớp 6",
      videoUrlEn: "https://www.youtube.com/watch?v=dAgfnK528RA",
      videoUrlVi: "https://www.youtube.com/watch?v=6uYdXkS6Bwk",
      durationMinutes: 10,
    },
    visualModel: {
      description:
        "A step-by-step 'operations staircase' diagram showing the BEDMAS order — Brackets, then Exponents, then Division & Multiplication (left to right), then Addition & Subtraction (left to right) — worked through using a shopping receipt example.",
      interactive: {
        kind: "bedmas-staircase",
        expression: "6 × (2 + 1)²",
        steps: [
          {
            label: "Brackets",
            symbol: "( )",
            expressionAfter: "6 × 3²",
            note: "(2 + 1) = 3",
          },
          {
            label: "Exponents",
            symbol: "x²",
            expressionAfter: "6 × 9",
            note: "3² = 9",
          },
          {
            label: "× ÷ (left to right)",
            symbol: "× ÷",
            expressionAfter: "54",
            note: "6 × 9 = 54",
          },
          {
            label: "+ − (left to right)",
            symbol: "+ −",
            expressionAfter: "54",
            note: "Nothing left to add or subtract — done!",
          },
        ],
      },
      glossary: [
        {
          en: "order of operations",
          vi: "thứ tự thực hiện phép tính",
          note: "the agreed sequence for evaluating an expression: Brackets, Exponents, Division/Multiplication, Addition/Subtraction",
        },
        { en: "expression", vi: "biểu thức", note: "a combination of numbers and operations without an equals sign" },
        { en: "bracket", vi: "dấu ngoặc", note: "a symbol ( ) that groups part of an expression to solve first" },
        { en: "substitute", vi: "thay số", note: "to replace a letter or placeholder with a specific number" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "thu-mc-1",
          prompt: "What is $3 + 4 \\times 2$?",
          options: ["14", "11", "10", "9"],
          correctIndex: 1,
          explanation: "Multiply first: $4\\times2=8$, then add: $3+8=11$.",
        },
        {
          id: "thu-mc-2",
          prompt: "What is $(5 + 3) \\times 2$?",
          options: ["16", "11", "13", "10"],
          correctIndex: 0,
          explanation: "Brackets first: $5+3=8$, then multiply: $8\\times2=16$.",
        },
        {
          id: "thu-mc-3",
          prompt:
            "Steve buys 3 packs of pens at $4 each, plus a $5 ruler. Which expression finds the total cost?",
          options: ["$3+4\\times5$", "$3\\times4+5$", "$(3+4)\\times5$", "$3\\times(4+5)$"],
          correctIndex: 1,
          explanation: "3 packs at $4 each is $3\\times4$, plus the $5 ruler: $3\\times4+5$.",
        },
        {
          id: "thu-mc-4",
          prompt: "What is $20 \\div 4 + 3^2$?",
          options: ["11", "14", "13", "29"],
          correctIndex: 2,
          explanation: "Exponent first: $3^2=9$. Then divide: $20\\div4=5$. Then add: $5+9=13$.",
        },
        {
          id: "thu-mc-5",
          prompt: "Which part of $6 \\times (2+1)^2$ should be evaluated first?",
          options: ["Multiplication", "The exponent", "The bracket $(2+1)$", "Nothing, work left to right"],
          correctIndex: 2,
          explanation:
            "Brackets are always evaluated before exponents, multiplication, or any other operation.",
        },
      ],
      flashcards: [
        { id: "thu-fc-1", front: "BEDMAS stands for...", back: "Brackets, Exponents, Division/Multiplication, Addition/Subtraction" },
        { id: "thu-fc-2", front: "$10 - 2 \\times 3$", back: "$= 4$ (multiply first: $2\\times3=6$, then $10-6=4$)" },
        {
          id: "thu-fc-3",
          front: "Why do we need an order of operations?",
          back: "So that everyone gets the same, single correct answer for the same expression.",
        },
        { id: "thu-fc-4", front: "$2^3 + 1$", back: "$= 9$ (exponent first: $2^3=8$, then $8+1=9$)" },
        {
          id: "thu-fc-5",
          front: "Multiplication and division are done...",
          back: "...left to right, in the order they appear (same priority level).",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Maths 7",
      pageNumber: 34,
      exerciseNumber: "Exercise 3B",
      description:
        "Translate each situation into a numeric expression, apply the order of operations, and show your working before writing the final answer.",
      items: [
        {
          id: "thu-ta-1",
          prompt:
            "Mum buys 4 boxes of eggs at $6 each and a carton of milk for $3. Write an expression for the total cost, then solve it.",
          multiline: true,
          placeholder: "Expression: ... Answer: ...",
        },
        {
          id: "thu-ta-2",
          prompt: "Evaluate: $15 - 3 \\times 2 + 4$",
          placeholder: "Your answer...",
        },
        {
          id: "thu-ta-3",
          prompt: "Evaluate: $(12 - 4) \\div 2^2$",
          placeholder: "Your answer...",
        },
        {
          id: "thu-ta-4",
          prompt:
            "A classroom has 5 tables with 4 chairs each, plus 2 extra chairs by the door. Write and solve an expression for the total number of chairs.",
          multiline: true,
          placeholder: "Expression: ... Answer: ...",
        },
        {
          id: "thu-ta-5",
          prompt: "Evaluate: $7 + 3 \\times (6 - 2)$",
          placeholder: "Your answer...",
        },
        {
          id: "thu-ta-6",
          prompt: "Explain in your own words why $2 + 3 \\times 4$ is not equal to $(2+3)\\times4$.",
          multiline: true,
          placeholder: "Your explanation...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // FRIDAY — STEM: Logic & Coding (COMING SOON)
  // ---------------------------------------------------------------------
  {
    id: "w1-fri-logic-coding",
    week: 1,
    status: "coming-soon",
    day: "Friday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-09",
    subject: "stem",
    title: "Advanced Problem Solving, Logic & Coding (Python)",
    learningIntentions: [
      "Break a problem down into small, ordered steps (an algorithm).",
      "Write and run a short Python program using variables and a loop.",
    ],
    video: comingSoonVideo,
    visualModel: { description: "Coming soon.", glossary: [] },
    conceptCheck: { multipleChoice: [], flashcards: [] },
    breakMinutes: 5,
    practice: comingSoonPractice,
  },

  // ---------------------------------------------------------------------
  // SATURDAY — English: Extended Composition (COMING SOON)
  // ---------------------------------------------------------------------
  {
    id: "w1-sat-extended-composition",
    week: 1,
    status: "coming-soon",
    day: "Saturday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-10",
    subject: "english",
    title: "Extended Composition & Polishing",
    learningIntentions: [
      "Draft a multi-paragraph piece of writing on a given topic.",
      "Edit a draft for clarity, spelling, and punctuation.",
    ],
    video: comingSoonVideo,
    visualModel: { description: "Coming soon.", glossary: [] },
    conceptCheck: { multipleChoice: [], flashcards: [] },
    breakMinutes: 5,
    practice: comingSoonPractice,
  },

  // ---------------------------------------------------------------------
  // SUNDAY — Review & Prep (COMING SOON)
  // ---------------------------------------------------------------------
  {
    id: "w1-sun-review-prep",
    week: 1,
    status: "coming-soon",
    day: "Sunday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-11",
    subject: "maths",
    title: "Review & Prep — Visual Maths Wrap-up + Critical Reading",
    learningIntentions: [
      "Revisit the week's key maths ideas using a visual summary.",
      "Practise close reading and comprehension of a short passage.",
    ],
    video: comingSoonVideo,
    visualModel: { description: "Coming soon.", glossary: [] },
    conceptCheck: { multipleChoice: [], flashcards: [] },
    breakMinutes: 5,
    practice: comingSoonPractice,
  },
];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

/** All 7 lessons for a given week, in Monday-Sunday timetable order (LESSONS is seeded that way). */
export function getLessonsForWeek(week: number): Lesson[] {
  return LESSONS.filter((lesson) => lesson.week === week);
}

export function getModuleById(id: string): CurriculumModule | undefined {
  return MODULES.find((module) => module.id === id);
}
