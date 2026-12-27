"use client";

import { useLocaleStore, type Locale } from "@/store/localeStore";

/**
 * UI chrome strings (not lesson content — see src/lib/localizeLesson.ts for that) that change
 * with the global Language Switcher. Flat, semantic keys rather than nested paths — simpler to
 * type-check via `keyof typeof DICTIONARY` and to grep for a given string's call sites.
 */
const DICTIONARY = {
  // Raise Hand button (components/RaiseHandButton.tsx)
  raiseHand: { en: "Raise hand", vi: "Giơ tay" },
  raiseHandSending: { en: "Calling...", vi: "Đang gọi..." },
  raiseHandSent: { en: "Mom & Dad notified", vi: "Đã báo Ba Mẹ" },
  raiseHandError: { en: "Couldn't send — try again", vi: "Chưa gửi được — thử lại" },

  // Sidebar
  sidebarMyDashboard: { en: "My Dashboard", vi: "Bảng Điều Khiển" },
  sidebarMyProgress: { en: "My Progress", vi: "Tiến Độ Của Tôi" },
  sidebarParentDashboard: { en: "Parent Dashboard", vi: "Bảng Phụ Huynh" },
  sidebarSoon: { en: "soon", vi: "sắp có" },

  // Landing page
  landingOriginStory: { en: "Origin Story", vi: "Câu Chuyện Khởi Nguồn" },
  landingOriginStoryBody: {
    en: "Inspired by the Crab Pulsar — one of the most energetic, rhythmic, and persistent neutron stars in deep space. A beacon of curiosity, precision, and relentless exploration for young scientific minds.",
    vi: "Lấy cảm hứng từ Tinh Vân Con Cua (Crab Pulsar) — một trong những sao neutron năng động, nhịp nhàng và bền bỉ nhất trong vũ trụ sâu thẳm. Một ngọn hải đăng của sự tò mò, chính xác và khám phá không ngừng cho những tâm hồn khoa học trẻ.",
  },
  landingWhoIsLearning: { en: "Who is learning today?", vi: "Hôm nay ai sẽ học?" },
  landingParentPortalTitle: { en: "Parent / Teacher Portal", vi: "Cổng Phụ Huynh / Giáo Viên" },
  landingParentPortalSubtitle: {
    en: "Serena & Loc — protected by a 4-digit PIN.",
    vi: "Serena & Lộc — được bảo vệ bằng mã PIN 4 số.",
  },
  landingPinRequired: { en: "🔒 PIN required", vi: "🔒 Cần mã PIN" },
  landingEnterDashboard: { en: "Enter dashboard", vi: "Vào bảng điều khiển" },
  landingStartLearning: { en: "Start learning", vi: "Bắt đầu học" },
  landingLoadingProfiles: { en: "Loading profiles...", vi: "Đang tải hồ sơ..." },
  landingNoProfiles: { en: "No student profiles found yet.", vi: "Chưa tìm thấy hồ sơ học sinh nào." },
  landingDaysStreak: { en: "day streak", vi: "ngày liên tiếp" },
  landingStudentAccessTitle: { en: "Student Access", vi: "Cổng Học Sinh" },
  landingStudentAccessSubtitle: {
    en: "Year 7 Dual-Curriculum Quest • Log in with your passcode",
    vi: "Hành Trình Song Ngữ Kép Lớp 7 • Đăng nhập bằng mã số của bạn",
  },
  landingEnterStudentPortal: { en: "Enter Student Portal", vi: "Vào Cổng Học Sinh" },

  // Student Access login modal
  studentLoginTitle: { en: "Student Login", vi: "Đăng Nhập Học Sinh" },
  studentLoginChooseProfile: { en: "Choose your profile", vi: "Chọn hồ sơ của bạn" },
  studentLoginPasscodeLabel: { en: "4-Digit Passcode", vi: "Mã Số 4 Chữ Số" },
  studentLoginSubmit: { en: "Log In", vi: "Đăng Nhập" },
  studentLoginVerifying: { en: "Verifying...", vi: "Đang xác minh..." },
  studentLoginSelectFirst: { en: "Select a student profile first.", vi: "Hãy chọn hồ sơ học sinh trước." },
  studentLoginIncorrect: { en: "Incorrect passcode. Please try again.", vi: "Mã số không đúng. Vui lòng thử lại." },
  commonClose: { en: "Close", vi: "Đóng" },

  // Student dashboard
  weekWord: { en: "Week", vi: "Tuần" },
  studentSwitchStudent: { en: "Switch Student", vi: "Đổi Học Sinh" },
  studentSlogan: { en: "Dual-Curriculum Quest", vi: "Hành Trình Song Ngữ Kép" },
  studentWeekContentMissing: {
    en: "content hasn't been written yet — check back soon!",
    vi: "nội dung chưa được soạn — hãy quay lại sau nhé!",
  },
  studentMathsModules: { en: "Maths Modules (Vietnam Grade 6 + NZ pacing)", vi: "Các Chuyên Đề Toán (SGK Lớp 6 + Chương Trình NZ)" },
  modulesOpenLesson: { en: "Open Lesson", vi: "Mở Bài Học" },

  // Weekly Progress Hub
  hubTitle: { en: "Weekly Progress Hub", vi: "Trung Tâm Tiến Độ Tuần" },
  hubLessonsCompleted: { en: "Lessons Completed", vi: "Bài Học Đã Hoàn Thành" },
  hubXpThisWeek: { en: "XP this week", vi: "điểm KN tuần này" },
  hubContinueQuest: { en: "Continue Today's Quest", vi: "Tiếp Tục Hành Trình Hôm Nay" },
  hubComingSoon: { en: "Coming soon", vi: "Sắp có" },
  hubScore: { en: "Score", vi: "Điểm" },
  hubCatchUp: { en: "Catch-up", vi: "Học Bù" },
  hubNotDoneYet: { en: "Not done yet — tap to start", vi: "Chưa làm — nhấn để bắt đầu" },
  hubUnlockedEarly: { en: "Unlocked Early", vi: "Mở Khóa Sớm" },
  hubUnlockedEarlyNote: { en: "A parent unlocked this early — tap to start", vi: "Phụ huynh đã mở khóa sớm — nhấn để bắt đầu" },
  hubUnlocks: { en: "Unlocks", vi: "Mở khóa vào" },
  hubNotCompleted: { en: "Not completed", vi: "Chưa hoàn thành" },

  // Week selector
  weekCompleted: { en: "Completed", vi: "Đã Hoàn Thành" },
  weekInProgress: { en: "In Progress", vi: "Đang Học" },
  weekNotStarted: { en: "Not Started", vi: "Chưa Bắt Đầu" },
  weekCurrent: { en: "Current", vi: "Hiện Tại" },
  weekLocked: { en: "Ready", vi: "Sẵn sàng" },
  weekPreview: { en: "Preview", vi: "Xem Trước" },

  // Lesson session
  stageIntro: { en: "Introduction", vi: "Giới Thiệu" },
  stageConceptCheck: { en: "Concept Check", vi: "Kiểm Tra Khái Niệm" },
  stageBreak: { en: "Break", vi: "Giải Lao" },
  stagePractice: { en: "Practice", vi: "Luyện Tập" },
  stageSignoff: { en: "Sign-off", vi: "Xác Nhận" },
  lessonBackToTimetable: { en: "Back to timetable", vi: "Về thời khóa biểu" },
  lessonAlreadyCompletedPrefix: {
    en: "You already completed this lesson on",
    vi: "Con đã hoàn thành bài học này vào",
  },
  lessonAlreadyCompletedScore: { en: "Quiz score", vi: "Điểm trắc nghiệm" },
  lessonAlreadyCompletedHint: {
    en: "Feel free to look back through any step below — nothing is locked.",
    vi: "Con có thể xem lại bất kỳ bước nào bên dưới — không có gì bị khóa cả.",
  },
  lessonReviewStage: { en: "Review", vi: "Xem lại" },
  lessonTutorSays: { en: "Your Tutor says:", vi: "Gia sư của bạn nói:" },
  lessonVideoIntroPrefix: { en: "This video is about", vi: "Video này dài khoảng" },
  lessonVideoIntroSuffix: { en: "minutes long —", vi: "phút —" },
  lessonVideoHint: {
    en: "watch it to understand the key idea. Let me know (in English or Vietnamese) if you have any questions before we start the practice exercises.",
    vi: "hãy xem để hiểu ý chính nhé. Cho mình biết (bằng tiếng Anh hoặc tiếng Việt) nếu bạn có câu hỏi trước khi bắt đầu luyện tập.",
  },
  lessonTutorThinking: {
    en: "Your tutor is thinking of a personal note for you...",
    vi: "Gia sư đang nghĩ một lời nhắn riêng cho bạn...",
  },
  lessonVisualModel: { en: "Visual Model", vi: "Mô Hình Trực Quan" },
  lessonGlossary: { en: "Bilingual Glossary", vi: "Từ Vựng Song Ngữ" },
  lessonReadyForQuiz: { en: "I'm ready for the Concept Check", vi: "Mình sẵn sàng kiểm tra khái niệm" },
  lessonWatchVideoFirst: { en: "Watch the video to continue", vi: "Xem video để tiếp tục" },
  lessonGateTitle: { en: "To unlock the Concept Check:", vi: "Để mở khóa phần Kiểm tra khái niệm:" },
  lessonGateVideo: { en: "Watch at least {pct}% of the video", vi: "Xem ít nhất {pct}% video" },
  lessonGateSimulator: { en: "Try the simulator and do its tasks", vi: "Thử mô phỏng và làm các nhiệm vụ trong đó" },
  lessonGateResources: { en: "Tick every Go further item", vi: "Đánh dấu mọi mục Học thêm" },
  lessonGateLocked: { en: "Finish the steps above to continue", vi: "Hoàn thành các bước trên để tiếp tục" },
  simOpened: { en: "Open simulator", vi: "Mở mô phỏng" },
  simTaskDone: { en: "I did this", vi: "Mình đã làm xong" },
  simOpenFirst: { en: "Open the simulator first, then tick the tasks.", vi: "Hãy mở mô phỏng trước, rồi đánh dấu các nhiệm vụ." },
  printableTestTitle: { en: "A4 practice paper (Vietnam Grade 6)", vi: "Đề luyện tập A4 (Toán lớp 6 Việt Nam)" },
  lessonQuickQuiz: { en: "Quick Quiz", vi: "Kiểm Tra Nhanh" },
  lessonFlashcards: { en: "Flashcards", vi: "Thẻ Ghi Nhớ" },
  lessonConceptCheckMissing: {
    en: "This lesson's concept check hasn't been written yet.",
    vi: "Phần kiểm tra khái niệm của bài này chưa được soạn.",
  },
  lessonTakeBreak: { en: "Take a Break", vi: "Nghỉ Giải Lao" },
  lessonContinuePractice: { en: "Continue to Practice", vi: "Tiếp Tục Luyện Tập" },
  lessonPrintableWorksheet: { en: "Printable Worksheet", vi: "Phiếu Bài Tập In" },
  lessonPracticeMissing: {
    en: "This lesson's practice hasn't been written yet.",
    vi: "Phần luyện tập của bài này chưa được soạn.",
  },
  lessonBankExercisesTitle: {
    en: "More practice for today",
    vi: "Luyện tập thêm cho hôm nay",
  },
  lessonExtraPracticeTitle: {
    en: "More Practice Questions",
    vi: "Thêm Câu Hỏi Luyện Tập",
  },
  checkAnswer: { en: "Check Answer", vi: "Kiểm Tra Đáp Án" },
  answerPlaceholder: { en: "Your answer", vi: "Câu trả lời của bạn" },
  lessonBankExercisesPrintIntro: {
    en: "extra question(s) for today — print this page to work through them on paper.",
    vi: "câu hỏi luyện tập thêm cho hôm nay — hãy in trang này ra để làm trên giấy.",
  },
  printA4Worksheet: { en: "🖨️ Print A4 Worksheet", vi: "🖨️ In Phiếu Bài Tập A4" },
  printMorePractice: { en: "🖨️ Print More Practice", vi: "🖨️ In Phiếu Luyện Tập Thêm" },
  workbookBannerOpen: { en: "📖 Workbook Practice: Open", vi: "📖 Luyện Tập Sách Bài Tập: Mở" },
  workbookBannerToPage: { en: "to Page", vi: "đến trang" },
  workbookBannerComplete: { en: "and complete", vi: "và hoàn thành" },
  lessonFinishSession: { en: "Finish Session", vi: "Hoàn Thành Buổi Học" },
  lessonGreatWork: { en: "Great work,", vi: "Làm tốt lắm," },
  lessonFinishedNotified: {
    en: "Mum & Dad have been told you finished the lesson.",
    vi: "Ba Mẹ đã được báo là con đã hoàn thành bài học.",
  },
  lessonFinishedNotifyFailed: {
    en: "Lesson saved — but we couldn't message Mum & Dad. Please tell them you're done!",
    vi: "Đã lưu bài học — nhưng chưa nhắn được cho Ba Mẹ. Con hãy báo Ba Mẹ là con đã xong nhé!",
  },

  // Progress dashboard
  progressHeading: { en: "Your Progress", vi: "Tiến Độ Của Bạn" },
  progressKeepItUp: { en: "Keep it up,", vi: "Cố lên nhé," },
  progressSavedNote: {
    en: "Everything here is saved on this device, so it'll be waiting for you next time.",
    vi: "Mọi thứ ở đây được lưu trên thiết bị này, nên sẽ sẵn sàng cho lần sau.",
  },
  progressLessonsCompleted: { en: "Lessons Completed", vi: "Bài Học Đã Hoàn Thành" },
  progressCurrentStreak: { en: "Current Streak", vi: "Chuỗi Ngày Liên Tiếp" },
  progressBadgesEarned: { en: "Badges Earned", vi: "Huy Hiệu Đạt Được" },
  progressBadges: { en: "Badges", vi: "Huy Hiệu" },
  progressNoBadgesYet: { en: "Complete a lesson to earn your first badge!", vi: "Hoàn thành một bài học để nhận huy hiệu đầu tiên!" },
  progressTopicsToRevisit: { en: "Topics to Revisit", vi: "Chủ Đề Cần Ôn Lại" },
  progressNoWeakSpots: { en: "No weak spots yet — great job!", vi: "Chưa có điểm yếu nào — làm tốt lắm!" },
  progressRecentActivity: { en: "Recent Activity", vi: "Hoạt Động Gần Đây" },
  progressNoSessions: {
    en: "No sessions completed yet. Start your first lesson from the timetable!",
    vi: "Chưa hoàn thành buổi học nào. Hãy bắt đầu bài học đầu tiên từ thời khóa biểu!",
  },

  // Quiz / flashcards (shared, locale-aware chrome)
  quizQuestionOf: { en: "Question", vi: "Câu hỏi" },
  quizOf: { en: "of", vi: "trên" },
  quizCorrect: { en: "Correct! 🎉", vi: "Chính xác! 🎉" },
  quizIncorrect: { en: "Not quite — here's why:", vi: "Chưa đúng — đây là lý do:" },
  flashcardFront: { en: "Front", vi: "Mặt Trước" },
  flashcardBack: { en: "Back", vi: "Mặt Sau" },
  flashcardFlipHint: { en: "Click or press space to flip", vi: "Nhấn hoặc bấm phím cách để lật" },
  flashcardPrevious: { en: "Previous", vi: "Trước" },
  flashcardNext: { en: "Next", vi: "Tiếp" },
  flashcardCardOf: { en: "Card", vi: "Thẻ" },
  flashcardNoneForLesson: { en: "No flashcards for this lesson.", vi: "Bài học này không có thẻ ghi nhớ." },

  // Tutor chat
  tutorAskQuestion: { en: "Ask your tutor a question", vi: "Hỏi gia sư của bạn" },
  tutorAskYourTutor: { en: "Ask your tutor", vi: "Hỏi gia sư" },
  tutorClose: { en: "Close", vi: "Đóng" },
  tutorEmptyPrompt: {
    en: "Ask me anything about today's lesson, in English or Vietnamese — I'll help you think it through, but I won't do the practice questions for you!",
    vi: "Hỏi mình bất cứ điều gì về bài học hôm nay, bằng tiếng Anh hoặc tiếng Việt — mình sẽ giúp bạn suy nghĩ, nhưng sẽ không làm bài tập thay bạn!",
  },
  tutorThinking: { en: "Thinking of a helpful hint...", vi: "Đang nghĩ gợi ý hữu ích..." },
  tutorInputPlaceholder: { en: "Type your question (English or Vietnamese)...", vi: "Nhập câu hỏi (tiếng Anh hoặc tiếng Việt)..." },
  tutorUnreachable: { en: "Couldn't reach the tutor. Check your connection and try again.", vi: "Không thể kết nối gia sư. Hãy kiểm tra kết nối và thử lại." },
  tutorNoReply: { en: "The tutor couldn't reply right now. Please try again.", vi: "Gia sư chưa thể trả lời lúc này. Vui lòng thử lại." },

  // /tutor standalone page
  tutorPageTitle: { en: "AI Math Tutor", vi: "Gia Sư Toán AI" },
  tutorPageSubtitle: {
    en: "Pick a week to practise, or browse Extra Practice for extra workbook pages.",
    vi: "Chọn một tuần để luyện tập, hoặc xem Luyện Tập Thêm cho các trang bài tập khác.",
  },
  tutorPageCoreTab: { en: "Core Lessons", vi: "Bài Học Chính" },
  tutorPageExtraPracticeTab: { en: "Extra Practice", vi: "Luyện Tập Thêm" },
  tutorPageDayWednesday: { en: "Wednesday", vi: "Thứ Tư" },
  tutorPageDayThursday: { en: "Thursday", vi: "Thứ Năm" },
  tutorPageNoExercises: { en: "No exercises for this week/day yet.", vi: "Chưa có bài tập cho tuần/ngày này." },
  tutorPageNoTopics: { en: "No Extra Practice topics available.", vi: "Chưa có chủ đề Luyện Tập Thêm." },
  tutorPageSelectExercise: { en: "Select an exercise to begin", vi: "Chọn một bài tập để bắt đầu" },
  tutorPageSelectTopic: { en: "Select a topic to see its reference pages", vi: "Chọn một chủ đề để xem các trang tham khảo" },
  tutorExtraPracticeReference: { en: "Workbook reference", vi: "Tài liệu tham khảo" },
  tutorExtraPracticePage: { en: "Page", vi: "Trang" },
  tutorAskAboutTopic: { en: "Ask Steve about this topic", vi: "Hỏi Steve về chủ đề này" },
  tutorHintLabel: { en: "Hint", vi: "Gợi ý" },

  // Per-exercise Socratic chat (see src/components/tutor/ExerciseChatBox.tsx)
  exerciseChatOpen: { en: "Ask about this question", vi: "Hỏi về câu hỏi này" },
  exerciseChatTitle: { en: "Exercise Tutor", vi: "Gia Sư Bài Tập" },
  exerciseChatEmptyPrompt: {
    en: "Ask me anything about this question — I'll guide you step by step, not give you the answer!",
    vi: "Hỏi mình bất cứ điều gì về câu hỏi này — mình sẽ hướng dẫn từng bước, nhưng sẽ không đưa ra đáp án!",
  },
  exerciseChatAskForHint: { en: "Ask for a hint", vi: "Xin gợi ý" },
  sidebarAiMathTutor: { en: "AI Math Tutor", vi: "Gia Sư Toán AI" },

  // Sentence diagram chrome (the example sentence itself stays English — see src/lib/localizeLesson.ts)
  sentenceSubject: { en: "Subject", vi: "Chủ Ngữ" },
  sentenceVerb: { en: "Verb", vi: "Động Từ" },
  sentenceObject: { en: "Object", vi: "Tân Ngữ" },
  sentenceClickHint: {
    en: "Click a box above to see what that part of the sentence is called.",
    vi: "Nhấn vào một ô ở trên để xem tên gọi của phần câu đó.",
  },

  // BEDMAS operations staircase chrome
  bedmasWorkedExample: { en: "Worked example:", vi: "Ví dụ minh họa:" },
  bedmasStep: { en: "Step", vi: "Bước" },
  bedmasClickHint: {
    en: "Click a step above to see how the expression changes at that stage.",
    vi: "Nhấn vào một bước ở trên để xem biểu thức thay đổi thế nào ở giai đoạn đó.",
  },

  // Sets, Natural Numbers & Place Value Builder chrome (src/components/visuals/SetsPlaceValueBuilder.tsx)
  spvTabSets: { en: "Set Notation", vi: "Ký Hiệu Tập Hợp" },
  spvTabClassifier: { en: "Number Classifier", vi: "Phân Loại Số" },
  spvTabPlaceValue: { en: "Place Value", vi: "Giá Trị Hàng" },

  spvSetsWordsLabel: { en: "In Words", vi: "Bằng Lời" },
  spvSetsNotationLabel: { en: "In Set Notation", vi: "Bằng Ký Hiệu Tập Hợp" },
  spvSetsExampleHint: {
    en: "Tap an example, then switch between words and notation.",
    vi: "Nhấn vào một ví dụ, rồi chuyển đổi giữa lời văn và ký hiệu.",
  },
  spvSetsSandboxTitle: { en: "Try It Yourself", vi: "Tự Thử Xem" },
  spvSetsSandboxHint: {
    en: "Type elements separated by commas — watch them drop into the set.",
    vi: "Nhập các phần tử, cách nhau bằng dấu phẩy — xem chúng rơi vào tập hợp.",
  },
  spvSetsSandboxPlaceholder: { en: "e.g. 2, 4, 6, 8", vi: "ví dụ: 2, 4, 6, 8" },
  spvSetsSandboxEmpty: { en: "Your set will appear here...", vi: "Tập hợp của bạn sẽ xuất hiện ở đây..." },

  spvClassifierInstructions: {
    en: "Click a number below, then click the bucket where it belongs.",
    vi: "Nhấn vào một số bên dưới, rồi nhấn vào nhóm phù hợp.",
  },
  spvClassifierBucketNatural: { en: "Natural Numbers (ℕ)", vi: "Số Tự Nhiên (ℕ)" },
  spvClassifierBucketNotNatural: { en: "Not Natural Numbers", vi: "Không Phải Số Tự Nhiên" },
  spvClassifierCorrect: { en: "Correct!", vi: "Chính xác!" },
  spvClassifierIncorrect: { en: "Not quite!", vi: "Chưa đúng!" },
  spvClassifierReset: { en: "Reset", vi: "Làm Lại" },
  spvClassifierAllSorted: {
    en: "Great work! You've sorted every number.",
    vi: "Tuyệt vời! Bạn đã phân loại xong tất cả các số.",
  },
  spvClassifierSortedCount: { en: "sorted", vi: "đã phân loại" },

  spvPlaceValueThousands: { en: "Thousands", vi: "Hàng Nghìn" },
  spvPlaceValueHundreds: { en: "Hundreds", vi: "Hàng Trăm" },
  spvPlaceValueTens: { en: "Tens", vi: "Hàng Chục" },
  spvPlaceValueOnes: { en: "Ones", vi: "Hàng Đơn Vị" },
  spvPlaceValueEnterNumber: { en: "Enter a number (up to 4 digits)", vi: "Nhập một số (tối đa 4 chữ số)" },
  spvPlaceValueFirstNumber: { en: "First number", vi: "Số thứ nhất" },
  spvPlaceValueSecondNumber: { en: "Second number", vi: "Số thứ hai" },
  spvPlaceValueCompareToggle: { en: "Compare Two Numbers", vi: "So Sánh Hai Số" },
  spvPlaceValueCompareHint: {
    en: "Compare from the highest place value — the first column where the digits differ decides which number is bigger.",
    vi: "So sánh từ hàng cao nhất — cột đầu tiên có chữ số khác nhau sẽ quyết định số nào lớn hơn.",
  },
  spvPlaceValueEqual: { en: "These numbers are equal.", vi: "Hai số này bằng nhau." },

  // PEEL Paragraph Builder chrome (src/components/visuals/PeelBuilder.tsx) — the English writing
  // content itself (example paragraphs, sentence starters, the student's own draft) intentionally
  // stays English-only (this is an English-subject lesson), but the surrounding UI chrome still
  // follows the global Language Switcher, same as every other interactive visual in the app.
  peelTabExplore: { en: "Explore Examples", vi: "Khám Phá Ví Dụ" },
  peelTabBuild: { en: "Build Your Own", vi: "Tự Viết Đoạn Văn" },

  peelLabelPoint: { en: "Point", vi: "Luận Điểm" },
  peelLabelEvidence: { en: "Evidence", vi: "Bằng Chứng" },
  peelLabelExplanation: { en: "Explanation", vi: "Giải Thích" },
  peelLabelLink: { en: "Link", vi: "Liên Kết" },

  peelHintPoint: {
    en: "Draft a clear topic sentence stating a single, arguable point.",
    vi: "Viết một câu chủ đề rõ ràng, nêu một luận điểm duy nhất có thể tranh luận.",
  },
  peelHintEvidence: {
    en: "Support your opinion with a quote, fact, or metric.",
    vi: "Hỗ trợ ý kiến của bạn bằng một trích dẫn, sự kiện, hoặc số liệu.",
  },
  peelHintExplanation: {
    en: "Explain exactly HOW the evidence proves your point.",
    vi: "Giải thích chính xác bằng chứng đó chứng minh luận điểm của bạn NHƯ THẾ NÀO.",
  },
  peelHintLink: {
    en: "Tie it all together and loop back to your opening thought.",
    vi: "Kết nối tất cả lại và quay về ý mở đầu của bạn.",
  },

  peelPlaceholderPoint: { en: "Write your point here...", vi: "Viết luận điểm của bạn ở đây (bằng tiếng Anh)..." },
  peelPlaceholderEvidence: { en: "Write your evidence here...", vi: "Viết bằng chứng của bạn ở đây (bằng tiếng Anh)..." },
  peelPlaceholderExplanation: { en: "Write your explanation here...", vi: "Viết phần giải thích ở đây (bằng tiếng Anh)..." },
  peelPlaceholderLink: { en: "Write your link here...", vi: "Viết câu liên kết ở đây (bằng tiếng Anh)..." },

  peelPreviewEmptyPoint: { en: "Your point will appear here...", vi: "Luận điểm của bạn sẽ hiện ở đây..." },
  peelPreviewEmptyEvidence: { en: "Your evidence will appear here...", vi: "Bằng chứng của bạn sẽ hiện ở đây..." },
  peelPreviewEmptyExplanation: { en: "Your explanation will appear here...", vi: "Phần giải thích của bạn sẽ hiện ở đây..." },
  peelPreviewEmptyLink: { en: "Your link will appear here...", vi: "Câu liên kết của bạn sẽ hiện ở đây..." },

  peelSentenceStarterLabel: { en: "+ Sentence starter", vi: "+ Mẫu câu gợi ý" },
  peelInsertStarterAria: { en: "Insert a sentence starter", vi: "Chèn một mẫu câu gợi ý" },

  peelLivePreview: { en: "Live Preview", vi: "Xem Trước Trực Tiếp" },
  peelAssembledParagraph: { en: "Assembled Paragraph", vi: "Đoạn Văn Hoàn Chỉnh" },
  peelStartWritingHint: {
    en: "Start writing above to see your paragraph come together.",
    vi: "Hãy bắt đầu viết ở trên để xem đoạn văn của bạn dần hoàn chỉnh.",
  },

  peelAssemble: { en: "Assemble", vi: "Ghép Lại" },
  peelDeconstruct: { en: "Deconstruct", vi: "Tách Rời" },
  peelAssembledHint: {
    en: "Assembled view: the four blocks snap together into one cohesive paragraph.",
    vi: "Chế độ ghép lại: bốn khối ghép thành một đoạn văn liền mạch.",
  },
  peelDeconstructedHint: {
    en: "Deconstructed view: each PEEL step shown as its own block — click Assemble to see it read as one paragraph.",
    vi: "Chế độ tách rời: mỗi bước PEEL hiển thị thành một khối riêng — nhấn Ghép Lại để xem đoạn văn liền mạch.",
  },

  peelExampleCampingLabel: { en: "Going Camping", vi: "Đi Cắm Trại" },
  peelExampleCampingSublabel: { en: "Informal / personal", vi: "Không trang trọng / cá nhân" },
  peelExampleMarsLabel: { en: "The Mars Expedition", vi: "Chuyến Thám Hiểm Sao Hỏa" },
  peelExampleMarsSublabel: { en: "Formal / analytical", vi: "Trang trọng / phân tích" },

  // Real-World BEDMAS Simulator chrome (src/components/visuals/BedmasSimulator.tsx)
  bedmasSimTabProblem: { en: "Word Problem", vi: "Bài Toán Thực Tế" },
  bedmasSimTabEngine: { en: "Step-by-Step Solver", vi: "Giải Từng Bước" },
  bedmasSimTabVerify: { en: "Check Your Answer", vi: "Kiểm Tra Kết Quả" },

  bedmasSimScenarioAShort: { en: "Shopping & Change", vi: "Mua Sắm & Tiền Thừa" },
  bedmasSimScenarioBShort: { en: "Group Split", vi: "Chia Tiền Nhóm" },
  bedmasSimBuildEquation: { en: "Build the Equation", vi: "Xây Dựng Phép Tính" },
  bedmasSimBuildHint: {
    en: "Tap a scenario above, then watch the word problem turn into a math expression.",
    vi: "Nhấn vào một tình huống ở trên, rồi xem bài toán biến thành biểu thức toán học.",
  },

  bedmasSimNextStep: { en: "Next Step", vi: "Bước Tiếp Theo" },
  bedmasSimReset: { en: "Reset", vi: "Làm Lại" },
  bedmasSimFinalAnswer: { en: "Final Answer", vi: "Đáp Số Cuối Cùng" },
  bedmasSimClickNextHint: {
    en: "Click Next Step to solve the highlighted part.",
    vi: "Nhấn Bước Tiếp Theo để giải phần được tô sáng.",
  },
  bedmasSimAllDoneHint: {
    en: "All steps complete! Here's the full solution.",
    vi: "Hoàn thành tất cả các bước! Đây là lời giải đầy đủ.",
  },

  bedmasSimRulesChecklist: { en: "Rules Applied", vi: "Quy Tắc Đã Áp Dụng" },
  bedmasSimRuleBrackets: { en: "Brackets ( )", vi: "Dấu Ngoặc ( )" },
  bedmasSimRuleExponents: { en: "Exponents", vi: "Lũy Thừa" },
  bedmasSimRuleDivMul: { en: "Division & Multiplication", vi: "Nhân & Chia" },
  bedmasSimRuleAddSub: { en: "Addition & Subtraction", vi: "Cộng & Trừ" },

  bedmasSimVerifyCheck: { en: "Check", vi: "Kiểm Tra" },
  bedmasSimVerifyCorrect: { en: "Balanced! Your answer is correct.", vi: "Cân bằng! Đáp án của bạn chính xác." },
  bedmasSimVerifyIncorrect: { en: "Not balanced yet — try again.", vi: "Chưa cân bằng — thử lại nhé." },

  // Robot Code Explorer chrome (src/components/visuals/RobotCodeExplorer.tsx) — Python code
  // tokens/keywords never translate (code is code), only the surrounding UI chrome does.
  robotSimCodeBookTitle: { en: "The Magical Code Book", vi: "Cuốn Sách Mã Diệu Kỳ" },
  robotSimRunFull: { en: "Run Full Code", vi: "Chạy Toàn Bộ Mã" },
  robotSimStepNext: { en: "Step to Next Line! ➡️", vi: "Bước Tới Dòng Tiếp! ➡️" },
  robotSimReset: { en: "Reset", vi: "Làm Lại" },
  robotSimStepCounterPrefix: { en: "Step", vi: "Bước" },
  robotSimStepCounterJoin: { en: "of", vi: "trên" },
  robotSimNotStartedHint: {
    en: "Click Step to Next Line to begin!",
    vi: "Nhấn Bước Tới Dòng Tiếp để bắt đầu!",
  },
  robotSimAllDoneHint: { en: "All done! Final answer: 18 diamonds 🎉", vi: "Xong rồi! Đáp án cuối: 18 viên kim cương 🎉" },

  robotSimDiamondsLabel: { en: "💰 Diamonds", vi: "💰 Kim Cương" },
  robotSimRoomsClearedLabel: { en: "📍 Rooms Cleared", vi: "📍 Phòng Đã Dọn" },
  robotSimRoomLabel: { en: "Room", vi: "Phòng" },

  robotSimNotebookTitle: { en: "Robot Memory Notebook", vi: "Sổ Tay Trí Nhớ Robot" },
  robotSimColLine: { en: "🔢 Code Line", vi: "🔢 Dòng Mã" },
  robotSimColBag: { en: "💎 Bag Count", vi: "💎 Túi Đựng" },
  robotSimColRoom: { en: "🚪 Current Room", vi: "🚪 Phòng Hiện Tại" },
  robotSimColLoopDone: { en: "🏁 Loop Finished?", vi: "🏁 Hết Phòng Chưa?" },
  robotSimYes: { en: "Yes", vi: "Đúng" },
  robotSimNo: { en: "No", vi: "Sai" },

  robotSimPredictTitle: { en: "Predict the Output!", vi: "Dự Đoán Kết Quả!" },
  robotSimPredictQuestion: {
    en: "How many diamonds will Kiwi-Bot have in its bag after completing the final loop?",
    vi: "Kiwi-Bot sẽ có bao nhiêu viên kim cương trong túi sau khi hoàn thành vòng lặp cuối cùng?",
  },
  robotSimPredictCorrect: {
    en: "🎉 Yes! Kiwi-Bot will have 18 diamonds!",
    vi: "🎉 Đúng rồi! Kiwi-Bot sẽ có 18 viên kim cương!",
  },
  robotSimPredictIncorrectHint: {
    en: "Remember, the loop runs 4 times, adding 2 diamonds each time!",
    vi: "Hãy nhớ rằng, vòng lặp chạy 4 lần, mỗi lần thêm 2 viên kim cương!",
  },
  robotSimUnlockedHint: {
    en: "Great! Now try the Step button below to see it happen live.",
    vi: "Tuyệt vời! Giờ hãy thử nút Bước bên dưới để xem trực tiếp.",
  },
  robotSimLockedHint: {
    en: "Answer the question above to unlock the code stepper.",
    vi: "Trả lời câu hỏi ở trên để mở khóa trình chạy từng bước.",
  },

  // Conditionals Simulator chrome (visuals/ConditionalsSimulator.tsx) — Python code never translates.
  condSimScoreLabel: { en: "Set the score:", vi: "Đặt điểm số:" },
  condSimTryLabel: { en: "Try:", vi: "Thử:" },
  condSimCodeTitle: { en: "The Grade Code", vi: "Mã Chấm Điểm" },
  condSimRunFull: { en: "Run Full Code", vi: "Chạy Toàn Bộ Mã" },
  condSimStepNext: { en: "Next Step", vi: "Bước Tiếp" },
  condSimReset: { en: "Reset", vi: "Làm Lại" },
  condSimStep: { en: "Step", vi: "Bước" },
  condSimOf: { en: "of", vi: "trên" },
  condSimNotStarted: { en: "Click Next Step to begin!", vi: "Nhấn Bước Tiếp để bắt đầu!" },
  condSimVariablesTitle: { en: "Variables", vi: "Biến" },
  condSimChecksTitle: { en: "Condition Ladder", vi: "Thang Điều Kiện" },
  condSimStatePending: { en: "not checked", vi: "chưa kiểm tra" },
  condSimStateSkipped: { en: "skipped", vi: "bỏ qua" },
  condSimStateRan: { en: "runs", vi: "được chạy" },
  condSimConsoleTitle: { en: "Console Output", vi: "Màn Hình Kết Quả" },
  condSimConsoleReady: { en: "program ready", vi: "chương trình sẵn sàng" },
  condSimAllDone: {
    en: "All done! Change the score and run it again to see a different branch.",
    vi: "Xong rồi! Đổi điểm số rồi chạy lại để xem một nhánh khác.",
  },

  // Loop Tracer chrome (visuals/LoopTracerSimulator.tsx) — Python code never translates.
  loopSimTitle: { en: "Loop Tracer", vi: "Trình Theo Dõi Vòng Lặp" },
  loopSimPresetLabel: { en: "Pick an example:", vi: "Chọn một ví dụ:" },
  loopSimPresetSum: { en: "Add up numbers", vi: "Cộng các số" },
  loopSimPresetCount: { en: "Count words", vi: "Đếm từ" },
  loopSimPresetBiggest: { en: "Find the biggest", vi: "Tìm số lớn nhất" },
  loopSimEditLabel: { en: "Your numbers:", vi: "Các số của em:" },
  loopSimEditHint: {
    en: "Whole numbers separated by commas (up to 8). Leave it empty to see an empty list.",
    vi: "Các số nguyên cách nhau bởi dấu phẩy (tối đa 8). Để trống để xem danh sách rỗng.",
  },
  loopSimEditApply: { en: "Use these", vi: "Dùng các số này" },
  loopSimForgetInit: { en: "What if we forget to initialise?", vi: "Nếu quên khởi tạo thì sao?" },
  loopSimForgetInitOn: {
    en: "The starting-value line has been removed. Step through to see what Python does.",
    vi: "Dòng gán giá trị ban đầu đã bị xoá. Hãy chạy từng bước để xem Python làm gì.",
  },
  loopSimMissingLine: { en: "missing starting value!", vi: "thiếu giá trị ban đầu!" },
  loopSimBack: { en: "Back", vi: "Lùi" },
  loopSimNext: { en: "Next", vi: "Tiếp" },
  loopSimReset: { en: "Reset", vi: "Làm Lại" },
  loopSimPlay: { en: "Auto-play", vi: "Tự chạy" },
  loopSimPause: { en: "Pause", vi: "Tạm dừng" },
  loopSimStep: { en: "Step", vi: "Bước" },
  loopSimOf: { en: "of", vi: "trên" },
  loopSimNotStarted: { en: "Press Next to begin!", vi: "Nhấn Tiếp để bắt đầu!" },
  loopSimKeysHint: { en: "Tip: use ← and → keys to step.", vi: "Mẹo: dùng phím ← và → để chạy từng bước." },
  loopSimListTitle: { en: "The list", vi: "Danh sách" },
  loopSimVariablesTitle: { en: "Variables", vi: "Biến" },
  loopSimNotYet: { en: "doesn't exist yet", vi: "chưa tồn tại" },
  loopSimTableTitle: { en: "Running total table", vi: "Bảng tổng chạy" },
  loopSimTableRound: { en: "Round", vi: "Lần" },
  loopSimTableWork: { en: "Working", vi: "Cách tính" },
  loopSimTableEmpty: { en: "No rounds yet.", vi: "Chưa có lần lặp nào." },
  loopSimConsoleTitle: { en: "Console Output", vi: "Màn Hình Kết Quả" },
  loopSimConsoleReady: { en: "program ready", vi: "chương trình sẵn sàng" },
  loopSimAllDone: {
    en: "All done! Try another example, change the numbers, or switch on the \"forget to initialise\" toggle.",
    vi: "Xong rồi! Hãy thử ví dụ khác, đổi các số, hoặc bật nút \"quên khởi tạo\".",
  },
  loopSimErrorDone: {
    en: "Turn the toggle off to put the starting value back, then run it again.",
    vi: "Tắt nút gạt để thêm lại giá trị ban đầu, rồi chạy lại.",
  },

  // Lesson figures, solutions and score (lesson/LessonFigure.tsx, MultipleChoiceCard, lesson/PracticeScore.tsx)
  figureZoom: { en: "Enlarge picture", vi: "Phóng to hình" },
  figureClose: { en: "Close", vi: "Đóng" },
  lessonConceptBrief: { en: "The big idea", vi: "Ý chính" },
  mcShowSolution: { en: "Show solution", vi: "Xem lời giải" },
  mcHideSolution: { en: "Hide solution", vi: "Ẩn lời giải" },
  mcWhyOthersWrong: { en: "Why the other answers don't work", vi: "Vì sao các đáp án khác chưa đúng" },
  mcSolutionLabel: { en: "Solution", vi: "Lời giải" },
  openCheckYourAnswer: { en: "Your answer", vi: "Câu trả lời của em" },
  openCheckShowModel: { en: "Show model answer", vi: "Xem đáp án mẫu" },
  openCheckModelLabel: { en: "Model answer", vi: "Đáp án mẫu" },
  practiceScoreProgress: { en: "answered", vi: "đã làm" },
  practiceScoreCorrect: { en: "correct", vi: "đúng" },
  practiceScoreFinal: { en: "Final score", vi: "Điểm cuối cùng" },
  mediaVideosTitle: { en: "Videos to watch", vi: "Video nên xem" },
  mediaSearchFor: { en: "Search for this video", vi: "Tìm video này" },
  mediaVideoTab: { en: "Video", vi: "Video" },
  mediaOpenOn: { en: "Open on", vi: "Mở trên" },
  mediaCannotEmbed: {
    en: "This video can't play inside the app. Open it in a new tab, then come back here.",
    vi: "Video này không phát được trong ứng dụng. Hãy mở trong thẻ mới rồi quay lại đây.",
  },
  mediaNoLinkYet: {
    en: "This video hasn't been checked yet. Search for it in a new tab.",
    vi: "Video này chưa được kiểm tra. Hãy tìm trong thẻ mới.",
  },

  // Printable practice (lesson/PrintableResources.tsx)
  printablesTitle: { en: "Printable practice", vi: "Phiếu luyện tập in được" },
  printablesIntro: {
    en: "Print the worksheet (or open it on a tablet) and work through every part. Ask a grown-up to check it with you.",
    vi: "In phiếu bài tập (hoặc mở trên máy tính bảng) và làm hết các phần. Nhờ người lớn kiểm tra cùng em.",
  },
  printablesDownload: { en: "Download", vi: "Tải về" },
  printablesPrint: { en: "Print", vi: "In" },
  printablesPrintHint: {
    en: "opens the PDF in a new tab — then use your browser's Print",
    vi: "mở tệp PDF trong thẻ mới — sau đó dùng lệnh In của trình duyệt",
  },
  printablesTeacherOnly: { en: "Teacher use only", vi: "Chỉ dành cho giáo viên" },
  printablesPages: { en: "pages", vi: "trang" },
  printablesPage: { en: "page", vi: "trang" },

  // Virtual lab (lesson/VirtualLabSection.tsx)
  virtualLabTitle: { en: "Virtual lab", vi: "Phòng thí nghiệm ảo" },
  virtualLabFullScreen: { en: "Open full screen", vi: "Mở toàn màn hình" },
  virtualLabMissions: { en: "Lab missions", vi: "Nhiệm vụ trong phòng thí nghiệm" },
  virtualLabExtension: { en: "Extension: go further", vi: "Mở rộng: thử thách thêm" },

  // Practice online card (lesson/PracticeOnlineCard.tsx)
  practiceOnlineTitle: { en: "Practice online", vi: "Luyện tập trực tuyến" },
  practiceOnlineIntro: {
    en: "Free sites — no account needed. Each opens in a new tab; come back here when you're done.",
    vi: "Các trang miễn phí — không cần tài khoản. Mỗi trang mở trong thẻ mới; xong thì quay lại đây nhé.",
  },
  practiceOnlineNoLogin: { en: "No login", vi: "Không cần đăng nhập" },
  practiceOnlineMinutes: { en: "min", vi: "phút" },

  // Compound Sentence Structural Model (visuals/CompoundSentenceModel.tsx)
  compoundModelTitle: { en: "Compound Sentence Structural Model", vi: "Mô Hình Cấu Trúc Câu Ghép" },
  compoundModelClauseLabel: { en: "Independent Clause", vi: "Mệnh Đề Độc Lập" },
  compoundModelClauseSub: { en: "(Complete Sentence)", vi: "(Câu Hoàn Chỉnh)" },
  compoundModelSubjectVerb: { en: "Subject + Verb", vi: "Chủ Ngữ + Động Từ" },
  compoundModelLinkSub: { en: "Comma & Conjunction", vi: "Dấu Phẩy & Liên Từ" },
  compoundModelStandAlone: {
    en: "Can stand entirely alone as a full sentence.",
    vi: "Có thể đứng độc lập như một câu hoàn chỉnh.",
  },
  compoundModelRemoveNote: {
    en: "If the middle link is removed, both outer clauses remain grammatically complete.",
    vi: "Nếu bỏ phần liên kết ở giữa, cả hai mệnh đề hai bên vẫn là câu hoàn chỉnh về ngữ pháp.",
  },
  compoundModelRulesTitle: { en: "The 3 Rules of the Model", vi: "3 Quy Tắc Của Mô Hình" },
  compoundModelRule1: {
    en: "Each side must be a complete independent clause with its own subject and verb.",
    vi: "Mỗi bên phải là một mệnh đề độc lập hoàn chỉnh, có chủ ngữ và động từ riêng.",
  },
  compoundModelRule2: {
    en: "The comma always goes immediately before the FANBOYS conjunction — never after it.",
    vi: "Dấu phẩy luôn đứng ngay trước liên từ FANBOYS — không bao giờ đứng sau nó.",
  },
  compoundModelRule3: {
    en: "If you removed the comma and conjunction, both halves would still be complete sentences on their own.",
    vi: "Nếu bỏ dấu phẩy và liên từ, cả hai nửa vẫn là những câu hoàn chỉnh độc lập.",
  },
} as const;

export type DictionaryKey = keyof typeof DICTIONARY;

export function translate(key: DictionaryKey, locale: Locale): string {
  return DICTIONARY[key][locale];
}

export function useLocale(): Locale {
  return useLocaleStore((s) => s.locale);
}

/** `const t = useT(); t("hubTitle")` — resolves to the current locale's string for that key. */
export function useT(): (key: DictionaryKey) => string {
  const locale = useLocale();
  return (key: DictionaryKey) => translate(key, locale);
}
