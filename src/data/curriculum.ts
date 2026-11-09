import type { CurriculumModule, Lesson, TextAnswerItem, WeekMeta } from "@/types/curriculum";
import { MODULES_5_7_LESSONS } from "./curriculum_modules_5_7";
import { DAY_ORDER } from "@/lib/weeks";

/**
 * Theme metadata for each seeded week — see the Weekly Progress Hub (src/components/
 * WeeklyProgressHub.tsx). Only Week 1 has real lesson content so far; adding Week 2+ here is just
 * a matter of appending an entry and seeding its 7 Lesson objects in LESSONS with `week: 2`.
 */
export const WEEK_META: WeekMeta[] = [
  {
    week: 1,
    title: "Numbers & Sets",
    titleVi: "Tập hợp & Số tự nhiên",
    theme: "Describing sets, set notation, and ordering/place value of natural numbers.",
    themeVi: "Mô tả tập hợp, ký hiệu tập hợp, và sắp xếp/giá trị hàng của số tự nhiên.",
    videos: { en: "dLQwMHgw_ac", vi: "q0mI9FicfIc" },
  },
  {
    week: 2,
    title: "Powers & Exponents",
    titleVi: "Lũy thừa & Số mũ",
    theme: "Index notation, repeated multiplication, and powers of 10.",
    themeVi: "Ký hiệu lũy thừa, phép nhân lặp lại, và lũy thừa của 10.",
    videos: { en: "vo8etPDJ4AE", vi: "f9OVigQwQeU" },
  },
  {
    week: 3,
    title: "Order of Operations & BEDMAS",
    titleVi: "Thứ tự thực hiện phép tính",
    theme: "Applying BEDMAS to multi-step expressions and real-world word problems.",
    themeVi: "Áp dụng BEDMAS vào biểu thức nhiều bước và bài toán thực tế.",
    videos: { en: "uG8fMFpt41I", vi: "2dD3C3soRGg" },
  },
  {
    week: 4,
    title: "Divisibility & Remainder",
    titleVi: "Phép chia hết & chia có dư",
    theme: "Understanding division with and without remainders, factors, and multiples.",
    themeVi: "Hiểu phép chia hết và chia có dư, ước và bội.",
    videos: { en: "vYNcoxTSYB4", vi: "FHMqMOVEPXQ" },
  },
  {
    week: 5,
    title: "Divisibility Rules for 2, 5, 3, 9",
    titleVi: "Dấu hiệu chia hết",
    theme: "Applying divisibility rules to quickly identify factors.",
    themeVi: "Áp dụng dấu hiệu chia hết để nhanh chóng xác định ước số.",
    videos: { en: "vYNcoxTSYB4", vi: "wwv4tueX90k" },
  },
  {
    week: 6,
    title: "Geometric Shapes - Triangles, Squares, Hexagons",
    titleVi: "Hình học trực quan",
    theme: "Identifying and understanding properties of basic geometric shapes.",
    themeVi: "Nhận biết và hiểu tính chất của các hình học cơ bản.",
    videos: { en: "JDp0d_IArtc", vi: "RzguLMiKx94" },
  },
  {
    week: 7,
    title: "Plane Shapes - Rectangles, Rhombus, Parallelograms",
    titleVi: "Tứ giác & hình phẳng",
    theme: "Properties of quadrilaterals and regular polygons.",
    themeVi: "Tính chất của tứ giác và đa giác đều.",
    videos: { en: "JDp0d_IArtc", vi: "s2f_w8-qvD0" },
  },
  {
    week: 8,
    title: "Perimeter & Area",
    titleVi: "Chu vi & Diện tích",
    theme: "Calculating perimeter and area of rectangles, squares, parallelograms, rhombi, and trapezoids.",
    themeVi: "Tính chu vi và diện tích hình chữ nhật, hình vuông, hình bình hành, hình thoi và hình thang.",
    // No verified English-language video specific to this topic — falls back to the Concept
    // Summary instead of reusing Week 3's unrelated "Order of Operations" video.
    videos: { en: "", vi: "oLizLXVy63M" },
  },
  {
    week: 9,
    title: "Term Synthesis & Practical Problem Solving",
    titleVi: "Ôn tập & Ứng dụng",
    theme: "Consolidating the term's number, geometry, and problem-solving skills.",
    themeVi: "Củng cố kỹ năng số học, hình học và giải toán của cả học kỳ.",
    // No verified English-language video specific to this topic — falls back to the Concept
    // Summary instead of reusing Week 3's unrelated "Order of Operations" video.
    videos: { en: "", vi: "ffsPzLahVzQ" },
  },
  {
    week: 10,
    title: "Energy Systems & Capstone Mission",
    titleVi: "Hệ thống năng lượng & Nhiệm vụ tổng hợp",
    theme: "Modules 5–7 wrap-up: renewables, microgrids, space power and a capstone mission.",
    themeVi: "Tổng kết Module 5–7: năng lượng tái tạo, lưới điện nhỏ, nguồn điện không gian và nhiệm vụ tổng hợp.",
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
      title: "English Sentence Structure: Subject, Verb, Object (SVO)",
      videoUrlEn: "OserH3YLBgg",
      videoUrlVi: "",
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
        { en: "subject", vi: "", note: "the noun doing the action in a sentence" },
        { en: "verb", vi: "", note: "the action or state word in a sentence" },
        { en: "object", vi: "", note: "the noun receiving the action" },
        {
          en: "strong verb",
          vi: "",
          note: "a precise, vivid verb that replaces a weak or overused one",
        },
        {
          en: "compound sentence",
          vi: "",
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
        {
          id: "mon-fc-1",
          front: "Weak verb: 'said' (angrily)",
          back: "Strong verb: 'snapped' or 'shouted'",
        },
        {
          id: "mon-fc-2",
          front: "Weak verb: 'walked' (slowly)",
          back: "Strong verb: 'shuffled' or 'trudged'",
        },
        {
          id: "mon-fc-3",
          front: "What is a subject?",
          back: "The noun or pronoun doing the action in the sentence.",
        },
        {
          id: "mon-fc-4",
          front: "What is a compound sentence?",
          back: "Two independent clauses joined with 'and', 'but', 'so', or 'or'.",
        },
        {
          id: "mon-fc-5",
          front: "Weak verb: 'looked' (quickly)",
          back: "Strong verb: 'glanced' or 'glimpsed'",
        },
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
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-06",
    subject: "english",
    title: "Paragraph Structure (PEEL) & Argumentation",
    learningIntentions: [
      "Understand Point, Evidence, Explain, Link (PEEL) and how each part builds an argument.",
      "Draft clear analytical topic sentences that state a single, arguable point.",
      "Support an opinion with relevant evidence and explain how it proves the point.",
    ],
    video: {
      title: "PEEL Paragraphs Explained Simply",
      videoUrlEn: "rtn62zCDR0E",
      videoUrlVi: "",
      durationMinutes: 6,
    },
    visualModel: {
      description:
        "A four-step PEEL ladder: Point (the topic sentence), Evidence (a quote or fact), Explain (how the evidence proves the point), Link (a closing sentence that ties back to the argument).",
      glossary: [
        { en: "point", vi: "", note: "the topic sentence that states your main claim" },
        { en: "evidence", vi: "", note: "a quote, fact, or example that supports the point" },
        { en: "explain", vi: "", note: "how the evidence proves the point" },
        { en: "link", vi: "", note: "a closing sentence that ties the paragraph back to the argument" },
        { en: "topic sentence", vi: "", note: "the first sentence of a paragraph, stating its main idea" },
      ],
      interactive: { kind: "peel-builder" },
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "tue-mc-1",
          prompt: "In the PEEL model, what does the first 'E' stand for?",
          options: ["Explain", "Evidence", "Example", "Evaluate"],
          correctIndex: 1,
          explanation: "The first E is Evidence — the quote, fact, or example that supports your point.",
        },
        {
          id: "tue-mc-2",
          prompt: "Which sentence is the best topic sentence for a PEEL paragraph about school uniforms?",
          options: [
            "School uniforms are a topic.",
            "School uniforms should be required because they reduce bullying and build school pride.",
            "I like blue.",
            "Many students wear clothes.",
          ],
          correctIndex: 1,
          explanation:
            "A strong topic sentence states a single, arguable point — this one gives two clear reasons.",
        },
        {
          id: "tue-mc-3",
          prompt: "Which part of PEEL explains how the evidence proves the point?",
          options: ["Point", "Evidence", "Explain", "Link"],
          correctIndex: 2,
          explanation: "The Explain step connects the evidence back to the point.",
        },
        {
          id: "tue-mc-4",
          prompt: "What is the job of the Link sentence?",
          options: [
            "To introduce a new topic",
            "To tie the paragraph back to the main argument",
            "To list more evidence",
            "To end the essay",
          ],
          correctIndex: 1,
          explanation: "The Link sentence closes the paragraph by tying it back to the overall argument.",
        },
        {
          id: "tue-mc-5",
          prompt: "Which of these is the strongest evidence for the point 'Reading improves vocabulary'?",
          options: [
            "I think reading is good.",
            "A 2019 study found students who read 20 minutes a day learned 1,800 new words a year.",
            "Books are made of paper.",
            "Some people read.",
          ],
          correctIndex: 1,
          explanation: "A specific study with numbers is strong, verifiable evidence.",
        },
      ],
      flashcards: [
        {
          id: "tue-fc-1",
          front: "PEEL stands for...",
          back: "Point, Evidence, Explain, Link",
        },
        {
          id: "tue-fc-2",
          front: "What is a topic sentence?",
          back: "The first sentence of a paragraph, stating its main idea.",
        },
        {
          id: "tue-fc-3",
          front: "Weak connector: 'and then'",
          back: "Strong connector: 'furthermore' or 'consequently'",
        },
        {
          id: "tue-fc-4",
          front: "What makes evidence strong?",
          back: "It is specific, verifiable, and directly supports the point.",
        },
        {
          id: "tue-fc-5",
          front: "Weak connector: 'also'",
          back: "Strong connector: 'moreover' or 'in addition'",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 18,
      exerciseNumber: "Exercise 2B",
      description:
        "Identify the parts of a PEEL paragraph, reconstruct a scrambled paragraph, and replace weak connectors with stronger ones.",
      items: [
        {
          id: "tue-ta-1",
          prompt:
            "Read this sentence and label it as Point, Evidence, Explain, or Link: 'For example, a 2019 study found that students who read daily learned 1,800 new words a year.'",
          placeholder: "Point / Evidence / Explain / Link",
        },
        {
          id: "tue-ta-2",
          prompt:
            "Reconstruct this scrambled PEEL paragraph into the correct order (write the letters in order):\nA. This shows that daily reading directly builds vocabulary.\nB. Reading every day improves vocabulary.\nC. A 2019 study found students who read 20 minutes a day learned 1,800 new words a year.\nD. Therefore, schools should set aside daily reading time.",
          multiline: true,
          placeholder: "Order: ...",
        },
        {
          id: "tue-ta-3",
          prompt:
            "Replace the weak connector in this sentence with a stronger one: 'I like reading, and also I like writing.'",
          placeholder: "Your improved sentence...",
        },
      ],
    },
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
    titleVi: "Tập Hợp & Số Tự Nhiên",
    learningIntentions: [
      "Describe a set using words, or by listing its elements inside curly brackets { }.",
      "Identify whether a number belongs to the set of natural numbers.",
      "Compare and order natural numbers using NZ place value (ones, tens, hundreds, thousands).",
    ],
    learningIntentionsVi: [
      "Mô tả một tập hợp bằng lời, hoặc liệt kê các phần tử trong dấu ngoặc nhọn { }.",
      "Xác định một số có thuộc tập hợp số tự nhiên hay không.",
      "So sánh và sắp xếp các số tự nhiên theo giá trị hàng (đơn vị, chục, trăm, nghìn).",
    ],
    video: {
      title: "Set Theory: Types of Sets, Unions and Intersections",
      titleVi: "Tập Hợp. Phần Tử Của Tập Hợp",
      videoUrlEn: "6JkCmZAQaio",
      videoUrlVi: "q0mI9FicfIc",
      durationMinutes: 5,
    },
    visualModel: {
      description:
        "A nested circle diagram showing the set of natural numbers N = {0, 1, 2, 3, ...} sitting inside the larger set of whole numbers, with example elements placed inside each circle.",
      descriptionVi:
        "Sơ đồ vòng tròn lồng nhau thể hiện tập hợp số tự nhiên N = {0, 1, 2, 3, ...} nằm bên trong tập hợp số nguyên lớn hơn, với các phần tử ví dụ được đặt trong mỗi vòng tròn.",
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
      interactive: { kind: "sets-place-value-builder" },
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "wed-mc-1",
          prompt: "Which of these correctly lists the set $A$ of natural numbers less than 5?",
          promptVi: "Cách liệt kê nào sau đây đúng cho tập hợp $A$ các số tự nhiên nhỏ hơn 5?",
          options: ["$A = \\{1, 2, 3, 4, 5\\}$", "$A = \\{0, 1, 2, 3, 4\\}$", "$A = \\{5, 6, 7\\}$", "$A = \\{-1, 0, 1\\}$"],
          correctIndex: 1,
          explanation:
            "Natural numbers less than 5 start at 0 (the smallest natural number) and stop before 5, giving $\\{0,1,2,3,4\\}$.",
          explanationVi:
            "Các số tự nhiên nhỏ hơn 5 bắt đầu từ 0 (số tự nhiên nhỏ nhất) và dừng trước 5, cho ta $\\{0,1,2,3,4\\}$.",
        },
        {
          id: "wed-mc-2",
          prompt: "Is $7$ an element of the set $B = \\{2, 4, 6, 8\\}$?",
          promptVi: "Số $7$ có phải là phần tử của tập hợp $B = \\{2, 4, 6, 8\\}$ không?",
          options: [
            "Yes, because $7$ is odd",
            "No, because $7$ is not in the list",
            "Yes, because $7$ is a natural number",
            "No, because $B$ only has 3 elements",
          ],
          correctIndex: 1,
          explanation:
            "$B$ only contains the even numbers 2, 4, 6, 8 — $7$ is not listed, so it is not an element of $B$.",
          explanationVi:
            "$B$ chỉ chứa các số chẵn 2, 4, 6, 8 — số $7$ không có trong danh sách, nên không phải là phần tử của $B$.",
        },
        {
          id: "wed-mc-3",
          prompt: "What is the place value of the digit $7$ in $4{,}738$?",
          promptVi: "Chữ số $7$ trong số $4{,}738$ có giá trị hàng nào?",
          options: ["7 ones", "7 tens", "7 hundreds", "7 thousands"],
          correctIndex: 1,
          explanation: "In 4,738 the digit 7 sits in the tens column, so its value is 7 tens (70).",
          explanationVi: "Trong số 4.738, chữ số 7 nằm ở hàng chục, nên giá trị của nó là 7 chục (70).",
        },
        {
          id: "wed-mc-4",
          prompt: "Which symbol means 'is an element of'?",
          promptVi: "Ký hiệu nào có nghĩa là 'là phần tử của'?",
          options: ["$\\subset$", "$\\in$", "$\\cup$", "$\\cap$"],
          correctIndex: 1,
          explanation: "The symbol $\\in$ means 'is an element of' a set.",
          explanationVi: "Ký hiệu $\\in$ có nghĩa là 'là phần tử của' một tập hợp.",
        },
        {
          id: "wed-mc-5",
          prompt: "Order these natural numbers from smallest to largest: $305,\\ 350,\\ 53,\\ 530$",
          promptVi: "Sắp xếp các số tự nhiên sau theo thứ tự tăng dần: $305,\\ 350,\\ 53,\\ 530$",
          options: ["$53, 305, 350, 530$", "$305, 350, 53, 530$", "$530, 350, 305, 53$", "$53, 530, 305, 350$"],
          correctIndex: 0,
          explanation: "Comparing place values: 53 (two digits) is smallest, then 305, then 350, then 530 (largest).",
          explanationVi: "So sánh giá trị hàng: 53 (hai chữ số) nhỏ nhất, rồi đến 305, 350, và 530 (lớn nhất).",
        },
      ],
      flashcards: [
        {
          id: "wed-fc-1",
          front: "$\\in$",
          frontVi: "$\\in$",
          back: "'is an element of' — e.g. $3 \\in \\{1,2,3\\}$",
          backVi: "'là phần tử của' — ví dụ $3 \\in \\{1,2,3\\}$",
        },
        {
          id: "wed-fc-2",
          front: "Natural numbers ($\\mathbb{N}$)",
          frontVi: "Số tự nhiên ($\\mathbb{N}$)",
          back: "$0, 1, 2, 3, 4, 5, ...$ — the counting numbers",
          backVi: "$0, 1, 2, 3, 4, 5, ...$ — các số dùng để đếm",
        },
        {
          id: "wed-fc-3",
          front: "How do you write a set by listing its elements?",
          frontVi: "Làm thế nào để viết một tập hợp bằng cách liệt kê phần tử?",
          back: "Inside curly brackets, separated by commas: $\\{a, b, c\\}$",
          backVi: "Trong dấu ngoặc nhọn, các phần tử cách nhau bởi dấu phẩy: $\\{a, b, c\\}$",
        },
        {
          id: "wed-fc-4",
          front: "What is a subset?",
          frontVi: "Tập hợp con là gì?",
          back: "A set where every element also belongs to another set, e.g. $\\{1,2\\} \\subset \\{1,2,3\\}$",
          backVi: "Một tập hợp mà mọi phần tử đều thuộc một tập hợp khác, ví dụ $\\{1,2\\} \\subset \\{1,2,3\\}$",
        },
        {
          id: "wed-fc-5",
          front: "Place value of 6 in 6,042",
          frontVi: "Giá trị hàng của chữ số 6 trong số 6.042",
          back: "6 thousands (6,000)",
          backVi: "6 nghìn (6.000)",
        },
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
        instructionsVi:
          "Trình bày đầy đủ các bước làm bài vào phần để trống. Viết đáp số cuối cùng rõ ràng. Nhờ phụ huynh kiểm tra và ký xác nhận khi hoàn thành.",
        problems: [
          {
            id: "wed-wp-1",
            prompt: "Write the set $A$ of natural numbers greater than 3 and less than 10, by listing its elements.",
            promptVi: "Viết tập hợp $A$ các số tự nhiên lớn hơn 3 và nhỏ hơn 10 bằng cách liệt kê các phần tử.",
            workingLines: 2,
            bilingualTag: { en: "natural number", vi: "số tự nhiên" },
          },
          {
            id: "wed-wp-2",
            prompt: "Let $B = \\{x \\in \\mathbb{N} \\mid x < 6\\}$. List all the elements of set $B$.",
            promptVi: "Cho $B = \\{x \\in \\mathbb{N} \\mid x < 6\\}$. Liệt kê tất cả các phần tử của tập hợp $B$.",
            workingLines: 2,
            bilingualTag: { en: "element", vi: "phần tử" },
          },
          {
            id: "wed-wp-3",
            prompt: "Write the number $4{,}325$ in expanded (place value) form, e.g. $4{,}325 = 4000 + 300 + 20 + 5$.",
            promptVi: "Viết số $4{,}325$ dưới dạng phân tích theo giá trị hàng, ví dụ $4{,}325 = 4000 + 300 + 20 + 5$.",
            workingLines: 3,
          },
          {
            id: "wed-wp-4",
            prompt:
              "Arrange these numbers in increasing order, and explain the place-value reasoning you used: $2{,}345;\\ 999;\\ 10{,}020;\\ 2{,}354$.",
            promptVi:
              "Sắp xếp các số sau theo thứ tự tăng dần, và giải thích cách lập luận theo giá trị hàng bạn đã dùng: $2{,}345;\\ 999;\\ 10{,}020;\\ 2{,}354$.",
            workingLines: 3,
          },
          {
            id: "wed-wp-5",
            prompt:
              "Draw a circle to represent the set $C = \\{\\text{Monday, Wednesday, Friday}\\}$ and label each element inside it.",
            promptVi:
              "Vẽ một vòng tròn biểu diễn tập hợp $C = \\{\\text{Monday, Wednesday, Friday}\\}$ và ghi tên từng phần tử bên trong.",
            workingLines: 0,
            graphBox: true,
          },
          {
            id: "wed-wp-6",
            prompt:
              "A fruit box contains apples, mangoes, and pears. Let $D$ be the set of fruit types in the box. Write set $D$, then write how many elements it has using the notation $n(D) = \\,?$",
            promptVi:
              "Một hộp trái cây có táo, xoài và lê. Gọi $D$ là tập hợp các loại trái cây trong hộp. Viết tập hợp $D$, sau đó viết số phần tử của nó bằng ký hiệu $n(D) = \\,?$",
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
    titleVi: "Bài Toán Thực Tế & Thứ Tự Thực Hiện Phép Tính",
    learningIntentions: [
      "Apply the order of operations (BEDMAS) to solve multi-step expressions.",
      "Translate a real-world word problem into a numeric expression before solving it.",
      "Check an answer by substituting it back into the original problem.",
    ],
    learningIntentionsVi: [
      "Áp dụng thứ tự thực hiện phép tính (BEDMAS) để giải các biểu thức nhiều bước.",
      "Chuyển một bài toán có lời văn thành biểu thức số trước khi giải.",
      "Kiểm tra lại đáp số bằng cách thay vào bài toán ban đầu.",
    ],
    video: {
      title: "Math Antics - Order Of Operations",
      titleVi: "Giới thiệu về thứ tự thực hiện các phép tính | Khan Academy Tiếng Việt",
      videoUrlEn: "dAgfnK528RA",
      videoUrlVi: "pt9VhU3nXmw",
      durationMinutes: 10,
    },
    visualModel: {
      description:
        "A step-by-step 'operations staircase' diagram showing the BEDMAS order — Brackets, then Exponents, then Division & Multiplication (left to right), then Addition & Subtraction (left to right) — worked through using a shopping receipt example.",
      descriptionVi:
        "Sơ đồ 'cầu thang phép tính' từng bước thể hiện thứ tự BEDMAS — Dấu ngoặc, rồi Lũy thừa, rồi Nhân & Chia (từ trái sang phải), rồi Cộng & Trừ (từ trái sang phải) — minh họa bằng ví dụ hóa đơn mua sắm.",
      interactive: { kind: "bedmas-simulator" },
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
          promptVi: "$3 + 4 \\times 2$ bằng bao nhiêu?",
          options: ["14", "11", "10", "9"],
          correctIndex: 1,
          explanation: "Multiply first: $4\\times2=8$, then add: $3+8=11$.",
          explanationVi: "Nhân trước: $4\\times2=8$, rồi cộng: $3+8=11$.",
        },
        {
          id: "thu-mc-2",
          prompt: "What is $(5 + 3) \\times 2$?",
          promptVi: "$(5 + 3) \\times 2$ bằng bao nhiêu?",
          options: ["16", "11", "13", "10"],
          correctIndex: 0,
          explanation: "Brackets first: $5+3=8$, then multiply: $8\\times2=16$.",
          explanationVi: "Dấu ngoặc trước: $5+3=8$, rồi nhân: $8\\times2=16$.",
        },
        {
          id: "thu-mc-3",
          prompt:
            "Steve buys 3 packs of pens at \\$4 each, plus a \\$5 ruler. Which expression finds the total cost?",
          promptVi: "Steve mua 3 hộp bút giá \\$4 mỗi hộp, cộng thêm một cây thước \\$5. Biểu thức nào tính tổng chi phí?",
          options: ["$3+4\\times5$", "$3\\times4+5$", "$(3+4)\\times5$", "$3\\times(4+5)$"],
          correctIndex: 1,
          explanation: "3 packs at \\$4 each is $3\\times4$, plus the \\$5 ruler: $3\\times4+5$.",
          explanationVi: "3 hộp giá \\$4 mỗi hộp là $3\\times4$, cộng thêm cây thước \\$5: $3\\times4+5$.",
        },
        {
          id: "thu-mc-4",
          prompt: "What is $20 \\div 4 + 3^2$?",
          promptVi: "$20 \\div 4 + 3^2$ bằng bao nhiêu?",
          options: ["11", "14", "13", "29"],
          correctIndex: 1,
          explanation: "Exponent first: $3^2=9$. Then divide: $20\\div4=5$. Then add: $5+9=14$.",
          explanationVi: "Lũy thừa trước: $3^2=9$. Rồi chia: $20\\div4=5$. Rồi cộng: $5+9=14$.",
        },
        {
          id: "thu-mc-5",
          prompt: "Which part of $6 \\times (2+1)^2$ should be evaluated first?",
          promptVi: "Phần nào của $6 \\times (2+1)^2$ cần được tính trước?",
          options: ["Multiplication", "The exponent", "The bracket $(2+1)$", "Nothing, work left to right"],
          correctIndex: 2,
          explanation:
            "Brackets are always evaluated before exponents, multiplication, or any other operation.",
          explanationVi: "Dấu ngoặc luôn được tính trước lũy thừa, phép nhân, hoặc bất kỳ phép tính nào khác.",
        },
      ],
      flashcards: [
        {
          id: "thu-fc-1",
          front: "BEDMAS stands for...",
          frontVi: "BEDMAS là viết tắt của...",
          back: "Brackets, Exponents, Division/Multiplication, Addition/Subtraction",
          backVi: "Dấu ngoặc, Lũy thừa, Chia/Nhân, Cộng/Trừ",
        },
        {
          id: "thu-fc-2",
          front: "$10 - 2 \\times 3$",
          frontVi: "$10 - 2 \\times 3$",
          back: "$= 4$ (multiply first: $2\\times3=6$, then $10-6=4$)",
          backVi: "$= 4$ (nhân trước: $2\\times3=6$, rồi $10-6=4$)",
        },
        {
          id: "thu-fc-3",
          front: "Why do we need an order of operations?",
          frontVi: "Tại sao chúng ta cần thứ tự thực hiện phép tính?",
          back: "So that everyone gets the same, single correct answer for the same expression.",
          backVi: "Để mọi người đều ra cùng một đáp số đúng duy nhất cho cùng một biểu thức.",
        },
        {
          id: "thu-fc-4",
          front: "$2^3 + 1$",
          frontVi: "$2^3 + 1$",
          back: "$= 9$ (exponent first: $2^3=8$, then $8+1=9$)",
          backVi: "$= 9$ (lũy thừa trước: $2^3=8$, rồi $8+1=9$)",
        },
        {
          id: "thu-fc-5",
          front: "Multiplication and division are done...",
          frontVi: "Phép nhân và phép chia được thực hiện...",
          back: "...left to right, in the order they appear (same priority level).",
          backVi: "...từ trái sang phải, theo thứ tự xuất hiện (cùng mức độ ưu tiên).",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Translate each situation into a numeric expression, apply the order of operations, and show your working before writing the final answer.",
      descriptionVi:
        "Chuyển mỗi tình huống thành biểu thức số, áp dụng thứ tự thực hiện phép tính, và trình bày các bước làm trước khi viết đáp số cuối cùng.",
      items: [
        {
          id: "thu-ta-1",
          prompt:
            "Mum buys 4 boxes of eggs at \\$6 each and a carton of milk for \\$3. Write an expression for the total cost, then solve it.",
          promptVi:
            "Mẹ mua 4 hộp trứng giá \\$6 mỗi hộp và một hộp sữa giá \\$3. Viết biểu thức tính tổng chi phí, rồi giải.",
          multiline: true,
          placeholder: "Expression: ... Answer: ...",
        },
        {
          id: "thu-ta-2",
          prompt: "Evaluate: $15 - 3 \\times 2 + 4$",
          promptVi: "Tính: $15 - 3 \\times 2 + 4$",
          placeholder: "Your answer...",
        },
        {
          id: "thu-ta-3",
          prompt: "Evaluate: $(12 - 4) \\div 2^2$",
          promptVi: "Tính: $(12 - 4) \\div 2^2$",
          placeholder: "Your answer...",
        },
        {
          id: "thu-ta-4",
          prompt:
            "A classroom has 5 tables with 4 chairs each, plus 2 extra chairs by the door. Write and solve an expression for the total number of chairs.",
          promptVi:
            "Một lớp học có 5 bàn, mỗi bàn 4 ghế, cộng thêm 2 ghế ở cửa ra vào. Viết và giải biểu thức tính tổng số ghế.",
          multiline: true,
          placeholder: "Expression: ... Answer: ...",
        },
        {
          id: "thu-ta-5",
          prompt: "Evaluate: $7 + 3 \\times (6 - 2)$",
          promptVi: "Tính: $7 + 3 \\times (6 - 2)$",
          placeholder: "Your answer...",
        },
        {
          id: "thu-ta-6",
          prompt: "Explain in your own words why $2 + 3 \\times 4$ is not equal to $(2+3)\\times4$.",
          promptVi: "Giải thích bằng lời của bạn tại sao $2 + 3 \\times 4$ không bằng $(2+3)\\times4$.",
          multiline: true,
          placeholder: "Your explanation...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // FRIDAY — STEM: Logic & Coding (READY)
  // ---------------------------------------------------------------------
  {
    id: "w1-fri-logic-coding",
    week: 1,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-09",
    subject: "stem",
    title: "Advanced Problem Solving, Logic & Coding (Python)",
    titleVi: "Tư duy logic & Thuật toán cơ bản với Python",
    learningIntentions: [
      "Trace a step-by-step algorithm and predict its output.",
      "Use variables to store and update values inside a program.",
      "Follow a loop through each iteration and count how many times it runs.",
    ],
    learningIntentionsVi: [
      "Theo dõi thuật toán từng bước và dự đoán kết quả.",
      "Dùng biến để lưu trữ và cập nhật giá trị trong chương trình.",
      "Theo dõi vòng lặp qua từng lần lặp và đếm số lần lặp.",
    ],
    video: {
      title: "Coming soon",
      titleVi: "Lập trình Python - Bài 7. Vòng lặp for, while trong python",
      videoUrlEn: "",
      videoUrlVi: "xbxfr6C4i2M",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "An algorithm is a finite, ordered list of steps. A variable is a named box that stores a value, e.g. $x = 5$. A loop repeats a block of steps a fixed number of times: `for i in range(3)` runs the body $3$ times, with $i = 0, 1, 2$.",
      descriptionVi:
        "Thuật toán là một danh sách hữu hạn, có thứ tự các bước. Biến là một 'chiếc hộp' có tên dùng để lưu giá trị, ví dụ $x = 5$. Vòng lặp lặp lại một khối lệnh một số lần cố định: `for i in range(3)` chạy thân vòng lặp $3$ lần, với $i = 0, 1, 2$.",
      glossary: [
        { en: "algorithm", vi: "thuật toán", note: "a finite, ordered list of steps to solve a problem" },
        { en: "variable", vi: "biến", note: "a named container that stores a value" },
        { en: "loop", vi: "vòng lặp", note: "a block of steps that repeats" },
        { en: "iteration", vi: "lần lặp", note: "one pass through the body of a loop" },
        { en: "condition", vi: "điều kiện", note: "a true/false test that decides which branch runs" },
      ],
      interactive: { kind: "robot-code-explorer" },
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w1-fri-mc-1",
          prompt: "How many times does the body of `for i in range(4):` run?",
          promptVi: "Thân vòng lặp `for i in range(4):` chạy bao nhiêu lần?",
          options: ["$3$", "$4$", "$5$", "$0$"],
          correctIndex: 1,
          explanation: "`range(4)` produces $0, 1, 2, 3$ — four values, so the body runs $4$ times.",
          explanationVi: "`range(4)` sinh ra $0, 1, 2, 3$ — bốn giá trị, nên thân vòng lặp chạy $4$ lần.",
        },
        {
          id: "w1-fri-mc-2",
          prompt: "After `x = 3` then `x = x + 2`, what is the value of `x`?",
          promptVi: "Sau `x = 3` rồi `x = x + 2`, giá trị của `x` là bao nhiêu?",
          options: ["$3$", "$5$", "$2$", "$32$"],
          correctIndex: 1,
          explanation: "`x = x + 2` reads the old value ($3$), adds $2$, and stores $5$ back into `x`.",
          explanationVi: "`x = x + 2` đọc giá trị cũ ($3$), cộng thêm $2$, rồi lưu $5$ trở lại vào `x`.",
        },
        {
          id: "w1-fri-mc-3",
          prompt: "What does `if x > 10:` do?",
          promptVi: "`if x > 10:` làm gì?",
          options: [
            "Always runs the next block",
            "Runs the next block only when $x > 10$ is true",
            "Repeats the next block 10 times",
            "Stops the program",
          ],
          correctIndex: 1,
          explanation: "An `if` statement runs its block only when the condition is true.",
          explanationVi: "Câu lệnh `if` chỉ chạy khối lệnh khi điều kiện đúng.",
        },
      ],
      flashcards: [
        { id: "w1-fri-fc-1", front: "Algorithm", frontVi: "Thuật toán", back: "A finite, ordered list of steps.", backVi: "Danh sách hữu hạn, có thứ tự các bước." },
        { id: "w1-fri-fc-2", front: "`range(3)`", frontVi: "`range(3)`", back: "$0, 1, 2$", backVi: "$0, 1, 2$" },
        { id: "w1-fri-fc-3", front: "`x = x + 1`", frontVi: "`x = x + 1`", back: "Increases `x` by $1$.", backVi: "Tăng `x` thêm $1$." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 8,
      exerciseNumber: "Exercise 1A — Logic & Coding",
      description:
        "Trace each algorithm by hand, write down the value of every variable at each step, then state the final output.",
      descriptionVi:
        "Theo dõi từng thuật toán bằng tay, ghi lại giá trị của mỗi biến ở từng bước, rồi nêu kết quả cuối cùng.",
      items: [
        {
          id: "w1-fri-ta-1",
          prompt:
            "Trace this algorithm and state the final value of `total`:\n```\ntotal = 0\nfor i in range(1, 5):\n    total = total + i\n```",
          promptVi:
            "Theo dõi thuật toán sau và nêu giá trị cuối cùng của `total`:\n```\ntotal = 0\nfor i in range(1, 5):\n    total = total + i\n```",
          multiline: true,
          placeholder: "i = 1: total = ...\ni = 2: total = ...\nFinal total = ...",
        },
        {
          id: "w1-fri-ta-2",
          prompt:
            "How many times does the body of this loop run, and what is the final value of `count`?\n```\ncount = 0\nfor i in range(6):\n    count = count + 2\n```",
          promptVi:
            "Thân vòng lặp sau chạy bao nhiêu lần, và giá trị cuối cùng của `count` là bao nhiêu?\n```\ncount = 0\nfor i in range(6):\n    count = count + 2\n```",
          multiline: true,
          placeholder: "Iterations: ...\nFinal count: ...",
        },
        {
          id: "w1-fri-ta-3",
          prompt:
            "Trace this branching algorithm and state what is printed:\n```\nx = 7\nif x > 10:\n    print(\"big\")\nelse:\n    print(\"small\")\n```",
          promptVi:
            "Theo dõi thuật toán rẽ nhánh sau và nêu kết quả in ra:\n```\nx = 7\nif x > 10:\n    print(\"big\")\nelse:\n    print(\"small\")\n```",
          multiline: true,
          placeholder: "Condition x > 10 is ...\nPrinted: ...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // SATURDAY — English: Extended Composition (READY)
  // ---------------------------------------------------------------------
  {
    id: "w1-sat-extended-composition",
    week: 1,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-10",
    subject: "english",
    title: "Extended Composition & Polishing",
    learningIntentions: [
      "Vary sentence length and structure to keep the reader engaged.",
      "Replace weak verbs and vague words with precise, vivid choices.",
      "Use PEEL transitions to link paragraphs into a coherent whole.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A polished paragraph alternates short and long sentences. Short sentences punch; long sentences explain. PEEL transitions (\"Furthermore,\", \"However,\", \"Therefore,\") link each paragraph back to the argument.",
      glossary: [
        { en: "sentence variety", vi: "", note: "mixing short and long sentences for rhythm" },
        { en: "precise verb", vi: "", note: "a vivid verb that replaces a weak one" },
        { en: "transition", vi: "", note: "a word or phrase that links ideas between sentences or paragraphs" },
        { en: "proofread", vi: "", note: "read carefully to find and fix errors" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w1-sat-mc-1",
          prompt: "Which sentence is the most polished?",
          options: [
            "The dog went to the park and it was good.",
            "The dog bounded into the park, tail wagging.",
            "The dog is at the park.",
            "The dog did go to the park.",
          ],
          correctIndex: 1,
          explanation: "It uses a precise verb (\"bounded\") and a vivid detail (\"tail wagging\").",
        },
        {
          id: "w1-sat-mc-2",
          prompt: "Which transition best links two paragraphs that contrast?",
          options: ["Furthermore,", "However,", "Therefore,", "For example,"],
          correctIndex: 1,
          explanation: "\"However,\" signals a contrast between the two paragraphs.",
        },
        {
          id: "w1-sat-mc-3",
          prompt: "Why do writers mix short and long sentences?",
          options: [
            "To make the writing longer",
            "To create rhythm and keep the reader engaged",
            "To confuse the reader",
            "Because short sentences are always better",
          ],
          correctIndex: 1,
          explanation: "Variety creates rhythm and holds the reader's attention.",
        },
      ],
      flashcards: [
        { id: "w1-sat-fc-1", front: "Weak: \"The food was good.\"", back: "Strong: \"The food was delicious.\"" },
        { id: "w1-sat-fc-2", front: "Contrast transition", back: "\"However,\"" },
        { id: "w1-sat-fc-3", front: "Cause transition", back: "\"Therefore,\"" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 24,
      exerciseNumber: "Exercise 2C — Polishing",
      description:
        "Analyse the sample paragraph, then rewrite it with stronger verbs, varied sentence lengths, and a clear PEEL transition.",
      items: [
        {
          id: "w1-sat-ta-1",
          prompt:
            "Read this paragraph and identify one weak verb and one place where a PEEL transition is missing:\n\"Reading is good. It helps you learn words. It also helps you write better. So you should read every day.\"",
          multiline: true,
          placeholder: "Weak verb: ...\nMissing transition: ...",
        },
        {
          id: "w1-sat-ta-2",
          prompt:
            "Rewrite the paragraph from question 1 with at least one strong verb, one short sentence, and one long sentence.",
          multiline: true,
          placeholder: "Your rewritten paragraph...",
        },
        {
          id: "w1-sat-ta-3",
          prompt:
            "Proofread this sentence and correct all errors: \"the student's was very proud of there work on the project\"",
          placeholder: "Corrected sentence...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // SUNDAY — Review & Prep (READY)
  // ---------------------------------------------------------------------
  {
    id: "w1-sun-review-prep",
    week: 1,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 1 · Term 4",
    date: "2026-10-11",
    subject: "maths",
    title: "Review & Prep — Visual Maths Wrap-up",
    titleVi: "Tổng kết & Ôn tập trực quan Toán Tuần 1",
    learningIntentions: [
      "Consolidate sets, natural numbers, and place value from Week 1.",
      "Apply the order of operations (BEDMAS) to mixed expressions.",
      "Check answers by substituting them back into the original problem.",
    ],
    learningIntentionsVi: [
      "Củng cố tập hợp, số tự nhiên và giá trị hàng của Tuần 1.",
      "Áp dụng thứ tự thực hiện phép tính (BEDMAS) cho biểu thức hỗn hợp.",
      "Kiểm tra đáp số bằng cách thay vào bài toán ban đầu.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Week 1 maths summary: a set is a collection of elements, e.g. $A = \\{0, 1, 2, 3\\}$; natural numbers are $\\mathbb{N} = \\{0, 1, 2, 3, \\dots\\}$; place value breaks a number into powers of 10; and BEDMAS orders operations: Brackets, Exponents, $\\times \\div$, then $+ -$.",
      descriptionVi:
        "Tóm tắt Toán Tuần 1: tập hợp là một bộ sưu tập các phần tử, ví dụ $A = \\{0, 1, 2, 3\\}$; số tự nhiên là $\\mathbb{N} = \\{0, 1, 2, 3, \\dots\\}$; giá trị hàng phân tích số thành các lũy thừa của 10; và BEDMAS sắp xếp thứ tự phép tính: Ngoặc, Lũy thừa, $\\times \\div$, rồi $+ -$.",
      glossary: [
        { en: "set", vi: "tập hợp", note: "a collection of distinct elements" },
        { en: "natural number", vi: "số tự nhiên", note: "the counting numbers 0, 1, 2, 3, ..." },
        { en: "place value", vi: "giá trị hàng", note: "the value of a digit based on its position" },
        { en: "BEDMAS", vi: "BEDMAS", note: "the order of operations: Brackets, Exponents, ×÷, +−" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w1-sun-mc-1",
          prompt: "Which set lists the natural numbers less than 4?",
          promptVi: "Tập hợp nào liệt kê các số tự nhiên nhỏ hơn 4?",
          options: ["$\\{1, 2, 3, 4\\}$", "$\\{0, 1, 2, 3\\}$", "$\\{4, 5, 6\\}$", "$\\{-1, 0, 1\\}$"],
          correctIndex: 1,
          explanation: "Natural numbers less than 4 start at 0 and stop before 4: $\\{0, 1, 2, 3\\}$.",
          explanationVi: "Số tự nhiên nhỏ hơn 4 bắt đầu từ 0 và dừng trước 4: $\\{0, 1, 2, 3\\}$.",
        },
        {
          id: "w1-sun-mc-2",
          prompt: "What is the place value of the digit $5$ in $3{,}542$?",
          promptVi: "Chữ số $5$ trong số $3{,}542$ có giá trị hàng nào?",
          options: ["5 ones", "5 tens", "5 hundreds", "5 thousands"],
          correctIndex: 2,
          explanation: "In 3,542 the digit 5 sits in the hundreds column, so its value is 5 hundreds (500).",
          explanationVi: "Trong số 3.542, chữ số 5 nằm ở hàng trăm, nên giá trị của nó là 5 trăm (500).",
        },
        {
          id: "w1-sun-mc-3",
          prompt: "Evaluate $4 + 3 \\times 2^2$.",
          promptVi: "Tính $4 + 3 \\times 2^2$.",
          options: ["$16$", "$28$", "$14$", "$10$"],
          correctIndex: 0,
          explanation: "Exponent first: $2^2 = 4$. Multiply: $3 \\times 4 = 12$. Add: $4 + 12 = 16$.",
          explanationVi: "Lũy thừa trước: $2^2 = 4$. Nhân: $3 \\times 4 = 12$. Cộng: $4 + 12 = 16$.",
        },
      ],
      flashcards: [
        { id: "w1-sun-fc-1", front: "$\\mathbb{N}$", frontVi: "$\\mathbb{N}$", back: "$0, 1, 2, 3, \\dots$", backVi: "$0, 1, 2, 3, \\dots$" },
        { id: "w1-sun-fc-2", front: "BEDMAS order", frontVi: "Thứ tự BEDMAS", back: "Brackets, Exponents, ×÷, +−", backVi: "Ngoặc, Lũy thừa, ×÷, +−" },
        { id: "w1-sun-fc-3", front: "Place value of 7 in 7,204", frontVi: "Giá trị hàng của 7 trong 7.204", back: "7 thousands (7,000)", backVi: "7 nghìn (7.000)" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Synthesis review covering sets, natural numbers, place value, and order of operations. Show all working.",
      descriptionVi:
        "Ôn tập tổng hợp bao gồm tập hợp, số tự nhiên, giá trị hàng và thứ tự phép tính. Trình bày đầy đủ các bước.",
      items: [
        {
          id: "w1-sun-ta-1",
          prompt: "Write the set $A$ of natural numbers greater than 2 and less than 8, by listing its elements.",
          promptVi: "Viết tập hợp $A$ các số tự nhiên lớn hơn 2 và nhỏ hơn 8 bằng cách liệt kê các phần tử.",
          placeholder: "A = { ... }",
        },
        {
          id: "w1-sun-ta-2",
          prompt: "Write $5{,}306$ in expanded (place value) form.",
          promptVi: "Viết $5{,}306$ dưới dạng phân tích theo giá trị hàng.",
          placeholder: "5,306 = ...",
        },
        {
          id: "w1-sun-ta-3",
          prompt: "Evaluate: $20 - 3 \\times (4 + 2)$",
          promptVi: "Tính: $20 - 3 \\times (4 + 2)$",
          multiline: true,
          placeholder: "Step 1: ...\nStep 2: ...\nAnswer: ...",
        },
        {
          id: "w1-sun-ta-4",
          prompt:
            "A shop sells 5 notebooks at \\$3 each and 2 pens at \\$4 each. Write an expression for the total cost, then solve it.",
          promptVi:
            "Cửa hàng bán 5 quyển vở giá \\$3 mỗi quyển và 2 cây bút giá \\$4 mỗi cây. Viết biểu thức tính tổng chi phí, rồi giải.",
          multiline: true,
          placeholder: "Expression: ...\nAnswer: ...",
        },
      ],
    },
  },

  // =====================================================================
  // WEEK 2 — Powers & Exponents (Lũy thừa & Số mũ)
  // =====================================================================

  // ---------------------------------------------------------------------
  // MONDAY — English: Compound Sentences & Coordinating Conjunctions (FANBOYS)
  // ---------------------------------------------------------------------
  {
    id: "w2-mon-compound-sentences",
    week: 2,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-12",
    subject: "english",
    title: "Compound Sentences & Coordinating Conjunctions (FANBOYS)",
    learningIntentions: [
      "Identify the seven coordinating conjunctions (for, and, nor, but, or, yet, so) using the acronym FANBOYS.",
      "Join two independent clauses into one compound sentence using a coordinating conjunction.",
      "Apply the comma-before-the-conjunction rule when joining two independent clauses.",
    ],
    video: {
      title: "Compound Sentences & Coordinating Conjunctions (FANBOYS)",
      videoUrlEn: "vNRidGbfaPg",
      videoUrlVi: "",
      durationMinutes: 6,
    },
    visualModel: {
      description:
        "A compound sentence joins two independent clauses — each one a complete sentence on its own — using a comma plus one of the seven coordinating conjunctions, remembered by the acronym FANBOYS (for, and, nor, but, or, yet, so): \"Steve finished his homework, and he watched a movie.\" Each half could stand alone: \"Steve finished his homework.\" / \"He watched a movie.\" The comma always goes immediately before the conjunction, not after it. Think of the two clauses as independent train cars hooked together by a special coupling link — if you unhook the link, both cars can still roll on their own.",
      interactive: {
        kind: "compound-sentence-model",
      },
      glossary: [
        { en: "coordinating conjunction", vi: "", note: "one of seven words (for, and, nor, but, or, yet, so) that joins two independent clauses of equal weight" },
        { en: "compound sentence", vi: "", note: "two independent clauses joined by a comma and a coordinating conjunction" },
        { en: "FANBOYS", vi: "", note: "an acronym for the seven coordinating conjunctions: for, and, nor, but, or, yet, so" },
        { en: "independent clause", vi: "", note: "a complete sentence with a subject and a verb that can stand alone" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-mon-compound-sentences-mc-1",
          prompt:
            "Which of the following groups of words is an independent clause that can stand alone as a complete sentence?",
          options: [
            "Because the bell rang for the end of period one",
            "When the rain finally stopped falling",
            "The soccer team practiced hard after school",
            "Although Sarah forgot her science textbook",
          ],
          correctIndex: 2,
          explanation:
            "This group of words contains a clear subject (\"The soccer team\") and verb (\"practiced\") and forms a complete, independent thought. The other options all start with subordinating words (\"because\", \"when\", \"although\") that turn them into dependent clauses.",
          hint: "Remember that an independent clause contains a subject and a verb and expresses a complete, standalone thought without needing extra words attached.",
        },
        {
          id: "w2-mon-compound-sentences-mc-2",
          prompt:
            "Choose the correct FANBOYS coordinating conjunction to show a contrast in this sentence: \"Mason wanted to play outside in the sun, _____ it began to pour with rain.\"",
          options: ["and", "so", "or", "but"],
          correctIndex: 3,
          explanation:
            "\"But\" is the coordinating conjunction used to show a contrast or unexpected turn of events — wanting sunshine and getting rain are opposite situations.",
          hint: "You are looking for a word that shows an unexpected change or opposite direction between wanting sunshine and getting rain.",
        },
        {
          id: "w2-mon-compound-sentences-mc-3",
          prompt:
            "Choose the correct coordinating conjunction to show a consequence or result: \"Chloe studied hard for her spelling test, _____ she received an excellent grade.\"",
          options: ["so", "but", "nor", "for"],
          correctIndex: 0,
          explanation:
            "\"So\" expresses a consequence or result — receiving an excellent grade is the direct result of studying hard.",
          hint: "Think about cause and effect. Getting a great grade happened as a direct result of studying hard.",
        },
        {
          id: "w2-mon-compound-sentences-mc-4",
          prompt:
            "Which of these compound sentences is punctuated correctly with a comma before the coordinating conjunction?",
          options: [
            "The wind blew fiercely and the power went out in the suburb",
            "The wind blew fiercely, and the power went out in the suburb",
            "The wind, blew fiercely and the power went out in the suburb",
            "The wind blew fiercely and, the power went out in the suburb",
          ],
          correctIndex: 1,
          explanation:
            "The comma is correctly placed right before the coordinating conjunction \"and\", separating the two independent clauses.",
          hint: "In a compound sentence joining two complete thoughts, the comma goes right before the coordinating conjunction.",
        },
        {
          id: "w2-mon-compound-sentences-mc-5",
          prompt:
            "Why is a comma required right before the coordinating conjunction in the sentence \"The library was closed, so we went to the bookstore instead\"?",
          options: [
            "It is separating items in a long list of nouns",
            "It comes immediately after a dependent introductory clause",
            "It joins two complete, independent clauses into a single compound sentence",
            "It indicates that someone is speaking directly in dialogue",
          ],
          correctIndex: 2,
          explanation:
            "Both \"The library was closed\" and \"we went to the bookstore instead\" are independent clauses, so they need a comma plus the coordinating conjunction \"so\".",
          hint: "Look at the text on either side of the word \"so\" — are both sides complete sentences by themselves?",
        },
      ],
      flashcards: [
        { id: "w2-mon-compound-sentences-fc-1", front: "FANBOYS", back: "for, and, nor, but, or, yet, so — the seven coordinating conjunctions." },
        { id: "w2-mon-compound-sentences-fc-2", front: "Compound sentence comma rule", back: "The comma goes immediately before the coordinating conjunction." },
        { id: "w2-mon-compound-sentences-fc-3", front: "Independent clause", back: "A complete sentence with a subject and a verb that can stand alone." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Your Challenge: for each prompt below, write two compound sentences using two different FANBOYS (For, And, Nor, But, Or, Yet, So) coordinating conjunctions. Don't forget your comma right before the conjunction!",
      items: [
        {
          id: "w2-mon-compound-sentences-ta-1",
          prompt:
            "Prompt 1 — A sudden storm rolls in during the school's outdoor sports day. Write two compound sentences describing what happens, each using a different FANBOYS conjunction.",
          multiline: true,
          placeholder: "Sentence 1 (conjunction: ...): ...\nSentence 2 (conjunction: ...): ...",
        },
        {
          id: "w2-mon-compound-sentences-ta-2",
          prompt:
            "Prompt 2 — You find a mysterious, locked box your grandmother left behind. Write two compound sentences describing what you do next, each using a different FANBOYS conjunction.",
          multiline: true,
          placeholder: "Sentence 1 (conjunction: ...): ...\nSentence 2 (conjunction: ...): ...",
        },
        {
          id: "w2-mon-compound-sentences-ta-3",
          prompt:
            "Prompt 3 — Two best friends can't agree on which movie to watch on a Friday night. Write two compound sentences describing how it's resolved, each using a different FANBOYS conjunction.",
          multiline: true,
          placeholder: "Sentence 1 (conjunction: ...): ...\nSentence 2 (conjunction: ...): ...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // TUESDAY — English: Topic Sentences & Paragraph Unity
  // ---------------------------------------------------------------------
  {
    id: "w2-tue-topic-sentences",
    week: 2,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-13",
    subject: "english",
    title: "Topic Sentences & Paragraph Unity",
    learningIntentions: [
      "Write a clear topic sentence that states the main idea of a paragraph.",
      "Check whether a supporting sentence stays on-topic or drifts away from the main idea.",
      "Revise a paragraph by cutting sentences that break its unity.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A paragraph has unity when every sentence supports one main idea, stated in the topic sentence — usually the first sentence. Picture the topic sentence as the paragraph's umbrella: every supporting sentence must fit underneath it. A sentence that drifts onto a different idea doesn't fit under the umbrella, so it should be cut or moved to a different paragraph.",
      glossary: [
        { en: "topic sentence", vi: "", note: "the sentence that states the main idea of a paragraph, usually first" },
        { en: "supporting sentence", vi: "", note: "a sentence that gives detail, evidence, or explanation for the topic sentence" },
        { en: "paragraph unity", vi: "", note: "when every sentence in a paragraph relates to the same main idea" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-tue-topic-sentences-mc-1",
          prompt: "Which sentence is the best topic sentence for a paragraph about the benefits of regular exercise?",
          options: [
            "Yesterday I went for a run.",
            "Regular exercise improves both physical and mental health.",
            "My favourite sport is swimming.",
            "Exercise can sometimes cause sore muscles.",
          ],
          correctIndex: 1,
          explanation: "A topic sentence states the paragraph's main idea in a general way the rest of the paragraph can support — this one introduces both physical and mental benefits.",
        },
        {
          id: "w2-tue-topic-sentences-mc-2",
          prompt: "Topic sentence: 'Dogs make excellent pets for busy families.' Which sentence does NOT belong in this paragraph?",
          options: [
            "Dogs can be left with a dog-walker during the day.",
            "Dogs are loyal and easy to train.",
            "Cats are more independent than dogs.",
            "Dogs encourage children to be active outdoors.",
          ],
          correctIndex: 2,
          explanation: "This sentence shifts the focus to cats instead of supporting the topic sentence about dogs as pets for busy families.",
        },
        {
          id: "w2-tue-topic-sentences-mc-3",
          prompt: "Where does the topic sentence usually appear in a paragraph?",
          options: ["Always in the middle", "Usually first, stating the main idea", "Always last, as a summary", "It is never written down"],
          correctIndex: 1,
          explanation: "A topic sentence is usually the first sentence of a paragraph, announcing the main idea the rest of the paragraph supports.",
        },
        {
          id: "w2-tue-topic-sentences-mc-4",
          prompt: "A paragraph has 'unity' when...",
          options: [
            "it contains exactly five sentences",
            "every sentence relates to the same main idea",
            "it uses only short sentences",
            "it has no topic sentence",
          ],
          correctIndex: 1,
          explanation: "Unity means every sentence in the paragraph supports the same main idea stated in the topic sentence.",
        },
      ],
      flashcards: [
        { id: "w2-tue-topic-sentences-fc-1", front: "Topic sentence", back: "States the main idea of a paragraph, usually first." },
        { id: "w2-tue-topic-sentences-fc-2", front: "Paragraph unity", back: "Every sentence in the paragraph relates to the same main idea." },
        { id: "w2-tue-topic-sentences-fc-3", front: "Off-topic sentence", back: "A sentence that drifts away from the paragraph's main idea — cut it or move it." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 33,
      exerciseNumber: "Exercise 4C — Paragraph Unity",
      description:
        "Read each paragraph, identify its topic sentence, then find and cut any sentence that breaks the paragraph's unity.",
      items: [
        {
          id: "w2-tue-topic-sentences-ta-1",
          prompt: "Write a topic sentence for a paragraph that will explain why recycling is important.",
          placeholder: "Topic sentence: ...",
        },
        {
          id: "w2-tue-topic-sentences-ta-2",
          prompt:
            "Read this paragraph. Topic sentence: 'The school library is a great place to study.' Which sentence does not belong, and why?\n\"The library is quiet and well-lit. It has thousands of books to borrow. The cafeteria serves lunch at 12:30. Students can also use the computers for research.\"",
          multiline: true,
          placeholder: "Sentence that doesn't belong: ...\nWhy: ...",
        },
        {
          id: "w2-tue-topic-sentences-ta-3",
          prompt:
            "Rewrite this paragraph, cutting the one sentence that breaks its unity:\n\"Playing a musical instrument builds discipline. Practising scales every day teaches patience. My brother plays the guitar. Musicians also learn to read sheet music, which strengthens focus.\"",
          multiline: true,
          placeholder: "Your rewritten paragraph...",
        },
        {
          id: "w2-tue-topic-sentences-ta-4",
          prompt: "Identify the topic sentence in this paragraph: 'Keeping a pet teaches responsibility. Feeding and walking a dog every day builds a daily routine. Pets also need regular vet visits and grooming.'",
          placeholder: "Topic sentence: ...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // WEDNESDAY — Powers of 10 & Scientific Representation
  // ---------------------------------------------------------------------
  {
    id: "w2-wed-powers-of-ten",
    week: 2,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-14",
    subject: "maths",
    moduleId: "exponents",
    title: "Powers of 10 & Scientific Representation",
    titleVi: "Lũy thừa của 10 & Biểu diễn số lớn",
    learningIntentions: [
      "Express numbers in expanded form using powers of 10",
    ],
    learningIntentionsVi: [
      "Biểu diễn số tự nhiên dưới dạng tổng các lũy thừa của 10",
    ],
    video: {
      title: "Powers of 10",
      titleVi: "Lũy thừa của 10",
      videoUrlEn: "vo8etPDJ4AE",
      videoUrlVi: "f9OVigQwQeU",
      durationMinutes: 8,
    },
    visualModel: {
      description:
        "Every place value is a power of 10: $10^0 = 1$, $10^1 = 10$, $10^2 = 100$, $10^3 = 1000$, and so on. Any natural number can be written as a sum of digit $\\times$ power of 10, e.g. $4{,}325 = 4 \\cdot 10^3 + 3 \\cdot 10^2 + 2 \\cdot 10^1 + 5 \\cdot 10^0$.",
      descriptionVi:
        "Mỗi hàng là một lũy thừa của 10: $10^0 = 1$, $10^1 = 10$, $10^2 = 100$, $10^3 = 1000$, ... Mọi số tự nhiên đều viết được thành tổng của chữ số $\\times$ lũy thừa của 10, ví dụ $4{,}325 = 4 \\cdot 10^3 + 3 \\cdot 10^2 + 2 \\cdot 10^1 + 5 \\cdot 10^0$.",
      glossary: [
        { en: "power of 10", vi: "lũy thừa của 10", note: "10 raised to a whole-number exponent" },
        { en: "expanded form", vi: "dạng khai triển", note: "writing a number as a sum of place-value terms" },
        { en: "place value", vi: "giá trị theo hàng", note: "the value of a digit based on its position" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-wed-mc-1",
          prompt: "What is $10^4$?",
          promptVi: "$10^4$ bằng bao nhiêu?",
          options: ["$40$", "$400$", "$1{,}000$", "$10{,}000$"],
          correctIndex: 3,
          explanation: "$10^4 = 10 \\times 10 \\times 10 \\times 10 = 10{,}000$.",
          explanationVi: "$10^4 = 10 \\times 10 \\times 10 \\times 10 = 10{,}000$.",
        },
        {
          id: "w2-wed-mc-2",
          prompt: "Write $3{,}000$ as a power of 10 times a digit.",
          promptVi: "Viết $3{,}000$ dưới dạng chữ số nhân với lũy thừa của 10.",
          options: ["$3 \\cdot 10^2$", "$3 \\cdot 10^3$", "$3 \\cdot 10^4$", "$30 \\cdot 10^2$"],
          correctIndex: 1,
          explanation: "$3{,}000 = 3 \\times 1000 = 3 \\cdot 10^3$.",
          explanationVi: "$3{,}000 = 3 \\times 1000 = 3 \\cdot 10^3$.",
        },
        {
          id: "w2-wed-mc-3",
          prompt: "Which is the expanded form of $2{,}507$?",
          promptVi: "Dạng khai triển của $2{,}507$ là gì?",
          options: [
            "$2 \\cdot 10^3 + 5 \\cdot 10^2 + 7 \\cdot 10^0$",
            "$2 \\cdot 10^3 + 5 \\cdot 10^1 + 7 \\cdot 10^0$",
            "$2 \\cdot 10^2 + 5 \\cdot 10^1 + 7$",
            "$2 \\cdot 10^4 + 5 \\cdot 10^2 + 7$",
          ],
          correctIndex: 0,
          explanation: "$2{,}507 = 2000 + 500 + 7 = 2 \\cdot 10^3 + 5 \\cdot 10^2 + 7 \\cdot 10^0$.",
          explanationVi: "$2{,}507 = 2000 + 500 + 7 = 2 \\cdot 10^3 + 5 \\cdot 10^2 + 7 \\cdot 10^0$.",
        },
      ],
      flashcards: [
        {
          id: "w2-wed-fc-1",
          front: "$10^0$",
          frontVi: "$10^0$",
          back: "$1$",
          backVi: "$1$",
        },
        {
          id: "w2-wed-fc-2",
          front: "$10^5$",
          frontVi: "$10^5$",
          back: "$100{,}000$",
          backVi: "$100{,}000$",
        },
        {
          id: "w2-wed-fc-3",
          front: "Expanded form of $6{,}040$",
          frontVi: "Dạng khai triển của $6{,}040$",
          back: "$6 \\cdot 10^3 + 4 \\cdot 10^1$",
          backVi: "$6 \\cdot 10^3 + 4 \\cdot 10^1$",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Write each number in expanded form using powers of 10, then write each expanded form back as a numeral.",
      descriptionVi:
        "Viết mỗi số dưới dạng khai triển bằng lũy thừa của 10, rồi viết mỗi dạng khai triển trở lại thành số.",
      items: [
        {
          id: "w2-wed-ta-1",
          prompt: "Write $8{,}204$ in expanded form using powers of 10.",
          promptVi: "Viết $8{,}204$ dưới dạng khai triển bằng lũy thừa của 10.",
          placeholder: "Your answer...",
        },
        {
          id: "w2-wed-ta-2",
          prompt: "Write $5 \\cdot 10^4 + 2 \\cdot 10^2 + 9 \\cdot 10^0$ as a numeral.",
          promptVi: "Viết $5 \\cdot 10^4 + 2 \\cdot 10^2 + 9 \\cdot 10^0$ thành số.",
          placeholder: "Your answer...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // THURSDAY — Applied Problems with Exponents
  // ---------------------------------------------------------------------
  {
    id: "w2-thu-word-problems",
    week: 2,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-15",
    subject: "maths",
    moduleId: "exponents",
    title: "Applied Problems with Exponents",
    titleVi: "Bài toán thực tế về số mũ",
    learningIntentions: [
      "Solve real-world doubling and growth word problems",
    ],
    learningIntentionsVi: [
      "Giải bài toán thực tế về quy luật nhân đôi và lũy thừa",
    ],
    video: {
      title: "Exponent Word Problems",
      titleVi: "Bài toán thực tế về lũy thừa",
      videoUrlEn: "vo8etPDJ4AE",
      videoUrlVi: "f9OVigQwQeU",
      durationMinutes: 11,
    },
    visualModel: {
      description:
        "Doubling problems follow the pattern $2^n$: after $n$ doublings there are $2^n$ items. For example, a rumour told to 2 people who each tell 2 more grows as $2, 4, 8, 16, \\dots = 2^n$.",
      descriptionVi:
        "Bài toán nhân đôi tuân theo quy luật $2^n$: sau $n$ lần nhân đôi có $2^n$ đối tượng. Ví dụ, một tin đồn kể cho 2 người, mỗi người lại kể cho 2 người khác sẽ tăng theo $2, 4, 8, 16, \\dots = 2^n$.",
      glossary: [
        { en: "doubling", vi: "nhân đôi", note: "multiplying by 2 each step" },
        { en: "growth pattern", vi: "quy luật tăng trưởng", note: "a rule describing how a quantity changes" },
        { en: "exponential", vi: "theo cấp số nhân", note: "growing by a constant factor each step" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-thu-mc-1",
          prompt:
            "A bacteria culture doubles every hour. If it starts with $1$ bacterium, how many are there after $5$ hours?",
          promptVi:
            "Một mẻ vi khuẩn nhân đôi mỗi giờ. Nếu ban đầu có $1$ vi khuẩn, sau $5$ giờ có bao nhiêu vi khuẩn?",
          options: ["$10$", "$25$", "$32$", "$64$"],
          correctIndex: 2,
          explanation: "After $5$ doublings: $2^5 = 32$.",
          explanationVi: "Sau $5$ lần nhân đôi: $2^5 = 32$.",
        },
        {
          id: "w2-thu-mc-2",
          prompt:
            "A sheet of paper is folded in half $4$ times. How many layers thick is it?",
          promptVi:
            "Một tờ giấy được gấp đôi $4$ lần. Nó dày bao nhiêu lớp?",
          options: ["$8$", "$12$", "$16$", "$24$"],
          correctIndex: 2,
          explanation: "Each fold doubles the layers: $2^4 = 16$.",
          explanationVi: "Mỗi lần gấp nhân đôi số lớp: $2^4 = 16$.",
        },
        {
          id: "w2-thu-mc-3",
          prompt:
            "A square garden has side length $9\\text{ m}$. What is its area, written as a power?",
          promptVi:
            "Một khu vườn hình vuông có cạnh $9\\text{ m}$. Diện tích của nó, viết dưới dạng lũy thừa, là gì?",
          options: ["$9^2\\text{ m}^2$", "$9 \\cdot 2\\text{ m}^2$", "$18\\text{ m}^2$", "$81^2\\text{ m}^2$"],
          correctIndex: 0,
          explanation: "Area of a square is side$^2$, so $9^2 = 81\\text{ m}^2$.",
          explanationVi: "Diện tích hình vuông là cạnh$^2$, nên $9^2 = 81\\text{ m}^2$.",
        },
      ],
      flashcards: [
        {
          id: "w2-thu-fc-1",
          front: "After $n$ doublings, the count is...",
          frontVi: "Sau $n$ lần nhân đôi, số lượng là...",
          back: "$2^n$",
          backVi: "$2^n$",
        },
        {
          id: "w2-thu-fc-2",
          front: "Area of a square with side $s$",
          frontVi: "Diện tích hình vuông cạnh $s$",
          back: "$s^2$",
          backVi: "$s^2$",
        },
        {
          id: "w2-thu-fc-3",
          front: "$2^{10}$",
          frontVi: "$2^{10}$",
          back: "$1{,}024$",
          backVi: "$1{,}024$",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Model each real-world situation with a power, then evaluate it to answer the question.",
      descriptionVi:
        "Mô hình hóa mỗi tình huống thực tế bằng một lũy thừa, rồi tính giá trị để trả lời câu hỏi.",
      items: [
        {
          id: "w2-thu-ta-1",
          prompt:
            "A rumour is told to $2$ people. Each of them tells $2$ more people, and so on. How many people hear the rumour after $6$ rounds?",
          promptVi:
            "Một tin đồn được kể cho $2$ người. Mỗi người lại kể cho $2$ người khác, và cứ tiếp tục như vậy. Sau $6$ vòng, có bao nhiêu người nghe được tin đồn?",
          multiline: true,
          placeholder: "Expression: ... Answer: ...",
        },
        {
          id: "w2-thu-ta-2",
          prompt:
            "A cube has edge length $5\\text{ cm}$. Write its volume as a power and evaluate it.",
          promptVi:
            "Một hình lập phương có cạnh $5\\text{ cm}$. Viết thể tích của nó dưới dạng lũy thừa và tính giá trị.",
          placeholder: "Power: ... Volume: ...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // FRIDAY — STEM: Conditionals in Python (if / elif / else)
  // ---------------------------------------------------------------------
  {
    id: "w2-fri-conditionals",
    week: 2,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-16",
    subject: "stem",
    title: "Conditionals in Python (if / elif / else)",
    titleVi: "Câu lệnh điều kiện trong Python (if / elif / else)",
    learningIntentions: [
      "Use comparison operators (==, !=, >, <, >=, <=) to write true/false conditions.",
      "Trace an if / elif / else chain to determine which single branch executes for a given value.",
      "Combine conditions with `and` / `or` to build more complex branching logic.",
    ],
    learningIntentionsVi: [
      "Dùng các toán tử so sánh (==, !=, >, <, >=, <=) để viết điều kiện đúng/sai.",
      "Theo dõi chuỗi if / elif / else để xác định nhánh nào được thực thi với một giá trị cho trước.",
      "Kết hợp điều kiện với `and` / `or` để xây dựng logic rẽ nhánh phức tạp hơn.",
    ],
    video: {
      title: "CS50P - Lecture 1 - Conditionals",
      videoUrlEn: "_b6NgY_pMdw",
      videoUrlVi: "",
      durationMinutes: 56,
    },
    visualModel: {
      description:
        "A comparison operator (`==`, `!=`, `>`, `<`, `>=`, `<=`) compares two values and produces a Boolean: `True` or `False`. An `if / elif / else` chain is a staircase of questions asked in order — Python checks each condition from top to bottom and runs the body of the *first* one that is `True`, then skips every branch below it. Conditions can be combined with `and` (both must be true) or `or` (at least one must be true).",
      descriptionVi:
        "Toán tử so sánh (`==`, `!=`, `>`, `<`, `>=`, `<=`) so sánh hai giá trị và cho ra một giá trị logic: `True` hoặc `False`. Chuỗi `if / elif / else` giống như một cầu thang các câu hỏi được hỏi theo thứ tự — Python kiểm tra từng điều kiện từ trên xuống và chạy thân của điều kiện *đầu tiên* đúng (`True`), rồi bỏ qua mọi nhánh bên dưới. Có thể kết hợp điều kiện bằng `and` (cả hai phải đúng) hoặc `or` (chỉ cần một điều kiện đúng).",
      glossary: [
        { en: "comparison operator", vi: "toán tử so sánh", note: "a symbol like ==, >, or <= that compares two values and gives True or False" },
        { en: "branch", vi: "nhánh", note: "one block of code inside an if / elif / else chain" },
        { en: "elif", vi: "elif (nếu không thì nếu)", note: "short for 'else if' — checks another condition only if the earlier ones were false" },
        { en: "Boolean", vi: "giá trị logic (Boolean)", note: "a value that is either True or False" },
      ],
      interactive: { kind: "conditionals-simulator" },
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-fri-mc-1",
          prompt:
            "Trace this code. What is printed?\n```\nx = 7\nif x > 10:\n    print(\"big\")\nelif x > 5:\n    print(\"medium\")\nelse:\n    print(\"small\")\n```",
          promptVi:
            "Theo dõi đoạn mã sau. Kết quả in ra là gì?\n```\nx = 7\nif x > 10:\n    print(\"big\")\nelif x > 5:\n    print(\"medium\")\nelse:\n    print(\"small\")\n```",
          options: ["big", "medium", "small", "nothing is printed"],
          correctIndex: 1,
          explanation:
            "`x > 10` is False (7 is not greater than 10), but `x > 5` is True (7 > 5), so the `elif` branch runs and prints \"medium\".",
          explanationVi:
            "`x > 10` là Sai (7 không lớn hơn 10), nhưng `x > 5` là Đúng (7 > 5), nên nhánh `elif` chạy và in ra \"medium\".",
        },
        {
          id: "w2-fri-mc-2",
          prompt: "What does `5 != 5` evaluate to?",
          promptVi: "`5 != 5` có giá trị là gì?",
          options: ["True", "False", "Error", "0"],
          correctIndex: 1,
          explanation:
            "`!=` means \"not equal to\". Since 5 does equal 5, the comparison is False.",
          explanationVi:
            "`!=` nghĩa là \"không bằng\". Vì 5 bằng 5, nên kết quả so sánh là False.",
        },
        {
          id: "w2-fri-mc-3",
          prompt: "In an if / elif / else chain, how many branches run during a single pass through the code?",
          promptVi: "Trong một chuỗi if / elif / else, có bao nhiêu nhánh được chạy trong một lần thực thi?",
          options: [
            "Exactly one — the first condition that is True",
            "All branches whose condition is True",
            "None, unless every condition is True",
            "It depends on the indentation level",
          ],
          correctIndex: 0,
          explanation:
            "Python checks each condition in order and runs only the first branch that is True, then skips the rest of the chain.",
          explanationVi:
            "Python kiểm tra từng điều kiện theo thứ tự và chỉ chạy nhánh đầu tiên đúng (True), rồi bỏ qua phần còn lại của chuỗi.",
        },
      ],
      flashcards: [
        {
          id: "w2-fri-fc-1",
          front: "`==`",
          frontVi: "`==`",
          back: "Checks if two values are equal; gives True or False.",
          backVi: "Kiểm tra hai giá trị có bằng nhau không; cho kết quả True hoặc False.",
        },
        {
          id: "w2-fri-fc-2",
          front: "`elif`",
          frontVi: "`elif`",
          back: "Checks another condition, but only if the earlier conditions were False.",
          backVi: "Kiểm tra một điều kiện khác, nhưng chỉ khi các điều kiện trước đó là False.",
        },
        {
          id: "w2-fri-fc-3",
          front: "if / elif / else chain",
          frontVi: "Chuỗi if / elif / else",
          back: "Exactly one branch runs — the first condition that is True.",
          backVi: "Chỉ một nhánh chạy — nhánh có điều kiện True đầu tiên.",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Quiz time! Pick the right answer for each question — you'll see straight away whether you got it right, and why. Part 1: True or False. Part 2: Code Detective. Part 3: Write Your Own Logic.",
      descriptionVi:
        "Giờ làm quiz! Chọn đáp án đúng cho mỗi câu — bạn sẽ biết ngay mình đúng hay sai, và vì sao. Phần 1: Đúng hay Sai. Phần 2: Thám tử mã. Phần 3: Tự viết logic.",
      items: [
        {
          id: "w2-fri-q-1",
          prompt: "🧱 Part 1 · True or False — what does this condition evaluate to?\n\nThe Game Score:\n```python\nscore = 45\nscore >= 50\n```",
          promptVi: "🧱 Phần 1 · Đúng hay Sai — điều kiện này cho kết quả gì?\n\nĐiểm trò chơi:\n```python\nscore = 45\nscore >= 50\n```",
          options: ["True", "False"],
          optionsVi: ["True (Đúng)", "False (Sai)"],
          correctIndex: 1,
          explanation: "`45 >= 50` is False — 45 is not greater than or equal to 50.",
          explanationVi: "`45 >= 50` là False — 45 không lớn hơn hoặc bằng 50.",
        },
        {
          id: "w2-fri-q-2",
          prompt: "🧱 Part 1 · True or False — The Username Check:\n```python\nusername = \"Admin\"\nusername != \"admin\"\n```",
          promptVi: "🧱 Phần 1 · Đúng hay Sai — Kiểm tra tên người dùng:\n```python\nusername = \"Admin\"\nusername != \"admin\"\n```",
          options: ["True", "False"],
          optionsVi: ["True (Đúng)", "False (Sai)"],
          correctIndex: 0,
          explanation: "`\"Admin\"` (capital A) is not equal to `\"admin\"` (lowercase a), so `!=` (\"not equal\") is True.",
          explanationVi: "`\"Admin\"` (chữ A hoa) không bằng `\"admin\"` (chữ a thường), nên `!=` (\"khác\") là True.",
          hint: "Python cares about capital letters!",
          hintVi: "Python phân biệt chữ hoa và chữ thường!",
        },
        {
          id: "w2-fri-q-3",
          prompt: "🧱 Part 1 · True or False — The Gold Coins:\n```python\ncoins = 12\ncoins < 15 and coins > 5\n```",
          promptVi: "🧱 Phần 1 · Đúng hay Sai — Số đồng xu vàng:\n```python\ncoins = 12\ncoins < 15 and coins > 5\n```",
          options: ["True", "False"],
          optionsVi: ["True (Đúng)", "False (Sai)"],
          correctIndex: 0,
          explanation: "`12 < 15` is True AND `12 > 5` is True. `and` needs both sides True, so the whole condition is True.",
          explanationVi: "`12 < 15` là True VÀ `12 > 5` là True. `and` cần cả hai vế đúng, nên cả điều kiện là True.",
        },
        {
          id: "w2-fri-q-4",
          prompt: "🧱 Part 1 · True or False — The Level Up:\n```python\nhas_key = True\nxp = 1200\nhas_key == True or xp > 2000\n```",
          promptVi: "🧱 Phần 1 · Đúng hay Sai — Lên cấp:\n```python\nhas_key = True\nxp = 1200\nhas_key == True or xp > 2000\n```",
          options: ["True", "False"],
          optionsVi: ["True (Đúng)", "False (Sai)"],
          correctIndex: 0,
          explanation: "`xp > 2000` is False, but `has_key == True` is True — and `or` only needs ONE side to be True, so the whole condition is True.",
          explanationVi: "`xp > 2000` là False, nhưng `has_key == True` là True — và `or` chỉ cần MỘT vế đúng, nên cả điều kiện là True.",
        },
        {
          id: "w2-fri-q-5",
          prompt: "🗺️ Part 2 · Code Detective — pretend you are the computer. Which line prints?\n\nThe Rollercoaster Ride:\n```python\nheight = 135  # height in centimetres\n\nif height < 120:\n    print(\"Sorry, too short.\")  # Line A\nelif height <= 140:\n    print(\"You can ride with an adult!\")  # Line B\nelif height <= 190:\n    print(\"You can ride solo!\")  # Line C\nelse:\n    print(\"Too tall for this ride!\")  # Line D\n```",
          promptVi: "🗺️ Phần 2 · Thám tử mã — hãy đóng vai máy tính. Dòng nào được in ra?\n\nTàu lượn siêu tốc:\n```python\nheight = 135  # chiều cao tính bằng cm\n\nif height < 120:\n    print(\"Sorry, too short.\")  # Line A\nelif height <= 140:\n    print(\"You can ride with an adult!\")  # Line B\nelif height <= 190:\n    print(\"You can ride solo!\")  # Line C\nelse:\n    print(\"Too tall for this ride!\")  # Line D\n```",
          options: ["Line A — \"Sorry, too short.\"", "Line B — \"You can ride with an adult!\"", "Line C — \"You can ride solo!\"", "Line D — \"Too tall for this ride!\""],
          correctIndex: 1,
          explanation: "135 is not < 120, but 135 <= 140 is True, so Line B runs. Line C would also be True (135 <= 190), but Python stops at the FIRST True condition.",
          explanationVi: "135 không < 120, nhưng 135 <= 140 là True, nên Line B chạy. Line C cũng sẽ đúng (135 <= 190), nhưng Python dừng lại ở điều kiện True ĐẦU TIÊN.",
        },
        {
          id: "w2-fri-q-6",
          prompt: "🗺️ Part 2 · Code Detective — which line prints?\n\nThe Inventory Check:\n```python\npotions = 0\nshields = 3\n\nif potions > 0 and shields > 0:\n    print(\"Fully prepared for battle!\")  # Line A\nelif potions > 0 or shields > 5:\n    print(\"You have partial defense.\")  # Line B\nelif shields > 0:\n    print(\"You only have shields left.\")  # Line C\nelse:\n    print(\"Run away!\")  # Line D\n```",
          promptVi: "🗺️ Phần 2 · Thám tử mã — dòng nào được in ra?\n\nKiểm tra kho đồ:\n```python\npotions = 0\nshields = 3\n\nif potions > 0 and shields > 0:\n    print(\"Fully prepared for battle!\")  # Line A\nelif potions > 0 or shields > 5:\n    print(\"You have partial defense.\")  # Line B\nelif shields > 0:\n    print(\"You only have shields left.\")  # Line C\nelse:\n    print(\"Run away!\")  # Line D\n```",
          options: ["Line A — \"Fully prepared for battle!\"", "Line B — \"You have partial defense.\"", "Line C — \"You only have shields left.\"", "Line D — \"Run away!\""],
          correctIndex: 2,
          explanation: "Line A fails: potions is 0, so `potions > 0` is False. Line B fails: `potions > 0` is False and `shields > 5` (3 > 5) is False, so `or` gives False. Line C is True because shields is 3 — so Line C runs.",
          explanationVi: "Line A sai: potions là 0 nên `potions > 0` là False. Line B sai: `potions > 0` là False và `shields > 5` (3 > 5) là False, nên `or` cho False. Line C đúng vì shields là 3 — nên Line C chạy.",
        },
        {
          id: "w2-fri-q-7",
          prompt: "💻 Part 3 · Write Your Own Logic — Mission 1: The Smart Thermostat. The program must print \"Turn on the heater!\" if the temperature is less than 15, \"Perfect weather.\" if it is between 15 and 25 inclusive, and \"Turn on the fan!\" if it is greater than 25. Which program is correct?",
          promptVi: "💻 Phần 3 · Tự viết logic — Nhiệm vụ 1: Máy điều nhiệt thông minh. Chương trình phải in \"Turn on the heater!\" nếu nhiệt độ nhỏ hơn 15, \"Perfect weather.\" nếu nhiệt độ từ 15 đến 25 (gồm cả 15 và 25), và \"Turn on the fan!\" nếu nhiệt độ lớn hơn 25. Chương trình nào đúng?",
          options: ["Option 1\n```python\nif temperature < 15:\n    print(\"Turn on the heater!\")\nelif temperature >= 15 and temperature <= 25:\n    print(\"Perfect weather.\")\nelse:\n    print(\"Turn on the fan!\")\n```", "Option 2\n```python\nif temperature < 15:\n    print(\"Turn on the heater!\")\nelif temperature > 15 and temperature < 25:\n    print(\"Perfect weather.\")\nelse:\n    print(\"Turn on the fan!\")\n```", "Option 3\n```python\nif temperature < 15:\n    print(\"Turn on the heater!\")\nelif temperature >= 15 or temperature <= 25:\n    print(\"Perfect weather.\")\nelse:\n    print(\"Turn on the fan!\")\n```", "Option 4\n```python\nif temperature <= 25:\n    print(\"Perfect weather.\")\nelif temperature < 15:\n    print(\"Turn on the heater!\")\nelse:\n    print(\"Turn on the fan!\")\n```"],
          optionsVi: ["Phương án 1\n```python\nif temperature < 15:\n    print(\"Turn on the heater!\")\nelif temperature >= 15 and temperature <= 25:\n    print(\"Perfect weather.\")\nelse:\n    print(\"Turn on the fan!\")\n```", "Phương án 2\n```python\nif temperature < 15:\n    print(\"Turn on the heater!\")\nelif temperature > 15 and temperature < 25:\n    print(\"Perfect weather.\")\nelse:\n    print(\"Turn on the fan!\")\n```", "Phương án 3\n```python\nif temperature < 15:\n    print(\"Turn on the heater!\")\nelif temperature >= 15 or temperature <= 25:\n    print(\"Perfect weather.\")\nelse:\n    print(\"Turn on the fan!\")\n```", "Phương án 4\n```python\nif temperature <= 25:\n    print(\"Perfect weather.\")\nelif temperature < 15:\n    print(\"Turn on the heater!\")\nelse:\n    print(\"Turn on the fan!\")\n```"],
          correctIndex: 0,
          explanation: "Option 1 is correct: `>= 15 and <= 25` includes both ends. Option 2 uses `>` and `<`, so exactly 15 or 25 wrongly prints \"Turn on the fan!\". Option 3 uses `or`, which is True for every number, so the fan message never runs. Option 4 checks `<= 25` first, so cold days (like 10) print \"Perfect weather.\" — order matters!",
          explanationVi: "Phương án 1 đúng: `>= 15 and <= 25` bao gồm cả hai đầu. Phương án 2 dùng `>` và `<`, nên đúng 15 hoặc 25 sẽ in nhầm \"Turn on the fan!\". Phương án 3 dùng `or`, luôn True với mọi số, nên thông báo quạt không bao giờ chạy. Phương án 4 kiểm tra `<= 25` trước, nên ngày lạnh (như 10) lại in \"Perfect weather.\" — thứ tự rất quan trọng!",
        },
        {
          id: "w2-fri-q-8",
          prompt: "💻 Part 3 · Write Your Own Logic — Mission 2: Movie Ticket Pricing. A cinema uses `age` and `student_pass` (True or False). If age is under 5 the ticket is \"Free\". If age is between 5 and 18, or student_pass == True, the ticket is \"Child/Student Price\". Everyone else pays \"Adult Price\". Which program is correct?",
          promptVi: "💻 Phần 3 · Tự viết logic — Nhiệm vụ 2: Giá vé xem phim. Rạp chiếu phim dùng `age` (tuổi) và `student_pass` (True hoặc False). Dưới 5 tuổi: vé \"Free\". Từ 5 đến 18 tuổi, hoặc student_pass == True: vé \"Child/Student Price\". Còn lại trả \"Adult Price\". Chương trình nào đúng?",
          options: ["Option 1\n```python\nif age < 5:\n    print(\"Free\")\nelif (age >= 5 and age <= 18) or student_pass == True:\n    print(\"Child/Student Price\")\nelse:\n    print(\"Adult Price\")\n```", "Option 2\n```python\nif age < 5:\n    print(\"Free\")\nelif (age >= 5 and age <= 18) and student_pass == True:\n    print(\"Child/Student Price\")\nelse:\n    print(\"Adult Price\")\n```", "Option 3\n```python\nif (age >= 5 and age <= 18) or student_pass == True:\n    print(\"Child/Student Price\")\nelif age < 5:\n    print(\"Free\")\nelse:\n    print(\"Adult Price\")\n```", "Option 4\n```python\nif age < 5:\n    print(\"Free\")\nelif (age > 5 and age < 18) or student_pass == True:\n    print(\"Child/Student Price\")\nelse:\n    print(\"Adult Price\")\n```"],
          optionsVi: ["Phương án 1\n```python\nif age < 5:\n    print(\"Free\")\nelif (age >= 5 and age <= 18) or student_pass == True:\n    print(\"Child/Student Price\")\nelse:\n    print(\"Adult Price\")\n```", "Phương án 2\n```python\nif age < 5:\n    print(\"Free\")\nelif (age >= 5 and age <= 18) and student_pass == True:\n    print(\"Child/Student Price\")\nelse:\n    print(\"Adult Price\")\n```", "Phương án 3\n```python\nif (age >= 5 and age <= 18) or student_pass == True:\n    print(\"Child/Student Price\")\nelif age < 5:\n    print(\"Free\")\nelse:\n    print(\"Adult Price\")\n```", "Phương án 4\n```python\nif age < 5:\n    print(\"Free\")\nelif (age > 5 and age < 18) or student_pass == True:\n    print(\"Child/Student Price\")\nelse:\n    print(\"Adult Price\")\n```"],
          correctIndex: 0,
          explanation: "Option 1 is correct. Option 2 uses `and`, so a student pass only helps if you are ALSO 5–18 — adults with a pass pay full price. Option 3 checks the student rule first, so a 3-year-old with a pass is charged \"Child/Student Price\" instead of \"Free\". Option 4 uses `>` and `<`, so a 5-year-old or 18-year-old (without a pass) pays the adult price.",
          explanationVi: "Phương án 1 đúng. Phương án 2 dùng `and`, nên thẻ sinh viên chỉ có tác dụng nếu bạn CŨNG từ 5–18 tuổi — người lớn có thẻ vẫn trả giá đầy đủ. Phương án 3 kiểm tra quy tắc học sinh trước, nên em bé 3 tuổi có thẻ bị tính \"Child/Student Price\" thay vì \"Free\". Phương án 4 dùng `>` và `<`, nên trẻ đúng 5 hoặc 18 tuổi (không có thẻ) phải trả giá người lớn.",
        },
      ],
    },
  },

  {
    id: "w2-sat-complex-sentences",
    week: 2,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-17",
    subject: "english",
    title: "Complex Sentences & Subordination",
    learningIntentions: ["Distinguish an independent clause from a dependent clause.", "Use subordinating conjunctions (although, because, since, unless, while) to build complex sentences.", "Apply the comma rule correctly when a subordinate clause opens the sentence."],
    video: {
      title: "Subordinating conjunctions | The parts of speech | Grammar | Khan Academy",
      videoUrlEn: "IKrRuDWEP68",
      videoUrlVi: "",
      durationMinutes: 4,
    },
    visualModel: {
      description:
        "A complex sentence joins one independent clause with at least one dependent clause using a subordinating conjunction (although, because, since, unless, while). If the dependent clause comes first, it is followed by a comma: \"Although it was raining, we went outside.\" If the independent clause comes first, no comma is needed: \"We went outside although it was raining.\"",
      glossary: [
        { en: "independent clause", vi: "", note: "a group of words with a subject and verb that can stand alone as a sentence" },
        { en: "dependent clause", vi: "", note: "a clause that cannot stand alone — it depends on an independent clause" },
        { en: "subordinating conjunction", vi: "", note: "a word like although, because, since, unless, or while that introduces a dependent clause" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-sat-complex-sentences-mc-1",
          prompt: "Which sentence contains a dependent clause?",
          options: ["Steve plays football.", "Although Steve was tired, he finished his homework.", "Steve and Maya play football.", "Steve plays football well."],
          correctIndex: 1,
          explanation: "\"Although Steve was tired\" cannot stand alone — it depends on the main clause \"he finished his homework.\"",
        },
        {
          id: "w2-sat-complex-sentences-mc-2",
          prompt: "Which subordinating conjunction best completes: '___ she practised every day, she improved quickly.'",
          options: ["But", "Because", "And", "So"],
          correctIndex: 1,
          explanation: "\"Because\" shows the reason for her improvement, linking the dependent and independent clauses.",
        },
        {
          id: "w2-sat-complex-sentences-mc-3",
          prompt: "Where does the comma go in: 'Since the bus was late Steve missed his class.'",
          options: ["After 'Since'", "After 'late'", "After 'Steve'", "No comma is needed"],
          correctIndex: 1,
          explanation: "When the dependent clause opens the sentence, a comma follows it: \"Since the bus was late, Steve missed his class.\"",
        },
        {
          id: "w2-sat-complex-sentences-mc-4",
          prompt: "Which sentence does NOT need a comma?",
          options: ["Unless you finish your homework, you cannot go outside.", "While the rain poured down, the match continued.", "The match continued while the rain poured down.", "Because she was late, she missed the bus."],
          correctIndex: 2,
          explanation: "When the independent clause comes first, no comma is needed before the dependent clause.",
        },
      ],
      flashcards: [
        { id: "w2-sat-complex-sentences-fc-1", front: "Independent clause", back: "Can stand alone as a complete sentence." },
        { id: "w2-sat-complex-sentences-fc-2", front: "Dependent clause", back: "Cannot stand alone — needs an independent clause." },
        { id: "w2-sat-complex-sentences-fc-3", front: "Comma rule for complex sentences", back: "Comma after the dependent clause ONLY when it comes first." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 30,
      exerciseNumber: "Exercise 4A — Subordination",
      description:
        "Combine each pair of sentences into one complex sentence using the subordinating conjunction given, applying the comma rule correctly.",
      items: [
      {
        id: "w2-sat-complex-sentences-ta-1",
        prompt: "Combine using 'because': 'Steve was happy. He passed the test.'",
        placeholder: "Type your combined sentence...",
      },
      {
        id: "w2-sat-complex-sentences-ta-2",
        prompt: "Combine using 'although', with the dependent clause FIRST: 'It was cold. The children played outside.'",
        placeholder: "Type your combined sentence, remembering the comma...",
      },
      {
        id: "w2-sat-complex-sentences-ta-3",
        prompt: "Punctuate this sentence correctly: 'Unless you study tonight you will not be ready for the test.'",
        placeholder: "Type the corrected sentence...",
      },
      {
        id: "w2-sat-complex-sentences-ta-4",
        prompt: "Identify the dependent clause in this sentence: 'While Steve finished his essay, Maya read her book.'",
        multiline: true,
        placeholder: "Dependent clause: ...",
      },
      ],
    },
  },

  {
    id: "w2-sun-review",
    week: 2,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-18",
    subject: "maths",
    moduleId: "exponents",
    title: "Exponent Review & Challenge Drills",
    titleVi: "Ôn tập & Luyện giải nâng cao lũy thừa",
    learningIntentions: [
      "Synthesize exponent arithmetic and solve multi-step challenges",
    ],
    learningIntentionsVi: [
      "Hệ thống hóa phép tính lũy thừa và giải bài tập nâng cao",
    ],
    video: {
      title: "Week 2 Review",
      titleVi: "Ôn tập Tuần 2",
      videoUrlEn: "vo8etPDJ4AE",
      videoUrlVi: "f9OVigQwQeU",
      durationMinutes: 15,
    },
    visualModel: {
      description:
        "Week 2 summary: $a^n$ is repeated multiplication; $a^m \\cdot a^n = a^{m+n}$; $a^m : a^n = a^{m-n}$; and every place value is a power of 10.",
      descriptionVi:
        "Tóm tắt Tuần 2: $a^n$ là phép nhân lặp lại; $a^m \\cdot a^n = a^{m+n}$; $a^m : a^n = a^{m-n}$; và mỗi hàng là một lũy thừa của 10.",
      glossary: [
        { en: "review", vi: "ôn tập", note: "revisiting and consolidating the week's ideas" },
        { en: "challenge", vi: "bài nâng cao", note: "a harder problem that combines several rules" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-sun-mc-1",
          prompt: "Simplify: $3^4 \\cdot 3^2 : 3^3$",
          promptVi: "Rút gọn: $3^4 \\cdot 3^2 : 3^3$",
          options: ["$3^3$", "$3^5$", "$3^9$", "$3^1$"],
          correctIndex: 0,
          explanation: "$3^{4+2-3} = 3^3$.",
          explanationVi: "$3^{4+2-3} = 3^3$.",
        },
        {
          id: "w2-sun-mc-2",
          prompt: "Which is larger: $2^5$ or $5^2$?",
          promptVi: "Số nào lớn hơn: $2^5$ hay $5^2$?",
          options: ["$2^5$", "$5^2$", "They are equal", "Cannot be compared"],
          correctIndex: 0,
          explanation: "$2^5 = 32$ and $5^2 = 25$, so $2^5$ is larger.",
          explanationVi: "$2^5 = 32$ và $5^2 = 25$, nên $2^5$ lớn hơn.",
        },
        {
          id: "w2-sun-mc-3",
          prompt: "Find $x$: $2^x = 64$",
          promptVi: "Tìm $x$: $2^x = 64$",
          options: ["$x = 5$", "$x = 6$", "$x = 7$", "$x = 8$"],
          correctIndex: 1,
          explanation: "$64 = 2^6$, so $x = 6$.",
          explanationVi: "$64 = 2^6$, nên $x = 6$.",
        },
      ],
      flashcards: [
        {
          id: "w2-sun-fc-1",
          front: "$a^m \\cdot a^n : a^p$",
          frontVi: "$a^m \\cdot a^n : a^p$",
          back: "$a^{m+n-p}$",
          backVi: "$a^{m+n-p}$",
        },
        {
          id: "w2-sun-fc-2",
          front: "$2^6$",
          frontVi: "$2^6$",
          back: "$64$",
          backVi: "$64$",
        },
        {
          id: "w2-sun-fc-3",
          front: "$5^3$",
          frontVi: "$5^3$",
          back: "$125$",
          backVi: "$125$",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Mixed review: simplify, evaluate, and solve for the unknown exponent. Show all working.",
      descriptionVi:
        "Ôn tập tổng hợp: rút gọn, tính giá trị, và tìm số mũ chưa biết. Trình bày đầy đủ các bước.",
      items: [
        {
          id: "w2-sun-ta-1",
          prompt: "Simplify: $x^5 \\cdot x^3 : x^2$",
          promptVi: "Rút gọn: $x^5 \\cdot x^3 : x^2$",
          placeholder: "Your answer...",
        },
        {
          id: "w2-sun-ta-2",
          prompt: "Find $n$: $3^n = 243$",
          promptVi: "Tìm $n$: $3^n = 243$",
          placeholder: "n = ...",
        },
        {
          id: "w2-sun-ta-3",
          prompt: "Evaluate: $2^3 + 3^2$",
          promptVi: "Tính: $2^3 + 3^2$",
          placeholder: "Your answer...",
        },
      ],
    },
  },
];

// =====================================================================
// WEEKS 3-9 — one Lesson per weekday (Mon-Fri), seeded from WEEK_META themes.
// =====================================================================

/** Small helper so each week's 5 lessons share the week's video pair from WEEK_META. */
function weekVideo(week: number, title: string, titleVi: string, durationMinutes: number) {
  const meta = WEEK_META.find((w) => w.week === week);
  return {
    title,
    titleVi,
    videoUrlEn: meta?.videos?.en ?? "",
    videoUrlVi: meta?.videos?.vi ?? "",
    durationMinutes,
  };
}

/** Small helper for a "coming soon"-free practice stub pointing at the week's bank set. */
function weekPractice(
  week: number,
  dayIndex: number,
  description: string,
  descriptionVi: string,
  items: TextAnswerItem[] = []
) {
  return {
    kind: "textbook" as const,
    description,
    descriptionVi,
    items,
  };
}

const WEEK3_LESSONS: Lesson[] = [
  {
    id: "w3-mon-apostrophes",
    week: 3,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-19",
    subject: "english",
    title: "Apostrophes — Possession vs. Contraction",
    learningIntentions: [
      "Distinguish a contraction (it's = it is) from the possessive pronoun its.",
      "Form singular possessive nouns correctly using 's (the dog's bone).",
      "Form plural possessive nouns correctly using s' (the dogs' bones).",
    ],
    video: {
      title: "Apostrophes — mostly for possession",
      videoUrlEn: "PywAYkKcf_c",
      videoUrlVi: "",
      durationMinutes: 5,
    },
    visualModel: {
      interactive: { kind: "apostrophe-simulator" },
      description:
        "An apostrophe has two different jobs. In a contraction, it replaces missing letters: it's = it is (the apostrophe stands in for the missing 'i'). As a possessive, 's shows one owner (the dog's bone = the bone belonging to one dog), and s' shows more than one owner when the plural already ends in s (the dogs' bones = the bones belonging to several dogs). Its (no apostrophe) is a possessive pronoun, like his or her — it never takes an apostrophe.",
      glossary: [
        { en: "contraction", vi: "", note: "two words shortened into one, with an apostrophe replacing the missing letters" },
        { en: "singular possessive", vi: "", note: "ownership by one person or thing, usually formed with 's" },
        { en: "plural possessive", vi: "", note: "ownership by more than one person or thing, usually formed with s'" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-mon-apostrophes-mc-1",
          prompt: "Which sentence uses the correct form?",
          options: ["The dog wagged it's tail.", "The dog wagged its tail.", "The dog wagged its' tail.", "The dog wagged it tail."],
          correctIndex: 1,
          explanation: "\"Its\" (no apostrophe) is the possessive pronoun showing the tail belongs to the dog. \"It's\" would mean \"it is,\" which doesn't fit here.",
        },
        {
          id: "w3-mon-apostrophes-mc-2",
          prompt: "Which sentence is a contraction of 'it is'?",
          options: ["The cat licked its paw.", "It's raining outside.", "The team lost its final match.", "The company changed its logo."],
          correctIndex: 1,
          explanation: "\"It's raining\" = \"It is raining\" — an apostrophe replaces the missing letters of \"is.\"",
        },
        {
          id: "w3-mon-apostrophes-mc-3",
          prompt: "How do you show that one dog owns a bone?",
          options: ["the dogs bone", "the dog's bone", "the dogs' bone", "the dog's' bone"],
          correctIndex: 1,
          explanation: "For one owner, add 's: the dog's bone.",
        },
        {
          id: "w3-mon-apostrophes-mc-4",
          prompt: "The students (plural) share one classroom. Which shows this correctly?",
          options: ["the student's classroom", "the students classroom", "the students' classroom", "the students's classroom"],
          correctIndex: 2,
          explanation: "Since \"students\" is already plural and ends in s, add only an apostrophe after the s: the students' classroom.",
        },
      ],
      flashcards: [
        { id: "w3-mon-apostrophes-fc-1", front: "it's vs its", back: "\"it's\" = it is (contraction); \"its\" = belonging to it (possessive, no apostrophe)." },
        { id: "w3-mon-apostrophes-fc-2", front: "Singular possessive rule", back: "Add 's, even if the noun ends in s: the boss's office." },
        { id: "w3-mon-apostrophes-fc-3", front: "Plural possessive rule", back: "If the plural already ends in s, add only an apostrophe: the girls' coats." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "SAT-style apostrophe quiz — 10 questions. Use the elimination strategy: Step 1, does it need an apostrophe at all? Step 2, look at both words to eliminate wrong choices. Step 3, check placement as a last resort. You'll see straight away whether you were right, and why.",
      items: [
        {
          id: "w3-mon-apostrophes-q-1",
          prompt: "SAT Q1 · Compound Noun Trap — Which choice completes the sentence correctly?\n\nThe aerospace engineers carefully adjusted the pitch of the newly installed _____ before the test flight.",
          options: ["turbine blades", "turbine's blades", "turbines' blades", "turbines blade"],
          correctIndex: 0,
          explanation: "Step 1 — Does it need an apostrophe at all? \"Turbine\" is just a modifier telling us which kind of blades; the turbine doesn't own anything here. Step 2 — Look at both words: \"turbine's blades\" and \"turbines' blades\" wrongly add ownership, and \"turbines blade\" mismatches plural/singular. Only \"turbine blades\" is left. Step 3 — No placement check needed.",
        },
        {
          id: "w3-mon-apostrophes-q-2",
          prompt: "SAT Q2 · Singular Possession — Which choice completes the sentence correctly?\n\nThe seasoned _____ of the ancient ceremonial dagger provided crucial evidence about the culture.",
          options: ["archaeologists discovery", "archaeologist's discovery", "archaeologists' discovery", "archaeologist discovery"],
          correctIndex: 1,
          explanation: "Step 1 — Yes: the discovery belongs to the archaeologist, so we need an apostrophe (this is ownership, not a trap modifier). Step 2 — Look at both words: \"archaeologists discovery\" and \"archaeologist discovery\" have no apostrophe, so both are out. Step 3 — Placement: only one archaeologist, so 's goes before the s: archaeologist's.",
        },
        {
          id: "w3-mon-apostrophes-q-3",
          prompt: "SAT Q3 · Plural Possession — Which choice completes the sentence correctly?\n\nThe local _____ at the weekly bazaar were carefully coordinated to remain competitive.",
          options: ["vendor's prices", "vendors prices", "vendor prices", "vendors' prices"],
          correctIndex: 3,
          explanation: "Step 1 — Yes: the prices belong to the vendors. Step 2 — Look at both words: \"vendors prices\" and \"vendor prices\" have no apostrophe, so they are out. Step 3 — Placement: \"vendor's\" means one vendor, but the sentence says several (coordinated), so the apostrophe goes after the plural s: vendors'.",
        },
        {
          id: "w3-mon-apostrophes-q-4",
          prompt: "SAT Q4 · No Apostrophe — Plural Verb — Which choice completes the sentence correctly?\n\nMany modern electric _____ rely heavily on sophisticated battery thermal management systems.",
          options: ["vehicles", "vehicles'", "vehicle's", "vehicle"],
          correctIndex: 0,
          explanation: "Step 1 — Does it need an apostrophe at all? \"Vehicles\" is the subject doing the verb \"rely\" — nothing is owned, it is just a plural. Step 2 — Look at both words: \"vehicles'\" and \"vehicle's\" add ownership that isn't there, and \"vehicle rely\" doesn't agree (\"Many\" needs a plural). Step 3 — No apostrophe, so no placement to check.",
        },
        {
          id: "w3-mon-apostrophes-q-5",
          prompt: "SAT Q5 · Pronoun Trap — Its vs It's — Which choice completes the sentence correctly?\n\nThe rare orchid species is known for _____ unique ability to mimic the pheromones of local pollinators.",
          options: ["its", "it's", "its'", "its's"],
          correctIndex: 0,
          explanation: "Step 1 — Yes, it shows ownership (the ability belongs to the orchid) — but possessive pronouns never take an apostrophe. Step 2 — Look at both words: \"it's\" means \"it is\" (\"it is unique ability\" makes no sense), and \"its'\" / \"its's\" don't exist. Step 3 — Like his and her, the possessive is simply its.",
        },
        {
          id: "w3-mon-apostrophes-q-6",
          prompt: "SAT Q6 · Double Noun Possession — Which choice completes the sentence correctly?\n\nAfter years of planning, the _____ was finally approved by the board.",
          options: ["universities physics departments renovation budget", "university's physics department's renovation budget", "universities' physics departments' renovation budget", "university's physics departments renovation budget"],
          correctIndex: 1,
          explanation: "Step 1 — Yes: the budget belongs to the department, and the department belongs to the university — two owners, so two apostrophes. Step 2 — Look at both words: \"universities physics departments…\" has no apostrophes (out), and \"university's physics departments…\" misses the second owner (out). Step 3 — Placement: one university and one department, so 's on each — not plural s'.",
        },
        {
          id: "w3-mon-apostrophes-q-7",
          prompt: "SAT Q7 · Irregular Plural Possession — Which choice completes the sentence correctly?\n\nThe _____ advocacy group presented their annual report to the school board.",
          options: ["childrens", "children's", "childrens'", "childrens's"],
          correctIndex: 1,
          explanation: "Step 1 — Yes: the group belongs to / works for the children. Step 2 — Look at both words: \"childrens\" has no apostrophe (out), and \"childrens'\" and \"childrens's\" aren't words since the plural of child is children, not childrens. Step 3 — \"Children\" is plural but doesn't end in s, so it gets 's like a singular noun: children's.",
        },
        {
          id: "w3-mon-apostrophes-q-8",
          prompt: "SAT Q8 · Time / Measurement Expression — Which choice completes the sentence correctly?\n\nAfter a grueling three _____ delay, the construction crew finally broke ground.",
          options: ["weeks", "week's", "weeks'", "weeks's"],
          correctIndex: 2,
          explanation: "Step 1 — Yes: time expressions like \"three weeks' delay\" take an apostrophe (it means \"a delay of three weeks\"), so plain \"weeks\" is out. Step 2 — Look at both words: \"week's\" is singular but \"three\" says plural, and \"weeks's\" is never correct. Step 3 — Placement: plural ending in s, so the apostrophe goes after the s: weeks'.",
        },
        {
          id: "w3-mon-apostrophes-q-9",
          prompt: "SAT Q9 · Compound Subject Modifier — Which choice completes the sentence correctly?\n\nThe city _____ zoning laws caused widespread debate among local business _____.",
          options: ["councils / owner's", "council's / owners", "councils' / owners'", "council's / owners'"],
          correctIndex: 1,
          explanation: "Step 1 — First blank: yes, the zoning laws belong to the council. Second blank: no, \"owners\" is just the plural people — nothing belongs to them. Step 2 — Look at both words: \"councils\" has no apostrophe (out), and the options with owner's or owners' add ownership that isn't there. Step 3 — One city council, so council's.",
        },
        {
          id: "w3-mon-apostrophes-q-10",
          prompt: "SAT Q10 · Comprehensive SAT Matrix — Which choice correctly punctuates the sentence?",
          options: ["The two goalkeepers gloves were ruined, yet the teams coach said the club's budget would cover them.", "The two goalkeepers' gloves were ruined, yet the team's coach said the clubs budget would cover them.", "The two goalkeepers' gloves were ruined, yet the team's coach said the club's budget would cover them.", "The two goalkeeper's gloves were ruined, yet the teams' coach said the club's budget would cover them."],
          correctIndex: 2,
          explanation: "Step 1 — Check each word: gloves belong to the goalkeepers, the coach belongs to the team, the budget belongs to the club — all three need an apostrophe. Step 2 — Look at both words: choices A and B each drop an apostrophe (goalkeepers gloves / teams coach, clubs budget), so they are out. Step 3 — Placement: \"two goalkeepers\" is plural, so goalkeepers'; D wrongly uses goalkeeper's and teams'. One team, one club: team's, club's.",
        },
      ],
    },
  },
  {
    id: "w3-tue-counterarguments",
    week: 3,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-20",
    subject: "english",
    title: "Counterarguments & Rebuttals",
    learningIntentions: [
      "Identify an opposing viewpoint using signal phrases such as 'Some might argue...'",
      "Write a rebuttal that responds to the opposing viewpoint using phrases such as 'However, this overlooks...'",
      "Strengthen a persuasive paragraph by addressing a counterargument before restating your own position.",
    ],
    video: {
      title: "Incorporating opposing viewpoints",
      videoUrlEn: "msHjgIsYOkU",
      videoUrlVi: "",
      durationMinutes: 6,
    },
    visualModel: {
      description:
        "A strong persuasive argument doesn't ignore the other side — it acknowledges it, then responds to it. First state the opposing viewpoint fairly, using a signal phrase like 'Some might argue that...' or 'Critics claim that...'. Then respond with a rebuttal that shows why that view is incomplete or mistaken, using a phrase like 'However, this overlooks...' or 'Yet this argument fails to consider...'. Ending on your own position makes the paragraph feel balanced but still persuasive.",
      glossary: [
        { en: "counterargument", vi: "", note: "an opposing viewpoint that a writer acknowledges before responding to it" },
        { en: "rebuttal", vi: "", note: "a response that shows why a counterargument is weak, incomplete, or mistaken" },
        { en: "concession", vi: "", note: "briefly admitting a counterargument has some merit before rebutting it" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-tue-counterarguments-mc-1",
          prompt: "Which phrase introduces a counterargument?",
          options: ["Therefore,", "Some might argue that,", "For example,", "In conclusion,"],
          correctIndex: 1,
          explanation: "\"Some might argue that\" signals an opposing viewpoint the writer is about to address.",
        },
        {
          id: "w3-tue-counterarguments-mc-2",
          prompt: "Which sentence is a rebuttal?",
          options: ["Some students think homework is pointless.", "Homework takes up a lot of free time.", "However, this overlooks how homework builds independent study skills.", "Homework is given every day."],
          correctIndex: 2,
          explanation: "\"However, this overlooks...\" directly responds to and challenges an opposing viewpoint — that's a rebuttal.",
        },
        {
          id: "w3-tue-counterarguments-mc-3",
          prompt: "Why should a persuasive paragraph include a counterargument?",
          options: ["To confuse the reader", "To show the writer has considered other views, making the argument stronger", "To replace the writer's own point", "Because paragraphs must be a fixed length"],
          correctIndex: 1,
          explanation: "Addressing a counterargument shows balanced thinking, which makes the writer's own position more convincing.",
        },
        {
          id: "w3-tue-counterarguments-mc-4",
          prompt: "Complete the rebuttal: 'Some might argue that school uniforms are unfair. ___, uniforms actually reduce pressure to wear expensive clothes.'",
          options: ["Similarly,", "For instance,", "However,", "In addition,"],
          correctIndex: 2,
          explanation: "\"However,\" signals the shift from the opposing viewpoint to the writer's rebuttal.",
        },
      ],
      flashcards: [
        { id: "w3-tue-counterarguments-fc-1", front: "Counterargument", back: "An opposing viewpoint the writer acknowledges before responding." },
        { id: "w3-tue-counterarguments-fc-2", front: "Rebuttal signal phrase", back: "\"However, this overlooks...\" or \"Yet this fails to consider...\"" },
        { id: "w3-tue-counterarguments-fc-3", front: "Why include a counterargument?", back: "It shows balanced thinking and makes your own argument stronger." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Read each opposing viewpoint, then write a rebuttal that responds to it using a signal phrase.",
      items: [
        {
          id: "w3-tue-counterarguments-ta-1",
          prompt: "Write a rebuttal to this counterargument: 'Some might argue that social media helps students stay connected with friends.'",
          multiline: true,
          placeholder: "However, ...",
        },
        {
          id: "w3-tue-counterarguments-ta-2",
          prompt: "Identify the counterargument and the rebuttal in this passage: 'Critics claim that students should not have part-time jobs. However, this overlooks how a job teaches responsibility and time management.'",
          multiline: true,
          placeholder: "Counterargument: ...\nRebuttal: ...",
        },
        {
          id: "w3-tue-counterarguments-ta-3",
          prompt: "Write a counterargument sentence (using a signal phrase) against this position: 'Schools should ban mobile phones during class.'",
          placeholder: "Some might argue that...",
        },
        {
          id: "w3-tue-counterarguments-ta-4",
          prompt: "Combine this counterargument and rebuttal into one coherent sentence using 'However': Counterargument: 'Homework gives students extra practice.' Rebuttal: 'Too much homework leaves no time to rest.'",
          multiline: true,
          placeholder: "Type your combined sentence...",
        },
      ],
    },
  },
  {
    id: "w3-wed-find-unknowns",
    week: 3,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-21",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Finding Unknowns with Multi-level Expressions",
    titleVi: "Tìm số tự nhiên x với biểu thức nhiều bước",
    learningIntentions: [
      "Solve for an unknown $x$ inside a multi-step expression.",
      "Use inverse operations to isolate $x$.",
    ],
    learningIntentionsVi: [
      "Giải tìm số chưa biết $x$ trong biểu thức nhiều bước.",
      "Dùng phép tính ngược để tách $x$.",
    ],
    video: {
      title: "Solving for x with Order of Operations",
      titleVi: "Tìm x với thứ tự phép tính",
      videoUrlEn: "https://www.youtube.com/watch?v=a9npgVG85pY",
      videoUrlVi: "https://www.youtube.com/watch?v=oKDYNYjQYYY&list=PL3yjsAgvkjdTZI-IF513yHVV30YQamFNC",
      durationMinutes: 12,
    },
    visualModel: {
      description:
        "To find $x$, undo operations in reverse order. Example: $2x + 3 = 11 \\Rightarrow 2x = 8 \\Rightarrow x = 4$.",
      descriptionVi:
        "Để tìm $x$, ta làm ngược lại các phép tính theo thứ tự ngược. Ví dụ: $2x + 3 = 11 \\Rightarrow 2x = 8 \\Rightarrow x = 4$.",
      glossary: [
        { en: "unknown", vi: "số chưa biết", note: "the value we are solving for, often written x" },
        { en: "inverse operation", vi: "phép tính ngược", note: "the operation that undoes another (e.g. + undoes −)" },
        { en: "isolate", vi: "tách riêng", note: "get the unknown alone on one side of the equation" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-wed-mc-1",
          prompt: "Solve for $x$: $x + 5 = 12$.",
          promptVi: "Tìm $x$: $x + 5 = 12$.",
          options: ["$x = 5$", "$x = 7$", "$x = 17$", "$x = 6$"],
          correctIndex: 1,
          explanation: "Subtract 5 from both sides: $x = 12 - 5 = 7$.",
          explanationVi: "Trừ 5 ở cả hai vế: $x = 12 - 5 = 7$.",
        },
        {
          id: "w3-wed-mc-2",
          prompt: "Solve for $x$: $3x = 21$.",
          promptVi: "Tìm $x$: $3x = 21$.",
          options: ["$x = 6$", "$x = 7$", "$x = 8$", "$x = 18$"],
          correctIndex: 1,
          explanation: "Divide both sides by 3: $x = 21 \\div 3 = 7$.",
          explanationVi: "Chia cả hai vế cho 3: $x = 21 \\div 3 = 7$.",
        },
        {
          id: "w3-wed-mc-3",
          prompt: "Solve for $x$: $2x + 3 = 11$.",
          promptVi: "Tìm $x$: $2x + 3 = 11$.",
          options: ["$x = 4$", "$x = 5$", "$x = 7$", "$x = 3$"],
          correctIndex: 0,
          explanation: "Subtract 3: $2x = 8$. Divide by 2: $x = 4$.",
          explanationVi: "Trừ 3: $2x = 8$. Chia cho 2: $x = 4$.",
        },
      ],
      flashcards: [
        { id: "w3-wed-fc-1", front: "Undo $+$ with...", frontVi: "Làm ngược phép $+$ bằng...", back: "$-$", backVi: "$-$" },
        { id: "w3-wed-fc-2", front: "Undo $\\times$ with...", frontVi: "Làm ngược phép $\\times$ bằng...", back: "$\\div$", backVi: "$\\div$" },
        { id: "w3-wed-fc-3", front: "$4x = 20$", frontVi: "$4x = 20$", back: "$x = 5$", backVi: "$x = 5$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(3, 2, "Solve each equation for the unknown x, showing each inverse step.", "Giải mỗi phương trình tìm x, trình bày từng bước làm ngược.", [
      {
        id: "w3-wed-find-unknowns-ta-1",
        prompt: "Solve for $x$: $x - 7 = 15$.",
        promptVi: "Tìm $x$: $x - 7 = 15$.",
        multiline: true,
        sampleAnswer: "Hint: Which operation undoes subtraction? Answer: $x = 22$, since $15 + 7 = 22$.",
      },
      {
        id: "w3-wed-find-unknowns-ta-2",
        prompt: "Solve for $x$: $5x = 45$.",
        promptVi: "Tìm $x$: $5x = 45$.",
        multiline: true,
        sampleAnswer: "Hint: Divide both sides by the coefficient of $x$. Answer: $x = 9$, since $45 \\div 5 = 9$.",
      },
      {
        id: "w3-wed-find-unknowns-ta-3",
        prompt: "Solve for $x$: $3x - 2 = 13$.",
        promptVi: "Tìm $x$: $3x - 2 = 13$.",
        multiline: true,
        sampleAnswer: "Hint: Undo the subtraction first, then the multiplication. Answer: $x = 5$, since $3x = 15$ then $x = 5$.",
      },
      {
        id: "w3-wed-find-unknowns-ta-4",
        prompt: "Solve for $x$: $2(x + 3) = 16$.",
        promptVi: "Tìm $x$: $2(x + 3) = 16$.",
        multiline: true,
        sampleAnswer: "Hint: Divide by 2 first to simplify the bracket, then undo the addition. Answer: $x = 5$, since $x + 3 = 8$ then $x = 5$.",
      },
    ]),
  },
  {
    id: "w3-thu-word-problems",
    week: 3,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-22",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Applied Real-world Word Problems",
    titleVi: "Bài toán thực tế áp dụng thứ tự phép tính",
    learningIntentions: [
      "Translate a real-world situation into a multi-step expression.",
      "Apply BEDMAS to solve and interpret the answer in context.",
    ],
    learningIntentionsVi: [
      "Chuyển tình huống thực tế thành biểu thức nhiều bước.",
      "Áp dụng BEDMAS để giải và diễn giải đáp số theo ngữ cảnh.",
    ],
    video: {
      title: "Order of Operations Word Problems",
      titleVi: "Bài toán thực tế về thứ tự phép tính",
      videoUrlEn: "https://www.youtube.com/watch?v=xjsDTPJcgVc",
      videoUrlVi: "https://www.youtube.com/watch?v=VVbfWzRmbZg&list=PLqcCOZrA1NA24sbMddKb_VjS6djO3vreY",
      durationMinutes: 11,
    },
    visualModel: {
      description:
        "Model the situation with an expression, then evaluate. Example: 3 tickets at \\$8 each plus a \\$5 booking fee is $3 \\times 8 + 5 = 29$.",
      descriptionVi:
        "Mô hình hóa tình huống bằng biểu thức, rồi tính giá trị. Ví dụ: 3 vé giá \\$8 mỗi vé cộng phí đặt \\$5 là $3 \\times 8 + 5 = 29$.",
      glossary: [
        { en: "expression", vi: "biểu thức", note: "a combination of numbers and operations" },
        { en: "context", vi: "ngữ cảnh", note: "the real-world situation the problem describes" },
        { en: "interpret", vi: "diễn giải", note: "explain what the numeric answer means in the situation" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-thu-mc-1",
          prompt: "A taxi charges \\$3 base fare plus \\$2 per km. What is the cost of a 5 km trip?",
          promptVi: "Taxi tính \\$3 giá mở cửa cộng \\$2 mỗi km. Đi 5 km tốn bao nhiêu?",
          options: ["\\$10", "\\$13", "\\$15", "\\$25"],
          correctIndex: 1,
          explanation: "$3 + 2 \\times 5 = 3 + 10 = 13$.",
          explanationVi: "$3 + 2 \\times 5 = 3 + 10 = 13$.",
        },
        {
          id: "w3-thu-mc-2",
          prompt: "A shop sells 4 pens at \\$2 each and 3 notebooks at \\$5 each. Total cost?",
          promptVi: "Cửa hàng bán 4 bút giá \\$2 mỗi cây và 3 vở giá \\$5 mỗi quyển. Tổng tiền?",
          options: ["\\$23", "\\$20", "\\$26", "\\$15"],
          correctIndex: 0,
          explanation: "$4 \\times 2 + 3 \\times 5 = 8 + 15 = 23$.",
          explanationVi: "$4 \\times 2 + 3 \\times 5 = 8 + 15 = 23$.",
        },
        {
          id: "w3-thu-mc-3",
          prompt: "A class of 30 splits into 5 equal groups, then 2 students leave each group. How many remain per group?",
          promptVi: "Lớp 30 học sinh chia thành 5 nhóm đều, rồi 2 học sinh rời mỗi nhóm. Mỗi nhóm còn lại bao nhiêu?",
          options: ["$4$", "$6$", "$8$", "$2$"],
          correctIndex: 0,
          explanation: "$30 \\div 5 - 2 = 6 - 2 = 4$.",
          explanationVi: "$30 \\div 5 - 2 = 6 - 2 = 4$.",
        },
      ],
      flashcards: [
        { id: "w3-thu-fc-1", front: "First step in a word problem", frontVi: "Bước đầu tiên của bài toán có lời văn", back: "Write an expression for the situation", backVi: "Viết biểu thức cho tình huống" },
        { id: "w3-thu-fc-2", front: "Cost of 3 items at \\$7 each", frontVi: "Giá 3 món \\$7 mỗi món", back: "$3 \\times 7 = 21$", backVi: "$3 \\times 7 = 21$" },
        { id: "w3-thu-fc-3", front: "Why check the answer?", frontVi: "Tại sao cần kiểm tra đáp số?", back: "To make sure it makes sense in context", backVi: "Để chắc chắn đáp số hợp lý với ngữ cảnh" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(3, 3, "Write an expression for each situation, then solve and interpret the answer.", "Viết biểu thức cho mỗi tình huống, rồi giải và diễn giải đáp số.", [
      {
        id: "w3-thu-word-problems-ta-1",
        prompt: "A bus fare is \\$4 base plus \\$1 per stop. What is the cost for $6$ stops?",
        promptVi: "Vé xe buýt tính \\$4 giá mở cộng \\$1 mỗi trạm. Đi $6$ trạm tốn bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Write the situation as an expression first: base + (rate × stops). Answer: \\$10, since $4 + 1 \\times 6 = 10$.",
      },
      {
        id: "w3-thu-word-problems-ta-2",
        prompt: "A bakery sells $5$ cupcakes at \\$2 each and $2$ cakes at \\$8 each. What is the total cost?",
        promptVi: "Tiệm bánh bán $5$ bánh cupcake giá \\$2 mỗi cái và $2$ bánh ga-tô giá \\$8 mỗi cái. Tổng tiền là bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Multiply each group's price before adding. Answer: \\$26, since $5 \\times 2 + 2 \\times 8 = 10 + 16 = 26$.",
      },
      {
        id: "w3-thu-word-problems-ta-3",
        prompt: "$36$ students are split into $4$ equal teams, then $3$ more students join each team. How many students are on each team now?",
        promptVi: "$36$ học sinh chia thành $4$ đội đều nhau, rồi mỗi đội có thêm $3$ học sinh. Hỏi mỗi đội hiện có bao nhiêu học sinh?",
        multiline: true,
        sampleAnswer: "Hint: Divide first to find the original team size, then add. Answer: $12$ per team, since $36 \\div 4 + 3 = 9 + 3 = 12$.",
      },
      {
        id: "w3-thu-word-problems-ta-4",
        prompt: "A parking garage charges \\$5 entry plus \\$3 per hour. What is the total cost for $4$ hours?",
        promptVi: "Bãi đỗ xe tính \\$5 phí vào cổng cộng \\$3 mỗi giờ. Tổng chi phí cho $4$ giờ là bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Multiply the hourly rate by the hours first. Answer: \\$17, since $5 + 3 \\times 4 = 17$.",
      },
    ]),
  },
  {
    id: "w3-fri-functions",
    week: 3,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-23",
    subject: "stem",
    title: "Functions & Parameters in Python",
    titleVi: "Hàm & Tham số trong Python",
    learningIntentions: [
      "Define a function using `def` and call it to run its code.",
      "Pass arguments into a function's parameters to customise its behaviour.",
      "Distinguish a function that `print`s a value from one that `return`s a value.",
    ],
    learningIntentionsVi: [
      "Định nghĩa một hàm bằng `def` và gọi hàm để chạy đoạn mã của nó.",
      "Truyền đối số vào tham số của hàm để thay đổi cách hàm hoạt động.",
      "Phân biệt hàm chỉ `print` giá trị với hàm `return` giá trị.",
    ],
    video: {
      title: "Functions & Parameters in Python",
      titleVi: "Hàm & Tham số trong Python",
      videoUrlEn: "https://www.youtube.com/watch?v=89cGQjB5R4M",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      interactive: { kind: "function-simulator" },
      description:
        "A function is a named, reusable block of code defined with `def function_name(parameter):`. The parameter is a placeholder; when you call the function with an argument, e.g. `greet(\"Alex\")`, that value is substituted in. A function that uses `print(...)` displays a value but gives the caller nothing back; a function that uses `return ...` sends a value back to the caller, which can then be stored in a variable, e.g. `result = add(2, 3)`.",
      descriptionVi:
        "Hàm là một khối lệnh có tên, có thể tái sử dụng, được định nghĩa bằng `def ten_ham(tham_so):`. Tham số là một chỗ trống; khi gọi hàm với một đối số, ví dụ `greet(\"Alex\")`, giá trị đó sẽ được thay vào. Hàm dùng `print(...)` chỉ hiển thị giá trị chứ không trả gì về cho nơi gọi; hàm dùng `return ...` gửi trả một giá trị về nơi gọi, giá trị đó có thể được lưu vào một biến, ví dụ `result = add(2, 3)`.",
      glossary: [
        { en: "function", vi: "hàm", note: "a named, reusable block of code defined with def" },
        { en: "parameter", vi: "tham số", note: "a named placeholder listed in a function's definition" },
        { en: "argument", vi: "đối số", note: "the actual value passed into a function when it is called" },
        { en: "return value", vi: "giá trị trả về", note: "the value a function sends back to the caller with return" },
        { en: "call", vi: "gọi hàm", note: "running a function by writing its name followed by ()" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-fri-mc-1",
          prompt: "What keyword is used to define a function in Python?",
          promptVi: "Từ khóa nào dùng để định nghĩa một hàm trong Python?",
          options: ["`func`", "`def`", "`function`", "`define`"],
          optionsVi: ["`func`", "`def`", "`function`", "`define`"],
          correctIndex: 1,
          explanation: "Python uses the `def` keyword followed by the function name and parentheses to define a function.",
          explanationVi: "Python dùng từ khóa `def` theo sau là tên hàm và dấu ngoặc đơn để định nghĩa hàm.",
        },
        {
          id: "w3-fri-mc-2",
          prompt:
            "What is the value of `result`?\n```\ndef square(n):\n    return n * n\n\nresult = square(4)\n```",
          promptVi:
            "Giá trị của `result` là gì?\n```\ndef square(n):\n    return n * n\n\nresult = square(4)\n```",
          options: ["$4$", "$8$", "$16$", "`None`"],
          optionsVi: ["$4$", "$8$", "$16$", "`None`"],
          correctIndex: 2,
          explanation: "`square(4)` computes `4 * 4 = 16` and returns it, so `result` is `16`.",
          explanationVi: "`square(4)` tính `4 * 4 = 16` và trả về giá trị đó, nên `result` bằng `16`.",
        },
        {
          id: "w3-fri-mc-3",
          prompt:
            "What is the value of `answer`?\n```\ndef shout(word):\n    print(word.upper())\n\nanswer = shout(\"hi\")\n```",
          promptVi:
            "Giá trị của `answer` là gì?\n```\ndef shout(word):\n    print(word.upper())\n\nanswer = shout(\"hi\")\n```",
          options: ["`\"HI\"`", "`\"hi\"`", "`None`", "An error occurs"],
          optionsVi: ["`\"HI\"`", "`\"hi\"`", "`None`", "Chương trình báo lỗi"],
          correctIndex: 2,
          explanation: "`shout` only prints the word — it has no `return` statement, so it implicitly returns `None`, which is stored in `answer`.",
          explanationVi: "`shout` chỉ in từ ra màn hình — không có câu lệnh `return`, nên hàm ngầm trả về `None`, giá trị đó được lưu vào `answer`.",
        },
      ],
      flashcards: [
        { id: "w3-fri-fc-1", front: "`def`", frontVi: "`def`", back: "Keyword used to define a function.", backVi: "Từ khóa dùng để định nghĩa hàm." },
        { id: "w3-fri-fc-2", front: "Parameter vs argument", frontVi: "Tham số và đối số", back: "Parameter = placeholder in the definition; argument = the real value passed in.", backVi: "Tham số là chỗ trống trong định nghĩa; đối số là giá trị thực được truyền vào." },
        { id: "w3-fri-fc-3", front: "A function with no `return`", frontVi: "Hàm không có `return`", back: "Implicitly returns `None`.", backVi: "Ngầm trả về `None`." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 16,
      exerciseNumber: "Exercise 3A — Functions & Parameters",
      description:
        "Trace each function call by hand, write down the value of each parameter, then state what is printed or returned.",
      descriptionVi:
        "Theo dõi từng lệnh gọi hàm bằng tay, ghi lại giá trị của mỗi tham số, rồi nêu kết quả được in ra hoặc trả về.",
      items: [
        {
          id: "w3-fri-ta-1",
          prompt:
            "Trace this function call and state what is printed:\n```\ndef greet(name):\n    print(\"Hello, \" + name)\n\ngreet(\"Mia\")\n```",
          promptVi:
            "Theo dõi lệnh gọi hàm sau và nêu kết quả in ra:\n```\ndef greet(name):\n    print(\"Hello, \" + name)\n\ngreet(\"Mia\")\n```",
          multiline: true,
          placeholder: "Parameter name = ...\nPrinted: ...",
        },
        {
          id: "w3-fri-ta-2",
          prompt:
            "Trace this function and state the value of `total`:\n```\ndef add(a, b):\n    return a + b\n\ntotal = add(5, 7)\n```",
          promptVi:
            "Theo dõi hàm sau và nêu giá trị của `total`:\n```\ndef add(a, b):\n    return a + b\n\ntotal = add(5, 7)\n```",
          multiline: true,
          placeholder: "a = ...\nb = ...\nFinal total = ...",
        },
        {
          id: "w3-fri-ta-3",
          prompt:
            "This function prints a value instead of returning it. Trace it and state the value stored in `outcome`:\n```\ndef double(n):\n    print(n * 2)\n\noutcome = double(6)\n```",
          promptVi:
            "Hàm này in giá trị ra thay vì trả về. Theo dõi và nêu giá trị được lưu trong `outcome`:\n```\ndef double(n):\n    print(n * 2)\n\noutcome = double(6)\n```",
          multiline: true,
          placeholder: "Printed: ...\noutcome = ...",
        },
      ],
    },
  },

  {
    id: "w3-sat-peel-paragraphs",
    week: 3,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-24",
    subject: "english",
    title: "Paragraph Architecture & The PEEL Model",
    learningIntentions: ["Structure a paragraph using Point, Evidence, Explanation, Link (PEEL).", "Use academic transitions (furthermore, consequently, in addition) to connect ideas.", "Arrange scrambled sentences into a logical PEEL sequence."],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A PEEL paragraph makes ONE point, backs it up with evidence, explains how the evidence proves the point, then links to the next idea or the essay question: Point → Evidence → Explanation → Link.",
      glossary: [
        { en: "Point", vi: "", note: "the single main idea the paragraph argues" },
        { en: "Evidence", vi: "", note: "a quote, example, or fact that supports the Point" },
        { en: "Explanation", vi: "", note: "analysis showing how the Evidence proves the Point" },
        { en: "Link", vi: "", note: "a sentence connecting back to the argument or forward to the next paragraph" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-sat-peel-paragraphs-mc-1",
          prompt: "What does the second 'E' stand for in PEEL?",
          options: ["Evidence", "Explanation", "Example", "Ending"],
          correctIndex: 1,
          explanation: "PEEL's second E is Explanation — analysing how the evidence proves the point.",
        },
        {
          id: "w3-sat-peel-paragraphs-mc-2",
          prompt: "Which sentence is most likely the POINT of a paragraph about recycling?",
          options: ["For example, one school recycled 500kg of paper.", "This shows that small actions can have a big impact.", "Recycling is one of the easiest ways students can protect the environment.", "Furthermore, schools should recycle more."],
          correctIndex: 2,
          explanation: "It states the single main idea the whole paragraph will argue.",
        },
        {
          id: "w3-sat-peel-paragraphs-mc-3",
          prompt: "Which transition signals an ADDITIONAL point?",
          options: ["However,", "Furthermore,", "Therefore,", "In contrast,"],
          correctIndex: 1,
          explanation: "\"Furthermore,\" adds another supporting idea.",
        },
        {
          id: "w3-sat-peel-paragraphs-mc-4",
          prompt: "Which transition signals a RESULT?",
          options: ["Consequently,", "For example,", "Similarly,", "Although,"],
          correctIndex: 0,
          explanation: "\"Consequently,\" shows a cause-and-effect result.",
        },
      ],
      flashcards: [
        { id: "w3-sat-peel-paragraphs-fc-1", front: "PEEL stands for", back: "Point, Evidence, Explanation, Link" },
        { id: "w3-sat-peel-paragraphs-fc-2", front: "\"Furthermore,\"", back: "Adds an additional supporting point" },
        { id: "w3-sat-peel-paragraphs-fc-3", front: "\"Consequently,\"", back: "Shows a cause-and-effect result" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 42,
      exerciseNumber: "Exercise 5A — PEEL Paragraphs",
      description:
        "Read the scrambled sentences, then rebuild the paragraph in correct PEEL order and write a cohesive link sentence.",
      items: [
      {
        id: "w3-sat-peel-paragraphs-ta-1",
        prompt: "Label each sentence as Point, Evidence, Explanation, or Link: (1) 'This shows uniforms reduce distractions.' (2) 'Schools should require uniforms.' (3) 'Therefore, uniforms help students focus on learning.' (4) 'A 2019 study found uniformed students scored 8% higher on tests.'",
        multiline: true,
        placeholder: "1: ...\n2: ...\n3: ...\n4: ...",
      },
      {
        id: "w3-sat-peel-paragraphs-ta-2",
        prompt: "Put the four sentences from question 1 into the correct PEEL order.",
        placeholder: "Order: ..., ..., ..., ...",
      },
      {
        id: "w3-sat-peel-paragraphs-ta-3",
        prompt: "Write one piece of evidence to support this point: 'Reading every day improves vocabulary.'",
        placeholder: "Type your evidence...",
      },
      {
        id: "w3-sat-peel-paragraphs-ta-4",
        prompt: "Write a Link sentence that connects a point about reading to a new paragraph about writing.",
        placeholder: "Type your link sentence...",
      },
      ],
    },
  },

  {
    id: "w3-sun-review",
    week: 3,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-25",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "BEDMAS Synthesis & Formative Checkpoint",
    titleVi: "Tổng kết & Phân tích lỗi sai thường gặp",
    learningIntentions: [
      "Consolidate BEDMAS across brackets, exponents, and mixed operations.",
      "Identify and correct common order-of-operations mistakes.",
    ],
    learningIntentionsVi: [
      "Củng cố BEDMAS qua ngoặc, lũy thừa và các phép tính hỗn hợp.",
      "Nhận biết và sửa các lỗi sai thường gặp về thứ tự phép tính.",
    ],
    video: weekVideo(3, "BEDMAS Review & Common Mistakes", "Ôn tập BEDMAS & lỗi thường gặp", 13),
    visualModel: {
      description:
        "Common mistake: $2 + 3 \\times 4 \\neq (2 + 3) \\times 4$. Always check whether brackets change the meaning before evaluating.",
      descriptionVi:
        "Lỗi thường gặp: $2 + 3 \\times 4 \\neq (2 + 3) \\times 4$. Luôn kiểm tra xem dấu ngoặc có làm thay đổi ý nghĩa biểu thức không trước khi tính.",
      glossary: [
        { en: "synthesis", vi: "tổng hợp", note: "combining everything learned in the week" },
        { en: "checkpoint", vi: "bài kiểm tra nhanh", note: "a short formative check of understanding" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-sun-mc-1",
          prompt: "Evaluate $6 + 2 \\times (5 - 3)^2$.",
          promptVi: "Tính $6 + 2 \\times (5 - 3)^2$.",
          options: ["$14$", "$16$", "$22$", "$10$"],
          correctIndex: 0,
          explanation: "Brackets: $5 - 3 = 2$. Exponent: $2^2 = 4$. Multiply: $2 \\times 4 = 8$. Add: $6 + 8 = 14$.",
          explanationVi: "Ngoặc: $5 - 3 = 2$. Lũy thừa: $2^2 = 4$. Nhân: $2 \\times 4 = 8$. Cộng: $6 + 8 = 14$.",
        },
        {
          id: "w3-sun-mc-2",
          prompt: "Which expression equals $20$?",
          promptVi: "Biểu thức nào bằng $20$?",
          options: ["$2 + 3 \\times 6$", "$(2 + 3) \\times 4$", "$2 \\times 3 + 6$", "$2 + 3 + 6$"],
          correctIndex: 1,
          explanation: "$(2 + 3) \\times 4 = 5 \\times 4 = 20$.",
          explanationVi: "$(2 + 3) \\times 4 = 5 \\times 4 = 20$.",
        },
        {
          id: "w3-sun-mc-3",
          prompt: "Find the mistake: $10 - 2 \\times 3 = 8 \\times 3 = 24$.",
          promptVi: "Tìm lỗi sai: $10 - 2 \\times 3 = 8 \\times 3 = 24$.",
          options: [
            "Nothing is wrong",
            "Multiplication should be done before subtraction",
            "Subtraction should be done first",
            "The answer should be 30",
          ],
          correctIndex: 1,
          explanation: "Multiply first: $2 \\times 3 = 6$, then subtract: $10 - 6 = 4$.",
          explanationVi: "Nhân trước: $2 \\times 3 = 6$, rồi trừ: $10 - 6 = 4$.",
        },
      ],
      flashcards: [
        { id: "w3-sun-fc-1", front: "$2 + 3 \\times 4$", frontVi: "$2 + 3 \\times 4$", back: "$14$", backVi: "$14$" },
        { id: "w3-sun-fc-2", front: "$(2 + 3) \\times 4$", frontVi: "$(2 + 3) \\times 4$", back: "$20$", backVi: "$20$" },
        { id: "w3-sun-fc-3", front: "BEDMAS priority", frontVi: "Ưu tiên BEDMAS", back: "B → E → ×÷ → +−", backVi: "B → E → ×÷ → +−" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(3, 4, "Mixed BEDMAS review: evaluate, spot the mistake, and correct it.", "Ôn tập BEDMAS tổng hợp: tính giá trị, tìm lỗi sai và sửa lại.", [
      {
        id: "w3-sun-bedmas-synthesis-ta-1",
        prompt: "Evaluate $4 + 3 \\times (6 - 2)^2$.",
        promptVi: "Tính $4 + 3 \\times (6 - 2)^2$.",
        multiline: true,
        sampleAnswer: "Hint: Brackets first, then the exponent, then multiply, then add. Answer: $52$, since $6-2=4$, $4^2=16$, $3\\times16=48$, then $4+48=52$.",
      },
      {
        id: "w3-sun-bedmas-synthesis-ta-2",
        prompt: "Evaluate $(5 + 5) \\times 3$ and $5 + 5 \\times 3$. Which is bigger, and by how much?",
        promptVi: "Tính $(5 + 5) \\times 3$ và $5 + 5 \\times 3$. Biểu thức nào lớn hơn, và lớn hơn bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Brackets change which operation happens first — compare the two results. Answer: $(5+5)\\times3 = 30$ and $5+5\\times3 = 20$; the bracketed one is bigger by $10$.",
      },
      {
        id: "w3-sun-bedmas-synthesis-ta-3",
        prompt: "Find the mistake and correct it: $12 - 4 \\times 2 = 8 \\times 2 = 16$.",
        promptVi: "Tìm lỗi sai và sửa lại: $12 - 4 \\times 2 = 8 \\times 2 = 16$.",
        multiline: true,
        sampleAnswer: "Hint: Multiplication must happen before subtraction, not the other way around. Answer: The correct value is $4$: $4 \\times 2 = 8$ first, then $12 - 8 = 4$.",
      },
      {
        id: "w3-sun-bedmas-synthesis-ta-4",
        prompt: "Evaluate $2^3 \\times (7 - 5) + 6 \\div 2$.",
        promptVi: "Tính $2^3 \\times (7 - 5) + 6 \\div 2$.",
        multiline: true,
        sampleAnswer: "Hint: Work out brackets and the exponent first, then multiply/divide, then add. Answer: $19$, since $7-5=2$, $2^3=8$, $8\\times2=16$, $6\\div2=3$, then $16+3=19$.",
      },
    ]),
  },
];

const WEEK4_LESSONS: Lesson[] = [
  {
    id: "w4-mon-confused-words",
    week: 4,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-26",
    subject: "english",
    title: "Commonly Confused Words",
    learningIntentions: [
      "Distinguish their/there/they're, your/you're, its/it's, and affect/effect by what each word actually means.",
      "Apply a quick substitution test (e.g. expanding a contraction) to check which spelling is correct in context.",
      "Correct commonly confused words in a piece of writing.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Confused-word pairs are often spelled similarly but mean completely different things. Test each one: \"they're\" always expands to \"they are\" — if that doesn't fit, it isn't the right word. \"Your\" shows possession (\"your book\"); \"you're\" always expands to \"you are\". \"Its\" shows possession (\"the dog wagged its tail\"); \"it's\" always expands to \"it is\" or \"it has\". \"Affect\" is usually a verb meaning to influence something; \"effect\" is usually a noun meaning the result.",
      glossary: [
        { en: "there", vi: "", note: "refers to a place, or introduces a sentence (\"there is\")" },
        { en: "their", vi: "", note: "shows possession belonging to more than one person" },
        { en: "they're", vi: "", note: "contraction of \"they are\"" },
        { en: "affect vs. effect", vi: "", note: "affect = verb (to influence); effect = noun (the result)" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-mon-confused-words-mc-1",
          prompt: "Which word correctly completes: 'The students left ___ bags by the door.'",
          options: ["there", "their", "they're", "them"],
          correctIndex: 1,
          explanation: "\"Their\" shows the bags belong to the students — it shows possession.",
        },
        {
          id: "w4-mon-confused-words-mc-2",
          prompt: "Which sentence uses 'you're' correctly?",
          options: ["You're bag is on the chair.", "Is this you're pen?", "You're going to love this book.", "I borrowed you're pencil."],
          correctIndex: 2,
          explanation: "\"You're\" expands to \"you are\": \"You are going to love this book\" makes sense.",
        },
        {
          id: "w4-mon-confused-words-mc-3",
          prompt: "Which word correctly completes: 'The cat chased ___ tail.'",
          options: ["it's", "its", "its'", "it is"],
          correctIndex: 1,
          explanation: "\"Its\" shows possession (the tail belongs to the cat) — no apostrophe.",
        },
        {
          id: "w4-mon-confused-words-mc-4",
          prompt: "Which sentence uses 'affect' and 'effect' correctly?",
          options: [
            "The storm will effect the match; its affect was huge.",
            "The storm will affect the match; its effect was huge.",
            "The storm will affect the match; its affect was huge.",
            "The storm will effect the match; its effect was huge.",
          ],
          correctIndex: 1,
          explanation: "\"Affect\" is the verb (the storm will influence the match); \"effect\" is the noun (the result was huge).",
        },
      ],
      flashcards: [
        { id: "w4-mon-confused-words-fc-1", front: "they're", back: "Contraction of \"they are\"." },
        { id: "w4-mon-confused-words-fc-2", front: "its vs. it's", back: "\"its\" = possession; \"it's\" = \"it is\" / \"it has\"." },
        { id: "w4-mon-confused-words-fc-3", front: "affect vs. effect", back: "\"affect\" = verb (to influence); \"effect\" = noun (the result)." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 32,
      exerciseNumber: "Exercise 4B — Confused Words",
      description:
        "Choose the correct word in each sentence, then correct the commonly confused words in the short passage.",
      items: [
        {
          id: "w4-mon-confused-words-ta-1",
          prompt: "Choose the correct word: 'Steve and Maya forgot ___ lunch boxes at home.' (their / there / they're)",
          placeholder: "Type the correct word...",
        },
        {
          id: "w4-mon-confused-words-ta-2",
          prompt: "Choose the correct word: '___ going to be late if the bus doesn't arrive soon.' (Your / You're)",
          placeholder: "Type the correct word...",
        },
        {
          id: "w4-mon-confused-words-ta-3",
          prompt: "Fix the error: 'The company announced it's new product yesterday.'",
          placeholder: "Type the corrected sentence...",
        },
        {
          id: "w4-mon-confused-words-ta-4",
          prompt: "Explain the difference between 'affect' and 'effect' in your own words, then use each correctly in one sentence.",
          multiline: true,
          placeholder: "Difference: ...\nAffect sentence: ...\nEffect sentence: ...",
        },
      ],
    },
  },
  {
    id: "w4-tue-evidence-elaboration",
    week: 4,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-27",
    subject: "english",
    title: "Evidence & Elaboration",
    learningIntentions: [
      "Embed a direct quote or fact smoothly into a sentence as evidence for a point.",
      "Write at least two sentences of elaboration that explain why the evidence matters.",
      "Avoid 'evidence dumping' by linking every piece of evidence back to the paragraph's main point.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "In the PEEL model, the 'E' steps do two different jobs. Evidence is a quote, fact, or statistic that backs up the Point — it should be embedded smoothly into a sentence, not just dropped in on its own line. Elaboration comes after the evidence and explains its significance: why does this quote or fact prove the point? What does it show the reader? A paragraph with evidence but no elaboration leaves the reader to do all the thinking themselves.",
      glossary: [
        { en: "evidence", vi: "", note: "a quote, fact, or statistic used to support a point" },
        { en: "elaboration", vi: "", note: "sentences that explain why the evidence matters or what it proves" },
        { en: "embed", vi: "", note: "to fit a quote smoothly into your own sentence, rather than dropping it in alone" },
        { en: "evidence dumping", vi: "", note: "piling up evidence without explaining its significance" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-tue-evidence-elaboration-mc-1",
          prompt: "Which sentence embeds the evidence most smoothly?",
          options: [
            "Pollution is bad. \"Over 8 million tonnes of plastic enter the ocean every year.\" It is a big problem.",
            "As the WWF reports, \"over 8 million tonnes of plastic enter the ocean every year\" — a scale of damage that is almost impossible to reverse.",
            "Fact: 8 million tonnes of plastic. Ocean. Every year.",
            "Pollution is bad because of plastic, which is 8 million tonnes, every year, in the ocean.",
          ],
          correctIndex: 1,
          explanation: "It weaves the quote into a full sentence with an attribution and a link to its significance.",
        },
        {
          id: "w4-tue-evidence-elaboration-mc-2",
          prompt: "What is the main job of elaboration?",
          options: [
            "To introduce a brand new point",
            "To explain why the evidence matters and what it proves",
            "To repeat the evidence in different words",
            "To end the paragraph",
          ],
          correctIndex: 1,
          explanation: "Elaboration explains the significance of the evidence — why it supports the point.",
        },
        {
          id: "w4-tue-evidence-elaboration-mc-3",
          prompt: "A paragraph gives three statistics in a row with no comment. This is an example of:",
          options: ["Strong elaboration", "Evidence dumping", "A rhetorical question", "A counter-argument"],
          correctIndex: 1,
          explanation: "Piling up evidence without explaining its significance is called evidence dumping.",
        },
        {
          id: "w4-tue-evidence-elaboration-mc-4",
          prompt: "Which sentence is elaboration, not evidence?",
          options: [
            "The report states that \"deforestation has increased by 30% since 2015.\"",
            "This sharp rise shows that current protections are failing to slow the destruction.",
            "\"30% since 2015,\" according to the report.",
            "The report was published in 2023.",
          ],
          correctIndex: 1,
          explanation: "It explains what the statistic shows rather than presenting the fact itself.",
        },
      ],
      flashcards: [
        { id: "w4-tue-evidence-elaboration-fc-1", front: "Evidence", back: "A quote, fact, or statistic that backs up the point." },
        { id: "w4-tue-evidence-elaboration-fc-2", front: "Elaboration", back: "Sentences explaining why the evidence matters." },
        { id: "w4-tue-evidence-elaboration-fc-3", front: "Evidence dumping", back: "Piling up evidence with no explanation of its significance." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 34,
      exerciseNumber: "Exercise 4C — Evidence & Elaboration",
      description:
        "Embed each piece of evidence into a smooth sentence, then write elaboration explaining its significance.",
      items: [
        {
          id: "w4-tue-evidence-elaboration-ta-1",
          prompt: "Embed this fact smoothly into a sentence: 'Fact: Recycling one aluminium can saves enough energy to power a TV for three hours.'",
          multiline: true,
          placeholder: "Type your embedded sentence...",
        },
        {
          id: "w4-tue-evidence-elaboration-ta-2",
          prompt: "Write two sentences of elaboration explaining why this evidence matters: 'A 2023 study found that students who read for pleasure scored 15% higher on reading comprehension tests.'",
          multiline: true,
          placeholder: "Elaboration sentence 1: ...\nElaboration sentence 2: ...",
        },
        {
          id: "w4-tue-evidence-elaboration-ta-3",
          prompt: "Explain what is wrong with this paragraph, and why it counts as 'evidence dumping': 'Bikes are good for the environment. 40% of trips are under 2km. Cars cause pollution. Cycling burns calories.'",
          multiline: true,
          placeholder: "What's wrong: ...",
        },
        {
          id: "w4-tue-evidence-elaboration-ta-4",
          prompt: "Choose one piece of evidence about a topic you care about, embed it in a sentence, then add elaboration linking it back to a clear point.",
          multiline: true,
          placeholder: "Point: ...\nEvidence sentence: ...\nElaboration: ...",
        },
      ],
    },
  },
  {
    id: "w4-wed-multiples-factors",
    week: 4,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-28",
    subject: "maths",
    moduleId: "divisibility",
    title: "Finding Multiples and Factors",
    titleVi: "Tìm bội và ước của một số",
    learningIntentions: [
      "List the multiples of a natural number.",
      "List all factors (divisors) of a natural number.",
    ],
    learningIntentionsVi: [
      "Liệt kê các bội của một số tự nhiên.",
      "Liệt kê tất cả các ước của một số tự nhiên.",
    ],
    video: weekVideo(4, "Multiples and Factors", "Bội và ước của một số", 10),
    visualModel: {
      description:
        "Multiples of $m$: $m, 2m, 3m, \\dots$ (infinite). Factors of $n$: all natural numbers $d$ with $n \\vdots d$ (finite). Example: factors of $12$ are $1, 2, 3, 4, 6, 12$.",
      descriptionVi:
        "Bội của $m$: $m, 2m, 3m, \\dots$ (vô hạn). Ước của $n$: các số tự nhiên $d$ sao cho $n \\vdots d$ (hữu hạn). Ví dụ: ước của $12$ là $1, 2, 3, 4, 6, 12$.",
      glossary: [
        { en: "multiple", vi: "bội", note: "the result of multiplying a number by a natural number" },
        { en: "factor", vi: "ước", note: "a number that divides another exactly" },
        { en: "prime", vi: "số nguyên tố", note: "a number with exactly two factors: 1 and itself" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-wed-mc-1",
          prompt: "Which of these is a multiple of $7$?",
          promptVi: "Số nào sau đây là bội của $7$?",
          options: ["$13$", "$21$", "$24$", "$30$"],
          correctIndex: 1,
          explanation: "$21 = 7 \\times 3$, so 21 is a multiple of 7.",
          explanationVi: "$21 = 7 \\times 3$, nên 21 là bội của 7.",
        },
        {
          id: "w4-wed-mc-2",
          prompt: "How many factors does $12$ have?",
          promptVi: "Số $12$ có bao nhiêu ước?",
          options: ["$4$", "$5$", "$6$", "$12$"],
          correctIndex: 2,
          explanation: "Factors of 12: 1, 2, 3, 4, 6, 12 — six factors.",
          explanationVi: "Ước của 12: 1, 2, 3, 4, 6, 12 — sáu ước.",
        },
        {
          id: "w4-wed-mc-3",
          prompt: "Which number is prime?",
          promptVi: "Số nào là số nguyên tố?",
          options: ["$9$", "$15$", "$17$", "$21$"],
          correctIndex: 2,
          explanation: "17 has only two factors: 1 and 17.",
          explanationVi: "17 chỉ có hai ước: 1 và 17.",
        },
      ],
      flashcards: [
        { id: "w4-wed-fc-1", front: "Multiples of 5", frontVi: "Bội của 5", back: "5, 10, 15, 20, ...", backVi: "5, 10, 15, 20, ..." },
        { id: "w4-wed-fc-2", front: "Factors of 18", frontVi: "Ước của 18", back: "1, 2, 3, 6, 9, 18", backVi: "1, 2, 3, 6, 9, 18" },
        { id: "w4-wed-fc-3", front: "Prime number", frontVi: "Số nguyên tố", back: "Exactly two factors: 1 and itself", backVi: "Đúng hai ước: 1 và chính nó" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(4, 2, "List multiples and factors, and identify prime numbers.", "Liệt kê bội và ước, và nhận biết số nguyên tố.", [
      {
        id: "w4-wed-multiples-factors-ta-1",
        prompt: "List the first five multiples of $9$.",
        promptVi: "Liệt kê năm bội đầu tiên của $9$.",
        multiline: true,
        sampleAnswer: "Hint: Multiply 9 by 1, 2, 3, 4, 5. Answer: $9, 18, 27, 36, 45$.",
      },
      {
        id: "w4-wed-multiples-factors-ta-2",
        prompt: "List all factors of $24$.",
        promptVi: "Liệt kê tất cả các ước của $24$.",
        multiline: true,
        sampleAnswer: "Hint: Check every number from 1 to 24 to see which divide it exactly — or pair them up. Answer: $1, 2, 3, 4, 6, 8, 12, 24$.",
      },
      {
        id: "w4-wed-multiples-factors-ta-3",
        prompt: "Is $23$ a prime number? Explain.",
        promptVi: "$23$ có phải là số nguyên tố không? Giải thích.",
        multiline: true,
        sampleAnswer: "Hint: A prime number has exactly two factors: 1 and itself. Answer: Yes, its only factors are $1$ and $23$.",
      },
      {
        id: "w4-wed-multiples-factors-ta-4",
        prompt: "Find the smallest common multiple of $4$ and $6$ by listing multiples of each.",
        promptVi: "Tìm bội chung nhỏ nhất của $4$ và $6$ bằng cách liệt kê bội của mỗi số.",
        multiline: true,
        sampleAnswer: "Hint: List multiples of 4 and of 6 until you find one in both lists. Answer: $12$, since multiples of 4 are $4,8,12,...$ and of 6 are $6,12,...$; the smallest shared one is $12$.",
      },
    ]),
  },
  {
    id: "w4-thu-word-problems",
    week: 4,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-29",
    subject: "maths",
    moduleId: "divisibility",
    title: "Word Problems: Grouping & Distributing",
    titleVi: "Bài toán thực tế: chia nhóm và phân phối",
    learningIntentions: [
      "Solve grouping problems using divisibility and remainders.",
      "Interpret the remainder correctly in context.",
    ],
    learningIntentionsVi: [
      "Giải bài toán chia nhóm bằng quan hệ chia hết và số dư.",
      "Diễn giải số dư đúng theo ngữ cảnh.",
    ],
    video: weekVideo(4, "Grouping and Remainder Word Problems", "Bài toán chia nhóm và số dư", 11),
    visualModel: {
      description:
        "Grouping: if $n$ items are packed $k$ per box, the number of full boxes is $q$ and the leftover is $r$, where $n = k \\cdot q + r$.",
      descriptionVi:
        "Chia nhóm: nếu $n$ đồ vật được đóng $k$ mỗi hộp, số hộp đầy là $q$ và số còn lại là $r$, với $n = k \\cdot q + r$.",
      glossary: [
        { en: "grouping", vi: "chia nhóm", note: "splitting items into equal groups" },
        { en: "leftover", vi: "còn lại", note: "the remainder after grouping" },
        { en: "context", vi: "ngữ cảnh", note: "the real-world meaning of the remainder" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-thu-mc-1",
          prompt: "47 students are split into groups of 5. How many full groups, and how many left over?",
          promptVi: "47 học sinh chia thành nhóm 5. Có bao nhiêu nhóm đầy, còn lại bao nhiêu?",
          options: ["9 groups, 2 left", "8 groups, 7 left", "10 groups, 0 left", "9 groups, 5 left"],
          correctIndex: 0,
          explanation: "$47 = 5 \\times 9 + 2$, so 9 full groups and 2 left over.",
          explanationVi: "$47 = 5 \\times 9 + 2$, nên 9 nhóm đầy và 2 còn lại.",
        },
        {
          id: "w4-thu-mc-2",
          prompt: "Eggs are packed 12 per carton. How many cartons are needed for 100 eggs?",
          promptVi: "Trứng đóng 12 quả mỗi vỉ. Cần bao nhiêu vỉ cho 100 quả trứng?",
          options: ["$8$", "$9$", "$10$", "$12$"],
          correctIndex: 1,
          explanation: "$100 = 12 \\times 8 + 4$, so 8 full cartons plus 1 more for the leftover 4 — 9 cartons.",
          explanationVi: "$100 = 12 \\times 8 + 4$, nên 8 vỉ đầy cộng 1 vỉ cho 4 quả còn lại — 9 vỉ.",
        },
        {
          id: "w4-thu-mc-3",
          prompt: "A number leaves remainder 3 when divided by 7. Which could it be?",
          promptVi: "Một số chia cho 7 dư 3. Số đó có thể là số nào?",
          options: ["$21$", "$24$", "$28$", "$35$"],
          correctIndex: 1,
          explanation: "$24 = 7 \\times 3 + 3$, so the remainder is 3.",
          explanationVi: "$24 = 7 \\times 3 + 3$, nên số dư là 3.",
        },
      ],
      flashcards: [
        { id: "w4-thu-fc-1", front: "47 ÷ 5", frontVi: "47 ÷ 5", back: "9 remainder 2", backVi: "9 dư 2" },
        { id: "w4-thu-fc-2", front: "100 ÷ 12", frontVi: "100 ÷ 12", back: "8 remainder 4", backVi: "8 dư 4" },
        { id: "w4-thu-fc-3", front: "When do we round up the quotient?", frontVi: "Khi nào ta làm tròn thương lên?", back: "When the remainder means we need one more group/box", backVi: "Khi số dư nghĩa là cần thêm một nhóm/hộp" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(4, 3, "Solve grouping and distributing problems, interpreting the remainder in context.", "Giải bài toán chia nhóm và phân phối, diễn giải số dư theo ngữ cảnh.", [
      {
        id: "w4-thu-word-problems-ta-1",
        prompt: "$63$ books are packed $7$ per box. How many boxes are needed?",
        promptVi: "$63$ quyển sách đóng $7$ quyển mỗi hộp. Cần bao nhiêu hộp?",
        multiline: true,
        sampleAnswer: "Hint: Divide the total by the group size. Answer: $9$ boxes, since $63 \\div 7 = 9$ exactly.",
      },
      {
        id: "w4-thu-word-problems-ta-2",
        prompt: "$50$ chairs are arranged in rows of $8$. How many full rows are there, and how many chairs are left over?",
        promptVi: "$50$ cái ghế xếp thành hàng $8$ cái. Có bao nhiêu hàng đầy đủ, và còn thừa bao nhiêu ghế?",
        multiline: true,
        sampleAnswer: "Hint: Divide with remainder: $50 = 8 \\cdot q + r$. Answer: $6$ full rows with $2$ chairs left over, since $50 = 8 \\times 6 + 2$.",
      },
      {
        id: "w4-thu-word-problems-ta-3",
        prompt: "A farmer has $85$ eggs and packs them $12$ per carton. How many cartons are needed to pack them all?",
        promptVi: "Người nông dân có $85$ quả trứng, đóng $12$ quả mỗi vỉ. Cần bao nhiêu vỉ để đóng hết?",
        multiline: true,
        sampleAnswer: "Hint: Find the quotient and remainder, then remember the leftover still needs a carton. Answer: $8$ cartons, since $85 = 12 \\times 7 + 1$ — 7 full cartons plus 1 more for the leftover egg.",
      },
      {
        id: "w4-thu-word-problems-ta-4",
        prompt: "A box of $40$ stickers is shared among $6$ friends, with some left over. Check that $40 = 6 \\times 6 + 4$ is correct, and state how many stickers each friend gets.",
        promptVi: "Hộp $40$ nhãn dán chia cho $6$ bạn, còn thừa một ít. Kiểm tra $40 = 6 \\times 6 + 4$ có đúng không, và mỗi bạn được bao nhiêu nhãn dán?",
        multiline: true,
        sampleAnswer: "Hint: Multiply the quotient by the divisor and add the remainder to check. Answer: Correct, since $6 \\times 6 + 4 = 40$; each friend gets $6$ stickers, with $4$ left over.",
      },
    ]),
  },
  {
    id: "w4-fri-lists",
    week: 4,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-30",
    subject: "stem",
    title: "Lists & Indexing in Python",
    learningIntentions: [
      "Create a Python list to store a collection of values, e.g. `fruits = [\"apple\", \"banana\", \"cherry\"]`.",
      "Access an item in a list using its index, remembering that indexing starts at $0$.",
      "Use negative indices (e.g. `fruits[-1]`) and `len()` to access and measure a list.",
    ],
    video: {
      title: "Lists | Intro to CS - Python | Khan Academy",
      videoUrlEn: "IaEcrHxjoCM",
      videoUrlVi: "",
      durationMinutes: 4,
    },
    externalResources: [
      { label: "Watch: Lists (Khan Academy)", url: "https://www.khanacademy.org/computing/intro-to-python-fundamentals/x5279a44ae0ab15d6:automating-tasks-with-lists/x5279a44ae0ab15d6:list-indices/v/lists" },
      { label: "Read: List indexing", url: "https://www.khanacademy.org/computing/intro-to-python-fundamentals/x5279a44ae0ab15d6:automating-tasks-with-lists/x5279a44ae0ab15d6:list-indices/a/list-indexing" },
      { label: "Practice: Trace list indices", url: "https://www.khanacademy.org/computing/intro-to-python-fundamentals/x5279a44ae0ab15d6:automating-tasks-with-lists/x5279a44ae0ab15d6:list-indices/e/trace-list-indices" },
    ],
    visualModel: {
      description:
        "A list is an ordered collection of values stored in one variable, e.g. `fruits = [\"apple\", \"banana\", \"cherry\"]`. Each item has an index — a position number — starting at $0$: `fruits[0]` is `\"apple\"`, `fruits[1]` is `\"banana\"`, `fruits[2]` is `\"cherry\"`. Negative indices count from the end: `fruits[-1]` is the last item, `\"cherry\"`. `len(fruits)` returns the number of items in the list, here $3$.",
      glossary: [
        { en: "list", note: "an ordered collection of values stored in one variable, written with square brackets []" },
        { en: "index", note: "the position of an item in a list, starting at 0" },
        { en: "negative index", note: "counts positions from the end of the list; -1 is the last item" },
        { en: "`len()`", note: "a function that returns the number of items in a list" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-fri-mc-1",
          prompt: "Given `fruits = [\"apple\", \"banana\", \"cherry\"]`, what is `fruits[0]`?",
          options: ["`\"apple\"`", "`\"banana\"`", "`\"cherry\"`", "Error — there is no index 0"],
          correctIndex: 0,
          explanation: "Indexing starts at 0, so `fruits[0]` is the first item, `\"apple\"`.",
        },
        {
          id: "w4-fri-mc-2",
          prompt: "Given `fruits = [\"apple\", \"banana\", \"cherry\"]`, what is `fruits[-1]`?",
          options: ["`\"apple\"`", "`\"banana\"`", "`\"cherry\"`", "Error — negative indices are not allowed"],
          correctIndex: 2,
          explanation: "A negative index counts from the end: -1 is the last item, `\"cherry\"`.",
        },
        {
          id: "w4-fri-mc-3",
          prompt: "What does `len(fruits)` return for `fruits = [\"apple\", \"banana\", \"cherry\"]`?",
          options: ["$2$", "$3$", "$4$", "`\"cherry\"`"],
          correctIndex: 1,
          explanation: "`len()` returns the number of items in the list — there are 3 fruits.",
        },
      ],
      flashcards: [
        { id: "w4-fri-fc-1", front: "`fruits = [\"apple\", \"banana\", \"cherry\"]`", back: "Creates a list with 3 items." },
        { id: "w4-fri-fc-2", front: "First index in a list", back: "$0$" },
        { id: "w4-fri-fc-3", front: "`fruits[-1]`", back: "The last item in the list." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 10,
      exerciseNumber: "Exercise 1B — Lists & Indexing",
      description:
        "Trace each piece of code by hand and state what is stored, printed, or returned.",
      items: [
        {
          id: "w4-fri-ta-1",
          prompt:
            "Given this list, state the value of `colours[1]` and `colours[2]`:\n```\ncolours = [\"red\", \"green\", \"blue\", \"yellow\"]\n```",
          multiline: true,
          placeholder: "colours[1] = ...\ncolours[2] = ...",
        },
        {
          id: "w4-fri-ta-2",
          prompt:
            "Trace this code and state what is printed:\n```\nanimals = [\"cat\", \"dog\", \"bird\"]\nprint(animals[-1])\nprint(len(animals))\n```",
          multiline: true,
          placeholder: "First print: ...\nSecond print: ...",
        },
        {
          id: "w4-fri-ta-3",
          prompt:
            "Trace this code and state the final value of `first` and `last`:\n```\nnumbers = [10, 20, 30, 40, 50]\nfirst = numbers[0]\nlast = numbers[-1]\n```",
          multiline: true,
          placeholder: "first = ...\nlast = ...",
        },
      ],
    },
  },

  {
    id: "w4-sat-persuasive-writing",
    week: 4,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-31",
    subject: "english",
    title: "Persuasive Writing & Rhetorical Devices",
    learningIntentions: ["Identify DAFOREST persuasive techniques in a short text.", "Use modal verbs (must, should, arguably) to adjust the strength of an argument.", "Upgrade a weak, passive claim into an assertive, persuasive one."],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "DAFOREST is a checklist of persuasive techniques: Direct address (\"you\"), Alliteration, Facts, Opinions, Rhetorical questions, Emotive language, Statistics, and the Rule of three. Modal verbs like \"must\", \"should\", and \"arguably\" let a writer control how strongly a claim is made.",
      glossary: [
        { en: "Direct address", vi: "", note: "speaking straight to the reader using \"you\"" },
        { en: "Rhetorical question", vi: "", note: "a question asked for effect, not to get an answer" },
        { en: "Emotive language", vi: "", note: "words chosen to trigger an emotional reaction" },
        { en: "Rule of three", vi: "", note: "grouping three words or phrases for rhythm and impact" },
        { en: "Modal verb", vi: "", note: "a verb like must, should, or could that shows how certain or forceful a claim is" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-sat-persuasive-writing-mc-1",
          prompt: "Which sentence uses a rhetorical question?",
          options: ["Is it fair that so many children go hungry?", "Many children go hungry every day.", "Hunger affects millions of children.", "Charities help feed hungry children."],
          correctIndex: 0,
          explanation: "It's a question asked to make the reader think, not to get a literal answer.",
        },
        {
          id: "w4-sat-persuasive-writing-mc-2",
          prompt: "Which sentence uses the Rule of three?",
          options: ["We must act now, act fast, and act together.", "We must act now.", "Acting is important.", "We should think about acting."],
          correctIndex: 0,
          explanation: "It groups three phrases together for rhythm and impact.",
        },
        {
          id: "w4-sat-persuasive-writing-mc-3",
          prompt: "Which modal verb makes the STRONGEST claim?",
          options: ["might", "could", "must", "perhaps"],
          correctIndex: 2,
          explanation: "\"Must\" expresses the strongest obligation or certainty.",
        },
        {
          id: "w4-sat-persuasive-writing-mc-4",
          prompt: "Which sentence uses emotive language?",
          options: ["The policy affected 500 families.", "Thousands of innocent children suffered needlessly.", "The report was published in 2024.", "Some people disagreed with the policy."],
          correctIndex: 1,
          explanation: "\"Innocent\" and \"suffered needlessly\" are chosen to trigger an emotional reaction.",
        },
      ],
      flashcards: [
        { id: "w4-sat-persuasive-writing-fc-1", front: "DAFOREST", back: "Direct address, Alliteration, Facts, Opinions, Rhetorical questions, Emotive language, Statistics, Rule of three" },
        { id: "w4-sat-persuasive-writing-fc-2", front: "Rule of three example", back: "\"Act now, act fast, act together.\"" },
        { id: "w4-sat-persuasive-writing-fc-3", front: "Strongest modal verb", back: "\"must\"" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 48,
      exerciseNumber: "Exercise 6A — Persuasive Devices",
      description:
        "Identify the persuasive devices used in each excerpt, then upgrade a weak claim into a strong, assertive one.",
      items: [
      {
        id: "w4-sat-persuasive-writing-ta-1",
        prompt: "Identify the persuasive device: 'Clean air, clear skies, a clear conscience — that's what solar power gives us.'",
        placeholder: "Device: ...",
      },
      {
        id: "w4-sat-persuasive-writing-ta-2",
        prompt: "Rewrite this weak claim using a modal verb to make it stronger: 'Maybe schools could think about recycling more.'",
        placeholder: "Type your stronger sentence...",
      },
      {
        id: "w4-sat-persuasive-writing-ta-3",
        prompt: "Write one rhetorical question that could open a persuasive speech about littering.",
        placeholder: "Type your rhetorical question...",
      },
      {
        id: "w4-sat-persuasive-writing-ta-4",
        prompt: "Upgrade this passive, vague claim into a direct, assertive argument: 'It might be good if people used less plastic.'",
        placeholder: "Type your upgraded argument...",
      },
      ],
    },
  },

  {
    id: "w4-sun-review",
    week: 4,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-11-01",
    subject: "maths",
    moduleId: "divisibility",
    title: "Divisibility Practice & Challenge",
    titleVi: "Luyện tập & bài toán chia hết nâng cao",
    learningIntentions: [
      "Consolidate divisibility, factors, multiples, and remainders.",
      "Solve multi-step challenge problems combining these ideas.",
    ],
    learningIntentionsVi: [
      "Củng cố chia hết, ước, bội và số dư.",
      "Giải bài toán nâng cao nhiều bước kết hợp các kiến thức này.",
    ],
    video: weekVideo(4, "Divisibility Review & Challenge", "Ôn tập chia hết & bài toán nâng cao", 13),
    visualModel: {
      description:
        "Week 4 summary: $a = b \\cdot q + r$; if $r = 0$ then $a \\vdots b$; sums and differences of multiples of $m$ are also multiples of $m$.",
      descriptionVi:
        "Tóm tắt Tuần 4: $a = b \\cdot q + r$; nếu $r = 0$ thì $a \\vdots b$; tổng và hiệu của các bội của $m$ cũng là bội của $m$.",
      glossary: [
        { en: "review", vi: "ôn tập", note: "revisiting the week's key ideas" },
        { en: "challenge", vi: "bài nâng cao", note: "a harder problem combining several ideas" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-sun-mc-1",
          prompt: "If $a \\vdots 6$ and $b \\vdots 6$, which is NOT necessarily true?",
          promptVi: "Nếu $a \\vdots 6$ và $b \\vdots 6$, điều nào KHÔNG chắc chắn đúng?",
          options: ["$(a + b) \\vdots 6$", "$(a - b) \\vdots 6$", "$(a \\times b) \\vdots 6$", "$(a \\div b) \\vdots 6$"],
          correctIndex: 3,
          explanation: "Division of a by b is not guaranteed to be a whole number, let alone divisible by 6.",
          explanationVi: "Phép chia a cho b không chắc là số tự nhiên, càng không chắc chia hết cho 6.",
        },
        {
          id: "w4-sun-mc-2",
          prompt: "What is the smallest natural number that leaves remainder 1 when divided by 2, 3, and 5?",
          promptVi: "Số tự nhiên nhỏ nhất chia cho 2, 3, 5 đều dư 1 là số nào?",
          options: ["$11$", "$31$", "$16$", "$21$"],
          correctIndex: 1,
          explanation: "$31 = 2 \\times 15 + 1 = 3 \\times 10 + 1 = 5 \\times 6 + 1$.",
          explanationVi: "$31 = 2 \\times 15 + 1 = 3 \\times 10 + 1 = 5 \\times 6 + 1$.",
        },
        {
          id: "w4-sun-mc-3",
          prompt: "How many factors does $36$ have?",
          promptVi: "Số $36$ có bao nhiêu ước?",
          options: ["$6$", "$8$", "$9$", "$12$"],
          correctIndex: 2,
          explanation: "Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36 — nine factors.",
          explanationVi: "Ước của 36: 1, 2, 3, 4, 6, 9, 12, 18, 36 — chín ước.",
        },
      ],
      flashcards: [
        { id: "w4-sun-fc-1", front: "Factors of 36", frontVi: "Ước của 36", back: "1, 2, 3, 4, 6, 9, 12, 18, 36", backVi: "1, 2, 3, 4, 6, 9, 12, 18, 36" },
        { id: "w4-sun-fc-2", front: "$a = b \\cdot q + r$", frontVi: "$a = b \\cdot q + r$", back: "Division with remainder", backVi: "Phép chia có dư" },
        { id: "w4-sun-fc-3", front: "Smallest number ≡ 1 (mod 2, 3, 5)", frontVi: "Số nhỏ nhất ≡ 1 (mod 2, 3, 5)", back: "$31$", backVi: "$31$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(4, 4, "Mixed divisibility review and challenge problems.", "Ôn tập chia hết tổng hợp và bài toán nâng cao.", [
      {
        id: "w4-sun-divisibility-challenge-ta-1",
        prompt: "If $a \\vdots 8$ and $b \\vdots 8$, is $3a + 2b$ always divisible by $8$? Explain.",
        promptVi: "Nếu $a \\vdots 8$ và $b \\vdots 8$, thì $3a + 2b$ có luôn chia hết cho $8$ không? Giải thích.",
        multiline: true,
        sampleAnswer: "Hint: Think of $3a$ and $2b$ as each being a multiple of 8. Answer: Yes, since $3a$ and $2b$ are each multiples of 8 (a multiple of a multiple is still a multiple), so their sum is too.",
      },
      {
        id: "w4-sun-divisibility-challenge-ta-2",
        prompt: "What is the smallest natural number greater than $1$ that leaves remainder $1$ when divided by both $4$ and $6$?",
        promptVi: "Số tự nhiên nhỏ nhất lớn hơn $1$ chia cho cả $4$ và $6$ đều dư $1$ là số nào?",
        multiline: true,
        sampleAnswer: "Hint: Find the smallest common multiple of 4 and 6, then add 1. Answer: $13$, since the smallest common multiple of $4$ and $6$ is $12$, and $12+1=13$.",
      },
      {
        id: "w4-sun-divisibility-challenge-ta-3",
        prompt: "List all factors of $48$.",
        promptVi: "Liệt kê tất cả các ước của $48$.",
        multiline: true,
        sampleAnswer: "Hint: Pair up factors: find one, then divide 48 by it to find its partner. Answer: $1, 2, 3, 4, 6, 8, 12, 16, 24, 48$.",
      },
      {
        id: "w4-sun-divisibility-challenge-ta-4",
        prompt: "A number is divisible by both $6$ and $8$. What is the smallest such number greater than $0$?",
        promptVi: "Một số chia hết cho cả $6$ và $8$. Số nhỏ nhất lớn hơn $0$ như vậy là số nào?",
        multiline: true,
        sampleAnswer: "Hint: Find the smallest common multiple of 6 and 8. Answer: $24$, the smallest common multiple of $6$ and $8$.",
      },
    ]),
  },
];

const WEEK5_LESSONS: Lesson[] = [
  {
    id: "w5-mon-active-passive-voice",
    week: 5,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-02",
    subject: "english",
    title: "Active vs. Passive Voice",
    learningIntentions: [
      "Identify whether a sentence is written in the active or passive voice.",
      "Convert a sentence between active and passive voice without changing its meaning.",
      "Decide when active voice is the stronger choice and when passive voice is actually useful.",
    ],
    video: {
      title: "Active vs. Passive Voice",
      videoUrlEn: "W1_IRU6zx9g",
      videoUrlVi: "",
      durationMinutes: 4,
    },
    visualModel: {
      interactive: { kind: "voice-simulator" },
      description:
        "In the active voice, the subject performs the action: \"The dog chased the ball.\" In the passive voice, the subject receives the action, and the doer moves into a \"by ...\" phrase or disappears entirely: \"The ball was chased by the dog.\" To convert active to passive, the object of the active sentence becomes the new subject, and the verb changes to a form of \"to be\" plus the past participle. Active voice is usually clearer and more direct, but passive voice is useful when the doer is unknown, unimportant, or deliberately left out, e.g. \"The window was broken.\"",
      glossary: [
        { en: "active voice", vi: "", note: "the subject of the sentence performs the action of the verb" },
        { en: "passive voice", vi: "", note: "the subject of the sentence receives the action of the verb" },
        { en: "past participle", vi: "", note: "the verb form used with \"to be\" in passive sentences, e.g. chased, broken, written" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-mon-active-passive-voice-mc-1",
          prompt: "Which sentence is written in the passive voice?",
          options: ["The dog chased the ball.", "The ball was chased by the dog.", "The dog ran fast.", "The dog chases the ball every day."],
          correctIndex: 1,
          explanation: "The subject \"The ball\" receives the action, and the doer (\"the dog\") appears in a \"by ...\" phrase.",
        },
        {
          id: "w5-mon-active-passive-voice-mc-2",
          prompt: "Convert to passive voice: 'The chef cooked the meal.'",
          options: ["The meal cooked the chef.", "The meal was cooked by the chef.", "The chef was cooking the meal.", "Cooking the meal was done."],
          correctIndex: 1,
          explanation: "The object (\"the meal\") becomes the new subject, and the verb becomes \"was cooked by\".",
        },
        {
          id: "w5-mon-active-passive-voice-mc-3",
          prompt: "Convert to active voice: 'The trophy was lifted by the captain.'",
          options: ["The trophy lifted the captain.", "The captain lifted the trophy.", "The captain was lifted by the trophy.", "Lifting was done by the captain."],
          correctIndex: 1,
          explanation: "The doer (\"the captain\") becomes the subject, performing the action directly on \"the trophy\".",
        },
        {
          id: "w5-mon-active-passive-voice-mc-4",
          prompt: "Passive voice is the better choice in which situation?",
          options: [
            "When you want the writing to feel direct and punchy",
            "When the person who did the action is unknown or unimportant, e.g. 'The bridge was built in 1932.'",
            "Whenever you are writing a story",
            "Never — passive voice should always be avoided",
          ],
          correctIndex: 1,
          explanation: "Passive voice is genuinely useful when the doer is unknown, unimportant, or deliberately omitted.",
        },
      ],
      flashcards: [
        { id: "w5-mon-active-passive-voice-fc-1", front: "Active voice", back: "Subject performs the action: \"The dog chased the ball.\"" },
        { id: "w5-mon-active-passive-voice-fc-2", front: "Passive voice", back: "Subject receives the action: \"The ball was chased by the dog.\"" },
        { id: "w5-mon-active-passive-voice-fc-3", front: "How to spot passive voice", back: "Look for a form of \"to be\" + past participle, often followed by \"by ...\"." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 50,
      exerciseNumber: "Exercise 6A — Active & Passive Voice",
      description:
        "Identify the voice of each sentence, then convert sentences between active and passive voice.",
      items: [
        {
          id: "w5-mon-active-passive-voice-ta-1",
          prompt: "Is this sentence active or passive? 'The letter was written by Maya.' Explain how you know.",
          multiline: true,
          placeholder: "Voice: ...\nHow I know: ...",
        },
        {
          id: "w5-mon-active-passive-voice-ta-2",
          prompt: "Convert to passive voice: 'The gardener planted the roses.'",
          placeholder: "Type your passive sentence...",
        },
        {
          id: "w5-mon-active-passive-voice-ta-3",
          prompt: "Convert to active voice: 'The cake was baked by Grandma.'",
          placeholder: "Type your active sentence...",
        },
        {
          id: "w5-mon-active-passive-voice-ta-4",
          prompt: "Explain why a news headline like 'Suspect arrested overnight' might deliberately use passive voice.",
          multiline: true,
          placeholder: "Type your explanation...",
        },
      ],
    },
  },
  {
    id: "w5-tue-paragraph-transitions",
    week: 5,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-03",
    subject: "english",
    title: "Linking Paragraphs with Transition Words",
    learningIntentions: [
      "Recognise cohesive devices that connect one paragraph to the next.",
      "Select the right transition word for the relationship between two ideas (addition, contrast, cause, comparison).",
      "Rewrite a paragraph opening to avoid an abrupt, disconnected topic jump.",
    ],
    video: {
      title: "How to Transition Between Paragraphs and Sentences",
      videoUrlEn: "aTmCWLIA0K8",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Transition words are cohesive devices placed at the start (or inside) a paragraph to show how it relates to the one before it. \"Furthermore\" and \"In addition\" add a similar point. \"In contrast\" and \"However\" signal a change of direction. \"Consequently\" and \"As a result\" show cause and effect. \"Similarly\" and \"Likewise\" show a comparison. Without a transition, a new paragraph can feel like an abrupt, disconnected jump; with one, the reader can follow the writer's train of thought from paragraph to paragraph.",
      glossary: [
        { en: "cohesive device", vi: "", note: "a word or phrase that links ideas together across sentences or paragraphs" },
        { en: "transition word", vi: "", note: "a linking word placed between or at the start of paragraphs, e.g. furthermore, however, consequently" },
        { en: "abrupt topic jump", vi: "", note: "moving to a new idea with no linking word, which confuses the reader" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-tue-paragraph-transitions-mc-1",
          prompt: "Which transition word best introduces a paragraph that ADDS a similar point to the one before it?",
          options: ["In contrast,", "Furthermore,", "Consequently,", "Nevertheless,"],
          correctIndex: 1,
          explanation: "\"Furthermore,\" signals that another, similar point is being added.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-2",
          prompt: "Which transition word best introduces a paragraph that CONTRASTS with the one before it?",
          options: ["Similarly,", "In addition,", "In contrast,", "As a result,"],
          correctIndex: 2,
          explanation: "\"In contrast,\" signals that the new paragraph takes a different or opposing view.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-3",
          prompt: "Which transition word best shows a CAUSE-AND-EFFECT link between two paragraphs?",
          options: ["Consequently,", "Likewise,", "However,", "For instance,"],
          correctIndex: 0,
          explanation: "\"Consequently,\" shows that what follows happened as a result of the previous paragraph.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-4",
          prompt: "A student writes two paragraphs about similar animal habitats with no linking word between them. What is the best fix?",
          options: [
            "Leave it as is — paragraphs never need linking words",
            "Add a comparison transition like 'Similarly,' at the start of the second paragraph",
            "Delete the second paragraph entirely",
            "Join both paragraphs into one long sentence",
          ],
          correctIndex: 1,
          explanation: "A comparison transition such as \"Similarly,\" signals the relationship and avoids an abrupt topic jump.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-5",
          prompt: "Paragraph 1 discusses how regular exercise improves heart health. Which word best begins Paragraph 2 to introduce a COMPARISON to another health benefit?",
          options: ["However,", "Therefore,", "Alternatively,", "Likewise,"],
          correctIndex: 3,
          explanation: "\"Likewise,\" signals that the new paragraph makes a similar point. \"However,\" contrasts, \"Therefore,\" shows a result, and \"Alternatively,\" offers a different option.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-6",
          prompt: "Read this paragraph opening: \"Despite these incredible benefits, solar energy still faces major challenges.\" What relationship does this sentence establish with the previous paragraph?",
          options: ["It shows an addition.", "It shows a contrast.", "It shows a timeline or sequence.", "It shows an example."],
          correctIndex: 1,
          explanation: "\"Despite\" signals a change of direction: the previous paragraph praised the benefits, and this one turns to the challenges.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-7",
          prompt: "Paragraph A describes how a heavy storm knocked out the city's power lines. Which transition word best starts Paragraph B to explain why schools were closed the next day?",
          options: ["On the other hand,", "In conclusion,", "As a result,", "In the same way,"],
          correctIndex: 2,
          explanation: "Closing the schools was an effect of the power outage, so \"As a result,\" shows the cause-and-effect link.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-8",
          prompt: "A student wants to avoid an abrupt jump between a paragraph about ancient history and a new paragraph about modern technology. What is the best way to rewrite the opening sentence of the new paragraph?",
          options: ["\"Now I will talk about modern technology.\"", "\"While ancient tools were simple, modern technology has completely transformed our daily lives.\"", "\"Modern technology is very interesting to study.\"", "\"In addition, modern technology is used today.\""],
          correctIndex: 1,
          explanation: "This opening looks back at the previous paragraph (ancient tools) and forward to the new topic, so the reader moves smoothly between them. The other options announce the topic, ignore the link, or use \"In addition,\" where a contrast is needed.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-9",
          prompt: "Which of the following transition words is used to signal that a writer is ADDING more evidence to an argument?",
          options: ["Moreover,", "Conversely,", "Thus,", "Rather,"],
          correctIndex: 0,
          explanation: "\"Moreover,\" adds further support to the point already made. \"Conversely,\" contrasts, \"Thus,\" shows a result, and \"Rather,\" offers an alternative.",
        },
        {
          id: "w5-tue-paragraph-transitions-mc-10",
          prompt: "Why do we use cohesive devices (like transition words and phrases) between paragraphs?",
          options: ["To make the essay look longer", "To change the font style", "To guide the reader smoothly from one big idea to the next", "To prove we know complex vocabulary"],
          correctIndex: 2,
          explanation: "Cohesive devices show how ideas connect, so the reader can follow the writer's train of thought from paragraph to paragraph.",
        },
      ],
      flashcards: [
        { id: "w5-tue-paragraph-transitions-fc-1", front: "Addition transition", back: "\"Furthermore,\" / \"In addition,\"" },
        { id: "w5-tue-paragraph-transitions-fc-2", front: "Contrast transition", back: "\"In contrast,\" / \"However,\"" },
        { id: "w5-tue-paragraph-transitions-fc-3", front: "Cause-and-effect transition", back: "\"Consequently,\" / \"As a result,\"" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 52,
      exerciseNumber: "Exercise 6B — Linking Paragraphs",
      description:
        "Choose the correct transition word for each paragraph relationship, and rewrite abrupt paragraph openings so they connect smoothly to what came before.",
      items: [
        {
          id: "w5-tue-paragraph-transitions-ta-1",
          prompt: "Paragraph 1 describes the benefits of recycling. Paragraph 2 describes the benefits of composting. Write a transition sentence to open paragraph 2.",
          multiline: true,
          placeholder: "Type your transition sentence...",
        },
        {
          id: "w5-tue-paragraph-transitions-ta-2",
          prompt: "Paragraph 1 argues that school days should start later. Paragraph 2 argues the opposite. Write a transition sentence to open paragraph 2.",
          multiline: true,
          placeholder: "Type your transition sentence...",
        },
        {
          id: "w5-tue-paragraph-transitions-ta-3",
          prompt: "Rewrite this abrupt paragraph opening using a cause-and-effect transition: 'It rained all week. The river flooded the fields.'",
          multiline: true,
          placeholder: "Type your rewritten opening...",
        },
        {
          id: "w5-tue-paragraph-transitions-ta-4",
          prompt: "Explain, in your own words, why a paragraph with no transition word can confuse a reader.",
          multiline: true,
          placeholder: "Type your explanation...",
        },
      ],
    },
  },
  {
    id: "w5-wed-fill-digits",
    week: 5,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-04",
    subject: "maths",
    moduleId: "divisibility",
    title: "Fill-in-the-Digit Problems",
    titleVi: "Bài toán điền chữ số",
    learningIntentions: [
      "Find missing digits so a number satisfies a divisibility rule.",
      "Combine multiple divisibility rules to narrow the possibilities.",
    ],
    learningIntentionsVi: [
      "Tìm chữ số còn thiếu để số thỏa mãn dấu hiệu chia hết.",
      "Kết hợp nhiều dấu hiệu chia hết để thu hẹp khả năng.",
    ],
    video: weekVideo(5, "Fill-in-the-Digit Divisibility Problems", "Bài toán điền chữ số chia hết", 11),
    visualModel: {
      description:
        "To find a missing digit, apply the rule as an equation. Example: $\\overline{3x}$ divisible by 3 means $3 + x \\vdots 3$, so $x \\in \\{0, 3, 6, 9\\}$.",
      descriptionVi:
        "Để tìm chữ số còn thiếu, áp dụng quy tắc như một phương trình. Ví dụ: $\\overline{3x}$ chia hết cho 3 nghĩa là $3 + x \\vdots 3$, nên $x \\in \\{0, 3, 6, 9\\}$.",
      glossary: [
        { en: "missing digit", vi: "chữ số còn thiếu", note: "the unknown digit to be found" },
        { en: "overline notation", vi: "ký hiệu gạch ngang", note: "$\\overline{3x}$ means the two-digit number with tens digit 3 and ones digit x" },
        { en: "narrow down", vi: "thu hẹp", note: "reduce the list of possible answers" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-wed-mc-1",
          prompt: "Find $x$ so that $\\overline{4x}$ is divisible by 3.",
          promptVi: "Tìm $x$ để $\\overline{4x}$ chia hết cho 3.",
          options: ["$x = 2$", "$x = 3$", "$x = 5$", "$x = 7$"],
          correctIndex: 0,
          explanation: "$4 + x \\vdots 3$ gives $x \\in \\{2, 5, 8\\}$; only $x = 2$ is listed.",
          explanationVi: "$4 + x \\vdots 3$ cho $x \\in \\{2, 5, 8\\}$; chỉ có $x = 2$ trong đáp án.",
        },
        {
          id: "w5-wed-mc-2",
          prompt: "Find $x$ so that $\\overline{5x2}$ is divisible by 9.",
          promptVi: "Tìm $x$ để $\\overline{5x2}$ chia hết cho 9.",
          options: ["$x = 1$", "$x = 2$", "$x = 3$", "$x = 4$"],
          correctIndex: 1,
          explanation: "$5 + x + 2 = 7 + x \\vdots 9$ gives $x = 2$.",
          explanationVi: "$5 + x + 2 = 7 + x \\vdots 9$ cho $x = 2$.",
        },
        {
          id: "w5-wed-mc-3",
          prompt: "Find $x$ so that $\\overline{7x}$ is divisible by both 2 and 5.",
          promptVi: "Tìm $x$ để $\\overline{7x}$ chia hết cho cả 2 và 5.",
          options: ["$x = 0$", "$x = 2$", "$x = 5$", "$x = 8$"], 
          correctIndex: 0,
          explanation: "Divisible by both 2 and 5 means the last digit is 0, so $x = 0$.",
          explanationVi: "Chia hết cho cả 2 và 5 nghĩa là chữ số tận cùng là 0, nên $x = 0$.",
        },
      ],
      flashcards: [
        { id: "w5-wed-fc-1", front: "$\\overline{3x} \\vdots 3$", frontVi: "$\\overline{3x} \\vdots 3$", back: "$x \\in \\{0, 3, 6, 9\\}$", backVi: "$x \\in \\{0, 3, 6, 9\\}$" },
        { id: "w5-wed-fc-2", front: "$\\overline{4x} \\vdots 5$", frontVi: "$\\overline{4x} \\vdots 5$", back: "$x \\in \\{0, 5\\}$", backVi: "$x \\in \\{0, 5\\}$" },
        { id: "w5-wed-fc-3", front: "$\\overline{2x4} \\vdots 9$", frontVi: "$\\overline{2x4} \\vdots 9$", back: "$x = 3$", backVi: "$x = 3$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(5, 2, "Find the missing digit(s) so each number satisfies the given divisibility rule.", "Tìm chữ số còn thiếu để mỗi số thỏa mãn dấu hiệu chia hết cho trước.", [
      {
        id: "w5-wed-fill-digits-ta-1",
        prompt: "Find all values of $x$ so that $\\overline{2x}$ is divisible by $3$.",
        promptVi: "Tìm tất cả giá trị $x$ để $\\overline{2x}$ chia hết cho $3$.",
        multiline: true,
        sampleAnswer: "Hint: Set up the digit-sum condition $2 + x \\vdots 3$ and find every digit that works. Answer: $x \\in \\{1, 4, 7\\}$, since $2+x$ must be a multiple of 3.",
      },
      {
        id: "w5-wed-fill-digits-ta-2",
        prompt: "Find $x$ so that $\\overline{6x3}$ is divisible by $9$.",
        promptVi: "Tìm $x$ để $\\overline{6x3}$ chia hết cho $9$.",
        multiline: true,
        sampleAnswer: "Hint: Set up $6 + x + 3 \\vdots 9$. Answer: $x = 0$ or $x = 9$, since $9 + x$ must be a multiple of 9.",
      },
      {
        id: "w5-wed-fill-digits-ta-3",
        prompt: "Find $x$ so that $\\overline{12x}$ is divisible by both $2$ and $5$.",
        promptVi: "Tìm $x$ để $\\overline{12x}$ chia hết cho cả $2$ và $5$.",
        multiline: true,
        sampleAnswer: "Hint: A number divisible by both 2 and 5 must end in a single specific digit. Answer: $x = 0$, since the last digit must be $0$ to satisfy both rules at once.",
      },
      {
        id: "w5-wed-fill-digits-ta-4",
        prompt: "Find all values of $x$ so that $\\overline{7x2}$ is divisible by $3$.",
        promptVi: "Tìm tất cả giá trị $x$ để $\\overline{7x2}$ chia hết cho $3$.",
        multiline: true,
        sampleAnswer: "Hint: Set up $7 + x + 2 \\vdots 3$. Answer: $x \\in \\{0, 3, 6, 9\\}$, since $9+x$ must be a multiple of 3.",
      },
    ]),
  },
  {
    id: "w5-thu-div-rule-application",
    week: 5,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-05",
    subject: "maths",
    moduleId: "divisibility",
    title: "Applying Divisibility Rules to Real Problems",
    titleVi: "Ứng dụng dấu hiệu chia hết vào bài toán thực tế",
    learningIntentions: [
      "Choose the right divisibility rule for a given problem.",
      "Combine rules to solve multi-step real-world problems.",
    ],
    learningIntentionsVi: [
      "Chọn dấu hiệu chia hết phù hợp cho mỗi bài toán.",
      "Kết hợp các dấu hiệu để giải bài toán thực tế nhiều bước.",
    ],
    // English video: Khan Academy (verified 2026-11-09: official channel, 6:33, embeddable, family-safe).
    video: {
      ...weekVideo(5, "Applying Divisibility Rules", "Ứng dụng dấu hiệu chia hết", 7),
      title: "Divisibility tests for 2, 3, 4, 5, 6, 9, 10 | Khan Academy",
      videoUrlEn: "Df9h5t64NlQ",
    },
    visualModel: {
      description:
        "Quick reference: 2 → last digit even; 5 → last digit 0 or 5; 3 → digit sum $\\vdots 3$; 9 → digit sum $\\vdots 9$.",
      descriptionVi:
        "Tra cứu nhanh: 2 → chữ số tận cùng chẵn; 5 → chữ số tận cùng 0 hoặc 5; 3 → tổng chữ số $\\vdots 3$; 9 → tổng chữ số $\\vdots 9$.",
      glossary: [
        { en: "apply", vi: "áp dụng", note: "use a rule to solve a problem" },
        { en: "combine", vi: "kết hợp", note: "use more than one rule together" },
        { en: "real-world", vi: "thực tế", note: "based on a real situation" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-thu-mc-1",
          prompt: "A number is divisible by 2 and 3. Is it necessarily divisible by 6?",
          promptVi: "Một số chia hết cho 2 và 3. Nó có chắc chia hết cho 6 không?",
          options: ["Yes", "No", "Only if it is even", "Only if it is odd"],
          correctIndex: 0,
          explanation: "2 and 3 are coprime, so divisibility by both implies divisibility by 6.",
          explanationVi: "2 và 3 nguyên tố cùng nhau, nên chia hết cho cả hai thì chia hết cho 6.",
        },
        {
          id: "w5-thu-mc-2",
          prompt: "Which number is divisible by 3, 5, and 9?",
          promptVi: "Số nào chia hết cho 3, 5 và 9?",
          options: ["$45$", "$50$", "$63$", "$75$"],
          correctIndex: 0,
          explanation: "45 ends in 5 (÷5) and has digit sum 9 (÷3 and ÷9).",
          explanationVi: "45 tận cùng là 5 (÷5) và tổng chữ số 9 (÷3 và ÷9).",
        },
        {
          id: "w5-thu-mc-3",
          prompt: "A number ends in 0. Which rules does it satisfy?",
          promptVi: "Một số tận cùng là 0. Nó thỏa mãn những dấu hiệu nào?",
          options: ["Only 2", "Only 5", "Both 2 and 5", "Neither"],
          correctIndex: 2,
          explanation: "Ending in 0 satisfies both the rule for 2 and the rule for 5.",
          explanationVi: "Tận cùng là 0 thỏa mãn cả dấu hiệu chia hết cho 2 và cho 5.",
        },
      ],
      flashcards: [
        { id: "w5-thu-fc-1", front: "Divisible by 6", frontVi: "Chia hết cho 6", back: "Divisible by both 2 and 3", backVi: "Chia hết cho cả 2 và 3" },
        { id: "w5-thu-fc-2", front: "Divisible by 15", frontVi: "Chia hết cho 15", back: "Divisible by both 3 and 5", backVi: "Chia hết cho cả 3 và 5" },
        { id: "w5-thu-fc-3", front: "Divisible by 45", frontVi: "Chia hết cho 45", back: "Divisible by both 5 and 9", backVi: "Chia hết cho cả 5 và 9" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(5, 3, "Apply and combine divisibility rules to solve real-world problems.", "Áp dụng và kết hợp dấu hiệu chia hết để giải bài toán thực tế.", [
      {
        id: "w5-thu-div-rule-application-ta-1",
        prompt: "Is $90$ divisible by $6$? Justify using the rules for $2$ and $3$.",
        promptVi: "$90$ có chia hết cho $6$ không? Giải thích bằng dấu hiệu chia hết cho $2$ và $3$.",
        multiline: true,
        sampleAnswer: "Hint: A number divisible by 6 must be divisible by both 2 and 3. Answer: Yes, since $90$ is even (÷2) and its digit sum $9$ is divisible by $3$.",
      },
      {
        id: "w5-thu-div-rule-application-ta-2",
        prompt: "Is $153$ divisible by $15$? Justify using the rules for $3$ and $5$.",
        promptVi: "$153$ có chia hết cho $15$ không? Giải thích bằng dấu hiệu chia hết cho $3$ và $5$.",
        multiline: true,
        sampleAnswer: "Hint: A number divisible by 15 must be divisible by both 3 and 5. Answer: No, since $153$ does not end in $0$ or $5$, so it fails the rule for $5$.",
      },
      {
        id: "w5-thu-div-rule-application-ta-3",
        prompt: "Find a number less than $100$ that is divisible by both $3$ and $5$.",
        promptVi: "Tìm một số nhỏ hơn $100$ chia hết cho cả $3$ và $5$.",
        multiline: true,
        sampleAnswer: "Hint: Such a number must end in 0 or 5 AND have a digit sum divisible by 3. Answer: For example $60$: ends in $0$ (÷5) and digit sum $6$ (÷3).",
      },
      {
        id: "w5-thu-div-rule-application-ta-4",
        prompt: "Is $144$ divisible by both $9$ and $2$? What can you conclude about its divisibility by $18$?",
        promptVi: "$144$ có chia hết cho cả $9$ và $2$ không? Từ đó kết luận gì về chia hết cho $18$?",
        multiline: true,
        sampleAnswer: "Hint: If a number is divisible by two coprime numbers, it is divisible by their product. Answer: Yes to both ($1+4+4=9$ and it's even), so $144$ is also divisible by $18 = 2 \\times 9$.",
      },
    ]),
  },
  {
    id: "w5-fri-loop-accumulator",
    week: 5,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-06",
    subject: "stem",
    title: "For-Loops Over Lists & the Accumulator Pattern",
    titleVi: "Vòng lặp For trên danh sách & Mẫu tích lũy",
    learningIntentions: [
      "Use a `for item in a_list:` loop to visit every element of a list in order.",
      "Explain what an accumulator variable is and why it must be initialised before the loop.",
      "Trace a running-total accumulator loop by hand and predict its final value.",
    ],
    learningIntentionsVi: [
      "Dùng vòng lặp `for item in a_list:` để duyệt qua từng phần tử của danh sách theo thứ tự.",
      "Giải thích biến tích lũy là gì và vì sao phải khởi tạo nó trước vòng lặp.",
      "Theo dõi bằng tay một vòng lặp tích lũy tổng chạy và dự đoán giá trị cuối cùng.",
    ],
    video: {
      title: "List iteration | Intro to CS - Python | Khan Academy",
      videoUrlEn: "jNjRP0tVY5s",
      videoUrlVi: "",
      durationMinutes: 5,
    },
    media: [
      {
        language: "en",
        platform: "Khan Academy (YouTube)",
        title: "List iteration | Intro to CS - Python | Khan Academy",
        url: "https://www.youtube.com/watch?v=jNjRP0tVY5s",
        searchQuery: "List iteration | Intro to CS - Python | Khan Academy",
        timestampRange: "02:50 - 03:47",
        verified: true,
        visualFocus: "Iterating by element with a for-each loop (`for item in a_list:`); earlier chapters show the same list walked with a while loop and range().",
      },
      {
        language: "en",
        platform: "Khan Academy (YouTube)",
        title: "Program design: screen time | Intro to CS - Python | Khan Academy",
        url: "https://www.youtube.com/watch?v=_MsHKS96o3k",
        searchQuery: "Program design: screen time | Intro to CS - Python | Khan Academy",
        timestampRange: "00:58 - 01:53",
        verified: true,
        visualFocus: "\"count minutes function\" chapter: loops over a list of app sessions, adding each one's minutes onto a running total.",
      },
    ],
    externalResources: [
      {
        label: "Watch next: Program design: screen time (Khan Academy, 5:41)",
        url: "https://www.youtube.com/watch?v=_MsHKS96o3k",
        description: "A real accumulator: adds up minutes of screen time from a list. The \"count minutes function\" part (0:58–1:53) is the key bit.",
      },
    ],
    visualModel: {
      interactive: { kind: "loop-tracer" },
      description:
        "A `for` loop over a list visits each item one at a time, in order: `for item in a_list:` binds `item` to the first element, runs the body, then moves to the next element, until the list is exhausted. An accumulator is a variable created BEFORE the loop (e.g. `total = 0`) that is updated INSIDE the loop body to build up a result, e.g. `total = total + n` adds each `n` onto the running total.",
      descriptionVi:
        "Vòng lặp `for` trên một danh sách duyệt qua từng phần tử một, theo thứ tự: `for item in a_list:` gán `item` cho phần tử đầu tiên, chạy thân vòng lặp, rồi chuyển sang phần tử tiếp theo, cho đến khi hết danh sách. Biến tích lũy là một biến được tạo TRƯỚC vòng lặp (ví dụ `total = 0`) và được cập nhật BÊN TRONG thân vòng lặp để xây dựng dần kết quả, ví dụ `total = total + n` cộng dồn từng `n` vào tổng chạy.",
      glossary: [
        { en: "for-loop", vi: "vòng lặp for", note: "`for item in a_list:` repeats a block once per element of a_list" },
        { en: "accumulator", vi: "biến tích lũy", note: "a variable initialised before a loop and updated inside it to build up a result" },
        { en: "running total", vi: "tổng chạy", note: "the accumulated sum so far, updated on every iteration" },
        { en: "initialise", vi: "khởi tạo", note: "set a variable's starting value before a loop begins" },
        { en: "iterate", vi: "duyệt", note: "visit each element of a list in turn" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-fri-mc-1",
          prompt: "What does `for item in a_list:` do?",
          promptVi: "`for item in a_list:` làm gì?",
          options: [
            "Runs the body once, using the whole list as `item`",
            "Runs the body once for each element of `a_list`, binding `item` to that element",
            "Deletes every element of `a_list`",
            "Runs the body a fixed number of times, ignoring `a_list`",
          ],
          correctIndex: 1,
          explanation: "A `for item in a_list:` loop runs its body once per element, with `item` taking each value in turn.",
          explanationVi: "Vòng lặp `for item in a_list:` chạy thân lệnh một lần cho mỗi phần tử, với `item` lần lượt nhận từng giá trị.",
        },
        {
          id: "w5-fri-mc-2",
          prompt: "Why must `total = 0` be written BEFORE the loop in the accumulator pattern?",
          promptVi: "Vì sao `total = 0` phải được viết TRƯỚC vòng lặp trong mẫu tích lũy?",
          options: [
            "So the loop knows how many times to run",
            "So `total` already exists with a starting value before the loop tries to update it",
            "It does not matter where it is written",
            "Because Python requires all variables at the top of the file",
          ],
          correctIndex: 1,
          explanation: "The accumulator needs a starting value before the loop body first tries to update it with `total = total + n`.",
          explanationVi: "Biến tích lũy cần có giá trị khởi đầu trước khi thân vòng lặp lần đầu cập nhật nó bằng `total = total + n`.",
        },
        {
          id: "w5-fri-mc-3",
          prompt: "Trace: `total = 0`, then `for n in [2, 4, 6]: total = total + n`. What is the final value of `total`?",
          promptVi: "Theo dõi: `total = 0`, rồi `for n in [2, 4, 6]: total = total + n`. Giá trị cuối cùng của `total` là bao nhiêu?",
          options: ["$6$", "$12$", "$2$", "$0$"],
          correctIndex: 1,
          explanation: "$0+2=2$, then $2+4=6$, then $6+6=12$, so the final total is $12$.",
          explanationVi: "$0+2=2$, rồi $2+4=6$, rồi $6+6=12$, nên tổng cuối cùng là $12$.",
        },
      ],
      flashcards: [
        { id: "w5-fri-fc-1", front: "`for item in a_list:`", frontVi: "`for item in a_list:`", back: "Runs the body once per element of a_list.", backVi: "Chạy thân lệnh một lần cho mỗi phần tử của a_list." },
        { id: "w5-fri-fc-2", front: "Accumulator pattern", frontVi: "Mẫu tích lũy", back: "Initialise a variable before the loop, then update it inside the loop.", backVi: "Khởi tạo một biến trước vòng lặp, rồi cập nhật nó bên trong vòng lặp." },
        { id: "w5-fri-fc-3", front: "`total = total + n`", frontVi: "`total = total + n`", back: "Adds n onto the running total stored in total.", backVi: "Cộng n vào tổng chạy được lưu trong total." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description:
        "Practise for-loops and accumulators on real Python sites. Do at least two of the four below — start with number 1.",
      descriptionVi:
        "Luyện tập vòng lặp for và biến tích lũy trên các trang Python thật. Làm ít nhất hai trong bốn trang dưới đây — bắt đầu với số 1.",
      items: [],
      onlineLinks: [
        {
          name: "W3Schools — Python For Loops exercises",
          url: "https://www.w3schools.com/python/exercise.asp?x=xrcise_for_loops1",
          task: "Do all 5 For Loops exercises (click \"Submit Answer\" on each, then \"Next\"). Stuck? Read the first two examples on the Python For Loops page first. You don't need the \"Sign in\" button.",
          taskVi: "Làm cả 5 bài tập For Loops (bấm \"Submit Answer\" ở mỗi bài, rồi \"Next\"). Bí thì đọc hai ví dụ đầu trên trang Python For Loops trước. Không cần bấm \"Sign in\".",
          minutes: 15,
          noLogin: true,
          note: "Shows ads — don't click them.",
          noteVi: "Có quảng cáo — đừng bấm vào.",
        },
        {
          name: "futurecoder — Introducing Lists",
          url: "https://futurecoder.io/course/#IntroducingLists",
          task: "Work through the \"Introducing Lists\" page: type each piece of code and press Run. It builds `total = 0` and then adds each number — exactly like today's Loop Tracer.",
          taskVi: "Làm hết trang \"Introducing Lists\": gõ từng đoạn mã rồi bấm Run. Trang này tạo `total = 0` rồi cộng dồn từng số — giống hệt Trình Theo Dõi Vòng Lặp hôm nay.",
          minutes: 15,
          noLogin: true,
          note: "Progress is only saved in this browser unless you make an account — you don't need one.",
          noteVi: "Tiến độ chỉ lưu trên trình duyệt này nếu không tạo tài khoản — em không cần tài khoản.",
        },
        {
          name: "Python Tutor — see your own loop run",
          url: "https://pythontutor.com/visualize.html#mode=edit",
          task: "Type the sum loop (`total = 0`, then `for n in [3, 5, 7]:` with `total = total + n` inside, then `print(total)`), click \"Visualize Execution\" and press Next to watch total grow. Then delete `total = 0` and run it again to see the NameError.",
          taskVi: "Gõ vòng lặp tính tổng (`total = 0`, rồi `for n in [3, 5, 7]:` với `total = total + n` bên trong, rồi `print(total)`), bấm \"Visualize Execution\" và bấm Next để xem total tăng dần. Sau đó xoá `total = 0` và chạy lại để thấy lỗi NameError.",
          minutes: 10,
          noLogin: true,
          note: "Shows ads — don't click them.",
          noteVi: "Có quảng cáo — đừng bấm vào.",
        },
        {
          name: "Practice Python — Exercise 3: List Less Than Ten",
          url: "https://www.practicepython.org/exercise/2014/02/15/03-list-less-than-ten.html",
          task: "Write a for-loop that prints every number in the list that is less than 5. Bonus: add a `count = 0` accumulator and print how many there were. Test your code in Python Tutor.",
          taskVi: "Viết một vòng lặp for in ra mọi số trong danh sách nhỏ hơn 5. Thêm: dùng biến tích lũy `count = 0` và in ra có bao nhiêu số như vậy. Chạy thử mã trong Python Tutor.",
          minutes: 15,
          noLogin: true,
          note: "Shows ads and a comments section — skip both.",
          noteVi: "Có quảng cáo và phần bình luận — bỏ qua cả hai.",
        },
      ],
    },
  },

  {
    id: "w5-sat-precision-and-voice",
    week: 5,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-07",
    subject: "english",
    title: "Precision, Voice & Conciseness",
    learningIntentions: ["Distinguish active voice from passive voice.", "Rewrite wordy, passive sentences into punchy, active ones.", "Correct subject-verb agreement errors with collective and compound subjects."],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    // No Visual Model card for this lesson: it is worksheet-based (see practice.printables).
    media: [
      {
        language: "en",
        platform: "Khan Academy (YouTube)",
        title: "Subject-verb agreement | Syntax | Khan Academy",
        url: "https://www.youtube.com/watch?v=4fMipjAnlRk",
        searchQuery: "Subject-verb agreement | Syntax | Khan Academy",
        timestampRange: "00:00 - 04:53",
        verified: true,
        visualFocus: "Singular and plural subjects, and indefinite pronouns. It does NOT cover collective or compound subjects: use the Key ideas box on the worksheet for those.",
        verification: "Verified 2026-11-09: official Khan Academy YouTube upload (title and channel match), 4:53 long, embeddable, marked family-safe. No chapters, so only the full range is given. Its description links the Khan practice page https://www.khanacademy.org/humanities/grammar/syntax-conventions-of-standard-english/subject-verb-agreement-and-pronoun-antecedent-agreement/e/subject-verb-agreement (not opened: khanacademy.org blocks automated fetches).",
      },
      {
        language: "en",
        platform: "Khan Academy (YouTube)",
        title: "Introduction to agreement | The parts of speech | Grammar | Khan Academy",
        url: "https://www.youtube.com/watch?v=KEdI0-xIUFc",
        searchQuery: "Introduction to agreement | The parts of speech | Khan Academy",
        timestampRange: "00:00 - 03:33",
        verified: true,
        visualFocus: "A short warm-up: what it means for a subject and its verb to \"agree\".",
        verification: "Verified 2026-11-09: official Khan Academy YouTube upload, 3:33 long (YouTube reports 213-214 s), embeddable, marked family-safe. No chapters. Its description links https://www.khanacademy.org/humanities/grammar/parts-of-speech-the-verb/introduction-to-verbs/v/introduction-to-agreement-verbs-the-parts-of-speech (not opened: khanacademy.org blocks automated fetches).",
      },
      {
        language: "en",
        platform: "Oak National Academy (UK)",
        title: "Identifying the active and passive voice",
        url: "https://www.thenational.academy/pupils/lessons/identifying-the-active-and-passive-voice/video",
        searchQuery: "Oak National Academy Identifying the active and passive voice",
        timestampRange: "00:00 - 26:22",
        verified: true,
        visualFocus: "A full lesson with an Oak teacher: find the subject, object and verb, then decide whether each sentence is active or passive. Pause and answer when the teacher asks.",
        verification: "Verified 2026-11-09 in a browser: pupil video page loads and plays with no login (Mux player, duration 26:22); transcript opens with the lesson goal of identifying active vs passive sentences. UK Year 6 (KS2) lesson, roughly NZ Year 7 age. Not Khan Academy: no Khan active/passive voice video was found (YouTube search of Khan's channel and a khanacademy.org web search). Classroom Secrets Kids needs a login; no BBC Bitesize video was found.",
      },
    ],
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-sat-precision-and-voice-mc-1",
          prompt: "Which sentence is written in the active voice?",
          options: ["The cake was eaten by Maya.", "Maya ate the cake.", "The cake had been eaten.", "Eating was done by Maya."],
          correctIndex: 1,
          explanation: "The subject (\"Maya\") performs the action directly.",
        },
        {
          id: "w5-sat-precision-and-voice-mc-2",
          prompt: "Which is the more concise, active rewrite of 'The decision was made by the committee'?",
          options: ["A decision was made.", "The committee made the decision.", "The decision was being made.", "It was decided by them."],
          correctIndex: 1,
          explanation: "The committee (the subject) now performs the action directly.",
        },
        {
          id: "w5-sat-precision-and-voice-mc-3",
          prompt: "Which sentence has correct subject-verb agreement?",
          options: ["The team are playing well.", "The team is playing well.", "The team be playing well.", "The team playing well."],
          correctIndex: 1,
          explanation: "\"Team\" is a collective noun treated as singular, so it takes \"is\".",
        },
        {
          id: "w5-sat-precision-and-voice-mc-4",
          prompt: "Which sentence has correct subject-verb agreement?",
          options: ["Steve and Maya is going to the match.", "Steve and Maya goes to the match.", "Steve and Maya are going to the match.", "Steve and Maya be going to the match."],
          correctIndex: 2,
          explanation: "A compound subject joined by \"and\" takes a plural verb.",
        },
      ],
      flashcards: [
        { id: "w5-sat-precision-and-voice-fc-1", front: "Active voice", back: "Subject performs the action: \"Maya ate the cake.\"" },
        { id: "w5-sat-precision-and-voice-fc-2", front: "\"The team\" + verb", back: "is (singular collective noun)" },
        { id: "w5-sat-precision-and-voice-fc-3", front: "\"Steve and Maya\" + verb", back: "are (compound subject)" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      description: "",
      items: [],
      printables: [
        {
          title: "Student worksheet (A4, 2 pages)",
          href: "/worksheets/week5/saturday/Week5_Saturday_Active_Voice_Worksheet_A4.pdf",
          linkText: "Download student worksheet (PDF, A4, 2 pages)",
          pages: 2,
          fileSizeKb: 53,
          audience: "student",
          printable: true,
          summary: "30 marks · About 30-40 minutes · NZC English Level 4 (Years 7-8)",
          contents: [
            "Part A: Active or passive? (6 marks)",
            "Part B: Make it active (6 marks)",
            "Part C: Cut the clutter (5 marks)",
            "Part D: Make the verb agree (8 marks)",
            "Part E: Edit the paragraph (5 marks)",
          ],
        },
        {
          title: "Answer key (teacher)",
          href: "/worksheets/week5/saturday/Week5_Saturday_Answer_Key_A4.pdf",
          linkText: "Download teacher answer key (PDF, A4, 1 page)",
          pages: 1,
          fileSizeKb: 37,
          audience: "teacher",
        },
      ],
    },
  },

  {
    id: "w5-sun-review",
    week: 5,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-08",
    subject: "maths",
    moduleId: "divisibility",
    title: "Divisibility Rules Review & Challenge",
    titleVi: "Ôn tập & bài toán nâng cao về dấu hiệu chia hết",
    learningIntentions: [
      "Consolidate all divisibility rules for 2, 3, 5, and 9.",
      "Solve challenge problems that combine several rules.",
    ],
    learningIntentionsVi: [
      "Củng cố tất cả dấu hiệu chia hết cho 2, 3, 5 và 9.",
      "Giải bài toán nâng cao kết hợp nhiều dấu hiệu.",
    ],
    // English video: Khan Academy (verified 2026-11-09: official channel, 7:55, embeddable, family-safe).
    video: {
      ...weekVideo(5, "Divisibility Rules Review", "Ôn tập dấu hiệu chia hết", 8),
      title: "Common divisibility examples | Khan Academy",
      videoUrlEn: "zWcfVC-oCNw",
    },
    visualModel: {
      description:
        "Week 5 summary: 2 → last digit even; 5 → last digit 0 or 5; 3 → digit sum $\\vdots 3$; 9 → digit sum $\\vdots 9$; combine rules for 6, 15, 45.",
      descriptionVi:
        "Tóm tắt Tuần 5: 2 → chữ số tận cùng chẵn; 5 → chữ số tận cùng 0 hoặc 5; 3 → tổng chữ số $\\vdots 3$; 9 → tổng chữ số $\\vdots 9$; kết hợp cho 6, 15, 45.",
      glossary: [
        { en: "review", vi: "ôn tập", note: "revisiting the week's rules" },
        { en: "challenge", vi: "bài nâng cao", note: "a harder problem combining rules" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-sun-mc-1",
          prompt: "Which number is divisible by 9?",
          promptVi: "Số nào chia hết cho 9?",
          options: ["$123$", "$234$", "$345$", "$456$"],
          correctIndex: 1,
          explanation: "$2+3+4=9$, so 234 is divisible by 9.",
          explanationVi: "$2+3+4=9$, nên 234 chia hết cho 9.",
        },
        {
          id: "w5-sun-mc-2",
          prompt: "Find $x$ so that $\\overline{1x5}$ is divisible by 3.",
          promptVi: "Tìm $x$ để $\\overline{1x5}$ chia hết cho 3.",
          options: ["$x = 0$", "$x = 1$", "$x = 2$", "$x = 4$"],
          correctIndex: 0,
          explanation: "$1 + x + 5 = 6 + x \\vdots 3$ gives $x \\in \\{0, 3, 6, 9\\}$; only $x = 0$ is listed.",
          explanationVi: "$1 + x + 5 = 6 + x \\vdots 3$ cho $x \\in \\{0, 3, 6, 9\\}$; chỉ có $x = 0$ trong đáp án.",
        },
        {
          id: "w5-sun-mc-3",
          prompt: "Which number is divisible by 2, 3, and 5?",
          promptVi: "Số nào chia hết cho 2, 3 và 5?",
          options: ["$30$", "$45$", "$50$", "$63$"],
          correctIndex: 0,
          explanation: "30 ends in 0 (÷2, ÷5) and has digit sum 3 (÷3).",
          explanationVi: "30 tận cùng là 0 (÷2, ÷5) và tổng chữ số 3 (÷3).",
        },
      ],
      flashcards: [
        { id: "w5-sun-fc-1", front: "Divisible by 2", frontVi: "Chia hết cho 2", back: "Last digit even", backVi: "Chữ số tận cùng chẵn" },
        { id: "w5-sun-fc-2", front: "Divisible by 5", frontVi: "Chia hết cho 5", back: "Last digit 0 or 5", backVi: "Chữ số tận cùng 0 hoặc 5" },
        { id: "w5-sun-fc-3", front: "Divisible by 9", frontVi: "Chia hết cho 9", back: "Digit sum is a multiple of 9", backVi: "Tổng chữ số là bội của 9" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(5, 4, "Mixed divisibility review and challenge problems.", "Ôn tập dấu hiệu chia hết tổng hợp và bài toán nâng cao.", [
      {
        id: "w5-sun-div-rules-review-ta-1",
        prompt: "Which of $81, 92, 108$ is divisible by $9$? Show your check.",
        promptVi: "Trong $81, 92, 108$, số nào chia hết cho $9$? Trình bày cách kiểm tra.",
        multiline: true,
        sampleAnswer: "Hint: Add the digits of each number and compare to a multiple of 9. Answer: $81$ (digit sum $9$) and $108$ (digit sum $9$) are both divisible by $9$; $92$ is not.",
      },
      {
        id: "w5-sun-div-rules-review-ta-2",
        prompt: "Find all values of $x$ so that $\\overline{4x8}$ is divisible by $3$.",
        promptVi: "Tìm tất cả giá trị $x$ để $\\overline{4x8}$ chia hết cho $3$.",
        multiline: true,
        sampleAnswer: "Hint: Set up $4 + x + 8 \\vdots 3$. Answer: $x \\in \\{0, 3, 6, 9\\}$, since $12+x$ must be a multiple of 3.",
      },
      {
        id: "w5-sun-div-rules-review-ta-3",
        prompt: "Is $630$ divisible by $2$, $3$, $5$, and $9$ all at once? Check each rule.",
        promptVi: "$630$ có chia hết cho cả $2$, $3$, $5$ và $9$ không? Kiểm tra từng dấu hiệu.",
        multiline: true,
        sampleAnswer: "Hint: Check the last digit for 2 and 5, and the digit sum for 3 and 9. Answer: Yes to all four: it ends in $0$ (÷2, ÷5) and its digit sum $9$ is divisible by both $3$ and $9$.",
      },
      {
        id: "w5-sun-div-rules-review-ta-4",
        prompt: "Give an example of a number between $50$ and $100$ that is divisible by both $2$ and $9$.",
        promptVi: "Cho ví dụ về một số từ $50$ đến $100$ chia hết cho cả $2$ và $9$.",
        multiline: true,
        sampleAnswer: "Hint: Look for an even number whose digit sum is a multiple of 9. Answer: For example $54$: even, and $5+4=9$.",
      },
    ]),
  },
];

const WEEK6_LESSONS: Lesson[] = [
  {
    id: "w6-mon-verb-tense-consistency",
    week: 6,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-09",
    subject: "english",
    title: "Verb Tense Consistency",
    learningIntentions: [
      "Identify the tense of a verb (past, present, or future) within a sentence or passage.",
      "Spot an unintended shift in verb tense within a passage.",
      "Rewrite a passage so that verb tense stays consistent throughout.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Verb tense tells us when an action happens: past (\"walked\"), present (\"walks\"), or future (\"will walk\"). A tense shift happens when a passage switches tense without the time frame actually changing, e.g. \"She walked to the shop and buys some milk\" mixes past (\"walked\") with present (\"buys\"). To fix it, decide the time frame and make every verb match: \"She walked to the shop and bought some milk.\"",
      glossary: [
        { en: "verb tense", vi: "", note: "the form of a verb that shows when an action happens: past, present, or future" },
        { en: "tense shift", vi: "", note: "an unintended change from one verb tense to another within the same passage" },
        { en: "tense consistency", vi: "", note: "keeping the same verb tense throughout a passage unless the time frame genuinely changes" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-mon-verb-tense-consistency-mc-1",
          prompt: "Which sentence has a tense shift error?",
          options: ["She walked to the shop and bought some milk.", "She walked to the shop and buys some milk.", "She walks to the shop and buys some milk.", "She will walk to the shop and will buy some milk."],
          correctIndex: 1,
          explanation: "\"Walked\" is past tense but \"buys\" is present tense — the two verbs should match.",
        },
        {
          id: "w6-mon-verb-tense-consistency-mc-2",
          prompt: "Fix the tense shift in: 'He opens the door and walked inside.'",
          options: ["He opens the door and walks inside.", "He opened the door and walked inside.", "He opens the door and will walk inside.", "He open the door and walked inside."],
          correctIndex: 1,
          explanation: "Both verbs should be past tense to match: \"opened\" and \"walked.\"",
        },
        {
          id: "w6-mon-verb-tense-consistency-mc-3",
          prompt: "Which passage keeps a consistent tense throughout?",
          options: ["Yesterday, I finish my homework and watch TV.", "Yesterday, I finished my homework and watched TV.", "Yesterday, I finish my homework and watched TV.", "Yesterday, I will finish my homework and watched TV."],
          correctIndex: 1,
          explanation: "Both verbs are past tense, matching the time word \"Yesterday.\"",
        },
        {
          id: "w6-mon-verb-tense-consistency-mc-4",
          prompt: "In 'While she was cooking dinner, the phone rings,' which verb breaks the tense consistency?",
          options: ["was cooking", "rings", "Both verbs are consistent", "Neither verb has a tense"],
          correctIndex: 1,
          explanation: "\"Was cooking\" is past tense, but \"rings\" is present tense — it should be \"rang\" to stay consistent.",
        },
      ],
      flashcards: [
        { id: "w6-mon-verb-tense-consistency-fc-1", front: "Tense shift example", back: "\"She walked to the shop and buys milk.\" — \"buys\" should be \"bought\"." },
        { id: "w6-mon-verb-tense-consistency-fc-2", front: "How to fix a tense shift", back: "Decide the main time frame of the passage, then make every verb match it." },
        { id: "w6-mon-verb-tense-consistency-fc-3", front: "When tense CAN change", back: "Only when the time frame genuinely changes, e.g. a past event followed by a present-day opinion." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 36,
      exerciseNumber: "Exercise 5A — Verb Tense Consistency",
      description:
        "Find and correct the tense shift in each passage so that every verb matches the same time frame.",
      items: [
        {
          id: "w6-mon-verb-tense-consistency-ta-1",
          prompt: "Find and correct the tense shift in: 'Yesterday, Maya cooks dinner and then washes the dishes.'",
          multiline: true,
          placeholder: "Type the corrected passage...",
        },
        {
          id: "w6-mon-verb-tense-consistency-ta-2",
          prompt: "Find and correct the tense shift in: 'He finished his homework and watches his favourite show.'",
          multiline: true,
          placeholder: "Type the corrected passage...",
        },
        {
          id: "w6-mon-verb-tense-consistency-ta-3",
          prompt: "Identify which verb breaks the tense consistency in: 'The dog barked loudly, and the cat runs away.' Then correct it.",
          multiline: true,
          placeholder: "The verb that breaks consistency is: ...\nIt should be: ...",
        },
        {
          id: "w6-mon-verb-tense-consistency-ta-4",
          prompt: "Write a short three-sentence passage, entirely in the past tense, describing a trip to the park.",
          multiline: true,
          placeholder: "Type your passage...",
        },
      ],
    },
  },
  {
    id: "w6-tue-compare-contrast",
    week: 6,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-10",
    subject: "english",
    title: "Comparing & Contrasting Structures",
    learningIntentions: [
      "Distinguish block structure (all of A, then all of B) from point-by-point structure in comparison writing.",
      "Use comparison and contrast transition words accurately (similarly, whereas, on the other hand, likewise).",
      "Plan a short comparison paragraph using one of the two structures.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Block structure covers everything about Subject A first, then everything about Subject B. Point-by-point structure moves back and forth, comparing one feature of both subjects at a time (e.g. diet, then exercise, then sleep). Transition words signal whether two things are alike (\"similarly\", \"likewise\") or different (\"whereas\", \"on the other hand\", \"in contrast\").",
      glossary: [
        { en: "block structure", vi: "", note: "a comparison that covers all points about one subject, then all points about the other" },
        { en: "point-by-point structure", vi: "", note: "a comparison that moves back and forth between subjects, one feature at a time" },
        { en: "transition word", vi: "", note: "a word or phrase that signals comparison or contrast, e.g. similarly, whereas, on the other hand" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-tue-compare-contrast-mc-1",
          prompt: "Which structure discusses Subject A completely, then Subject B completely?",
          options: ["Point-by-point structure", "Block structure", "Chronological structure", "Cause-and-effect structure"],
          correctIndex: 1,
          explanation: "Block structure covers everything about one subject before moving to the other.",
        },
        {
          id: "w6-tue-compare-contrast-mc-2",
          prompt: "Which transition word signals a similarity?",
          options: ["Whereas", "On the other hand", "Similarly", "In contrast"],
          correctIndex: 2,
          explanation: "\"Similarly\" introduces a point of comparison, not contrast.",
        },
        {
          id: "w6-tue-compare-contrast-mc-3",
          prompt: "Which transition word signals a contrast?",
          options: ["Likewise", "Similarly", "In the same way", "Whereas"],
          correctIndex: 3,
          explanation: "\"Whereas\" introduces a point of difference between two subjects.",
        },
        {
          id: "w6-tue-compare-contrast-mc-4",
          prompt: "A paragraph compares cats and dogs by discussing diet, then exercise, then sleep, covering both animals each time. Which structure is this?",
          options: ["Block structure", "Point-by-point structure", "Narrative structure", "Persuasive structure"],
          correctIndex: 1,
          explanation: "Moving feature by feature, comparing both subjects each time, is point-by-point structure.",
        },
      ],
      flashcards: [
        { id: "w6-tue-compare-contrast-fc-1", front: "Block structure", back: "All points about Subject A, then all points about Subject B." },
        { id: "w6-tue-compare-contrast-fc-2", front: "Point-by-point structure", back: "Alternates between Subject A and Subject B, one feature at a time." },
        { id: "w6-tue-compare-contrast-fc-3", front: "Contrast transition words", back: "whereas, however, on the other hand, in contrast." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 42,
      exerciseNumber: "Exercise 5B — Comparing & Contrasting",
      description:
        "Practise planning and writing comparisons using block structure, point-by-point structure, and accurate transition words.",
      items: [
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
          prompt: "Identify whether this paragraph uses block or point-by-point structure, and explain why: 'Cats are independent and sleep most of the day. Dogs, on the other hand, are social and need daily walks. Cats groom themselves, whereas dogs need regular bathing.'",
          multiline: true,
          placeholder: "Structure: ...\nReason: ...",
        },
        {
          id: "w6-tue-compare-contrast-ta-4",
          prompt: "Write one sentence comparing two school subjects using the transition word 'similarly'.",
          multiline: true,
          placeholder: "Type your sentence...",
        },
      ],
    },
  },
  {
    id: "w6-wed-regular-hexagon",
    week: 6,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-11",
    subject: "maths",
    moduleId: "geometry",
    title: "Regular Hexagons",
    titleVi: "Lục giác đều",
    learningIntentions: [
      "Identify a regular hexagon: six equal sides and six equal angles.",
      "Calculate the perimeter of a regular hexagon.",
    ],
    learningIntentionsVi: [
      "Nhận biết lục giác đều: sáu cạnh bằng nhau và sáu góc bằng nhau.",
      "Tính chu vi lục giác đều.",
    ],
    video: weekVideo(6, "Regular Hexagons", "Lục giác đều", 9),
    visualModel: {
      description:
        "A regular hexagon has six equal sides and six equal angles of $120°$ each. Perimeter $= 6s$.",
      descriptionVi:
        "Lục giác đều có sáu cạnh bằng nhau và sáu góc bằng nhau, mỗi góc $120°$. Chu vi $= 6s$.",
      glossary: [
        { en: "hexagon", vi: "lục giác", note: "a six-sided polygon" },
        { en: "regular", vi: "đều", note: "all sides and all angles equal" },
        { en: "perimeter", vi: "chu vi", note: "the total distance around a shape" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-wed-mc-1",
          prompt: "How many sides does a hexagon have?",
          promptVi: "Lục giác có bao nhiêu cạnh?",
          options: ["$4$", "$5$", "$6$", "$8$"],
          correctIndex: 2,
          explanation: "A hexagon has six sides.",
          explanationVi: "Lục giác có sáu cạnh.",
        },
        {
          id: "w6-wed-mc-2",
          prompt: "What is each interior angle of a regular hexagon?",
          promptVi: "Mỗi góc trong của lục giác đều bằng bao nhiêu?",
          options: ["$60°$", "$90°$", "$120°$", "$150°$"],
          correctIndex: 2,
          explanation: "Each interior angle is $120°$.",
          explanationVi: "Mỗi góc trong là $120°$.",
        },
        {
          id: "w6-wed-mc-3",
          prompt: "A regular hexagon has side $4\\text{ cm}$. What is its perimeter?",
          promptVi: "Lục giác đều có cạnh $4\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$16\\text{ cm}$", "$20\\text{ cm}$", "$24\\text{ cm}$", "$28\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 6 \\times 4 = 24\\text{ cm}$.",
          explanationVi: "Chu vi $= 6 \\times 4 = 24\\text{ cm}$.",
        },
      ],
      flashcards: [
        { id: "w6-wed-fc-1", front: "Regular hexagon", frontVi: "Lục giác đều", back: "6 equal sides, 6 equal 120° angles", backVi: "6 cạnh bằng nhau, 6 góc bằng 120°" },
        { id: "w6-wed-fc-2", front: "Perimeter of regular hexagon", frontVi: "Chu vi lục giác đều", back: "$6s$", backVi: "$6s$" },
        { id: "w6-wed-fc-3", front: "Hexagon sides", frontVi: "Số cạnh lục giác", back: "$6$", backVi: "$6$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(6, 2, "Identify regular hexagons and calculate their perimeters.", "Nhận biết lục giác đều và tính chu vi.", [
      {
        id: "w6-wed-regular-hexagon-ta-1",
        prompt: "A regular hexagon has side $6\\text{ cm}$. Find its perimeter.",
        promptVi: "Lục giác đều có cạnh $6\\text{ cm}$. Tính chu vi.",
        multiline: true,
        sampleAnswer: "Hint: Perimeter is 6 times the side. Answer: $36\\text{ cm}$, since $6 \\times 6 = 36$.",
      },
      {
        id: "w6-wed-regular-hexagon-ta-2",
        prompt: "A regular hexagon has perimeter $48\\text{ cm}$. Find its side length.",
        promptVi: "Lục giác đều có chu vi $48\\text{ cm}$. Tính độ dài cạnh.",
        multiline: true,
        sampleAnswer: "Hint: Divide the perimeter by 6. Answer: $8\\text{ cm}$, since $48 \\div 6 = 8$.",
      },
      {
        id: "w6-wed-regular-hexagon-ta-3",
        prompt: "Explain why a regular hexagon can be divided into $6$ equilateral triangles.",
        promptVi: "Giải thích vì sao lục giác đều có thể chia thành $6$ tam giác đều.",
        multiline: true,
        sampleAnswer: "Hint: Think about the angle at the centre and the equal side lengths. Answer: Joining the centre to each vertex makes $6$ triangles, each with a $60°$ central angle (since $360°\\div6=60°$) and two equal radii, making them equilateral.",
      },
      {
        id: "w6-wed-regular-hexagon-ta-4",
        prompt: "A regular hexagon and a square both have side $5\\text{ cm}$. Which has the greater perimeter, and by how much?",
        promptVi: "Lục giác đều và hình vuông đều có cạnh $5\\text{ cm}$. Hình nào có chu vi lớn hơn, và lớn hơn bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Find each perimeter, then compare. Answer: The hexagon, by $10\\text{ cm}$, since its perimeter is $6\\times5=30\\text{ cm}$ versus the square's $4\\times5=20\\text{ cm}$.",
      },
    ]),
  },
  {
    id: "w6-thu-shape-properties",
    week: 6,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-12",
    subject: "maths",
    moduleId: "geometry",
    title: "Comparing Shape Properties",
    titleVi: "So sánh tính chất các hình",
    learningIntentions: [
      "Compare sides, angles, and symmetry of triangles, squares, and hexagons.",
      "Classify shapes by their properties.",
    ],
    learningIntentionsVi: [
      "So sánh cạnh, góc và tính đối xứng của tam giác, hình vuông và lục giác.",
      "Phân loại hình theo tính chất.",
    ],
    video: weekVideo(6, "Comparing Shape Properties", "So sánh tính chất các hình", 10),
    visualModel: {
      description:
        "Comparison table: triangle (3 sides, 3 angles), square (4 sides, 4 right angles), hexagon (6 sides, 6 angles). Regular shapes have all sides and angles equal.",
      descriptionVi:
        "Bảng so sánh: tam giác (3 cạnh, 3 góc), hình vuông (4 cạnh, 4 góc vuông), lục giác (6 cạnh, 6 góc). Hình đều có tất cả cạnh và góc bằng nhau.",
      glossary: [
        { en: "property", vi: "tính chất", note: "a feature of a shape, such as side length or angle" },
        { en: "classify", vi: "phân loại", note: "group shapes by shared properties" },
        { en: "symmetry", vi: "đối xứng", note: "a shape looks the same when folded or rotated" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-thu-mc-1",
          prompt: "Which shape has the most sides?",
          promptVi: "Hình nào có nhiều cạnh nhất?",
          options: ["Triangle", "Square", "Hexagon", "All equal"],
          correctIndex: 2,
          explanation: "A hexagon has 6 sides, more than a triangle (3) or square (4).",
          explanationVi: "Lục giác có 6 cạnh, nhiều hơn tam giác (3) và hình vuông (4).",
        },
        {
          id: "w6-thu-mc-2",
          prompt: "Which shape has four right angles?",
          promptVi: "Hình nào có bốn góc vuông?",
          options: ["Triangle", "Square", "Hexagon", "None"],
          correctIndex: 1,
          explanation: "A square has four right angles.",
          explanationVi: "Hình vuông có bốn góc vuông.",
        },
        {
          id: "w6-thu-mc-3",
          prompt: "Which of these is a regular polygon?",
          promptVi: "Hình nào sau đây là đa giác đều?",
          options: ["A scalene triangle", "A rectangle", "An equilateral triangle", "A parallelogram"],
          correctIndex: 2,
          explanation: "An equilateral triangle has all sides and angles equal, so it is regular.",
          explanationVi: "Tam giác đều có tất cả cạnh và góc bằng nhau, nên là đa giác đều.",
        },
      ],
      flashcards: [
        { id: "w6-thu-fc-1", front: "Triangle sides", frontVi: "Số cạnh tam giác", back: "$3$", backVi: "$3$" },
        { id: "w6-thu-fc-2", front: "Square sides", frontVi: "Số cạnh hình vuông", back: "$4$", backVi: "$4$" },
        { id: "w6-thu-fc-3", front: "Hexagon sides", frontVi: "Số cạnh lục giác", back: "$6$", backVi: "$6$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(6, 3, "Compare and classify shapes by their properties.", "So sánh và phân loại hình theo tính chất.", [
      {
        id: "w6-thu-shape-properties-ta-1",
        prompt: "Complete: the sum of interior angles is $180°$ for a triangle, $360°$ for a square, and $720°$ for a hexagon. Explain where the square's $360°$ comes from.",
        promptVi: "Hoàn thành: tổng góc trong là $180°$ với tam giác, $360°$ với hình vuông, $720°$ với lục giác. Giải thích $360°$ của hình vuông từ đâu ra.",
        multiline: true,
        sampleAnswer: "Hint: A square has four 90° angles. Answer: $4 \\times 90° = 360°$.",
      },
      {
        id: "w6-thu-shape-properties-ta-2",
        prompt: "A triangle has angles $70°$ and $60°$. Find the third angle.",
        promptVi: "Tam giác có hai góc $70°$ và $60°$. Tìm góc còn lại.",
        multiline: true,
        sampleAnswer: "Hint: All three angles of a triangle add to 180°. Answer: $50°$, since $180° - 70° - 60° = 50°$.",
      },
      {
        id: "w6-thu-shape-properties-ta-3",
        prompt: "Explain the difference between a regular and an irregular polygon, using a square and a non-square rectangle as examples.",
        promptVi: "Giải thích sự khác nhau giữa đa giác đều và không đều, dùng ví dụ hình vuông và hình chữ nhật không phải hình vuông.",
        multiline: true,
        sampleAnswer: "Hint: A regular polygon needs BOTH equal sides AND equal angles. Answer: A square is regular (equal sides and angles); a non-square rectangle has equal angles but unequal sides, so it is irregular.",
      },
      {
        id: "w6-thu-shape-properties-ta-4",
        prompt: "Which of a triangle, square, or hexagon has rotational symmetry of order $6$? Explain.",
        promptVi: "Trong tam giác, hình vuông, lục giác, hình nào có đối xứng quay bậc $6$? Giải thích.",
        multiline: true,
        sampleAnswer: "Hint: Order of rotational symmetry equals the number of equal sides/angles for a regular polygon. Answer: The regular hexagon, since it looks the same after each $60°$ rotation, giving $6$ positions.",
      },
    ]),
  },
  {
    id: "w6-fri-nested-loops",
    week: 6,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-13",
    subject: "stem",
    title: "Nested Loops & Simple Patterns",
    titleVi: "Vòng lặp lồng nhau & Hình mẫu đơn giản",
    learningIntentions: [
      "Trace a loop nested inside another loop and predict its output.",
      "Use nested `for` loops to print a simple grid or triangle pattern of characters.",
      "Explain how the inner loop completes all its iterations for each single iteration of the outer loop.",
    ],
    learningIntentionsVi: [
      "Theo dõi một vòng lặp lồng bên trong vòng lặp khác và dự đoán kết quả.",
      "Dùng vòng lặp `for` lồng nhau để in ra một hình lưới hoặc tam giác ký tự đơn giản.",
      "Giải thích cách vòng lặp trong hoàn thành tất cả các lần lặp của nó ứng với mỗi lần lặp của vòng lặp ngoài.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A nested loop is a loop placed inside the body of another loop. The outer loop runs once per row; for each of those rows, the inner loop runs completely, once per column. For example:\n```\nfor row in range(3):\n    for col in range(3):\n        print(\"*\", end=\"\")\n    print()\n```\nprints a $3\\times3$ grid of stars: the outer loop runs $3$ times (one per row), and for each of those, the inner loop runs $3$ times (one per star in that row).",
      descriptionVi:
        "Vòng lặp lồng nhau là một vòng lặp được đặt bên trong thân của vòng lặp khác. Vòng lặp ngoài chạy một lần cho mỗi hàng; với mỗi hàng đó, vòng lặp trong chạy đầy đủ, một lần cho mỗi cột. Ví dụ:\n```\nfor row in range(3):\n    for col in range(3):\n        print(\"*\", end=\"\")\n    print()\n```\nin ra một lưới $3\\times3$ các dấu sao: vòng lặp ngoài chạy $3$ lần (mỗi hàng một lần), và với mỗi lần đó, vòng lặp trong chạy $3$ lần (mỗi dấu sao trong hàng một lần).",
      glossary: [
        { en: "nested loop", vi: "vòng lặp lồng nhau", note: "a loop placed inside the body of another loop" },
        { en: "outer loop", vi: "vòng lặp ngoài", note: "the loop that controls how many rows are produced" },
        { en: "inner loop", vi: "vòng lặp trong", note: "the loop that runs completely for every single iteration of the outer loop" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-fri-mc-1",
          prompt:
            "How many times does the inner loop's body run in total for:\n```\nfor row in range(3):\n    for col in range(3):\n        print(\"*\", end=\"\")\n```",
          promptVi:
            "Thân vòng lặp trong chạy tổng cộng bao nhiêu lần với đoạn mã:\n```\nfor row in range(3):\n    for col in range(3):\n        print(\"*\", end=\"\")\n```",
          options: ["$3$", "$6$", "$9$", "$12$"],
          correctIndex: 2,
          explanation: "The outer loop runs $3$ times, and for each of those, the inner loop runs $3$ times: $3 \\times 3 = 9$.",
          explanationVi: "Vòng lặp ngoài chạy $3$ lần, và với mỗi lần đó, vòng lặp trong chạy $3$ lần: $3 \\times 3 = 9$.",
        },
        {
          id: "w6-fri-mc-2",
          prompt:
            "What does this code print?\n```\nfor row in range(2):\n    for col in range(4):\n        print(\"#\", end=\"\")\n    print()\n```",
          promptVi:
            "Đoạn mã sau in ra gì?\n```\nfor row in range(2):\n    for col in range(4):\n        print(\"#\", end=\"\")\n    print()\n```",
          options: ["Two lines of 4 `#` symbols each", "Four lines of 2 `#` symbols each", "One line of 8 `#` symbols", "Two lines of 2 `#` symbols each"],
          correctIndex: 0,
          explanation: "The outer loop runs $2$ times (2 rows); for each row, the inner loop prints $4$ `#` symbols before `print()` starts a new line.",
          explanationVi: "Vòng lặp ngoài chạy $2$ lần (2 dòng); với mỗi dòng, vòng lặp trong in ra $4$ ký tự `#` trước khi `print()` xuống dòng mới.",
        },
        {
          id: "w6-fri-mc-3",
          prompt: "In a nested loop that prints a triangle where row `i` (starting at $0$) prints `i + 1` stars, how many stars are printed on row `2`?",
          promptVi: "Trong vòng lặp lồng nhau in ra hình tam giác, với hàng `i` (bắt đầu từ $0$) in ra `i + 1` ngôi sao, hàng `2` in ra bao nhiêu ngôi sao?",
          options: ["$1$", "$2$", "$3$", "$4$"],
          correctIndex: 2,
          explanation: "Row `i = 2` prints `i + 1 = 3` stars.",
          explanationVi: "Hàng `i = 2` in ra `i + 1 = 3` ngôi sao.",
        },
      ],
      flashcards: [
        { id: "w6-fri-fc-1", front: "Nested loop", frontVi: "Vòng lặp lồng nhau", back: "A loop placed inside another loop's body.", backVi: "Một vòng lặp được đặt bên trong thân của vòng lặp khác." },
        { id: "w6-fri-fc-2", front: "Total iterations of a nested loop", frontVi: "Tổng số lần lặp của vòng lặp lồng nhau", back: "outer iterations × inner iterations", backVi: "số lần lặp ngoài × số lần lặp trong" },
        { id: "w6-fri-fc-3", front: "`print()` with no arguments", frontVi: "`print()` không có đối số", back: "Starts a new line.", backVi: "Xuống dòng mới." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 16,
      exerciseNumber: "Exercise 1B — Nested Loops",
      description:
        "Trace each nested loop by hand, row by row, then write a nested loop of your own to produce the given pattern.",
      descriptionVi:
        "Theo dõi từng vòng lặp lồng nhau bằng tay, theo từng hàng, rồi viết một vòng lặp lồng nhau của riêng bạn để tạo ra hình mẫu đã cho.",
      items: [
        {
          id: "w6-fri-ta-1",
          prompt:
            "Trace this nested loop and state how many times `print(\"*\", end=\"\")` runs in total:\n```\nfor row in range(3):\n    for col in range(2):\n        print(\"*\", end=\"\")\n    print()\n```",
          promptVi:
            "Theo dõi vòng lặp lồng nhau sau và nêu tổng số lần `print(\"*\", end=\"\")` được chạy:\n```\nfor row in range(3):\n    for col in range(2):\n        print(\"*\", end=\"\")\n    print()\n```",
          multiline: true,
          placeholder: "Outer iterations: ...\nInner iterations per row: ...\nTotal: ...",
        },
        {
          id: "w6-fri-ta-2",
          prompt:
            "Trace this nested loop row by row and write exactly what is printed:\n```\nfor row in range(3):\n    for col in range(row + 1):\n        print(\"*\", end=\"\")\n    print()\n```",
          promptVi:
            "Theo dõi vòng lặp lồng nhau sau theo từng hàng và viết chính xác những gì được in ra:\n```\nfor row in range(3):\n    for col in range(row + 1):\n        print(\"*\", end=\"\")\n    print()\n```",
          multiline: true,
          placeholder: "Row 0: ...\nRow 1: ...\nRow 2: ...",
        },
        {
          id: "w6-fri-ta-3",
          prompt: "Write a nested loop (in Python-style pseudocode) that prints a $4\\times4$ grid of the character `#`, with each row on its own line.",
          promptVi: "Viết một vòng lặp lồng nhau (theo mã giả kiểu Python) để in ra một lưới $4\\times4$ gồm ký tự `#`, mỗi hàng trên một dòng riêng.",
          multiline: true,
          placeholder: "for row in range(4):\n    for col in range(4):\n        ...\n    ...",
        },
      ],
    },
  },

  {
    id: "w6-sat-show-dont-tell",
    week: 6,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-14",
    subject: "english",
    title: "Descriptive Craft: Show, Don't Tell",
    learningIntentions: ["Use the five senses to build vivid, sensory descriptions.", "Identify and use figurative language: metaphor, simile, and personification.", "Transform a 'telling' sentence into a 'showing' passage."],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "\"Telling\" states a fact directly: \"He was scared.\" \"Showing\" reveals it through sensory detail and action: \"His hands trembled, and his heart hammered against his ribs.\" Figurative language — metaphor (a direct comparison), simile (a comparison using \"like\" or \"as\"), and personification (giving human qualities to something non-human) — adds vividness.",
      glossary: [
        { en: "show, don't tell", vi: "", note: "revealing emotion or meaning through sensory detail and action rather than stating it directly" },
        { en: "metaphor", vi: "", note: "a direct comparison between two things, e.g. \"the classroom was a zoo\"" },
        { en: "simile", vi: "", note: "a comparison using \"like\" or \"as\", e.g. \"as quiet as a mouse\"" },
        { en: "personification", vi: "", note: "giving human qualities to something non-human, e.g. \"the wind whispered\"" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-sat-show-dont-tell-mc-1",
          prompt: "Which sentence 'shows' rather than 'tells'?",
          options: ["She was happy.", "A grin spread across her face as she leapt from her seat.", "She felt joy.", "She was in a good mood."],
          correctIndex: 1,
          explanation: "It reveals the emotion through action and detail instead of naming it.",
        },
        {
          id: "w6-sat-show-dont-tell-mc-2",
          prompt: "'The classroom was a zoo' is an example of a...",
          options: ["simile", "metaphor", "personification", "rhetorical question"],
          correctIndex: 1,
          explanation: "It directly compares the classroom to a zoo without using 'like' or 'as'.",
        },
        {
          id: "w6-sat-show-dont-tell-mc-3",
          prompt: "'The wind whispered through the trees' is an example of...",
          options: ["simile", "metaphor", "personification", "alliteration"],
          correctIndex: 2,
          explanation: "The wind is given the human quality of whispering.",
        },
        {
          id: "w6-sat-show-dont-tell-mc-4",
          prompt: "Which phrase is a simile?",
          options: ["Time is a thief.", "As brave as a lion.", "The city never sleeps.", "Opportunity knocked."],
          correctIndex: 1,
          explanation: "It compares using 'as... as'.",
        },
      ],
      flashcards: [
        { id: "w6-sat-show-dont-tell-fc-1", front: "Show, don't tell", back: "Reveal emotion through sensory detail and action, not direct statement" },
        { id: "w6-sat-show-dont-tell-fc-2", front: "Metaphor example", back: "\"The classroom was a zoo.\"" },
        { id: "w6-sat-show-dont-tell-fc-3", front: "Simile example", back: "\"As quiet as a mouse.\"" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 60,
      exerciseNumber: "Exercise 8A — Show, Don't Tell",
      description:
        "Transform each 'telling' sentence into a vivid, sensory 'showing' passage, then identify the figurative language used.",
      items: [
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
  },

  {
    id: "w6-sun-review",
    week: 6,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-15",
    subject: "maths",
    moduleId: "geometry",
    title: "Geometry Review & Challenge",
    titleVi: "Ôn tập hình học & bài toán nâng cao",
    learningIntentions: [
      "Consolidate properties of triangles, squares, and hexagons.",
      "Solve challenge problems combining shape properties.",
    ],
    learningIntentionsVi: [
      "Củng cố tính chất của tam giác, hình vuông và lục giác.",
      "Giải bài toán nâng cao kết hợp tính chất các hình.",
    ],
    video: weekVideo(6, "Geometry Review", "Ôn tập hình học", 12),
    visualModel: {
      description:
        "Week 6 summary: equilateral triangle (3 equal sides, 60° angles), square (4 equal sides, 90° angles), regular hexagon (6 equal sides, 120° angles).",
      descriptionVi:
        "Tóm tắt Tuần 6: tam giác đều (3 cạnh bằng nhau, góc 60°), hình vuông (4 cạnh bằng nhau, góc 90°), lục giác đều (6 cạnh bằng nhau, góc 120°).",
      glossary: [
        { en: "review", vi: "ôn tập", note: "revisiting the week's shapes" },
        { en: "challenge", vi: "bài nâng cao", note: "a harder problem combining shapes" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-sun-mc-1",
          prompt: "Which shape has all angles equal to 60°?",
          promptVi: "Hình nào có tất cả các góc bằng 60°?",
          options: ["Square", "Equilateral triangle", "Regular hexagon", "Rectangle"],
          correctIndex: 1,
          explanation: "An equilateral triangle has three 60° angles.",
          explanationVi: "Tam giác đều có ba góc 60°.",
        },
        {
          id: "w6-sun-mc-2",
          prompt: "A regular hexagon has side $7\\text{ cm}$. What is its perimeter?",
          promptVi: "Lục giác đều có cạnh $7\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$28\\text{ cm}$", "$35\\text{ cm}$", "$42\\text{ cm}$", "$49\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 6 \\times 7 = 42\\text{ cm}$.",
          explanationVi: "Chu vi $= 6 \\times 7 = 42\\text{ cm}$.",
        },
        {
          id: "w6-sun-mc-3",
          prompt: "A square has perimeter $20\\text{ cm}$. What is its side length?",
          promptVi: "Hình vuông có chu vi $20\\text{ cm}$. Cạnh của nó là bao nhiêu?",
          options: ["$4\\text{ cm}$", "$5\\text{ cm}$", "$6\\text{ cm}$", "$10\\text{ cm}$"],
          correctIndex: 1,
          explanation: "$4s = 20$, so $s = 5\\text{ cm}$.",
          explanationVi: "$4s = 20$, nên $s = 5\\text{ cm}$.",
        },
      ],
      flashcards: [
        { id: "w6-sun-fc-1", front: "Equilateral triangle angles", frontVi: "Góc tam giác đều", back: "$60°$ each", backVi: "$60°$ mỗi góc" },
        { id: "w6-sun-fc-2", front: "Square angles", frontVi: "Góc hình vuông", back: "$90°$ each", backVi: "$90°$ mỗi góc" },
        { id: "w6-sun-fc-3", front: "Regular hexagon angles", frontVi: "Góc lục giác đều", back: "$120°$ each", backVi: "$120°$ mỗi góc" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(6, 4, "Mixed geometry review and challenge problems.", "Ôn tập hình học tổng hợp và bài toán nâng cao.", [
      {
        id: "w6-sun-geometry-review-ta-1",
        prompt: "An equilateral triangle and a square have the same perimeter of $24\\text{ cm}$. Find each shape's side length.",
        promptVi: "Tam giác đều và hình vuông có cùng chu vi $24\\text{ cm}$. Tìm cạnh mỗi hình.",
        multiline: true,
        sampleAnswer: "Hint: Divide the perimeter by the number of sides for each shape. Answer: Triangle side $=24\\div3=8\\text{ cm}$; square side $=24\\div4=6\\text{ cm}$.",
      },
      {
        id: "w6-sun-geometry-review-ta-2",
        prompt: "A regular hexagon has side $5\\text{ cm}$. Find its perimeter, then compare it to a square of side $8\\text{ cm}$.",
        promptVi: "Lục giác đều có cạnh $5\\text{ cm}$. Tính chu vi, rồi so với hình vuông cạnh $8\\text{ cm}$.",
        multiline: true,
        sampleAnswer: "Hint: Find both perimeters, then compare. Answer: Hexagon perimeter $=30\\text{ cm}$; square perimeter $=32\\text{ cm}$, so the square's is bigger by $2\\text{ cm}$.",
      },
      {
        id: "w6-sun-geometry-review-ta-3",
        prompt: "A square has area $49\\text{ cm}^2$. Find its perimeter.",
        promptVi: "Hình vuông có diện tích $49\\text{ cm}^2$. Tính chu vi.",
        multiline: true,
        sampleAnswer: "Hint: Find the side length first (what squared gives 49?), then multiply by 4. Answer: $28\\text{ cm}$, since the side is $7\\text{ cm}$ ($7^2=49$) and $4 \\times 7 = 28$.",
      },
      {
        id: "w6-sun-geometry-review-ta-4",
        prompt: "Explain, using angle sums, why regular pentagons cannot tile a flat surface with no gaps, but equilateral triangles, squares, and regular hexagons can.",
        promptVi: "Dùng tổng số đo góc giải thích vì sao ngũ giác đều không thể lát kín mặt phẳng, nhưng tam giác đều, hình vuông, lục giác đều thì có thể.",
        multiline: true,
        sampleAnswer: "Hint: The angles meeting at a point must add exactly to 360°. Answer: A regular pentagon's interior angle is $108°$, and no whole number of $108°$s makes $360°$; but $60°, 90°,$ and $120°$ each divide $360°$ exactly ($6, 4,$ and $3$ times).",
      },
    ]),
  },
];

const WEEK7_LESSONS: Lesson[] = [
  {
    id: "w7-mon-pronoun-agreement",
    week: 7,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-16",
    subject: "english",
    title: "Pronoun–Antecedent Agreement",
    learningIntentions: [
      "Identify the antecedent that a pronoun refers to.",
      "Match a pronoun to its antecedent in number (singular/plural) and gender.",
      "Spot and fix ambiguous pronoun references where it is unclear who 'he', 'she', or 'they' means.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A pronoun (he, she, it, they, this) stands in for a noun called its antecedent. The pronoun must agree with its antecedent in number — \"The dog wagged its tail\" (singular 'its' for singular 'dog'), \"The dogs wagged their tails\" (plural 'their' for plural 'dogs') — and in gender, where relevant. A reference is ambiguous when more than one noun could be the antecedent: \"Steve told Sam that he passed.\" Who passed — Steve or Sam? Fix ambiguity by naming the person directly or rewriting the sentence: \"Steve told Sam, 'I passed.'\"",
      glossary: [
        { en: "pronoun", vi: "", note: "a word that stands in for a noun, e.g. he, she, it, they" },
        { en: "antecedent", vi: "", note: "the noun a pronoun refers back to" },
        { en: "ambiguous reference", vi: "", note: "when a pronoun could refer to more than one possible antecedent" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-mon-pronoun-agreement-mc-1",
          prompt: "What is the antecedent of 'it' in: 'Maya dropped the plate and it shattered.'?",
          options: ["Maya", "the plate", "shattered", "There is no antecedent"],
          correctIndex: 1,
          explanation: "'It' refers back to 'the plate', the noun that shattered.",
        },
        {
          id: "w7-mon-pronoun-agreement-mc-2",
          prompt: "Which sentence correctly matches the pronoun to its antecedent in number?",
          options: [
            "The student brought their pencil cases.",
            "The students brought her pencil case.",
            "The team celebrated its victory.",
            "The teams celebrated its victory.",
          ],
          correctIndex: 2,
          explanation: "'Team' is a singular collective noun, so the singular pronoun 'its' agrees with it. The other options mismatch a singular antecedent with a plural pronoun (or vice versa).",
        },
        {
          id: "w7-mon-pronoun-agreement-mc-3",
          prompt: "Why is this sentence ambiguous? 'Steve told Sam that he passed the test.'",
          options: [
            "It uses the wrong tense",
            "'He' could refer to either Steve or Sam",
            "It is missing a comma",
            "It is not ambiguous at all",
          ],
          correctIndex: 1,
          explanation: "Both 'Steve' and 'Sam' are possible antecedents for 'he', so the reader cannot tell who passed.",
        },
        {
          id: "w7-mon-pronoun-agreement-mc-4",
          prompt: "Which rewrite fixes the ambiguous pronoun in: 'When Maya met Zara, she was nervous.'?",
          options: [
            "When Maya met Zara, she was nervous.",
            "When Maya met Zara, Maya was nervous.",
            "When Maya met Zara, her was nervous.",
            "When Maya met Zara, they was nervous.",
          ],
          correctIndex: 1,
          explanation: "Naming 'Maya' directly removes the ambiguity about who 'she' refers to.",
        },
      ],
      flashcards: [
        { id: "w7-mon-pronoun-agreement-fc-1", front: "Antecedent", back: "The noun a pronoun refers back to." },
        { id: "w7-mon-pronoun-agreement-fc-2", front: "Number agreement", back: "Singular antecedent → singular pronoun; plural antecedent → plural pronoun." },
        { id: "w7-mon-pronoun-agreement-fc-3", front: "Fixing ambiguity", back: "Name the person directly, or rewrite the sentence so only one antecedent is possible." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 72,
      exerciseNumber: "Exercise 10A — Pronoun Agreement",
      description:
        "Identify the antecedent of each underlined pronoun, then fix any sentences where the pronoun reference is ambiguous.",
      items: [
        {
          id: "w7-mon-pronoun-agreement-ta-1",
          prompt: "Identify the antecedent of 'they' in: 'The players lifted the trophy as they celebrated.'",
          placeholder: "Antecedent: ...",
        },
        {
          id: "w7-mon-pronoun-agreement-ta-2",
          prompt: "Fix the number agreement error: 'Every player must bring their own water bottle and tie it tightly.' Identify what is wrong first.",
          multiline: true,
          placeholder: "What is wrong: ...\nCorrected sentence: ...",
        },
        {
          id: "w7-mon-pronoun-agreement-ta-3",
          prompt: "Explain why this sentence is ambiguous, then rewrite it clearly: 'Steve told Sam that he passed.'",
          multiline: true,
          placeholder: "Why it is ambiguous: ...\nRewrite: ...",
        },
        {
          id: "w7-mon-pronoun-agreement-ta-4",
          prompt: "Rewrite this sentence to remove the ambiguous pronoun reference: 'When the teacher spoke to the student, she smiled.'",
          multiline: true,
          placeholder: "Your rewrite...",
        },
      ],
    },
  },
  {
    id: "w7-tue-strong-conclusions",
    week: 7,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-17",
    subject: "english",
    title: "Writing a Strong Conclusion",
    learningIntentions: [
      "Restate the thesis in fresh words rather than copying it.",
      "Synthesise the body paragraphs' points instead of simply repeating them.",
      "End the piece on a memorable closing thought.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A strong conclusion has three moves. First, restate the thesis using new wording — never copy the introduction's sentence word for word. Second, synthesise: show how the body paragraphs' separate points connect and build toward the overall argument, rather than listing them again one by one. Third, close with a memorable final thought — a question, a call to action, or a broader implication — that leaves a lasting impression on the reader.",
      glossary: [
        { en: "thesis", vi: "", note: "the main argument or claim of the piece, usually stated in the introduction" },
        { en: "synthesis", vi: "", note: "combining separate points to show how they connect, rather than listing them again" },
        { en: "closing thought", vi: "", note: "a final memorable idea, question, or implication that ends the piece" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-tue-strong-conclusions-mc-1",
          prompt: "What is wrong with a conclusion that copies the introduction's thesis sentence word for word?",
          options: [
            "Nothing — it reminds the reader of the argument",
            "It feels repetitive and shows no new insight was gained",
            "It is too short",
            "It uses too many synonyms",
          ],
          correctIndex: 1,
          explanation: "A restated thesis should use fresh wording to show the writer's thinking has developed, not just repeat the same sentence.",
        },
        {
          id: "w7-tue-strong-conclusions-mc-2",
          prompt: "What does it mean to 'synthesise' body paragraph points in a conclusion?",
          options: [
            "List each paragraph's point again in the same order",
            "Delete the weakest point",
            "Show how the separate points connect to support one overall argument",
            "Introduce a brand-new argument",
          ],
          correctIndex: 2,
          explanation: "Synthesis draws connections between points rather than just repeating them in sequence.",
        },
        {
          id: "w7-tue-strong-conclusions-mc-3",
          prompt: "Which ending is the strongest 'memorable closing thought'?",
          options: [
            "In conclusion, I have discussed three reasons.",
            "That is all I have to say about this topic.",
            "If every student planted one tree, our school could be a forest within a decade.",
            "Thank you for reading my essay.",
          ],
          correctIndex: 2,
          explanation: "This ending leaves the reader with a vivid, forward-looking implication rather than a flat summary statement.",
        },
        {
          id: "w7-tue-strong-conclusions-mc-4",
          prompt: "A conclusion should introduce brand-new evidence or arguments not mentioned in the body paragraphs.",
          options: ["True", "False", "Only in persuasive essays", "Only if the essay is short"],
          correctIndex: 1,
          explanation: "New evidence belongs in the body; a conclusion synthesises and closes the existing argument instead.",
        },
      ],
      flashcards: [
        { id: "w7-tue-strong-conclusions-fc-1", front: "Restate, don't repeat", back: "Reword the thesis — never copy the introduction's sentence." },
        { id: "w7-tue-strong-conclusions-fc-2", front: "Synthesis", back: "Show how the body paragraphs' points connect, rather than listing them again." },
        { id: "w7-tue-strong-conclusions-fc-3", front: "Closing thought", back: "End with a question, call to action, or broader implication." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 78,
      exerciseNumber: "Exercise 11A — Strong Conclusions",
      description:
        "Evaluate and rewrite each weak conclusion so it restates the thesis in fresh words, synthesises the body points, and ends on a memorable thought.",
      items: [
        {
          id: "w7-tue-strong-conclusions-ta-1",
          prompt: "Explain why this conclusion is weak: 'In conclusion, school uniforms are good because they are fair, affordable, and reduce distraction.'",
          multiline: true,
          placeholder: "Why it is weak: ...",
        },
        {
          id: "w7-tue-strong-conclusions-ta-2",
          prompt: "A thesis states: 'Recycling should be compulsory in every school.' Restate this thesis in fresh wording for a conclusion, without copying it.",
          placeholder: "Your restated thesis...",
        },
        {
          id: "w7-tue-strong-conclusions-ta-3",
          prompt: "Body paragraphs cover: (1) recycling saves resources, (2) it builds responsible habits, (3) it reduces landfill waste. Write one or two sentences that SYNTHESISE these points rather than listing them.",
          multiline: true,
          placeholder: "Your synthesis...",
        },
        {
          id: "w7-tue-strong-conclusions-ta-4",
          prompt: "Write a memorable closing thought (a question, call to action, or broader implication) to end an essay arguing that students should learn a musical instrument.",
          multiline: true,
          placeholder: "Your closing thought...",
        },
      ],
    },
  },
  {
    id: "w7-wed-parallelogram",
    week: 7,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-18",
    subject: "maths",
    moduleId: "geometry",
    title: "Parallelograms",
    titleVi: "Hình bình hành",
    learningIntentions: [
      "Identify a parallelogram: opposite sides parallel and equal.",
      "Calculate the perimeter of a parallelogram.",
    ],
    learningIntentionsVi: [
      "Nhận biết hình bình hành: các cạnh đối song song và bằng nhau.",
      "Tính chu vi hình bình hành.",
    ],
    video: weekVideo(7, "Parallelograms", "Hình bình hành", 9),
    visualModel: {
      description:
        "A parallelogram has opposite sides parallel and equal, and opposite angles equal. Perimeter $= 2(a + b)$.",
      descriptionVi:
        "Hình bình hành có các cạnh đối song song và bằng nhau, các góc đối bằng nhau. Chu vi $= 2(a + b)$.",
      glossary: [
        { en: "parallelogram", vi: "hình bình hành", note: "a quadrilateral with both pairs of opposite sides parallel" },
        { en: "parallel", vi: "song song", note: "lines that never meet" },
        { en: "opposite sides", vi: "cạnh đối", note: "sides that do not share a vertex" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-wed-mc-1",
          prompt: "In a parallelogram, opposite sides are...",
          promptVi: "Trong hình bình hành, các cạnh đối...",
          options: ["perpendicular", "parallel and equal", "always unequal", "curved"],
          correctIndex: 1,
          explanation: "Opposite sides of a parallelogram are parallel and equal.",
          explanationVi: "Các cạnh đối của hình bình hành song song và bằng nhau.",
        },
        {
          id: "w7-wed-mc-2",
          prompt: "A parallelogram has sides $7\\text{ cm}$ and $4\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình bình hành có hai cạnh $7\\text{ cm}$ và $4\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$11\\text{ cm}$", "$22\\text{ cm}$", "$28\\text{ cm}$", "$14\\text{ cm}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 2(7 + 4) = 22\\text{ cm}$.",
          explanationVi: "Chu vi $= 2(7 + 4) = 22\\text{ cm}$.",
        },
        {
          id: "w7-wed-mc-3",
          prompt: "Which shape is NOT necessarily a parallelogram?",
          promptVi: "Hình nào KHÔNG nhất thiết là hình bình hành?",
          options: ["Rectangle", "Rhombus", "Square", "Trapezoid"],
          correctIndex: 3,
          explanation: "A trapezoid has only one pair of parallel sides, so it is not necessarily a parallelogram.",
          explanationVi: "Hình thang chỉ có một cặp cạnh song song, nên không nhất thiết là hình bình hành.",
        },
      ],
      flashcards: [
        { id: "w7-wed-fc-1", front: "Parallelogram properties", frontVi: "Tính chất hình bình hành", back: "Opposite sides parallel and equal", backVi: "Cạnh đối song song và bằng nhau" },
        { id: "w7-wed-fc-2", front: "Perimeter of parallelogram", frontVi: "Chu vi hình bình hành", back: "$2(a + b)$", backVi: "$2(a + b)$" },
        { id: "w7-wed-fc-3", front: "Is a rectangle a parallelogram?", frontVi: "Hình chữ nhật có phải hình bình hành không?", back: "Yes", backVi: "Có" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(7, 2, "Identify parallelograms and calculate their perimeters.", "Nhận biết hình bình hành và tính chu vi.", [
      {
        id: "w7-wed-parallelogram-ta-1",
        prompt: "A parallelogram has sides $10\\text{ cm}$ and $6\\text{ cm}$. Find its perimeter.",
        promptVi: "Hình bình hành có hai cạnh $10\\text{ cm}$ và $6\\text{ cm}$. Tính chu vi.",
        multiline: true,
        sampleAnswer: "Hint: Perimeter is $2(a+b)$. Answer: $32\\text{ cm}$, since $2(10+6)=32$.",
      },
      {
        id: "w7-wed-parallelogram-ta-2",
        prompt: "A parallelogram has perimeter $34\\text{ cm}$ and one side $9\\text{ cm}$. Find the other side.",
        promptVi: "Hình bình hành có chu vi $34\\text{ cm}$ và một cạnh $9\\text{ cm}$. Tính cạnh còn lại.",
        multiline: true,
        sampleAnswer: "Hint: Set up $2(9+b)=34$ and solve for $b$. Answer: $8\\text{ cm}$, since $9+b=17$ gives $b=8$.",
      },
      {
        id: "w7-wed-parallelogram-ta-3",
        prompt: "Explain why a rectangle is a special type of parallelogram.",
        promptVi: "Giải thích vì sao hình chữ nhật là một trường hợp đặc biệt của hình bình hành.",
        multiline: true,
        sampleAnswer: "Hint: Check whether a rectangle satisfies the parallelogram definition. Answer: A rectangle has opposite sides parallel and equal (the parallelogram condition), plus the extra condition of four right angles.",
      },
      {
        id: "w7-wed-parallelogram-ta-4",
        prompt: "A parallelogram has sides $7\\text{ cm}$ and $5\\text{ cm}$. If the $7\\text{ cm}$ side is doubled and the other stays the same, find the new perimeter.",
        promptVi: "Hình bình hành có cạnh $7\\text{ cm}$ và $5\\text{ cm}$. Nếu cạnh $7\\text{ cm}$ tăng gấp đôi, cạnh kia giữ nguyên, tính chu vi mới.",
        multiline: true,
        sampleAnswer: "Hint: Double one side, then apply the perimeter formula. Answer: $38\\text{ cm}$, since the sides become $14\\text{ cm}$ and $5\\text{ cm}$, and $2(14+5)=38$.",
      },
    ]),
  },
  {
    id: "w7-thu-quadrilateral-compare",
    week: 7,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-19",
    subject: "maths",
    moduleId: "geometry",
    title: "Comparing Quadrilaterals",
    titleVi: "So sánh các tứ giác",
    learningIntentions: [
      "Compare rectangles, rhombuses, and parallelograms by their properties.",
      "Classify quadrilaterals using a hierarchy.",
    ],
    learningIntentionsVi: [
      "So sánh hình chữ nhật, hình thoi và hình bình hành theo tính chất.",
      "Phân loại tứ giác theo sơ đồ phân cấp.",
    ],
    video: weekVideo(7, "Comparing Quadrilaterals", "So sánh các tứ giác", 10),
    visualModel: {
      description:
        "Hierarchy: all squares are rhombuses and rectangles; all rectangles and rhombuses are parallelograms; all parallelograms are quadrilaterals.",
      descriptionVi:
        "Phân cấp: mọi hình vuông đều là hình thoi và hình chữ nhật; mọi hình chữ nhật và hình thoi đều là hình bình hành; mọi hình bình hành đều là tứ giác.",
      glossary: [
        { en: "quadrilateral", vi: "tứ giác", note: "a four-sided polygon" },
        { en: "hierarchy", vi: "phân cấp", note: "a ranking where each level includes the one below" },
        { en: "classify", vi: "phân loại", note: "group shapes by shared properties" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-thu-mc-1",
          prompt: "Is every square a rectangle?",
          promptVi: "Mọi hình vuông có phải là hình chữ nhật không?",
          options: ["Yes", "No", "Only if it is large", "Only if it is small"],
          correctIndex: 0,
          explanation: "A square has four right angles, so it satisfies the definition of a rectangle.",
          explanationVi: "Hình vuông có bốn góc vuông, nên thỏa mãn định nghĩa hình chữ nhật.",
        },
        {
          id: "w7-thu-mc-2",
          prompt: "Is every rhombus a parallelogram?",
          promptVi: "Mọi hình thoi có phải là hình bình hành không?",
          options: ["Yes", "No", "Only if it has right angles", "Only if it is a square"],
          correctIndex: 0,
          explanation: "A rhombus has both pairs of opposite sides parallel, so it is a parallelogram.",
          explanationVi: "Hình thoi có hai cặp cạnh đối song song, nên là hình bình hành.",
        },
        {
          id: "w7-thu-mc-3",
          prompt: "Which quadrilateral has four right angles AND four equal sides?",
          promptVi: "Tứ giác nào có bốn góc vuông VÀ bốn cạnh bằng nhau?",
          options: ["Rectangle", "Rhombus", "Square", "Parallelogram"],
          correctIndex: 2,
          explanation: "A square has both four right angles and four equal sides.",
          explanationVi: "Hình vuông có cả bốn góc vuông và bốn cạnh bằng nhau.",
        },
      ],
      flashcards: [
        { id: "w7-thu-fc-1", front: "Square is a...", frontVi: "Hình vuông là...", back: "Rectangle and rhombus", backVi: "Hình chữ nhật và hình thoi" },
        { id: "w7-thu-fc-2", front: "Rhombus is a...", frontVi: "Hình thoi là...", back: "Parallelogram", backVi: "Hình bình hành" },
        { id: "w7-thu-fc-3", front: "Rectangle is a...", frontVi: "Hình chữ nhật là...", back: "Parallelogram", backVi: "Hình bình hành" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(7, 3, "Compare and classify quadrilaterals by their properties.", "So sánh và phân loại tứ giác theo tính chất.", [
      {
        id: "w7-thu-quadrilateral-compare-ta-1",
        prompt: "Explain why every square is a rhombus, but not every rhombus is a square.",
        promptVi: "Giải thích vì sao mọi hình vuông đều là hình thoi, nhưng không phải mọi hình thoi đều là hình vuông.",
        multiline: true,
        sampleAnswer: "Hint: Check which properties a square has that a general rhombus might lack. Answer: A square has four equal sides (the rhombus condition) plus four right angles; a rhombus only needs the equal sides, so it may have non-right angles.",
      },
      {
        id: "w7-thu-quadrilateral-compare-ta-2",
        prompt: "List all the quadrilaterals among rectangle, rhombus, parallelogram, and square that have all four sides equal.",
        promptVi: "Trong hình chữ nhật, hình thoi, hình bình hành, hình vuông, liệt kê những hình có cả bốn cạnh bằng nhau.",
        multiline: true,
        sampleAnswer: "Hint: Check each shape's side-length property. Answer: Rhombus and square.",
      },
      {
        id: "w7-thu-quadrilateral-compare-ta-3",
        prompt: "List all the quadrilaterals among rectangle, rhombus, parallelogram, and square that have opposite sides parallel.",
        promptVi: "Trong các hình trên, liệt kê những hình có các cạnh đối song song.",
        multiline: true,
        sampleAnswer: "Hint: All of these four shapes share one property in common. Answer: All four — rectangle, rhombus, parallelogram, and square are all types of parallelograms.",
      },
      {
        id: "w7-thu-quadrilateral-compare-ta-4",
        prompt: "A quadrilateral has four equal sides but no right angles. What shape is it? Could it also be a square?",
        promptVi: "Một tứ giác có bốn cạnh bằng nhau nhưng không có góc vuông. Đó là hình gì? Có thể là hình vuông không?",
        multiline: true,
        sampleAnswer: "Hint: Equal sides with no right angles describes one specific shape. Answer: It is a (non-square) rhombus; it cannot be a square, since a square requires right angles.",
      },
    ]),
  },
  {
    id: "w7-fri-string-methods",
    week: 7,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-20",
    subject: "stem",
    title: "String Methods & Formatting",
    titleVi: "Phương thức chuỗi & Định dạng văn bản",
    learningIntentions: [
      "Use `.upper()` and `.lower()` to change the case of a string.",
      "Use `.strip()` to remove extra whitespace from the start and end of a string.",
      "Build formatted output text using f-strings, e.g. `f\"Hello, {name}!\"`.",
    ],
    learningIntentionsVi: [
      "Dùng `.upper()` và `.lower()` để đổi chữ hoa/chữ thường của chuỗi.",
      "Dùng `.strip()` để xoá khoảng trắng thừa ở đầu và cuối chuỗi.",
      "Tạo văn bản đầu ra có định dạng bằng f-string, ví dụ `f\"Hello, {name}!\"`.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A string method is a built-in action you call on a string with a dot: `name.upper()` returns a NEW string in capital letters (it does not change `name` itself). `.lower()` converts to lowercase. `.strip()` removes leading/trailing spaces (and newlines) but leaves inner spaces alone, e.g. `\"  hi  \".strip()` gives `\"hi\"`. An f-string lets you drop variables straight into text using curly braces: `f\"Hello, {name}!\"` builds the string by substituting the current value of `name`.",
      descriptionVi:
        "Phương thức chuỗi là một hành động có sẵn, gọi bằng dấu chấm: `name.upper()` trả về một chuỗi MỚI viết hoa (không thay đổi `name` gốc). `.lower()` chuyển thành chữ thường. `.strip()` xoá khoảng trắng ở đầu/cuối (và ký tự xuống dòng) nhưng giữ nguyên khoảng trắng bên trong, ví dụ `\"  hi  \".strip()` cho ra `\"hi\"`. F-string cho phép chèn biến trực tiếp vào văn bản bằng dấu ngoặc nhọn: `f\"Hello, {name}!\"` tạo chuỗi bằng cách thay giá trị hiện tại của `name` vào.",
      glossary: [
        { en: "string method", vi: "phương thức chuỗi", note: "a built-in action called on a string with dot notation, e.g. `.upper()`" },
        { en: "`.upper()` / `.lower()`", vi: "`.upper()` / `.lower()`", note: "return a new string in all capitals or all lowercase" },
        { en: "`.strip()`", vi: "`.strip()`", note: "returns a new string with leading and trailing whitespace removed" },
        { en: "f-string", vi: "f-string", note: "a string prefixed with `f` that substitutes `{variable}` placeholders with their values" },
        { en: "immutable", vi: "bất biến", note: "strings cannot be changed in place — methods always return a new string" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-fri-mc-1",
          prompt: "What does `\"hello\".upper()` return?",
          promptVi: "`\"hello\".upper()` trả về gì?",
          options: ["\"hello\"", "\"HELLO\"", "\"Hello\"", "An error"],
          correctIndex: 1,
          explanation: "`.upper()` returns a new string with every letter converted to uppercase.",
          explanationVi: "`.upper()` trả về một chuỗi mới với mọi chữ cái được chuyển thành chữ hoa.",
        },
        {
          id: "w7-fri-mc-2",
          prompt: "What does `\"  Python  \".strip()` return?",
          promptVi: "`\"  Python  \".strip()` trả về gì?",
          options: ["\"  Python  \"", "\"Python\"", "\"Python  \"", "\"  Python\""],
          correctIndex: 1,
          explanation: "`.strip()` removes the whitespace from both the start and the end, leaving just \"Python\".",
          explanationVi: "`.strip()` xoá khoảng trắng ở cả đầu và cuối, chỉ còn lại \"Python\".",
        },
        {
          id: "w7-fri-mc-3",
          prompt: "If `name = \"Maya\"`, what does `f\"Hi, {name}!\"` produce?",
          promptVi: "Nếu `name = \"Maya\"`, `f\"Hi, {name}!\"` tạo ra gì?",
          options: ["\"Hi, {name}!\"", "\"Hi, name!\"", "\"Hi, Maya!\"", "An error"],
          correctIndex: 2,
          explanation: "The f-string substitutes the current value of `name` (\"Maya\") into the curly braces.",
          explanationVi: "F-string thay giá trị hiện tại của `name` (\"Maya\") vào vị trí dấu ngoặc nhọn.",
        },
      ],
      flashcards: [
        { id: "w7-fri-fc-1", front: "`.upper()`", frontVi: "`.upper()`", back: "Returns a new string in ALL CAPS.", backVi: "Trả về chuỗi mới viết HOA." },
        { id: "w7-fri-fc-2", front: "`.strip()`", frontVi: "`.strip()`", back: "Removes leading/trailing whitespace only.", backVi: "Chỉ xoá khoảng trắng ở đầu/cuối." },
        { id: "w7-fri-fc-3", front: "f-string syntax", frontVi: "Cú pháp f-string", back: "`f\"text {variable} text\"`", backVi: "`f\"text {variable} text\"`" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 12,
      exerciseNumber: "Exercise 1B — String Methods & Formatting",
      description:
        "Trace each snippet by hand, write down the value of every variable, then state the final printed output.",
      descriptionVi:
        "Theo dõi từng đoạn mã bằng tay, ghi lại giá trị của mỗi biến, rồi nêu kết quả in ra cuối cùng.",
      items: [
        {
          id: "w7-fri-ta-1",
          prompt:
            "Trace this code and state what is printed:\n```\nword = \"python\"\nshout = word.upper()\nprint(shout)\n```",
          promptVi:
            "Theo dõi đoạn mã sau và nêu kết quả in ra:\n```\nword = \"python\"\nshout = word.upper()\nprint(shout)\n```",
          multiline: true,
          placeholder: "word = ...\nshout = ...\nPrinted: ...",
        },
        {
          id: "w7-fri-ta-2",
          prompt:
            "Trace this code and state the final printed value. Remember `.strip()` only removes OUTER whitespace:\n```\nraw = \"   New Zealand   \"\nclean = raw.strip()\nprint(clean)\n```",
          promptVi:
            "Theo dõi đoạn mã sau và nêu giá trị in ra cuối cùng. Nhớ rằng `.strip()` chỉ xoá khoảng trắng BÊN NGOÀI:\n```\nraw = \"   New Zealand   \"\nclean = raw.strip()\nprint(clean)\n```",
          multiline: true,
          placeholder: "raw = ...\nclean = ...\nPrinted: ...",
        },
        {
          id: "w7-fri-ta-3",
          prompt:
            "Trace this f-string and state exactly what is printed:\n```\nname = \"Steve\"\nscore = 18\nprint(f\"{name} scored {score} points!\")\n```",
          promptVi:
            "Theo dõi f-string sau và nêu chính xác kết quả in ra:\n```\nname = \"Steve\"\nscore = 18\nprint(f\"{name} scored {score} points!\")\n```",
          multiline: true,
          placeholder: "Substituted values: ...\nPrinted: ...",
        },
      ],
    },
  },

  {
    id: "w7-sat-dialogue-punctuation",
    week: 7,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-21",
    subject: "english",
    title: "Narrative Dialogue Conventions & Punctuation",
    learningIntentions: ["Punctuate dialogue correctly, including commas before closing quotation marks.", "Start a new paragraph each time the speaker changes.", "Choose context-appropriate speech tags beyond 'said'."],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Spoken dialogue sits inside quotation marks, with the punctuation before the closing quote: \"I'm leaving,\" she said. A new paragraph begins every time the speaker changes. Vary \"said\" with precise speech tags (whispered, demanded, admitted) that match the tone.",
      glossary: [
        { en: "dialogue tag", vi: "", note: "the words identifying who is speaking, e.g. \"she said\"" },
        { en: "quotation marks", vi: "", note: "punctuation marks that enclose a speaker's exact words" },
        { en: "paragraph break", vi: "", note: "a new paragraph started each time the speaker changes" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-sat-dialogue-punctuation-mc-1",
          prompt: "Which sentence is punctuated correctly?",
          options: ["\"I'm leaving\" she said.", "\"I'm leaving,\" she said.", "\"I'm leaving.\" she said.", "\"I'm leaving\", she said."],
          correctIndex: 1,
          explanation: "The comma sits before the closing quotation mark, followed by the lowercase speech tag.",
        },
        {
          id: "w7-sat-dialogue-punctuation-mc-2",
          prompt: "When does a new paragraph begin in dialogue?",
          options: ["Every sentence", "Every time the speaker changes", "Only at the end of the scene", "Never"],
          correctIndex: 1,
          explanation: "A new paragraph signals to the reader that a different character is now speaking.",
        },
        {
          id: "w7-sat-dialogue-punctuation-mc-3",
          prompt: "Which speech tag best suits an angry character?",
          options: ["whispered", "said", "snapped", "wondered"],
          correctIndex: 2,
          explanation: "\"Snapped\" conveys sudden anger, unlike the neutral tags.",
        },
        {
          id: "w7-sat-dialogue-punctuation-mc-4",
          prompt: "Which sentence correctly punctuates a split quotation?",
          options: ["\"I think,\" he said, \"we should leave now.\"", "\"I think\" he said \"we should leave now.\"", "\"I think,\" he said. \"We should leave now\"", "\"I think, he said, we should leave now.\""],
          correctIndex: 0,
          explanation: "Each part of the split quotation keeps its own quotation marks, with commas separating the tag.",
        },
      ],
      flashcards: [
        { id: "w7-sat-dialogue-punctuation-fc-1", front: "Comma before closing quote", back: "\"I'm leaving,\" she said." },
        { id: "w7-sat-dialogue-punctuation-fc-2", front: "New paragraph rule", back: "Start a new paragraph every time the speaker changes" },
        { id: "w7-sat-dialogue-punctuation-fc-3", front: "Strong speech tags", back: "whispered, demanded, admitted, snapped" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 66,
      exerciseNumber: "Exercise 9A — Dialogue Punctuation",
      description:
        "Correctly format and punctuate each unpunctuated dialogue exchange, including paragraph breaks for speaker changes.",
      items: [
      {
        id: "w7-sat-dialogue-punctuation-ta-1",
        prompt: "Add correct punctuation: 'I cant believe it she shouted'",
        placeholder: "Type the corrected sentence...",
      },
      {
        id: "w7-sat-dialogue-punctuation-ta-2",
        prompt: "Punctuate this split quotation: 'Wait he said dont go yet'",
        placeholder: "Type the corrected sentence...",
      },
      {
        id: "w7-sat-dialogue-punctuation-ta-3",
        prompt: "Rewrite this exchange with a new paragraph for each speaker change: 'Are you coming asked Maya Steve said yes Ill be right there'",
        multiline: true,
        placeholder: "Your formatted dialogue...",
      },
      {
        id: "w7-sat-dialogue-punctuation-ta-4",
        prompt: "Replace the weak tag 'said' with a stronger, context-appropriate tag: 'Get out of my room!' he said.",
        placeholder: "Type your improved sentence...",
      },
      ],
    },
  },

  {
    id: "w7-sun-review",
    week: 7,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-22",
    subject: "maths",
    moduleId: "geometry",
    title: "Quadrilateral Review & Challenge",
    titleVi: "Ôn tập tứ giác & bài toán nâng cao",
    learningIntentions: [
      "Consolidate properties of rectangles, rhombuses, and parallelograms.",
      "Solve challenge problems combining quadrilateral properties.",
    ],
    learningIntentionsVi: [
      "Củng cố tính chất của hình chữ nhật, hình thoi và hình bình hành.",
      "Giải bài toán nâng cao kết hợp tính chất tứ giác.",
    ],
    video: weekVideo(7, "Quadrilateral Review", "Ôn tập tứ giác", 12),
    visualModel: {
      description:
        "Week 7 summary: rectangle (4 right angles), rhombus (4 equal sides), parallelogram (opposite sides parallel and equal).",
      descriptionVi:
        "Tóm tắt Tuần 7: hình chữ nhật (4 góc vuông), hình thoi (4 cạnh bằng nhau), hình bình hành (cạnh đối song song và bằng nhau).",
      glossary: [
        { en: "review", vi: "ôn tập", note: "revisiting the week's quadrilaterals" },
        { en: "challenge", vi: "bài nâng cao", note: "a harder problem combining quadrilaterals" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-sun-mc-1",
          prompt: "A rhombus has side $9\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình thoi có cạnh $9\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$18\\text{ cm}$", "$27\\text{ cm}$", "$36\\text{ cm}$", "$45\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 4 \\times 9 = 36\\text{ cm}$.",
          explanationVi: "Chu vi $= 4 \\times 9 = 36\\text{ cm}$.",
        },
        {
          id: "w7-sun-mc-2",
          prompt: "A rectangle has perimeter $30\\text{ cm}$ and length $10\\text{ cm}$. What is its width?",
          promptVi: "Hình chữ nhật có chu vi $30\\text{ cm}$ và chiều dài $10\\text{ cm}$. Chiều rộng là bao nhiêu?",
          options: ["$3\\text{ cm}$", "$5\\text{ cm}$", "$10\\text{ cm}$", "$15\\text{ cm}$"],
          correctIndex: 1,
          explanation: "$2(10 + w) = 30 \\Rightarrow 10 + w = 15 \\Rightarrow w = 5\\text{ cm}$.",
          explanationVi: "$2(10 + w) = 30 \\Rightarrow 10 + w = 15 \\Rightarrow w = 5\\text{ cm}$.",
        },
        {
          id: "w7-sun-mc-3",
          prompt: "Which quadrilateral has opposite sides parallel but no right angles?",
          promptVi: "Tứ giác nào có cạnh đối song song nhưng không có góc vuông?",
          options: ["Rectangle", "Square", "Rhombus (non-square)", "Trapezoid"],
          correctIndex: 2,
          explanation: "A non-square rhombus has parallel opposite sides but no right angles.",
          explanationVi: "Hình thoi không phải hình vuông có cạnh đối song song nhưng không có góc vuông.",
        },
      ],
      flashcards: [
        { id: "w7-sun-fc-1", front: "Rectangle perimeter", frontVi: "Chu vi hình chữ nhật", back: "$2(l + w)$", backVi: "$2(l + w)$" },
        { id: "w7-sun-fc-2", front: "Rhombus perimeter", frontVi: "Chu vi hình thoi", back: "$4s$", backVi: "$4s$" },
        { id: "w7-sun-fc-3", front: "Parallelogram perimeter", frontVi: "Chu vi hình bình hành", back: "$2(a + b)$", backVi: "$2(a + b)$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(7, 4, "Mixed quadrilateral review and challenge problems.", "Ôn tập tứ giác tổng hợp và bài toán nâng cao.", [
      {
        id: "w7-sun-quadrilateral-review-ta-1",
        prompt: "A rectangle has length $12\\text{ cm}$ and width $5\\text{ cm}$. Find its perimeter and area.",
        promptVi: "Hình chữ nhật có chiều dài $12\\text{ cm}$ và chiều rộng $5\\text{ cm}$. Tính chu vi và diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Perimeter is $2(l+w)$; area is $l \\times w$. Answer: Perimeter $=34\\text{ cm}$, area $=60\\text{ cm}^2$.",
      },
      {
        id: "w7-sun-quadrilateral-review-ta-2",
        prompt: "A rhombus has perimeter $44\\text{ cm}$. Find its side length.",
        promptVi: "Hình thoi có chu vi $44\\text{ cm}$. Tính độ dài cạnh.",
        multiline: true,
        sampleAnswer: "Hint: Divide the perimeter by 4. Answer: $11\\text{ cm}$, since $44 \\div 4 = 11$.",
      },
      {
        id: "w7-sun-quadrilateral-review-ta-3",
        prompt: "A parallelogram has one side $13\\text{ cm}$ and perimeter $38\\text{ cm}$. Find the other side.",
        promptVi: "Hình bình hành có một cạnh $13\\text{ cm}$ và chu vi $38\\text{ cm}$. Tính cạnh còn lại.",
        multiline: true,
        sampleAnswer: "Hint: Set up $2(13+b)=38$. Answer: $6\\text{ cm}$, since $13+b=19$ gives $b=6$.",
      },
      {
        id: "w7-sun-quadrilateral-review-ta-4",
        prompt: "Describe, in words, the hierarchy linking squares, rectangles, rhombuses, and parallelograms.",
        promptVi: "Mô tả bằng lời sơ đồ phân cấp liên kết hình vuông, hình chữ nhật, hình thoi và hình bình hành.",
        multiline: true,
        sampleAnswer: "Hint: Start from the most general shape and work toward the most specific. Answer: Parallelogram is the general case; rectangles (equal angles) and rhombuses (equal sides) are each special parallelograms; a square is both at once, so it is a special case of each.",
      },
    ]),
  },
];

const WEEK8_LESSONS: Lesson[] = [
  {
    id: "w8-mon-parallel-structure",
    week: 8,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-23",
    subject: "english",
    title: "Parallel Structure",
    learningIntentions: [
      "Recognise parallel structure: matching grammatical form across items in a list or series.",
      "Identify faulty parallelism in lists, comparisons, and sentences with correlative conjunctions (e.g. both...and, either...or).",
      "Rewrite sentences to fix broken parallel structure by matching verb forms, noun forms, or phrase types.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Parallel structure means using the same grammatical form for each item in a list or series. Non-parallel: \"I like running, swimming, and to bike.\" Parallel: \"I like running, swimming, and biking.\" The same rule applies to comparisons (\"faster than reading\" not \"faster than to read\") and to correlative conjunctions (\"both quick and thorough\").",
      glossary: [
        { en: "parallel structure", vi: "", note: "using the same grammatical form for each item in a list or series" },
        { en: "faulty parallelism", vi: "", note: "when items in a list or series do not share the same grammatical form" },
        { en: "correlative conjunctions", vi: "", note: "paired linking words such as both...and, either...or, not only...but also" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-mon-parallel-structure-mc-1",
          prompt: "Which sentence uses correct parallel structure?",
          options: ["I like running, swimming, and to bike.", "I like running, swimming, and biking.", "I like to run, swimming, and biking.", "I like run, swim, and biking."],
          correctIndex: 1,
          explanation: "All three items match the same \"-ing\" form: running, swimming, biking.",
        },
        {
          id: "w8-mon-parallel-structure-mc-2",
          prompt: "Which sentence has faulty parallelism?",
          options: ["She enjoys reading, writing, and painting.", "The coach is strict, fair, and encouraging.", "He wanted to win the race, to break the record, and celebrating with his team.", "They walked, talked, and laughed together."],
          correctIndex: 2,
          explanation: "The first two items use \"to + verb\" but the third switches to \"-ing\" (celebrating) — it should be \"to celebrate\".",
        },
        {
          id: "w8-mon-parallel-structure-mc-3",
          prompt: "Which correction fixes the faulty parallelism in: 'The job requires typing, filing, and to answer phones.'?",
          options: ["The job requires typing, filing, and answering phones.", "The job requires to type, filing, and answering phones.", "The job requires typing, to file, and to answer phones.", "The job requires type, file, and answer phones."],
          correctIndex: 0,
          explanation: "All three duties should share the same \"-ing\" form: typing, filing, answering.",
        },
        {
          id: "w8-mon-parallel-structure-mc-4",
          prompt: "Which sentence correctly uses a correlative conjunction with parallel structure?",
          options: ["She is both talented and hardworking.", "She is both talented and she works hard.", "She is both talented as well as hardworking.", "She is both talent and hardworking."],
          correctIndex: 0,
          explanation: "\"Both...and\" should join two matching grammatical forms — here, two adjectives: talented and hardworking.",
        },
      ],
      flashcards: [
        { id: "w8-mon-parallel-structure-fc-1", front: "Parallel structure", back: "Using the same grammatical form for every item in a list or series." },
        { id: "w8-mon-parallel-structure-fc-2", front: "Faulty parallelism example", back: "\"I like running, swimming, and to bike\" — mixes -ing and to + verb forms." },
        { id: "w8-mon-parallel-structure-fc-3", front: "Correlative conjunctions", back: "Paired words like both...and, either...or, not only...but also — must join matching forms." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 74,
      exerciseNumber: "Exercise 10B — Parallel Structure",
      description:
        "Identify and correct faulty parallel structure in lists, comparisons, and sentences with correlative conjunctions.",
      items: [
      {
        id: "w8-mon-parallel-structure-ta-1",
        prompt: "Rewrite this sentence to fix the faulty parallelism: 'My hobbies are reading, hiking, and to cook.'",
        multiline: true,
        placeholder: "Type your corrected sentence...",
      },
      {
        id: "w8-mon-parallel-structure-ta-2",
        prompt: "Rewrite this sentence to fix the faulty parallelism: 'The manager asked us to arrive early, finishing our tasks, and to clean the office.'",
        multiline: true,
        placeholder: "Type your corrected sentence...",
      },
      {
        id: "w8-mon-parallel-structure-ta-3",
        prompt: "Rewrite this sentence to fix the faulty parallelism: 'She is not only intelligent but also she is kind.'",
        multiline: true,
        placeholder: "Type your corrected sentence...",
      },
      {
        id: "w8-mon-parallel-structure-ta-4",
        prompt: "Rewrite this sentence to fix the faulty parallelism: 'The recipe says to chop the onions, dicing the tomatoes, and mix the sauce.'",
        multiline: true,
        placeholder: "Type your corrected sentence...",
      },
      ],
    },
  },
  {
    id: "w8-tue-introductions-hooks",
    week: 8,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-24",
    subject: "english",
    title: "Introductions & Hooks",
    learningIntentions: [
      "Identify three common hook types: a question, a surprising statistic, and a short anecdote.",
      "Explain the purpose of a hook: to grab the reader's attention in the opening sentence(s).",
      "Locate the thesis statement's typical position at the end of an introduction.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "An introduction has three jobs: hook the reader, give background context, and state the thesis. A hook can be a question (\"Have you ever wondered...?\"), a surprising statistic (\"Nearly 90% of...\"), or a short anecdote (a brief story). The thesis statement — the essay's main argument — usually comes last, as the final sentence of the introduction, after the hook and context have prepared the reader for it.",
      glossary: [
        { en: "hook", vi: "", note: "the opening sentence(s) designed to grab the reader's attention" },
        { en: "anecdote", vi: "", note: "a short, relevant story used to draw the reader in" },
        { en: "thesis statement", vi: "", note: "the sentence that states the essay's main argument, usually at the end of the introduction" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-tue-introductions-hooks-mc-1",
          prompt: "Which opening sentence uses a question hook?",
          options: ["Have you ever wondered why the sky turns orange at sunset?", "The sky turns orange because of light scattering.", "Sunsets are beautiful.", "In conclusion, sunsets are caused by scattering."],
          correctIndex: 0,
          explanation: "It opens with a direct question aimed at the reader.",
        },
        {
          id: "w8-tue-introductions-hooks-mc-2",
          prompt: "Which opening sentence uses a surprising-statistic hook?",
          options: ["Once upon a time, I visited the beach.", "Nearly 90% of marine litter is plastic.", "The beach was sunny.", "This essay will discuss ocean pollution."],
          correctIndex: 1,
          explanation: "It opens with a striking number to grab the reader's attention.",
        },
        {
          id: "w8-tue-introductions-hooks-mc-3",
          prompt: "Which opening sentence uses an anecdote hook?",
          options: ["Studies show exercise improves memory.", "Is exercise really good for your brain?", "Last winter, I ran my first marathon shakily but proudly.", "This essay will explain the benefits of exercise."],
          correctIndex: 2,
          explanation: "It opens with a short personal story, which is an anecdote.",
        },
        {
          id: "w8-tue-introductions-hooks-mc-4",
          prompt: "Where does the thesis statement usually appear in an introduction?",
          options: ["As the very first sentence", "In the middle, before the hook", "As the final sentence, after the hook and context", "It is never included in the introduction"],
          correctIndex: 2,
          explanation: "The thesis usually comes last, after the hook and background context have prepared the reader for the essay's main argument.",
        },
      ],
      flashcards: [
        { id: "w8-tue-introductions-hooks-fc-1", front: "Hook", back: "The opening sentence(s) that grab the reader's attention." },
        { id: "w8-tue-introductions-hooks-fc-2", front: "Three hook types", back: "A question, a surprising statistic, or a short anecdote." },
        { id: "w8-tue-introductions-hooks-fc-3", front: "Thesis statement position", back: "Usually the final sentence of the introduction, after the hook and context." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 75,
      exerciseNumber: "Exercise 10C — Introductions & Hooks",
      description:
        "Write hooks of different types and place a thesis statement correctly within an introduction.",
      items: [
      {
        id: "w8-tue-introductions-hooks-ta-1",
        prompt: "Write a question hook for an essay about recycling.",
        multiline: true,
        placeholder: "Type your hook...",
      },
      {
        id: "w8-tue-introductions-hooks-ta-2",
        prompt: "Write a surprising-statistic hook for an essay about screen time.",
        multiline: true,
        placeholder: "Type your hook...",
      },
      {
        id: "w8-tue-introductions-hooks-ta-3",
        prompt: "Write a short anecdote hook (2-3 sentences) for an essay about overcoming a challenge.",
        multiline: true,
        placeholder: "Type your hook...",
      },
      {
        id: "w8-tue-introductions-hooks-ta-4",
        prompt: "Write a complete introduction (a hook, one sentence of context, and a thesis statement) for an essay about the importance of sleep.",
        multiline: true,
        placeholder: "Type your introduction...",
      },
      ],
    },
  },
  {
    id: "w8-wed-area-parallelogram-rhombus",
    week: 8,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-25",
    subject: "maths",
    moduleId: "geometry",
    title: "Area of Parallelograms and Rhombuses",
    titleVi: "Diện tích hình bình hành và hình thoi",
    learningIntentions: [
      "Calculate the area of a parallelogram: base × height.",
      "Calculate the area of a rhombus using its diagonals.",
    ],
    learningIntentionsVi: [
      "Tính diện tích hình bình hành: đáy × chiều cao.",
      "Tính diện tích hình thoi bằng hai đường chéo.",
    ],
    video: weekVideo(8, "Area of Parallelograms and Rhombuses", "Diện tích hình bình hành và hình thoi", 11),
    visualModel: {
      description:
        "Parallelogram area $= b \\times h$ (base × perpendicular height). Rhombus area $= \\frac{1}{2} d_1 d_2$ (half the product of the diagonals).",
      descriptionVi:
        "Diện tích hình bình hành $= b \\times h$ (đáy × chiều cao). Diện tích hình thoi $= \\frac{1}{2} d_1 d_2$ (nửa tích hai đường chéo).",
      glossary: [
        { en: "base", vi: "đáy", note: "the side a shape stands on" },
        { en: "height", vi: "chiều cao", note: "the perpendicular distance from base to top" },
        { en: "diagonal", vi: "đường chéo", note: "a line joining two non-adjacent vertices" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-wed-mc-1",
          prompt: "A parallelogram has base $8\\text{ cm}$ and height $5\\text{ cm}$. What is its area?",
          promptVi: "Hình bình hành có đáy $8\\text{ cm}$ và chiều cao $5\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$13\\text{ cm}^2$", "$26\\text{ cm}^2$", "$40\\text{ cm}^2$", "$80\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 8 \\times 5 = 40\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 8 \\times 5 = 40\\text{ cm}^2$.",
        },
        {
          id: "w8-wed-mc-2",
          prompt: "A rhombus has diagonals $6\\text{ cm}$ and $8\\text{ cm}$. What is its area?",
          promptVi: "Hình thoi có hai đường chéo $6\\text{ cm}$ và $8\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$14\\text{ cm}^2$", "$24\\text{ cm}^2$", "$48\\text{ cm}^2$", "$28\\text{ cm}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2} \\times 6 \\times 8 = 24\\text{ cm}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2} \\times 6 \\times 8 = 24\\text{ cm}^2$.",
        },
        {
          id: "w8-wed-mc-3",
          prompt: "Which formula gives the area of a parallelogram?",
          promptVi: "Công thức nào cho diện tích hình bình hành?",
          options: ["$b \\times h$", "$\\frac{1}{2} b h$", "$2(b + h)$", "$b + h$"],
          correctIndex: 0,
          explanation: "Area of a parallelogram is base × height.",
          explanationVi: "Diện tích hình bình hành là đáy × chiều cao.",
        },
      ],
      flashcards: [
        { id: "w8-wed-fc-1", front: "Area of parallelogram", frontVi: "Diện tích hình bình hành", back: "$b \\times h$", backVi: "$b \\times h$" },
        { id: "w8-wed-fc-2", front: "Area of rhombus", frontVi: "Diện tích hình thoi", back: "$\\frac{1}{2} d_1 d_2$", backVi: "$\\frac{1}{2} d_1 d_2$" },
        { id: "w8-wed-fc-3", front: "Height of a parallelogram", frontVi: "Chiều cao hình bình hành", back: "Perpendicular distance from base to top", backVi: "Khoảng cách vuông góc từ đáy lên đỉnh" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(8, 2, "Calculate areas of parallelograms and rhombuses.", "Tính diện tích hình bình hành và hình thoi.", [
      {
        id: "w8-wed-area-parallelogram-rhombus-ta-1",
        prompt: "A parallelogram has base $14\\text{ cm}$ and height $6\\text{ cm}$. Find its area.",
        promptVi: "Hình bình hành có đáy $14\\text{ cm}$ và chiều cao $6\\text{ cm}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is base × height. Answer: $84\\text{ cm}^2$, since $14 \\times 6 = 84$.",
      },
      {
        id: "w8-wed-area-parallelogram-rhombus-ta-2",
        prompt: "A rhombus has diagonals $9\\text{ cm}$ and $12\\text{ cm}$. Find its area.",
        promptVi: "Hình thoi có hai đường chéo $9\\text{ cm}$ và $12\\text{ cm}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is half the product of the diagonals. Answer: $54\\text{ cm}^2$, since $\\frac{1}{2} \\times 9 \\times 12 = 54$.",
      },
      {
        id: "w8-wed-area-parallelogram-rhombus-ta-3",
        prompt: "A parallelogram has area $56\\text{ cm}^2$ and base $8\\text{ cm}$. Find its height.",
        promptVi: "Hình bình hành có diện tích $56\\text{ cm}^2$ và đáy $8\\text{ cm}$. Tính chiều cao.",
        multiline: true,
        sampleAnswer: "Hint: Divide the area by the base. Answer: $7\\text{ cm}$, since $56 \\div 8 = 7$.",
      },
      {
        id: "w8-wed-area-parallelogram-rhombus-ta-4",
        prompt: "A rhombus has area $40\\text{ cm}^2$ and one diagonal $10\\text{ cm}$. Find the other diagonal.",
        promptVi: "Hình thoi có diện tích $40\\text{ cm}^2$ và một đường chéo $10\\text{ cm}$. Tính đường chéo còn lại.",
        multiline: true,
        sampleAnswer: "Hint: Use $\\frac{1}{2} d_1 d_2 = 40$ with $d_1=10$. Answer: $8\\text{ cm}$, since $\\frac{1}{2}\\times10\\times d_2=40$ gives $d_2=8$.",
      },
    ]),
  },
  {
    id: "w8-thu-area-trapezoid",
    week: 8,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-26",
    subject: "maths",
    moduleId: "geometry",
    title: "Area of Trapezoids",
    titleVi: "Diện tích hình thang",
    learningIntentions: [
      "Calculate the area of a trapezoid using the formula $\\frac{1}{2}(a + b)h$.",
      "Solve real-world trapezoid area problems.",
    ],
    learningIntentionsVi: [
      "Tính diện tích hình thang bằng công thức $\\frac{1}{2}(a + b)h$.",
      "Giải bài toán thực tế về diện tích hình thang.",
    ],
    video: weekVideo(8, "Area of Trapezoids", "Diện tích hình thang", 11),
    visualModel: {
      description:
        "Trapezoid area $= \\frac{1}{2}(a + b)h$, where $a$ and $b$ are the parallel sides and $h$ is the perpendicular height.",
      descriptionVi:
        "Diện tích hình thang $= \\frac{1}{2}(a + b)h$, với $a$ và $b$ là hai đáy song song và $h$ là chiều cao.",
      glossary: [
        { en: "trapezoid", vi: "hình thang", note: "a quadrilateral with one pair of parallel sides" },
        { en: "parallel sides", vi: "hai đáy song song", note: "the two sides of a trapezoid that are parallel" },
        { en: "height", vi: "chiều cao", note: "the perpendicular distance between the parallel sides" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-thu-mc-1",
          prompt: "A trapezoid has parallel sides $6\\text{ cm}$ and $10\\text{ cm}$, height $4\\text{ cm}$. What is its area?",
          promptVi: "Hình thang có hai đáy $6\\text{ cm}$ và $10\\text{ cm}$, chiều cao $4\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$20\\text{ cm}^2$", "$32\\text{ cm}^2$", "$40\\text{ cm}^2$", "$64\\text{ cm}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2}(6 + 10) \\times 4 = 32\\text{ cm}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2}(6 + 10) \\times 4 = 32\\text{ cm}^2$.",
        },
        {
          id: "w8-thu-mc-2",
          prompt: "Which formula gives the area of a trapezoid?",
          promptVi: "Công thức nào cho diện tích hình thang?",
          options: ["$a \\times b$", "$\\frac{1}{2}(a + b)h$", "$2(a + b)$", "$a + b + h$"],
          correctIndex: 1,
          explanation: "Area of a trapezoid is $\\frac{1}{2}(a + b)h$.",
          explanationVi: "Diện tích hình thang là $\\frac{1}{2}(a + b)h$.",
        },
        {
          id: "w8-thu-mc-3",
          prompt: "A trapezoid has parallel sides $5\\text{ m}$ and $7\\text{ m}$, height $3\\text{ m}$. What is its area?",
          promptVi: "Hình thang có hai đáy $5\\text{ m}$ và $7\\text{ m}$, chiều cao $3\\text{ m}$. Diện tích là bao nhiêu?",
          options: ["$15\\text{ m}^2$", "$18\\text{ m}^2$", "$21\\text{ m}^2$", "$36\\text{ m}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2}(5 + 7) \\times 3 = 18\\text{ m}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2}(5 + 7) \\times 3 = 18\\text{ m}^2$.",
        },
      ],
      flashcards: [
        { id: "w8-thu-fc-1", front: "Area of trapezoid", frontVi: "Diện tích hình thang", back: "$\\frac{1}{2}(a + b)h$", backVi: "$\\frac{1}{2}(a + b)h$" },
        { id: "w8-thu-fc-2", front: "Trapezoid parallel sides", frontVi: "Hai đáy hình thang", back: "The two sides that are parallel", backVi: "Hai cạnh song song" },
        { id: "w8-thu-fc-3", front: "Height of trapezoid", frontVi: "Chiều cao hình thang", back: "Perpendicular distance between the parallel sides", backVi: "Khoảng cách vuông góc giữa hai đáy" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(8, 3, "Calculate areas of trapezoids and solve real-world problems.", "Tính diện tích hình thang và giải bài toán thực tế.", [
      {
        id: "w8-thu-area-trapezoid-ta-1",
        prompt: "A trapezoid has parallel sides $7\\text{ cm}$ and $11\\text{ cm}$, height $5\\text{ cm}$. Find its area.",
        promptVi: "Hình thang có hai đáy $7\\text{ cm}$ và $11\\text{ cm}$, chiều cao $5\\text{ cm}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is $\\frac{1}{2}(a+b)h$. Answer: $45\\text{ cm}^2$, since $\\frac{1}{2}(7+11)\\times5=45$.",
      },
      {
        id: "w8-thu-area-trapezoid-ta-2",
        prompt: "A trapezoid has area $60\\text{ cm}^2$ and parallel sides $8\\text{ cm}$ and $12\\text{ cm}$. Find its height.",
        promptVi: "Hình thang có diện tích $60\\text{ cm}^2$ và hai đáy $8\\text{ cm}$ và $12\\text{ cm}$. Tính chiều cao.",
        multiline: true,
        sampleAnswer: "Hint: Use $\\frac{1}{2}(8+12)h=60$. Answer: $6\\text{ cm}$, since $\\frac{1}{2}\\times20\\times h=60$ gives $h=6$.",
      },
      {
        id: "w8-thu-area-trapezoid-ta-3",
        prompt: "A trapezoid has parallel sides $10\\text{ m}$ and $6\\text{ m}$, height $3\\text{ m}$. Find its area.",
        promptVi: "Hình thang có hai đáy $10\\text{ m}$ và $6\\text{ m}$, chiều cao $3\\text{ m}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is $\\frac{1}{2}(a+b)h$. Answer: $24\\text{ m}^2$, since $\\frac{1}{2}(10+6)\\times3=24$.",
      },
      {
        id: "w8-thu-area-trapezoid-ta-4",
        prompt: "A trapezoid has area $45\\text{ cm}^2$, height $6\\text{ cm}$, and one parallel side $8\\text{ cm}$. Find the other parallel side.",
        promptVi: "Hình thang có diện tích $45\\text{ cm}^2$, chiều cao $6\\text{ cm}$, một đáy $8\\text{ cm}$. Tính đáy còn lại.",
        multiline: true,
        sampleAnswer: "Hint: Use $\\frac{1}{2}(8+b)\\times6=45$. Answer: $7\\text{ cm}$, since $8+b=15$ gives $b=7$.",
      },
    ]),
  },
  {
    id: "w8-fri-debugging",
    week: 8,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-27",
    subject: "stem",
    title: "Debugging & Reading Error Messages",
    titleVi: "Gỡ lỗi & Đọc thông báo lỗi",
    learningIntentions: [
      "Identify common Python error types: SyntaxError, NameError, and IndentationError.",
      "Read a traceback to find the line number where an error occurred.",
      "Fix simple bugs by matching the error message to the broken line of code.",
    ],
    learningIntentionsVi: [
      "Nhận biết các loại lỗi Python phổ biến: SyntaxError, NameError và IndentationError.",
      "Đọc traceback để tìm ra dòng lệnh xảy ra lỗi.",
      "Sửa các lỗi đơn giản bằng cách đối chiếu thông báo lỗi với dòng mã bị lỗi.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A traceback shows the chain of events that led to an error, with the most useful information at the bottom: the error type, a short message, and the line number where Python stopped. Read it bottom-up: find the last line of your own code it mentions, then match that line against the error type. A `SyntaxError` means the code breaks Python's grammar (e.g. a missing colon). A `NameError` means a name was used before it existed. An `IndentationError` means the spacing before a line is inconsistent with the block it belongs to.",
      descriptionVi:
        "Traceback hiển thị chuỗi sự kiện dẫn đến lỗi, với thông tin hữu ích nhất ở phía dưới cùng: loại lỗi, một thông báo ngắn, và số dòng nơi Python dừng lại. Hãy đọc từ dưới lên: tìm dòng mã của bạn được nhắc đến cuối cùng, rồi đối chiếu dòng đó với loại lỗi. `SyntaxError` nghĩa là mã vi phạm ngữ pháp của Python (ví dụ thiếu dấu hai chấm). `NameError` nghĩa là một tên được dùng trước khi nó tồn tại. `IndentationError` nghĩa là khoảng cách thụt lề trước một dòng không khớp với khối lệnh mà nó thuộc về.",
      glossary: [
        { en: "SyntaxError", vi: "Lỗi cú pháp", note: "raised when code breaks Python's grammar rules, e.g. a missing colon" },
        { en: "NameError", vi: "Lỗi tên chưa định nghĩa", note: "raised when a variable or function name is used before it exists" },
        { en: "IndentationError", vi: "Lỗi thụt lề", note: "raised when code blocks are not indented consistently" },
        { en: "traceback", vi: "dấu vết lỗi", note: "the report Python prints showing where and why an error happened" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-fri-mc-1",
          prompt: "Which error does this code raise?\n```\nif x > 5\n    print(\"big\")\n```",
          promptVi: "Đoạn mã sau gây ra lỗi gì?\n```\nif x > 5\n    print(\"big\")\n```",
          options: ["SyntaxError", "NameError", "IndentationError", "No error"],
          correctIndex: 0,
          explanation: "The `if` line is missing a colon `:` at the end, which breaks Python's grammar rules — a SyntaxError.",
          explanationVi: "Dòng `if` thiếu dấu hai chấm `:` ở cuối, vi phạm ngữ pháp của Python — đây là SyntaxError.",
        },
        {
          id: "w8-fri-mc-2",
          prompt: "Which error does this code raise?\n```\nprint(total)\ntotal = 5\n```",
          promptVi: "Đoạn mã sau gây ra lỗi gì?\n```\nprint(total)\ntotal = 5\n```",
          options: ["SyntaxError", "NameError", "IndentationError", "No error"],
          correctIndex: 1,
          explanation: "`total` is used in `print(total)` before it has been assigned a value, so Python raises a NameError.",
          explanationVi: "`total` được dùng trong `print(total)` trước khi được gán giá trị, nên Python báo lỗi NameError.",
        },
        {
          id: "w8-fri-mc-3",
          prompt: "Which error does this code raise?\n```\nfor i in range(3):\nprint(i)\n```",
          promptVi: "Đoạn mã sau gây ra lỗi gì?\n```\nfor i in range(3):\nprint(i)\n```",
          options: ["SyntaxError", "NameError", "IndentationError", "No error"],
          correctIndex: 2,
          explanation: "The body of the `for` loop must be indented; `print(i)` has no indentation, so Python raises an IndentationError.",
          explanationVi: "Thân vòng lặp `for` phải được thụt lề; `print(i)` không có thụt lề, nên Python báo lỗi IndentationError.",
        },
      ],
      flashcards: [
        { id: "w8-fri-fc-1", front: "SyntaxError", frontVi: "SyntaxError", back: "Code breaks Python's grammar rules (e.g. a missing colon or bracket).", backVi: "Mã vi phạm ngữ pháp của Python (ví dụ thiếu dấu hai chấm hoặc dấu ngoặc)." },
        { id: "w8-fri-fc-2", front: "NameError", frontVi: "NameError", back: "A variable or function name is used before it is defined.", backVi: "Một tên biến hoặc hàm được dùng trước khi nó được định nghĩa." },
        { id: "w8-fri-fc-3", front: "Reading a traceback", frontVi: "Đọc traceback", back: "Start at the bottom: note the error type and line number, then check that line in your code.", backVi: "Bắt đầu từ dưới lên: ghi lại loại lỗi và số dòng, rồi kiểm tra dòng đó trong mã của bạn." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 56,
      exerciseNumber: "Exercise 8B — Debugging & Tracebacks",
      description:
        "Read each buggy program, identify the error type and the broken line, then write the corrected code.",
      descriptionVi:
        "Đọc từng chương trình bị lỗi, xác định loại lỗi và dòng bị lỗi, sau đó viết lại mã đã sửa.",
      items: [
        {
          id: "w8-fri-ta-1",
          prompt:
            "This code has a bug. Identify the error type, the line number, and write the corrected code:\n```\n1: x = 10\n2: if x > 5\n3:     print(\"big\")\n```",
          promptVi:
            "Đoạn mã sau có lỗi. Xác định loại lỗi, số dòng, và viết lại mã đã sửa:\n```\n1: x = 10\n2: if x > 5\n3:     print(\"big\")\n```",
          multiline: true,
          placeholder: "Error type: ...\nLine: ...\nCorrected code: ...",
        },
        {
          id: "w8-fri-ta-2",
          prompt:
            "This code has a bug. Identify the error type, the line number, and write the corrected code:\n```\n1: print(score)\n2: score = 90\n```",
          promptVi:
            "Đoạn mã sau có lỗi. Xác định loại lỗi, số dòng, và viết lại mã đã sửa:\n```\n1: print(score)\n2: score = 90\n```",
          multiline: true,
          placeholder: "Error type: ...\nLine: ...\nCorrected code: ...",
        },
        {
          id: "w8-fri-ta-3",
          prompt:
            "This code has a bug. Identify the error type, the line number, and write the corrected code:\n```\n1: for i in range(3):\n2: print(i)\n```",
          promptVi:
            "Đoạn mã sau có lỗi. Xác định loại lỗi, số dòng, và viết lại mã đã sửa:\n```\n1: for i in range(3):\n2: print(i)\n```",
          multiline: true,
          placeholder: "Error type: ...\nLine: ...\nCorrected code: ...",
        },
      ],
    },
  },

  {
    id: "w8-sat-cohesion-and-transitions",
    week: 8,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-28",
    subject: "english",
    title: "Cohesion, Transitions & Sentence Variety",
    learningIntentions: ["Use semicolons to join two closely related independent clauses.", "Use em-dashes for emphasis or a sudden break in thought.", "Avoid repetitive sentence openers and keep pronoun references clear."],
    video: {
      title: "Introduction to the semicolon | The Colon and semicolon | Punctuation | Khan Academy",
      videoUrlEn: "41XNKfR56OY",
      videoUrlVi: "",
      durationMinutes: 4,
    },
    visualModel: {
      description:
        "A semicolon joins two independent clauses that are closely related, without a conjunction: \"The storm passed; the sun returned.\" An em-dash (—) creates a sudden break or adds emphasis: \"She opened the door — and froze.\" Varying sentence openers and keeping pronouns clearly linked to their nouns keeps writing cohesive.",
      glossary: [
        { en: "semicolon", vi: "", note: "joins two closely related independent clauses without a conjunction" },
        { en: "em-dash", vi: "", note: "a long dash (—) used for emphasis or a sudden break in thought" },
        { en: "pronoun reference", vi: "", note: "a pronoun must clearly refer back to one specific noun" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-sat-cohesion-and-transitions-mc-1",
          prompt: "Which sentence uses a semicolon correctly?",
          options: ["The storm passed; the sun returned.", "The storm passed; because the sun returned.", "The storm; passed the sun returned.", "The storm passed the sun; returned."],
          correctIndex: 0,
          explanation: "It joins two closely related independent clauses without a conjunction.",
        },
        {
          id: "w8-sat-cohesion-and-transitions-mc-2",
          prompt: "Which sentence uses an em-dash for emphasis?",
          options: ["She opened the door, and froze.", "She opened the door — and froze.", "She opened the door; and froze.", "She opened the door, froze."],
          correctIndex: 1,
          explanation: "The em-dash creates a sudden, emphatic break before \"and froze.\"",
        },
        {
          id: "w8-sat-cohesion-and-transitions-mc-3",
          prompt: "Which sentence has an unclear pronoun reference?",
          options: ["Steve told Maya that he was late.", "Steve told his brother that he was late.", "Steve was late, so he apologised.", "Steve apologised for being late."],
          correctIndex: 1,
          explanation: "\"He\" could refer to Steve or his brother — it is unclear.",
        },
        {
          id: "w8-sat-cohesion-and-transitions-mc-4",
          prompt: "Which paragraph opener shows the LEAST sentence variety?",
          options: ["The team trained. The team won. The team celebrated.", "After training hard, the team won and celebrated.", "The team, who trained hard, won and celebrated.", "Having trained hard, the team won and celebrated."],
          correctIndex: 0,
          explanation: "Starting every sentence with \"The team\" is repetitive.",
        },
      ],
      flashcards: [
        { id: "w8-sat-cohesion-and-transitions-fc-1", front: "Semicolon rule", back: "Joins two closely related independent clauses, no conjunction needed" },
        { id: "w8-sat-cohesion-and-transitions-fc-2", front: "Em-dash use", back: "Creates emphasis or a sudden break in thought" },
        { id: "w8-sat-cohesion-and-transitions-fc-3", front: "Pronoun clarity", back: "Every pronoun must clearly point back to one specific noun" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 72,
      exerciseNumber: "Exercise 10A — Cohesion & Transitions",
      description:
        "Apply semicolons correctly, rewrite repetitive sentence openers, and fix unclear pronoun references.",
      items: [
      {
        id: "w8-sat-cohesion-and-transitions-ta-1",
        prompt: "Join these two sentences with a semicolon: 'The library was quiet. Steve could finally concentrate.'",
        placeholder: "Type your joined sentence...",
      },
      {
        id: "w8-sat-cohesion-and-transitions-ta-2",
        prompt: "Rewrite this paragraph opener so each sentence starts differently: 'Steve ran to school. Steve was late. Steve apologised to his teacher.'",
        multiline: true,
        placeholder: "Your rewritten paragraph...",
      },
      {
        id: "w8-sat-cohesion-and-transitions-ta-3",
        prompt: "Fix the unclear pronoun reference: 'When Steve met his father at the shop, he bought some bread.'",
        placeholder: "Type the corrected sentence...",
      },
      {
        id: "w8-sat-cohesion-and-transitions-ta-4",
        prompt: "Add an em-dash to this sentence for emphasis: 'She looked inside the box and found something she never expected a letter from her sister.'",
        placeholder: "Type your sentence with an em-dash...",
      },
      ],
    },
  },

  {
    id: "w8-sun-review",
    week: 8,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-29",
    subject: "maths",
    moduleId: "geometry",
    title: "Perimeter & Area Review & Challenge",
    titleVi: "Ôn tập chu vi & diện tích",
    learningIntentions: [
      "Consolidate perimeter and area formulas for all plane shapes.",
      "Solve multi-step real-world problems combining perimeter and area.",
    ],
    learningIntentionsVi: [
      "Củng cố công thức chu vi và diện tích của các hình phẳng.",
      "Giải bài toán thực tế nhiều bước kết hợp chu vi và diện tích.",
    ],
    video: weekVideo(8, "Perimeter and Area Review", "Ôn tập chu vi và diện tích", 13),
    visualModel: {
      description:
        "Week 8 summary: rectangle $P = 2(l+w)$, $A = lw$; square $P = 4s$, $A = s^2$; parallelogram $A = bh$; rhombus $A = \\frac{1}{2}d_1 d_2$; trapezoid $A = \\frac{1}{2}(a+b)h$.",
      descriptionVi:
        "Tóm tắt Tuần 8: hình chữ nhật $P = 2(l+w)$, $A = lw$; hình vuông $P = 4s$, $A = s^2$; hình bình hành $A = bh$; hình thoi $A = \\frac{1}{2}d_1 d_2$; hình thang $A = \\frac{1}{2}(a+b)h$.",
      glossary: [
        { en: "review", vi: "ôn tập", note: "revisiting the week's formulas" },
        { en: "challenge", vi: "bài nâng cao", note: "a harder problem combining formulas" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-sun-mc-1",
          prompt: "A rectangle is $15\\text{ m}$ by $4\\text{ m}$. What is its perimeter?",
          promptVi: "Hình chữ nhật có kích thước $15\\text{ m}$ và $4\\text{ m}$. Chu vi là bao nhiêu?",
          options: ["$19\\text{ m}$", "$38\\text{ m}$", "$60\\text{ m}$", "$30\\text{ m}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 2(15 + 4) = 38\\text{ m}$.",
          explanationVi: "Chu vi $= 2(15 + 4) = 38\\text{ m}$.",
        },
        {
          id: "w8-sun-mc-2",
          prompt: "A parallelogram has base $10\\text{ cm}$ and height $6\\text{ cm}$. What is its area?",
          promptVi: "Hình bình hành có đáy $10\\text{ cm}$ và chiều cao $6\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$16\\text{ cm}^2$", "$30\\text{ cm}^2$", "$60\\text{ cm}^2$", "$120\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 10 \\times 6 = 60\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 10 \\times 6 = 60\\text{ cm}^2$.",
        },
        {
          id: "w8-sun-mc-3",
          prompt: "A trapezoid has parallel sides $8\\text{ m}$ and $12\\text{ m}$, height $5\\text{ m}$. What is its area?",
          promptVi: "Hình thang có hai đáy $8\\text{ m}$ và $12\\text{ m}$, chiều cao $5\\text{ m}$. Diện tích là bao nhiêu?",
          options: ["$25\\text{ m}^2$", "$50\\text{ m}^2$", "$100\\text{ m}^2$", "$20\\text{ m}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2}(8 + 12) \\times 5 = 50\\text{ m}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2}(8 + 12) \\times 5 = 50\\text{ m}^2$.",
        },
      ],
      flashcards: [
        { id: "w8-sun-fc-1", front: "Rectangle area", frontVi: "Diện tích hình chữ nhật", back: "$l \\times w$", backVi: "$l \\times w$" },
        { id: "w8-sun-fc-2", front: "Parallelogram area", frontVi: "Diện tích hình bình hành", back: "$b \\times h$", backVi: "$b \\times h$" },
        { id: "w8-sun-fc-3", front: "Trapezoid area", frontVi: "Diện tích hình thang", back: "$\\frac{1}{2}(a + b)h$", backVi: "$\\frac{1}{2}(a + b)h$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(8, 4, "Mixed perimeter and area review and challenge problems.", "Ôn tập chu vi và diện tích tổng hợp và bài toán nâng cao.", [
      {
        id: "w8-sun-area-perimeter-review-ta-1",
        prompt: "A rectangular pool is $20\\text{ m}$ by $8\\text{ m}$. Find its perimeter and area.",
        promptVi: "Hồ bơi hình chữ nhật có kích thước $20\\text{ m}$ và $8\\text{ m}$. Tính chu vi và diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Perimeter is $2(l+w)$; area is $l \\times w$. Answer: Perimeter $=56\\text{ m}$, area $=160\\text{ m}^2$.",
      },
      {
        id: "w8-sun-area-perimeter-review-ta-2",
        prompt: "A parallelogram has base $9\\text{ cm}$ and height $7\\text{ cm}$. Find its area.",
        promptVi: "Hình bình hành có đáy $9\\text{ cm}$ và chiều cao $7\\text{ cm}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is base × height. Answer: $63\\text{ cm}^2$, since $9 \\times 7 = 63$.",
      },
      {
        id: "w8-sun-area-perimeter-review-ta-3",
        prompt: "A trapezoid has parallel sides $6\\text{ m}$ and $10\\text{ m}$, height $5\\text{ m}$. Find its area.",
        promptVi: "Hình thang có hai đáy $6\\text{ m}$ và $10\\text{ m}$, chiều cao $5\\text{ m}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is $\\frac{1}{2}(a+b)h$. Answer: $40\\text{ m}^2$, since $\\frac{1}{2}(6+10)\\times5=40$.",
      },
      {
        id: "w8-sun-area-perimeter-review-ta-4",
        prompt: "A square and a rectangle both have area $36\\text{ cm}^2$. The rectangle has length $12\\text{ cm}$. Find the square's side and the rectangle's width.",
        promptVi: "Hình vuông và hình chữ nhật đều có diện tích $36\\text{ cm}^2$. Hình chữ nhật có chiều dài $12\\text{ cm}$. Tìm cạnh hình vuông và chiều rộng hình chữ nhật.",
        multiline: true,
        sampleAnswer: "Hint: For the square, find what squared gives 36; for the rectangle, divide the area by the length. Answer: Square side $=6\\text{ cm}$ (since $6^2=36$); rectangle width $=3\\text{ cm}$ (since $36\\div12=3$).",
      },
    ]),
  },
];

const WEEK9_LESSONS: Lesson[] = [
  {
    id: "w9-mon-capitalisation-review",
    week: 9,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-11-30",
    subject: "english",
    title: "Capitalisation & Proper Nouns Review",
    learningIntentions: [
      "Capitalise proper nouns correctly, including names, places, days of the week, and months.",
      "Capitalise titles correctly, keeping small linking words lowercase unless they open the title.",
      "Apply the rule that the first word of every sentence and the pronoun 'I' are always capitalised.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A proper noun names a specific person, place, or thing and always starts with a capital letter — e.g. Steve, Auckland, Monday, June. A common noun names a general type of thing and is not capitalised unless it starts a sentence — e.g. boy, city, day, month. Every sentence also begins with a capital letter, and the pronoun 'I' is capitalised wherever it appears. In a title, capitalise the first word, the last word, and every major word, but keep small linking words like 'the', 'and', 'of', and 'a' lowercase unless one of them opens the title.",
      glossary: [
        { en: "proper noun", vi: "", note: "the specific name of a person, place, or thing — always capitalised" },
        { en: "common noun", vi: "", note: "a general name for a type of person, place, or thing — not capitalised unless it starts a sentence" },
        { en: "title case", vi: "", note: "the capitalisation style for titles: capitalise major words, keep small linking words lowercase" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-mon-capitalisation-review-mc-1",
          prompt: "Which word needs a capital letter in: 'my aunt lives in auckland.'?",
          options: ["aunt", "lives", "auckland", "in"],
          correctIndex: 2,
          explanation: "\"Auckland\" is a proper noun — the specific name of a place — so it must be capitalised.",
        },
        {
          id: "w9-mon-capitalisation-review-mc-2",
          prompt: "Which sentence uses capitalisation correctly?",
          options: [
            "i am going to Paris in December.",
            "I am going to paris in December.",
            "I am going to Paris in December.",
            "I Am Going To Paris In December.",
          ],
          correctIndex: 2,
          explanation: "The sentence starts with a capital, 'I' is capitalised, and the proper nouns 'Paris' and 'December' are capitalised — but ordinary words like 'am', 'going', 'to', and 'in' stay lowercase.",
        },
        {
          id: "w9-mon-capitalisation-review-mc-3",
          prompt: "Which type of word is always capitalised, no matter where it appears in a sentence?",
          options: ["Common noun", "Proper noun", "Verb", "Preposition"],
          correctIndex: 1,
          explanation: "A proper noun names something specific and is always capitalised, unlike common nouns, verbs, and prepositions, which are only capitalised at the start of a sentence.",
        },
        {
          id: "w9-mon-capitalisation-review-mc-4",
          prompt: "Which book title is capitalised correctly?",
          options: [
            "the lion, the witch and the wardrobe",
            "The lion, the Witch and the Wardrobe",
            "The Lion, the Witch and the Wardrobe",
            "The LION, The WITCH and The WARDROBE",
          ],
          correctIndex: 2,
          explanation: "In title case, the first word ('The') and every major word ('Lion', 'Witch', 'Wardrobe') are capitalised, while the small linking word 'the' in the middle of the title stays lowercase.",
        },
      ],
      flashcards: [
        { id: "w9-mon-capitalisation-review-fc-1", front: "Proper noun", back: "A specific name for a person, place, or thing — always capitalised (e.g. Steve, Auckland, Monday)." },
        { id: "w9-mon-capitalisation-review-fc-2", front: "Capitalise the pronoun...", back: "'I' — always capitalised, wherever it appears in a sentence." },
        { id: "w9-mon-capitalisation-review-fc-3", front: "Title capitalisation rule", back: "Capitalise the first word, the last word, and all major words; keep small words like 'the', 'and', and 'of' lowercase unless one starts the title." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 80,
      exerciseNumber: "Exercise 12A — Capitalisation Review",
      description:
        "Find and correct every capitalisation error in each sentence or title.",
      items: [
        {
          id: "w9-mon-capitalisation-review-ta-1",
          prompt: "Rewrite this sentence with correct capitalisation: 'my family went to wellington last monday to visit aunt mary.'",
          multiline: true,
          placeholder: "Type the corrected sentence...",
        },
        {
          id: "w9-mon-capitalisation-review-ta-2",
          prompt: "Rewrite this sentence with correct capitalisation: 'i think the new zealand team will win on saturday.'",
          multiline: true,
          placeholder: "Type the corrected sentence...",
        },
        {
          id: "w9-mon-capitalisation-review-ta-3",
          prompt: "Rewrite this book title using correct title case: 'charlie and the chocolate factory'",
          placeholder: "Type the corrected title...",
        },
        {
          id: "w9-mon-capitalisation-review-ta-4",
          prompt: "Explain in one or two sentences why the pronoun 'I' is always capitalised, even in the middle of a sentence.",
          multiline: true,
          placeholder: "Type your explanation...",
        },
      ],
    },
  },
  {
    id: "w9-tue-argument-essay-structure",
    week: 9,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-01",
    subject: "english",
    title: "Argument Essay Structure",
    learningIntentions: [
      "Write a clear thesis statement that states a position on a topic.",
      "Structure a body paragraph using the PEEL method: Point, Evidence, Explain, Link.",
      "Address a counterargument and write a conclusion that reinforces the thesis without repeating it word-for-word.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A full argument essay has five parts: an introduction ending in a thesis statement that states your position; three PEEL body paragraphs — each with a Point, Evidence, an Explanation of how the evidence supports the point, and a Link back to the thesis; one paragraph that raises a counterargument and explains why your position still stands; and a conclusion that restates the thesis in new words and reinforces the main points. Everything covered this term — topic sentences, evidence and elaboration, transitions, and conclusions — comes together in this one structure.",
      glossary: [
        { en: "thesis statement", vi: "", note: "a sentence, usually at the end of the introduction, that clearly states the essay's position on the topic" },
        { en: "PEEL paragraph", vi: "", note: "a body paragraph structure: Point, Evidence, Explain, Link" },
        { en: "counterargument", vi: "", note: "an opposing viewpoint that a writer acknowledges and responds to, to strengthen their own argument" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-tue-argument-essay-structure-mc-1",
          prompt: "Which sentence is the best thesis statement for an essay arguing schools should start later?",
          options: [
            "Schools start at different times in different countries.",
            "Schools should start later because it improves students' sleep, focus, and academic performance.",
            "I like sleeping in.",
            "Some people think schools should start later.",
          ],
          correctIndex: 1,
          explanation: "A strong thesis states a clear position and previews the reasons that will support it, rather than just describing the topic or hedging with 'some people think'.",
        },
        {
          id: "w9-tue-argument-essay-structure-mc-2",
          prompt: "In the PEEL structure, what does the 'E' right after the Point stand for?",
          options: ["Ending", "Evidence", "Essay", "Everything"],
          correctIndex: 1,
          explanation: "PEEL stands for Point, Evidence, Explain, Link — Evidence comes straight after the Point to back it up.",
        },
        {
          id: "w9-tue-argument-essay-structure-mc-3",
          prompt: "Why should a strong argument essay address a counterargument?",
          options: [
            "To make the essay longer.",
            "To confuse the reader.",
            "To show you've considered other views and explain why your position still stands.",
            "Counterarguments should never appear in an essay.",
          ],
          correctIndex: 2,
          explanation: "Addressing a counterargument shows the writer has thought critically about the issue, which makes their own argument more convincing.",
        },
        {
          id: "w9-tue-argument-essay-structure-mc-4",
          prompt: "What should a strong conclusion do?",
          options: [
            "Introduce a brand new argument that wasn't discussed before.",
            "Restate the thesis in new words and summarise the main points without repeating them word-for-word.",
            "Simply stop without any final sentence.",
            "List unrelated facts about the topic.",
          ],
          correctIndex: 1,
          explanation: "A conclusion reinforces the thesis and main points in fresh wording, giving the essay a sense of closure rather than introducing new ideas.",
        },
      ],
      flashcards: [
        { id: "w9-tue-argument-essay-structure-fc-1", front: "Thesis statement", back: "A sentence that clearly states the essay's position on the topic, usually at the end of the introduction." },
        { id: "w9-tue-argument-essay-structure-fc-2", front: "PEEL paragraph", back: "Point, Evidence, Explain, Link — the structure for a body paragraph." },
        { id: "w9-tue-argument-essay-structure-fc-3", front: "Counterargument", back: "An opposing viewpoint that a writer acknowledges and responds to, to strengthen their own argument." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 82,
      exerciseNumber: "Exercise 12B — Argument Essay Structure",
      description:
        "Build each part of a short argument essay, using everything learned this term about topic sentences, evidence, counterarguments, and conclusions.",
      items: [
        {
          id: "w9-tue-argument-essay-structure-ta-1",
          prompt: "Write a thesis statement for an essay arguing that students should be allowed to use phones during class breaks.",
          multiline: true,
          placeholder: "Type your thesis statement...",
        },
        {
          id: "w9-tue-argument-essay-structure-ta-2",
          prompt: "Write one PEEL body paragraph (Point, Evidence, Explain, Link) supporting the idea that homework should be reduced for Year 7 students.",
          multiline: true,
          placeholder: "Point: ...\nEvidence: ...\nExplain: ...\nLink: ...",
        },
        {
          id: "w9-tue-argument-essay-structure-ta-3",
          prompt: "Write one or two sentences introducing a counterargument to the claim 'Junk food should be banned from schools,' and explain why your position still stands.",
          multiline: true,
          placeholder: "Type your counterargument and response...",
        },
        {
          id: "w9-tue-argument-essay-structure-ta-4",
          prompt: "Write a concluding paragraph for an essay about why recycling should be mandatory, restating the thesis in new words without repeating it word-for-word.",
          multiline: true,
          placeholder: "Type your concluding paragraph...",
        },
      ],
    },
  },
  {
    id: "w9-wed-real-world",
    week: 9,
    status: "ready",
    day: "Wednesday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-02",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Real-world Problem Solving",
    titleVi: "Giải toán thực tế",
    learningIntentions: [
      "Apply number and geometry skills to real-world problems.",
      "Choose the right strategy for each problem.",
    ],
    learningIntentionsVi: [
      "Áp dụng kỹ năng số học và hình học vào bài toán thực tế.",
      "Chọn chiến lược phù hợp cho mỗi bài toán.",
    ],
    video: weekVideo(9, "Real-world Problem Solving", "Giải toán thực tế", 12),
    visualModel: {
      description:
        "Strategy: read the problem, identify what is asked, choose a formula or operation, solve, then check the answer makes sense in context.",
      descriptionVi:
        "Chiến lược: đọc đề, xác định yêu cầu, chọn công thức hoặc phép tính, giải, rồi kiểm tra đáp số có hợp lý với ngữ cảnh không.",
      glossary: [
        { en: "strategy", vi: "chiến lược", note: "a plan for solving a problem" },
        { en: "context", vi: "ngữ cảnh", note: "the real-world situation" },
        { en: "check", vi: "kiểm tra", note: "verify the answer makes sense" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-wed-mc-1",
          prompt: "A garden is $12\\text{ m}$ by $8\\text{ m}$. How much fencing is needed to go around it?",
          promptVi: "Khu vườn có kích thước $12\\text{ m}$ và $8\\text{ m}$. Cần bao nhiêu mét hàng rào để rào quanh vườn?",
          options: ["$20\\text{ m}$", "$40\\text{ m}$", "$96\\text{ m}$", "$48\\text{ m}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 2(12 + 8) = 40\\text{ m}$.",
          explanationVi: "Chu vi $= 2(12 + 8) = 40\\text{ m}$.",
        },
        {
          id: "w9-wed-mc-2",
          prompt: "A room is $5\\text{ m}$ by $4\\text{ m}$. How many $1\\text{ m}^2$ tiles are needed to cover the floor?",
          promptVi: "Căn phòng có kích thước $5\\text{ m}$ và $4\\text{ m}$. Cần bao nhiêu viên gạch $1\\text{ m}^2$ để lát kín sàn?",
          options: ["$9$", "$18$", "$20$", "$40$"],
          correctIndex: 2,
          explanation: "Area $= 5 \\times 4 = 20\\text{ m}^2$, so 20 tiles.",
          explanationVi: "Diện tích $= 5 \\times 4 = 20\\text{ m}^2$, nên cần 20 viên gạch.",
        },
        {
          id: "w9-wed-mc-3",
          prompt: "A shop sells 3 pens for \\$6. How much do 12 pens cost?",
          promptVi: "Cửa hàng bán 3 bút giá \\$6. 12 bút giá bao nhiêu?",
          options: ["\\$12", "\\$18", "\\$24", "\\$36"],
          correctIndex: 2,
          explanation: "Each pen is \\$2, so 12 pens cost \\$24.",
          explanationVi: "Mỗi bút giá \\$2, nên 12 bút giá \\$24.",
        },
      ],
      flashcards: [
        { id: "w9-wed-fc-1", front: "Fencing a garden uses...", frontVi: "Rào vườn dùng...", back: "Perimeter", backVi: "Chu vi" },
        { id: "w9-wed-fc-2", front: "Tiling a floor uses...", frontVi: "Lát sàn dùng...", back: "Area", backVi: "Diện tích" },
        { id: "w9-wed-fc-3", front: "First step in a word problem", frontVi: "Bước đầu tiên của bài toán có lời văn", back: "Identify what is asked", backVi: "Xác định yêu cầu đề bài" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(9, 2, "Solve real-world problems using number and geometry skills.", "Giải bài toán thực tế bằng kỹ năng số học và hình học.", [
      {
        id: "w9-wed-real-world-ta-1",
        prompt: "A rectangular driveway is $15\\text{ m}$ by $4\\text{ m}$. How much will it cost to pave it at \\$20 per $\\text{m}^2$?",
        promptVi: "Lối xe vào hình chữ nhật có kích thước $15\\text{ m}$ và $4\\text{ m}$. Chi phí trải nhựa với giá \\$20 mỗi $\\text{m}^2$ là bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Find the area first, then multiply by the rate. Answer: \\$1200, since the area is $15\\times4=60\\text{ m}^2$ and $60\\times20=1200$.",
      },
      {
        id: "w9-wed-real-world-ta-2",
        prompt: "A fence is needed around a square yard of side $18\\text{ m}$. How many metres of fencing are needed?",
        promptVi: "Cần hàng rào quanh sân hình vuông cạnh $18\\text{ m}$. Cần bao nhiêu mét hàng rào?",
        multiline: true,
        sampleAnswer: "Hint: Fencing length equals the perimeter. Answer: $72\\text{ m}$, since $4 \\times 18 = 72$.",
      },
      {
        id: "w9-wed-real-world-ta-3",
        prompt: "A parallelogram-shaped garden bed has base $6\\text{ m}$ and height $4\\text{ m}$. If one bag of fertiliser covers $3\\text{ m}^2$, how many bags are needed?",
        promptVi: "Luống vườn hình bình hành có đáy $6\\text{ m}$ và chiều cao $4\\text{ m}$. Nếu một bao phân bón phủ được $3\\text{ m}^2$, cần bao nhiêu bao?",
        multiline: true,
        sampleAnswer: "Hint: Find the area first, then divide by the coverage per bag. Answer: $8$ bags, since the area is $6\\times4=24\\text{ m}^2$ and $24 \\div 3 = 8$.",
      },
      {
        id: "w9-wed-real-world-ta-4",
        prompt: "A shop sells $4$ notebooks for \\$10. How much would $10$ notebooks cost at the same rate?",
        promptVi: "Cửa hàng bán $4$ quyển vở giá \\$10. Cùng mức giá đó, $10$ quyển vở giá bao nhiêu?",
        multiline: true,
        sampleAnswer: "Hint: Find the unit price first, then multiply by 10. Answer: \\$25, since each notebook costs $10 \\div 4 = \\$2.5$, and $2.5 \\times 10 = 25$.",
      },
    ]),
  },
  {
    id: "w9-thu-nz-practice",
    week: 9,
    status: "ready",
    day: "Thursday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-03",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "NZ Curriculum Practice Paper",
    titleVi: "Đề luyện tập theo chương trình NZ",
    learningIntentions: [
      "Practise NZ-style multi-step problems across the term's topics.",
      "Build confidence with exam-style questions.",
    ],
    learningIntentionsVi: [
      "Luyện bài toán nhiều bước kiểu NZ qua các chủ đề của học kỳ.",
      "Tự tin với các câu hỏi kiểu kiểm tra.",
    ],
    video: weekVideo(9, "NZ Curriculum Practice Paper", "Đề luyện tập theo chương trình NZ", 14),
    visualModel: {
      description:
        "Exam strategy: read each question twice, underline key numbers, show all working, and check units in your final answer.",
      descriptionVi:
        "Chiến lược làm bài: đọc mỗi câu hai lần, gạch chân số liệu quan trọng, trình bày đầy đủ các bước, và kiểm tra đơn vị ở đáp số cuối.",
      glossary: [
        { en: "practice paper", vi: "đề luyện tập", note: "a set of exam-style questions" },
        { en: "working", vi: "các bước làm", note: "the steps shown to reach an answer" },
        { en: "units", vi: "đơn vị", note: "the measurement label, e.g. cm, m²" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-thu-mc-1",
          prompt: "Evaluate $5 + 3 \\times (8 - 2)$.",
          promptVi: "Tính $5 + 3 \\times (8 - 2)$.",
          options: ["$23$", "$48$", "$18$", "$30$"],
          correctIndex: 0,
          explanation: "Brackets: $8 - 2 = 6$. Multiply: $3 \\times 6 = 18$. Add: $5 + 18 = 23$.",
          explanationVi: "Ngoặc: $8 - 2 = 6$. Nhân: $3 \\times 6 = 18$. Cộng: $5 + 18 = 23$.",
        },
        {
          id: "w9-thu-mc-2",
          prompt: "Which number is divisible by 9?",
          promptVi: "Số nào chia hết cho 9?",
          options: ["$123$", "$234$", "$345$", "$456$"],
          correctIndex: 1,
          explanation: "$2+3+4=9$, so 234 is divisible by 9.",
          explanationVi: "$2+3+4=9$, nên 234 chia hết cho 9.",
        },
        {
          id: "w9-thu-mc-3",
          prompt: "A rectangle is $10\\text{ cm}$ by $6\\text{ cm}$. What is its area?",
          promptVi: "Hình chữ nhật có kích thước $10\\text{ cm}$ và $6\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$16\\text{ cm}^2$", "$32\\text{ cm}^2$", "$60\\text{ cm}^2$", "$120\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 10 \\times 6 = 60\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 10 \\times 6 = 60\\text{ cm}^2$.",
        },
      ],
      flashcards: [
        { id: "w9-thu-fc-1", front: "Exam tip: read twice", frontVi: "Mẹo làm bài: đọc hai lần", back: "Underline key numbers", backVi: "Gạch chân số liệu quan trọng" },
        { id: "w9-thu-fc-2", front: "Exam tip: show working", frontVi: "Mẹo làm bài: trình bày các bước", back: "Earn method marks", backVi: "Được điểm phương pháp" },
        { id: "w9-thu-fc-3", front: "Exam tip: check units", frontVi: "Mẹo làm bài: kiểm tra đơn vị", back: "cm, m, cm², m²", backVi: "cm, m, cm², m²" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(9, 3, "NZ-style practice paper covering the whole term.", "Đề luyện tập kiểu NZ bao quát cả học kỳ.", [
      {
        id: "w9-thu-nz-practice-ta-1",
        prompt: "Evaluate $(9 - 4) \\times 2^2 + 3$.",
        promptVi: "Tính $(9 - 4) \\times 2^2 + 3$.",
        multiline: true,
        sampleAnswer: "Hint: Brackets, then the exponent, then multiply, then add. Answer: $23$, since $9-4=5$, $2^2=4$, $5\\times4=20$, then $20+3=23$.",
      },
      {
        id: "w9-thu-nz-practice-ta-2",
        prompt: "Find all values of $x$ so that $\\overline{5x6}$ is divisible by $3$.",
        promptVi: "Tìm tất cả giá trị $x$ để $\\overline{5x6}$ chia hết cho $3$.",
        multiline: true,
        sampleAnswer: "Hint: Set up $5+x+6 \\vdots 3$. Answer: $x \\in \\{1, 4, 7\\}$, since $11+x$ must be a multiple of 3.",
      },
      {
        id: "w9-thu-nz-practice-ta-3",
        prompt: "A rectangle has area $96\\text{ cm}^2$ and length $12\\text{ cm}$. Find its perimeter.",
        promptVi: "Hình chữ nhật có diện tích $96\\text{ cm}^2$ và chiều dài $12\\text{ cm}$. Tính chu vi.",
        multiline: true,
        sampleAnswer: "Hint: Find the width first, then use the perimeter formula. Answer: $40\\text{ cm}$, since the width is $96\\div12=8$, and $2(12+8)=40$.",
      },
      {
        id: "w9-thu-nz-practice-ta-4",
        prompt: "List all factors of $40$.",
        promptVi: "Liệt kê tất cả các ước của $40$.",
        multiline: true,
        sampleAnswer: "Hint: Pair up factors from 1 upward. Answer: $1, 2, 4, 5, 8, 10, 20, 40$.",
      },
    ]),
  },
  {
    id: "w9-fri-mini-project",
    week: 9,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-04",
    subject: "stem",
    title: "Mini Project Synthesis: Variables, Loops, Conditionals & Functions",
    titleVi: "Tổng hợp dự án nhỏ: Biến, Vòng lặp, Điều kiện & Hàm",
    learningIntentions: [
      "Combine a variable, a loop, a conditional, and a function into one working program.",
      "Trace a multi-step program by hand, tracking what each function call returns.",
      "Explain how a function call can replace repeated code inside a loop.",
    ],
    learningIntentionsVi: [
      "Kết hợp biến, vòng lặp, điều kiện và hàm vào một chương trình hoàn chỉnh.",
      "Theo dõi một chương trình nhiều bước bằng tay, ghi lại giá trị trả về của mỗi lần gọi hàm.",
      "Giải thích cách một lệnh gọi hàm có thể thay thế đoạn mã lặp lại bên trong vòng lặp.",
    ],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "A function is a named, reusable block of code: `def classify(n):` defines it, and `classify(7)` calls it. Inside, an `if`/`elif`/`else` chain picks one branch to run, and `return` sends a value back to the caller. A loop can call the same function once per iteration, storing each result in a variable (here, a list called `results`).",
      descriptionVi:
        "Hàm là một khối lệnh có tên, có thể tái sử dụng: `def classify(n):` định nghĩa hàm, và `classify(7)` gọi hàm đó. Bên trong, chuỗi `if`/`elif`/`else` chọn một nhánh để chạy, và `return` gửi giá trị trở về nơi gọi hàm. Vòng lặp có thể gọi cùng một hàm ở mỗi lần lặp, lưu từng kết quả vào một biến (ở đây là danh sách `results`).",
      glossary: [
        { en: "function", vi: "hàm", note: "a named, reusable block of code defined with `def`" },
        { en: "parameter", vi: "tham số", note: "the input a function receives, e.g. `n` in `def classify(n):`" },
        { en: "return value", vi: "giá trị trả về", note: "the value a function sends back with `return`" },
        { en: "elif", vi: "else if (elif)", note: "checks another condition only if the earlier ones were false" },
        { en: "call", vi: "gọi hàm", note: "running a function by writing its name followed by parentheses, e.g. `classify(7)`" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-fri-mc-1",
          prompt:
            "Given:\n```\ndef classify(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    elif n % 3 == 0:\n        return \"Fizz\"\n    elif n % 5 == 0:\n        return \"Buzz\"\n    else:\n        return str(n)\n```\nWhat does `classify(15)` return?",
          promptVi:
            "Cho:\n```\ndef classify(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    elif n % 3 == 0:\n        return \"Fizz\"\n    elif n % 5 == 0:\n        return \"Buzz\"\n    else:\n        return str(n)\n```\n`classify(15)` trả về giá trị gì?",
          options: ["\"Fizz\"", "\"Buzz\"", "\"FizzBuzz\"", "\"15\""],
          correctIndex: 2,
          explanation: "$15 \\mod 15 = 0$ is true, so the very first branch runs and returns \"FizzBuzz\" immediately.",
          explanationVi: "$15 \\mod 15 = 0$ đúng, nên nhánh đầu tiên chạy và trả về \"FizzBuzz\" ngay lập tức.",
        },
        {
          id: "w9-fri-mc-2",
          prompt: "How many times does the body of `for n in range(1, 16):` run?",
          promptVi: "Thân vòng lặp `for n in range(1, 16):` chạy bao nhiêu lần?",
          options: ["$14$", "$15$", "$16$", "$1$"],
          correctIndex: 1,
          explanation: "`range(1, 16)` produces $1, 2, \\dots, 15$ — fifteen values, so the body runs $15$ times.",
          explanationVi: "`range(1, 16)` sinh ra $1, 2, \\dots, 15$ — mười lăm giá trị, nên thân vòng lặp chạy $15$ lần.",
        },
        {
          id: "w9-fri-mc-3",
          prompt: "Using the same `classify` function, what does `classify(7)` return?",
          promptVi: "Dùng cùng hàm `classify`, `classify(7)` trả về giá trị gì?",
          options: ["\"Fizz\"", "\"Buzz\"", "\"FizzBuzz\"", "\"7\""],
          correctIndex: 3,
          explanation: "7 is not divisible by 15, 3, or 5, so every condition is false and the `else` branch returns `str(7)`, the text \"7\".",
          explanationVi: "7 không chia hết cho 15, 3 hay 5, nên mọi điều kiện đều sai và nhánh `else` trả về `str(7)`, tức chuỗi \"7\".",
        },
      ],
      flashcards: [
        { id: "w9-fri-fc-1", front: "function", frontVi: "hàm", back: "A named, reusable block of code, defined with `def` and run with a call like `classify(7)`.", backVi: "Một khối lệnh có tên, có thể tái sử dụng, định nghĩa bằng `def` và chạy bằng lệnh gọi như `classify(7)`." },
        { id: "w9-fri-fc-2", front: "return", frontVi: "return", back: "Sends a value back from a function to wherever it was called.", backVi: "Gửi một giá trị trở về từ hàm đến nơi đã gọi hàm đó." },
        { id: "w9-fri-fc-3", front: "classify(10) returns...", frontVi: "classify(10) trả về...", back: "\"Buzz\", since $10 \\mod 5 = 0$ but $10 \\mod 15 \\neq 0$ and $10 \\mod 3 \\neq 0$.", backVi: "\"Buzz\", vì $10 \\mod 5 = 0$ nhưng $10 \\mod 15 \\neq 0$ và $10 \\mod 3 \\neq 0$." },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right STEM 7",
      pageNumber: 10,
      exerciseNumber: "Exercise 9A — Mini Project Synthesis",
      description:
        "Trace each program by hand, writing down the value of every variable and function call at each step, then state the final output.",
      descriptionVi:
        "Theo dõi từng chương trình bằng tay, ghi lại giá trị của mỗi biến và mỗi lần gọi hàm ở từng bước, rồi nêu kết quả cuối cùng.",
      items: [
        {
          id: "w9-fri-ta-1",
          prompt:
            "Trace this program and state what is printed:\n```\ndef classify(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    elif n % 3 == 0:\n        return \"Fizz\"\n    elif n % 5 == 0:\n        return \"Buzz\"\n    else:\n        return str(n)\n\nprint(classify(6))\n```",
          promptVi:
            "Theo dõi chương trình sau và nêu kết quả được in ra:\n```\ndef classify(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    elif n % 3 == 0:\n        return \"Fizz\"\n    elif n % 5 == 0:\n        return \"Buzz\"\n    else:\n        return str(n)\n\nprint(classify(6))\n```",
          multiline: true,
          placeholder: "Which condition is true first? Printed value = ...",
        },
        {
          id: "w9-fri-ta-2",
          prompt:
            "Using the same `classify` function, trace `classify(20)` and state the returned value. Show which conditions are true or false along the way.",
          promptVi:
            "Dùng cùng hàm `classify`, theo dõi `classify(20)` và nêu giá trị trả về. Trình bày điều kiện nào đúng, điều kiện nào sai trên đường đi.",
          multiline: true,
          placeholder: "n % 15 = ... (true/false)\nn % 3 = ... (true/false)\nn % 5 = ... (true/false)\nReturned value = ...",
        },
        {
          id: "w9-fri-ta-3",
          prompt:
            "Trace this full program and write out the final list `results`:\n```\nresults = []\nfor n in range(1, 16):\n    results.append(classify(n))\nprint(results)\n```\n(Use the same `classify` function from above.)",
          promptVi:
            "Theo dõi toàn bộ chương trình sau và viết ra danh sách `results` cuối cùng:\n```\nresults = []\nfor n in range(1, 16):\n    results.append(classify(n))\nprint(results)\n```\n(Dùng cùng hàm `classify` ở trên.)",
          multiline: true,
          placeholder: "n=1: ...\nn=2: ...\n...\nn=15: ...\nFinal results = [...]",
        },
      ],
    },
  },

  {
    id: "w9-sat-portfolio-polishing",
    week: 9,
    status: "ready",
    day: "Saturday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-05",
    subject: "english",
    title: "End-of-Term Portfolio & Critical Polishing",
    learningIntentions: ["Proofread a passage for punctuation, spelling, and sentence-structure errors.", "Self-evaluate writing against the NZ Curriculum Level 3-4 writing rubric.", "Edit a passage comprehensively for clarity, tone, and flow."],
    video: {
      title: "Coming soon",
      videoUrlEn: "",
      videoUrlVi: "",
      durationMinutes: 0,
    },
    visualModel: {
      description:
        "Proofreading works best in passes: one pass for spelling and punctuation, one for sentence fragments and run-ons, and one for clarity and flow. The NZ Curriculum Level 3-4 rubric asks: is the writing's purpose clear? Is it organised? Is the language precise and varied?",
      glossary: [
        { en: "proofread", vi: "", note: "read carefully to find and fix errors before finishing" },
        { en: "sentence fragment", vi: "", note: "an incomplete sentence missing a subject, verb, or complete thought" },
        { en: "rubric", vi: "", note: "a set of criteria used to assess the quality of a piece of writing" },
        { en: "dangling modifier", vi: "", note: "a descriptive phrase that does not clearly attach to the word it is meant to describe" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-sat-portfolio-polishing-mc-1",
          prompt: "Which is a sentence fragment?",
          options: ["Running late, Steve missed the bus.", "Because he was running late.", "Steve was running late.", "He ran because he was late."],
          correctIndex: 1,
          explanation: "\"Because he was running late\" cannot stand alone — it's a dependent clause with no main clause.",
        },
        {
          id: "w9-sat-portfolio-polishing-mc-2",
          prompt: "Which sentence has a dangling modifier?",
          options: ["Walking to school, Steve saw a rainbow.", "Walking to school, the rainbow appeared to Steve.", "Steve saw a rainbow while walking to school.", "While walking to school, Steve saw a rainbow."],
          correctIndex: 1,
          explanation: "\"Walking to school\" should describe a person, not \"the rainbow.\"",
        },
        {
          id: "w9-sat-portfolio-polishing-mc-3",
          prompt: "What is the FIRST thing to check in a proofreading pass?",
          options: ["Spelling and punctuation", "Overall essay topic", "Font size", "Page numbers"],
          correctIndex: 0,
          explanation: "A dedicated first pass for mechanical errors catches easy fixes before deeper edits.",
        },
        {
          id: "w9-sat-portfolio-polishing-mc-4",
          prompt: "According to a writing rubric, which matters MOST?",
          options: ["Handwriting neatness", "Clear purpose, organisation, and precise language", "Length of the essay", "Number of adjectives used"],
          correctIndex: 1,
          explanation: "Rubrics assess the quality of communication, not surface details like length or neatness.",
        },
      ],
      flashcards: [
        { id: "w9-sat-portfolio-polishing-fc-1", front: "Proofreading pass order", back: "Spelling/punctuation → fragments/run-ons → clarity/flow" },
        { id: "w9-sat-portfolio-polishing-fc-2", front: "Sentence fragment", back: "An incomplete sentence missing a subject, verb, or complete thought" },
        { id: "w9-sat-portfolio-polishing-fc-3", front: "Dangling modifier", back: "A descriptive phrase that doesn't clearly attach to the right word" },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Writing 7",
      pageNumber: 78,
      exerciseNumber: "Exercise 11A — Portfolio Polishing",
      description:
        "Proofread each passage for punctuation, spelling, and structural errors, then rewrite it clearly.",
      items: [
      {
        id: "w9-sat-portfolio-polishing-ta-1",
        prompt: "Proofread and correct this sentence: 'Me and him was going to the beach yesterday'",
        placeholder: "Type the corrected sentence...",
      },
      {
        id: "w9-sat-portfolio-polishing-ta-2",
        prompt: "This sentence is a fragment. Rewrite it as a complete sentence: 'Even though she studied all night.'",
        placeholder: "Type your complete sentence...",
      },
      {
        id: "w9-sat-portfolio-polishing-ta-3",
        prompt: "Fix the dangling modifier: 'Running quickly, the bus was missed by Steve.'",
        placeholder: "Type the corrected sentence...",
      },
      {
        id: "w9-sat-portfolio-polishing-ta-4",
        prompt: "Proofread and correct this passage: 'There dog ran to they're house, its tail wagging quick.'",
        multiline: true,
        placeholder: "Type the corrected passage...",
      },
      ],
    },
  },

  {
    id: "w9-sun-review",
    week: 9,
    status: "ready",
    day: "Sunday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-06",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "SGK Vietnam Practice Paper & Term Wrap-up",
    titleVi: "Đề luyện tập SGK Toán 6 & tổng kết học kỳ",
    learningIntentions: [
      "Practise SGK Toán 6-style problems across the term's topics.",
      "Reflect on progress and set goals for the next term.",
    ],
    learningIntentionsVi: [
      "Luyện bài toán kiểu SGK Toán 6 qua các chủ đề của học kỳ.",
      "Nhìn lại tiến bộ và đặt mục tiêu cho học kỳ sau.",
    ],
    video: weekVideo(9, "SGK Vietnam Practice & Term Wrap-up", "Đề luyện tập SGK Toán 6 & tổng kết", 14),
    visualModel: {
      description:
        "Term wrap-up: review the key formulas and rules from Weeks 1-9, then set one specific goal for next term.",
      descriptionVi:
        "Tổng kết học kỳ: xem lại các công thức và quy tắc chính từ Tuần 1-9, rồi đặt một mục tiêu cụ thể cho học kỳ sau.",
      glossary: [
        { en: "wrap-up", vi: "tổng kết", note: "a final review of the term" },
        { en: "goal", vi: "mục tiêu", note: "something you want to achieve next" },
        { en: "reflect", vi: "nhìn lại", note: "think about what you have learned" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-sun-mc-1",
          prompt: "Evaluate $2^4 + 3^2$.",
          promptVi: "Tính $2^4 + 3^2$.",
          options: ["$25$", "$17$", "$13$", "$49$"],
          correctIndex: 0,
          explanation: "$2^4 = 16$; $3^2 = 9$; $16 + 9 = 25$.",
          explanationVi: "$2^4 = 16$; $3^2 = 9$; $16 + 9 = 25$.",
        },
        {
          id: "w9-sun-mc-2",
          prompt: "A rhombus has diagonals $12\\text{ cm}$ and $8\\text{ cm}$. What is its area?",
          promptVi: "Hình thoi có hai đường chéo $12\\text{ cm}$ và $8\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$20\\text{ cm}^2$", "$48\\text{ cm}^2$", "$96\\text{ cm}^2$", "$40\\text{ cm}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ cm}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ cm}^2$.",
        },
        {
          id: "w9-sun-mc-3",
          prompt: "Which number is divisible by 2, 3, and 5?",
          promptVi: "Số nào chia hết cho 2, 3 và 5?",
          options: ["$30$", "$45$", "$50$", "$63$"],
          correctIndex: 0,
          explanation: "30 ends in 0 (÷2, ÷5) and has digit sum 3 (÷3).",
          explanationVi: "30 tận cùng là 0 (÷2, ÷5) và tổng chữ số 3 (÷3).",
        },
      ],
      flashcards: [
        { id: "w9-sun-fc-1", front: "Term 4 key formula", frontVi: "Công thức chính Học kỳ", back: "Rectangle area = l × w", backVi: "Diện tích hình chữ nhật = l × w" },
        { id: "w9-sun-fc-2", front: "Term 4 key rule", frontVi: "Quy tắc chính Học kỳ", back: "BEDMAS order", backVi: "Thứ tự BEDMAS" },
        { id: "w9-sun-fc-3", front: "Next term goal", frontVi: "Mục tiêu học kỳ sau", back: "Write one specific goal", backVi: "Viết một mục tiêu cụ thể" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(9, 4, "SGK Toán 6-style practice paper and term reflection.", "Đề luyện tập kiểu SGK Toán 6 và nhìn lại học kỳ.", [
      {
        id: "w9-sun-vn-practice-ta-1",
        prompt: "Evaluate $3^3 + 2 \\times 5^2$.",
        promptVi: "Tính $3^3 + 2 \\times 5^2$.",
        multiline: true,
        sampleAnswer: "Hint: Work out both exponents first, then multiply, then add. Answer: $77$, since $3^3=27$, $5^2=25$, $2\\times25=50$, and $27+50=77$.",
      },
      {
        id: "w9-sun-vn-practice-ta-2",
        prompt: "Find all values of $x$ so that $\\overline{72x}$ is divisible by $9$.",
        promptVi: "Tìm tất cả giá trị $x$ để $\\overline{72x}$ chia hết cho $9$.",
        multiline: true,
        sampleAnswer: "Hint: Set up $7+2+x \\vdots 9$. Answer: $x = 0$ or $x = 9$, since $9+x$ must be a multiple of 9.",
      },
      {
        id: "w9-sun-vn-practice-ta-3",
        prompt: "A trapezoid has parallel sides $8\\text{ cm}$ and $14\\text{ cm}$, height $5\\text{ cm}$. Find its area.",
        promptVi: "Hình thang có hai đáy $8\\text{ cm}$ và $14\\text{ cm}$, chiều cao $5\\text{ cm}$. Tính diện tích.",
        multiline: true,
        sampleAnswer: "Hint: Area is $\\frac{1}{2}(a+b)h$. Answer: $55\\text{ cm}^2$, since $\\frac{1}{2}(8+14)\\times5=55$.",
      },
      {
        id: "w9-sun-vn-practice-ta-4",
        prompt: "Write down one maths topic from this term you feel confident about, and one you want to practise more.",
        promptVi: "Viết ra một chủ đề toán trong học kỳ này em tự tin, và một chủ đề em muốn luyện tập thêm.",
        multiline: true,
        sampleAnswer: "Hint: There's no single right answer — be honest about your own learning. Answer: Open-ended: any honest, specific reflection naming two real topics from the term is a good answer.",
      },
    ]),
  },
];

LESSONS.push(...WEEK3_LESSONS, ...WEEK4_LESSONS, ...WEEK5_LESSONS, ...WEEK6_LESSONS, ...WEEK7_LESSONS, ...WEEK8_LESSONS, ...WEEK9_LESSONS);

// Modules 5–7: second sessions (Weeks 3–9 Fri/Sat/Sun) and Week 10. Sorted so every week stays in
// Monday–Sunday order with session 2 right after session 1 (Array.sort is stable, so existing
// lessons keep their relative order).
LESSONS.push(...MODULES_5_7_LESSONS);
LESSONS.sort(
  (a, b) =>
    a.week - b.week || DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) || (a.session ?? 1) - (b.session ?? 1)
);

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
