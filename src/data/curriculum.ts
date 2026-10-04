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
    videos: { en: "7b4u9v_78t4", vi: "H0fUq6_gL9I" },
  },
  {
    week: 2,
    title: "Powers & Exponents",
    titleVi: "Lũy thừa & Số mũ",
    theme: "Index notation, repeated multiplication, and powers of 10.",
    themeVi: "Ký hiệu lũy thừa, phép nhân lặp lại, và lũy thừa của 10.",
    videos: { en: "-zUmvpkhvW8", vi: "tXU8e_EkmhY" },
  },
  {
    week: 3,
    title: "Order of Operations & BEDMAS",
    titleVi: "Thứ tự thực hiện phép tính",
    theme: "Applying BEDMAS to multi-step expressions and real-world word problems.",
    themeVi: "Áp dụng BEDMAS vào biểu thức nhiều bước và bài toán thực tế.",
    videos: { en: "ClYdw4d4OmA", vi: "7UaF6UoIe1M" },
  },
  {
    week: 4,
    title: "Divisibility & Remainder",
    titleVi: "Phép chia hết & chia có dư",
    theme: "Understanding division with and without remainders, factors, and multiples.",
    themeVi: "Hiểu phép chia hết và chia có dư, ước và bội.",
    videos: { en: "v4C4jK2L9sA", vi: "Qd2hF3n1mKk" },
  },
  {
    week: 5,
    title: "Divisibility Rules for 2, 5, 3, 9",
    titleVi: "Dấu hiệu chia hết",
    theme: "Applying divisibility rules to quickly identify factors.",
    themeVi: "Áp dụng dấu hiệu chia hết để nhanh chóng xác định ước số.",
    videos: { en: "_gK5hG2L23k", vi: "zPq9kM7V8xY" },
  },
  {
    week: 6,
    title: "Geometric Shapes - Triangles, Squares, Hexagons",
    titleVi: "Hình học trực quan",
    theme: "Identifying and understanding properties of basic geometric shapes.",
    themeVi: "Nhận biết và hiểu tính chất của các hình học cơ bản.",
    videos: { en: "2a5w3S6xY8s", vi: "wK8fG2y1pLs" },
  },
  {
    week: 7,
    title: "Plane Shapes - Rectangles, Rhombus, Parallelograms",
    titleVi: "Tứ giác & hình phẳng",
    theme: "Properties of quadrilaterals and regular polygons.",
    themeVi: "Tính chất của tứ giác và đa giác đều.",
    videos: { en: "yiYyZ4P9WkI", vi: "uN6xV8m1kLq" },
  },
  {
    week: 8,
    title: "Perimeter & Area",
    titleVi: "Chu vi & Diện tích",
    theme: "Calculating perimeter and area of rectangles, squares, parallelograms, rhombi, and trapezoids.",
    themeVi: "Tính chu vi và diện tích hình chữ nhật, hình vuông, hình bình hành, hình thoi và hình thang.",
    videos: { en: "rSVMrPu0_E4", vi: "xM4pL9v2kRw" },
  },
  {
    week: 9,
    title: "Term Synthesis & Practical Problem Solving",
    titleVi: "Ôn tập & Ứng dụng",
    theme: "Consolidating the term's number, geometry, and problem-solving skills.",
    themeVi: "Củng cố kỹ năng số học, hình học và giải toán của cả học kỳ.",
    videos: { en: "kL7wM9nQ3xZ", vi: "bN7vC3xK9pQ" },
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
      videoUrlEn: "https://www.youtube.com/watch?v=4fMipjAnlRk",
      videoUrlVi: "https://www.youtube.com/watch?v=CKgCahkAkQ8",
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
      videoUrlEn: "https://www.youtube.com/watch?v=nl-I4016Qe8",
      videoUrlVi: "https://www.youtube.com/watch?v=y94Jj2hO9dI",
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
      videoUrlEn: "https://www.youtube.com/watch?v=Ksu1lo312BM",
      videoUrlVi: "https://www.youtube.com/watch?v=HMOLi8zYJts",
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
      videoUrlEn: "https://www.youtube.com/watch?v=dAgfnK528RA",
      videoUrlVi: "https://www.youtube.com/watch?v=6uYdXkS6Bwk",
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
            "Steve buys 3 packs of pens at $4 each, plus a $5 ruler. Which expression finds the total cost?",
          promptVi: "Steve mua 3 hộp bút giá $4 mỗi hộp, cộng thêm một cây thước $5. Biểu thức nào tính tổng chi phí?",
          options: ["$3+4\\times5$", "$3\\times4+5$", "$(3+4)\\times5$", "$3\\times(4+5)$"],
          correctIndex: 1,
          explanation: "3 packs at $4 each is $3\\times4$, plus the $5 ruler: $3\\times4+5$.",
          explanationVi: "3 hộp giá $4 mỗi hộp là $3\\times4$, cộng thêm cây thước $5: $3\\times4+5$.",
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
            "Mum buys 4 boxes of eggs at $6 each and a carton of milk for $3. Write an expression for the total cost, then solve it.",
          promptVi:
            "Mẹ mua 4 hộp trứng giá $6 mỗi hộp và một hộp sữa giá $3. Viết biểu thức tính tổng chi phí, rồi giải.",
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
      videoUrlEn: "-zUmvpkhvW8",
      videoUrlVi: "tXU8e_EkmhY",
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
      videoUrlEn: "v4C4jK2L9sA",
      videoUrlVi: "Qd2hF3n1mKk",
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
      videoUrlEn: "7b4u9v_78t4",
      videoUrlVi: "H0fUq6_gL9I",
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
      videoUrlEn: "ClYdw4d4OmA",
      videoUrlVi: "9g3_1b0G1k8",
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
      videoUrlEn: "kL7wM9nQ3xZ",
      videoUrlVi: "bN7vC3xK9pQ",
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
