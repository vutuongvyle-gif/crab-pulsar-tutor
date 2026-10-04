import type { CurriculumModule, Lesson, WeekMeta } from "@/types/curriculum";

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
    videos: { en: "uG8fMFpt41I", vi: "oLizLXVy63M" },
  },
  {
    week: 9,
    title: "Term Synthesis & Practical Problem Solving",
    titleVi: "Ôn tập & Ứng dụng",
    theme: "Consolidating the term's number, geometry, and problem-solving skills.",
    themeVi: "Củng cố kỹ năng số học, hình học và giải toán của cả học kỳ.",
    videos: { en: "uG8fMFpt41I", vi: "ffsPzLahVzQ" },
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
    titleVi: "Cấu Trúc Câu & Động Từ Mạnh",
    learningIntentions: [
      "Identify the subject, verb, and object inside a sentence.",
      "Swap weak, overused verbs (is, get, go, said) for strong, precise verbs.",
      "Combine two short simple sentences into one well-built compound sentence.",
    ],
    learningIntentionsVi: [
      "Xác định chủ ngữ, động từ và tân ngữ trong một câu.",
      "Thay các động từ yếu, dùng quá nhiều (is, get, go, said) bằng động từ mạnh, chính xác hơn.",
      "Kết hợp hai câu đơn ngắn thành một câu ghép hoàn chỉnh.",
    ],
    video: {
      title: "Subject-verb agreement | Syntax | Khan Academy",
      titleVi: "Cấu trúc câu trong tiếng Anh",
      videoUrlEn: "dLQwMHgw_ac",
      videoUrlVi: "q0mI9FicfIc",
      durationMinutes: 5,
    },
    visualModel: {
      description:
        "A colour-coded sentence diagram: the subject is boxed in blue, the verb in red, and the object in green, showing how 'The dog sprinted across the muddy park' breaks down into its working parts.",
      descriptionVi:
        "Sơ đồ câu theo màu sắc: chủ ngữ được khoanh màu xanh dương, động từ màu đỏ, tân ngữ màu xanh lá — cho thấy câu 'The dog sprinted across the muddy park' được chia thành các thành phần như thế nào (ví dụ vẫn giữ nguyên tiếng Anh vì đây là bài học về cấu trúc câu tiếng Anh).",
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
          promptVi: "Câu nào dùng động từ mạnh và chính xác nhất?",
          options: [
            "The cat went across the room.",
            "The cat crept across the room.",
            "The cat is across the room.",
            "The cat does go across the room.",
          ],
          correctIndex: 1,
          explanation:
            "'Crept' is a precise, vivid verb that shows how the cat moved, while 'went', 'is', and 'does go' are weak or vague.",
          explanationVi:
            "'Crept' (bò/rón rén) là động từ sinh động, cho thấy rõ con mèo di chuyển thế nào, trong khi 'went', 'is', 'does go' đều yếu hoặc mơ hồ.",
        },
        {
          id: "mon-mc-2",
          prompt: "What is the verb in this sentence: 'Steve finished his homework before dinner.'?",
          promptVi: "Động từ trong câu sau là gì: 'Steve finished his homework before dinner.'?",
          options: ["Steve", "finished", "homework", "dinner"],
          correctIndex: 1,
          explanation: "'Finished' is the action word — it tells us what Steve did.",
          explanationVi: "'Finished' (đã hoàn thành) là từ chỉ hành động — cho biết Steve đã làm gì.",
        },
        {
          id: "mon-mc-3",
          prompt: "Which of these is a compound sentence?",
          promptVi: "Câu nào dưới đây là câu ghép?",
          options: [
            "Steve likes maths.",
            "Steve likes maths, but he loves science.",
            "Maths is hard.",
            "Steve, who is in Year 7, likes maths.",
          ],
          correctIndex: 1,
          explanation:
            "This sentence joins two independent clauses with the conjunction 'but', making it compound.",
          explanationVi: "Câu này nối hai mệnh đề độc lập bằng liên từ 'but' (nhưng), nên đây là câu ghép.",
        },
        {
          id: "mon-mc-4",
          prompt: "Which word is the strongest replacement for the weak verb in 'She got the ball.'?",
          promptVi: "Từ nào thay thế tốt nhất cho động từ yếu trong câu 'She got the ball.'?",
          options: ["had", "grabbed", "did", "was"],
          correctIndex: 1,
          explanation: "'Grabbed' is specific and vivid, showing exactly how she got the ball.",
          explanationVi: "'Grabbed' (chộp lấy) cụ thể và sinh động, cho thấy chính xác cách cô ấy lấy quả bóng.",
        },
        {
          id: "mon-mc-5",
          prompt: "In 'The wind howled through the trees,' what is the subject?",
          promptVi: "Trong câu 'The wind howled through the trees,' đâu là chủ ngữ?",
          options: ["howled", "through", "the wind", "the trees"],
          correctIndex: 2,
          explanation: "'The wind' is the noun performing the action (howling).",
          explanationVi: "'The wind' (cơn gió) là danh từ thực hiện hành động (gào rú).",
        },
      ],
      flashcards: [
        {
          id: "mon-fc-1",
          front: "Weak verb: 'said' (angrily)",
          frontVi: "Động từ yếu: 'said' (nói, một cách giận dữ)",
          back: "Strong verb: 'snapped' or 'shouted'",
          backVi: "Động từ mạnh: 'snapped' (quát) hoặc 'shouted' (hét lên)",
        },
        {
          id: "mon-fc-2",
          front: "Weak verb: 'walked' (slowly)",
          frontVi: "Động từ yếu: 'walked' (đi, một cách chậm rãi)",
          back: "Strong verb: 'shuffled' or 'trudged'",
          backVi: "Động từ mạnh: 'shuffled' (lê bước) hoặc 'trudged' (lầm lũi bước đi)",
        },
        {
          id: "mon-fc-3",
          front: "What is a subject?",
          frontVi: "Chủ ngữ là gì?",
          back: "The noun or pronoun doing the action in the sentence.",
          backVi: "Danh từ hoặc đại từ thực hiện hành động trong câu.",
        },
        {
          id: "mon-fc-4",
          front: "What is a compound sentence?",
          frontVi: "Câu ghép là gì?",
          back: "Two independent clauses joined with 'and', 'but', 'so', or 'or'.",
          backVi: "Hai mệnh đề độc lập được nối bằng 'and', 'but', 'so', hoặc 'or'.",
        },
        {
          id: "mon-fc-5",
          front: "Weak verb: 'looked' (quickly)",
          frontVi: "Động từ yếu: 'looked' (nhìn, một cách nhanh chóng)",
          back: "Strong verb: 'glanced' or 'glimpsed'",
          backVi: "Động từ mạnh: 'glanced' (liếc nhìn) hoặc 'glimpsed' (thoáng thấy)",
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
      descriptionVi:
        "Viết lại mỗi câu bằng một động từ mạnh, chính xác hơn, sau đó kết hợp hai câu đơn thành một câu ghép hoàn chỉnh.",
      items: [
        {
          id: "mon-ta-1",
          prompt: "Rewrite this sentence with a stronger verb: 'The boy went to school quickly.'",
          promptVi: "Viết lại câu sau bằng động từ mạnh hơn: 'The boy went to school quickly.'",
          placeholder: "Type your improved sentence...",
        },
        {
          id: "mon-ta-2",
          prompt: "Rewrite this sentence with a stronger verb: 'The storm was very loud.'",
          promptVi: "Viết lại câu sau bằng động từ mạnh hơn: 'The storm was very loud.'",
          placeholder: "Type your improved sentence...",
        },
        {
          id: "mon-ta-3",
          prompt: "Combine these two sentences into one compound sentence: 'Steve studied hard. He passed the test.'",
          promptVi: "Kết hợp hai câu sau thành một câu ghép: 'Steve studied hard. He passed the test.'",
          placeholder: "Type your combined sentence...",
        },
        {
          id: "mon-ta-4",
          prompt: "Identify the subject, verb, and object in this sentence: 'The teacher explained the lesson.'",
          promptVi: "Xác định chủ ngữ, động từ và tân ngữ trong câu: 'The teacher explained the lesson.'",
          multiline: true,
          placeholder: "Subject: ... Verb: ... Object: ...",
        },
        {
          id: "mon-ta-5",
          prompt: "Write your own sentence using a strong verb instead of the weak verb 'got'.",
          promptVi: "Viết một câu của riêng bạn, dùng động từ mạnh thay cho động từ yếu 'got'.",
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
    titleVi: "Cấu Trúc Đoạn Văn (PEEL) & Lập Luận",
    learningIntentions: [
      "Understand Point, Evidence, Explain, Link (PEEL) and how each part builds an argument.",
      "Draft clear analytical topic sentences that state a single, arguable point.",
      "Support an opinion with relevant evidence and explain how it proves the point.",
    ],
    learningIntentionsVi: [
      "Hiểu mô hình đoạn văn PEEL (Luận điểm, Bằng chứng, Giải thích, Liên kết) và cách mỗi phần xây dựng lập luận.",
      "Viết câu chủ đề rõ ràng, nêu một luận điểm duy nhất có thể tranh luận.",
      "Dùng bằng chứng phù hợp để hỗ trợ ý kiến và giải thích bằng chứng đó chứng minh luận điểm như thế nào.",
    ],
    video: {
      title: "Khan Academy — Paragraph Structure",
      titleVi: "Viết đoạn văn nghị luận xã hội / đoạn văn PEEL chuẩn",
      videoUrlEn: "dLQwMHgw_ac",
      videoUrlVi: "q0mI9FicfIc",
      durationMinutes: 6,
    },
    visualModel: {
      description:
        "A four-step PEEL ladder: Point (the topic sentence), Evidence (a quote or fact), Explain (how the evidence proves the point), Link (a closing sentence that ties back to the argument).",
      descriptionVi:
        "Sơ đồ 'thang PEEL' bốn bước: Point (câu chủ đề), Evidence (dẫn chứng hoặc số liệu), Explain (giải thích dẫn chứng chứng minh luận điểm), Link (câu kết nối trở lại lập luận).",
      glossary: [
        { en: "point", vi: "luận điểm", note: "the topic sentence that states your main claim" },
        { en: "evidence", vi: "bằng chứng", note: "a quote, fact, or example that supports the point" },
        { en: "explain", vi: "giải thích", note: "how the evidence proves the point" },
        { en: "link", vi: "liên kết", note: "a closing sentence that ties the paragraph back to the argument" },
        { en: "topic sentence", vi: "câu chủ đề", note: "the first sentence of a paragraph, stating its main idea" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "tue-mc-1",
          prompt: "In the PEEL model, what does the first 'E' stand for?",
          promptVi: "Trong mô hình PEEL, chữ 'E' đầu tiên là viết tắt của từ gì?",
          options: ["Explain", "Evidence", "Example", "Evaluate"],
          correctIndex: 1,
          explanation: "The first E is Evidence — the quote, fact, or example that supports your point.",
          explanationVi: "Chữ E đầu tiên là Evidence (Bằng chứng) — dẫn chứng, số liệu hoặc ví dụ hỗ trợ luận điểm của bạn.",
        },
        {
          id: "tue-mc-2",
          prompt: "Which sentence is the best topic sentence for a PEEL paragraph about school uniforms?",
          promptVi: "Câu nào là câu chủ đề tốt nhất cho đoạn văn PEEL về đồng phục học sinh?",
          options: [
            "School uniforms are a topic.",
            "School uniforms should be required because they reduce bullying and build school pride.",
            "I like blue.",
            "Many students wear clothes.",
          ],
          correctIndex: 1,
          explanation:
            "A strong topic sentence states a single, arguable point — this one gives two clear reasons.",
          explanationVi:
            "Câu chủ đề mạnh nêu một luận điểm duy nhất có thể tranh luận — câu này đưa ra hai lý do rõ ràng.",
        },
        {
          id: "tue-mc-3",
          prompt: "Which part of PEEL explains how the evidence proves the point?",
          promptVi: "Phần nào của PEEL giải thích bằng chứng chứng minh luận điểm như thế nào?",
          options: ["Point", "Evidence", "Explain", "Link"],
          correctIndex: 2,
          explanation: "The Explain step connects the evidence back to the point.",
          explanationVi: "Bước Explain (Giải thích) kết nối bằng chứng trở lại luận điểm.",
        },
        {
          id: "tue-mc-4",
          prompt: "What is the job of the Link sentence?",
          promptVi: "Nhiệm vụ của câu Link (Liên kết) là gì?",
          options: [
            "To introduce a new topic",
            "To tie the paragraph back to the main argument",
            "To list more evidence",
            "To end the essay",
          ],
          correctIndex: 1,
          explanation: "The Link sentence closes the paragraph by tying it back to the overall argument.",
          explanationVi: "Câu Link kết thúc đoạn văn bằng cách kết nối trở lại lập luận chung.",
        },
        {
          id: "tue-mc-5",
          prompt: "Which of these is the strongest evidence for the point 'Reading improves vocabulary'?",
          promptVi: "Đâu là bằng chứng mạnh nhất cho luận điểm 'Đọc sách giúp mở rộng vốn từ'?",
          options: [
            "I think reading is good.",
            "A 2019 study found students who read 20 minutes a day learned 1,800 new words a year.",
            "Books are made of paper.",
            "Some people read.",
          ],
          correctIndex: 1,
          explanation: "A specific study with numbers is strong, verifiable evidence.",
          explanationVi: "Một nghiên cứu cụ thể có số liệu là bằng chứng mạnh, có thể kiểm chứng.",
        },
      ],
      flashcards: [
        {
          id: "tue-fc-1",
          front: "PEEL stands for...",
          frontVi: "PEEL là viết tắt của...",
          back: "Point, Evidence, Explain, Link",
          backVi: "Luận điểm, Bằng chứng, Giải thích, Liên kết",
        },
        {
          id: "tue-fc-2",
          front: "What is a topic sentence?",
          frontVi: "Câu chủ đề là gì?",
          back: "The first sentence of a paragraph, stating its main idea.",
          backVi: "Câu đầu tiên của đoạn văn, nêu ý chính của đoạn.",
        },
        {
          id: "tue-fc-3",
          front: "Weak connector: 'and then'",
          frontVi: "Từ nối yếu: 'and then'",
          back: "Strong connector: 'furthermore' or 'consequently'",
          backVi: "Từ nối mạnh: 'furthermore' (hơn nữa) hoặc 'consequently' (do đó)",
        },
        {
          id: "tue-fc-4",
          front: "What makes evidence strong?",
          frontVi: "Điều gì làm bằng chứng trở nên mạnh?",
          back: "It is specific, verifiable, and directly supports the point.",
          backVi: "Bằng chứng cụ thể, có thể kiểm chứng, và trực tiếp hỗ trợ luận điểm.",
        },
        {
          id: "tue-fc-5",
          front: "Weak connector: 'also'",
          frontVi: "Từ nối yếu: 'also'",
          back: "Strong connector: 'moreover' or 'in addition'",
          backVi: "Từ nối mạnh: 'moreover' (hơn nữa) hoặc 'in addition' (thêm vào đó)",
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
      descriptionVi:
        "Xác định các phần của đoạn văn PEEL, sắp xếp lại đoạn văn bị xáo trộn, và thay các từ nối yếu bằng từ nối mạnh hơn.",
      items: [
        {
          id: "tue-ta-1",
          prompt:
            "Read this sentence and label it as Point, Evidence, Explain, or Link: 'For example, a 2019 study found that students who read daily learned 1,800 new words a year.'",
          promptVi:
            "Đọc câu sau và ghi nhãn Point, Evidence, Explain, hoặc Link: 'For example, a 2019 study found that students who read daily learned 1,800 new words a year.'",
          placeholder: "Point / Evidence / Explain / Link",
        },
        {
          id: "tue-ta-2",
          prompt:
            "Reconstruct this scrambled PEEL paragraph into the correct order (write the letters in order):\nA. This shows that daily reading directly builds vocabulary.\nB. Reading every day improves vocabulary.\nC. A 2019 study found students who read 20 minutes a day learned 1,800 new words a year.\nD. Therefore, schools should set aside daily reading time.",
          promptVi:
            "Sắp xếp lại đoạn văn PEEL bị xáo trộn sau theo đúng thứ tự (viết các chữ cái theo thứ tự):\nA. This shows that daily reading directly builds vocabulary.\nB. Reading every day cải thiện vốn từ vựng.\nC. A 2019 study found students who read 20 minutes a day learned 1,800 new words a year.\nD. Therefore, schools should set aside daily reading time.",
          multiline: true,
          placeholder: "Order: ...",
        },
        {
          id: "tue-ta-3",
          prompt:
            "Replace the weak connector in this sentence with a stronger one: 'I like reading, and also I like writing.'",
          promptVi:
            "Thay từ nối yếu trong câu sau bằng một từ nối mạnh hơn: 'I like reading, and also I like writing.'",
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
      title: "Number sets | Fractions | Pre-Algebra | Khan Academy",
      titleVi: "Tập Hợp. Phần Tử Của Tập Hợp",
      videoUrlEn: "dLQwMHgw_ac",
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
      interactive: {
        kind: "number-line",
        max: 12,
        highlighted: [4, 5, 6, 7, 8, 9],
        caption: "Set A = {4, 5, 6, 7, 8, 9} — the natural numbers greater than 3 and less than 10.",
        captionVi: "Tập hợp A = {4, 5, 6, 7, 8, 9} — các số tự nhiên lớn hơn 3 và nhỏ hơn 10.",
      },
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
      titleVi: "Thứ tự thực hiện phép tính - Toán lớp 6",
      videoUrlEn: "dLQwMHgw_ac",
      videoUrlVi: "q0mI9FicfIc",
      durationMinutes: 10,
    },
    visualModel: {
      description:
        "A step-by-step 'operations staircase' diagram showing the BEDMAS order — Brackets, then Exponents, then Division & Multiplication (left to right), then Addition & Subtraction (left to right) — worked through using a shopping receipt example.",
      descriptionVi:
        "Sơ đồ 'cầu thang phép tính' từng bước thể hiện thứ tự BEDMAS — Dấu ngoặc, rồi Lũy thừa, rồi Nhân & Chia (từ trái sang phải), rồi Cộng & Trừ (từ trái sang phải) — minh họa bằng ví dụ hóa đơn mua sắm.",
      interactive: {
        kind: "bedmas-staircase",
        expression: "6 × (2 + 1)²",
        steps: [
          {
            label: "Brackets",
            labelVi: "Dấu ngoặc",
            symbol: "( )",
            expressionAfter: "6 × 3²",
            note: "(2 + 1) = 3",
            noteVi: "(2 + 1) = 3",
          },
          {
            label: "Exponents",
            labelVi: "Lũy thừa",
            symbol: "x²",
            expressionAfter: "6 × 9",
            note: "3² = 9",
            noteVi: "3² = 9",
          },
          {
            label: "× ÷ (left to right)",
            labelVi: "× ÷ (trái sang phải)",
            symbol: "× ÷",
            expressionAfter: "54",
            note: "6 × 9 = 54",
            noteVi: "6 × 9 = 54",
          },
          {
            label: "+ − (left to right)",
            labelVi: "+ − (trái sang phải)",
            symbol: "+ −",
            expressionAfter: "54",
            note: "Nothing left to add or subtract — done!",
            noteVi: "Không còn gì để cộng hoặc trừ — xong rồi!",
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
          correctIndex: 2,
          explanation: "Exponent first: $3^2=9$. Then divide: $20\\div4=5$. Then add: $5+9=13$.",
          explanationVi: "Lũy thừa trước: $3^2=9$. Rồi chia: $20\\div4=5$. Rồi cộng: $5+9=13$.",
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
      textbookName: "Start Right Maths 7",
      pageNumber: 34,
      exerciseNumber: "Exercise 3B",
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
      videoUrlEn: "",
      videoUrlVi: "",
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
    titleVi: "Thực hành viết mở rộng & Rà soát văn bản",
    learningIntentions: [
      "Vary sentence length and structure to keep the reader engaged.",
      "Replace weak verbs and vague words with precise, vivid choices.",
      "Use PEEL transitions to link paragraphs into a coherent whole.",
    ],
    learningIntentionsVi: [
      "Thay đổi độ dài và cấu trúc câu để giữ người đọc hứng thú.",
      "Thay động từ yếu và từ mơ hồ bằng lựa chọn chính xác, sinh động.",
      "Dùng từ nối PEEL để liên kết các đoạn văn thành một chỉnh thể mạch lạc.",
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
      descriptionVi:
        "Một đoạn văn được trau chuốt sẽ xen kẽ câu ngắn và câu dài. Câu ngắn tạo điểm nhấn; câu dài giải thích. Từ nối PEEL (\"Furthermore,\", \"However,\", \"Therefore,\") liên kết mỗi đoạn trở lại lập luận.",
      glossary: [
        { en: "sentence variety", vi: "đa dạng câu", note: "mixing short and long sentences for rhythm" },
        { en: "precise verb", vi: "động từ chính xác", note: "a vivid verb that replaces a weak one" },
        { en: "transition", vi: "từ nối", note: "a word or phrase that links ideas between sentences or paragraphs" },
        { en: "proofread", vi: "rà soát", note: "read carefully to find and fix errors" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w1-sat-mc-1",
          prompt: "Which sentence is the most polished?",
          promptVi: "Câu nào được trau chuốt nhất?",
          options: [
            "The dog went to the park and it was good.",
            "The dog bounded into the park, tail wagging.",
            "The dog is at the park.",
            "The dog did go to the park.",
          ],
          correctIndex: 1,
          explanation: "It uses a precise verb (\"bounded\") and a vivid detail (\"tail wagging\").",
          explanationVi: "Câu này dùng động từ chính xác (\"bounded\") và chi tiết sinh động (\"tail wagging\").",
        },
        {
          id: "w1-sat-mc-2",
          prompt: "Which transition best links two paragraphs that contrast?",
          promptVi: "Từ nối nào phù hợp nhất để liên kết hai đoạn văn tương phản?",
          options: ["Furthermore,", "However,", "Therefore,", "For example,"],
          correctIndex: 1,
          explanation: "\"However,\" signals a contrast between the two paragraphs.",
          explanationVi: "\"However,\" báo hiệu sự tương phản giữa hai đoạn văn.",
        },
        {
          id: "w1-sat-mc-3",
          prompt: "Why do writers mix short and long sentences?",
          promptVi: "Tại sao người viết xen kẽ câu ngắn và câu dài?",
          options: [
            "To make the writing longer",
            "To create rhythm and keep the reader engaged",
            "To confuse the reader",
            "Because short sentences are always better",
          ],
          correctIndex: 1,
          explanation: "Variety creates rhythm and holds the reader's attention.",
          explanationVi: "Sự đa dạng tạo nhịp điệu và giữ sự chú ý của người đọc.",
        },
      ],
      flashcards: [
        { id: "w1-sat-fc-1", front: "Weak: \"The food was good.\"", frontVi: "Yếu: \"The food was good.\"", back: "Strong: \"The food was delicious.\"", backVi: "Mạnh: \"The food was delicious.\"" },
        { id: "w1-sat-fc-2", front: "Contrast transition", frontVi: "Từ nối tương phản", back: "\"However,\"", backVi: "\"However,\"" },
        { id: "w1-sat-fc-3", front: "Cause transition", frontVi: "Từ nối nguyên nhân", back: "\"Therefore,\"", backVi: "\"Therefore,\"" },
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
      descriptionVi:
        "Phân tích đoạn văn mẫu, rồi viết lại với động từ mạnh hơn, độ dài câu đa dạng, và từ nối PEEL rõ ràng.",
      items: [
        {
          id: "w1-sat-ta-1",
          prompt:
            "Read this paragraph and identify one weak verb and one place where a PEEL transition is missing:\n\"Reading is good. It helps you learn words. It also helps you write better. So you should read every day.\"",
          promptVi:
            "Đọc đoạn văn sau và chỉ ra một động từ yếu và một chỗ thiếu từ nối PEEL:\n\"Reading is good. It helps you learn words. It also helps you write better. So you should read every day.\"",
          multiline: true,
          placeholder: "Weak verb: ...\nMissing transition: ...",
        },
        {
          id: "w1-sat-ta-2",
          prompt:
            "Rewrite the paragraph from question 1 with at least one strong verb, one short sentence, and one long sentence.",
          promptVi:
            "Viết lại đoạn văn ở câu 1 với ít nhất một động từ mạnh, một câu ngắn, và một câu dài.",
          multiline: true,
          placeholder: "Your rewritten paragraph...",
        },
        {
          id: "w1-sat-ta-3",
          prompt:
            "Proofread this sentence and correct all errors: \"the student's was very proud of there work on the project\"",
          promptVi:
            "Rà soát câu sau và sửa tất cả lỗi: \"the student's was very proud of there work on the project\"",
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
      textbookName: "Start Right Maths 7",
      pageNumber: 38,
      exerciseNumber: "Exercise 3C — Week 1 Review",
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
  // MONDAY — Introduction to Powers & Base
  // ---------------------------------------------------------------------
  {
    id: "w2-mon-intro-powers",
    week: 2,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-12",
    subject: "maths",
    moduleId: "exponents",
    title: "Introduction to Powers & Base",
    titleVi: "Khái niệm lũy thừa & Cơ số",
    learningIntentions: [
      "Understand base and exponent notation",
      "Calculate basic powers of natural numbers",
    ],
    learningIntentionsVi: [
      "Hiểu khái niệm cơ số và số mũ",
      "Tính giá trị các lũy thừa cơ bản",
    ],
    video: {
      title: "Introduction to Exponents",
      titleVi: "Giới thiệu về lũy thừa",
      videoUrlEn: "vo8etPDJ4AE",
      videoUrlVi: "f9OVigQwQeU",
      durationMinutes: 10,
    },
    visualModel: {
      description:
        "A power $a^n$ is shorthand for repeated multiplication: $a^n = a \\times a \\times \\dots \\times a$ ($n$ factors). The base $a$ is the number being multiplied; the exponent $n$ counts how many times it appears.",
      descriptionVi:
        "Lũy thừa $a^n$ là cách viết gọn của phép nhân lặp lại: $a^n = a \\times a \\times \\dots \\times a$ ($n$ thừa số). Cơ số $a$ là số được nhân; số mũ $n$ cho biết số lần xuất hiện của $a$.",
      glossary: [
        { en: "base", vi: "cơ số", note: "the number being multiplied repeatedly" },
        { en: "exponent", vi: "số mũ", note: "how many times the base is used as a factor" },
        { en: "power", vi: "lũy thừa", note: "the result of raising a base to an exponent" },
        { en: "squared", vi: "bình phương", note: "raised to the power of 2" },
        { en: "cubed", vi: "lập phương", note: "raised to the power of 3" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-mon-mc-1",
          prompt: "In the expression $5^3$, which number is the base?",
          promptVi: "Trong biểu thức $5^3$, số nào là cơ số?",
          options: ["$3$", "$5$", "$15$", "$125$"],
          correctIndex: 1,
          explanation: "The base is the number being multiplied — here that is $5$.",
          explanationVi: "Cơ số là số được nhân lặp lại — ở đây là $5$.",
        },
        {
          id: "w2-mon-mc-2",
          prompt: "What is $2^4$?",
          promptVi: "$2^4$ bằng bao nhiêu?",
          options: ["$8$", "$16$", "$24$", "$32$"],
          correctIndex: 1,
          explanation: "$2^4 = 2 \\times 2 \\times 2 \\times 2 = 16$.",
          explanationVi: "$2^4 = 2 \\times 2 \\times 2 \\times 2 = 16$.",
        },
        {
          id: "w2-mon-mc-3",
          prompt: "Write $7 \\times 7 \\times 7$ as a power.",
          promptVi: "Viết $7 \\times 7 \\times 7$ dưới dạng lũy thừa.",
          options: ["$3^7$", "$7^3$", "$7 \\times 3$", "$21$"],
          correctIndex: 1,
          explanation: "The base $7$ appears $3$ times, so the power is $7^3$.",
          explanationVi: "Cơ số $7$ xuất hiện $3$ lần, nên lũy thừa là $7^3$.",
        },
      ],
      flashcards: [
        {
          id: "w2-mon-fc-1",
          front: "$a^n$ means...",
          frontVi: "$a^n$ nghĩa là...",
          back: "$a$ multiplied by itself $n$ times.",
          backVi: "$a$ nhân với chính nó $n$ lần.",
        },
        {
          id: "w2-mon-fc-2",
          front: "$10^2$",
          frontVi: "$10^2$",
          back: "$100$",
          backVi: "$100$",
        },
        {
          id: "w2-mon-fc-3",
          front: "$3^3$",
          frontVi: "$3^3$",
          back: "$27$",
          backVi: "$27$",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Maths 7",
      pageNumber: 42,
      exerciseNumber: "Exercise 4A",
      description:
        "Write each repeated product as a power, then evaluate it. See the Week 2 practice set in the parent dashboard for the full SGK-aligned worksheet.",
      descriptionVi:
        "Viết mỗi tích lặp lại dưới dạng lũy thừa, rồi tính giá trị. Xem bộ bài tập Tuần 2 trong bảng điều khiển phụ huynh để có phiếu bài tập đầy đủ theo SGK.",
      items: [
        {
          id: "w2-mon-ta-1",
          prompt: "Write $4 \\times 4 \\times 4 \\times 4$ as a power and evaluate it.",
          promptVi: "Viết $4 \\times 4 \\times 4 \\times 4$ dưới dạng lũy thừa và tính giá trị.",
          placeholder: "Power: ... Value: ...",
        },
        {
          id: "w2-mon-ta-2",
          prompt: "Evaluate $6^2$ and $2^6$. Are they equal? Explain.",
          promptVi: "Tính $6^2$ và $2^6$. Chúng có bằng nhau không? Giải thích.",
          multiline: true,
          placeholder: "Your answer...",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // TUESDAY — Multiplying & Dividing Powers with Same Base
  // ---------------------------------------------------------------------
  {
    id: "w2-tue-mult-div-powers",
    week: 2,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-13",
    subject: "maths",
    moduleId: "exponents",
    title: "Multiplying & Dividing Powers with Same Base",
    titleVi: "Nhân và chia hai lũy thừa cùng cơ số",
    learningIntentions: [
      "Apply the rule $a^m \\cdot a^n = a^{m+n}$",
      "Apply the rule $a^m : a^n = a^{m-n}$ (with $m \\ge n$)",
    ],
    learningIntentionsVi: [
      "Áp dụng công thức $a^m \\cdot a^n = a^{m+n}$",
      "Áp dụng công thức $a^m : a^n = a^{m-n}$ (với $m \\ge n$)",
    ],
    video: {
      title: "Exponent Rules",
      titleVi: "Quy tắc lũy thừa",
      videoUrlEn: "vo8etPDJ4AE",
      videoUrlVi: "f9OVigQwQeU",
      durationMinutes: 12,
    },
    visualModel: {
      description:
        "When multiplying powers with the same base, add the exponents: $a^m \\cdot a^n = a^{m+n}$. When dividing, subtract: $a^m : a^n = a^{m-n}$ (for $m \\ge n$, $a \\neq 0$).",
      descriptionVi:
        "Khi nhân hai lũy thừa cùng cơ số, ta cộng các số mũ: $a^m \\cdot a^n = a^{m+n}$. Khi chia, ta trừ các số mũ: $a^m : a^n = a^{m-n}$ (với $m \\ge n$, $a \\neq 0$).",
      glossary: [
        { en: "same base", vi: "cùng cơ số", note: "both powers share the identical base number" },
        { en: "add exponents", vi: "cộng số mũ", note: "the rule for multiplying powers with the same base" },
        { en: "subtract exponents", vi: "trừ số mũ", note: "the rule for dividing powers with the same base" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w2-tue-mc-1",
          prompt: "Simplify $2^3 \\cdot 2^4$.",
          promptVi: "Rút gọn $2^3 \\cdot 2^4$.",
          options: ["$2^7$", "$2^{12}$", "$4^7$", "$2^1$"],
          correctIndex: 0,
          explanation: "Same base, so add the exponents: $2^{3+4} = 2^7$.",
          explanationVi: "Cùng cơ số, nên cộng số mũ: $2^{3+4} = 2^7$.",
        },
        {
          id: "w2-tue-mc-2",
          prompt: "Simplify $5^6 : 5^2$.",
          promptVi: "Rút gọn $5^6 : 5^2$.",
          options: ["$5^3$", "$5^4$", "$5^8$", "$1^4$"],
          correctIndex: 1,
          explanation: "Same base, so subtract the exponents: $5^{6-2} = 5^4$.",
          explanationVi: "Cùng cơ số, nên trừ số mũ: $5^{6-2} = 5^4$.",
        },
        {
          id: "w2-tue-mc-3",
          prompt: "Which expression is NOT equal to $3^5$?",
          promptVi: "Biểu thức nào KHÔNG bằng $3^5$?",
          options: ["$3^2 \\cdot 3^3$", "$3^7 : 3^2$", "$3^1 \\cdot 3^4$", "$3^2 \\cdot 3^2$"],
          correctIndex: 3,
          explanation: "$3^2 \\cdot 3^2 = 3^4$, not $3^5$.",
          explanationVi: "$3^2 \\cdot 3^2 = 3^4$, không phải $3^5$.",
        },
      ],
      flashcards: [
        {
          id: "w2-tue-fc-1",
          front: "$a^m \\cdot a^n$",
          frontVi: "$a^m \\cdot a^n$",
          back: "$a^{m+n}$",
          backVi: "$a^{m+n}$",
        },
        {
          id: "w2-tue-fc-2",
          front: "$a^m : a^n$ ($m \\ge n$)",
          frontVi: "$a^m : a^n$ ($m \\ge n$)",
          back: "$a^{m-n}$",
          backVi: "$a^{m-n}$",
        },
        {
          id: "w2-tue-fc-3",
          front: "$x^4 \\cdot x^4$",
          frontVi: "$x^4 \\cdot x^4$",
          back: "$x^8$",
          backVi: "$x^8$",
        },
      ],
    },
    breakMinutes: 5,
    practice: {
      kind: "textbook",
      textbookName: "Start Right Maths 7",
      pageNumber: 46,
      exerciseNumber: "Exercise 4B",
      description:
        "Simplify each expression using the same-base rules, then evaluate where possible.",
      descriptionVi:
        "Rút gọn mỗi biểu thức bằng quy tắc cùng cơ số, rồi tính giá trị nếu có thể.",
      items: [
        {
          id: "w2-tue-ta-1",
          prompt: "Simplify: $7^3 \\cdot 7^5$",
          promptVi: "Rút gọn: $7^3 \\cdot 7^5$",
          placeholder: "Your answer...",
        },
        {
          id: "w2-tue-ta-2",
          prompt: "Simplify: $10^9 : 10^4$",
          promptVi: "Rút gọn: $10^9 : 10^4$",
          placeholder: "Your answer...",
        },
        {
          id: "w2-tue-ta-3",
          prompt: "Simplify and evaluate: $2^3 \\cdot 2^2$",
          promptVi: "Rút gọn và tính: $2^3 \\cdot 2^2$",
          placeholder: "Simplified: ... Value: ...",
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
      textbookName: "Start Right Maths 7",
      pageNumber: 50,
      exerciseNumber: "Exercise 4C",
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
      textbookName: "Start Right Maths 7",
      pageNumber: 54,
      exerciseNumber: "Exercise 4D",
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
  // FRIDAY — Exponent Review & Challenge Drills
  // ---------------------------------------------------------------------
  {
    id: "w2-fri-synthesis-review",
    week: 2,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 2 · Term 4",
    date: "2026-10-16",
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
          id: "w2-fri-mc-1",
          prompt: "Simplify: $3^4 \\cdot 3^2 : 3^3$",
          promptVi: "Rút gọn: $3^4 \\cdot 3^2 : 3^3$",
          options: ["$3^3$", "$3^5$", "$3^9$", "$3^1$"],
          correctIndex: 0,
          explanation: "$3^{4+2-3} = 3^3$.",
          explanationVi: "$3^{4+2-3} = 3^3$.",
        },
        {
          id: "w2-fri-mc-2",
          prompt: "Which is larger: $2^5$ or $5^2$?",
          promptVi: "Số nào lớn hơn: $2^5$ hay $5^2$?",
          options: ["$2^5$", "$5^2$", "They are equal", "Cannot be compared"],
          correctIndex: 0,
          explanation: "$2^5 = 32$ and $5^2 = 25$, so $2^5$ is larger.",
          explanationVi: "$2^5 = 32$ và $5^2 = 25$, nên $2^5$ lớn hơn.",
        },
        {
          id: "w2-fri-mc-3",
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
          id: "w2-fri-fc-1",
          front: "$a^m \\cdot a^n : a^p$",
          frontVi: "$a^m \\cdot a^n : a^p$",
          back: "$a^{m+n-p}$",
          backVi: "$a^{m+n-p}$",
        },
        {
          id: "w2-fri-fc-2",
          front: "$2^6$",
          frontVi: "$2^6$",
          back: "$64$",
          backVi: "$64$",
        },
        {
          id: "w2-fri-fc-3",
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
      textbookName: "Start Right Maths 7",
      pageNumber: 58,
      exerciseNumber: "Exercise 4E — Review",
      description:
        "Mixed review: simplify, evaluate, and solve for the unknown exponent. Show all working.",
      descriptionVi:
        "Ôn tập tổng hợp: rút gọn, tính giá trị, và tìm số mũ chưa biết. Trình bày đầy đủ các bước.",
      items: [
        {
          id: "w2-fri-ta-1",
          prompt: "Simplify: $x^5 \\cdot x^3 : x^2$",
          promptVi: "Rút gọn: $x^5 \\cdot x^3 : x^2$",
          placeholder: "Your answer...",
        },
        {
          id: "w2-fri-ta-2",
          prompt: "Find $n$: $3^n = 243$",
          promptVi: "Tìm $n$: $3^n = 243$",
          placeholder: "n = ...",
        },
        {
          id: "w2-fri-ta-3",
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
function weekPractice(week: number, dayIndex: number, description: string, descriptionVi: string) {
  return {
    kind: "textbook" as const,
    textbookName: "Start Right Maths 7",
    pageNumber: 60 + week * 4 + dayIndex,
    exerciseNumber: `Exercise ${week}.${dayIndex + 1}`,
    description,
    descriptionVi,
    items: [],
  };
}

const WEEK3_LESSONS: Lesson[] = [
  {
    id: "w3-mon-ops-nobrackets",
    week: 3,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-19",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Operations without Brackets",
    titleVi: "Thứ tự thực hiện phép tính không có dấu ngoặc",
    learningIntentions: [
      "Apply the order of operations to expressions with no brackets.",
      "Evaluate expressions involving +, −, ×, ÷ and exponents left to right.",
    ],
    learningIntentionsVi: [
      "Áp dụng thứ tự thực hiện phép tính cho biểu thức không có dấu ngoặc.",
      "Tính giá trị biểu thức có +, −, ×, ÷ và lũy thừa theo thứ tự từ trái sang phải.",
    ],
    video: weekVideo(3, "Order of Operations — No Brackets", "Thứ tự phép tính không có dấu ngoặc", 10),
    visualModel: {
      description:
        "Without brackets, evaluate in this order: exponents first, then $\\times$ and $\\div$ (left to right), then $+$ and $-$ (left to right). Example: $3 + 4 \\times 2^2 = 3 + 4 \\times 4 = 3 + 16 = 19$.",
      descriptionVi:
        "Khi không có dấu ngoặc, thực hiện theo thứ tự: lũy thừa trước, rồi $\\times$ và $\\div$ (trái sang phải), rồi $+$ và $-$ (trái sang phải). Ví dụ: $3 + 4 \\times 2^2 = 3 + 4 \\times 4 = 3 + 16 = 19$.",
      glossary: [
        { en: "order of operations", vi: "thứ tự thực hiện phép tính", note: "the agreed sequence for evaluating an expression" },
        { en: "exponent", vi: "lũy thừa", note: "evaluated before multiplication and division" },
        { en: "left to right", vi: "từ trái sang phải", note: "the direction for same-priority operations" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-mon-mc-1",
          prompt: "Evaluate $5 + 3 \\times 4$.",
          promptVi: "Tính $5 + 3 \\times 4$.",
          options: ["$32$", "$17$", "$23$", "$12$"],
          correctIndex: 1,
          explanation: "Multiply first: $3 \\times 4 = 12$, then add: $5 + 12 = 17$.",
          explanationVi: "Nhân trước: $3 \\times 4 = 12$, rồi cộng: $5 + 12 = 17$.",
        },
        {
          id: "w3-mon-mc-2",
          prompt: "Evaluate $20 - 12 \\div 4$.",
          promptVi: "Tính $20 - 12 \\div 4$.",
          options: ["$2$", "$17$", "$8$", "$16$"],
          correctIndex: 1,
          explanation: "Divide first: $12 \\div 4 = 3$, then subtract: $20 - 3 = 17$.",
          explanationVi: "Chia trước: $12 \\div 4 = 3$, rồi trừ: $20 - 3 = 17$.",
        },
        {
          id: "w3-mon-mc-3",
          prompt: "Evaluate $2^3 + 4 \\times 2$.",
          promptVi: "Tính $2^3 + 4 \\times 2$.",
          options: ["$16$", "$24$", "$14$", "$12$"],
          correctIndex: 0,
          explanation: "Exponent first: $2^3 = 8$. Multiply: $4 \\times 2 = 8$. Add: $8 + 8 = 16$.",
          explanationVi: "Lũy thừa trước: $2^3 = 8$. Nhân: $4 \\times 2 = 8$. Cộng: $8 + 8 = 16$.",
        },
      ],
      flashcards: [
        { id: "w3-mon-fc-1", front: "BEDMAS order", frontVi: "Thứ tự BEDMAS", back: "Brackets, Exponents, ×÷, +−", backVi: "Ngoặc, Lũy thừa, ×÷, +−" },
        { id: "w3-mon-fc-2", front: "$8 \\div 2 \\times 3$", frontVi: "$8 \\div 2 \\times 3$", back: "$12$ (left to right)", backVi: "$12$ (trái sang phải)" },
        { id: "w3-mon-fc-3", front: "$10 - 2 - 3$", frontVi: "$10 - 2 - 3$", back: "$5$ (left to right)", backVi: "$5$ (trái sang phải)" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(3, 0, "Evaluate each expression using the order of operations (no brackets).", "Tính giá trị mỗi biểu thức theo thứ tự phép tính (không có dấu ngoặc)."),
  },
  {
    id: "w3-tue-ops-brackets",
    week: 3,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-20",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Operations with Parentheses (), [], {}",
    titleVi: "Thứ tự phép tính có dấu ngoặc tròn, vuông, nhọn",
    learningIntentions: [
      "Evaluate expressions with nested brackets: (), then [], then {}.",
      "Recognise that brackets override the usual order of operations.",
    ],
    learningIntentionsVi: [
      "Tính giá trị biểu thức có dấu ngoặc lồng nhau: (), rồi [], rồi {}.",
      "Nhận biết dấu ngoặc làm thay đổi thứ tự phép tính thông thường.",
    ],
    video: weekVideo(3, "Order of Operations with Brackets", "Thứ tự phép tính có dấu ngoặc", 11),
    visualModel: {
      description:
        "Work from the innermost bracket outwards: $\\{\\,[\\,(\\,)\\,]\\,\\}$. Example: $2 \\times \\{3 + [4 - (1 + 1)]\\} = 2 \\times \\{3 + [4 - 2]\\} = 2 \\times \\{3 + 2\\} = 2 \\times 5 = 10$.",
      descriptionVi:
        "Làm từ dấu ngoặc trong cùng ra ngoài: $\\{\\,[\\,(\\,)\\,]\\,\\}$. Ví dụ: $2 \\times \\{3 + [4 - (1 + 1)]\\} = 2 \\times \\{3 + [4 - 2]\\} = 2 \\times \\{3 + 2\\} = 2 \\times 5 = 10$.",
      glossary: [
        { en: "parentheses", vi: "dấu ngoặc tròn", note: "the innermost bracket ( )" },
        { en: "square brackets", vi: "dấu ngoặc vuông", note: "the middle bracket [ ]" },
        { en: "braces", vi: "dấu ngoặc nhọn", note: "the outermost bracket { }" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w3-tue-mc-1",
          prompt: "Evaluate $(3 + 5) \\times 2$.",
          promptVi: "Tính $(3 + 5) \\times 2$.",
          options: ["$11$", "$16$", "$13$", "$10$"],
          correctIndex: 1,
          explanation: "Brackets first: $3 + 5 = 8$, then multiply: $8 \\times 2 = 16$.",
          explanationVi: "Ngoặc trước: $3 + 5 = 8$, rồi nhân: $8 \\times 2 = 16$.",
        },
        {
          id: "w3-tue-mc-2",
          prompt: "Evaluate $[10 - (2 + 3)] \\times 4$.",
          promptVi: "Tính $[10 - (2 + 3)] \\times 4$.",
          options: ["$20$", "$40$", "$28$", "$12$"],
          correctIndex: 0,
          explanation: "Innermost first: $2 + 3 = 5$. Then $10 - 5 = 5$. Then $5 \\times 4 = 20$.",
          explanationVi: "Trong cùng trước: $2 + 3 = 5$. Rồi $10 - 5 = 5$. Rồi $5 \\times 4 = 20$.",
        },
        {
          id: "w3-tue-mc-3",
          prompt: "Evaluate $\\{2 \\times [3 + (4 - 1)]\\}$.",
          promptVi: "Tính $\\{2 \\times [3 + (4 - 1)]\\}$.",
          options: ["$12$", "$14$", "$10$", "$16$"],
          correctIndex: 0,
          explanation: "$4 - 1 = 3$; $3 + 3 = 6$; $2 \\times 6 = 12$.",
          explanationVi: "$4 - 1 = 3$; $3 + 3 = 6$; $2 \\times 6 = 12$.",
        },
      ],
      flashcards: [
        { id: "w3-tue-fc-1", front: "Innermost bracket first", frontVi: "Ngoặc trong cùng trước", back: "(), then [], then {}", backVi: "(), rồi [], rồi {}" },
        { id: "w3-tue-fc-2", front: "$(2 + 3) \\times 4$", frontVi: "$(2 + 3) \\times 4$", back: "$20$", backVi: "$20$" },
        { id: "w3-tue-fc-3", front: "$2 + 3 \\times 4$", frontVi: "$2 + 3 \\times 4$", back: "$14$ (no brackets)", backVi: "$14$ (không ngoặc)" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(3, 1, "Evaluate each expression, working from the innermost bracket outwards.", "Tính giá trị mỗi biểu thức, làm từ dấu ngoặc trong cùng ra ngoài."),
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
    video: weekVideo(3, "Solving for x with Order of Operations", "Tìm x với thứ tự phép tính", 12),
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
    practice: weekPractice(3, 2, "Solve each equation for the unknown x, showing each inverse step.", "Giải mỗi phương trình tìm x, trình bày từng bước làm ngược."),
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
    video: weekVideo(3, "Order of Operations Word Problems", "Bài toán thực tế về thứ tự phép tính", 11),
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
    practice: weekPractice(3, 3, "Write an expression for each situation, then solve and interpret the answer.", "Viết biểu thức cho mỗi tình huống, rồi giải và diễn giải đáp số."),
  },
  {
    id: "w3-fri-bedmas-synthesis",
    week: 3,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 3 · Term 4",
    date: "2026-10-23",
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
          id: "w3-fri-mc-1",
          prompt: "Evaluate $6 + 2 \\times (5 - 3)^2$.",
          promptVi: "Tính $6 + 2 \\times (5 - 3)^2$.",
          options: ["$14$", "$16$", "$22$", "$10$"],
          correctIndex: 0,
          explanation: "Brackets: $5 - 3 = 2$. Exponent: $2^2 = 4$. Multiply: $2 \\times 4 = 8$. Add: $6 + 8 = 14$.",
          explanationVi: "Ngoặc: $5 - 3 = 2$. Lũy thừa: $2^2 = 4$. Nhân: $2 \\times 4 = 8$. Cộng: $6 + 8 = 14$.",
        },
        {
          id: "w3-fri-mc-2",
          prompt: "Which expression equals $20$?",
          promptVi: "Biểu thức nào bằng $20$?",
          options: ["$2 + 3 \\times 6$", "$(2 + 3) \\times 4$", "$2 \\times 3 + 6$", "$2 + 3 + 6$"],
          correctIndex: 1,
          explanation: "$(2 + 3) \\times 4 = 5 \\times 4 = 20$.",
          explanationVi: "$(2 + 3) \\times 4 = 5 \\times 4 = 20$.",
        },
        {
          id: "w3-fri-mc-3",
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
        { id: "w3-fri-fc-1", front: "$2 + 3 \\times 4$", frontVi: "$2 + 3 \\times 4$", back: "$14$", backVi: "$14$" },
        { id: "w3-fri-fc-2", front: "$(2 + 3) \\times 4$", frontVi: "$(2 + 3) \\times 4$", back: "$20$", backVi: "$20$" },
        { id: "w3-fri-fc-3", front: "BEDMAS priority", frontVi: "Ưu tiên BEDMAS", back: "B → E → ×÷ → +−", backVi: "B → E → ×÷ → +−" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(3, 4, "Mixed BEDMAS review: evaluate, spot the mistake, and correct it.", "Ôn tập BEDMAS tổng hợp: tính giá trị, tìm lỗi sai và sửa lại."),
  },
];

const WEEK4_LESSONS: Lesson[] = [
  {
    id: "w4-mon-divisibility-definition",
    week: 4,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-26",
    subject: "maths",
    moduleId: "divisibility",
    title: "Divisibility Definition & Quotient-Remainder",
    titleVi: "Định nghĩa chia hết & thương - số dư",
    learningIntentions: [
      "State the definition of divisibility: $a \\vdots b$ when $a = b \\cdot q$ for some natural number $q$.",
      "Write a division with remainder as $a = b \\cdot q + r$ with $0 \\le r < b$.",
    ],
    learningIntentionsVi: [
      "Phát biểu định nghĩa chia hết: $a \\vdots b$ khi $a = b \\cdot q$ với $q$ là số tự nhiên.",
      "Viết phép chia có dư dưới dạng $a = b \\cdot q + r$ với $0 \\le r < b$.",
    ],
    video: weekVideo(4, "Divisibility and Remainders", "Quan hệ chia hết và phép chia có dư", 10),
    visualModel: {
      description:
        "Division with remainder: $a = b \\cdot q + r$, where $0 \\le r < b$. If $r = 0$, then $a$ is divisible by $b$ (written $a \\vdots b$).",
      descriptionVi:
        "Phép chia có dư: $a = b \\cdot q + r$, với $0 \\le r < b$. Nếu $r = 0$ thì $a$ chia hết cho $b$ (viết $a \\vdots b$).",
      glossary: [
        { en: "divisible", vi: "chia hết", note: "a is divisible by b when the remainder is 0" },
        { en: "quotient", vi: "thương", note: "the result of the division, q" },
        { en: "remainder", vi: "số dư", note: "what is left over, r, always less than the divisor" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-mon-mc-1",
          prompt: "Is $48$ divisible by $6$?",
          promptVi: "$48$ có chia hết cho $6$ không?",
          options: ["Yes, $48 = 6 \\times 8$", "No, remainder 2", "No, remainder 4", "Yes, $48 = 6 \\times 7$"],
          correctIndex: 0,
          explanation: "$48 = 6 \\times 8$ with remainder 0, so yes.",
          explanationVi: "$48 = 6 \\times 8$ với số dư 0, nên có.",
        },
        {
          id: "w4-mon-mc-2",
          prompt: "Write $29 = 5 \\cdot q + r$ with $0 \\le r < 5$.",
          promptVi: "Viết $29 = 5 \\cdot q + r$ với $0 \\le r < 5$.",
          options: ["$q = 5, r = 4$", "$q = 6, r = -1$", "$q = 5, r = 5$", "$q = 4, r = 9$"],
          correctIndex: 0,
          explanation: "$29 = 5 \\times 5 + 4$, so $q = 5$ and $r = 4$.",
          explanationVi: "$29 = 5 \\times 5 + 4$, nên $q = 5$ và $r = 4$.",
        },
        {
          id: "w4-mon-mc-3",
          prompt: "What is the remainder when $100$ is divided by $7$?",
          promptVi: "Số dư khi chia $100$ cho $7$ là bao nhiêu?",
          options: ["$0$", "$1$", "$2$", "$3$"],
          correctIndex: 2,
          explanation: "$100 = 7 \\times 14 + 2$, so the remainder is 2.",
          explanationVi: "$100 = 7 \\times 14 + 2$, nên số dư là 2.",
        },
      ],
      flashcards: [
        { id: "w4-mon-fc-1", front: "$a \\vdots b$ means...", frontVi: "$a \\vdots b$ nghĩa là...", back: "a is divisible by b (remainder 0)", backVi: "a chia hết cho b (số dư 0)" },
        { id: "w4-mon-fc-2", front: "$a = b \\cdot q + r$", frontVi: "$a = b \\cdot q + r$", back: "Division with remainder, $0 \\le r < b$", backVi: "Phép chia có dư, $0 \\le r < b$" },
        { id: "w4-mon-fc-3", front: "$37 \\div 5$", frontVi: "$37 \\div 5$", back: "$q = 7, r = 2$", backVi: "$q = 7, r = 2$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(4, 0, "Decide whether each division is exact, and write each as a = b·q + r.", "Xác định mỗi phép chia có hết không, và viết dưới dạng a = b·q + r."),
  },
  {
    id: "w4-tue-divisibility-sum-diff",
    week: 4,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-27",
    subject: "maths",
    moduleId: "divisibility",
    title: "Divisibility of a Sum and Difference",
    titleVi: "Tính chất chia hết của một tổng và một hiệu",
    learningIntentions: [
      "Apply: if $a \\vdots m$ and $b \\vdots m$, then $(a + b) \\vdots m$ and $(a - b) \\vdots m$.",
      "Use the property to test divisibility without full division.",
    ],
    learningIntentionsVi: [
      "Áp dụng: nếu $a \\vdots m$ và $b \\vdots m$ thì $(a + b) \\vdots m$ và $(a - b) \\vdots m$.",
      "Dùng tính chất để kiểm tra chia hết mà không cần chia đầy đủ.",
    ],
    video: weekVideo(4, "Divisibility of Sums and Differences", "Tính chất chia hết của tổng và hiệu", 11),
    visualModel: {
      description:
        "If both terms share a divisor, so does their sum or difference: $a \\vdots m$ and $b \\vdots m \\Rightarrow (a \\pm b) \\vdots m$. Example: $12 \\vdots 3$ and $9 \\vdots 3$, so $12 + 9 = 21 \\vdots 3$.",
      descriptionVi:
        "Nếu cả hai số hạng cùng chia hết cho một số thì tổng hoặc hiệu của chúng cũng chia hết cho số đó: $a \\vdots m$ và $b \\vdots m \\Rightarrow (a \\pm b) \\vdots m$. Ví dụ: $12 \\vdots 3$ và $9 \\vdots 3$, nên $12 + 9 = 21 \\vdots 3$.",
      glossary: [
        { en: "sum", vi: "tổng", note: "the result of an addition" },
        { en: "difference", vi: "hiệu", note: "the result of a subtraction" },
        { en: "common divisor", vi: "ước chung", note: "a number that divides both terms exactly" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w4-tue-mc-1",
          prompt: "If $15 \\vdots 5$ and $20 \\vdots 5$, is $15 + 20$ divisible by $5$?",
          promptVi: "Nếu $15 \\vdots 5$ và $20 \\vdots 5$, thì $15 + 20$ có chia hết cho $5$ không?",
          options: ["Yes, $35 \\vdots 5$", "No", "Only if both are even", "Cannot tell"],
          correctIndex: 0,
          explanation: "$15 + 20 = 35 = 5 \\times 7$, so yes.",
          explanationVi: "$15 + 20 = 35 = 5 \\times 7$, nên có.",
        },
        {
          id: "w4-tue-mc-2",
          prompt: "If $24 \\vdots 4$ and $16 \\vdots 4$, is $24 - 16$ divisible by $4$?",
          promptVi: "Nếu $24 \\vdots 4$ và $16 \\vdots 4$, thì $24 - 16$ có chia hết cho $4$ không?",
          options: ["Yes, $8 \\vdots 4$", "No", "Only if both are odd", "Cannot tell"],
          correctIndex: 0,
          explanation: "$24 - 16 = 8 = 4 \\times 2$, so yes.",
          explanationVi: "$24 - 16 = 8 = 4 \\times 2$, nên có.",
        },
        {
          id: "w4-tue-mc-3",
          prompt: "Which statement is FALSE?",
          promptVi: "Phát biểu nào SAI?",
          options: [
            "If a and b are both divisible by m, then a + b is divisible by m.",
            "If a is divisible by m but b is not, then a + b is divisible by m.",
            "If a and b are both divisible by m, then a − b is divisible by m.",
            "If a is divisible by m, then k·a is divisible by m for any natural k.",
          ],
          correctIndex: 1,
          explanation: "If b is not divisible by m, then a + b is generally not divisible by m.",
          explanationVi: "Nếu b không chia hết cho m thì a + b nói chung không chia hết cho m.",
        },
      ],
      flashcards: [
        { id: "w4-tue-fc-1", front: "$a \\vdots m, b \\vdots m \\Rightarrow$", frontVi: "$a \\vdots m, b \\vdots m \\Rightarrow$", back: "$(a + b) \\vdots m$", backVi: "$(a + b) \\vdots m$" },
        { id: "w4-tue-fc-2", front: "$a \\vdots m, b \\vdots m \\Rightarrow$", frontVi: "$a \\vdots m, b \\vdots m \\Rightarrow$", back: "$(a - b) \\vdots m$", backVi: "$(a - b) \\vdots m$" },
        { id: "w4-tue-fc-3", front: "$18 \\vdots 6$ and $12 \\vdots 6$", frontVi: "$18 \\vdots 6$ và $12 \\vdots 6$", back: "$18 + 12 = 30 \\vdots 6$", backVi: "$18 + 12 = 30 \\vdots 6$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(4, 1, "Use the sum/difference property to decide divisibility without full division.", "Dùng tính chất tổng/hiệu để xét chia hết mà không cần chia đầy đủ."),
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
    practice: weekPractice(4, 2, "List multiples and factors, and identify prime numbers.", "Liệt kê bội và ước, và nhận biết số nguyên tố."),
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
    practice: weekPractice(4, 3, "Solve grouping and distributing problems, interpreting the remainder in context.", "Giải bài toán chia nhóm và phân phối, diễn giải số dư theo ngữ cảnh."),
  },
  {
    id: "w4-fri-divisibility-challenge",
    week: 4,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 4 · Term 4",
    date: "2026-10-30",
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
          id: "w4-fri-mc-1",
          prompt: "If $a \\vdots 6$ and $b \\vdots 6$, which is NOT necessarily true?",
          promptVi: "Nếu $a \\vdots 6$ và $b \\vdots 6$, điều nào KHÔNG chắc chắn đúng?",
          options: ["$(a + b) \\vdots 6$", "$(a - b) \\vdots 6$", "$(a \\times b) \\vdots 6$", "$(a \\div b) \\vdots 6$"],
          correctIndex: 3,
          explanation: "Division of a by b is not guaranteed to be a whole number, let alone divisible by 6.",
          explanationVi: "Phép chia a cho b không chắc là số tự nhiên, càng không chắc chia hết cho 6.",
        },
        {
          id: "w4-fri-mc-2",
          prompt: "What is the smallest natural number that leaves remainder 1 when divided by 2, 3, and 5?",
          promptVi: "Số tự nhiên nhỏ nhất chia cho 2, 3, 5 đều dư 1 là số nào?",
          options: ["$11$", "$31$", "$16$", "$21$"],
          correctIndex: 1,
          explanation: "$31 = 2 \\times 15 + 1 = 3 \\times 10 + 1 = 5 \\times 6 + 1$.",
          explanationVi: "$31 = 2 \\times 15 + 1 = 3 \\times 10 + 1 = 5 \\times 6 + 1$.",
        },
        {
          id: "w4-fri-mc-3",
          prompt: "How many factors does $36$ have?",
          promptVi: "Số $36$ có bao nhiêu ước?",
          options: ["$6$", "$8$", "$9$", "$12$"],
          correctIndex: 2,
          explanation: "Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36 — nine factors.",
          explanationVi: "Ước của 36: 1, 2, 3, 4, 6, 9, 12, 18, 36 — chín ước.",
        },
      ],
      flashcards: [
        { id: "w4-fri-fc-1", front: "Factors of 36", frontVi: "Ước của 36", back: "1, 2, 3, 4, 6, 9, 12, 18, 36", backVi: "1, 2, 3, 4, 6, 9, 12, 18, 36" },
        { id: "w4-fri-fc-2", front: "$a = b \\cdot q + r$", frontVi: "$a = b \\cdot q + r$", back: "Division with remainder", backVi: "Phép chia có dư" },
        { id: "w4-fri-fc-3", front: "Smallest number ≡ 1 (mod 2, 3, 5)", frontVi: "Số nhỏ nhất ≡ 1 (mod 2, 3, 5)", back: "$31$", backVi: "$31$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(4, 4, "Mixed divisibility review and challenge problems.", "Ôn tập chia hết tổng hợp và bài toán nâng cao."),
  },
];

const WEEK5_LESSONS: Lesson[] = [
  {
    id: "w5-mon-div-rule-2-5",
    week: 5,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-02",
    subject: "maths",
    moduleId: "divisibility",
    title: "Divisibility Rules for 2 and 5",
    titleVi: "Dấu hiệu chia hết cho 2 và 5",
    learningIntentions: [
      "Apply the rule: a number is divisible by 2 if its last digit is even.",
      "Apply the rule: a number is divisible by 5 if its last digit is 0 or 5.",
    ],
    learningIntentionsVi: [
      "Áp dụng: số chia hết cho 2 nếu chữ số tận cùng là số chẵn.",
      "Áp dụng: số chia hết cho 5 nếu chữ số tận cùng là 0 hoặc 5.",
    ],
    video: weekVideo(5, "Divisibility Rules for 2 and 5", "Dấu hiệu chia hết cho 2 và 5", 9),
    visualModel: {
      description:
        "Divisible by 2: last digit $\\in \\{0, 2, 4, 6, 8\\}$. Divisible by 5: last digit $\\in \\{0, 5\\}$. Divisible by both 2 and 5: last digit is $0$.",
      descriptionVi:
        "Chia hết cho 2: chữ số tận cùng $\\in \\{0, 2, 4, 6, 8\\}$. Chia hết cho 5: chữ số tận cùng $\\in \\{0, 5\\}$. Chia hết cho cả 2 và 5: chữ số tận cùng là $0$.",
      glossary: [
        { en: "last digit", vi: "chữ số tận cùng", note: "the ones digit of a number" },
        { en: "even", vi: "chẵn", note: "a number divisible by 2" },
        { en: "divisibility rule", vi: "dấu hiệu chia hết", note: "a shortcut to test divisibility without dividing" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-mon-mc-1",
          prompt: "Which number is divisible by 2?",
          promptVi: "Số nào chia hết cho 2?",
          options: ["$123$", "$456$", "$789$", "$321$"],
          correctIndex: 1,
          explanation: "456 ends in 6 (even), so it is divisible by 2.",
          explanationVi: "456 tận cùng là 6 (chẵn), nên chia hết cho 2.",
        },
        {
          id: "w5-mon-mc-2",
          prompt: "Which number is divisible by 5?",
          promptVi: "Số nào chia hết cho 5?",
          options: ["$123$", "$456$", "$780$", "$321$"],
          correctIndex: 2,
          explanation: "780 ends in 0, so it is divisible by 5.",
          explanationVi: "780 tận cùng là 0, nên chia hết cho 5.",
        },
        {
          id: "w5-mon-mc-3",
          prompt: "Which number is divisible by both 2 and 5?",
          promptVi: "Số nào chia hết cho cả 2 và 5?",
          options: ["$25$", "$40$", "$55$", "$72$"],
          correctIndex: 1,
          explanation: "40 ends in 0, so it is divisible by both 2 and 5.",
          explanationVi: "40 tận cùng là 0, nên chia hết cho cả 2 và 5.",
        },
      ],
      flashcards: [
        { id: "w5-mon-fc-1", front: "Divisible by 2", frontVi: "Chia hết cho 2", back: "Last digit is even (0,2,4,6,8)", backVi: "Chữ số tận cùng chẵn (0,2,4,6,8)" },
        { id: "w5-mon-fc-2", front: "Divisible by 5", frontVi: "Chia hết cho 5", back: "Last digit is 0 or 5", backVi: "Chữ số tận cùng là 0 hoặc 5" },
        { id: "w5-mon-fc-3", front: "Divisible by 10", frontVi: "Chia hết cho 10", back: "Last digit is 0", backVi: "Chữ số tận cùng là 0" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(5, 0, "Use the last-digit rules to test divisibility by 2 and 5.", "Dùng quy tắc chữ số tận cùng để xét chia hết cho 2 và 5."),
  },
  {
    id: "w5-tue-div-rule-3-9",
    week: 5,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-03",
    subject: "maths",
    moduleId: "divisibility",
    title: "Divisibility Rules for 3 and 9",
    titleVi: "Dấu hiệu chia hết cho 3 và 9",
    learningIntentions: [
      "Apply the rule: a number is divisible by 3 if the sum of its digits is divisible by 3.",
      "Apply the rule: a number is divisible by 9 if the sum of its digits is divisible by 9.",
    ],
    learningIntentionsVi: [
      "Áp dụng: số chia hết cho 3 nếu tổng các chữ số chia hết cho 3.",
      "Áp dụng: số chia hết cho 9 nếu tổng các chữ số chia hết cho 9.",
    ],
    video: weekVideo(5, "Divisibility Rules for 3 and 9", "Dấu hiệu chia hết cho 3 và 9", 10),
    visualModel: {
      description:
        "Divisible by 3: digit sum $\\vdots 3$. Divisible by 9: digit sum $\\vdots 9$. Example: $729$ has digit sum $7+2+9=18$, so it is divisible by both 3 and 9.",
      descriptionVi:
        "Chia hết cho 3: tổng các chữ số $\\vdots 3$. Chia hết cho 9: tổng các chữ số $\\vdots 9$. Ví dụ: $729$ có tổng chữ số $7+2+9=18$, nên chia hết cho cả 3 và 9.",
      glossary: [
        { en: "digit sum", vi: "tổng các chữ số", note: "the sum of all digits in a number" },
        { en: "divisible by 3", vi: "chia hết cho 3", note: "digit sum is a multiple of 3" },
        { en: "divisible by 9", vi: "chia hết cho 9", note: "digit sum is a multiple of 9" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w5-tue-mc-1",
          prompt: "Is $123$ divisible by 3?",
          promptVi: "$123$ có chia hết cho 3 không?",
          options: ["Yes, digit sum 6", "No, digit sum 6", "Yes, digit sum 3", "No, digit sum 9"],
          correctIndex: 0,
          explanation: "$1+2+3=6$, and $6 \\vdots 3$, so yes.",
          explanationVi: "$1+2+3=6$, và $6 \\vdots 3$, nên có.",
        },
        {
          id: "w5-tue-mc-2",
          prompt: "Is $729$ divisible by 9?",
          promptVi: "$729$ có chia hết cho 9 không?",
          options: ["Yes, digit sum 18", "No, digit sum 18", "Yes, digit sum 9", "No, digit sum 27"],
          correctIndex: 0,
          explanation: "$7+2+9=18$, and $18 \\vdots 9$, so yes.",
          explanationVi: "$7+2+9=18$, và $18 \\vdots 9$, nên có.",
        },
        {
          id: "w5-tue-mc-3",
          prompt: "Which number is divisible by 3 but NOT by 9?",
          promptVi: "Số nào chia hết cho 3 nhưng KHÔNG chia hết cho 9?",
          options: ["$18$", "$27$", "$12$", "$36$"],
          correctIndex: 2,
          explanation: "$1+2=3$ (divisible by 3, not by 9). The others have digit sums 9, 9, 9.",
          explanationVi: "$1+2=3$ (chia hết cho 3, không chia hết cho 9). Các số còn lại có tổng chữ số 9, 9, 9.",
        },
      ],
      flashcards: [
        { id: "w5-tue-fc-1", front: "Divisible by 3", frontVi: "Chia hết cho 3", back: "Digit sum is a multiple of 3", backVi: "Tổng chữ số là bội của 3" },
        { id: "w5-tue-fc-2", front: "Divisible by 9", frontVi: "Chia hết cho 9", back: "Digit sum is a multiple of 9", backVi: "Tổng chữ số là bội của 9" },
        { id: "w5-tue-fc-3", front: "Digit sum of 4,527", frontVi: "Tổng chữ số của 4.527", back: "$4+5+2+7=18$", backVi: "$4+5+2+7=18$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(5, 1, "Use digit sums to test divisibility by 3 and 9.", "Dùng tổng chữ số để xét chia hết cho 3 và 9."),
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
    practice: weekPractice(5, 2, "Find the missing digit(s) so each number satisfies the given divisibility rule.", "Tìm chữ số còn thiếu để mỗi số thỏa mãn dấu hiệu chia hết cho trước."),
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
    video: weekVideo(5, "Applying Divisibility Rules", "Ứng dụng dấu hiệu chia hết", 11),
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
    practice: weekPractice(5, 3, "Apply and combine divisibility rules to solve real-world problems.", "Áp dụng và kết hợp dấu hiệu chia hết để giải bài toán thực tế."),
  },
  {
    id: "w5-fri-div-rules-review",
    week: 5,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 5 · Term 4",
    date: "2026-11-06",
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
    video: weekVideo(5, "Divisibility Rules Review", "Ôn tập dấu hiệu chia hết", 12),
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
          id: "w5-fri-mc-1",
          prompt: "Which number is divisible by 9?",
          promptVi: "Số nào chia hết cho 9?",
          options: ["$123$", "$234$", "$345$", "$456$"],
          correctIndex: 1,
          explanation: "$2+3+4=9$, so 234 is divisible by 9.",
          explanationVi: "$2+3+4=9$, nên 234 chia hết cho 9.",
        },
        {
          id: "w5-fri-mc-2",
          prompt: "Find $x$ so that $\\overline{1x5}$ is divisible by 3.",
          promptVi: "Tìm $x$ để $\\overline{1x5}$ chia hết cho 3.",
          options: ["$x = 0$", "$x = 1$", "$x = 2$", "$x = 4$"],
          correctIndex: 0,
          explanation: "$1 + x + 5 = 6 + x \\vdots 3$ gives $x \\in \\{0, 3, 6, 9\\}$; only $x = 0$ is listed.",
          explanationVi: "$1 + x + 5 = 6 + x \\vdots 3$ cho $x \\in \\{0, 3, 6, 9\\}$; chỉ có $x = 0$ trong đáp án.",
        },
        {
          id: "w5-fri-mc-3",
          prompt: "Which number is divisible by 2, 3, and 5?",
          promptVi: "Số nào chia hết cho 2, 3 và 5?",
          options: ["$30$", "$45$", "$50$", "$63$"],
          correctIndex: 0,
          explanation: "30 ends in 0 (÷2, ÷5) and has digit sum 3 (÷3).",
          explanationVi: "30 tận cùng là 0 (÷2, ÷5) và tổng chữ số 3 (÷3).",
        },
      ],
      flashcards: [
        { id: "w5-fri-fc-1", front: "Divisible by 2", frontVi: "Chia hết cho 2", back: "Last digit even", backVi: "Chữ số tận cùng chẵn" },
        { id: "w5-fri-fc-2", front: "Divisible by 5", frontVi: "Chia hết cho 5", back: "Last digit 0 or 5", backVi: "Chữ số tận cùng 0 hoặc 5" },
        { id: "w5-fri-fc-3", front: "Divisible by 9", frontVi: "Chia hết cho 9", back: "Digit sum is a multiple of 9", backVi: "Tổng chữ số là bội của 9" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(5, 4, "Mixed divisibility review and challenge problems.", "Ôn tập dấu hiệu chia hết tổng hợp và bài toán nâng cao."),
  },
];

const WEEK6_LESSONS: Lesson[] = [
  {
    id: "w6-mon-equilateral-triangle",
    week: 6,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-09",
    subject: "maths",
    moduleId: "geometry",
    title: "Equilateral Triangles",
    titleVi: "Tam giác đều",
    learningIntentions: [
      "Identify an equilateral triangle: three equal sides and three equal 60° angles.",
      "Draw an equilateral triangle using a ruler and compass.",
    ],
    learningIntentionsVi: [
      "Nhận biết tam giác đều: ba cạnh bằng nhau và ba góc bằng 60°.",
      "Vẽ tam giác đều bằng thước và compa.",
    ],
    video: weekVideo(6, "Equilateral Triangles", "Tam giác đều", 9),
    visualModel: {
      description:
        "An equilateral triangle has three equal sides and three equal angles of $60°$ each. Its perimeter is $3s$ where $s$ is the side length.",
      descriptionVi:
        "Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau, mỗi góc $60°$. Chu vi là $3s$ với $s$ là độ dài cạnh.",
      glossary: [
        { en: "equilateral", vi: "đều", note: "all sides equal" },
        { en: "triangle", vi: "tam giác", note: "a three-sided polygon" },
        { en: "perimeter", vi: "chu vi", note: "the total distance around a shape" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-mon-mc-1",
          prompt: "How many equal sides does an equilateral triangle have?",
          promptVi: "Tam giác đều có bao nhiêu cạnh bằng nhau?",
          options: ["$1$", "$2$", "$3$", "$0$"],
          correctIndex: 2,
          explanation: "All three sides are equal.",
          explanationVi: "Cả ba cạnh đều bằng nhau.",
        },
        {
          id: "w6-mon-mc-2",
          prompt: "What is each angle in an equilateral triangle?",
          promptVi: "Mỗi góc trong tam giác đều bằng bao nhiêu?",
          options: ["$30°$", "$45°$", "$60°$", "$90°$"],
          correctIndex: 2,
          explanation: "Each angle is $60°$ because $180° \\div 3 = 60°$.",
          explanationVi: "Mỗi góc là $60°$ vì $180° \\div 3 = 60°$.",
        },
        {
          id: "w6-mon-mc-3",
          prompt: "An equilateral triangle has side $5\\text{ cm}$. What is its perimeter?",
          promptVi: "Tam giác đều có cạnh $5\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$10\\text{ cm}$", "$15\\text{ cm}$", "$20\\text{ cm}$", "$25\\text{ cm}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 3 \\times 5 = 15\\text{ cm}$.",
          explanationVi: "Chu vi $= 3 \\times 5 = 15\\text{ cm}$.",
        },
      ],
      flashcards: [
        { id: "w6-mon-fc-1", front: "Equilateral triangle", frontVi: "Tam giác đều", back: "3 equal sides, 3 equal 60° angles", backVi: "3 cạnh bằng nhau, 3 góc bằng 60°" },
        { id: "w6-mon-fc-2", front: "Perimeter of equilateral triangle", frontVi: "Chu vi tam giác đều", back: "$3s$", backVi: "$3s$" },
        { id: "w6-mon-fc-3", front: "Sum of angles in a triangle", frontVi: "Tổng các góc trong tam giác", back: "$180°$", backVi: "$180°$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(6, 0, "Identify and draw equilateral triangles, and calculate their perimeters.", "Nhận biết và vẽ tam giác đều, tính chu vi."),
  },
  {
    id: "w6-tue-square",
    week: 6,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-10",
    subject: "maths",
    moduleId: "geometry",
    title: "Squares",
    titleVi: "Hình vuông",
    learningIntentions: [
      "Identify a square: four equal sides and four right angles.",
      "Calculate the perimeter and area of a square.",
    ],
    learningIntentionsVi: [
      "Nhận biết hình vuông: bốn cạnh bằng nhau và bốn góc vuông.",
      "Tính chu vi và diện tích hình vuông.",
    ],
    video: weekVideo(6, "Squares", "Hình vuông", 9),
    visualModel: {
      description:
        "A square has four equal sides and four $90°$ angles. Perimeter $= 4s$; area $= s^2$.",
      descriptionVi:
        "Hình vuông có bốn cạnh bằng nhau và bốn góc $90°$. Chu vi $= 4s$; diện tích $= s^2$.",
      glossary: [
        { en: "square", vi: "hình vuông", note: "a quadrilateral with four equal sides and four right angles" },
        { en: "right angle", vi: "góc vuông", note: "an angle of 90°" },
        { en: "area", vi: "diện tích", note: "the amount of surface a shape covers" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w6-tue-mc-1",
          prompt: "How many right angles does a square have?",
          promptVi: "Hình vuông có bao nhiêu góc vuông?",
          options: ["$1$", "$2$", "$3$", "$4$"],
          correctIndex: 3,
          explanation: "All four angles are right angles.",
          explanationVi: "Cả bốn góc đều là góc vuông.",
        },
        {
          id: "w6-tue-mc-2",
          prompt: "A square has side $6\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình vuông có cạnh $6\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$12\\text{ cm}$", "$18\\text{ cm}$", "$24\\text{ cm}$", "$36\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 4 \\times 6 = 24\\text{ cm}$.",
          explanationVi: "Chu vi $= 4 \\times 6 = 24\\text{ cm}$.",
        },
        {
          id: "w6-tue-mc-3",
          prompt: "A square has side $6\\text{ cm}$. What is its area?",
          promptVi: "Hình vuông có cạnh $6\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$12\\text{ cm}^2$", "$24\\text{ cm}^2$", "$36\\text{ cm}^2$", "$48\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 6^2 = 36\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 6^2 = 36\\text{ cm}^2$.",
        },
      ],
      flashcards: [
        { id: "w6-tue-fc-1", front: "Square properties", frontVi: "Tính chất hình vuông", back: "4 equal sides, 4 right angles", backVi: "4 cạnh bằng nhau, 4 góc vuông" },
        { id: "w6-tue-fc-2", front: "Perimeter of square", frontVi: "Chu vi hình vuông", back: "$4s$", backVi: "$4s$" },
        { id: "w6-tue-fc-3", front: "Area of square", frontVi: "Diện tích hình vuông", back: "$s^2$", backVi: "$s^2$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(6, 1, "Identify squares and calculate their perimeter and area.", "Nhận biết hình vuông và tính chu vi, diện tích."),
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
    practice: weekPractice(6, 2, "Identify regular hexagons and calculate their perimeters.", "Nhận biết lục giác đều và tính chu vi."),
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
    practice: weekPractice(6, 3, "Compare and classify shapes by their properties.", "So sánh và phân loại hình theo tính chất."),
  },
  {
    id: "w6-fri-geometry-review",
    week: 6,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 6 · Term 4",
    date: "2026-11-13",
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
          id: "w6-fri-mc-1",
          prompt: "Which shape has all angles equal to 60°?",
          promptVi: "Hình nào có tất cả các góc bằng 60°?",
          options: ["Square", "Equilateral triangle", "Regular hexagon", "Rectangle"],
          correctIndex: 1,
          explanation: "An equilateral triangle has three 60° angles.",
          explanationVi: "Tam giác đều có ba góc 60°.",
        },
        {
          id: "w6-fri-mc-2",
          prompt: "A regular hexagon has side $7\\text{ cm}$. What is its perimeter?",
          promptVi: "Lục giác đều có cạnh $7\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$28\\text{ cm}$", "$35\\text{ cm}$", "$42\\text{ cm}$", "$49\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 6 \\times 7 = 42\\text{ cm}$.",
          explanationVi: "Chu vi $= 6 \\times 7 = 42\\text{ cm}$.",
        },
        {
          id: "w6-fri-mc-3",
          prompt: "A square has perimeter $20\\text{ cm}$. What is its side length?",
          promptVi: "Hình vuông có chu vi $20\\text{ cm}$. Cạnh của nó là bao nhiêu?",
          options: ["$4\\text{ cm}$", "$5\\text{ cm}$", "$6\\text{ cm}$", "$10\\text{ cm}$"],
          correctIndex: 1,
          explanation: "$4s = 20$, so $s = 5\\text{ cm}$.",
          explanationVi: "$4s = 20$, nên $s = 5\\text{ cm}$.",
        },
      ],
      flashcards: [
        { id: "w6-fri-fc-1", front: "Equilateral triangle angles", frontVi: "Góc tam giác đều", back: "$60°$ each", backVi: "$60°$ mỗi góc" },
        { id: "w6-fri-fc-2", front: "Square angles", frontVi: "Góc hình vuông", back: "$90°$ each", backVi: "$90°$ mỗi góc" },
        { id: "w6-fri-fc-3", front: "Regular hexagon angles", frontVi: "Góc lục giác đều", back: "$120°$ each", backVi: "$120°$ mỗi góc" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(6, 4, "Mixed geometry review and challenge problems.", "Ôn tập hình học tổng hợp và bài toán nâng cao."),
  },
];

const WEEK7_LESSONS: Lesson[] = [
  {
    id: "w7-mon-rectangle",
    week: 7,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-16",
    subject: "maths",
    moduleId: "geometry",
    title: "Rectangles",
    titleVi: "Hình chữ nhật",
    learningIntentions: [
      "Identify a rectangle: four right angles and opposite sides equal.",
      "Calculate the perimeter and area of a rectangle.",
    ],
    learningIntentionsVi: [
      "Nhận biết hình chữ nhật: bốn góc vuông và các cạnh đối bằng nhau.",
      "Tính chu vi và diện tích hình chữ nhật.",
    ],
    video: weekVideo(7, "Rectangles", "Hình chữ nhật", 9),
    visualModel: {
      description:
        "A rectangle has four right angles and opposite sides equal. Perimeter $= 2(l + w)$; area $= l \\times w$.",
      descriptionVi:
        "Hình chữ nhật có bốn góc vuông và các cạnh đối bằng nhau. Chu vi $= 2(l + w)$; diện tích $= l \\times w$.",
      glossary: [
        { en: "rectangle", vi: "hình chữ nhật", note: "a quadrilateral with four right angles" },
        { en: "length", vi: "chiều dài", note: "the longer side of a rectangle" },
        { en: "width", vi: "chiều rộng", note: "the shorter side of a rectangle" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-mon-mc-1",
          prompt: "How many right angles does a rectangle have?", 
          promptVi: "Hình chữ nhật có bao nhiêu góc vuông?",
          options: ["$1$", "$2$", "$3$", "$4$"],
          correctIndex: 3,
          explanation: "All four angles are right angles.",
          explanationVi: "Cả bốn góc đều là góc vuông.",
        },
        {
          id: "w7-mon-mc-2",
          prompt: "A rectangle is $8\\text{ cm}$ by $3\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình chữ nhật có kích thước $8\\text{ cm}$ và $3\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$11\\text{ cm}$", "$22\\text{ cm}$", "$24\\text{ cm}$", "$16\\text{ cm}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 2(8 + 3) = 22\\text{ cm}$.",
          explanationVi: "Chu vi $= 2(8 + 3) = 22\\text{ cm}$.",
        },
        {
          id: "w7-mon-mc-3",
          prompt: "A rectangle is $8\\text{ cm}$ by $3\\text{ cm}$. What is its area?",
          promptVi: "Hình chữ nhật có kích thước $8\\text{ cm}$ và $3\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$11\\text{ cm}^2$", "$22\\text{ cm}^2$", "$24\\text{ cm}^2$", "$48\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 8 \\times 3 = 24\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 8 \\times 3 = 24\\text{ cm}^2$.",
        },
      ],
      flashcards: [
        { id: "w7-mon-fc-1", front: "Rectangle properties", frontVi: "Tính chất hình chữ nhật", back: "4 right angles, opposite sides equal", backVi: "4 góc vuông, cạnh đối bằng nhau" },
        { id: "w7-mon-fc-2", front: "Perimeter of rectangle", frontVi: "Chu vi hình chữ nhật", back: "$2(l + w)$", backVi: "$2(l + w)$" },
        { id: "w7-mon-fc-3", front: "Area of rectangle", frontVi: "Diện tích hình chữ nhật", back: "$l \\times w$", backVi: "$l \\times w$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(7, 0, "Identify rectangles and calculate their perimeter and area.", "Nhận biết hình chữ nhật và tính chu vi, diện tích."),
  },
  {
    id: "w7-tue-rhombus",
    week: 7,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-17",
    subject: "maths",
    moduleId: "geometry",
    title: "Rhombuses",
    titleVi: "Hình thoi",
    learningIntentions: [
      "Identify a rhombus: four equal sides with opposite angles equal.",
      "Calculate the perimeter of a rhombus.",
    ],
    learningIntentionsVi: [
      "Nhận biết hình thoi: bốn cạnh bằng nhau, các góc đối bằng nhau.",
      "Tính chu vi hình thoi.",
    ],
    video: weekVideo(7, "Rhombuses", "Hình thoi", 9),
    visualModel: {
      description:
        "A rhombus has four equal sides; opposite angles are equal and diagonals bisect at right angles. Perimeter $= 4s$.",
      descriptionVi:
        "Hình thoi có bốn cạnh bằng nhau; các góc đối bằng nhau và hai đường chéo vuông góc tại trung điểm. Chu vi $= 4s$.",
      glossary: [
        { en: "rhombus", vi: "hình thoi", note: "a quadrilateral with four equal sides" },
        { en: "diagonal", vi: "đường chéo", note: "a line joining two non-adjacent vertices" },
        { en: "bisect", vi: "chia đôi", note: "to cut into two equal parts" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w7-tue-mc-1",
          prompt: "How many equal sides does a rhombus have?",
          promptVi: "Hình thoi có bao nhiêu cạnh bằng nhau?",
          options: ["$1$", "$2$", "$3$", "$4$"],
          correctIndex: 3,
          explanation: "All four sides of a rhombus are equal.",
          explanationVi: "Cả bốn cạnh của hình thoi đều bằng nhau.",
        },
        {
          id: "w7-tue-mc-2",
          prompt: "A rhombus has side $6\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình thoi có cạnh $6\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$12\\text{ cm}$", "$18\\text{ cm}$", "$24\\text{ cm}$", "$36\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 4 \\times 6 = 24\\text{ cm}$.",
          explanationVi: "Chu vi $= 4 \\times 6 = 24\\text{ cm}$.",
        },
        {
          id: "w7-tue-mc-3",
          prompt: "Which statement about a rhombus is TRUE?",
          promptVi: "Phát biểu nào về hình thoi là ĐÚNG?",
          options: [
            "All angles are 90°",
            "Opposite angles are equal",
            "Only two sides are equal",
            "It has five sides",
          ],
          correctIndex: 1,
          explanation: "In a rhombus, opposite angles are equal.",
          explanationVi: "Trong hình thoi, các góc đối bằng nhau.",
        },
      ],
      flashcards: [
        { id: "w7-tue-fc-1", front: "Rhombus properties", frontVi: "Tính chất hình thoi", back: "4 equal sides, opposite angles equal", backVi: "4 cạnh bằng nhau, góc đối bằng nhau" },
        { id: "w7-tue-fc-2", front: "Perimeter of rhombus", frontVi: "Chu vi hình thoi", back: "$4s$", backVi: "$4s$" },
        { id: "w7-tue-fc-3", front: "Rhombus diagonals", frontVi: "Đường chéo hình thoi", back: "Bisect at right angles", backVi: "Vuông góc tại trung điểm" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(7, 1, "Identify rhombuses and calculate their perimeters.", "Nhận biết hình thoi và tính chu vi."),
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
    practice: weekPractice(7, 2, "Identify parallelograms and calculate their perimeters.", "Nhận biết hình bình hành và tính chu vi."),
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
    practice: weekPractice(7, 3, "Compare and classify quadrilaterals by their properties.", "So sánh và phân loại tứ giác theo tính chất."),
  },
  {
    id: "w7-fri-quadrilateral-review",
    week: 7,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 7 · Term 4",
    date: "2026-11-20",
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
          id: "w7-fri-mc-1",
          prompt: "A rhombus has side $9\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình thoi có cạnh $9\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$18\\text{ cm}$", "$27\\text{ cm}$", "$36\\text{ cm}$", "$45\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 4 \\times 9 = 36\\text{ cm}$.",
          explanationVi: "Chu vi $= 4 \\times 9 = 36\\text{ cm}$.",
        },
        {
          id: "w7-fri-mc-2",
          prompt: "A rectangle has perimeter $30\\text{ cm}$ and length $10\\text{ cm}$. What is its width?",
          promptVi: "Hình chữ nhật có chu vi $30\\text{ cm}$ và chiều dài $10\\text{ cm}$. Chiều rộng là bao nhiêu?",
          options: ["$3\\text{ cm}$", "$5\\text{ cm}$", "$10\\text{ cm}$", "$15\\text{ cm}$"],
          correctIndex: 1,
          explanation: "$2(10 + w) = 30 \\Rightarrow 10 + w = 15 \\Rightarrow w = 5\\text{ cm}$.",
          explanationVi: "$2(10 + w) = 30 \\Rightarrow 10 + w = 15 \\Rightarrow w = 5\\text{ cm}$.",
        },
        {
          id: "w7-fri-mc-3",
          prompt: "Which quadrilateral has opposite sides parallel but no right angles?",
          promptVi: "Tứ giác nào có cạnh đối song song nhưng không có góc vuông?",
          options: ["Rectangle", "Square", "Rhombus (non-square)", "Trapezoid"],
          correctIndex: 2,
          explanation: "A non-square rhombus has parallel opposite sides but no right angles.",
          explanationVi: "Hình thoi không phải hình vuông có cạnh đối song song nhưng không có góc vuông.",
        },
      ],
      flashcards: [
        { id: "w7-fri-fc-1", front: "Rectangle perimeter", frontVi: "Chu vi hình chữ nhật", back: "$2(l + w)$", backVi: "$2(l + w)$" },
        { id: "w7-fri-fc-2", front: "Rhombus perimeter", frontVi: "Chu vi hình thoi", back: "$4s$", backVi: "$4s$" },
        { id: "w7-fri-fc-3", front: "Parallelogram perimeter", frontVi: "Chu vi hình bình hành", back: "$2(a + b)$", backVi: "$2(a + b)$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(7, 4, "Mixed quadrilateral review and challenge problems.", "Ôn tập tứ giác tổng hợp và bài toán nâng cao."),
  },
];

const WEEK8_LESSONS: Lesson[] = [
  {
    id: "w8-mon-perimeter",
    week: 8,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-23",
    subject: "maths",
    moduleId: "geometry",
    title: "Perimeter of Plane Shapes",
    titleVi: "Chu vi các hình phẳng",
    learningIntentions: [
      "Calculate the perimeter of rectangles, squares, and triangles.",
      "Solve real-world perimeter problems.",
    ],
    learningIntentionsVi: [
      "Tính chu vi hình chữ nhật, hình vuông và tam giác.",
      "Giải bài toán thực tế về chu vi.",
    ],
    video: weekVideo(8, "Perimeter of Plane Shapes", "Chu vi các hình phẳng", 10),
    visualModel: {
      description:
        "Perimeter is the total distance around a shape. Rectangle: $2(l + w)$; square: $4s$; triangle: $a + b + c$.",
      descriptionVi:
        "Chu vi là tổng độ dài đường bao quanh hình. Hình chữ nhật: $2(l + w)$; hình vuông: $4s$; tam giác: $a + b + c$.",
      glossary: [
        { en: "perimeter", vi: "chu vi", note: "the total distance around a shape" },
        { en: "plane shape", vi: "hình phẳng", note: "a flat 2D shape" },
        { en: "boundary", vi: "đường bao", note: "the outline of a shape" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-mon-mc-1",
          prompt: "A rectangle is $12\\text{ m}$ by $5\\text{ m}$. What is its perimeter?",
          promptVi: "Hình chữ nhật có kích thước $12\\text{ m}$ và $5\\text{ m}$. Chu vi là bao nhiêu?",
          options: ["$17\\text{ m}$", "$34\\text{ m}$", "$60\\text{ m}$", "$24\\text{ m}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 2(12 + 5) = 34\\text{ m}$.",
          explanationVi: "Chu vi $= 2(12 + 5) = 34\\text{ m}$.",
        },
        {
          id: "w8-mon-mc-2",
          prompt: "A square has side $9\\text{ cm}$. What is its perimeter?",
          promptVi: "Hình vuông có cạnh $9\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$18\\text{ cm}$", "$27\\text{ cm}$", "$36\\text{ cm}$", "$81\\text{ cm}$"],
          correctIndex: 2,
          explanation: "Perimeter $= 4 \\times 9 = 36\\text{ cm}$.",
          explanationVi: "Chu vi $= 4 \\times 9 = 36\\text{ cm}$.",
        },
        {
          id: "w8-mon-mc-3",
          prompt: "A triangle has sides $3\\text{ cm}$, $4\\text{ cm}$, $5\\text{ cm}$. What is its perimeter?",
          promptVi: "Tam giác có các cạnh $3\\text{ cm}$, $4\\text{ cm}$, $5\\text{ cm}$. Chu vi là bao nhiêu?",
          options: ["$10\\text{ cm}$", "$12\\text{ cm}$", "$15\\text{ cm}$", "$20\\text{ cm}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 3 + 4 + 5 = 12\\text{ cm}$.",
          explanationVi: "Chu vi $= 3 + 4 + 5 = 12\\text{ cm}$.",
        },
      ],
      flashcards: [
        { id: "w8-mon-fc-1", front: "Perimeter of rectangle", frontVi: "Chu vi hình chữ nhật", back: "$2(l + w)$", backVi: "$2(l + w)$" },
        { id: "w8-mon-fc-2", front: "Perimeter of square", frontVi: "Chu vi hình vuông", back: "$4s$", backVi: "$4s$" },
        { id: "w8-mon-fc-3", front: "Perimeter of triangle", frontVi: "Chu vi tam giác", back: "$a + b + c$", backVi: "$a + b + c$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(8, 0, "Calculate perimeters of plane shapes and solve real-world problems.", "Tính chu vi các hình phẳng và giải bài toán thực tế."),
  },
  {
    id: "w8-tue-area-rect-square",
    week: 8,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-24",
    subject: "maths",
    moduleId: "geometry",
    title: "Area of Rectangles and Squares",
    titleVi: "Diện tích hình chữ nhật và hình vuông",
    learningIntentions: [
      "Calculate the area of rectangles and squares.",
      "Solve real-world area problems.",
    ],
    learningIntentionsVi: [
      "Tính diện tích hình chữ nhật và hình vuông.",
      "Giải bài toán thực tế về diện tích.",
    ],
    video: weekVideo(8, "Area of Rectangles and Squares", "Diện tích hình chữ nhật và hình vuông", 10),
    visualModel: {
      description:
        "Area is the amount of surface a shape covers. Rectangle: $l \\times w$; square: $s^2$. Units are squared (e.g. $\\text{cm}^2$).",
      descriptionVi:
        "Diện tích là phần mặt phẳng hình chiếm. Hình chữ nhật: $l \\times w$; hình vuông: $s^2$. Đơn vị là bình phương (ví dụ $\\text{cm}^2$).",
      glossary: [
        { en: "area", vi: "diện tích", note: "the amount of surface a shape covers" },
        { en: "square unit", vi: "đơn vị diện tích", note: "a unit of area, e.g. cm²" },
        { en: "dimensions", vi: "kích thước", note: "the length and width of a shape" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w8-tue-mc-1",
          prompt: "A rectangle is $12\\text{ m}$ by $5\\text{ m}$. What is its area?",
          promptVi: "Hình chữ nhật có kích thước $12\\text{ m}$ và $5\\text{ m}$. Diện tích là bao nhiêu?",
          options: ["$17\\text{ m}^2$", "$34\\text{ m}^2$", "$60\\text{ m}^2$", "$120\\text{ m}^2$"],
          correctIndex: 2,
          explanation: "Area $= 12 \\times 5 = 60\\text{ m}^2$.",
          explanationVi: "Diện tích $= 12 \\times 5 = 60\\text{ m}^2$.",
        },
        {
          id: "w8-tue-mc-2",
          prompt: "A square has side $9\\text{ cm}$. What is its area?",
          promptVi: "Hình vuông có cạnh $9\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$18\\text{ cm}^2$", "$36\\text{ cm}^2$", "$81\\text{ cm}^2$", "$90\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 9^2 = 81\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 9^2 = 81\\text{ cm}^2$.",
        },
        {
          id: "w8-tue-mc-3",
          prompt: "A rectangle has area $48\\text{ cm}^2$ and width $6\\text{ cm}$. What is its length?",
          promptVi: "Hình chữ nhật có diện tích $48\\text{ cm}^2$ và chiều rộng $6\\text{ cm}$. Chiều dài là bao nhiêu?",
          options: ["$6\\text{ cm}$", "$8\\text{ cm}$", "$12\\text{ cm}$", "$42\\text{ cm}$"],
          correctIndex: 1,
          explanation: "$l \\times 6 = 48 \\Rightarrow l = 8\\text{ cm}$.",
          explanationVi: "$l \\times 6 = 48 \\Rightarrow l = 8\\text{ cm}$.",
        },
      ],
      flashcards: [
        { id: "w8-tue-fc-1", front: "Area of rectangle", frontVi: "Diện tích hình chữ nhật", back: "$l \\times w$", backVi: "$l \\times w$" },
        { id: "w8-tue-fc-2", front: "Area of square", frontVi: "Diện tích hình vuông", back: "$s^2$", backVi: "$s^2$" },
        { id: "w8-tue-fc-3", front: "Unit of area", frontVi: "Đơn vị diện tích", back: "Squared units (cm², m²)", backVi: "Đơn vị bình phương (cm², m²)" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(8, 1, "Calculate areas of rectangles and squares, and solve real-world problems.", "Tính diện tích hình chữ nhật và hình vuông, giải bài toán thực tế."),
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
    practice: weekPractice(8, 2, "Calculate areas of parallelograms and rhombuses.", "Tính diện tích hình bình hành và hình thoi."),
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
    practice: weekPractice(8, 3, "Calculate areas of trapezoids and solve real-world problems.", "Tính diện tích hình thang và giải bài toán thực tế."),
  },
  {
    id: "w8-fri-area-perimeter-review",
    week: 8,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 8 · Term 4",
    date: "2026-11-27",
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
          id: "w8-fri-mc-1",
          prompt: "A rectangle is $15\\text{ m}$ by $4\\text{ m}$. What is its perimeter?",
          promptVi: "Hình chữ nhật có kích thước $15\\text{ m}$ và $4\\text{ m}$. Chu vi là bao nhiêu?",
          options: ["$19\\text{ m}$", "$38\\text{ m}$", "$60\\text{ m}$", "$30\\text{ m}$"],
          correctIndex: 1,
          explanation: "Perimeter $= 2(15 + 4) = 38\\text{ m}$.",
          explanationVi: "Chu vi $= 2(15 + 4) = 38\\text{ m}$.",
        },
        {
          id: "w8-fri-mc-2",
          prompt: "A parallelogram has base $10\\text{ cm}$ and height $6\\text{ cm}$. What is its area?",
          promptVi: "Hình bình hành có đáy $10\\text{ cm}$ và chiều cao $6\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$16\\text{ cm}^2$", "$30\\text{ cm}^2$", "$60\\text{ cm}^2$", "$120\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 10 \\times 6 = 60\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 10 \\times 6 = 60\\text{ cm}^2$.",
        },
        {
          id: "w8-fri-mc-3",
          prompt: "A trapezoid has parallel sides $8\\text{ m}$ and $12\\text{ m}$, height $5\\text{ m}$. What is its area?",
          promptVi: "Hình thang có hai đáy $8\\text{ m}$ và $12\\text{ m}$, chiều cao $5\\text{ m}$. Diện tích là bao nhiêu?",
          options: ["$25\\text{ m}^2$", "$50\\text{ m}^2$", "$100\\text{ m}^2$", "$20\\text{ m}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2}(8 + 12) \\times 5 = 50\\text{ m}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2}(8 + 12) \\times 5 = 50\\text{ m}^2$.",
        },
      ],
      flashcards: [
        { id: "w8-fri-fc-1", front: "Rectangle area", frontVi: "Diện tích hình chữ nhật", back: "$l \\times w$", backVi: "$l \\times w$" },
        { id: "w8-fri-fc-2", front: "Parallelogram area", frontVi: "Diện tích hình bình hành", back: "$b \\times h$", backVi: "$b \\times h$" },
        { id: "w8-fri-fc-3", front: "Trapezoid area", frontVi: "Diện tích hình thang", back: "$\\frac{1}{2}(a + b)h$", backVi: "$\\frac{1}{2}(a + b)h$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(8, 4, "Mixed perimeter and area review and challenge problems.", "Ôn tập chu vi và diện tích tổng hợp và bài toán nâng cao."),
  },
];

const WEEK9_LESSONS: Lesson[] = [
  {
    id: "w9-mon-number-synthesis",
    week: 9,
    status: "ready",
    day: "Monday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-11-30",
    subject: "maths",
    moduleId: "sets-natural-numbers",
    title: "Number & Operations Synthesis",
    titleVi: "Tổng kết số học & phép tính",
    learningIntentions: [
      "Consolidate sets, natural numbers, powers, and order of operations.",
      "Solve mixed number problems from the whole term.",
    ],
    learningIntentionsVi: [
      "Củng cố tập hợp, số tự nhiên, lũy thừa và thứ tự phép tính.",
      "Giải bài toán số học tổng hợp của cả học kỳ.",
    ],
    video: weekVideo(9, "Number & Operations Synthesis", "Tổng kết số học & phép tính", 12),
    visualModel: {
      description:
        "Term 4 number summary: sets and natural numbers, powers and exponents, order of operations (BEDMAS), divisibility and remainders.",
      descriptionVi:
        "Tóm tắt số học Học kỳ: tập hợp và số tự nhiên, lũy thừa và số mũ, thứ tự phép tính (BEDMAS), chia hết và số dư.",
      glossary: [
        { en: "synthesis", vi: "tổng hợp", note: "combining everything learned across the term" },
        { en: "operations", vi: "phép tính", note: "addition, subtraction, multiplication, division" },
        { en: "review", vi: "ôn tập", note: "revisiting key ideas" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-mon-mc-1",
          prompt: "Evaluate $2^3 + 4 \\times 2$.",
          promptVi: "Tính $2^3 + 4 \\times 2$.",
          options: ["$16$", "$24$", "$14$", "$12$"],
          correctIndex: 0,
          explanation: "$2^3 = 8$; $4 \\times 2 = 8$; $8 + 8 = 16$.",
          explanationVi: "$2^3 = 8$; $4 \\times 2 = 8$; $8 + 8 = 16$.",
        },
        {
          id: "w9-mon-mc-2",
          prompt: "Which number is divisible by 3 and 5?",
          promptVi: "Số nào chia hết cho 3 và 5?",
          options: ["$15$", "$20$", "$25$", "$35$"],
          correctIndex: 0,
          explanation: "15 has digit sum 6 (÷3) and ends in 5 (÷5).",
          explanationVi: "15 có tổng chữ số 6 (÷3) và tận cùng là 5 (÷5).",
        },
        {
          id: "w9-mon-mc-3",
          prompt: "Simplify $3^4 \\cdot 3^2 : 3^3$.",
          promptVi: "Rút gọn $3^4 \\cdot 3^2 : 3^3$.",
          options: ["$3^3$", "$3^5$", "$3^9$", "$3^1$"],
          correctIndex: 0,
          explanation: "$3^{4+2-3} = 3^3$.",
          explanationVi: "$3^{4+2-3} = 3^3$.",
        },
      ],
      flashcards: [
        { id: "w9-mon-fc-1", front: "BEDMAS", frontVi: "BEDMAS", back: "Brackets, Exponents, ×÷, +−", backVi: "Ngoặc, Lũy thừa, ×÷, +−" },
        { id: "w9-mon-fc-2", front: "$a^m \\cdot a^n$", frontVi: "$a^m \\cdot a^n$", back: "$a^{m+n}$", backVi: "$a^{m+n}$" },
        { id: "w9-mon-fc-3", front: "Divisible by 3", frontVi: "Chia hết cho 3", back: "Digit sum is a multiple of 3", backVi: "Tổng chữ số là bội của 3" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(9, 0, "Mixed number and operations review from the whole term.", "Ôn tập số học và phép tính tổng hợp cả học kỳ."),
  },
  {
    id: "w9-tue-geometry-synthesis",
    week: 9,
    status: "ready",
    day: "Tuesday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-01",
    subject: "maths",
    moduleId: "geometry",
    title: "Geometry Synthesis",
    titleVi: "Tổng kết hình học",
    learningIntentions: [
      "Consolidate properties of triangles, quadrilaterals, and regular polygons.",
      "Solve mixed geometry problems from the whole term.",
    ],
    learningIntentionsVi: [
      "Củng cố tính chất của tam giác, tứ giác và đa giác đều.",
      "Giải bài toán hình học tổng hợp của cả học kỳ.",
    ],
    video: weekVideo(9, "Geometry Synthesis", "Tổng kết hình học", 12),
    visualModel: {
      description:
        "Term 4 geometry summary: equilateral triangle, square, regular hexagon, rectangle, rhombus, parallelogram, trapezoid — with their perimeter and area formulas.",
      descriptionVi:
        "Tóm tắt hình học Học kỳ: tam giác đều, hình vuông, lục giác đều, hình chữ nhật, hình thoi, hình bình hành, hình thang — cùng công thức chu vi và diện tích.",
      glossary: [
        { en: "synthesis", vi: "tổng hợp", note: "combining everything learned across the term" },
        { en: "polygon", vi: "đa giác", note: "a closed shape with straight sides" },
        { en: "formula", vi: "công thức", note: "a rule expressed with symbols" },
      ],
    },
    conceptCheck: {
      multipleChoice: [
        {
          id: "w9-tue-mc-1",
          prompt: "A square has side $7\\text{ cm}$. What is its area?",
          promptVi: "Hình vuông có cạnh $7\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$14\\text{ cm}^2$", "$28\\text{ cm}^2$", "$49\\text{ cm}^2$", "$56\\text{ cm}^2$"],
          correctIndex: 2,
          explanation: "Area $= 7^2 = 49\\text{ cm}^2$.",
          explanationVi: "Diện tích $= 7^2 = 49\\text{ cm}^2$.",
        },
        {
          id: "w9-tue-mc-2",
          prompt: "A rhombus has diagonals $10\\text{ cm}$ and $6\\text{ cm}$. What is its area?",
          promptVi: "Hình thoi có hai đường chéo $10\\text{ cm}$ và $6\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$16\\text{ cm}^2$", "$30\\text{ cm}^2$", "$60\\text{ cm}^2$", "$32\\text{ cm}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2} \\times 10 \\times 6 = 30\\text{ cm}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2} \\times 10 \\times 6 = 30\\text{ cm}^2$.",
        },
        {
          id: "w9-tue-mc-3",
          prompt: "A trapezoid has parallel sides $9\\text{ m}$ and $5\\text{ m}$, height $4\\text{ m}$. What is its area?",
          promptVi: "Hình thang có hai đáy $9\\text{ m}$ và $5\\text{ m}$, chiều cao $4\\text{ m}$. Diện tích là bao nhiêu?",
          options: ["$18\\text{ m}^2$", "$28\\text{ m}^2$", "$36\\text{ m}^2$", "$56\\text{ m}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2}(9 + 5) \\times 4 = 28\\text{ m}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2}(9 + 5) \\times 4 = 28\\text{ m}^2$.",
        },
      ],
      flashcards: [
        { id: "w9-tue-fc-1", front: "Square area", frontVi: "Diện tích hình vuông", back: "$s^2$", backVi: "$s^2$" },
        { id: "w9-tue-fc-2", front: "Rhombus area", frontVi: "Diện tích hình thoi", back: "$\\frac{1}{2} d_1 d_2$", backVi: "$\\frac{1}{2} d_1 d_2$" },
        { id: "w9-tue-fc-3", front: "Trapezoid area", frontVi: "Diện tích hình thang", back: "$\\frac{1}{2}(a + b)h$", backVi: "$\\frac{1}{2}(a + b)h$" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(9, 1, "Mixed geometry review from the whole term.", "Ôn tập hình học tổng hợp cả học kỳ."),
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
    practice: weekPractice(9, 2, "Solve real-world problems using number and geometry skills.", "Giải bài toán thực tế bằng kỹ năng số học và hình học."),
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
    practice: weekPractice(9, 3, "NZ-style practice paper covering the whole term.", "Đề luyện tập kiểu NZ bao quát cả học kỳ."),
  },
  {
    id: "w9-fri-vn-practice",
    week: 9,
    status: "ready",
    day: "Friday",
    weekLabel: "Week 9 · Term 4",
    date: "2026-12-04",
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
          id: "w9-fri-mc-1",
          prompt: "Evaluate $2^4 + 3^2$.",
          promptVi: "Tính $2^4 + 3^2$.",
          options: ["$25$", "$17$", "$13$", "$49$"],
          correctIndex: 0,
          explanation: "$2^4 = 16$; $3^2 = 9$; $16 + 9 = 25$.",
          explanationVi: "$2^4 = 16$; $3^2 = 9$; $16 + 9 = 25$.",
        },
        {
          id: "w9-fri-mc-2",
          prompt: "A rhombus has diagonals $12\\text{ cm}$ and $8\\text{ cm}$. What is its area?",
          promptVi: "Hình thoi có hai đường chéo $12\\text{ cm}$ và $8\\text{ cm}$. Diện tích là bao nhiêu?",
          options: ["$20\\text{ cm}^2$", "$48\\text{ cm}^2$", "$96\\text{ cm}^2$", "$40\\text{ cm}^2$"],
          correctIndex: 1,
          explanation: "Area $= \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ cm}^2$.",
          explanationVi: "Diện tích $= \\frac{1}{2} \\times 12 \\times 8 = 48\\text{ cm}^2$.",
        },
        {
          id: "w9-fri-mc-3",
          prompt: "Which number is divisible by 2, 3, and 5?",
          promptVi: "Số nào chia hết cho 2, 3 và 5?",
          options: ["$30$", "$45$", "$50$", "$63$"],
          correctIndex: 0,
          explanation: "30 ends in 0 (÷2, ÷5) and has digit sum 3 (÷3).",
          explanationVi: "30 tận cùng là 0 (÷2, ÷5) và tổng chữ số 3 (÷3).",
        },
      ],
      flashcards: [
        { id: "w9-fri-fc-1", front: "Term 4 key formula", frontVi: "Công thức chính Học kỳ", back: "Rectangle area = l × w", backVi: "Diện tích hình chữ nhật = l × w" },
        { id: "w9-fri-fc-2", front: "Term 4 key rule", frontVi: "Quy tắc chính Học kỳ", back: "BEDMAS order", backVi: "Thứ tự BEDMAS" },
        { id: "w9-fri-fc-3", front: "Next term goal", frontVi: "Mục tiêu học kỳ sau", back: "Write one specific goal", backVi: "Viết một mục tiêu cụ thể" },
      ],
    },
    breakMinutes: 5,
    practice: weekPractice(9, 4, "SGK Toán 6-style practice paper and term reflection.", "Đề luyện tập kiểu SGK Toán 6 và nhìn lại học kỳ."),
  },
];

LESSONS.push(...WEEK3_LESSONS, ...WEEK4_LESSONS, ...WEEK5_LESSONS, ...WEEK6_LESSONS, ...WEEK7_LESSONS, ...WEEK8_LESSONS, ...WEEK9_LESSONS);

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
