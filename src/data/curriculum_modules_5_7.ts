import type { Lesson } from "@/types/curriculum";
import { HEAT_SHIELD_LESSON } from "./heatShieldLesson";
import { LIFE_SUPPORT_LAB_LESSON } from "./lifeSupportLabLesson";

/**
 * Modules 5–7 (Aerospace, Space Weather, Energy): a second session on every Fri/Sat/Sun of Weeks
 * 3–9 plus a new Week 10 (Mon–Sun). Converted from data-import/modules_5_7_curriculum.json.
 *
 * Lesson titles are bilingual (`title` EN, `titleVi` VI); all other text is Vietnamese-only for now
 * (English translations pending) and sits in the main text fields. `video` only holds YouTube URLs (the player embeds those); every curated suggestion —
 * including ones with no URL yet — lives in `media`, with `verified: false` marking those still
 * to be sourced. No URL here was invented.
 */
export const MODULES_5_7_LESSONS: Lesson[] = [
  {
    "id": "w3-fri-s2-energy-forms",
    "status": "ready",
    "week": 3,
    "day": "Friday",
    "weekLabel": "Week 3 · Term 4",
    "date": "2026-10-23",
    "subject": "stem",
    "title": "Forms of Energy & the Law of Conservation of Energy",
    "titleVi": "Các dạng năng lượng & định luật bảo toàn năng lượng",
    "learningIntentions": [],
    "video": {
      "title": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
      "videoUrlEn": "https://youtu.be/8_TjOq5BNo8",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Năng lượng không tự sinh ra và không tự mất đi, nó chỉ chuyển từ dạng này sang dạng khác. Vật ở trên cao có thế năng hấp dẫn, vật chuyển động có động năng; ánh sáng mang quang năng, vật nóng có nhiệt năng. Khi tên lửa cất cánh, hóa năng của nhiên liệu chuyển thành nhiệt năng của khí nóng rồi thành động năng của tên lửa. Mỗi lần chuyển hóa luôn có một phần năng lượng 'hao phí', thường thành nhiệt.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w3-fri-s2-energy-forms-cc-2",
          "prompt": "Bóng đèn LED biến toàn bộ điện năng thành quang năng. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Mọi thiết bị đều có hao phí; một phần điện năng thành nhiệt năng."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w3-fri-s2-energy-forms-cc-1",
          "question": "Khi quả bóng rơi từ trên cao xuống, dạng năng lượng nào giảm và dạng nào tăng?",
          "answer": "Thế năng hấp dẫn giảm, động năng tăng.",
          "insight": "Kiểm tra học sinh hiểu năng lượng 'chuyển hóa' chứ không 'mất đi'."
        },
        {
          "id": "w3-fri-s2-energy-forms-cc-3",
          "question": "Khi nhiên liệu tên lửa cháy và đẩy tên lửa lên, hãy viết chuỗi chuyển hóa năng lượng.",
          "answer": "Hóa năng (nhiên liệu) → nhiệt năng (khí nóng) → động năng của tên lửa, kèm âm năng và quang năng hao phí.",
          "insight": "Kiểm tra khả năng lập chuỗi chuyển hóa nhiều bước."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w3-fri-s2-energy-forms-pq-01",
          "prompt": "Đơn vị đo năng lượng trong hệ SI là gì?",
          "options": [
            "Niutơn (N)",
            "Kelvin (K)",
            "Jun (J)",
            "Oát (W)"
          ],
          "correctIndex": 2,
          "explanation": "Năng lượng đo bằng jun (J).\n\nW là đơn vị công suất, N là đơn vị lực, K là đơn vị nhiệt độ.",
          "hint": "Đơn vị này mang tên nhà vật lý người Anh James Prescott ..."
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-02",
          "prompt": "Một quyển sách đặt trên nóc tủ cao có dạng năng lượng nào do vị trí của nó?",
          "options": [
            "Quang năng",
            "Động năng",
            "Thế năng hấp dẫn",
            "Âm năng"
          ],
          "correctIndex": 2,
          "explanation": "Vật ở độ cao h so với mặt đất có thế năng hấp dẫn.\n\nQuyển sách đứng yên nên không có động năng; nó không phát sáng hay phát âm.",
          "hint": "Năng lượng này phụ thuộc độ cao so với mặt đất."
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-03",
          "prompt": "Pin mặt trời chuyển hóa dạng năng lượng nào thành dạng nào?",
          "options": [
            "Nhiệt năng → điện năng",
            "Quang năng → điện năng",
            "Hóa năng → điện năng",
            "Điện năng → quang năng"
          ],
          "correctIndex": 1,
          "explanation": "Photon ánh sáng đánh bật electron trong silic, tạo dòng điện: quang năng → điện năng.\n\nĐiện → quang là bóng đèn; hóa → điện là pin hóa học; pin mặt trời dùng ánh sáng chứ không dùng nhiệt.",
          "hint": "Pin mặt trời 'ăn' thứ gì từ Mặt Trời?"
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-04",
          "prompt": "Hòn đá 2 kg ở độ cao 10 m (g = 10 N/kg). Thế năng hấp dẫn Wt = m·g·h bằng bao nhiêu?",
          "options": [
            "200 J",
            "2000 J",
            "20 J",
            "12 J"
          ],
          "correctIndex": 0,
          "explanation": "Wt = 2 × 10 × 10 = 200 J.\n\n20 J là quên nhân độ cao; 12 J là cộng thay vì nhân; 2000 J là nhân thêm 10 thừa.",
          "hint": "Nhân lần lượt ba đại lượng m, g, h."
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-05",
          "prompt": "Một xe 1000 kg chạy với vận tốc 10 m/s. Động năng Wđ = ½·m·v² bằng bao nhiêu?",
          "options": [
            "5 000 J",
            "100 000 J",
            "50 000 J",
            "10 000 J"
          ],
          "correctIndex": 2,
          "explanation": "Wđ = ½ × 1000 × 10² = ½ × 1000 × 100 = 50 000 J.\n\n5 000 J là quên bình phương vận tốc; 100 000 J là quên nhân ½; 10 000 J là quên cả hai.",
          "hint": "Bình phương vận tốc trước: 10² = ?"
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-06",
          "prompt": "Một vật rơi tự do (bỏ qua sức cản không khí) có thế năng ban đầu 200 J. Ngay trước khi chạm đất, động năng của nó là bao nhiêu?",
          "options": [
            "200 J",
            "400 J",
            "100 J",
            "0 J"
          ],
          "correctIndex": 0,
          "explanation": "Khi chạm đất thế năng ≈ 0, toàn bộ 200 J đã chuyển thành động năng.\n\nKhông có ma sát nên không có hao phí; năng lượng không thể tăng gấp đôi hay biến mất.",
          "hint": "Bảo toàn năng lượng: tổng thế năng + động năng có thay đổi không?"
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-07",
          "prompt": "Một động cơ nhận 100 J điện năng và tạo ra 70 J cơ năng có ích. Hiệu suất của động cơ là bao nhiêu?",
          "options": [
            "100%",
            "70%",
            "30%",
            "170%"
          ],
          "correctIndex": 1,
          "explanation": "H = 70 ÷ 100 × 100% = 70%. 30 J còn lại thành nhiệt và âm thanh.\n\n30% là phần hao phí; hiệu suất không thể đạt hay vượt 100%.",
          "hint": "Hiệu suất = có ích ÷ toàn phần × 100%."
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-08",
          "prompt": "Tàu lượn xuất phát từ đỉnh dốc cao 20 m nhưng chỉ lên được đỉnh thứ hai cao 18 m. Giải thích nào đúng?",
          "options": [
            "Năng lượng đã bị phá hủy",
            "Tàu nặng thêm trên đường đi",
            "Một phần cơ năng đã chuyển thành nhiệt do ma sát và sức cản không khí",
            "Trọng lực mạnh lên khi tàu chạy"
          ],
          "correctIndex": 2,
          "explanation": "Năng lượng vẫn bảo toàn nhưng một phần chuyển thành nhiệt năng (bánh xe, đường ray, không khí) nên tàu không lên lại được 20 m.\n\nNăng lượng không bị phá hủy; trọng lực và khối lượng không đổi trong chuyến đi.",
          "hint": "Sờ vào bánh xe sau khi chạy, em thấy nó thế nào?"
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-09",
          "prompt": "Khi một vệ tinh cũ rơi vào khí quyển và bốc cháy, động năng của nó chủ yếu chuyển thành gì?",
          "options": [
            "Điện năng",
            "Hóa năng",
            "Thế năng hấp dẫn",
            "Nhiệt năng và quang năng"
          ],
          "correctIndex": 3,
          "explanation": "Không khí bị nén mạnh trước vệ tinh, nóng lên hàng nghìn độ: động năng → nhiệt năng, vật nóng sáng → quang năng.\n\nVệ tinh đang rơi xuống nên thế năng giảm chứ không tăng; không có phản ứng tạo hóa năng hay mạch điện.",
          "hint": "Vì sao ta nhìn thấy vệt sáng rực?"
        },
        {
          "id": "w3-fri-s2-energy-forms-pq-10",
          "prompt": "Nếu vận tốc của một vật tăng gấp đôi, động năng của nó thay đổi thế nào?",
          "options": [
            "Giảm một nửa",
            "Tăng gấp 4 lần",
            "Tăng gấp 2 lần",
            "Không đổi"
          ],
          "correctIndex": 1,
          "explanation": "½·m·(2v)² = 4 × ½·m·v², nên động năng tăng 4 lần.\n\nĐộng năng tỉ lệ với v² chứ không tỉ lệ với v.",
          "hint": "Thay v bằng 2v vào ½·m·v²."
        }
      ]
    },
    "session": 2,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 1: Chuyển hóa và bảo toàn năng lượng",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "OpenStax (YouTube)",
        "title": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
        "url": "https://youtu.be/8_TjOq5BNo8",
        "searchQuery": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tàu lượn siêu tốc: thế năng hấp dẫn chuyển thành động năng và ngược lại."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Kết nối tri thức Bài 47 Một số dạng năng lượng",
        "url": null,
        "searchQuery": "KHTN 6 Kết nối tri thức Bài 47 Một số dạng năng lượng",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK: động năng, thế năng hấp dẫn, quang năng, nhiệt năng."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "url": null,
        "searchQuery": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK về chuyển hóa năng lượng trong các thiết bị quen thuộc."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Energy Skate Park: Basics",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/energy-skate-park-basics",
      "verified": true,
      "tasks": [
        "Mở tab Intro, bật biểu đồ cột (Bar Graph).",
        "Thả người trượt từ đỉnh dốc, quan sát cột thế năng và động năng đổi chỗ cho nhau.",
        "Ghi lại: tại đâu động năng lớn nhất, tại đâu thế năng lớn nhất?"
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w3-sat-s2-energy-skate-lab",
    "status": "ready",
    "week": 3,
    "day": "Saturday",
    "weekLabel": "Week 3 · Term 4",
    "date": "2026-10-24",
    "subject": "stem",
    "title": "Virtual Lab: Energy Skate Park",
    "titleVi": "Phòng thí nghiệm ảo: Ván trượt năng lượng",
    "learningIntentions": [],
    "video": {
      "title": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
      "videoUrlEn": "https://youtu.be/8_TjOq5BNo8",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Trong mô phỏng ván trượt, ta nhìn thấy năng lượng 'chảy' qua lại giữa thế năng và động năng. Khi không có ma sát, tổng năng lượng luôn không đổi nên người trượt quay lại đúng độ cao ban đầu. Khi bật ma sát, cột nhiệt năng tăng dần: tổng vẫn không đổi, nhưng phần cơ năng dùng được giảm đi. Đây chính là cách kỹ sư 'nhìn' năng lượng trong mọi hệ thống, kể cả vệ tinh trên quỹ đạo elip.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w3-sat-s2-energy-skate-lab-cc-2",
          "prompt": "Khi bật ma sát, cột tổng năng lượng (Total) giảm dần. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Tổng không đổi; nhiệt năng tăng bù cho phần cơ năng giảm."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w3-sat-s2-energy-skate-lab-cc-1",
          "question": "Tại điểm thấp nhất của đường trượt, dạng năng lượng nào lớn nhất?",
          "answer": "Động năng",
          "insight": "Nối biểu đồ cột với vị trí trên đường trượt."
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-cc-3",
          "question": "Không có ma sát, muốn người trượt vượt qua một đỉnh cao hơn điểm xuất phát thì phải làm gì?",
          "answer": "Thả người trượt từ vị trí cao hơn đỉnh đó, hoặc cho người trượt vận tốc ban đầu (cung cấp thêm năng lượng).",
          "insight": "Kiểm tra hiểu rằng không thể 'tạo thêm' năng lượng từ hư không."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-01",
          "prompt": "Không có ma sát, người trượt dừng lại trong khoảnh khắc ở đâu?",
          "options": [
            "Tại điểm cao nhất mỗi bên dốc",
            "Ở giữa dốc",
            "Không bao giờ dừng",
            "Tại đáy dốc"
          ],
          "correctIndex": 0,
          "explanation": "Tại điểm cao nhất, v = 0 nên động năng = 0; toàn bộ là thế năng.\n\nỞ đáy vận tốc lớn nhất; người trượt có dừng trong khoảnh khắc khi đổi chiều.",
          "hint": "Khi nào động năng bằng 0?"
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-02",
          "prompt": "Khi người trượt đi lên dốc, điều gì xảy ra?",
          "options": [
            "Cả hai cùng giảm",
            "Cả hai cùng tăng",
            "Động năng tăng, thế năng giảm",
            "Động năng giảm, thế năng tăng"
          ],
          "correctIndex": 3,
          "explanation": "Năng lượng chuyển từ động năng sang thế năng.\n\nĐi lên thì chậm lại (động năng giảm) và cao hơn (thế năng tăng); tổng không đổi nên không thể cùng tăng hay cùng giảm.",
          "hint": "Đi lên dốc em nhanh hơn hay chậm hơn?"
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-03",
          "prompt": "Trong mô phỏng, cột nhiệt năng (Thermal) chỉ tăng khi nào?",
          "options": [
            "Khi đổi sang hành tinh khác",
            "Khi tăng khối lượng người trượt",
            "Khi bật lưới đo",
            "Khi bật ma sát"
          ],
          "correctIndex": 3,
          "explanation": "Ma sát giữa ván và đường trượt biến cơ năng thành nhiệt năng.\n\nKhối lượng, hành tinh và lưới đo không tạo ra hao phí nhiệt.",
          "hint": "Xoa hai bàn tay vào nhau, em cảm thấy gì?"
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-04",
          "prompt": "Người trượt 50 kg thả từ độ cao 5 m (g = 10 N/kg, không ma sát). Động năng tại đáy dốc là bao nhiêu?",
          "options": [
            "500 J",
            "25 J",
            "2 500 J",
            "250 J"
          ],
          "correctIndex": 2,
          "explanation": "Wt = 50 × 10 × 5 = 2 500 J → tại đáy Wđ = 2 500 J.\n\n250 J là quên nhân g; 500 J là quên nhân h; 25 J là chỉ nhân m với ½.",
          "hint": "Thế năng ở đỉnh sẽ chuyển hết thành động năng ở đáy."
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-05",
          "prompt": "Cùng người trượt ở câu trước, tại độ cao 2 m thì động năng là bao nhiêu?",
          "options": [
            "500 J",
            "1 000 J",
            "1 500 J",
            "2 500 J"
          ],
          "correctIndex": 2,
          "explanation": "Wt(2 m) = 50 × 10 × 2 = 1 000 J; Wđ = 2 500 − 1 000 = 1 500 J.\n\n1 000 J là thế năng tại 2 m chứ không phải động năng; 2 500 J là tổng năng lượng.",
          "hint": "Động năng = tổng năng lượng − thế năng tại 2 m."
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-06",
          "prompt": "Từ động năng 2 500 J của người trượt 50 kg, tốc độ tại đáy dốc là bao nhiêu?",
          "options": [
            "100 m/s",
            "10 m/s",
            "5 m/s",
            "50 m/s"
          ],
          "correctIndex": 1,
          "explanation": "25 × v² = 2 500 → v² = 100 → v = 10 m/s.\n\n100 là v² chứ chưa phải v; 50 m/s là quên chia đôi; 5 m/s là căn sai.",
          "hint": "½ × 50 × v² = 2 500 → v² = ?"
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-07",
          "prompt": "Chuyển sang Mặt Trăng (trọng lực nhỏ hơn) và thả từ cùng độ cao. Tốc độ ở đáy dốc so với trên Trái Đất?",
          "options": [
            "Nhỏ hơn",
            "Bằng 0",
            "Bằng nhau",
            "Lớn hơn"
          ],
          "correctIndex": 0,
          "explanation": "Wt = m·g·h nhỏ hơn → Wđ ở đáy nhỏ hơn → tốc độ nhỏ hơn.\n\ng nhỏ hơn thì thế năng ban đầu nhỏ hơn, nên động năng ở đáy cũng nhỏ hơn.",
          "hint": "Thế năng m·g·h thay đổi thế nào khi g giảm?"
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-08",
          "prompt": "Tăng khối lượng người trượt gấp đôi, thả cùng độ cao, không ma sát. Tốc độ tại đáy dốc?",
          "options": [
            "Gấp 4 lần",
            "Gấp đôi",
            "Không đổi",
            "Bằng một nửa"
          ],
          "correctIndex": 2,
          "explanation": "g·h = ½·v² → v không phụ thuộc m. Đây cũng là lý do mọi vật rơi như nhau khi không có không khí.\n\nKhối lượng có ở cả hai vế m·g·h = ½·m·v² nên bị triệt tiêu.",
          "hint": "Viết m·g·h = ½·m·v² rồi thử chia hai vế cho m."
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-09",
          "prompt": "Có ma sát, sau nhiều lần đi lại người trượt dừng hẳn ở đáy. Lúc này năng lượng ban đầu chủ yếu ở dạng nào?",
          "options": [
            "Động năng",
            "Thế năng",
            "Đã mất hoàn toàn",
            "Nhiệt năng (cùng một ít âm năng)"
          ],
          "correctIndex": 3,
          "explanation": "Toàn bộ cơ năng đã chuyển thành nhiệt năng của ván, đường trượt và không khí.\n\nNgười trượt ở đáy và đứng yên nên thế năng và động năng ≈ 0; năng lượng không thể mất.",
          "hint": "Nhìn cột Thermal trong biểu đồ."
        },
        {
          "id": "w3-sat-s2-energy-skate-lab-pq-10",
          "prompt": "Một vệ tinh bay trên quỹ đạo elip chạy nhanh nhất ở điểm gần Trái Đất nhất. Vì sao?",
          "options": [
            "Gió Mặt Trời đẩy vệ tinh",
            "Trọng lực biến mất ở điểm đó",
            "Khi xuống thấp, thế năng hấp dẫn chuyển thành động năng",
            "Động cơ tự động bật"
          ],
          "correctIndex": 2,
          "explanation": "Giống ván trượt: xuống thấp → thế năng giảm → động năng tăng → nhanh hơn.\n\nVệ tinh không cần bật động cơ để đổi tốc độ trên quỹ đạo; gió Mặt Trời quá yếu; trọng lực luôn tồn tại.",
          "hint": "Giống người trượt đi xuống dốc."
        }
      ]
    },
    "session": 2,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 1: Chuyển hóa và bảo toàn năng lượng",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "OpenStax (YouTube)",
        "title": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
        "url": "https://youtu.be/8_TjOq5BNo8",
        "searchQuery": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tàu lượn siêu tốc: thế năng hấp dẫn chuyển thành động năng và ngược lại."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "url": null,
        "searchQuery": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK về chuyển hóa năng lượng trong các thiết bị quen thuộc."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Energy Skate Park: Basics",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/energy-skate-park-basics",
      "verified": true,
      "tasks": [
        "Tab Friction: bật Bar Graph và Speed.",
        "Thả người trượt ở độ cao 5 m, tắt ma sát, quan sát 3 chu kỳ.",
        "Bật ma sát, đếm số chu kỳ trước khi người trượt dừng hẳn.",
        "Đổi sang Mặt Trăng (Moon) và so sánh tốc độ ở đáy dốc."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w3-sun-s2-energy-chains",
    "status": "ready",
    "week": 3,
    "day": "Sunday",
    "weekLabel": "Week 3 · Term 4",
    "date": "2026-10-25",
    "subject": "stem",
    "title": "Energy Engineer: Transformation Chains & Efficiency",
    "titleVi": "Kỹ sư năng lượng: Chuỗi chuyển hóa & hiệu suất",
    "learningIntentions": [],
    "video": {
      "title": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Energy is never created or destroyed; it is transformed from one form to another, often through a chain of several devices. In every step some energy ends up in a form we did not want, usually thermal energy spreading into the surroundings. Engineers measure how well a device does its job with efficiency (useful energy out ÷ total energy in × 100%), draw the energy story as a Sankey diagram, and multiply stage efficiencies to judge a whole chain. Then they redesign the chain to waste less.\n\n1. Energy never disappears\nEvery time something moves, glows, heats up or makes a sound, energy is involved. Here is the big rule engineers build everything on: energy cannot be created or destroyed. It can only be transferred from one place to another, or transformed from one form to another. A rolling ball slows down and stops, but its energy has not vanished. It has become thermal energy in the floor and the air.\nKey point: Conservation of energy: the total stays the same, only the form changes.\n\n2. Transformation chains\nEnergy often changes form more than once. We show this as a transformation chain. In a torch, chemical energy stored in the battery becomes electrical energy, and the bulb turns that into light, plus some heat. A coal power station has a longer chain: chemical energy in coal becomes thermal energy in steam, then kinetic energy in a spinning turbine, then electrical energy in the generator. To write a chain, name the energy form at each stage, and the device that does the changing.\nKey point: Write a chain as form → device → form, and always include the waste.\n\n3. Useful or wasted?\nIn every step, some energy ends up in a form we did not want, usually thermal energy that spreads into the surroundings. We call the energy we wanted useful, and the rest wasted. Wasted energy is not destroyed. It is just spread so thinly, as warm air or a warm engine, that we cannot easily use it again. Touch a phone charger after an hour and you can feel the waste.\nKey point: Useful energy out + wasted energy out = total energy in.\n\n4. Efficiency\nEfficiency tells us how good a device is at turning input energy into useful output energy. Efficiency equals useful energy out, divided by total energy in, times one hundred percent. A motor takes in 500 joules of electrical energy and delivers 350 joules of useful kinetic energy. Efficiency is 350 divided by 500, which is 0.7, or 70 percent. The other 150 joules is wasted as heat and sound. Almost every real machine wastes some energy, and an engineer’s job is to waste less.\nKey point: Efficiency (%) = useful energy out ÷ total energy in × 100\n\n5. Reading a Sankey diagram\nA Sankey diagram draws the energy story as arrows. The width of each arrow is proportional to the amount of energy. The arrow coming in is the total energy in. It splits into one arrow that carries on as useful energy, and another that bends away as wasted energy. The widths must add up: the wide arrow in equals useful plus wasted out. If the useful arrow is thin, the device is inefficient.\nKey point: Arrow width = amount of energy. Width in = useful width + wasted width.\n\n6. Chains multiply\nWhen energy passes through several devices, each one wastes a share. To find the overall efficiency, multiply the efficiency of every step. Take a hydroelectric station: the turbine and generator together are 90 percent efficient, and the power lines are 90 percent. Multiply 0.9 by 0.9 and you get 0.81, so only 81 percent of the falling water’s energy reaches the town. Now follow coal all the way to a filament bulb. After the boiler, turbine, generator, power lines and the bulb itself, less than two percent of the energy in the coal becomes light.\nKey point: Overall efficiency = stage 1 × stage 2 × stage 3 × …\n\n7. Engineers fight waste\nEngineers raise efficiency by attacking the waste. Oil on moving parts cuts friction heat. Insulation stops heat escaping from kettles and houses. Streamlined shapes reduce air resistance. LED lamps make far more light from the same electricity. Regenerative braking in electric cars turns kinetic energy back into electrical energy instead of heat in the brakes. Choosing a better energy source matters too: in Aotearoa New Zealand, hydro, geothermal and wind generate a large share of our electricity. Your mission is to measure the waste, then design it down.\nKey point: Find where the energy leaks, then plug the biggest leak first.",
      "glossary": [
        {
          "en": "Energy",
          "vi": "Năng lượng",
          "note": "The ability to make things change or move. Measured in joules (J)."
        },
        {
          "en": "Conservation of energy",
          "vi": "Định luật bảo toàn năng lượng",
          "note": "Energy cannot be created or destroyed, only transferred or transformed."
        },
        {
          "en": "Transformation chain",
          "vi": "Chuỗi chuyển hoá năng lượng",
          "note": "The ordered list of energy forms (and devices) from the source to the final output."
        },
        {
          "en": "Useful energy",
          "vi": "Năng lượng có ích",
          "note": "The energy output we actually wanted from a device."
        },
        {
          "en": "Wasted energy",
          "vi": "Năng lượng hao phí",
          "note": "Energy transformed into forms we did not want, usually heat or sound."
        },
        {
          "en": "Dissipate",
          "vi": "Tản mát",
          "note": "To spread out into the surroundings so it is too thin to use again."
        },
        {
          "en": "Efficiency",
          "vi": "Hiệu suất",
          "note": "Useful energy out ÷ total energy in × 100%."
        },
        {
          "en": "Sankey diagram",
          "vi": "Biểu đồ Sankey",
          "note": "An energy diagram where the width of each arrow is proportional to the amount of energy."
        },
        {
          "en": "Thermal energy",
          "vi": "Nhiệt năng",
          "note": "Energy of the random motion of particles; what we feel as heat."
        },
        {
          "en": "Kinetic energy",
          "vi": "Động năng",
          "note": "Energy of movement."
        },
        {
          "en": "Gravitational potential energy",
          "vi": "Thế năng trọng trường",
          "note": "Energy stored because of height above the ground."
        },
        {
          "en": "Chemical energy",
          "vi": "Hoá năng",
          "note": "Energy stored in fuels, food and batteries."
        },
        {
          "en": "Joule (J) and kilowatt-hour (kWh)",
          "vi": "Jun và kilô-oát giờ",
          "note": "Two units of energy. 1 kWh = 3 600 000 J. A 1 kW device running for 1 hour uses 1 kWh."
        }
      ],
      "descriptionVi": "Mọi thiết bị là một chuỗi chuyển hóa năng lượng. Hiệu suất H = (năng lượng có ích ÷ năng lượng toàn phần) × 100% cho biết bao nhiêu phần trăm năng lượng được dùng đúng mục đích. Trên tàu vũ trụ, mỗi oát điện đều đắt vì phải mang theo tấm pin và pin nặng, và nhiệt hao phí khó thải ra trong chân không. Vì thế kỹ sư hàng không vũ trụ luôn chọn thiết bị hiệu suất cao."
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w3-sun-s2-energy-chains-cc-1",
          "prompt": "Which transformation chain correctly describes a torch (flashlight)?",
          "options": [
            "Electrical → chemical → light",
            "Chemical → electrical → light + heat",
            "Light → electrical → chemical",
            "Kinetic → electrical → light"
          ],
          "correctIndex": 1,
          "explanation": "Students often start the chain at the wrong end (the switch or the bulb) or forget that the bulb also gives off thermal energy. The source is the stored chemical energy in the battery."
        },
        {
          "id": "w3-sun-s2-energy-chains-cc-2",
          "prompt": "A machine is 80% efficient, so the other 20% of the energy disappears. True or false?",
          "options": [
            "True",
            "False"
          ],
          "correctIndex": 1,
          "explanation": "Confuses ‘lost’ with ‘destroyed’. The 20% is transformed into wasted forms such as heat and sound. Total energy out always equals total energy in."
        },
        {
          "id": "w3-sun-s2-energy-chains-cc-3",
          "prompt": "A drone engineer compares two motors. Motor A: 400 J in, 300 J useful. Motor B: 200 J in, 160 J useful. To get the longest battery life, which should she choose?",
          "options": [
            "Motor A, because it gives more useful energy (300 J)",
            "Motor B, because it is 80% efficient and A is only 75%",
            "Either, because both waste about the same amount",
            "Motor A, because it takes in more energy"
          ],
          "correctIndex": 1,
          "explanation": "Tests whether the student compares the ratio (efficiency) instead of the raw useful output. A: 300 ÷ 400 = 75%. B: 160 ÷ 200 = 80%."
        }
      ],
      "flashcards": [
        {
          "id": "w3-sun-s2-energy-chains-fc-1",
          "front": "Efficiency formula?",
          "back": "Useful energy out ÷ total energy in × 100%."
        },
        {
          "id": "w3-sun-s2-energy-chains-fc-2",
          "front": "Where does ‘lost’ energy go?",
          "back": "It is transformed into wasted forms, mostly heat and sound. It is never destroyed."
        },
        {
          "id": "w3-sun-s2-energy-chains-fc-3",
          "front": "Overall efficiency of a chain?",
          "back": "Multiply the efficiency of every stage."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w3-sun-s2-energy-chains-pq-01",
          "prompt": "Which statement best describes the law of conservation of energy?",
          "options": [
            "A. Power stations create new energy from fuel.",
            "B. Friction destroys energy.",
            "C. Energy cannot be created or destroyed, only transformed or transferred.",
            "D. Energy runs out when a machine stops."
          ],
          "correctIndex": 2,
          "explanation": "1. The total amount of energy in a closed system stays constant. 2. Energy can only change form or move somewhere else. 3. So the answer is C.\n\nPower stations transform stored energy; they do not create it. Friction transforms kinetic energy into thermal energy; it does not destroy it. A machine that stops has turned its energy into forms we can’t easily use, not erased it.",
          "hint": "A skateboard rolls to a stop. If its kinetic energy is not destroyed, where could it have gone?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-02",
          "prompt": "Wood burns in a campfire. What is the main energy transformation?",
          "options": [
            "A. Thermal → chemical",
            "B. Chemical → thermal + light",
            "C. Kinetic → thermal",
            "D. Elastic → light"
          ],
          "correctIndex": 1,
          "explanation": "1. Wood stores chemical energy. 2. Burning releases it as thermal energy (heat) and light. 3. So the chain is chemical → thermal + light: B.\n\nA runs the chain backwards. C and D name energy forms that a campfire does not start with: the wood is not moving or stretched.",
          "hint": "What kind of energy is stored in wood before it burns, and what do you feel standing next to the fire?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-03",
          "prompt": "Which formula gives the efficiency of a device?",
          "options": [
            "A. useful energy out ÷ total energy in × 100%",
            "B. total energy in ÷ useful energy out × 100%",
            "C. wasted energy ÷ useful energy out × 100%",
            "D. useful energy out × total energy in"
          ],
          "correctIndex": 0,
          "explanation": "1. Efficiency is a fraction of the input. 2. The part we want is useful energy out; the whole is total energy in. 3. Efficiency = useful out ÷ total in × 100%: A.\n\nB is upside down and would give more than 100%. C compares waste with useful output, which is not a share of the input. D multiplies instead of dividing.",
          "hint": "Efficiency is ‘how much of what went in came out as the thing I wanted?’. Which quantity goes on the bottom of that fraction?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-04",
          "prompt": "A motor takes in 500 J of electrical energy and delivers 350 J of useful kinetic energy. What is its efficiency?",
          "options": [
            "A. 30%",
            "B. 70%",
            "C. 143%",
            "D. 35%"
          ],
          "correctIndex": 1,
          "explanation": "1. Useful out = 350 J, total in = 500 J. 2. Efficiency = 350 ÷ 500 × 100% = 0.70 × 100% = 70%. 3. Answer: B.\n\n30% is the wasted share (150 ÷ 500). 143% comes from dividing the wrong way round (500 ÷ 350); a real machine can never be above 100% efficient. 35% drops a zero from 350.",
          "hint": "Put the useful number on top and the total input on the bottom. Is your answer below 100%?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-05",
          "prompt": "A Sankey diagram for an electric kettle shows 2000 J going in and 1800 J ending up as thermal energy in the water. How much energy is wasted, and how efficient is the kettle?",
          "options": [
            "A. 200 J wasted, 90% efficient",
            "B. 200 J wasted, 10% efficient",
            "C. 1800 J wasted, 90% efficient",
            "D. 3800 J wasted, 10% efficient"
          ],
          "correctIndex": 0,
          "explanation": "1. Wasted = 2000 − 1800 = 200 J. 2. Efficiency = 1800 ÷ 2000 × 100% = 90%. 3. Answer: A.\n\nB swaps the useful and wasted shares. C calls the useful energy ‘wasted’. D adds the numbers together, but useful + wasted must equal the 2000 J input.",
          "hint": "Useful + wasted = total in. If 1800 J is useful, what is left of the 2000 J?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-06",
          "prompt": "In a hydro station, the turbine and generator together are 90% efficient and the power lines are 90% efficient. How much of 1000 J of falling-water energy reaches the town as electrical energy?",
          "options": [
            "A. 900 J",
            "B. 810 J",
            "C. 800 J",
            "D. 1000 J"
          ],
          "correctIndex": 1,
          "explanation": "1. Stage 1: 1000 × 0.90 = 900 J. 2. Stage 2: 900 × 0.90 = 810 J. 3. Overall efficiency 0.9 × 0.9 = 81%, so 810 J. Answer: B.\n\n900 J counts only one stage. 800 J subtracts 10% twice from the original, but the second 10% loss applies to what is left after the first stage. 1000 J ignores the waste entirely.",
          "hint": "After the first stage you have 900 J. The power lines then waste 10% of that 900 J, not of 1000 J."
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-07",
          "prompt": "A 60 W filament lamp (5% efficient) and a 7.5 W LED lamp (40% efficient) both give the same 3 W of light. Each runs for 100 hours. How much more energy does the filament lamp use? (1 kWh = 1 kW running for 1 hour.)",
          "options": [
            "A. 52.5 kWh",
            "B. 5.25 kWh",
            "C. 0.525 kWh",
            "D. 6 kWh"
          ],
          "correctIndex": 1,
          "explanation": "1. Filament: 0.060 kW × 100 h = 6.0 kWh. 2. LED: 0.0075 kW × 100 h = 0.75 kWh. 3. Difference: 6.0 − 0.75 = 5.25 kWh. Answer: B. Check: 5% of 60 W = 3 W and 40% of 7.5 W = 3 W, so the light is equal.\n\n52.5 and 0.525 are decimal-place slips from converting watts to kilowatts. 6 kWh is only the filament lamp’s total, without subtracting the LED’s 0.75 kWh.",
          "hint": "Convert watts to kilowatts first (divide by 1000), then multiply by hours for each lamp, then subtract."
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-08",
          "prompt": "A ball dropped from 1.00 m rebounds to 0.64 m. Treating gravitational potential energy as the useful output of the bounce, what is the efficiency and where did the rest of the energy go?",
          "options": [
            "A. 64%; the rest stays stored in the ball for ever",
            "B. 64%; the rest became thermal energy and sound (and a little heat in the air)",
            "C. 36%; the rest was destroyed on impact",
            "D. 80%; the rest became kinetic energy"
          ],
          "correctIndex": 1,
          "explanation": "1. GPE ∝ height, so useful ÷ total = 0.64 ÷ 1.00 = 64%. 2. The other 36% is wasted. 3. It becomes thermal energy in the ball and floor, plus sound. Answer: B.\n\nA ball that has stopped deforming stores nothing extra. Energy is never destroyed (C). 80% is the square root of 0.64, which is the speed ratio, not the energy ratio (D).",
          "hint": "Gravitational potential energy is proportional to height. If the height drops to 64% of the start, what happens to the energy?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-09",
          "prompt": "A petrol car turns about 25% of its fuel’s energy into motion. An electric car’s chain after the power station is: power lines 92%, charger and battery 90%, motor 90%. The power station is 90% efficient if hydro, or 35% if coal. Which statement do these numbers support?",
          "options": [
            "A. Hydro-powered: about 67% overall; coal-powered: about 26%. The energy source matters a lot.",
            "B. Both are about 90% because the motor is 90% efficient.",
            "C. Both are about 67% because the car is the same.",
            "D. Hydro-powered: about 26%; coal-powered: about 67%."
          ],
          "correctIndex": 0,
          "explanation": "1. Hydro: 0.90 × 0.92 × 0.90 × 0.90 = 0.67, about 67%. 2. Coal: 0.35 × 0.92 × 0.90 × 0.90 = 0.26, about 26%. 3. A coal-charged electric car is only about as efficient overall as a petrol car (25%), while a hydro-charged one is far better. Answer: A.\n\nB and C ignore that every stage in the chain wastes energy, including the power station. D swaps the two power stations.",
          "hint": "Multiply every stage from the energy source to the wheels. Which stage is different between the two cars?"
        },
        {
          "id": "w3-sun-s2-energy-chains-pq-10",
          "prompt": "A pendulum swings a little lower on each swing until it stops. Which statement is correct?",
          "options": [
            "A. The total energy decreases because energy is destroyed by air resistance.",
            "B. Gravitational potential + kinetic energy decreases, but the total including thermal energy in the air and pivot stays constant.",
            "C. The total energy increases because heat is added.",
            "D. The kinetic energy at the bottom of the swing gets bigger each swing."
          ],
          "correctIndex": 1,
          "explanation": "1. Each swing, a little energy is transformed into thermal energy in the air and pivot. 2. So GPE + KE shrinks. 3. But GPE + KE + thermal stays equal to the starting energy. Answer: B.\n\nEnergy is never destroyed (A) or created (C). If the swing gets lower, the kinetic energy at the bottom gets smaller, not bigger (D).",
          "hint": "Open the pendulum simulator and raise the friction. Watch the red area at the bottom of the graph. What happens to the total height of the stack?"
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 1: Chuyển hóa và bảo toàn năng lượng",
    "yearLevel": 8,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "links": [
      { "label": "Open the simulators and quiz", "href": "/sims/energy-engineer.html" }
    ],
    "media": [
      {
        "language": "en",
        "platform": "OpenStax (YouTube)",
        "title": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
        "url": "https://youtu.be/8_TjOq5BNo8",
        "searchQuery": "OpenStax Physics Concept Trailer – Potential and Kinetic Energy",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tàu lượn siêu tốc: thế năng hấp dẫn chuyển thành động năng và ngược lại."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "url": null,
        "searchQuery": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK về chuyển hóa năng lượng trong các thiết bị quen thuộc."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Energy Forms and Changes",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/energy-forms-and-changes",
      "verified": true,
      "tasks": [
        "Mở tab Systems, bật Energy Symbols.",
        "Ghép vòi nước → máy phát → bóng đèn; ghi chuỗi chuyển hóa.",
        "Thay bằng Mặt Trời → pin mặt trời → bóng đèn; thêm mây và quan sát.",
        "So sánh số 'khối năng lượng' tới bóng đèn với số khối bị tỏa nhiệt."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w4-fri-s2-thrust-newton3",
    "status": "ready",
    "week": 4,
    "day": "Friday",
    "weekLabel": "Week 4 · Term 4",
    "date": "2026-10-30",
    "subject": "stem",
    "title": "Rocket Thrust & Newton's Third Law",
    "titleVi": "Lực đẩy tên lửa & định luật III Newton",
    "learningIntentions": [],
    "video": {
      "title": "Newton's third law (Khan Academy)",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0,
      "externalUrl": "https://www.khanacademy.org/science/cambridge-o-level-physics-cie/x0e04e0cb682fb793:forces/x0e04e0cb682fb793:action-and-reaction-force/v/newtons-third-law"
    },
    "requireResources": true,
    "externalResources": [
      { "label": "Read: Forces and Newton's third law (Khan Academy)", "url": "https://www.khanacademy.org/science/cambridge-o-level-physics-cie/x0e04e0cb682fb793:forces/x0e04e0cb682fb793:action-and-reaction-force/a/forces-and-newtons-third-law" },
      { "label": "Read: Newton's third law and rockets (NASA)", "url": "https://www.grc.nasa.gov/www/k-12/BGP/newton3.html" },
      { "label": "Try: Rocket Research 101, thrust (NASA)", "url": "https://www.grc.nasa.gov/WWW/k-12/VirtualAero/BottleRocket/journey101thrust.htm" },
      { "label": "Explore: Investigating rockets (Science Learning Hub NZ)", "url": "https://www.sciencelearn.org.nz/resources/385-investigating-rockets-introduction" },
      { "label": "Make: Action-Reaction balloon rocket (TeachEngineering)", "url": "https://www.teachengineering.org/activities/cub_mechanics_lesson04_activity2" },
    ],
    "visualModel": {
      "description": "Tên lửa phụt khí nóng ra phía sau với tốc độ rất lớn; theo định luật III Newton, khí đẩy ngược tên lửa về phía trước. Vì vậy tên lửa bay được cả trong chân không, nó không cần không khí để 'đẩy vào'. Muốn cất cánh, lực đẩy phải lớn hơn trọng lượng P = m·g. Các tên lửa lớn như Ariane 6 (ESA) và SLS (NASA) gắn thêm tầng đẩy phụ để có đủ lực đẩy lúc nặng nhất, và bỏ dần các tầng đã hết nhiên liệu để nhẹ hơn.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w4-fri-s2-thrust-newton3-cc-2",
          "prompt": "Tên lửa cần có không khí để đẩy vào thì mới bay được. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Lực đẩy đến từ khí phụt ra, không phải từ môi trường xung quanh."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w4-fri-s2-thrust-newton3-cc-1",
          "question": "Vì sao tên lửa vẫn tăng tốc được trong chân không?",
          "answer": "Khí phụt ra sau tạo phản lực đẩy tên lửa về trước (định luật III Newton); không cần không khí để đẩy vào.",
          "insight": "Sửa quan niệm sai 'tên lửa đẩy vào không khí'."
        },
        {
          "id": "w4-fri-s2-thrust-newton3-cc-3",
          "question": "Một tên lửa có lực đẩy 30 000 N và trọng lượng 32 000 N. Nó có cất cánh được không? Kỹ sư nên làm gì?",
          "answer": "Không, vì lực đẩy nhỏ hơn trọng lượng. Cần tăng lực đẩy (thêm tầng đẩy phụ) hoặc giảm khối lượng.",
          "insight": "So sánh hai lực ngược chiều để đưa ra quyết định thiết kế."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w4-fri-s2-thrust-newton3-pq-01",
          "prompt": "Định luật III Newton phát biểu điều gì?",
          "options": [
            "Lực bằng khối lượng nhân gia tốc",
            "Vật giữ nguyên trạng thái nếu không có lực tác dụng",
            "Mỗi lực tác dụng đều có một phản lực cùng độ lớn, ngược chiều",
            "Mọi vật hút nhau bằng lực hấp dẫn"
          ],
          "correctIndex": 2,
          "explanation": "Tác dụng và phản tác dụng luôn đi thành cặp, cùng độ lớn, ngược chiều.\n\nCác phương án kia lần lượt là định luật II, định luật I và định luật vạn vật hấp dẫn.",
          "hint": "Khi em đẩy tường, tường làm gì với em?"
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-02",
          "prompt": "Một quả bóng bay đang xì hơi sẽ lao về hướng nào?",
          "options": [
            "Cùng chiều với luồng khí thoát ra",
            "Đứng yên tại chỗ",
            "Ngược chiều với luồng khí thoát ra",
            "Rơi thẳng xuống đất"
          ],
          "correctIndex": 2,
          "explanation": "Khí đi ra sau → bóng bay về trước (định luật III).\n\nKhí bị đẩy ra một phía thì bóng bị đẩy theo phía ngược lại.",
          "hint": "Đây chính là 'tên lửa mini'."
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-03",
          "prompt": "Lực nào kéo tên lửa về phía mặt đất?",
          "options": [
            "Lực ma sát của nước",
            "Trọng lực",
            "Lực đẩy",
            "Lực từ"
          ],
          "correctIndex": 1,
          "explanation": "Trái Đất hút tên lửa bằng trọng lực; độ lớn là trọng lượng P = m·g.\n\nLực đẩy hướng lên; lực từ và ma sát nước không phải lực chính khi phóng.",
          "hint": "Lực làm quả táo rơi."
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-04",
          "prompt": "Một tên lửa có khối lượng 2000 kg (g = 10 N/kg). Trọng lượng của nó là bao nhiêu?",
          "options": [
            "20 000 N",
            "200 000 N",
            "2 000 N",
            "200 N"
          ],
          "correctIndex": 0,
          "explanation": "P = 2000 × 10 = 20 000 N.\n\n2 000 N là quên nhân g; 200 N là chia cho 10; 200 000 N là nhân thêm 10.",
          "hint": "P = m × g."
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-05",
          "prompt": "Tên lửa ở câu trước có lực đẩy 26 000 N. Hợp lực hướng lên là bao nhiêu?",
          "options": [
            "20 000 N",
            "26 000 N",
            "6 000 N",
            "46 000 N"
          ],
          "correctIndex": 2,
          "explanation": "26 000 − 20 000 = 6 000 N hướng lên.\n\n46 000 N là cộng hai lực ngược chiều; 26 000 N bỏ quên trọng lượng.",
          "hint": "Hai lực ngược chiều thì trừ cho nhau."
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-06",
          "prompt": "Với hợp lực 6 000 N và khối lượng 2000 kg, gia tốc của tên lửa là bao nhiêu (a = F ÷ m)?",
          "options": [
            "13 m/s²",
            "30 m/s²",
            "0,3 m/s²",
            "3 m/s²"
          ],
          "correctIndex": 3,
          "explanation": "a = 6 000 ÷ 2000 = 3 m/s².\n\n13 là dùng lực đẩy thay hợp lực; 0,3 và 30 là đặt sai dấu phẩy.",
          "hint": "Chia hợp lực cho khối lượng."
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-07",
          "prompt": "Vì sao SLS và Ariane 6 gắn tên lửa đẩy phụ (booster) ở hai bên?",
          "options": [
            "Để trang trí",
            "Tăng tổng lực đẩy lúc cất cánh, khi tên lửa nặng nhất",
            "Để lái hướng bay",
            "Để giảm trọng lượng"
          ],
          "correctIndex": 1,
          "explanation": "Khi cất cánh tên lửa nặng nhất nên cần nhiều lực đẩy nhất; booster cung cấp phần lực đẩy thêm rồi tách ra.\n\nBooster làm tên lửa nặng hơn chứ không nhẹ hơn; lái hướng do động cơ chính đảm nhiệm.",
          "hint": "Lúc nào tên lửa chứa nhiều nhiên liệu nhất?"
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-08",
          "prompt": "Lực đẩy giữ nguyên trong khi nhiên liệu cháy dần. Gia tốc của tên lửa sẽ thế nào?",
          "options": [
            "Không đổi",
            "Tăng dần, vì khối lượng giảm",
            "Bằng 0",
            "Giảm dần"
          ],
          "correctIndex": 1,
          "explanation": "Khối lượng giảm → trọng lượng giảm → hợp lực tăng, và chia cho khối lượng nhỏ hơn → gia tốc tăng.\n\nKhối lượng giảm mà hợp lực tăng (trọng lượng giảm) nên gia tốc không thể giảm.",
          "hint": "a = F ÷ m. Khi m giảm thì a ...?"
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-09",
          "prompt": "Vì sao tên lửa tách bỏ các tầng đã hết nhiên liệu?",
          "options": [
            "Để trọng lực biến mất",
            "Để các tầng đó trở thành vệ tinh",
            "Vì luật pháp yêu cầu",
            "Bỏ khối lượng thừa để cùng lực đẩy tạo gia tốc lớn hơn, tiết kiệm nhiên liệu"
          ],
          "correctIndex": 3,
          "explanation": "Tầng rỗng chỉ là 'hành lý' nặng; bỏ đi giúp phần còn lại tăng tốc hiệu quả hơn.\n\nTầng bỏ đi thường rơi xuống biển hoặc cháy trong khí quyển; trọng lực không biến mất.",
          "hint": "Chạy với ba lô rỗng có ích gì không?"
        },
        {
          "id": "w4-fri-s2-thrust-newton3-pq-10",
          "prompt": "Hai tên lửa cùng lực đẩy 50 000 N. Tên lửa X nặng 2 500 kg, tên lửa Y nặng 6 000 kg (g = 10 N/kg). Tên lửa nào cất cánh được?",
          "options": [
            "Chỉ Y",
            "Không tên lửa nào",
            "Chỉ X",
            "Cả hai"
          ],
          "correctIndex": 2,
          "explanation": "X: P = 25 000 N < 50 000 N → cất cánh. Y: P = 60 000 N > 50 000 N → không cất cánh.\n\nY có trọng lượng 60 000 N, lớn hơn lực đẩy nên không cất cánh.",
          "hint": "Tính trọng lượng từng tên lửa rồi so với 50 000 N."
        }
      ]
    },
    "session": 2,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 1: Lực đẩy và Quỹ đạo cơ bản",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NASA",
        "title": "NASA STEMonstrations Newton's Third Law of Motion",
        "url": null,
        "searchQuery": "NASA STEMonstrations Newton's Third Law of Motion",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Phi hành gia minh họa lực và phản lực trong môi trường vi trọng lực."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Tên lửa hoạt động như thế nào định luật 3 Newton",
        "url": null,
        "searchQuery": "Tên lửa hoạt động như thế nào định luật 3 Newton",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về lực đẩy tên lửa."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Forces and Motion: Basics",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/forces-and-motion-basics",
      "verified": true,
      "tasks": [
        "Tab Net Force: kéo hai đội với lực bằng nhau → hợp lực bằng 0.",
        "Tăng lực một bên → vật tăng tốc về phía đó.",
        "Liên hệ: lực đẩy tên lửa là đội kéo lên, trọng lượng là đội kéo xuống."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w4-sat-s2-orbit-lab",
    "status": "ready",
    "week": 4,
    "day": "Saturday",
    "weekLabel": "Week 4 · Term 4",
    "date": "2026-10-31",
    "subject": "stem",
    "title": "Virtual Lab: Gravity & Orbits",
    "titleVi": "Phòng thí nghiệm ảo: Trọng lực & quỹ đạo",
    "learningIntentions": [],
    "video": {
      "title": "Why Don't Satellites Fall out of the Sky?",
      "videoUrlEn": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Một vật ở trên quỹ đạo thực ra đang rơi liên tục về phía Trái Đất, nhưng nó bay ngang đủ nhanh nên mặt đất cong 'tránh' khỏi nó (thí nghiệm khẩu pháo của Newton). Trạm ISS ở độ cao khoảng 400 km phải bay khoảng 7,7 km/s và hết một vòng trong khoảng 90 phút. Vệ tinh địa tĩnh ở khoảng 35 800 km bay chậm hơn, mỗi vòng mất khoảng 24 giờ nên luôn ở trên cùng một vùng. Nếu không có trọng lực, vật sẽ bay thẳng ra xa.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w4-sat-s2-orbit-lab-cc-2",
          "prompt": "Ở độ cao của ISS không có trọng lực. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Trọng lực ở đó vẫn khoảng 90% so với mặt đất; phi hành gia lơ lửng vì đang rơi tự do."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w4-sat-s2-orbit-lab-cc-1",
          "question": "Nếu đột nhiên 'tắt' trọng lực, vệ tinh sẽ chuyển động thế nào?",
          "answer": "Bay thẳng theo hướng đang chuyển động (tiếp tuyến với quỹ đạo) và rời quỹ đạo.",
          "insight": "Hiểu trọng lực là lực hướng tâm giữ quỹ đạo."
        },
        {
          "id": "w4-sat-s2-orbit-lab-cc-3",
          "question": "Trong mô phỏng, hành tinh rơi vào Mặt Trời. Em điều chỉnh gì để nó bay trên quỹ đạo?",
          "answer": "Tăng vận tốc ngang (tiếp tuyến) của hành tinh.",
          "insight": "Liên hệ khẩu pháo Newton với thao tác mô phỏng."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w4-sat-s2-orbit-lab-pq-01",
          "prompt": "Lực nào giữ Mặt Trăng quay quanh Trái Đất?",
          "options": [
            "Lực ma sát",
            "Lực hấp dẫn (trọng lực)",
            "Lực từ",
            "Gió Mặt Trời"
          ],
          "correctIndex": 1,
          "explanation": "Lực hấp dẫn giữa Trái Đất và Mặt Trăng đóng vai trò lực hướng tâm.\n\nKhông có ma sát trong chân không; lực từ và gió Mặt Trời không giữ được Mặt Trăng.",
          "hint": "Lực làm mọi vật rơi xuống đất."
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-02",
          "prompt": "Trong thí nghiệm khẩu pháo của Newton, viên đạn bắn càng nhanh thì sao?",
          "options": [
            "Rơi ở cùng một chỗ",
            "Bay thẳng đứng lên trời",
            "Rơi càng gần",
            "Rơi càng xa; nếu đủ nhanh, nó bay vòng quanh Trái Đất"
          ],
          "correctIndex": 3,
          "explanation": "Khi tốc độ đủ lớn, đường rơi cong bằng độ cong Trái Đất → viên đạn ở trên quỹ đạo.\n\nBắn ngang nhanh hơn thì đi xa hơn trước khi chạm đất.",
          "hint": "Tưởng tượng mặt đất cong đi kịp với đường rơi."
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-03",
          "prompt": "Trạm vũ trụ ISS bay ở quỹ đạo nào?",
          "options": [
            "Quỹ đạo Mặt Trăng",
            "Quỹ đạo địa tĩnh (GEO)",
            "Quỹ đạo thấp (LEO), khoảng 400 km",
            "Quỹ đạo Sao Hỏa"
          ],
          "correctIndex": 2,
          "explanation": "ISS ở LEO, khoảng 400 km trên mặt đất.\n\nGEO cao khoảng 35 800 km; ISS không bay quanh Mặt Trăng hay Sao Hỏa.",
          "hint": "LEO là viết tắt của Low Earth Orbit."
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-04",
          "prompt": "ISS bay hết một vòng trong khoảng 90 phút. Một ngày (24 giờ) nó bay được khoảng bao nhiêu vòng?",
          "options": [
            "90 vòng",
            "16 vòng",
            "8 vòng",
            "24 vòng"
          ],
          "correctIndex": 1,
          "explanation": "24 × 60 = 1 440 phút; 1 440 ÷ 90 = 16 vòng.\n\n24 là số giờ; 90 là số phút mỗi vòng; 8 là chia nhầm.",
          "hint": "Đổi 24 giờ ra phút rồi chia cho 90."
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-05",
          "prompt": "Vệ tinh địa tĩnh (GEO) có chu kỳ quay bao lâu?",
          "options": [
            "1 tháng",
            "12 giờ",
            "Khoảng 24 giờ, bằng thời gian Trái Đất tự quay",
            "90 phút"
          ],
          "correctIndex": 2,
          "explanation": "Quay cùng nhịp với Trái Đất (khoảng 24 giờ) nên nhìn từ mặt đất nó như đứng yên.\n\n90 phút là của LEO; 1 tháng là chu kỳ Mặt Trăng.",
          "hint": "'Địa tĩnh' nghĩa là đứng yên so với mặt đất."
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-06",
          "prompt": "Vì sao vệ tinh thời tiết địa tĩnh rất hữu ích?",
          "options": [
            "Luôn ở trên cùng một vùng nên quan sát liên tục",
            "Bay gần mặt đất nhất",
            "Không cần pin",
            "Bay nhanh nhất"
          ],
          "correctIndex": 0,
          "explanation": "Nhìn liên tục một vùng giúp theo dõi mây và bão theo thời gian thực.\n\nGEO ở rất cao và bay chậm; vẫn cần pin mặt trời.",
          "hint": "Muốn theo dõi một cơn bão từng phút thì cần gì?"
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-07",
          "prompt": "Trong mô phỏng, tăng khối lượng Mặt Trời gấp đôi nhưng giữ vận tốc hành tinh. Điều gì xảy ra?",
          "options": [
            "Hành tinh bay ra xa",
            "Quỹ đạo không đổi",
            "Lực hút mạnh hơn, quỹ đạo cong hơn và hành tinh bị kéo vào gần hơn",
            "Lực hút yếu hơn"
          ],
          "correctIndex": 2,
          "explanation": "Lực hút tăng mà vận tốc giữ nguyên → hành tinh bị kéo vào gần hơn.\n\nKhối lượng lớn hơn thì lực hấp dẫn lớn hơn, không thể yếu đi.",
          "hint": "Lực hấp dẫn phụ thuộc vào khối lượng thế nào?"
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-08",
          "prompt": "So với vệ tinh ở quỹ đạo cao, vệ tinh ở quỹ đạo thấp hơn phải bay thế nào?",
          "options": [
            "Nhanh hơn",
            "Chậm hơn",
            "Đứng yên",
            "Bằng tốc độ"
          ],
          "correctIndex": 0,
          "explanation": "Gần hơn → lực hút mạnh hơn → cần vận tốc ngang lớn hơn để giữ quỹ đạo.\n\nGần Trái Đất trọng lực mạnh hơn nên cần tốc độ lớn hơn để không rơi xuống.",
          "hint": "So sánh ISS (90 phút/vòng) với GEO (24 giờ/vòng)."
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-09",
          "prompt": "Phi hành gia 'lơ lửng' trong ISS vì sao?",
          "options": [
            "Không có trọng lực ở đó",
            "Họ và trạm cùng rơi tự do quanh Trái Đất",
            "Không khí trong trạm nâng họ lên",
            "Từ trường đẩy họ lên"
          ],
          "correctIndex": 1,
          "explanation": "Mọi vật trong trạm cùng rơi với cùng gia tốc nên không đè lên sàn → cảm giác không trọng lượng.\n\nTrọng lực vẫn khoảng 90% so với mặt đất; không khí và từ trường không tạo ra hiện tượng này.",
          "hint": "Khi thang máy rơi tự do, người trong đó cảm thấy thế nào?"
        },
        {
          "id": "w4-sat-s2-orbit-lab-pq-10",
          "prompt": "ISS bay khoảng 7,7 km/s. Nó mất bao lâu để đi được 770 km?",
          "options": [
            "1 000 giây",
            "100 giây",
            "10 giây",
            "77 giây"
          ],
          "correctIndex": 1,
          "explanation": "770 ÷ 7,7 = 100 s, chưa đến 2 phút.\n\n10 và 1 000 giây là đặt sai dấu phẩy; 77 là chia nhầm.",
          "hint": "Thời gian = quãng đường ÷ vận tốc."
        }
      ]
    },
    "session": 2,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 1: Lực đẩy và Quỹ đạo cơ bản",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NOAA SciJinks (YouTube)",
        "title": "Why Don't Satellites Fall out of the Sky?",
        "url": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
        "searchQuery": "Why Don't Satellites Fall out of the Sky?",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Động lượng từ tên lửa + lực hút Trái Đất = quỹ đạo; vệ tinh thấp phải bay nhanh hơn."
      },
      {
        "language": "en",
        "platform": "NASA eClips",
        "title": "Real World: Centripetal Force",
        "url": "https://nasaeclips.arc.nasa.gov/videosingular/realworld/real-world-centripetal-force",
        "searchQuery": "Real World: Centripetal Force",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Phi hành gia trên ISS giải thích lực hướng tâm giữ trạm trên quỹ đạo."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Gravity and Orbits",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/gravity-and-orbits",
      "verified": true,
      "tasks": [
        "Tab Model: chọn Sun + Earth, bật Path và Velocity.",
        "Tắt Gravity khi Trái Đất đang chạy: quan sát hướng bay.",
        "Bật lại, giảm vận tốc ban đầu của Trái Đất: chuyện gì xảy ra?",
        "Tăng khối lượng Mặt Trời gấp đôi và so sánh quỹ đạo."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w4-sun-s2-launch-mission",
    "status": "ready",
    "week": 4,
    "day": "Sunday",
    "weekLabel": "Week 4 · Term 4",
    "date": "2026-11-01",
    "subject": "stem",
    "title": "Hands-on Engineer: Launching a Satellite into Orbit",
    "titleVi": "Kỹ sư thực chiến: Phóng vệ tinh lên quỹ đạo",
    "learningIntentions": [],
    "video": {
      "title": "Why Don't Satellites Fall out of the Sky?",
      "videoUrlEn": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Tên lửa bay thẳng lên để nhanh chóng thoát khỏi lớp khí quyển dày, rồi nghiêng dần sang ngang để có vận tốc ngang cần cho quỹ đạo. Phóng về phía đông từ gần xích đạo giúp tận dụng tốc độ tự quay của Trái Đất (khoảng 1 670 km/h tại xích đạo), vì thế ESA phóng Ariane từ Kourou ở Guiana thuộc Pháp. Ở quỹ đạo thấp vẫn còn chút khí quyển mỏng gây lực cản, nên ISS phải bật động cơ nâng quỹ đạo định kỳ. Kỹ sư chọn quỹ đạo theo nhiệm vụ: GEO cho viễn thông, quỹ đạo cực cho chụp ảnh toàn cầu.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w4-sun-s2-launch-mission-cc-2",
          "prompt": "Tên lửa bay thẳng đứng suốt hành trình cho tới khi vào quỹ đạo. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Quỹ đạo cần vận tốc ngang; tên lửa nghiêng dần sau khi cất cánh."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w4-sun-s2-launch-mission-cc-1",
          "question": "Vì sao ESA phóng tên lửa Ariane từ Kourou, gần xích đạo?",
          "answer": "Để tận dụng tốc độ tự quay lớn nhất của Trái Đất ở xích đạo, tiết kiệm nhiên liệu.",
          "insight": "Kết nối chuyển động quay của Trái Đất với vận tốc quỹ đạo."
        },
        {
          "id": "w4-sun-s2-launch-mission-cc-3",
          "question": "Độ cao quỹ đạo của ISS giảm dần mỗi tháng. Kỹ sư điều khiển phải làm gì?",
          "answer": "Bật động cơ đẩy để nâng quỹ đạo (reboost), bù cho lực cản của khí quyển mỏng.",
          "insight": "Áp dụng hiểu biết về lực cản vào vận hành thực tế."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w4-sun-s2-launch-mission-pq-01",
          "prompt": "Khí quyển dày đặc nhất ở đâu?",
          "options": [
            "Ở độ cao 36 000 km",
            "Gần mặt đất",
            "Ở độ cao 400 km",
            "Gần Mặt Trăng"
          ],
          "correctIndex": 1,
          "explanation": "Không khí đặc nhất ở sát mặt đất và loãng dần theo độ cao.\n\nCàng lên cao không khí càng loãng.",
          "hint": "Leo núi cao, người ta thường thấy khó thở. Vì sao?"
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-02",
          "prompt": "Phóng tên lửa về hướng nào để tận dụng chuyển động tự quay của Trái Đất?",
          "options": [
            "Hướng nam",
            "Hướng bắc",
            "Hướng tây",
            "Hướng đông"
          ],
          "correctIndex": 3,
          "explanation": "Trái Đất quay về phía đông nên phóng về đông được 'tặng' thêm vận tốc.\n\nTrái Đất quay từ tây sang đông; phóng về tây phải chống lại chuyển động này.",
          "hint": "Mặt Trời mọc ở hướng nào?"
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-03",
          "prompt": "Sau khi cất cánh, tên lửa nghiêng dần sang ngang để làm gì?",
          "options": [
            "Tránh mây",
            "Tăng vận tốc ngang để vào quỹ đạo",
            "Giảm tiếng ồn",
            "Chụp ảnh mặt đất"
          ],
          "correctIndex": 1,
          "explanation": "Quỹ đạo cần vận tốc ngang rất lớn, không chỉ độ cao.\n\nMây và tiếng ồn không quyết định đường bay; tên lửa không bay để chụp ảnh.",
          "hint": "Nhớ lại khẩu pháo Newton: cần bắn theo hướng nào?"
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-04",
          "prompt": "Tốc độ tự quay tại xích đạo khoảng 1 670 km/h. Phóng về phía đông từ xích đạo, tên lửa được 'tặng' thêm khoảng bao nhiêu?",
          "options": [
            "Khoảng 28 000 km/h",
            "Khoảng 1 670 km/h",
            "0 km/h",
            "Khoảng 167 km/h"
          ],
          "correctIndex": 1,
          "explanation": "Trước khi cất cánh, tên lửa đã chuyển động cùng mặt đất với khoảng 1 670 km/h về phía đông.\n\n28 000 km/h là tốc độ cần cho quỹ đạo; 167 là đặt sai dấu phẩy.",
          "hint": "Tên lửa đứng trên bệ phóng đã chuyển động cùng mặt đất."
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-05",
          "prompt": "Cần khoảng 28 000 km/h để vào quỹ đạo thấp và đã được tặng 1 670 km/h. Tên lửa phải tự tạo thêm bao nhiêu (bỏ qua hao hụt)?",
          "options": [
            "26 330 km/h",
            "29 670 km/h",
            "28 000 km/h",
            "1 670 km/h"
          ],
          "correctIndex": 0,
          "explanation": "28 000 − 1 670 = 26 330 km/h.\n\n29 670 là cộng thay vì trừ; 28 000 là bỏ quên phần được tặng.",
          "hint": "Phần còn thiếu = cần có − đã có."
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-06",
          "prompt": "Giả sử ISS mất khoảng 2 km độ cao mỗi tháng do lực cản. Nếu không nâng quỹ đạo trong 6 tháng, nó mất bao nhiêu?",
          "options": [
            "12 km",
            "2 km",
            "8 km",
            "3 km"
          ],
          "correctIndex": 0,
          "explanation": "2 × 6 = 12 km.\n\n3 km là chia thay vì nhân; 8 km là cộng 6 + 2.",
          "hint": "Nhân mức mất mỗi tháng với số tháng."
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-07",
          "prompt": "Vệ tinh viễn thông muốn luôn ở cùng một vị trí trên bầu trời nên chọn quỹ đạo nào?",
          "options": [
            "Quỹ đạo cực",
            "Quỹ đạo địa tĩnh (GEO)",
            "Quỹ đạo thấp (LEO)",
            "Rơi tự do"
          ],
          "correctIndex": 1,
          "explanation": "GEO quay cùng nhịp Trái Đất nên đứng yên so với chảo ăng-ten.\n\nLEO và quỹ đạo cực bay ngang qua bầu trời rất nhanh.",
          "hint": "Chảo thu truyền hình nhà em có phải xoay theo vệ tinh không?"
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-08",
          "prompt": "Vệ tinh cần chụp ảnh toàn bộ bề mặt Trái Đất nên chọn quỹ đạo nào?",
          "options": [
            "Không cần quỹ đạo",
            "Quỹ đạo quanh Mặt Trăng",
            "Quỹ đạo cực, đi qua hai cực trong khi Trái Đất quay bên dưới",
            "GEO trên xích đạo"
          ],
          "correctIndex": 2,
          "explanation": "Mỗi vòng, Trái Đất đã quay đi một chút nên vệ tinh lần lượt quét qua mọi vùng.\n\nGEO chỉ nhìn một mặt và kém ở vùng cực; quỹ đạo Mặt Trăng quá xa.",
          "hint": "Nếu vệ tinh bay theo chiều Bắc–Nam còn Trái Đất quay Tây–Đông thì sao?"
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-09",
          "prompt": "Vì sao vệ tinh ở GEO hầu như không cần nâng quỹ đạo vì lực cản?",
          "options": [
            "Vì trọng lực bằng 0 ở đó",
            "Vì nó có pin mặt trời",
            "Ở độ cao đó hầu như không còn khí quyển",
            "Vì nó nặng hơn"
          ],
          "correctIndex": 2,
          "explanation": "Lực cản do va chạm với phân tử khí; ở 35 800 km gần như không còn phân tử khí.\n\nKhối lượng và pin không liên quan đến lực cản; trọng lực ở GEO nhỏ hơn nhưng không bằng 0.",
          "hint": "Lực cản đến từ đâu?"
        },
        {
          "id": "w4-sun-s2-launch-mission-pq-10",
          "prompt": "Một vệ tinh 1 000 kg cần vận tốc 7 000 m/s. Động năng của nó là bao nhiêu?",
          "options": [
            "7 × 10⁶ J",
            "3,5 × 10⁶ J",
            "4,9 × 10¹⁰ J",
            "2,45 × 10¹⁰ J"
          ],
          "correctIndex": 3,
          "explanation": "½ × 1 000 × 7 000² = 500 × 49 000 000 = 24 500 000 000 J = 2,45 × 10¹⁰ J.\n\n4,9 × 10¹⁰ là quên nhân ½; 3,5 × 10⁶ là quên bình phương; 7 × 10⁶ là chỉ nhân m × v.",
          "hint": "Tính v² = 7 000² trước."
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 1: Lực đẩy và Quỹ đạo cơ bản",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NOAA SciJinks (YouTube)",
        "title": "Why Don't Satellites Fall out of the Sky?",
        "url": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
        "searchQuery": "Why Don't Satellites Fall out of the Sky?",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Động lượng từ tên lửa + lực hút Trái Đất = quỹ đạo; vệ tinh thấp phải bay nhanh hơn."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Tên lửa hoạt động như thế nào định luật 3 Newton",
        "url": null,
        "searchQuery": "Tên lửa hoạt động như thế nào định luật 3 Newton",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về lực đẩy tên lửa."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "My Solar System",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/my-solar-system",
      "verified": true,
      "tasks": [
        "Chọn hai vật thể (sao và hành tinh), bật Path.",
        "Thử ba vận tốc ban đầu: quá chậm, vừa đủ, quá nhanh.",
        "Ghi lại vận tốc tạo quỹ đạo gần tròn nhất."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/my-solar-system/latest/my-solar-system_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  // Replaced by the EN/VI JSON lesson pair — see ./heatShieldLesson.ts.
  HEAT_SHIELD_LESSON,
  // Replaced by the EN/VI JSON lesson pair — see ./lifeSupportLabLesson.ts.
  LIFE_SUPPORT_LAB_LESSON,
  {
    "id": "w5-sun-s2-space-debris",
    "status": "ready",
    "week": 5,
    "day": "Sunday",
    "weekLabel": "Week 5 · Term 4",
    "date": "2026-11-08",
    "subject": "stem",
    "title": "Hands-on Engineer: Space Debris & ESA Clean Space",
    "titleVi": "Kỹ sư thực chiến: Rác vũ trụ & ESA Clean Space",
    "learningIntentions": [],
    "video": {
      "title": "Space Debris: Is it a Crisis?",
      "videoUrlEn": "https://www.youtube.com/watch?v=yIsPbysinKw",
      "videoUrlVi": "",
      "durationMinutes": 8
    },
    "visualModel": {
      "description": "Quanh Trái Đất có hàng chục nghìn mảnh rác vũ trụ được theo dõi: vệ tinh hỏng, tầng tên lửa, mảnh vỡ. Chúng bay khoảng 7–8 km/s nên mảnh chỉ vài cm cũng mang động năng cực lớn. Mỗi vụ va chạm lại sinh thêm mảnh mới, có thể gây phản ứng dây chuyền (hội chứng Kessler). Sáng kiến Clean Space của ESA hướng tới thiết kế vệ tinh tự rời quỹ đạo và cháy hết khi hết hạn (design for demise), và phát triển sứ mệnh bắt giữ, kéo rác ra khỏi quỹ đạo.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w5-sun-s2-space-debris-cc-2",
          "prompt": "Rác vũ trụ ở quỹ đạo cao sẽ tự rơi xuống trong vài ngày. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Ở quỹ đạo cao hầu như không có lực cản; rác có thể ở lại hàng trăm năm."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w5-sun-s2-space-debris-cc-1",
          "question": "Vì sao một mảnh rác chỉ vài cm vẫn rất nguy hiểm?",
          "answer": "Vì nó bay với vận tốc cực lớn (vài km/s) nên động năng rất lớn.",
          "insight": "Liên hệ công thức động năng với an toàn quỹ đạo."
        },
        {
          "id": "w5-sun-s2-space-debris-cc-3",
          "question": "Thiết kế một vệ tinh mới để nó không trở thành rác. Nêu hai biện pháp.",
          "answer": "Dự trữ nhiên liệu để tự hạ quỹ đạo (hoặc đẩy lên quỹ đạo nghĩa địa với GEO); dùng vật liệu cháy hết khi tái nhập; gắn giao diện để robot bắt giữ.",
          "insight": "Áp dụng tư duy vòng đời sản phẩm của ESA Clean Space."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w5-sun-s2-space-debris-pq-01",
          "prompt": "Rác vũ trụ gồm những gì?",
          "options": [
            "Mây trên cao",
            "Sao chổi",
            "Vệ tinh hỏng, tầng tên lửa và mảnh vỡ còn bay quanh Trái Đất",
            "Thiên thạch từ vũ trụ"
          ],
          "correctIndex": 2,
          "explanation": "Rác vũ trụ là vật thể nhân tạo không còn hoạt động.\n\nThiên thạch và sao chổi là vật thể tự nhiên; mây thuộc khí quyển.",
          "hint": "Rác vũ trụ do ai tạo ra?"
        },
        {
          "id": "w5-sun-s2-space-debris-pq-02",
          "prompt": "Hội chứng Kessler là gì?",
          "options": [
            "Phi hành gia bị chóng mặt",
            "Va chạm tạo thêm mảnh vỡ, gây ra chuỗi va chạm tiếp theo",
            "Vệ tinh hết pin",
            "Tên lửa nổ khi phóng"
          ],
          "correctIndex": 1,
          "explanation": "Mỗi va chạm sinh ra nhiều mảnh, làm tăng khả năng va chạm mới.\n\nĐây là hiện tượng về mật độ rác, không phải sức khỏe hay sự cố phóng.",
          "hint": "Giống hiệu ứng domino."
        },
        {
          "id": "w5-sun-s2-space-debris-pq-03",
          "prompt": "Mục tiêu của sáng kiến ESA Clean Space là gì?",
          "options": [
            "Phóng càng nhiều vệ tinh càng tốt",
            "Quảng cáo trên vệ tinh",
            "Khai thác khoáng sản trên Mặt Trăng",
            "Giữ không gian sạch và an toàn, giảm tác động môi trường của hoạt động vũ trụ"
          ],
          "correctIndex": 3,
          "explanation": "Clean Space quan tâm cả vòng đời sứ mệnh, từ thiết kế đến lúc kết thúc.\n\nClean Space tập trung vào bền vững và an toàn, không phải tăng số lượng hay thương mại.",
          "hint": "Tên gọi 'Clean' gợi ý điều gì?"
        },
        {
          "id": "w5-sun-s2-space-debris-pq-04",
          "prompt": "Một mảnh rác 1 g (0,001 kg) bay 10 000 m/s. Động năng của nó là bao nhiêu?",
          "options": [
            "5 J",
            "100 000 J",
            "50 000 J",
            "10 J"
          ],
          "correctIndex": 2,
          "explanation": "½ × 0,001 × 10 000² = 0,0005 × 100 000 000 = 50 000 J.\n\n100 000 J là quên nhân ½; 10 J là quên bình phương vận tốc.",
          "hint": "Bình phương 10 000 trước."
        },
        {
          "id": "w5-sun-s2-space-debris-pq-05",
          "prompt": "Viên đạn súng trường có động năng khoảng 3 500 J. Mảnh rác 50 000 J ở câu trước có động năng lớn gấp khoảng bao nhiêu lần?",
          "options": [
            "Khoảng 140 lần",
            "Khoảng 0,14 lần",
            "Khoảng 14 lần",
            "Khoảng 1,4 lần"
          ],
          "correctIndex": 2,
          "explanation": "50 000 ÷ 3 500 ≈ 14 lần, chỉ từ một mảnh nặng 1 gam.\n\nCác phương án khác là đặt sai dấu phẩy.",
          "hint": "Chia 50 000 cho 3 500."
        },
        {
          "id": "w5-sun-s2-space-debris-pq-06",
          "prompt": "Vì sao rác ở quỹ đạo thấp (LEO) dễ 'tự dọn' hơn rác ở GEO?",
          "options": [
            "Khí quyển mỏng gây lực cản, làm rác hạ độ cao dần và cháy khi tái nhập",
            "Vì LEO lạnh hơn",
            "Vì LEO không có trọng lực",
            "Vì LEO gần Mặt Trăng"
          ],
          "correctIndex": 0,
          "explanation": "Lực cản khí quyển kéo rác LEO xuống dần; ở GEO gần như không có lực cản.\n\nLEO có trọng lực và không gần Mặt Trăng; nhiệt độ không phải lý do.",
          "hint": "Nhớ lại lý do ISS phải nâng quỹ đạo."
        },
        {
          "id": "w5-sun-s2-space-debris-pq-07",
          "prompt": "Khi có cảnh báo va chạm với rác, ISS làm gì?",
          "options": [
            "Tắt toàn bộ điện",
            "Dừng lại giữa không trung",
            "Bật động cơ để thay đổi quỹ đạo, né mảnh rác",
            "Bắn laser phá mảnh rác"
          ],
          "correctIndex": 2,
          "explanation": "ISS thực hiện thao tác né (debris avoidance manoeuvre) bằng động cơ đẩy.\n\nISS không có vũ khí laser và không thể 'dừng' trên quỹ đạo.",
          "hint": "Cách tránh một vật lao tới là gì?"
        },
        {
          "id": "w5-sun-s2-space-debris-pq-08",
          "prompt": "'Design for demise' nghĩa là gì?",
          "options": [
            "Thiết kế để vệ tinh hỏng nhanh",
            "Thiết kế vệ tinh bằng vật liệu rẻ nhất",
            "Thiết kế để vệ tinh cháy hết khi tái nhập, không có mảnh rơi xuống mặt đất",
            "Thiết kế vệ tinh không bao giờ rơi"
          ],
          "correctIndex": 2,
          "explanation": "Chọn vật liệu và cấu trúc sao cho khi rơi vào khí quyển, toàn bộ vệ tinh cháy hết.\n\nMục tiêu không phải hỏng nhanh hay rẻ, mà an toàn khi kết thúc sứ mệnh.",
          "hint": "'Demise' nghĩa là sự kết thúc."
        },
        {
          "id": "w5-sun-s2-space-debris-pq-09",
          "prompt": "Một vụ va chạm tạo 1 000 mảnh. Mỗi mảnh có 1% khả năng va vào vệ tinh khác. Số vụ va chạm mới dự kiến là bao nhiêu?",
          "options": [
            "100 vụ",
            "10 vụ",
            "1 vụ",
            "1 000 vụ"
          ],
          "correctIndex": 1,
          "explanation": "1 000 × 0,01 = 10 vụ va chạm mới; mỗi vụ lại tạo thêm mảnh, đó là hội chứng Kessler.\n\n100 là lấy 10%; 1 000 là coi mọi mảnh đều va chạm.",
          "hint": "1% của 1 000 là bao nhiêu?"
        },
        {
          "id": "w5-sun-s2-space-debris-pq-10",
          "prompt": "Vệ tinh GEO hết hạn thường được đưa đi đâu?",
          "options": [
            "Lên 'quỹ đạo nghĩa địa' cao hơn GEO vài trăm km",
            "Xuống quỹ đạo của ISS",
            "Lao vào Mặt Trời",
            "Để trôi tại chỗ"
          ],
          "correctIndex": 0,
          "explanation": "Đẩy lên cao thêm một chút tốn ít nhiên liệu và giải phóng vị trí GEO quý giá.\n\nHạ từ GEO xuống tốn quá nhiều nhiên liệu; đưa vào Mặt Trời còn tốn hơn; để tại chỗ gây nguy hiểm.",
          "hint": "Cách nào tốn ít nhiên liệu nhất để dọn khỏi vòng GEO?"
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 2: Kỹ thuật thiết kế tàu vũ trụ & Robot thăm dò",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "ESA (YouTube)",
        "title": "Space Debris: Is it a Crisis?",
        "url": "https://www.youtube.com/watch?v=yIsPbysinKw",
        "searchQuery": "Space Debris: Is it a Crisis?",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Phim ngắn 8 phút của ESA: rác vũ trụ nhiều đến mức nào, hội chứng Kessler và cách ESA Clean Space xử lý."
      },
      {
        "language": "en",
        "platform": "ESA (YouTube)",
        "title": "Earth’s first space debris removal mission",
        "url": "https://www.youtube.com/watch?v=il5cvSzYMfE",
        "searchQuery": "Earth’s first space debris removal mission",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "ClearSpace-1: sứ mệnh bắt giữ một mảnh rác lớn và kéo nó ra khỏi quỹ đạo."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Rác vũ trụ là gì nguy hiểm thế nào",
        "url": null,
        "searchQuery": "Rác vũ trụ là gì nguy hiểm thế nào",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về rác vũ trụ."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "KeepTrack – bản đồ 3D vật thể quanh Trái Đất",
      "platform": "keeptrack.space",
      "url": "https://app.keeptrack.space/",
      "verified": false,
      "tasks": [
        "Xoay quả địa cầu, quan sát vùng LEO dày đặc vật thể.",
        "Tìm và nhấp vào ISS để xem độ cao.",
        "So sánh mật độ vật thể ở LEO và ở vòng GEO."
      ]
    }
  },
  {
    "id": "w6-fri-s2-eclss-intro",
    "status": "ready",
    "week": 6,
    "day": "Friday",
    "weekLabel": "Week 6 · Term 4",
    "date": "2026-11-13",
    "subject": "stem",
    "title": "The ISS & the ECLSS Life-Support System",
    "titleVi": "Trạm ISS & hệ thống hỗ trợ sự sống ECLSS",
    "learningIntentions": [
      "Name the three parts of the ISS life-support system (ECLSS) and what each one does.",
      "Explain how electrolysis makes oxygen from water, and how the Sabatier reactor turns hydrogen and CO₂ back into water.",
      "Explain why recycling about 98% of the water matters for long missions."
    ],
    "learningIntentionsVi": [
      "Kể tên ba phần của hệ thống hỗ trợ sự sống trên ISS (ECLSS) và nhiệm vụ của từng phần.",
      "Giải thích cách điện phân tạo oxy từ nước, và cách lò Sabatier biến hydro và CO₂ trở lại thành nước.",
      "Giải thích vì sao tái chế khoảng 98% nước lại quan trọng với các sứ mệnh dài ngày."
    ],
    "video": {
      "title": "NASA ScienceCasts: ECLSS on Station (NASA Science)",
      "titleVi": "ECLSS trên trạm vũ trụ (NASA Science, tiếng Anh)",
      "videoUrlEn": "MB68LeUOvZI",
      "videoUrlVi": "",
      "durationMinutes": 4
    },
    "requireSimulator": true,
    "virtualLab": {
      "src": "/simulator/space_station_lab.html",
      "missions": [
        {
          "id": "w6-fri-s2-sim-1",
          "task": "Set 4 astronauts and a water recycling rate of 0%. On which day does the water run out? Then set the recycling rate to 98%.",
          "taskVi": "Đặt 4 phi hành gia và tỉ lệ tái chế nước 0%. Nước cạn vào ngày nào? Sau đó đặt tỉ lệ tái chế 98%.",
          "expected": "At 0% the water runs out on day 5 (5 reserve days, 15.2 L used per day). At 98% it lasts all 60 days.",
          "expectedVi": "Ở 0%, nước cạn vào ngày 5 (5 ngày dự trữ, dùng 15,2 L mỗi ngày). Ở 98%, nước đủ dùng cả 60 ngày."
        },
        {
          "id": "w6-fri-s2-sim-2",
          "task": "Put the recycling rate back to 90%. Turn the oxygen generator (electrolysis) down to 0. How long does the oxygen last?",
          "taskVi": "Đặt lại tỉ lệ tái chế 90%. Giảm máy tạo oxy (điện phân) xuống 0. Oxy đủ dùng bao lâu?",
          "expected": "The oxygen runs out on day 5: 16 kg in reserve ÷ 3.2 kg used per day. With 3.2 kg/day of electrolysis it stays steady.",
          "expectedVi": "Oxy cạn vào ngày 5: 16 kg dự trữ : 3,2 kg dùng mỗi ngày. Với máy điện phân 3,2 kg/ngày, oxy giữ ổn định."
        },
        {
          "id": "w6-fri-s2-sim-3",
          "task": "Set the generator back to 3.2 and the CO₂ scrubber to 3 kg/day. On which day does CO₂ reach the danger line, and why?",
          "taskVi": "Đặt lại máy tạo oxy 3,2 và bộ lọc CO₂ 3 kg/ngày. CO₂ chạm vạch nguy hiểm vào ngày nào, vì sao?",
          "expected": "Day 10: 4 astronauts make 4 kg of CO₂ a day but only 3 kg is removed, so 1 kg builds up each day until it reaches 10 kg.",
          "expectedVi": "Ngày 10: 4 phi hành gia thải 4 kg CO₂ mỗi ngày nhưng chỉ lọc được 3 kg, nên mỗi ngày tích thêm 1 kg cho đến khi đạt 10 kg."
        }
      ],
      "assumptions": "Simplified teaching values: oxygen 0.8 kg, CO₂ 1.0 kg and water 3.8 L per astronaut per day.",
      "assumptionsVi": "Số liệu đơn giản hóa để dạy học: mỗi phi hành gia dùng 0,8 kg oxy, thải 1,0 kg CO₂ và cần 3,8 L nước mỗi ngày.",
      "extensions": []
    },
    "teacherResources": [
      {
        "platform": "YouTube · NASA Science",
        "title": "NASA ScienceCasts: ECLSS on Station",
        "url": "https://www.youtube.com/watch?v=MB68LeUOvZI",
        "note": "Checked 2026-11-21 on the YouTube watch page: NASA Science, 4:18 (258 s), 9,831 views, oEmbed 200, playable in embeds. Transcript read in full: ECLSS keeps the crew alive with clean air and water and has been regenerative since 2008 (00:00-00:37); its three parts are air revitalization (pressure, temperature, humidity, filtering, CO₂ removal), oxygen generation by electrolysis, and water recovery (01:50-02:37); hydrogen is vented or combined with exhaled CO₂ in a Sabatier reactor to make water and methane (02:20-02:55); water comes from breath, sweat, cabin humidity and urine, and since a brine processor was added in 2021 NASA recycles 98% (02:37-03:45).",
        "noteVi": "Đã kiểm tra ngày 21/11/2026 trên trang YouTube: kênh NASA Science, 4:18 (258 giây), 9.831 lượt xem, nhúng được. Đã đọc toàn bộ phụ đề: ECLSS gồm ba phần: làm sạch không khí (áp suất, nhiệt độ, độ ẩm, lọc bụi, loại bỏ CO₂), tạo oxy bằng điện phân, và thu hồi nước (hơi thở, mồ hôi, độ ẩm, nước tiểu); hydro được thải ra ngoài hoặc kết hợp với CO₂ trong lò Sabatier để tạo nước và methane; từ năm 2021 NASA tái chế được 98% nước."
      },
      {
        "platform": "ESA Education",
        "title": "Paxi on the ISS: Closed loop system",
        "url": "https://www.esa.int/ESA_Multimedia/Videos/2025/07/Paxi_on_the_ISS_Closed_loop_system",
        "note": "Extra video kept from the earlier lesson plan (ESA Education, 3:45 on YouTube as tmqQMUB9mdI). Its transcript could not be downloaded on 2026-11-21, so no question depends on it.",
        "noteVi": "Video bổ sung từ kế hoạch trước (ESA Education, 3:45). Chưa tải được phụ đề ngày 21/11/2026 nên không có câu hỏi nào dựa vào video này."
      }
    ],
    "visualModel": {
      "description": "ECLSS (Environmental Control and Life Support System) keeps the ISS crew alive with three connected parts. 1) Air revitalization keeps the cabin pressure, temperature and humidity right, filters the air and removes the CO₂ the crew breathes out. 2) Oxygen generation uses electricity from the solar panels to split water into hydrogen and oxygen (electrolysis); the oxygen goes into the cabin. 3) Water recovery collects water from breath, sweat, cabin humidity and urine and cleans it until it is safe to drink. Leftover hydrogen can be combined with CO₂ in a Sabatier reactor to make water (used again) and methane (vented). Today about 98% of the water is recycled.",
      "descriptionVi": "ECLSS (hệ thống điều khiển môi trường và hỗ trợ sự sống) giữ cho phi hành đoàn ISS sống được nhờ ba phần liên kết với nhau. 1) Làm sạch không khí: giữ áp suất, nhiệt độ và độ ẩm phù hợp, lọc không khí và loại bỏ CO₂ phi hành đoàn thở ra. 2) Tạo oxy: dùng điện từ pin mặt trời tách nước thành hydro và oxy (điện phân); oxy được đưa vào khoang. 3) Thu hồi nước: thu nước từ hơi thở, mồ hôi, độ ẩm trong khoang và nước tiểu, rồi làm sạch đến mức uống được. Hydro dư có thể kết hợp với CO₂ trong lò Sabatier để tạo nước (dùng lại) và methane (thải ra ngoài). Hiện nay khoảng 98% nước được tái chế.",
      "glossary": [
        {
          "en": "ECLSS",
          "vi": "hệ thống hỗ trợ sự sống ECLSS",
          "note": "Environmental Control and Life Support System: the machines that keep air and water safe on the ISS"
        },
        {
          "en": "electrolysis",
          "vi": "điện phân",
          "note": "using electricity to split water into hydrogen and oxygen"
        },
        {
          "en": "Sabatier reactor",
          "vi": "lò phản ứng Sabatier",
          "note": "combines hydrogen with CO₂ to make water and methane"
        },
        {
          "en": "water recovery",
          "vi": "thu hồi nước",
          "note": "collecting and cleaning used water (breath, sweat, urine) so it can be drunk again"
        },
        {
          "en": "air revitalization",
          "vi": "làm sạch không khí",
          "note": "keeping pressure, temperature and humidity right and removing CO₂"
        }
      ]
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w6-fri-s2-eclss-intro-cc-4",
          "prompt": "The video says ECLSS has three connected parts. Which list is correct?",
          "promptVi": "Video nói ECLSS có ba phần liên kết với nhau. Dãy nào đúng?",
          "options": [
            "Air revitalization, oxygen generation, water recovery",
            "Solar panels, radiators, airlocks",
            "Food storage, sleeping bags, exercise machines",
            "Rocket engines, fuel tanks, heat shield"
          ],
          "optionsVi": [
            "Làm sạch không khí, tạo oxy, thu hồi nước",
            "Pin mặt trời, bộ tản nhiệt, khoang điều áp",
            "Kho thức ăn, túi ngủ, máy tập thể dục",
            "Động cơ tên lửa, bình nhiên liệu, tấm chắn nhiệt"
          ],
          "correctIndex": 0,
          "explanation": "ECLSS is the air revitalization system, the oxygen generation system and the water recovery system, working together.",
          "explanationVi": "ECLSS gồm hệ thống làm sạch không khí, hệ thống tạo oxy và hệ thống thu hồi nước, hoạt động cùng nhau.",
          "hint": "Think about what a person needs every minute: air and water.",
          "hintVi": "Con người cần gì liên tục mỗi phút? Không khí và nước.",
          "teacherNote": "Choosing solar panels or engines shows the student is listing parts of the station, not parts of the life-support system.",
          "teacherNoteVi": "Chọn pin mặt trời hay động cơ là nhầm các bộ phận của trạm với các phần của hệ thống hỗ trợ sự sống."
        },
        {
          "id": "w6-fri-s2-eclss-intro-cc-5",
          "prompt": "How does the oxygen generation system make oxygen?",
          "promptVi": "Hệ thống tạo oxy tạo ra oxy bằng cách nào?",
          "options": [
            "It uses electricity to split water into hydrogen and oxygen",
            "It burns fuel inside the station",
            "It collects oxygen from outside the station",
            "It grows trees in the modules"
          ],
          "optionsVi": [
            "Dùng điện tách nước thành hydro và oxy",
            "Đốt nhiên liệu bên trong trạm",
            "Thu oxy từ bên ngoài trạm",
            "Trồng cây xanh trong các khoang"
          ],
          "correctIndex": 0,
          "explanation": "This is electrolysis: water from the water recovery system is split into hydrogen and oxygen, and the oxygen is pumped into the cabin.",
          "explanationVi": "Đó là điện phân: nước từ hệ thống thu hồi nước được tách thành hydro và oxy, oxy được bơm vào khoang.",
          "hint": "The video says the oxygen system breaks up water molecules.",
          "hintVi": "Video nói hệ thống tạo oxy tách các phân tử nước.",
          "teacherNote": "\"Collects oxygen from outside\" misses that space is a vacuum with no air to collect.",
          "teacherNoteVi": "Chọn \"thu oxy từ bên ngoài\" là quên rằng ngoài không gian là chân không, không có không khí."
        },
        {
          "id": "w6-fri-s2-eclss-intro-cc-6",
          "prompt": "What happens to the leftover hydrogen, according to the video?",
          "promptVi": "Theo video, hydro dư được xử lý thế nào?",
          "options": [
            "It is vented into space, or combined with exhaled CO₂ in a Sabatier reactor to make water and methane",
            "The crew breathes it",
            "It is stored as rocket fuel for the trip home",
            "It is turned straight back into oxygen"
          ],
          "optionsVi": [
            "Thải ra không gian, hoặc kết hợp với CO₂ thở ra trong lò Sabatier để tạo nước và methane",
            "Phi hành đoàn hít thở nó",
            "Được cất giữ làm nhiên liệu tên lửa để về Trái Đất",
            "Được biến ngay trở lại thành oxy"
          ],
          "correctIndex": 0,
          "explanation": "The Sabatier reactor turns two waste gases (hydrogen and CO₂) into water, which goes back into the system, and methane, which is vented.",
          "explanationVi": "Lò Sabatier biến hai khí thải (hydro và CO₂) thành nước, được đưa trở lại hệ thống, và methane, được thải ra ngoài.",
          "hint": "Two waste gases meet in the reactor. Which useful liquid comes out?",
          "hintVi": "Hai khí thải gặp nhau trong lò. Chất lỏng hữu ích nào được tạo ra?",
          "teacherNote": "\"Turned straight back into oxygen\" skips the step that makes water first.",
          "teacherNoteVi": "Chọn \"biến ngay thành oxy\" là bỏ qua bước tạo nước."
        },
        {
          "id": "w6-fri-s2-eclss-intro-cc-7",
          "prompt": "Since a brine processor was added in 2021, about how much of the collected water can NASA recycle on its part of the station?",
          "promptVi": "Từ khi lắp thêm bộ xử lý nước muối năm 2021, NASA tái chế được khoảng bao nhiêu phần nước thu được?",
          "options": [
            "98%",
            "50%",
            "75%",
            "100%"
          ],
          "optionsVi": [
            "98%",
            "50%",
            "75%",
            "100%"
          ],
          "correctIndex": 0,
          "explanation": "The video gives 98%. The last 2% still has to be replaced, which matters a lot on long missions.",
          "explanationVi": "Video nêu con số 98%. 2% còn lại vẫn phải bù vào, điều này rất quan trọng với sứ mệnh dài ngày.",
          "hint": "It is very close to all of it, but not quite.",
          "hintVi": "Gần như toàn bộ, nhưng chưa hẳn.",
          "teacherNote": "100% shows the student thinks the loop is perfectly closed; a little water is always lost.",
          "teacherNoteVi": "Chọn 100% là nghĩ vòng tuần hoàn khép kín hoàn toàn; luôn có một ít nước bị mất."
        }
      ],
      "openChecks": [
        {
          "id": "w6-fri-s2-eclss-intro-cc-3",
          "question": "A sensor shows that CO₂ in one module is rising. Which part of ECLSS should the crew check, and why does it matter?",
          "questionVi": "Cảm biến báo CO₂ trong một module đang tăng. Phi hành đoàn nên kiểm tra phần nào của ECLSS, và vì sao điều này quan trọng?",
          "answer": "The air revitalization system, which removes CO₂ from the cabin. They should check that the CO₂ removal is working and that air is moving through the module, because high CO₂ causes headaches and tiredness and becomes dangerous.",
          "answerVi": "Hệ thống làm sạch không khí, vì nó loại bỏ CO₂ khỏi khoang. Cần kiểm tra bộ loại bỏ CO₂ có hoạt động không và không khí có lưu thông trong module không, vì CO₂ cao gây đau đầu, mệt mỏi và có thể nguy hiểm.",
          "insight": "Each warning points to one part of the life-support system.",
          "freeText": true,
          "teacherNote": "Answers that mention the oxygen generator confuse making oxygen with removing CO₂.",
          "teacherNoteVi": "Trả lời \"máy tạo oxy\" là nhầm việc tạo oxy với việc loại bỏ CO₂."
        }
      ],
      "flashcards": [
        {
          "id": "w6-fri-s2-fc-1",
          "front": "ECLSS",
          "frontVi": "ECLSS",
          "back": "Environmental Control and Life Support System: air, oxygen and water for the crew",
          "backVi": "Hệ thống điều khiển môi trường và hỗ trợ sự sống: không khí, oxy và nước cho phi hành đoàn"
        },
        {
          "id": "w6-fri-s2-fc-2",
          "front": "Electrolysis",
          "frontVi": "Điện phân",
          "back": "water + electricity → hydrogen + oxygen",
          "backVi": "nước + điện → hydro + oxy"
        },
        {
          "id": "w6-fri-s2-fc-3",
          "front": "Sabatier reactor",
          "frontVi": "Lò Sabatier",
          "back": "hydrogen + CO₂ → water + methane",
          "backVi": "hydro + CO₂ → nước + methane"
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "Answer each question about how the ISS life-support system works. Use the lab to check the numbers.",
      "descriptionVi": "Trả lời từng câu hỏi về cách hệ thống hỗ trợ sự sống trên ISS hoạt động. Dùng phòng thí nghiệm ảo để kiểm tra các con số.",
      "items": [
        {
          "id": "w6-fri-s2-eclss-intro-pq-01",
          "prompt": "What does ECLSS stand for?",
          "promptVi": "ECLSS là viết tắt của cụm từ nào?",
          "options": [
            "Earth Communication and Landing Safety System",
            "Environmental Control and Life Support System",
            "Engine Cooling and Launch Stage System",
            "Electric Charging and Lighting Support System"
          ],
          "optionsVi": [
            "Earth Communication and Landing Safety System",
            "Environmental Control and Life Support System",
            "Engine Cooling and Launch Stage System",
            "Electric Charging and Lighting Support System"
          ],
          "correctIndex": 1,
          "explanation": "Environmental Control and Life Support System: it controls the cabin environment and supports life.",
          "explanationVi": "Hệ thống điều khiển môi trường và hỗ trợ sự sống.",
          "hint": "\"Life Support\" is in the name.",
          "hintVi": "'Life Support' nghĩa là hỗ trợ sự sống.",
          "wrongAnswerNote": "The other options are made-up phrases with nothing to do with life support.",
          "wrongAnswerNoteVi": "Các phương án khác là cụm từ bịa ra, không liên quan hỗ trợ sự sống."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-02",
          "prompt": "Which gas do people breathe out that must be removed from the station's air?",
          "promptVi": "Con người thở ra khí nào cần phải loại bỏ khỏi không khí trên trạm?",
          "options": [
            "CO₂",
            "He",
            "N₂",
            "O₂"
          ],
          "optionsVi": [
            "CO₂",
            "He",
            "N₂",
            "O₂"
          ],
          "correctIndex": 0,
          "explanation": "We breathe in O₂ and breathe out CO₂; if CO₂ builds up it becomes harmful.",
          "explanationVi": "Chúng ta hít O₂ và thở ra CO₂; CO₂ tích tụ sẽ gây hại.",
          "hint": "Plants take this gas in.",
          "hintVi": "Cây xanh hấp thụ khí này.",
          "wrongAnswerNote": "O₂ is the gas we need to keep; N₂ makes up most of the air and is harmless; people do not make He.",
          "wrongAnswerNoteVi": "O₂ là khí cần giữ; N₂ chiếm phần lớn không khí và vô hại; He không do con người tạo ra."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-03",
          "prompt": "Where does the ISS electrolysis machine get its electricity?",
          "promptVi": "Máy điện phân nước trên ISS lấy điện từ đâu?",
          "options": [
            "From the solar panels",
            "From an oil engine",
            "From burning coal",
            "From wind turbines"
          ],
          "optionsVi": [
            "Từ các tấm pin mặt trời",
            "Từ động cơ dầu",
            "Từ máy đốt than",
            "Từ tua-bin gió"
          ],
          "correctIndex": 0,
          "explanation": "The solar panels power the whole station.",
          "explanationVi": "Các tấm pin mặt trời cung cấp điện cho toàn trạm.",
          "hint": "What are the big golden \"wings\" on the ISS?",
          "hintVi": "ISS có những 'cánh' lớn màu vàng nâu là gì?",
          "wrongAnswerNote": "Space has no wind, and there is no oxygen outside to burn fuel.",
          "wrongAnswerNoteVi": "Trong chân không không có gió và không có oxy để đốt nhiên liệu."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-04",
          "prompt": "Each astronaut needs about 3.8 L of water a day. How much do 4 astronauts need in 30 days?",
          "promptVi": "Mỗi phi hành gia cần khoảng 3,8 L nước mỗi ngày. 4 người trong 30 ngày cần bao nhiêu?",
          "options": [
            "152 L",
            "3,800 L",
            "456 L",
            "114 L"
          ],
          "optionsVi": [
            "152 L",
            "3 800 L",
            "456 L",
            "114 L"
          ],
          "correctIndex": 2,
          "explanation": "3.8 × 4 × 30 = 456 L.",
          "explanationVi": "3,8 × 4 × 30 = 456 L.",
          "hint": "Multiply three numbers: litres × people × days.",
          "hintVi": "Nhân ba số: lít × người × ngày.",
          "wrongAnswerNote": "114 L counts only 1 person; 152 L counts only 10 days.",
          "wrongAnswerNoteVi": "114 L là chỉ tính 1 người; 152 L là chỉ tính 10 ngày."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-05",
          "prompt": "The system recycles 98% of the water. Of 456 L used, about how much is lost and must be sent from Earth?",
          "promptVi": "Hệ thống tái chế 98% nước. Trong 456 L nước dùng, khoảng bao nhiêu lít bị mất đi và phải bù từ Trái Đất?",
          "options": [
            "About 45 L",
            "0 L",
            "About 447 L",
            "About 9 L"
          ],
          "optionsVi": [
            "Khoảng 45 L",
            "0 L",
            "Khoảng 447 L",
            "Khoảng 9 L"
          ],
          "correctIndex": 3,
          "explanation": "456 × 0.02 ≈ 9 L.",
          "explanationVi": "456 × 0,02 ≈ 9 L.",
          "hint": "The lost part is 100% − 98% = 2%.",
          "hintVi": "Phần mất đi là 100% − 98% = 2%.",
          "wrongAnswerNote": "447 L is the part that is recycled; 45 L would be 10%.",
          "wrongAnswerNoteVi": "447 L là phần được tái chế; 45 L là tính 10%."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-06",
          "prompt": "Electrolysis makes hydrogen and oxygen in a 2 : 1 ratio by volume. If 10 L of oxygen is made, how much hydrogen is made?",
          "promptVi": "Điện phân nước tạo hydro và oxy theo tỉ lệ thể tích 2 : 1. Thu được 10 L oxy thì có bao nhiêu lít hydro?",
          "options": [
            "20 L",
            "10 L",
            "5 L",
            "30 L"
          ],
          "optionsVi": [
            "20 L",
            "10 L",
            "5 L",
            "30 L"
          ],
          "correctIndex": 0,
          "explanation": "H₂ : O₂ = 2 : 1, so 10 L of O₂ comes with 20 L of H₂.",
          "explanationVi": "H₂ : O₂ = 2 : 1 nên 10 L O₂ đi cùng 20 L H₂.",
          "hint": "How many H atoms are there for each O atom in H₂O?",
          "hintVi": "Công thức nước H₂O có mấy nguyên tử H cho mỗi nguyên tử O?",
          "wrongAnswerNote": "5 L reverses the ratio; 30 L adds the two gases together.",
          "wrongAnswerNoteVi": "5 L là đảo ngược tỉ lệ; 30 L là cộng tổng."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-07",
          "prompt": "Why is the moisture from breath and sweat collected on the ISS?",
          "promptVi": "Vì sao hơi ẩm từ hơi thở và mồ hôi được thu lại trên ISS?",
          "options": [
            "To cool the solar panels",
            "To make clouds inside the station",
            "It does not need to be collected",
            "To recycle it into water and stop condensation damaging equipment"
          ],
          "optionsVi": [
            "Để làm mát pin mặt trời",
            "Để tạo mây trong trạm",
            "Không cần thu lại",
            "Để tái chế thành nước và tránh hơi nước đọng làm hỏng thiết bị"
          ],
          "correctIndex": 3,
          "explanation": "Moisture is a valuable source of water, and if it condenses it causes mould and electrical faults.",
          "explanationVi": "Hơi ẩm là nguồn nước quý; để đọng lại còn gây nấm mốc và chập điện.",
          "hint": "What happens when water condenses on electrical equipment?",
          "hintVi": "Hơi nước đọng trên thiết bị điện gây ra điều gì?",
          "wrongAnswerNote": "Nobody wants clouds in the station, and moisture is not used to cool the solar panels.",
          "wrongAnswerNoteVi": "Không ai muốn mây trong trạm; hơi ẩm không dùng để làm mát pin mặt trời."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-08",
          "prompt": "The system used to recover about 94% of the water; now it recovers about 98%. For 1,000 L of water used, the loss falls from 60 L to how much?",
          "promptVi": "Trước đây hệ thống thu hồi khoảng 94% nước, nay khoảng 98%. Với 1 000 L nước dùng, lượng mất đi giảm từ 60 L xuống còn bao nhiêu?",
          "options": [
            "40 L",
            "20 L",
            "6 L",
            "980 L"
          ],
          "optionsVi": [
            "40 L",
            "20 L",
            "6 L",
            "980 L"
          ],
          "correctIndex": 1,
          "explanation": "1,000 × 0.02 = 20 L: 40 L less than before, so the loss is now only a third of what it was.",
          "explanationVi": "1 000 × 0,02 = 20 L; giảm 40 L so với trước, tức mất đi chỉ còn 1/3.",
          "hint": "Work out 2% of 1,000.",
          "hintVi": "Tính 2% của 1 000.",
          "wrongAnswerNote": "40 L is the amount saved; 980 L is the amount recovered.",
          "wrongAnswerNoteVi": "40 L là phần giảm được; 980 L là phần thu hồi."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-09",
          "prompt": "Why does recycling water and oxygen matter even more on a Mars mission than on the ISS?",
          "promptVi": "Vì sao tái chế nước và oxy quan trọng hơn nữa với sứ mệnh Sao Hỏa so với ISS?",
          "options": [
            "Supplies cannot be sent often; the trip lasts many months to years",
            "Because astronauts on Mars do not need to drink",
            "Because Mars has lots of clean water",
            "Because a Mars ship is lighter than the ISS"
          ],
          "optionsVi": [
            "Không thể tiếp tế thường xuyên; hành trình kéo dài nhiều tháng đến nhiều năm",
            "Vì phi hành gia Sao Hỏa không cần uống nước",
            "Vì Sao Hỏa có nhiều nước sạch",
            "Vì tàu Sao Hỏa nhẹ hơn ISS"
          ],
          "correctIndex": 0,
          "explanation": "Supplies cannot be sent to Mars quickly, so the system has to be almost completely closed.",
          "explanationVi": "Không thể gửi đồ tiếp tế nhanh tới Sao Hỏa nên hệ thống phải gần như khép kín.",
          "hint": "A supply ship reaches the ISS in days. How long would it take to reach Mars?",
          "hintVi": "Tàu tiếp tế tới ISS mất vài ngày, tới Sao Hỏa mất bao lâu?",
          "wrongAnswerNote": "Mars has ice but no clean water ready to use, and everyone needs water.",
          "wrongAnswerNoteVi": "Sao Hỏa có băng nhưng không có nước sạch sẵn; ai cũng cần nước."
        },
        {
          "id": "w6-fri-s2-eclss-intro-pq-10",
          "prompt": "Leftover hydrogen from electrolysis can react with CO₂ (the Sabatier reaction) to make water and methane. Why is this useful?",
          "promptVi": "Hydro dư từ máy điện phân có thể phản ứng với CO₂ (phản ứng Sabatier) tạo ra nước và khí methane. Ý nghĩa của việc này?",
          "options": [
            "It makes the air smell nicer",
            "It makes oxygen directly",
            "It makes fuel for the ISS to fly to Mars",
            "It recovers extra water from CO₂, so the loop is more closed"
          ],
          "optionsVi": [
            "Làm không khí thơm hơn",
            "Tạo ra oxy trực tiếp",
            "Tạo nhiên liệu cho ISS bay sang Sao Hỏa",
            "Thu hồi thêm nước từ CO₂, giúp vòng tuần hoàn khép kín hơn"
          ],
          "correctIndex": 3,
          "explanation": "The water made can be split again to make oxygen, so two \"waste\" gases (H₂ and CO₂) become a resource.",
          "explanationVi": "Nước tạo ra lại được điện phân thành oxy; hai 'chất thải' (H₂ và CO₂) trở thành tài nguyên.",
          "hint": "Which product of the reaction can be used again?",
          "hintVi": "Sản phẩm nào của phản ứng có thể dùng lại?",
          "wrongAnswerNote": "The ISS does not use the methane as fuel, and the reaction makes water, not oxygen directly.",
          "wrongAnswerNoteVi": "Methane trên ISS không dùng làm nhiên liệu bay; phản ứng này tạo nước chứ không tạo oxy trực tiếp."
        }
      ]
    },
    "session": 2,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 3: Trạm không gian & Hỗ trợ sự sống",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "YouTube · NASA Science",
        "title": "NASA ScienceCasts: ECLSS on Station",
        "url": "https://www.youtube.com/watch?v=MB68LeUOvZI",
        "searchQuery": "NASA ScienceCasts ECLSS on Station",
        "timestampRange": "00:00 - 04:18",
        "verified": true,
        "visualFocus": "The diagram of the three ECLSS parts (01:50) and the Sabatier loop (02:20).",
        "visualFocusVi": "Sơ đồ ba phần của ECLSS (01:50) và vòng Sabatier (02:20).",
        "verification": "Checked 2026-11-21 on the YouTube watch page: NASA Science, 4:18 (258 s), 9,831 views, oEmbed 200, playable in embeds. Transcript read in full: ECLSS keeps the crew alive with clean air and water and has been regenerative since 2008 (00:00-00:37); its three parts are air revitalization (pressure, temperature, humidity, filtering, CO₂ removal), oxygen generation by electrolysis, and water recovery (01:50-02:37); hydrogen is vented or combined with exhaled CO₂ in a Sabatier reactor to make water and methane (02:20-02:55); water comes from breath, sweat, cabin humidity and urine, and since a brine processor was added in 2021 NASA recycles 98% (02:37-03:45).",
        "verificationVi": "Đã kiểm tra ngày 21/11/2026 trên trang YouTube: kênh NASA Science, 4:18 (258 giây), 9.831 lượt xem, nhúng được. Đã đọc toàn bộ phụ đề: ECLSS gồm ba phần: làm sạch không khí (áp suất, nhiệt độ, độ ẩm, lọc bụi, loại bỏ CO₂), tạo oxy bằng điện phân, và thu hồi nước (hơi thở, mồ hôi, độ ẩm, nước tiểu); hydro được thải ra ngoài hoặc kết hợp với CO₂ trong lò Sabatier để tạo nước và methane; từ năm 2021 NASA tái chế được 98% nước."
      },
      {
        "language": "vi",
        "platform": "YouTube (search)",
        "title": "Hệ thống hỗ trợ sự sống trên trạm vũ trụ",
        "url": null,
        "searchQuery": "hệ thống hỗ trợ sự sống trạm vũ trụ",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "A Vietnamese explanation of life support on the ISS.",
        "visualFocusVi": "Video tiếng Việt giải thích hệ thống hỗ trợ sự sống trên ISS.",
        "verification": "No Vietnamese video qualified (checked 2026-11-21). Searches \"hệ thống hỗ trợ sự sống trạm vũ trụ\", \"trạm vũ trụ quốc tế ISS tái chế nước tiểu\", \"VTV24 trạm vũ trụ quốc tế\" and \"sự sống trên sao hỏa nhà kính khoa học\" found only VTV/VTV24 news clips under 3 minutes or long videos from unverified channels.",
        "verificationVi": "Chưa tìm được video tiếng Việt đạt chuẩn (kiểm tra ngày 21/11/2026): chỉ có các bản tin VTV/VTV24 dưới 3 phút hoặc video dài từ các kênh chưa được kiểm chứng."
      }
    ]
  },
  {
    "id": "w6-sat-s2-closed-loop-lab",
    "status": "ready",
    "week": 6,
    "day": "Saturday",
    "weekLabel": "Week 6 · Term 4",
    "date": "2026-11-14",
    "subject": "stem",
    "title": "Virtual Lab: Balancing Oxygen, Water & CO₂",
    "titleVi": "Phòng thí nghiệm ảo: Cân bằng oxy – nước – CO₂",
    "learningIntentions": [
      "Use a closed-loop model to find the lowest safe water recycling rate.",
      "Plan for failures: calculate how many reserve days keep a crew safe until help arrives.",
      "Explain why engineers add reserves and backups even when the calculations work."
    ],
    "learningIntentionsVi": [
      "Dùng mô hình vòng kín để tìm tỉ lệ tái chế nước thấp nhất vẫn an toàn.",
      "Lập kế hoạch cho sự cố: tính số ngày dự trữ giữ an toàn cho phi hành đoàn đến khi được trợ giúp.",
      "Giải thích vì sao kỹ sư thêm dự trữ và thiết bị dự phòng ngay cả khi tính toán đã đủ."
    ],
    "video": {
      "title": "How does the space station never run out of oxygen? (TED-Ed)",
      "titleVi": "Cuộc sống không trọng lực của phi hành đoàn Artemis II trên tàu Orion (Ấn tượng VTV)",
      "videoUrlEn": "5ljV0Vxu00M",
      "videoUrlVi": "lJJ_tpiclcc",
      "durationMinutes": 6
    },
    "requireSimulator": true,
    "virtualLab": {
      "src": "/simulator/space_station_lab.html",
      "missions": [
        {
          "id": "w6-sat-s2-sim-1",
          "task": "Choose the event \"Supply ship arrives 15 days late\". With 4 astronauts and 5 reserve days, find the lowest water recycling rate that keeps the water above zero for all 60 days.",
          "taskVi": "Chọn sự kiện \"Tàu tiếp tế đến trễ 15 ngày\". Với 4 phi hành gia và 5 ngày dự trữ, tìm tỉ lệ tái chế nước thấp nhất để nước không cạn trong cả 60 ngày.",
          "expected": "89%. At 88% the water runs out on day 42, three days before the late ship arrives on day 45.",
          "expectedVi": "89%. Ở 88%, nước cạn vào ngày 42, ba ngày trước khi tàu trễ đến vào ngày 45."
        },
        {
          "id": "w6-sat-s2-sim-2",
          "task": "Keep the late ship, but the recycler is worn out: set the recycling rate to 80%. What is the smallest emergency reserve (days) that keeps the water above zero?",
          "taskVi": "Vẫn là tàu đến trễ, nhưng máy tái chế đã cũ: đặt tỉ lệ tái chế 80%. Dự trữ khẩn cấp nhỏ nhất (số ngày) để nước không cạn là bao nhiêu?",
          "expected": "9 days. With 8 reserve days the water runs out on day 40.",
          "expectedVi": "9 ngày. Với 8 ngày dự trữ, nước cạn vào ngày 40."
        },
        {
          "id": "w6-sat-s2-sim-3",
          "task": "Reset the event to \"Oxygen generator fails\". Set 6 astronauts, the generator to 4.8 and the CO₂ scrubber to 6. What is the smallest reserve that keeps the oxygen above zero until the ship on day 30?",
          "taskVi": "Đổi sự kiện thành \"Máy tạo oxy hỏng\". Đặt 6 phi hành gia, máy tạo oxy 4,8 và bộ lọc CO₂ 6. Dự trữ nhỏ nhất để oxy không cạn trước khi tàu đến vào ngày 30 là bao nhiêu?",
          "expected": "20 days. With 19 days the oxygen runs out on day 29, one day before the spare part arrives.",
          "expectedVi": "20 ngày. Với 19 ngày, oxy cạn vào ngày 29, một ngày trước khi phụ tùng đến."
        }
      ],
      "assumptions": "Simplified teaching values: oxygen 0.8 kg, CO₂ 1.0 kg and water 3.8 L per astronaut per day. The supply ship brings 10 days of supplies on day 30 (day 45 if it is late).",
      "assumptionsVi": "Số liệu đơn giản hóa để dạy học: mỗi phi hành gia dùng 0,8 kg oxy, thải 1,0 kg CO₂ và cần 3,8 L nước mỗi ngày. Tàu tiếp tế mang 10 ngày vật tư vào ngày 30 (ngày 45 nếu đến trễ).",
      "extensions": []
    },
    "teacherResources": [
      {
        "platform": "YouTube · TED-Ed",
        "title": "How does the space station never run out of oxygen?",
        "url": "https://www.youtube.com/watch?v=5ljV0Vxu00M",
        "note": "Checked 2026-11-21 on the YouTube watch page: TED-Ed, 6:11 (371 s), 431,454 views, oEmbed 200, playable in embeds. Transcript read in full: an air-supply failure that the crew fixes with mission control (00:06-00:36); each astronaut needs about 0.8 kg of oxygen a day and Apollo 11 carried about 50 kg for 3 astronauts (01:11-01:36); a 6-8 month station expedition would need over 1,000 kg, so stations make oxygen by electrolysis of recycled water (02:01-02:57); in microgravity bubbles cling to the electrodes, so the water is spun in a separator with many moving parts that can break (02:57-03:55); hydrogen is vented or combined with CO₂ to make methane and water; MOGA, a magnet-based design with no moving parts, is being researched for Mars (04:21-05:41).",
        "noteVi": "Đã kiểm tra ngày 21/11/2026: kênh TED-Ed, 6:11, 431.454 lượt xem, nhúng được. Đã đọc toàn bộ phụ đề: hệ thống tạo không khí bị hỏng và phi hành đoàn sửa cùng trung tâm điều khiển; mỗi người cần khoảng 0,8 kg oxy mỗi ngày; trạm tạo oxy bằng điện phân nước tái chế; trong vi trọng lực bọt khí bám vào điện cực nên cần máy tách có nhiều bộ phận chuyển động dễ hỏng; nghiên cứu MOGA không có bộ phận chuyển động cho sứ mệnh Sao Hỏa. Video tiếng Anh, có phụ đề tự động."
      },
      {
        "platform": "YouTube · Ấn tượng VTV",
        "title": "Cuộc sống không trọng lực của phi hành đoàn Artemis II bên trong tàu vũ trụ Orion",
        "url": "https://www.youtube.com/watch?v=lJJ_tpiclcc",
        "note": "Vietnamese video. Checked 2026-11-21 on the YouTube watch page: Ấn tượng VTV, 5:37 (337 s), 25,854 views, oEmbed 200, playable in embeds, Vietnamese narration (auto captions vi). Transcript read in full: the Artemis II crew live in about 9 m³ on Orion (00:35); food is rehydrated from packets (01:16); a water drop forms a sphere in microgravity (02:07); the waste-management fan jammed and the crew fixed it with mission control's help (03:11-03:55); when the toilet blocked again the crew used folding backup urine bags (03:55-04:17); the cabin was colder than expected and mission control adjusted fan speed and temperature (04:35-05:00); every problem on a test flight is a lesson for later missions (05:00-05:16). A news feature rather than a classroom lesson, so it supports the failure-planning ideas, not the numbers.",
        "noteVi": "Video tiếng Việt. Đã kiểm tra ngày 21/11/2026: kênh Ấn tượng VTV, 5:37, 25.854 lượt xem, nhúng được, lời bình tiếng Việt. Đã đọc toàn bộ phụ đề: phi hành đoàn Artemis II sống trong khoảng 9 m³; quạt của hệ thống xử lý chất thải bị kẹt và được sửa với sự hướng dẫn của trung tâm điều khiển; khi nhà vệ sinh lại tắc, phi hành đoàn dùng túi đựng nước tiểu dự phòng; khoang tàu lạnh hơn dự kiến nên trung tâm điều khiển chỉnh tốc độ quạt và nhiệt độ; mỗi sự cố trong chuyến bay thử là bài học cho các sứ mệnh sau."
      }
    ],
    "visualModel": {
      "description": "A space station is a nearly closed loop: water and oxygen are used, recycled and used again. Each astronaut uses about 0.8 kg of oxygen and 3.8 L of water and breathes out about 1 kg of CO₂ per day. The recycling rate decides how fast the water stock falls: at 90%, 4 astronauts lose 1.5 L a day; at 98% only 0.3 L. Real systems break and supply ships can be late, so engineers plan an emergency reserve (enough supplies for a number of days) and backups such as spare urine bags or a second machine, and they practise fixing faults with mission control.",
      "descriptionVi": "Trạm vũ trụ là một vòng gần như kín: nước và oxy được dùng, tái chế rồi dùng lại. Mỗi phi hành gia dùng khoảng 0,8 kg oxy và 3,8 L nước, thở ra khoảng 1 kg CO₂ mỗi ngày. Tỉ lệ tái chế quyết định dự trữ nước giảm nhanh hay chậm: ở 90%, 4 phi hành gia mất 1,5 L mỗi ngày; ở 98% chỉ còn 0,3 L. Thiết bị thật có thể hỏng và tàu tiếp tế có thể trễ, nên kỹ sư lên kế hoạch dự trữ khẩn cấp (đủ vật tư cho một số ngày) và thiết bị dự phòng như túi đựng nước tiểu dự phòng hay máy thứ hai, đồng thời luyện tập sửa lỗi cùng trung tâm điều khiển.",
      "glossary": [
        {
          "en": "closed loop",
          "vi": "vòng kín",
          "note": "a system that reuses its materials again and again, with very little coming in from outside"
        },
        {
          "en": "recycling rate",
          "vi": "tỉ lệ tái chế",
          "note": "the percentage of used water that is cleaned and used again"
        },
        {
          "en": "emergency reserve",
          "vi": "dự trữ khẩn cấp",
          "note": "extra supplies, counted in days, for when something goes wrong"
        },
        {
          "en": "redundancy",
          "vi": "dự phòng",
          "note": "a backup that takes over if the main equipment fails"
        },
        {
          "en": "mission control",
          "vi": "trung tâm điều khiển sứ mệnh",
          "note": "the team on Earth that monitors the spacecraft and helps the crew fix problems"
        }
      ]
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w6-sat-s2-closed-loop-lab-cc-4",
          "prompt": "In both videos a system breaks during a mission. Who helps the crew find and fix the problem?",
          "promptVi": "Trong cả hai video, một hệ thống bị hỏng giữa sứ mệnh. Ai giúp phi hành đoàn tìm và sửa lỗi?",
          "options": [
            "Mission control on Earth, working with the crew",
            "Nobody: the crew waits for the next mission",
            "A robot that is launched from Earth",
            "The crew must return to Earth at once"
          ],
          "optionsVi": [
            "Trung tâm điều khiển trên Trái Đất, cùng làm việc với phi hành đoàn",
            "Không ai cả: phi hành đoàn chờ sứ mệnh sau",
            "Một robot được phóng lên từ Trái Đất",
            "Phi hành đoàn phải trở về Trái Đất ngay"
          ],
          "correctIndex": 0,
          "explanation": "In the TED-Ed story the crew works with mission control to fix the air supply; in the VTV report mission control guides the Artemis II crew to fix the toilet fan and adjust the cabin temperature.",
          "explanationVi": "Trong câu chuyện của TED-Ed, phi hành đoàn cùng trung tâm điều khiển sửa hệ thống cấp khí; trong phóng sự VTV, trung tâm điều khiển hướng dẫn phi hành đoàn Artemis II sửa quạt nhà vệ sinh và chỉnh nhiệt độ khoang.",
          "hint": "Who watches the spacecraft from the ground all the time?",
          "hintVi": "Ai theo dõi tàu từ mặt đất suốt thời gian bay?",
          "teacherNote": "\"Return to Earth at once\" shows the student does not yet see that crews are trained to fix faults in flight.",
          "teacherNoteVi": "Chọn \"trở về ngay\" là chưa thấy phi hành đoàn được huấn luyện để sửa lỗi ngay khi đang bay."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-cc-5",
          "prompt": "Both videos show that liquids behave differently in microgravity. Which is true?",
          "promptVi": "Cả hai video cho thấy chất lỏng hoạt động khác đi trong vi trọng lực. Câu nào đúng?",
          "options": [
            "Bubbles do not float up and water drops pull into spheres, so equipment must be designed differently",
            "Water falls faster in space",
            "Liquids freeze instantly in space",
            "Bubbles rise faster in space"
          ],
          "optionsVi": [
            "Bọt khí không nổi lên và giọt nước co thành hình cầu, nên thiết bị phải được thiết kế khác",
            "Nước rơi nhanh hơn trong không gian",
            "Chất lỏng đóng băng ngay lập tức trong không gian",
            "Bọt khí nổi lên nhanh hơn trong không gian"
          ],
          "correctIndex": 0,
          "explanation": "TED-Ed shows bubbles clinging to the electrodes, so the oxygen machine needs a spinning separator; VTV shows a water drop forming a perfect sphere.",
          "explanationVi": "TED-Ed cho thấy bọt khí bám vào điện cực nên máy tạo oxy cần bộ tách quay; VTV cho thấy giọt nước co lại thành hình cầu hoàn hảo.",
          "hint": "Without gravity, what makes bubbles rise?",
          "hintVi": "Không có trọng lực thì điều gì làm bọt khí nổi lên?",
          "teacherNote": "\"Bubbles rise faster\" applies Earth thinking: bubbles rise only because gravity pulls the denser liquid down.",
          "teacherNoteVi": "Chọn \"bọt nổi nhanh hơn\" là suy nghĩ theo Trái Đất: bọt chỉ nổi vì trọng lực kéo chất lỏng nặng hơn xuống."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-cc-6",
          "prompt": "Why do engineers study every breakdown on the ISS and on test flights like Artemis II?",
          "promptVi": "Vì sao kỹ sư nghiên cứu mọi sự cố trên ISS và trong các chuyến bay thử như Artemis II?",
          "options": [
            "To design more reliable systems for long missions to the Moon and Mars",
            "To stop all space missions",
            "Because broken parts can be sold",
            "To make the spacecraft heavier"
          ],
          "optionsVi": [
            "Để thiết kế hệ thống đáng tin cậy hơn cho các sứ mệnh dài tới Mặt Trăng và Sao Hỏa",
            "Để dừng mọi sứ mệnh không gian",
            "Vì có thể bán các bộ phận hỏng",
            "Để làm tàu nặng hơn"
          ],
          "correctIndex": 0,
          "explanation": "TED-Ed explains that repairs on the ISS pushed engineers towards systems with no moving parts (MOGA); VTV says every problem on the test flight is a lesson for future missions.",
          "explanationVi": "TED-Ed giải thích rằng việc sửa chữa trên ISS thúc đẩy kỹ sư làm hệ thống không có bộ phận chuyển động (MOGA); VTV nói mỗi sự cố trong chuyến bay thử là bài học cho các sứ mệnh sau.",
          "hint": "Where is it much harder to get spare parts: the ISS or a trip to Mars?",
          "hintVi": "Ở đâu khó nhận phụ tùng hơn nhiều: ISS hay chuyến đi Sao Hỏa?",
          "teacherNote": "Any option other than reliability suggests the student sees failures as only bad news, not as information.",
          "teacherNoteVi": "Chọn phương án khác cho thấy học sinh chỉ coi sự cố là tin xấu, chưa coi đó là thông tin để cải tiến."
        }
      ],
      "openChecks": [
        {
          "id": "w6-sat-s2-closed-loop-lab-cc-3",
          "question": "The oxygen generator breaks. 60 kg of oxygen is left, there are 6 astronauts, and each uses 0.8 kg a day (the figure in the TED-Ed video). How many days do they have to repair it?",
          "questionVi": "Máy tạo oxy hỏng. Còn 60 kg oxy, có 6 phi hành gia, mỗi người dùng 0,8 kg mỗi ngày (con số trong video TED-Ed). Họ còn bao nhiêu ngày để sửa?",
          "answer": "60 ÷ (6 × 0.8) = 60 ÷ 4.8 = 12.5 days. Plan for 12 full days: round down to stay safe.",
          "answerVi": "60 : (6 × 0,8) = 60 : 4,8 = 12,5 ngày. Lên kế hoạch cho 12 ngày trọn: làm tròn xuống để an toàn.",
          "insight": "In safety planning, round towards the safe side.",
          "freeText": true,
          "teacherNote": "Answers of 75 days divide by 0.8 only and forget the crew of 6; 13 days rounds the wrong way for safety.",
          "teacherNoteVi": "Trả lời 75 ngày là chỉ chia cho 0,8 mà quên 6 người; 13 ngày là làm tròn sai hướng an toàn."
        }
      ],
      "flashcards": [
        {
          "id": "w6-sat-s2-fc-1",
          "front": "Closed loop",
          "frontVi": "Vòng kín",
          "back": "Materials are reused again and again; very little comes from outside",
          "backVi": "Vật chất được dùng lại nhiều lần; rất ít được đưa từ bên ngoài vào"
        },
        {
          "id": "w6-sat-s2-fc-2",
          "front": "Water lost per day",
          "frontVi": "Nước mất mỗi ngày",
          "back": "water used × (100% − recycling rate)",
          "backVi": "nước dùng × (100% − tỉ lệ tái chế)"
        },
        {
          "id": "w6-sat-s2-fc-3",
          "front": "Days a reserve lasts",
          "frontVi": "Dự trữ đủ dùng bao nhiêu ngày",
          "back": "reserve ÷ amount used per day (round down)",
          "backVi": "dự trữ : lượng dùng mỗi ngày (làm tròn xuống)"
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "Work out how long water and oxygen last in a closed loop, and plan for failures. Check your answers in the lab.",
      "descriptionVi": "Tính xem nước và oxy đủ dùng bao lâu trong một vòng kín, và lên kế hoạch cho sự cố. Kiểm tra đáp số bằng phòng thí nghiệm ảo.",
      "items": [
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-01",
          "prompt": "What does a \"closed system\" on a space station mean?",
          "promptVi": "'Hệ kín' trên trạm vũ trụ có nghĩa là gì?",
          "options": [
            "The station has no windows",
            "Nobody may enter or leave the station",
            "Materials are reused as much as possible, with very little exchange with the outside",
            "The hatches are always locked"
          ],
          "optionsVi": [
            "Trạm không có cửa sổ",
            "Không ai được ra vào trạm",
            "Vật chất được tái sử dụng tối đa, rất ít trao đổi với bên ngoài",
            "Cửa trạm luôn khóa"
          ],
          "correctIndex": 2,
          "explanation": "Water and oxygen are recycled again and again; only a small amount has to be sent from Earth.",
          "explanationVi": "Nước, oxy được tái chế lặp lại; chỉ một phần nhỏ phải bổ sung từ Trái Đất.",
          "hint": "Materials \"go round in a circle\" inside the station.",
          "hintVi": "Vật chất 'đi vòng tròn' bên trong trạm.",
          "wrongAnswerNote": "It is about how materials flow, not about doors or windows.",
          "wrongAnswerNoteVi": "Đây là khái niệm về dòng vật chất, không phải về cửa hay cửa sổ."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-02",
          "prompt": "When the crew gets bigger, how does the amount of CO₂ breathed out each day change?",
          "promptVi": "Khi tăng số phi hành gia, lượng CO₂ thải ra mỗi ngày thay đổi thế nào?",
          "options": [
            "It becomes 0",
            "It stays the same",
            "It goes down",
            "It goes up"
          ],
          "optionsVi": [
            "Bằng 0",
            "Không đổi",
            "Giảm",
            "Tăng"
          ],
          "correctIndex": 3,
          "explanation": "Total CO₂ = number of people × 1 kg a day, so it rises with the crew.",
          "explanationVi": "Tổng CO₂ = số người × 1 kg/ngày, tăng theo số người.",
          "hint": "Each person breathes out about 1 kg of CO₂ a day.",
          "hintVi": "Mỗi người thải khoảng 1 kg CO₂ mỗi ngày.",
          "wrongAnswerNote": "Every person breathes out CO₂, so more people means more CO₂.",
          "wrongAnswerNoteVi": "Mỗi người đều thở ra CO₂ nên thêm người thì thêm CO₂."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-03",
          "prompt": "If the water recycling system is switched off, what happens to the water stock?",
          "promptVi": "Nếu tắt hệ thống tái chế nước, dự trữ nước sẽ thế nào?",
          "options": [
            "It falls more slowly",
            "It stays the same",
            "It goes up",
            "It falls much faster"
          ],
          "optionsVi": [
            "Giảm chậm hơn",
            "Không đổi",
            "Tăng lên",
            "Giảm nhanh hơn nhiều"
          ],
          "correctIndex": 3,
          "explanation": "All the water used is lost, so the stock runs out much faster.",
          "explanationVi": "Toàn bộ nước dùng bị mất nên dự trữ cạn nhanh hơn rất nhiều.",
          "hint": "Compare losing 2% with losing 100% each day.",
          "hintVi": "So sánh mất 2% với mất 100% mỗi ngày.",
          "wrongAnswerNote": "Without recycling, every litre used is gone.",
          "wrongAnswerNoteVi": "Không tái chế thì mọi lít nước dùng đều mất đi."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-04",
          "prompt": "3 astronauts each use 0.8 kg of O₂ a day. How much oxygen do they need in 7 days?",
          "promptVi": "3 phi hành gia, mỗi người dùng 0,8 kg O₂/ngày. Trong 7 ngày cần tổng cộng bao nhiêu oxy?",
          "options": [
            "16.8 kg",
            "2.4 kg",
            "5.6 kg",
            "21 kg"
          ],
          "optionsVi": [
            "16,8 kg",
            "2,4 kg",
            "5,6 kg",
            "21 kg"
          ],
          "correctIndex": 0,
          "explanation": "3 × 0.8 × 7 = 16.8 kg.",
          "explanationVi": "3 × 0,8 × 7 = 16,8 kg.",
          "hint": "Multiply: people × kg × days.",
          "hintVi": "Nhân: người × kg × ngày.",
          "wrongAnswerNote": "2.4 kg is one day only; 5.6 kg is one person only; 21 kg uses 1 kg per person per day (the CO₂ figure).",
          "wrongAnswerNoteVi": "2,4 kg là chỉ một ngày; 5,6 kg là chỉ một người; 21 kg là dùng 1 kg/người/ngày (số của CO₂)."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-05",
          "prompt": "3 astronauts each breathe out 1 kg of CO₂ a day. How much CO₂ must be removed in 7 days?",
          "promptVi": "3 phi hành gia, mỗi người thải 1 kg CO₂/ngày. Trong 7 ngày, hệ thống phải loại bỏ bao nhiêu CO₂?",
          "options": [
            "21 kg",
            "3 kg",
            "10 kg",
            "7 kg"
          ],
          "optionsVi": [
            "21 kg",
            "3 kg",
            "10 kg",
            "7 kg"
          ],
          "correctIndex": 0,
          "explanation": "3 × 1 × 7 = 21 kg.",
          "explanationVi": "3 × 1 × 7 = 21 kg.",
          "hint": "Multiply the people, the mass per day and the days.",
          "hintVi": "Nhân số người, khối lượng mỗi ngày và số ngày.",
          "wrongAnswerNote": "7 kg is one person; 3 kg is one day; 10 kg adds 3 + 7.",
          "wrongAnswerNoteVi": "7 kg là một người; 3 kg là một ngày; 10 kg là cộng 3 + 7."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-06",
          "prompt": "There is 24 kg of O₂ in reserve, 4 astronauts, and each uses 0.8 kg a day. How many days does the reserve last?",
          "promptVi": "Dự trữ 24 kg O₂, 4 người, mỗi người 0,8 kg/ngày. Dự trữ đủ dùng bao nhiêu ngày?",
          "options": [
            "30 days",
            "7.5 days",
            "8 days",
            "6 days"
          ],
          "optionsVi": [
            "30 ngày",
            "7,5 ngày",
            "8 ngày",
            "6 ngày"
          ],
          "correctIndex": 1,
          "explanation": "4 × 0.8 = 3.2 kg a day; 24 ÷ 3.2 = 7.5 days.",
          "explanationVi": "4 × 0,8 = 3,2 kg/ngày; 24 ÷ 3,2 = 7,5 ngày.",
          "hint": "Work out the total O₂ used per day first.",
          "hintVi": "Tính tổng O₂ dùng mỗi ngày trước.",
          "wrongAnswerNote": "6 days divides 24 by 4 and forgets the 0.8; 30 days divides 24 by 0.8 and forgets the crew.",
          "wrongAnswerNoteVi": "6 ngày là chia 24 cho 4 mà quên 0,8; 30 ngày là chia 24 cho 0,8 mà quên số người."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-07",
          "prompt": "The station uses 15 L of water a day and recycles 90%. How much water is lost each day?",
          "promptVi": "Trạm dùng 15 L nước/ngày, tái chế 90%. Mỗi ngày mất đi bao nhiêu nước?",
          "options": [
            "1.5 L",
            "0.15 L",
            "13.5 L",
            "15 L"
          ],
          "optionsVi": [
            "1,5 L",
            "0,15 L",
            "13,5 L",
            "15 L"
          ],
          "correctIndex": 0,
          "explanation": "15 × 0.10 = 1.5 L a day.",
          "explanationVi": "15 × 0,10 = 1,5 L mỗi ngày.",
          "hint": "The lost part is 10%.",
          "hintVi": "Phần mất là 10%.",
          "wrongAnswerNote": "13.5 L is the part that is recycled; 0.15 L would be 1%.",
          "wrongAnswerNoteVi": "13,5 L là phần tái chế được; 0,15 L là tính 1%."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-08",
          "prompt": "Continuing: 30 L is left in reserve. With no supply ship, how many days can the station last?",
          "promptVi": "Tiếp câu trước: dự trữ còn 30 L. Không có tiếp tế, trạm duy trì được bao nhiêu ngày?",
          "options": [
            "200 days",
            "2 days",
            "30 days",
            "20 days"
          ],
          "optionsVi": [
            "200 ngày",
            "2 ngày",
            "30 ngày",
            "20 ngày"
          ],
          "correctIndex": 3,
          "explanation": "30 ÷ 1.5 = 20 days.",
          "explanationVi": "30 ÷ 1,5 = 20 ngày.",
          "hint": "Divide the reserve by the amount lost each day.",
          "hintVi": "Chia dự trữ cho lượng mất mỗi ngày.",
          "wrongAnswerNote": "2 days uses 15 L a day (forgets recycling); 30 days uses 1 L a day.",
          "wrongAnswerNoteVi": "2 ngày là dùng 15 L/ngày (quên tái chế); 30 ngày là dùng 1 L/ngày."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-09",
          "prompt": "The recycling rate goes up from 90% to 98% (still 15 L a day, 30 L in reserve). How many days can the station last now?",
          "promptVi": "Nâng tái chế từ 90% lên 98% (vẫn dùng 15 L/ngày, dự trữ 30 L). Trạm duy trì được bao nhiêu ngày?",
          "options": [
            "300 days",
            "20 days",
            "50 days",
            "100 days"
          ],
          "optionsVi": [
            "300 ngày",
            "20 ngày",
            "50 ngày",
            "100 ngày"
          ],
          "correctIndex": 3,
          "explanation": "15 × 0.02 = 0.3 L a day; 30 ÷ 0.3 = 100 days, five times longer.",
          "explanationVi": "15 × 0,02 = 0,3 L/ngày; 30 ÷ 0,3 = 100 ngày, gấp 5 lần.",
          "hint": "The daily loss is now 2% of 15 L.",
          "hintVi": "Mất mỗi ngày bây giờ là 2% của 15 L.",
          "wrongAnswerNote": "20 days is the answer for 90%; 300 days uses 0.1 L a day.",
          "wrongAnswerNoteVi": "20 ngày là kết quả với 90%; 300 ngày là dùng 0,1 L/ngày."
        },
        {
          "id": "w6-sat-s2-closed-loop-lab-pq-10",
          "prompt": "Why do engineers always design an emergency reserve bigger than the calculation says?",
          "promptVi": "Vì sao kỹ sư luôn thiết kế dự trữ khẩn cấp lớn hơn kết quả tính toán?",
          "options": [
            "Equipment can break and supply ships can be late",
            "Because calculations are always wrong",
            "Because extra looks nicer",
            "Because astronauts drink more when they are happy"
          ],
          "optionsVi": [
            "Thiết bị có thể hỏng và tàu tiếp tế có thể bị trễ",
            "Vì tính toán luôn sai",
            "Vì dư thừa thì đẹp hơn",
            "Vì phi hành gia uống nhiều hơn khi vui"
          ],
          "correctIndex": 0,
          "explanation": "A safety margin lets the station survive breakdowns and delays.",
          "explanationVi": "Biên an toàn giúp trạm sống sót qua sự cố và chậm trễ.",
          "hint": "What happens if the supply ship's launch is delayed?",
          "hintVi": "Điều gì xảy ra nếu tàu tiếp tế bị hoãn phóng?",
          "wrongAnswerNote": "The calculations are right, but real missions have risks nobody can predict exactly.",
          "wrongAnswerNoteVi": "Tính toán đúng nhưng thực tế có rủi ro không lường trước."
        }
      ]
    },
    "session": 2,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 3: Trạm không gian & Hỗ trợ sự sống",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "YouTube · TED-Ed",
        "title": "How does the space station never run out of oxygen?",
        "url": "https://www.youtube.com/watch?v=5ljV0Vxu00M",
        "searchQuery": "TED-Ed How does the space station never run out of oxygen",
        "timestampRange": "00:00 - 06:11",
        "verified": true,
        "visualFocus": "The failure alert at the start (00:06) and the bubble separator in microgravity (02:57-03:55).",
        "visualFocusVi": "Cảnh báo sự cố ở đầu video (00:06) và bộ tách bọt khí trong vi trọng lực (02:57-03:55).",
        "verification": "Checked 2026-11-21 on the YouTube watch page: TED-Ed, 6:11 (371 s), 431,454 views, oEmbed 200, playable in embeds. Transcript read in full: an air-supply failure that the crew fixes with mission control (00:06-00:36); each astronaut needs about 0.8 kg of oxygen a day and Apollo 11 carried about 50 kg for 3 astronauts (01:11-01:36); a 6-8 month station expedition would need over 1,000 kg, so stations make oxygen by electrolysis of recycled water (02:01-02:57); in microgravity bubbles cling to the electrodes, so the water is spun in a separator with many moving parts that can break (02:57-03:55); hydrogen is vented or combined with CO₂ to make methane and water; MOGA, a magnet-based design with no moving parts, is being researched for Mars (04:21-05:41).",
        "verificationVi": "Đã kiểm tra ngày 21/11/2026: kênh TED-Ed, 6:11, 431.454 lượt xem, nhúng được. Đã đọc toàn bộ phụ đề: hệ thống tạo không khí bị hỏng và phi hành đoàn sửa cùng trung tâm điều khiển; mỗi người cần khoảng 0,8 kg oxy mỗi ngày; trạm tạo oxy bằng điện phân nước tái chế; trong vi trọng lực bọt khí bám vào điện cực nên cần máy tách có nhiều bộ phận chuyển động dễ hỏng; nghiên cứu MOGA không có bộ phận chuyển động cho sứ mệnh Sao Hỏa. Video tiếng Anh, có phụ đề tự động."
      },
      {
        "language": "vi",
        "platform": "YouTube · Ấn tượng VTV",
        "title": "Cuộc sống không trọng lực của phi hành đoàn Artemis II bên trong tàu vũ trụ Orion",
        "url": "https://www.youtube.com/watch?v=lJJ_tpiclcc",
        "searchQuery": "Ấn tượng VTV Artemis II tàu Orion cuộc sống không trọng lực",
        "timestampRange": "00:00 - 05:37",
        "verified": true,
        "visualFocus": "The jammed waste-system fan fixed with mission control (03:11) and the backup urine bags (03:55).",
        "visualFocusVi": "Quạt hệ thống xử lý chất thải bị kẹt được sửa cùng trung tâm điều khiển (03:11) và túi đựng nước tiểu dự phòng (03:55).",
        "verification": "Vietnamese video. Checked 2026-11-21 on the YouTube watch page: Ấn tượng VTV, 5:37 (337 s), 25,854 views, oEmbed 200, playable in embeds, Vietnamese narration (auto captions vi). Transcript read in full: the Artemis II crew live in about 9 m³ on Orion (00:35); food is rehydrated from packets (01:16); a water drop forms a sphere in microgravity (02:07); the waste-management fan jammed and the crew fixed it with mission control's help (03:11-03:55); when the toilet blocked again the crew used folding backup urine bags (03:55-04:17); the cabin was colder than expected and mission control adjusted fan speed and temperature (04:35-05:00); every problem on a test flight is a lesson for later missions (05:00-05:16). A news feature rather than a classroom lesson, so it supports the failure-planning ideas, not the numbers.",
        "verificationVi": "Video tiếng Việt. Đã kiểm tra ngày 21/11/2026: kênh Ấn tượng VTV, 5:37, 25.854 lượt xem, nhúng được, lời bình tiếng Việt. Đã đọc toàn bộ phụ đề: phi hành đoàn Artemis II sống trong khoảng 9 m³; quạt của hệ thống xử lý chất thải bị kẹt và được sửa với sự hướng dẫn của trung tâm điều khiển; khi nhà vệ sinh lại tắc, phi hành đoàn dùng túi đựng nước tiểu dự phòng; khoang tàu lạnh hơn dự kiến nên trung tâm điều khiển chỉnh tốc độ quạt và nhiệt độ; mỗi sự cố trong chuyến bay thử là bài học cho các sứ mệnh sau."
      }
    ]
  },
  {
    "id": "w6-sun-s2-mars-habitat",
    "status": "ready",
    "week": 6,
    "day": "Sunday",
    "weekLabel": "Week 6 · Term 4",
    "date": "2026-11-15",
    "subject": "stem",
    "title": "Hands-on Engineer: Designing a Habitat for a Long Mission",
    "titleVi": "Kỹ sư thực chiến: Thiết kế trạm cho sứ mệnh dài ngày",
    "learningIntentions": [
      "Explain why a Mars crew cannot depend on supply ships the way the ISS crew does.",
      "Use the lab to size a greenhouse and a water recycler for a 210-day trip.",
      "Weigh trade-offs: plants, backup equipment and reserves all add launch mass."
    ],
    "learningIntentionsVi": [
      "Giải thích vì sao phi hành đoàn Sao Hỏa không thể trông vào tàu tiếp tế như phi hành đoàn ISS.",
      "Dùng phòng thí nghiệm ảo để tính diện tích nhà kính và tỉ lệ tái chế nước cho hành trình 210 ngày.",
      "Cân nhắc đánh đổi: cây trồng, thiết bị dự phòng và dự trữ đều làm tăng khối lượng phóng."
    ],
    "video": {
      "title": "Samantha Cristoforetti interviews MELiSSA scientists from space (ESA)",
      "titleVi": "Samantha Cristoforetti phỏng vấn các nhà khoa học MELiSSA từ vũ trụ (ESA, tiếng Anh)",
      "videoUrlEn": "ynv60pm6QdU",
      "videoUrlVi": "",
      "durationMinutes": 9
    },
    "requireSimulator": true,
    "virtualLab": {
      "src": "/simulator/space_station_lab.html?mode=mars",
      "missions": [
        {
          "id": "w6-sun-s2-sim-1",
          "task": "4 astronauts and 5 reserve days. Set the water recycling rate to 90%: on which day does the water run out? Now try 98%.",
          "taskVi": "4 phi hành gia và 5 ngày dự trữ. Đặt tỉ lệ tái chế nước 90%: nước cạn vào ngày nào? Sau đó thử 98%.",
          "expected": "At 90% the water runs out on day 50. At 98% it lasts all 210 days, with about 12 L left.",
          "expectedVi": "Ở 90%, nước cạn vào ngày 50. Ở 98%, nước đủ dùng cả 210 ngày, còn khoảng 12 L."
        },
        {
          "id": "w6-sun-s2-sim-2",
          "task": "Turn the oxygen generator down to 0. How many m² of plants keep the oxygen steady for 4 astronauts?",
          "taskVi": "Giảm máy tạo oxy xuống 0. Cần bao nhiêu m² cây trồng để oxy của 4 phi hành gia không đổi?",
          "expected": "80 m² (4 × 0.8 kg ÷ 0.04 kg per m²). With 75 m² the oxygen runs out on day 80.",
          "expectedVi": "80 m² (4 × 0,8 kg : 0,04 kg mỗi m²). Với 75 m², oxy cạn vào ngày 80."
        },
        {
          "id": "w6-sun-s2-sim-3",
          "task": "Choose \"Main oxygen generator breaks\" (generator back at 3.2). With no backup and 5 reserve days, when does the oxygen run out? Then put a backup generator on board.",
          "taskVi": "Chọn \"Máy tạo oxy chính hỏng\" (máy tạo oxy đặt lại 3,2). Không có máy dự phòng và 5 ngày dự trữ, oxy cạn vào ngày nào? Sau đó mang theo máy dự phòng.",
          "expected": "Without a backup the oxygen runs out on day 65, five days after the failure. With the backup it lasts all 210 days.",
          "expectedVi": "Không có máy dự phòng, oxy cạn vào ngày 65, năm ngày sau khi máy hỏng. Có máy dự phòng, oxy đủ dùng cả 210 ngày."
        }
      ],
      "assumptions": "Simplified teaching values: oxygen 0.8 kg, CO₂ 1.0 kg and water 3.8 L per astronaut per day. Plants make 0.04 kg of oxygen per m² per day. No supply ship for 210 days.",
      "assumptionsVi": "Số liệu đơn giản hóa để dạy học: mỗi phi hành gia dùng 0,8 kg oxy, thải 1,0 kg CO₂ và cần 3,8 L nước mỗi ngày. Cây tạo 0,04 kg oxy trên mỗi m² mỗi ngày. Không có tàu tiếp tế trong 210 ngày.",
      "extensions": []
    },
    "teacherResources": [
      {
        "platform": "YouTube · European Space Agency, ESA",
        "title": "Samantha Cristoforetti interviews Melissa scientists from space",
        "url": "https://www.youtube.com/watch?v=ynv60pm6QdU",
        "note": "Checked 2026-11-21 on the YouTube watch page: European Space Agency, ESA, 8:39 (519 s), 6,530 views, oEmbed 200, playable in embeds. Transcript read in full: Samantha Cristoforetti explains how the ISS protects the crew from vacuum, temperature extremes and radiation (00:00-01:08); the ISS gets oxygen partly from supply ships and partly from electrolysis, food completely from supply ships, and recycles condensate and urine (01:08-01:57); deep-space crews cannot rely on resupply (01:57); MELiSSA scientists use the bacterium spirulina to take in CO₂ and produce oxygen (02:22-04:39); higher plants such as lettuce, tomatoes, soybean and wheat would provide food, oxygen and water in an artificial ecosystem (07:05-07:33).",
        "noteVi": "Đã kiểm tra ngày 21/11/2026: kênh European Space Agency, ESA, 8:39, 6.530 lượt xem, nhúng được. Đã đọc toàn bộ phụ đề: ISS nhận thức ăn hoàn toàn từ tàu tiếp tế, oxy một phần từ tàu tiếp tế và một phần từ điện phân, tái chế hơi nước và nước tiểu; trong không gian xa không thể trông vào tiếp tế; dự án MELiSSA dùng vi khuẩn spirulina hấp thụ CO₂ và tạo oxy; cây trồng (rau diếp, cà chua, đậu tương, lúa mì) sẽ cung cấp thức ăn, oxy và nước trong một hệ sinh thái nhân tạo. Video tiếng Anh, chưa có phiên bản tiếng Việt."
      }
    ],
    "visualModel": {
      "description": "A Moon or Mars base cannot wait for a supply ship every few months like the ISS. On the 210-day trip to Mars everything must be carried, recycled or grown. Plants and algae such as spirulina take in CO₂ and give out oxygen, and plants also make food and help recycle water. Engineers use local resources where they can (ISRU), such as water ice in dark craters on the Moon, and use water or soil as radiation shielding. Every choice is a trade-off: a greenhouse, a backup machine or a bigger reserve keeps the crew safer but adds mass to the launch.",
      "descriptionVi": "Trạm trên Mặt Trăng hay Sao Hỏa không thể chờ tàu tiếp tế vài tháng một lần như ISS. Trên hành trình 210 ngày tới Sao Hỏa, mọi thứ phải được mang theo, tái chế hoặc tự trồng. Cây xanh và vi tảo như spirulina hấp thụ CO₂ và thải ra oxy; cây còn tạo thức ăn và giúp tái chế nước. Kỹ sư tận dụng tài nguyên tại chỗ (ISRU) khi có thể, như băng nước trong các hố tối trên Mặt Trăng, và dùng nước hoặc đất làm lớp chắn bức xạ. Mỗi lựa chọn là một sự đánh đổi: nhà kính, máy dự phòng hay dự trữ lớn hơn giúp phi hành đoàn an toàn hơn nhưng làm tàu nặng hơn khi phóng.",
      "glossary": [
        {
          "en": "ISRU",
          "vi": "sử dụng tài nguyên tại chỗ",
          "note": "In-Situ Resource Utilization: using materials found at the destination instead of bringing everything from Earth"
        },
        {
          "en": "photosynthesis",
          "vi": "quang hợp",
          "note": "plants use CO₂, water and light to make sugar and give out oxygen"
        },
        {
          "en": "spirulina",
          "vi": "tảo xoắn spirulina",
          "note": "a green microorganism that MELiSSA uses to turn CO₂ into oxygen"
        },
        {
          "en": "redundancy",
          "vi": "dự phòng",
          "note": "a backup that takes over if the main equipment fails"
        },
        {
          "en": "trade-off",
          "vi": "sự đánh đổi",
          "note": "gaining one thing by giving up another, such as safety versus launch mass"
        }
      ]
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w6-sun-s2-mars-habitat-cc-4",
          "prompt": "Samantha Cristoforetti says the ISS crew relies on supply ships for some things. Which do they rely on completely?",
          "promptVi": "Samantha Cristoforetti nói phi hành đoàn ISS trông vào tàu tiếp tế cho một số thứ. Họ hoàn toàn phụ thuộc vào tàu tiếp tế về thứ gì?",
          "options": [
            "Food",
            "Water",
            "Oxygen",
            "Air pressure"
          ],
          "optionsVi": [
            "Thức ăn",
            "Nước",
            "Oxy",
            "Áp suất không khí"
          ],
          "correctIndex": 0,
          "explanation": "All the food comes from Earth. Oxygen is partly made on board by electrolysis, and most water is recycled from condensate and urine.",
          "explanationVi": "Toàn bộ thức ăn được gửi từ Trái Đất. Oxy được tạo một phần trên trạm bằng điện phân, còn phần lớn nước được tái chế từ hơi nước ngưng tụ và nước tiểu.",
          "hint": "Which of these does the ISS not make or recycle at all?",
          "hintVi": "Thứ nào ISS hoàn toàn không tự tạo hay tái chế được?",
          "teacherNote": "Choosing water or oxygen shows the student has missed that both are partly made or recycled on board.",
          "teacherNoteVi": "Chọn nước hoặc oxy là chưa nhớ rằng cả hai đều được tạo hoặc tái chế một phần trên trạm."
        },
        {
          "id": "w6-sun-s2-mars-habitat-cc-5",
          "prompt": "What does the green microorganism spirulina do in the MELiSSA research?",
          "promptVi": "Vi sinh vật màu xanh spirulina làm gì trong nghiên cứu MELiSSA?",
          "options": [
            "It takes in CO₂ and produces oxygen",
            "It filters urine into drinking water",
            "It shields the station from radiation",
            "It makes rocket fuel"
          ],
          "optionsVi": [
            "Hấp thụ CO₂ và tạo ra oxy",
            "Lọc nước tiểu thành nước uống",
            "Che chắn bức xạ cho trạm",
            "Tạo nhiên liệu tên lửa"
          ],
          "correctIndex": 0,
          "explanation": "The scientists show spirulina using the CO₂ we breathe out and making bubbles of pure oxygen. It is also nutritious.",
          "explanationVi": "Các nhà khoa học cho thấy spirulina dùng CO₂ con người thở ra và tạo bọt oxy tinh khiết. Nó cũng rất bổ dưỡng.",
          "hint": "It does the same job as plants in photosynthesis.",
          "hintVi": "Nó làm cùng việc với cây xanh trong quang hợp.",
          "teacherNote": "\"Filters urine\" mixes up spirulina with the water recovery system.",
          "teacherNoteVi": "Chọn \"lọc nước tiểu\" là nhầm spirulina với hệ thống thu hồi nước."
        },
        {
          "id": "w6-sun-s2-mars-habitat-cc-6",
          "prompt": "Why must a crew in deep space, for example on the way to Mars, depend much less on resupply than the ISS crew?",
          "promptVi": "Vì sao phi hành đoàn ở không gian xa, ví dụ trên đường tới Sao Hỏa, phải ít phụ thuộc vào tiếp tế hơn nhiều so với phi hành đoàn ISS?",
          "options": [
            "Supply ships cannot reach them quickly or often",
            "Mars has plenty of food ready to eat",
            "Astronauts need less oxygen on long trips",
            "Supply ships are not allowed to fly beyond the Moon"
          ],
          "optionsVi": [
            "Tàu tiếp tế không thể đến nhanh hay thường xuyên",
            "Sao Hỏa có sẵn nhiều thức ăn",
            "Phi hành gia cần ít oxy hơn trong chuyến đi dài",
            "Tàu tiếp tế không được phép bay xa hơn Mặt Trăng"
          ],
          "correctIndex": 0,
          "explanation": "Far from Earth there is no constant resupply, so the crew must recycle and grow what they need.",
          "explanationVi": "Ở xa Trái Đất không có tiếp tế thường xuyên, nên phi hành đoàn phải tái chế và tự trồng những gì cần.",
          "hint": "How long does a supply ship take to reach the ISS, and how long to reach Mars?",
          "hintVi": "Tàu tiếp tế đến ISS mất bao lâu, đến Sao Hỏa mất bao lâu?",
          "teacherNote": "\"Need less oxygen\" is false: each astronaut needs about the same every day, wherever they are.",
          "teacherNoteVi": "Chọn \"cần ít oxy hơn\" là sai: mỗi phi hành gia cần lượng oxy gần như nhau mỗi ngày dù ở đâu."
        },
        {
          "id": "w6-sun-s2-mars-habitat-cc-7",
          "prompt": "MELiSSA's final goal is an artificial ecosystem with plants such as lettuce, tomatoes and wheat. What three things can these plants provide?",
          "promptVi": "Mục tiêu cuối cùng của MELiSSA là một hệ sinh thái nhân tạo với các loại cây như rau diếp, cà chua và lúa mì. Những cây này cung cấp ba thứ gì?",
          "options": [
            "Food, oxygen and water",
            "Electricity, fuel and metal",
            "Radiation, heat and light",
            "Only decoration"
          ],
          "optionsVi": [
            "Thức ăn, oxy và nước",
            "Điện, nhiên liệu và kim loại",
            "Bức xạ, nhiệt và ánh sáng",
            "Chỉ để trang trí"
          ],
          "correctIndex": 0,
          "explanation": "The project coordinator says higher plants can produce food, oxygen and water for the crew.",
          "explanationVi": "Điều phối viên dự án nói các loại cây có thể tạo thức ăn, oxy và nước cho phi hành đoàn.",
          "hint": "Think about what you eat, breathe and drink.",
          "hintVi": "Nghĩ về những gì em ăn, thở và uống.",
          "teacherNote": "Any other choice shows the student has not linked plants with the three life-support needs.",
          "teacherNoteVi": "Chọn phương án khác là chưa nối cây trồng với ba nhu cầu hỗ trợ sự sống."
        }
      ],
      "openChecks": [
        {
          "id": "w6-sun-s2-mars-habitat-cc-3",
          "question": "For the Mars trip, would you take two identical small CO₂ scrubbers or one big one that does the same job? Explain, using what you saw in the lab when the generator broke.",
          "questionVi": "Cho chuyến đi Sao Hỏa, em sẽ mang hai máy lọc CO₂ nhỏ giống nhau hay một máy lớn làm cùng việc? Giải thích, dựa vào điều em thấy trong phòng thí nghiệm khi máy tạo oxy hỏng.",
          "answer": "Two small ones (redundancy): if one breaks, the other keeps working while it is repaired. In the lab, without a backup generator the oxygen ran out 5 days after the failure; with a backup it lasted all 210 days. The cost is extra launch mass.",
          "answerVi": "Hai máy nhỏ (dự phòng): nếu một máy hỏng, máy kia vẫn hoạt động trong lúc sửa. Trong phòng thí nghiệm, không có máy dự phòng thì oxy cạn 5 ngày sau khi máy hỏng; có máy dự phòng thì đủ dùng cả 210 ngày. Cái giá là tàu nặng hơn khi phóng.",
          "insight": "Redundancy trades launch mass for safety.",
          "freeText": true,
          "teacherNote": "\"One big one\" answers often focus on simplicity; ask what happens on day 61 if it breaks.",
          "teacherNoteVi": "Học sinh chọn \"một máy lớn\" thường nghĩ đến sự đơn giản; hãy hỏi chuyện gì xảy ra vào ngày 61 nếu nó hỏng."
        }
      ],
      "flashcards": [
        {
          "id": "w6-sun-s2-fc-1",
          "front": "ISRU",
          "frontVi": "ISRU",
          "back": "In-Situ Resource Utilization: use what you find at the destination",
          "backVi": "Sử dụng tài nguyên tại chỗ: tận dụng những gì có ở nơi đến"
        },
        {
          "id": "w6-sun-s2-fc-2",
          "front": "Photosynthesis",
          "frontVi": "Quang hợp",
          "back": "CO₂ + water + light → sugar + oxygen",
          "backVi": "CO₂ + nước + ánh sáng → đường + oxy"
        },
        {
          "id": "w6-sun-s2-fc-3",
          "front": "Redundancy",
          "frontVi": "Dự phòng",
          "back": "A backup ready to take over when the main equipment fails",
          "backVi": "Thiết bị thay thế sẵn sàng khi thiết bị chính hỏng"
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "Design choices for a long mission: plants, water, backups and their cost. Check the numbers in the Mars lab.",
      "descriptionVi": "Các lựa chọn thiết kế cho sứ mệnh dài ngày: cây trồng, nước, thiết bị dự phòng và chi phí. Kiểm tra các con số trong phòng thí nghiệm Sao Hỏa.",
      "items": [
        {
          "id": "w6-sun-s2-mars-habitat-pq-01",
          "prompt": "What does ISRU mean?",
          "promptVi": "ISRU nghĩa là gì?",
          "options": [
            "International Space Station",
            "In-Situ Resource Utilization (using local resources)",
            "The name of a rocket",
            "A radio communication system"
          ],
          "optionsVi": [
            "Trạm vũ trụ quốc tế",
            "Sử dụng tài nguyên tại chỗ (In-Situ Resource Utilization)",
            "Tên một tên lửa",
            "Hệ thống liên lạc vô tuyến"
          ],
          "correctIndex": 1,
          "explanation": "Using the resources available at the destination instead of bringing everything from Earth.",
          "explanationVi": "Dùng tài nguyên có sẵn ở nơi đến thay vì mang hết từ Trái Đất.",
          "hint": "\"In situ\" means \"in place\".",
          "hintVi": "'In-situ' nghĩa là 'tại chỗ'.",
          "wrongAnswerNote": "The International Space Station is the ISS; ISRU is not the name of a rocket.",
          "wrongAnswerNoteVi": "Trạm vũ trụ quốc tế là ISS; ISRU không phải tên tên lửa."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-02",
          "prompt": "Where might water be found on the Moon?",
          "promptVi": "Nguồn nước tiềm năng trên Mặt Trăng ở đâu?",
          "options": [
            "In salty seas",
            "As ice in permanently dark craters near the poles",
            "In rain",
            "In underground rivers"
          ],
          "optionsVi": [
            "Biển nước mặn",
            "Băng trong các hố luôn tối ở vùng cực",
            "Mưa",
            "Sông ngầm"
          ],
          "correctIndex": 1,
          "explanation": "The floors of craters near the poles are always in shadow and cold enough to keep water ice.",
          "explanationVi": "Đáy các hố ở vùng cực luôn trong bóng tối, đủ lạnh để giữ băng nước.",
          "hint": "Which places on the Moon never get any sunlight?",
          "hintVi": "Nơi nào trên Mặt Trăng không bao giờ được chiếu sáng?",
          "wrongAnswerNote": "The Moon has no rivers, rain or liquid seas.",
          "wrongAnswerNoteVi": "Mặt Trăng không có sông, mưa hay biển nước lỏng."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-03",
          "prompt": "What is the word equation for photosynthesis?",
          "promptVi": "Phương trình chữ của quang hợp là gì?",
          "options": [
            "CO₂ + water + light → sugar + O₂",
            "Water → hydrogen + oxygen",
            "O₂ + sugar → CO₂ + water",
            "CO₂ → carbon + oxygen"
          ],
          "optionsVi": [
            "CO₂ + nước + ánh sáng → đường + O₂",
            "Nước → hydro + oxy",
            "O₂ + đường → CO₂ + nước",
            "CO₂ → carbon + oxy"
          ],
          "correctIndex": 0,
          "explanation": "Plants use CO₂, water and light to make sugar and give out O₂.",
          "explanationVi": "Cây dùng CO₂, nước và ánh sáng để tạo đường và thải O₂.",
          "hint": "What do plants take in, and what do they give out?",
          "hintVi": "Cây 'ăn' gì và 'thải' gì?",
          "wrongAnswerNote": "O₂ + sugar → CO₂ + water is respiration (the reverse); water → H₂ + O₂ is electrolysis.",
          "wrongAnswerNoteVi": "Phương án đầu là hô hấp (ngược quang hợp); nước → H₂ + O₂ là điện phân."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-04",
          "prompt": "One person needs 0.8 kg of O₂ a day. Suppose 1 m² of plants makes 0.04 kg of O₂ a day. How many m² of plants does one person need?",
          "promptVi": "Một người cần 0,8 kg O₂/ngày. Giả sử 1 m² cây tạo 0,04 kg O₂/ngày. Cần bao nhiêu m² cây để đủ cho 1 người?",
          "options": [
            "32 m²",
            "20 m²",
            "2 m²",
            "0.8 m²"
          ],
          "optionsVi": [
            "32 m²",
            "20 m²",
            "2 m²",
            "0,8 m²"
          ],
          "correctIndex": 1,
          "explanation": "0.8 ÷ 0.04 = 20 m².",
          "explanationVi": "0,8 ÷ 0,04 = 20 m².",
          "hint": "Divide the need by the amount made per m².",
          "hintVi": "Chia nhu cầu cho lượng tạo ra trên mỗi m².",
          "wrongAnswerNote": "2 m² misplaces the decimal point; 32 multiplies instead of dividing.",
          "wrongAnswerNoteVi": "2 m² là chia sai dấu phẩy; 32 là nhân thay vì chia."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-05",
          "prompt": "Using the same assumption, how many m² of plants does a crew of 4 need?",
          "promptVi": "Với giả định ở câu trước, đội 4 người cần bao nhiêu m² cây?",
          "options": [
            "160 m²",
            "80 m²",
            "40 m²",
            "20 m²"
          ],
          "optionsVi": [
            "160 m²",
            "80 m²",
            "40 m²",
            "20 m²"
          ],
          "correctIndex": 1,
          "explanation": "20 × 4 = 80 m², about the size of a large classroom. The Mars lab shows the same answer.",
          "explanationVi": "20 × 4 = 80 m², bằng khoảng một lớp học lớn.",
          "hint": "Multiply the area for one person by the number of people.",
          "hintVi": "Nhân diện tích cho 1 người với số người.",
          "wrongAnswerNote": "20 m² is enough for only 1 person; 160 m² doubles it again for no reason.",
          "wrongAnswerNoteVi": "20 m² chỉ đủ 1 người; 160 m² là nhân đôi thừa."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-06",
          "prompt": "The trip to Mars takes about 210 days. With 4 people, 3.8 L of water per person per day and no recycling, how much water is needed?",
          "promptVi": "Hành trình tới Sao Hỏa khoảng 210 ngày. 4 người, 3,8 L nước/người/ngày, không tái chế. Cần bao nhiêu nước?",
          "options": [
            "15,960 L",
            "3,192 L",
            "840 L",
            "798 L"
          ],
          "optionsVi": [
            "15 960 L",
            "3 192 L",
            "840 L",
            "798 L"
          ],
          "correctIndex": 1,
          "explanation": "3.8 × 4 = 15.2 L a day; 15.2 × 210 = 3,192 L.",
          "explanationVi": "3,8 × 4 = 15,2 L/ngày; 15,2 × 210 = 3 192 L.",
          "hint": "Multiply three numbers: 3.8 × 4 × 210.",
          "hintVi": "Nhân ba số: 3,8 × 4 × 210.",
          "wrongAnswerNote": "798 L is one person only; 840 L forgets to multiply by 3.8.",
          "wrongAnswerNoteVi": "798 L là chỉ một người; 840 L là quên nhân 3,8."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-07",
          "prompt": "With 98% recycling, how much of the 3,192 L is lost (not counting the starting water the system needs)?",
          "promptVi": "Với tái chế 98%, phần nước mất đi trong 3 192 L là bao nhiêu (chưa tính lượng nước ban đầu để hệ thống vận hành)?",
          "options": [
            "About 319 L",
            "About 64 L",
            "About 3,128 L",
            "About 6.4 L"
          ],
          "optionsVi": [
            "Khoảng 319 L",
            "Khoảng 64 L",
            "Khoảng 3 128 L",
            "Khoảng 6,4 L"
          ],
          "correctIndex": 1,
          "explanation": "3,192 × 0.02 ≈ 64 L.",
          "explanationVi": "3 192 × 0,02 ≈ 64 L.",
          "hint": "Work out 2% of 3,192.",
          "hintVi": "Tính 2% của 3 192.",
          "wrongAnswerNote": "3,128 L is the part that is recovered; 319 L would be 10%.",
          "wrongAnswerNoteVi": "3 128 L là phần được thu hồi; 319 L là tính 10%."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-08",
          "prompt": "What does \"redundancy\" mean in habitat design?",
          "promptVi": "'Dự phòng' (redundancy) trong thiết kế trạm nghĩa là gì?",
          "options": [
            "Having replacement equipment ready when the main equipment breaks",
            "Taking lots of snacks",
            "Repeating every experiment twice",
            "Making the habitat very big"
          ],
          "optionsVi": [
            "Có thiết bị thay thế sẵn sàng khi thiết bị chính hỏng",
            "Mang theo nhiều đồ ăn vặt",
            "Lặp lại mọi thí nghiệm hai lần",
            "Thiết kế trạm thật to"
          ],
          "correctIndex": 0,
          "explanation": "Every life-critical system has a copy or another way to do its job.",
          "explanationVi": "Hệ thống sống còn luôn có bản sao hoặc phương án thay thế.",
          "hint": "How many engines does an aeroplane have?",
          "hintVi": "Máy bay có mấy động cơ?",
          "wrongAnswerNote": "Redundancy is about critical systems, not size or snacks.",
          "wrongAnswerNoteVi": "Dự phòng là về hệ thống quan trọng, không phải kích thước hay đồ ăn."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-09",
          "prompt": "Why does a habitat on Mars need better radiation shielding than the ISS?",
          "promptVi": "Vì sao trạm trên Sao Hỏa cần che chắn bức xạ tốt hơn ISS?",
          "options": [
            "Mars has no global magnetic field and a very thin atmosphere",
            "Because Mars is closer to the Sun",
            "Because Mars has many active volcanoes",
            "Because Mars is hotter"
          ],
          "optionsVi": [
            "Sao Hỏa không có từ trường toàn cầu và khí quyển rất mỏng",
            "Vì Sao Hỏa gần Mặt Trời hơn",
            "Vì Sao Hỏa có nhiều núi lửa hoạt động",
            "Vì Sao Hỏa nóng hơn"
          ],
          "correctIndex": 0,
          "explanation": "The ISS sits inside Earth's magnetic shield (as Samantha says in the video); Mars lacks this shield (more in Week 8).",
          "explanationVi": "ISS nằm trong từ quyển Trái Đất; Sao Hỏa thiếu tấm khiên này (sẽ học kỹ ở W8).",
          "hint": "What part of Earth protects the ISS?",
          "hintVi": "ISS được tấm khiên gì của Trái Đất bảo vệ?",
          "wrongAnswerNote": "Mars is further from the Sun than Earth and colder; its volcanoes are not strongly active today.",
          "wrongAnswerNoteVi": "Sao Hỏa xa Mặt Trời hơn Trái Đất và lạnh hơn; núi lửa hiện không hoạt động mạnh."
        },
        {
          "id": "w6-sun-s2-mars-habitat-pq-10",
          "prompt": "A backup scrubber weighs 100 kg, and launching costs an assumed US$3,000 per kg. How much extra does the launch cost?",
          "promptVi": "Mang thêm một máy lọc dự phòng nặng 100 kg, giá phóng giả định 3 000 USD/kg. Chi phí phóng thêm là bao nhiêu?",
          "options": [
            "US$3,100",
            "US$300,000",
            "US$30,000",
            "US$3,000,000"
          ],
          "optionsVi": [
            "3 100 USD",
            "300 000 USD",
            "30 000 USD",
            "3 000 000 USD"
          ],
          "correctIndex": 1,
          "explanation": "100 × 3,000 = US$300,000: expensive, but far cheaper than losing the mission.",
          "explanationVi": "100 × 3 000 = 300 000 USD, đắt nhưng rẻ hơn rất nhiều so với mất một sứ mệnh.",
          "hint": "Multiply the mass by the price per kg.",
          "hintVi": "Nhân khối lượng với giá mỗi kg.",
          "wrongAnswerNote": "The other options have the wrong number of zeros or add instead of multiplying.",
          "wrongAnswerNoteVi": "Các phương án khác là sai số chữ số 0 hoặc cộng thay vì nhân."
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 5: Aerospace & Universe Engineering",
    "topic": "Chủ đề 3: Trạm không gian & Hỗ trợ sự sống",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "YouTube · European Space Agency, ESA",
        "title": "Samantha Cristoforetti interviews Melissa scientists from space",
        "url": "https://www.youtube.com/watch?v=ynv60pm6QdU",
        "searchQuery": "ESA Samantha Cristoforetti interviews Melissa scientists from space",
        "timestampRange": "00:00 - 08:39",
        "verified": true,
        "visualFocus": "Spirulina making oxygen bubbles from exhaled CO₂ (04:14) and the plan for a plant-based ecosystem (07:05).",
        "visualFocusVi": "Spirulina tạo bọt oxy từ CO₂ thở ra (04:14) và kế hoạch hệ sinh thái dựa trên cây trồng (07:05).",
        "verification": "Checked 2026-11-21 on the YouTube watch page: European Space Agency, ESA, 8:39 (519 s), 6,530 views, oEmbed 200, playable in embeds. Transcript read in full: Samantha Cristoforetti explains how the ISS protects the crew from vacuum, temperature extremes and radiation (00:00-01:08); the ISS gets oxygen partly from supply ships and partly from electrolysis, food completely from supply ships, and recycles condensate and urine (01:08-01:57); deep-space crews cannot rely on resupply (01:57); MELiSSA scientists use the bacterium spirulina to take in CO₂ and produce oxygen (02:22-04:39); higher plants such as lettuce, tomatoes, soybean and wheat would provide food, oxygen and water in an artificial ecosystem (07:05-07:33).",
        "verificationVi": "Đã kiểm tra ngày 21/11/2026: kênh European Space Agency, ESA, 8:39, 6.530 lượt xem, nhúng được. Đã đọc toàn bộ phụ đề: ISS nhận thức ăn hoàn toàn từ tàu tiếp tế, oxy một phần từ tàu tiếp tế và một phần từ điện phân, tái chế hơi nước và nước tiểu; trong không gian xa không thể trông vào tiếp tế; dự án MELiSSA dùng vi khuẩn spirulina hấp thụ CO₂ và tạo oxy; cây trồng (rau diếp, cà chua, đậu tương, lúa mì) sẽ cung cấp thức ăn, oxy và nước trong một hệ sinh thái nhân tạo. Video tiếng Anh, chưa có phiên bản tiếng Việt."
      },
      {
        "language": "vi",
        "platform": "YouTube (search)",
        "title": "Sự sống trên trạm Sao Hỏa: nhà kính và tái chế",
        "url": null,
        "searchQuery": "sự sống trên sao hỏa nhà kính khoa học",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "A Vietnamese explanation of life support for a Mars base.",
        "visualFocusVi": "Video tiếng Việt về hỗ trợ sự sống cho trạm Sao Hỏa.",
        "verification": "No Vietnamese video qualified (checked 2026-11-21). Searches \"hệ thống hỗ trợ sự sống trạm vũ trụ\", \"trạm vũ trụ quốc tế ISS tái chế nước tiểu\", \"VTV24 trạm vũ trụ quốc tế\" and \"sự sống trên sao hỏa nhà kính khoa học\" found only VTV/VTV24 news clips under 3 minutes or long videos from unverified channels.",
        "verificationVi": "Chưa tìm được video tiếng Việt đạt chuẩn (kiểm tra ngày 21/11/2026): chỉ có các bản tin VTV/VTV24 dưới 3 phút hoặc video dài từ các kênh chưa được kiểm chứng."
      }
    ]
  },
  {
    "id": "w7-fri-s2-space-weather-intro",
    "status": "ready",
    "week": 7,
    "day": "Friday",
    "weekLabel": "Week 7 · Term 4",
    "date": "2026-11-20",
    "subject": "stem",
    "title": "Space Weather: Solar Wind, Solar Storms & CMEs",
    "titleVi": "Khí tượng không gian: Gió Mặt Trời, bão Mặt Trời & CME",
    "learningIntentions": [],
    "video": {
      "title": "Khí tượng không gian: Gió Mặt Trời, bão Mặt Trời & CME",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Mặt Trời liên tục thổi ra gió Mặt Trời, một dòng plasma gồm proton và electron. Bão Mặt Trời (solar flare) là một chớp bùng nổ bức xạ; ánh sáng và tia X của nó tới Trái Đất chỉ sau khoảng 8 phút 20 giây. CME (Coronal Mass Ejection) là một đám mây plasma khổng lồ mang theo từ trường, thường tới Trái Đất sau 1 đến 3 ngày. Hoạt động Mặt Trời tăng giảm theo chu kỳ khoảng 11 năm; giai đoạn cực đại gần nhất rơi vào khoảng 2024–2025.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w7-fri-s2-space-weather-intro-cc-2",
          "prompt": "Chu kỳ hoạt động của Mặt Trời kéo dài khoảng 11 năm. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Nhận biết chu kỳ Mặt Trời để hiểu vì sao có năm nhiều bão hơn."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w7-fri-s2-space-weather-intro-cc-1",
          "question": "Bão Mặt Trời (flare) và CME khác nhau thế nào?",
          "answer": "Flare là chớp bức xạ (ánh sáng, tia X) tới sau khoảng 8 phút; CME là đám mây hạt plasma mang từ trường, tới sau khoảng 1–3 ngày.",
          "insight": "Phân biệt bức xạ điện từ với dòng hạt vật chất."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-cc-3",
          "question": "Kính thiên văn phát hiện một CME hướng thẳng về Trái Đất. Nhà dự báo có khoảng bao lâu để cảnh báo?",
          "answer": "Thường khoảng 1–3 ngày; CME rất nhanh có thể tới trong chưa đầy 1 ngày.",
          "insight": "Áp dụng quãng đường – vận tốc – thời gian vào cảnh báo thực tế."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w7-fri-s2-space-weather-intro-pq-01",
          "prompt": "Hiện tượng nào là một chớp bùng nổ bức xạ đột ngột trên bề mặt Mặt Trời?",
          "options": [
            "Nhật thực",
            "Bão Mặt Trời (solar flare)",
            "Mưa sao băng",
            "Cầu vồng"
          ],
          "correctIndex": 1,
          "explanation": "Solar flare là sự giải phóng năng lượng từ trường dưới dạng bức xạ mạnh.\n\nNhật thực do Mặt Trăng che Mặt Trời; cầu vồng và sao băng xảy ra trong khí quyển Trái Đất.",
          "hint": "Trong tiếng Anh, 'flare' nghĩa là 'lóe sáng'."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-02",
          "prompt": "Vết đen Mặt Trời (sunspot) là gì?",
          "options": [
            "Một lỗ thủng trên Mặt Trời",
            "Một hành tinh đi ngang qua",
            "Đám mây bụi che Mặt Trời",
            "Vùng có từ trường rất mạnh, thường là nguồn của flare và CME"
          ],
          "correctIndex": 3,
          "explanation": "Từ trường mạnh cản nhiệt đi lên nên vùng đó nguội và tối hơn; năng lượng tích tụ có thể bùng nổ.\n\nVết đen không phải lỗ thủng hay hành tinh; nó tối vì nguội hơn xung quanh.",
          "hint": "Vết đen tối hơn vì nó lạnh hơn hay nóng hơn vùng xung quanh?"
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-03",
          "prompt": "Chu kỳ hoạt động của Mặt Trời dài khoảng bao lâu?",
          "options": [
            "Khoảng 11 năm",
            "100 năm",
            "1 năm",
            "1 tháng"
          ],
          "correctIndex": 0,
          "explanation": "Số vết đen và số cơn bão tăng giảm theo chu kỳ khoảng 11 năm.\n\n1 năm là chu kỳ Trái Đất quanh Mặt Trời; 1 tháng là chu kỳ Mặt Trăng.",
          "hint": "Cực đại gần nhất khoảng 2024–2025."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-04",
          "prompt": "Ánh sáng đi 150 000 000 km với tốc độ 300 000 km/s. Ánh sáng từ một flare tới Trái Đất mất bao lâu?",
          "options": [
            "500 giây (khoảng 8,3 phút)",
            "5 giây",
            "5 000 giây",
            "50 giây"
          ],
          "correctIndex": 0,
          "explanation": "150 000 000 ÷ 300 000 = 500 s ≈ 8,3 phút.\n\nCác phương án khác là đặt sai số chữ số 0.",
          "hint": "Thời gian = quãng đường ÷ tốc độ."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-05",
          "prompt": "Một CME bay 1 000 km/s. Nó đi 150 000 000 km mất bao lâu?",
          "options": [
            "Khoảng 4 giờ",
            "Khoảng 1,7 ngày",
            "Khoảng 8 phút",
            "Khoảng 17 ngày"
          ],
          "correctIndex": 1,
          "explanation": "150 000 000 ÷ 1 000 = 150 000 s ≈ 41,7 giờ ≈ 1,7 ngày.\n\n8 phút là của ánh sáng; 17 ngày và 4 giờ là đổi đơn vị sai.",
          "hint": "Tính ra giây rồi đổi sang giờ, sang ngày."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-06",
          "prompt": "Một CME rất nhanh bay 2 500 km/s. Nó tới Trái Đất (150 000 000 km) sau bao lâu?",
          "options": [
            "Khoảng 167 giờ",
            "Khoảng 1,7 giờ",
            "Khoảng 16,7 giờ",
            "Khoảng 2,5 ngày"
          ],
          "correctIndex": 2,
          "explanation": "60 000 s ÷ 3 600 ≈ 16,7 giờ.\n\n1,7 và 167 giờ là đặt sai dấu phẩy; 2,5 ngày là nhầm tốc độ với thời gian.",
          "hint": "150 000 000 ÷ 2 500 = ? giây."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-07",
          "prompt": "Cực đại chu kỳ Mặt Trời gần nhất vào khoảng 2024–2025. Cực đại tiếp theo dự kiến khoảng năm nào?",
          "options": [
            "2030",
            "2026",
            "Khoảng 2035–2036",
            "2050"
          ],
          "correctIndex": 2,
          "explanation": "2024–2025 + 11 ≈ 2035–2036 (chỉ là ước tính, chu kỳ thực tế dao động).\n\n2026 quá gần; 2030 là nửa chu kỳ (gần cực tiểu); 2050 quá xa.",
          "hint": "Cộng thêm khoảng 11 năm."
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-08",
          "prompt": "Vì sao nhà dự báo có thể cảnh báo trước CME nhưng gần như không cảnh báo trước được flare?",
          "options": [
            "CME phát sáng hơn flare",
            "Flare không gây ảnh hưởng gì",
            "Flare đi bằng tốc độ ánh sáng nên tới Trái Đất cùng lúc với lúc ta nhìn thấy nó",
            "Flare chỉ xảy ra ban đêm"
          ],
          "correctIndex": 2,
          "explanation": "Thông tin và tác động của flare cùng đi với tốc độ ánh sáng; CME chậm hơn nên có thời gian cảnh báo.\n\nFlare có thể gây mất liên lạc vô tuyến; việc phát sáng không quyết định thời gian cảnh báo.",
          "hint": "Ta 'nhìn thấy' flare bằng gì?"
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-09",
          "prompt": "Khi có sự kiện hạt năng lượng cao từ Mặt Trời, phi hành gia trên ISS nên làm gì?",
          "options": [
            "Tắt hệ thống hỗ trợ sự sống",
            "Mở cửa sổ",
            "Đi bộ ngoài không gian để quan sát",
            "Trú trong khu vực có che chắn tốt hơn của trạm"
          ],
          "correctIndex": 3,
          "explanation": "Khu vực có nhiều khối lượng che chắn giảm liều bức xạ phi hành gia nhận.\n\nĐi ra ngoài làm tăng phơi nhiễm; không thể mở cửa sổ hay tắt hỗ trợ sự sống.",
          "hint": "Nơi nào trong trạm có nhiều thiết bị và nước bao quanh?"
        },
        {
          "id": "w7-fri-s2-space-weather-intro-pq-10",
          "prompt": "Năm cực đại có trung bình 150 vết đen, năm cực tiểu có 10. Năm cực đại nhiều gấp bao nhiêu lần?",
          "options": [
            "15 lần",
            "140 lần",
            "160 lần",
            "1,5 lần"
          ],
          "correctIndex": 0,
          "explanation": "150 ÷ 10 = 15 lần.\n\n140 là hiệu số; 160 là tổng; 1,5 là đặt sai dấu phẩy.",
          "hint": "'Gấp bao nhiêu lần' thì dùng phép chia."
        }
      ]
    },
    "session": 2,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 1: Khí tượng không gian",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NASA Goddard SVS",
        "title": "Space Weather Vocabulary",
        "url": "https://svs.gsfc.nasa.gov/11179",
        "searchQuery": "Space Weather Vocabulary",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Giải thích CME, gió Mặt Trời, bão Mặt Trời và tác động lên Trái Đất; phù hợp mọi lứa tuổi."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Bão Mặt Trời là gì ảnh hưởng thế nào đến Trái Đất",
        "url": null,
        "searchQuery": "Bão Mặt Trời là gì ảnh hưởng thế nào đến Trái Đất",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về bão Mặt Trời và CME."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "NASA's Eyes on the Solar System",
      "platform": "NASA",
      "url": "https://eyes.nasa.gov/apps/solar-system/",
      "verified": true,
      "tasks": [
        "Tìm Mặt Trời và các tàu quan sát Mặt Trời (như SOHO, Parker Solar Probe).",
        "Đo khoảng cách Mặt Trời – Trái Đất trong ứng dụng.",
        "Dùng khoảng cách đó để tính thời gian ánh sáng và CME đi tới Trái Đất."
      ]
    }
  },
  {
    "id": "w7-sat-s2-space-weather-lab",
    "status": "ready",
    "week": 7,
    "day": "Saturday",
    "weekLabel": "Week 7 · Term 4",
    "date": "2026-11-21",
    "subject": "stem",
    "title": "Virtual Lab: Watching the Sun Like a Forecaster",
    "titleVi": "Phòng thí nghiệm ảo: Theo dõi Mặt Trời như nhà dự báo",
    "learningIntentions": [],
    "video": {
      "title": "Phòng thí nghiệm ảo: Theo dõi Mặt Trời như nhà dự báo",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Nhà dự báo thời tiết không gian dùng vệ tinh để theo dõi Mặt Trời và đo gió Mặt Trời tại điểm L1, cách Trái Đất khoảng 1,5 triệu km. Chỉ số Kp (từ 0 đến 9, đo mỗi 3 giờ) cho biết từ trường Trái Đất bị xáo trộn mạnh đến đâu; Kp từ 5 trở lên là bão địa từ, xếp theo thang G1 (Kp 5) đến G5 (Kp 9). Trang dự báo của NOAA cho xem dữ liệu thật đang diễn ra.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w7-sat-s2-space-weather-lab-cc-2",
          "prompt": "Kp = 2 nghĩa là đang có bão địa từ mạnh. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Bão địa từ bắt đầu từ Kp 5; Kp 2 là yên tĩnh."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w7-sat-s2-space-weather-lab-cc-1",
          "question": "Chỉ số Kp cho biết điều gì?",
          "answer": "Mức độ xáo trộn của từ trường Trái Đất, từ 0 (yên tĩnh) đến 9 (bão cực mạnh).",
          "insight": "Đọc hiểu một thang đo khoa học."
        },
        {
          "id": "w7-sat-s2-space-weather-lab-cc-3",
          "question": "Vệ tinh ở L1 thấy gió Mặt Trời tăng tốc mạnh. Trái Đất có khoảng bao lâu để chuẩn bị?",
          "answer": "Khoảng 15–60 phút, tùy tốc độ gió Mặt Trời.",
          "insight": "Tính thời gian cảnh báo từ vị trí L1."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w7-sat-s2-space-weather-lab-pq-01",
          "prompt": "Thang chỉ số Kp đi từ bao nhiêu đến bao nhiêu?",
          "options": [
            "0 đến 9",
            "−10 đến 10",
            "1 đến 100",
            "1 đến 5"
          ],
          "correctIndex": 0,
          "explanation": "Kp đi từ 0 (yên tĩnh) đến 9 (cực mạnh).\n\nThang G mới đi từ 1 đến 5; Kp không có số âm.",
          "hint": "Thang này có 10 mức."
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-02",
          "prompt": "Bão địa từ bắt đầu từ mức Kp nào?",
          "options": [
            "Kp 9",
            "Kp 1",
            "Kp 0",
            "Kp 5"
          ],
          "correctIndex": 3,
          "explanation": "Kp 5 = G1, mức bão địa từ nhẹ nhất.\n\nKp 9 là mức cao nhất; Kp 0–1 là yên tĩnh.",
          "hint": "Bão nhẹ nhất G1 tương ứng với Kp mấy?"
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-03",
          "prompt": "Vệ tinh SDO (Solar Dynamics Observatory) của NASA quan sát đối tượng nào?",
          "options": [
            "Sao Hỏa",
            "Đại dương",
            "Mặt Trăng",
            "Mặt Trời"
          ],
          "correctIndex": 3,
          "explanation": "SDO chụp Mặt Trời liên tục ở nhiều bước sóng để phát hiện flare và CME.\n\nTên vệ tinh có chữ 'Solar' (Mặt Trời).",
          "hint": "Đọc kỹ tên vệ tinh."
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-04",
          "prompt": "Gió Mặt Trời 400 km/s đi từ L1 (1 500 000 km) tới Trái Đất mất khoảng bao lâu?",
          "options": [
            "Khoảng 6 giờ",
            "Khoảng 1 ngày",
            "Khoảng 62 phút",
            "Khoảng 6 phút"
          ],
          "correctIndex": 2,
          "explanation": "3 750 s ÷ 60 ≈ 62 phút.\n\n6 phút và 6 giờ là đổi đơn vị sai.",
          "hint": "1 500 000 ÷ 400 = ? giây, rồi đổi ra phút."
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-05",
          "prompt": "Nếu gió Mặt Trời nhanh 800 km/s thì thời gian cảnh báo từ L1 còn khoảng bao nhiêu?",
          "options": [
            "Khoảng 15 phút",
            "Khoảng 124 phút",
            "Khoảng 31 phút",
            "Khoảng 62 phút"
          ],
          "correctIndex": 2,
          "explanation": "1 500 000 ÷ 800 = 1 875 s ≈ 31 phút.\n\nTốc độ gấp đôi thì thời gian giảm một nửa, không tăng gấp đôi.",
          "hint": "So với 400 km/s, tốc độ gấp mấy lần?"
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-06",
          "prompt": "Thang G: G1 ứng với Kp 5, mỗi mức tăng thêm 1. Kp = 7 tương ứng với mức nào?",
          "options": [
            "G3",
            "G7",
            "G1",
            "G5"
          ],
          "correctIndex": 0,
          "explanation": "Kp 7 = G3 (bão mạnh).\n\nKhông có G7; G5 là Kp 9.",
          "hint": "G1 = Kp 5, G2 = Kp 6, ..."
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-07",
          "prompt": "Chỉ số Kp được tính cho mỗi khoảng 3 giờ. Một ngày có bao nhiêu giá trị Kp?",
          "options": [
            "12 giá trị",
            "24 giá trị",
            "3 giá trị",
            "8 giá trị"
          ],
          "correctIndex": 3,
          "explanation": "24 ÷ 3 = 8 giá trị mỗi ngày.\n\n24 là số giờ; 3 là độ dài mỗi khoảng.",
          "hint": "Chia 24 giờ cho 3 giờ."
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-08",
          "prompt": "Trên bản đồ dự báo cực quang, vòng sáng lan về phía xích đạo hơn khi nào?",
          "options": [
            "Vào ban ngày",
            "Khi Kp thấp",
            "Khi trăng tròn",
            "Khi Kp cao (bão mạnh)"
          ],
          "correctIndex": 3,
          "explanation": "Bão mạnh mở rộng vòng cực quang, nên có thể thấy cực quang ở vĩ độ thấp hơn.\n\nBan ngày và trăng tròn ảnh hưởng việc nhìn thấy, không phải vị trí vòng cực quang.",
          "hint": "Bão càng mạnh thì năng lượng đổ vào khí quyển càng ...?"
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-09",
          "prompt": "Vì sao cần vệ tinh ở điểm L1 thay vì chỉ đo từ mặt đất?",
          "options": [
            "Vì mặt đất không có điện",
            "Vì ở L1 không có trọng lực",
            "Vì L1 gần Mặt Trăng",
            "Để đo gió Mặt Trời trước khi nó tới Trái Đất, tạo thời gian cảnh báo"
          ],
          "correctIndex": 3,
          "explanation": "Vệ tinh ở L1 như 'trạm gác' phía trước, đo gió Mặt Trời khoảng 1 giờ trước khi nó tới.\n\nL1 nằm giữa Trái Đất và Mặt Trời, không gần Mặt Trăng; trọng lực vẫn có ở đó.",
          "hint": "Trạm gác đứng ở đâu để báo động sớm?"
        },
        {
          "id": "w7-sat-s2-space-weather-lab-pq-10",
          "prompt": "Kp trong một ngày lần lượt là: 2, 3, 3, 5, 6, 4, 3, 2. Có bao nhiêu giá trị đạt mức bão?",
          "options": [
            "4 giá trị",
            "3 giá trị",
            "2 giá trị",
            "1 giá trị"
          ],
          "correctIndex": 2,
          "explanation": "Chỉ có 5 và 6 → 2 giá trị (tương ứng G1 và G2).\n\nChỉ tính Kp ≥ 5; Kp 4 chưa phải bão.",
          "hint": "Đếm các số lớn hơn hoặc bằng 5."
        }
      ]
    },
    "session": 2,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 1: Khí tượng không gian",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NASA Goddard SVS",
        "title": "Space Weather Vocabulary",
        "url": "https://svs.gsfc.nasa.gov/11179",
        "searchQuery": "Space Weather Vocabulary",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Giải thích CME, gió Mặt Trời, bão Mặt Trời và tác động lên Trái Đất; phù hợp mọi lứa tuổi."
      },
      {
        "language": "en",
        "platform": "ESA Web TV",
        "title": "Firefoxes and whale spouts light up Earth's shield",
        "url": "https://www.esa.int/esatv/Videos/2023/09/Firefoxes_and_whale_spouts_light_up_Earth_s_shield",
        "searchQuery": "Firefoxes and whale spouts light up Earth's shield",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Cực quang trên Kiruna (Thụy Điển) và mạng lưới dịch vụ thời tiết không gian của ESA."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "NOAA SWPC – Planetary K-index",
      "platform": "NOAA",
      "url": "https://www.swpc.noaa.gov/products/planetary-k-index",
      "verified": true,
      "tasks": [
        "Đọc biểu đồ Kp của 3 ngày gần nhất; ghi giá trị cao nhất.",
        "Cột nào có màu báo bão (Kp ≥ 5)?",
        "Mở trang dự báo cực quang 30 phút (aurora-30-minute-forecast) và xem vòng cực quang phía Nam.",
        "Viết một bản tin dự báo 2 câu cho lớp."
      ]
    }
  },
  {
    "id": "w7-sun-s2-grid-satellite-protection",
    "status": "ready",
    "week": 7,
    "day": "Sunday",
    "weekLabel": "Week 7 · Term 4",
    "date": "2026-11-22",
    "subject": "stem",
    "title": "Hands-on Engineer: Protecting Power Grids & Satellites from Solar Storms",
    "titleVi": "Kỹ sư thực chiến: Bảo vệ lưới điện & vệ tinh khỏi bão Mặt Trời",
    "learningIntentions": [],
    "video": {
      "title": "Kỹ sư thực chiến: Bảo vệ lưới điện & vệ tinh khỏi bão Mặt Trời",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Khi CME va vào từ quyển, từ trường Trái Đất biến thiên nhanh và cảm ứng dòng điện (GIC) trong đường dây tải điện dài, làm máy biến áp quá nhiệt. Năm 1989, một cơn bão địa từ làm khoảng 6 triệu người ở Quebec (Canada) mất điện khoảng 9 giờ. Vệ tinh có thể bị tích điện bề mặt, lỗi máy tính, và ở quỹ đạo thấp bị kéo xuống do khí quyển trên cao nóng và phồng lên (năm 2022, khoảng 40 vệ tinh Starlink mới phóng đã bị mất). Kỹ sư bảo vệ hệ thống bằng cảnh báo sớm, chế độ an toàn và điều chỉnh vận hành lưới điện.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w7-sun-s2-grid-satellite-protection-cc-2",
          "prompt": "Năm 1989, một cơn bão địa từ đã làm mất điện diện rộng ở Quebec, Canada. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Sự kiện lịch sử giúp học sinh thấy rủi ro là có thật."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w7-sun-s2-grid-satellite-protection-cc-1",
          "question": "Vì sao đường dây điện dài dễ bị ảnh hưởng bởi bão địa từ?",
          "answer": "Từ trường biến thiên cảm ứng dòng điện trong vật dẫn dài (GIC), dòng này chạy vào máy biến áp.",
          "insight": "Áp dụng cảm ứng điện từ (mô phỏng Faraday) vào hạ tầng thực."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-cc-3",
          "question": "Dự báo Kp 8 trong 2 giờ tới. Công ty điện lực nên làm gì?",
          "answer": "Giảm tải các đường dây dài, tăng nguồn dự phòng, theo dõi nhiệt độ máy biến áp và thông báo cho khách hàng.",
          "insight": "Ra quyết định vận hành dựa trên dự báo."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-01",
          "prompt": "Trong mô phỏng Faraday's Law, bóng đèn sáng khi nào?",
          "options": [
            "Khi tắt màn hình",
            "Khi tháo cuộn dây ra",
            "Khi nam châm chuyển động qua cuộn dây",
            "Khi nam châm đứng yên trong cuộn dây"
          ],
          "correctIndex": 2,
          "explanation": "Từ trường qua cuộn dây thay đổi → sinh dòng điện cảm ứng.\n\nNam châm đứng yên không tạo từ trường biến thiên nên không có dòng điện.",
          "hint": "Điều kiện để có dòng điện cảm ứng là từ trường phải ...?"
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-02",
          "prompt": "GIC là viết tắt của cụm từ nào?",
          "options": [
            "Gravity Increase Cycle",
            "Geomagnetically Induced Currents (dòng điện cảm ứng địa từ)",
            "Global Internet Connection",
            "Gas In Clouds"
          ],
          "correctIndex": 1,
          "explanation": "Dòng điện sinh ra trong vật dẫn do từ trường Trái Đất biến thiên.\n\nCác phương án khác không liên quan đến từ trường hay điện.",
          "hint": "'Geomagnetic' nghĩa là địa từ."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-03",
          "prompt": "Hệ thống nào bị nhiễu khi tầng điện ly bị xáo trộn?",
          "options": [
            "GPS và liên lạc vô tuyến",
            "Đường sắt cơ học",
            "Ống nước sinh hoạt",
            "Cầu bê tông"
          ],
          "correctIndex": 0,
          "explanation": "Sóng vô tuyến từ vệ tinh đi qua tầng điện ly; tầng này xáo trộn làm tín hiệu sai lệch.\n\nHệ thống cơ học và bê tông không dùng sóng vô tuyến.",
          "hint": "Tín hiệu GPS phải đi xuyên qua lớp nào của khí quyển?"
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-04",
          "prompt": "Trong mô phỏng, đưa nam châm nhanh gấp đôi thì dòng điện cảm ứng thế nào?",
          "options": [
            "Bằng 0",
            "Nhỏ hơn",
            "Không đổi",
            "Lớn hơn"
          ],
          "correctIndex": 3,
          "explanation": "Tốc độ thay đổi từ trường càng lớn → dòng điện cảm ứng càng lớn.\n\nTừ trường thay đổi nhanh hơn thì dòng cảm ứng mạnh hơn.",
          "hint": "Quan sát độ sáng bóng đèn khi kéo nhanh."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-05",
          "prompt": "Tăng số vòng của cuộn dây thì điện áp cảm ứng thế nào?",
          "options": [
            "Bằng 0",
            "Không đổi",
            "Lớn hơn",
            "Nhỏ hơn"
          ],
          "correctIndex": 2,
          "explanation": "Nhiều vòng hơn → tổng điện áp cảm ứng lớn hơn. Đường dây dài hàng trăm km cũng 'hứng' nhiều hơn.\n\nMỗi vòng dây đóng góp thêm một phần điện áp.",
          "hint": "So sánh cuộn 2 vòng và 4 vòng trong mô phỏng."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-06",
          "prompt": "Năm 2022, một đợt phóng 49 vệ tinh Starlink bị mất khoảng 40 vệ tinh do bão địa từ. Tỉ lệ mất khoảng bao nhiêu?",
          "options": [
            "Khoảng 40%",
            "Khoảng 49%",
            "Khoảng 82%",
            "Khoảng 18%"
          ],
          "correctIndex": 2,
          "explanation": "40 ÷ 49 × 100% ≈ 82%.\n\n18% là tỉ lệ còn lại; 40% và 49% là lấy nhầm con số.",
          "hint": "Tỉ lệ = số mất ÷ tổng × 100%."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-07",
          "prompt": "Vì sao bão địa từ làm vệ tinh ở quỹ đạo thấp rơi nhanh hơn?",
          "options": [
            "Trọng lực tăng mạnh khi có bão",
            "Vệ tinh bị nặng thêm",
            "Gió Mặt Trời đẩy vệ tinh xuống",
            "Khí quyển trên cao bị nung nóng và phồng lên, làm tăng lực cản"
          ],
          "correctIndex": 3,
          "explanation": "Khí quyển phồng lên đưa nhiều phân tử khí lên độ cao của vệ tinh → lực cản lớn hơn → rơi nhanh hơn.\n\nTrọng lực và khối lượng vệ tinh không đổi; gió Mặt Trời bị từ quyển làm lệch trước khi tới LEO.",
          "hint": "Không khí nóng thì nở ra hay co lại?"
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-08",
          "prompt": "Sự cố Quebec 1989: khoảng 6 triệu người mất điện khoảng 9 giờ. Tổng số 'người-giờ' mất điện là bao nhiêu?",
          "options": [
            "6 triệu người-giờ",
            "540 triệu người-giờ",
            "15 triệu người-giờ",
            "54 triệu người-giờ"
          ],
          "correctIndex": 3,
          "explanation": "6 000 000 × 9 = 54 000 000 người-giờ.\n\n15 là cộng 6 + 9; 540 là thừa một chữ số 0.",
          "hint": "Nhân số người với số giờ."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-09",
          "prompt": "Vì sao một máy biến áp lớn bị hỏng là vấn đề nghiêm trọng?",
          "options": [
            "Vì máy biến áp phát ra cực quang",
            "Máy rất lớn, đắt tiền và thay thế có thể mất nhiều tháng",
            "Vì máy biến áp nằm trên vệ tinh",
            "Vì máy biến áp rất dễ thay"
          ],
          "correctIndex": 1,
          "explanation": "Chế tạo và vận chuyển máy thay thế rất lâu, nên phòng ngừa tốt hơn sửa chữa.\n\nMáy biến áp lớn không dễ thay và nằm trên mặt đất.",
          "hint": "Một máy biến áp cao thế nặng hàng trăm tấn."
        },
        {
          "id": "w7-sun-s2-grid-satellite-protection-pq-10",
          "prompt": "Chủ vệ tinh nhận cảnh báo bão G5. Chiến lược tốt nhất là gì?",
          "options": [
            "Bỏ qua cảnh báo",
            "Tăng tốc vệ tinh hết mức",
            "Tắt hẳn vệ tinh vĩnh viễn",
            "Chuyển sang chế độ an toàn, hoãn thao tác quan trọng và theo dõi quỹ đạo"
          ],
          "correctIndex": 3,
          "explanation": "Safe mode bảo vệ thiết bị; hoãn thao tác và theo dõi quỹ đạo để xử lý lực cản tăng.\n\nTăng tốc không giúp tránh bức xạ; tắt vĩnh viễn là mất vệ tinh.",
          "hint": "Khi có bão lớn trên Trái Đất, ta làm gì với tàu thuyền?"
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 1: Khí tượng không gian",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "ESA Web TV",
        "title": "Firefoxes and whale spouts light up Earth's shield",
        "url": "https://www.esa.int/esatv/Videos/2023/09/Firefoxes_and_whale_spouts_light_up_Earth_s_shield",
        "searchQuery": "Firefoxes and whale spouts light up Earth's shield",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Cực quang trên Kiruna (Thụy Điển) và mạng lưới dịch vụ thời tiết không gian của ESA."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Bão Mặt Trời là gì ảnh hưởng thế nào đến Trái Đất",
        "url": null,
        "searchQuery": "Bão Mặt Trời là gì ảnh hưởng thế nào đến Trái Đất",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về bão Mặt Trời và CME."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Faraday's Law",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/faradays-law",
      "verified": true,
      "tasks": [
        "Đưa nam châm qua cuộn dây chậm, rồi nhanh: so sánh độ sáng bóng đèn.",
        "Đổi cuộn dây 2 vòng sang 4 vòng và lặp lại.",
        "Để nam châm đứng yên trong cuộn dây: đèn có sáng không?",
        "Liên hệ: từ trường Trái Đất 'chuyển động' khi bão → dòng điện trong đường dây dài."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/faradays-law/latest/faradays-law_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w8-fri-s2-magnetosphere",
    "status": "ready",
    "week": 8,
    "day": "Friday",
    "weekLabel": "Week 8 · Term 4",
    "date": "2026-11-27",
    "subject": "stem",
    "title": "Earth's Magnetic Field: the Invisible Shield",
    "titleVi": "Từ trường Trái Đất – tấm khiên vô hình",
    "learningIntentions": [],
    "video": {
      "title": "Từ trường Trái Đất – tấm khiên vô hình",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Sắt lỏng chuyển động trong lõi ngoài Trái Đất tạo ra từ trường (hiệu ứng dynamo), giống một nam châm thanh khổng lồ đặt hơi nghiêng. Vùng không gian chịu ảnh hưởng của từ trường này gọi là từ quyển. Gió Mặt Trời ép phía ban ngày của từ quyển lại và kéo phía ban đêm thành một cái đuôi dài, tạo hình giọt nước. Từ quyển làm lệch hướng phần lớn hạt mang điện; vành đai Van Allen giữ lại một phần hạt. Sao Hỏa đã mất từ trường toàn cầu nên mất phần lớn khí quyển.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w8-fri-s2-magnetosphere-cc-2",
          "prompt": "Cực Bắc từ trùng khít với Cực Bắc địa lý. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Trục từ nghiêng so với trục quay; cực từ còn di chuyển theo thời gian."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w8-fri-s2-magnetosphere-cc-1",
          "question": "Từ trường Trái Đất sinh ra do đâu?",
          "answer": "Sắt lỏng chuyển động trong lõi ngoài (hiệu ứng dynamo).",
          "insight": "Phân biệt từ quyển (từ trường) với khí quyển (không khí)."
        },
        {
          "id": "w8-fri-s2-magnetosphere-cc-3",
          "question": "Vì sao la bàn chỉ về hướng Bắc?",
          "answer": "Kim la bàn là một nam châm nhỏ, xoay theo đường sức từ của Trái Đất.",
          "insight": "Nối hiện tượng quen thuộc với khái niệm từ quyển."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w8-fri-s2-magnetosphere-pq-01",
          "prompt": "Phía từ quyển hướng về Mặt Trời bị gió Mặt Trời làm gì?",
          "options": [
            "Bị kéo dài thành đuôi",
            "Bị nén lại",
            "Biến mất hoàn toàn",
            "Không thay đổi"
          ],
          "correctIndex": 1,
          "explanation": "Áp lực gió Mặt Trời ép phía ban ngày lại gần Trái Đất.\n\nPhía ban đêm mới bị kéo thành đuôi; từ quyển không biến mất.",
          "hint": "Gió thổi vào mặt em, tóc phía trước bị ép hay bay ra sau?"
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-02",
          "prompt": "Vành đai bức xạ giữ hạt mang điện quanh Trái Đất tên là gì?",
          "options": [
            "Đám mây Oort",
            "Vành đai Van Allen",
            "Vành đai Kuiper",
            "Vành đai tiểu hành tinh"
          ],
          "correctIndex": 1,
          "explanation": "Vành đai Van Allen là vùng hạt mang điện bị từ trường Trái Đất giữ lại.\n\nKuiper, tiểu hành tinh và Oort là các vùng chứa thiên thể ở xa trong Hệ Mặt Trời.",
          "hint": "Mang tên nhà khoa học Mỹ phát hiện ra nó năm 1958."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-03",
          "prompt": "Hai cực cùng tên của hai nam châm đặt gần nhau sẽ thế nào?",
          "options": [
            "Đẩy nhau",
            "Dính chặt vào nhau",
            "Hút nhau",
            "Không tương tác"
          ],
          "correctIndex": 0,
          "explanation": "Cùng cực đẩy, khác cực hút.\n\nCực khác tên mới hút nhau.",
          "hint": "Thử đưa hai cực N lại gần nhau trong mô phỏng."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-04",
          "prompt": "Đường sức từ đi vào Trái Đất gần hai cực. Vì vậy hạt mang điện dễ lao vào khí quyển ở đâu?",
          "options": [
            "Các sa mạc",
            "Vùng gần hai cực",
            "Vùng xích đạo",
            "Giữa đại dương"
          ],
          "correctIndex": 1,
          "explanation": "Đường sức hội tụ và đi vào Trái Đất ở vùng cực, dẫn hạt xuống đó.\n\nĐường sức từ ở xích đạo song song với mặt đất nên khó dẫn hạt xuống.",
          "hint": "Hạt mang điện đi theo đường sức từ như tàu chạy trên đường ray."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-05",
          "prompt": "Phía ban ngày của từ quyển cách Trái Đất khoảng 10 bán kính Trái Đất (1 bán kính ≈ 6 400 km). Khoảng cách đó là bao nhiêu?",
          "options": [
            "Khoảng 6 400 km",
            "Khoảng 640 000 km",
            "Khoảng 640 km",
            "Khoảng 64 000 km"
          ],
          "correctIndex": 3,
          "explanation": "10 × 6 400 = 64 000 km.\n\nCác phương án khác là sai số chữ số 0.",
          "hint": "Nhân 10 với 6 400."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-06",
          "prompt": "Đuôi từ quyển có thể dài hơn 100 bán kính Trái Đất (khoảng 640 000 km). So với khoảng cách Trái Đất – Mặt Trăng (khoảng 384 000 km) thì sao?",
          "options": [
            "Không thể so sánh",
            "Bằng nhau",
            "Dài hơn",
            "Ngắn hơn"
          ],
          "correctIndex": 2,
          "explanation": "Đuôi từ quyển kéo dài vượt quá quỹ đạo Mặt Trăng; mỗi tháng Mặt Trăng đi qua đuôi này vài ngày.\n\n640 000 km lớn hơn 384 000 km.",
          "hint": "So sánh hai con số."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-07",
          "prompt": "Hạt mang điện chuyển động trong từ trường thường đi theo đường nào?",
          "options": [
            "Đường zíc-zắc ngẫu nhiên",
            "Đường xoắn ốc quanh đường sức từ",
            "Đứng yên tại chỗ",
            "Đường thẳng xuyên qua"
          ],
          "correctIndex": 1,
          "explanation": "Hạt quấn quanh đường sức theo đường xoắn ốc và trượt dọc theo đường sức.\n\nLực từ làm hạt mang điện đổi hướng liên tục nên không đi thẳng.",
          "hint": "Lực từ luôn vuông góc với hướng chuyển động."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-08",
          "prompt": "Vì sao Sao Hỏa mất phần lớn khí quyển?",
          "options": [
            "Mất từ trường toàn cầu nên gió Mặt Trời dần thổi bay khí quyển",
            "Vì quay quá nhanh",
            "Vì có quá nhiều núi",
            "Vì quá lạnh"
          ],
          "correctIndex": 0,
          "explanation": "Không có tấm khiên từ, khí quyển chịu gió Mặt Trời bào mòn suốt hàng tỉ năm.\n\nLạnh không làm mất khí quyển; núi và tốc độ quay không phải lý do chính.",
          "hint": "Trái Đất có thứ gì mà Sao Hỏa không còn?"
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-09",
          "prompt": "Vì sao phi hành gia ISS (400 km) được từ quyển bảo vệ phần lớn, còn phi hành gia đi Mặt Trăng thì ít hơn?",
          "options": [
            "Vì Mặt Trăng gần Mặt Trời hơn",
            "Vì phi hành gia Mặt Trăng không mặc đồ bảo hộ",
            "ISS nằm sâu bên trong từ quyển; Mặt Trăng nằm ngoài phần lớn từ quyển",
            "Vì ISS có từ trường riêng mạnh hơn"
          ],
          "correctIndex": 2,
          "explanation": "384 000 km vượt xa ranh giới phía ngày (khoảng 64 000 km) nên phi hành gia Artemis cần che chắn riêng.\n\nISS không có từ trường riêng; Mặt Trăng và Trái Đất cách Mặt Trời gần như nhau.",
          "hint": "So sánh 400 km với 64 000 km và 384 000 km."
        },
        {
          "id": "w8-fri-s2-magnetosphere-pq-10",
          "prompt": "Nếu từ trường Trái Đất yếu đi một nửa, điều gì có khả năng xảy ra?",
          "options": [
            "Không có gì thay đổi",
            "Trọng lực giảm một nửa",
            "Nhiều hạt năng lượng cao tới khí quyển hơn, cực quang thấy ở vĩ độ thấp hơn, vệ tinh chịu nhiều bức xạ hơn",
            "Trái Đất ngừng quay"
          ],
          "correctIndex": 2,
          "explanation": "Khiên yếu hơn → hạt lọt vào nhiều hơn và sâu hơn → tăng bức xạ và mở rộng vùng cực quang.\n\nTừ trường không liên quan đến chuyển động quay hay trọng lực.",
          "hint": "Tấm khiên yếu đi thì sao?"
        }
      ]
    },
    "session": 2,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 2: Từ trường Trái Đất & Cực quang",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "ESA Web TV",
        "title": "Firefoxes and whale spouts light up Earth's shield",
        "url": "https://www.esa.int/esatv/Videos/2023/09/Firefoxes_and_whale_spouts_light_up_Earth_s_shield",
        "searchQuery": "Firefoxes and whale spouts light up Earth's shield",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Cực quang trên Kiruna (Thụy Điển) và mạng lưới dịch vụ thời tiết không gian của ESA."
      },
      {
        "language": "en",
        "platform": "NASA / NOAA",
        "title": "NASA Goddard Space Weather and Earth's Magnetosphere",
        "url": null,
        "searchQuery": "NASA Goddard Space Weather and Earth's Magnetosphere",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Mô phỏng 3D gió Mặt Trời bị từ quyển hình giọt nước làm lệch hướng."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 7 Từ trường Trái Đất sử dụng la bàn",
        "url": null,
        "searchQuery": "KHTN 7 Từ trường Trái Đất sử dụng la bàn",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK lớp 7 về từ trường Trái Đất và la bàn."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Magnets and Electromagnets",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/magnets-and-electromagnets",
      "verified": true,
      "tasks": [
        "Kéo la bàn quanh nam châm thanh, vẽ lại hướng kim tại 8 điểm.",
        "Bật Field để xem toàn bộ đường sức từ.",
        "So sánh hình ảnh với từ trường Trái Đất: cực nào giống cực nào?"
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/magnets-and-electromagnets/latest/magnets-and-electromagnets_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w8-sat-s2-magnet-lab",
    "status": "ready",
    "week": 8,
    "day": "Saturday",
    "weekLabel": "Week 8 · Term 4",
    "date": "2026-11-28",
    "subject": "stem",
    "title": "Virtual Lab: Magnets, Compasses & Field Lines",
    "titleVi": "Phòng thí nghiệm ảo: Nam châm, la bàn & đường sức từ",
    "learningIntentions": [],
    "video": {
      "title": "Phòng thí nghiệm ảo: Nam châm, la bàn & đường sức từ",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Mô phỏng cho phép 'nhìn thấy' từ trường bằng la bàn và đường sức. Bên ngoài nam châm, đường sức đi từ cực Bắc sang cực Nam và dày đặc nhất gần hai cực. Nam châm điện là cuộn dây có dòng điện chạy qua: tăng dòng điện hoặc số vòng dây thì mạnh hơn, đảo chiều dòng điện thì đổi cực. Từ đó em hiểu vì sao Trái Đất, một 'nam châm khổng lồ', dẫn hạt mang điện về vùng cực.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w8-sat-s2-magnet-lab-cc-2",
          "prompt": "Đảo chiều dòng điện trong nam châm điện làm đổi cực của nó. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Liên hệ chiều dòng điện với cực từ."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w8-sat-s2-magnet-lab-cc-1",
          "question": "Bên ngoài nam châm, đường sức từ đi theo hướng nào?",
          "answer": "Từ cực Bắc (N) sang cực Nam (S).",
          "insight": "Đọc đúng quy ước hướng đường sức."
        },
        {
          "id": "w8-sat-s2-magnet-lab-cc-3",
          "question": "Muốn nam châm điện mạnh hơn mà không đổi pin, em làm gì?",
          "answer": "Tăng số vòng dây hoặc thêm lõi sắt vào trong cuộn dây.",
          "insight": "Thiết kế dựa trên các yếu tố ảnh hưởng."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w8-sat-s2-magnet-lab-pq-01",
          "prompt": "Kim la bàn thực chất là gì?",
          "options": [
            "Một cục pin",
            "Một cảm biến GPS",
            "Một nam châm nhỏ có thể xoay tự do",
            "Một mẩu nhựa có màu"
          ],
          "correctIndex": 2,
          "explanation": "Kim là nam châm nhỏ nên tự xoay theo đường sức từ.\n\nLa bàn hoạt động không cần pin hay GPS.",
          "hint": "Vì sao kim la bàn bị nam châm hút lệch?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-02",
          "prompt": "Đường sức từ của nam châm thanh dày đặc nhất ở đâu?",
          "options": [
            "Phân bố đều khắp nơi",
            "Ở rất xa nam châm",
            "Gần hai cực",
            "Ở giữa thân nam châm"
          ],
          "correctIndex": 2,
          "explanation": "Từ trường mạnh nhất ở hai cực nên đường sức dày nhất ở đó.\n\nỞ giữa và ở xa, từ trường yếu hơn.",
          "hint": "Rắc mạt sắt quanh nam châm, chỗ nào mạt sắt bám nhiều nhất?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-03",
          "prompt": "Nam châm điện gồm những gì?",
          "options": [
            "Một cục đá nam châm tự nhiên",
            "Một bóng đèn",
            "Cuộn dây có dòng điện chạy qua, thường quấn quanh lõi sắt",
            "Một thanh nhựa"
          ],
          "correctIndex": 2,
          "explanation": "Dòng điện qua cuộn dây tạo từ trường; lõi sắt làm từ trường mạnh hơn.\n\nNam châm điện cần dòng điện; đá nam châm tự nhiên là nam châm vĩnh cửu.",
          "hint": "Tên gọi có chữ 'điện'."
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-04",
          "prompt": "Trong mô phỏng, tăng điện áp pin thì nam châm điện thế nào?",
          "options": [
            "Không đổi",
            "Yếu hơn",
            "Đổi cực",
            "Mạnh hơn"
          ],
          "correctIndex": 3,
          "explanation": "Dòng điện lớn hơn tạo từ trường mạnh hơn.\n\nĐổi cực xảy ra khi đảo chiều pin, không phải khi tăng điện áp.",
          "hint": "Điện áp lớn hơn → dòng điện ...?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-05",
          "prompt": "Kẹp giấy bị nam châm hút vì nó làm bằng gì?",
          "options": [
            "Nhựa",
            "Thép (chứa sắt)",
            "Nhôm",
            "Đồng"
          ],
          "correctIndex": 1,
          "explanation": "Sắt và thép là vật liệu sắt từ nên bị nam châm hút.\n\nNhựa, nhôm và đồng không bị nam châm hút rõ rệt.",
          "hint": "Kim loại nào bị nam châm hút mạnh?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-06",
          "prompt": "Ưu điểm của nam châm điện so với nam châm vĩnh cửu là gì?",
          "options": [
            "Luôn mạnh hơn nam châm vĩnh cửu",
            "Có thể bật/tắt và điều chỉnh độ mạnh",
            "Không cần điện",
            "Không bao giờ hết từ tính"
          ],
          "correctIndex": 1,
          "explanation": "Ngắt điện là tắt từ trường; chỉnh dòng điện là chỉnh độ mạnh.\n\nNam châm điện cần điện; không phải lúc nào cũng mạnh hơn.",
          "hint": "Cần cẩu ở bãi phế liệu nhấc rồi thả sắt vụn bằng cách nào?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-07",
          "prompt": "Một cuộn 50 vòng tạo lực từ 5 đơn vị. Giả sử lực tỉ lệ thuận với số vòng, cuộn 200 vòng tạo bao nhiêu?",
          "options": [
            "10 đơn vị",
            "250 đơn vị",
            "20 đơn vị",
            "50 đơn vị"
          ],
          "correctIndex": 2,
          "explanation": "200 ÷ 50 = 4 lần → 5 × 4 = 20 đơn vị.\n\n10 là chỉ gấp đôi; 250 là cộng 200 + 50.",
          "hint": "200 vòng gấp mấy lần 50 vòng?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-08",
          "prompt": "Cực Bắc của kim la bàn chỉ về phía Bắc địa lý. Vậy gần cực Bắc địa lý là loại cực từ nào?",
          "options": [
            "Không có cực từ nào",
            "Cả hai cực",
            "Cực Bắc từ",
            "Cực Nam từ"
          ],
          "correctIndex": 3,
          "explanation": "Cực N của kim bị cực S hút, nên gần cực Bắc địa lý là cực Nam từ của 'nam châm Trái Đất'.\n\nCực khác tên mới hút nhau; nếu là cực Bắc từ thì kim sẽ bị đẩy ra.",
          "hint": "Cực N của kim bị hút về đó. Cực nào hút cực N?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-09",
          "prompt": "Trục từ của Trái Đất lệch khoảng 10° so với trục quay. Hệ quả là gì?",
          "options": [
            "Trái Đất có 4 mùa",
            "Ngày và đêm dài bằng nhau",
            "Cực từ không trùng cực địa lý, la bàn có độ lệch từ ở nhiều nơi",
            "Mặt Trăng có pha"
          ],
          "correctIndex": 2,
          "explanation": "Người đi biển và phi công phải hiệu chỉnh độ lệch từ khi dùng la bàn.\n\nMùa do trục quay nghiêng so với quỹ đạo; pha Mặt Trăng do vị trí Mặt Trăng.",
          "hint": "Hướng Bắc la bàn và hướng Bắc thật có giống nhau không?"
        },
        {
          "id": "w8-sat-s2-magnet-lab-pq-10",
          "prompt": "Dựa vào mô phỏng, vì sao cực quang thường xuất hiện thành vòng quanh vùng cực?",
          "options": [
            "Vì Mặt Trời chỉ chiếu vào vùng cực",
            "Đường sức từ hội tụ quanh vùng cực, dẫn hạt mang điện xuống đó",
            "Vì vùng cực có nhiều băng phản chiếu",
            "Vì vùng cực lạnh nhất"
          ],
          "correctIndex": 1,
          "explanation": "Hạt mang điện đi dọc đường sức và đổ vào khí quyển tại vùng đường sức đi vào Trái Đất, tạo vòng cực quang.\n\nNhiệt độ và băng không tạo ra cực quang; Mặt Trời chiếu khắp nơi.",
          "hint": "Nhìn lại hình đường sức gần hai cực nam châm."
        }
      ]
    },
    "session": 2,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 2: Từ trường Trái Đất & Cực quang",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "ESA Web TV",
        "title": "Firefoxes and whale spouts light up Earth's shield",
        "url": "https://www.esa.int/esatv/Videos/2023/09/Firefoxes_and_whale_spouts_light_up_Earth_s_shield",
        "searchQuery": "Firefoxes and whale spouts light up Earth's shield",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Cực quang trên Kiruna (Thụy Điển) và mạng lưới dịch vụ thời tiết không gian của ESA."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 7 Từ trường Trái Đất sử dụng la bàn",
        "url": null,
        "searchQuery": "KHTN 7 Từ trường Trái Đất sử dụng la bàn",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK lớp 7 về từ trường Trái Đất và la bàn."
      },
      {
        "language": "en",
        "platform": "NASA / NOAA",
        "title": "NASA Goddard Space Weather and Earth's Magnetosphere",
        "url": null,
        "searchQuery": "NASA Goddard Space Weather and Earth's Magnetosphere",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Mô phỏng 3D gió Mặt Trời bị từ quyển hình giọt nước làm lệch hướng."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Magnets and Electromagnets",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/magnets-and-electromagnets",
      "verified": true,
      "tasks": [
        "Tab Bar Magnet: bật Field, quan sát vùng đường sức dày nhất.",
        "Tab Electromagnet: tăng điện áp pin và đo bằng Field Meter.",
        "Đảo chiều pin, quan sát kim la bàn.",
        "Tăng số vòng dây (nếu có) và so sánh độ mạnh."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/magnets-and-electromagnets/latest/magnets-and-electromagnets_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w8-sun-s2-aurora-forecast",
    "status": "ready",
    "week": 8,
    "day": "Sunday",
    "weekLabel": "Week 8 · Term 4",
    "date": "2026-11-29",
    "subject": "stem",
    "title": "Hands-on Engineer: Decoding & Forecasting Auroras",
    "titleVi": "Kỹ sư thực chiến: Giải mã & dự báo cực quang",
    "learningIntentions": [],
    "video": {
      "title": "Kỹ sư thực chiến: Giải mã & dự báo cực quang",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Khi hạt từ gió Mặt Trời theo đường sức từ lao xuống thượng tầng khí quyển (khoảng 100–300 km), chúng kích thích nguyên tử oxy và nitơ phát sáng. Oxy ở khoảng 100–240 km phát màu xanh lục phổ biến nhất; oxy ở cao hơn phát màu đỏ; nitơ cho sắc xanh lam và tím. Ở Nam bán cầu gọi là Aurora Australis, và khi bão mạnh có thể nhìn thấy từ New Zealand (như tháng 5/2024). Nhà dự báo kết hợp chỉ số Kp, bản đồ vòng cực quang và dự báo mây để chọn đêm săn cực quang.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w8-sun-s2-aurora-forecast-cc-2",
          "prompt": "Cực quang ở Nam bán cầu gọi là Aurora Australis. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Phân biệt Aurora Borealis (Bắc) và Australis (Nam)."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w8-sun-s2-aurora-forecast-cc-1",
          "question": "Màu xanh lục phổ biến của cực quang do nguyên tố nào tạo ra?",
          "answer": "Nguyên tử oxy, ở độ cao khoảng 100–240 km.",
          "insight": "Liên hệ màu sắc với nguyên tố và độ cao."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-cc-3",
          "question": "Ở New Zealand, khi nào em có cơ hội tốt nhất để thấy cực quang?",
          "answer": "Đêm tối, trời quang mây, xa ánh đèn thành phố, nhìn về phía Nam, khi Kp cao.",
          "insight": "Kết hợp nhiều điều kiện để lập kế hoạch quan sát."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w8-sun-s2-aurora-forecast-pq-01",
          "prompt": "Cực quang xảy ra ở độ cao nào?",
          "options": [
            "Sát mặt đất",
            "Trong các đám mây mưa",
            "Thượng tầng khí quyển, khoảng 100–300 km",
            "Trên bề mặt Mặt Trăng"
          ],
          "correctIndex": 2,
          "explanation": "Hạt va chạm với khí loãng ở thượng tầng khí quyển, khoảng 100–300 km.\n\nMây mưa chỉ cao vài km; Mặt Trăng không có khí quyển đáng kể.",
          "hint": "Cao hơn máy bay rất nhiều, gần độ cao của ISS."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-02",
          "prompt": "Ở New Zealand, nhìn về hướng nào để tìm Aurora Australis?",
          "options": [
            "Hướng Tây",
            "Hướng Đông",
            "Hướng Nam",
            "Hướng Bắc"
          ],
          "correctIndex": 2,
          "explanation": "Vòng cực quang ở phía Nam Cực, nên nhìn về chân trời phía Nam.\n\nVòng cực quang Nam nằm quanh Nam Cực.",
          "hint": "Nam Cực ở phía nào của New Zealand?"
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-03",
          "prompt": "Màu đỏ của cực quang chủ yếu do đâu?",
          "options": [
            "Nguyên tử oxy ở độ cao lớn",
            "Bụi núi lửa",
            "Nitơ ở sát mặt đất",
            "Ánh hoàng hôn"
          ],
          "correctIndex": 0,
          "explanation": "Oxy ở trên khoảng 240 km phát ánh sáng đỏ.\n\nNitơ chủ yếu cho xanh lam, tím; bụi và hoàng hôn không tạo cực quang.",
          "hint": "Cùng là oxy nhưng ở cao hơn."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-04",
          "prompt": "Một camera chụp 2 ảnh mỗi giây trong 10 phút, rồi ghép thành video phát 25 ảnh mỗi giây. Video dài bao nhiêu giây?",
          "options": [
            "48 giây",
            "300 giây",
            "120 giây",
            "24 giây"
          ],
          "correctIndex": 0,
          "explanation": "1 200 ảnh ÷ 25 ảnh/giây = 48 giây.\n\n120 giây là số ảnh mỗi phút; 24 giây là quên nhân 2 ảnh/giây.",
          "hint": "Tính tổng số ảnh trước: 2 × 600."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-05",
          "prompt": "Sau khi nguyên tử trong khí quyển bị hạt mang điện kích thích, điều gì xảy ra?",
          "options": [
            "Nó phát ra ánh sáng khi trở lại trạng thái bình thường",
            "Nó nổ tung",
            "Nó biến thành nguyên tử khác",
            "Nó rơi xuống đất"
          ],
          "correctIndex": 0,
          "explanation": "Nguyên tử giải phóng năng lượng thừa dưới dạng photon ánh sáng có màu đặc trưng.\n\nKích thích không làm nguyên tử nổ hay biến đổi nguyên tố.",
          "hint": "Năng lượng nhận vào phải đi đâu đó."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-06",
          "prompt": "Dự báo Kp = 7 thay vì Kp = 3. Vùng có thể thấy cực quang thay đổi thế nào?",
          "options": [
            "Thu hẹp về sát cực",
            "Lan về vĩ độ thấp hơn (xa cực hơn)",
            "Chỉ thấy ở xích đạo",
            "Không thay đổi"
          ],
          "correctIndex": 1,
          "explanation": "Bão mạnh mở rộng vòng cực quang ra xa cực, nên những nơi như NZ có cơ hội thấy.\n\nKp cao làm vòng cực quang mở rộng, không thu hẹp.",
          "hint": "Nhớ lại bài lab ngày thứ Bảy tuần trước."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-07",
          "prompt": "Bản đồ cho xác suất cực quang 30% ở vùng của em, nhưng dự báo trời 90% mây. Có nên đi săn cực quang?",
          "options": [
            "Chắc chắn sẽ thấy",
            "Cực quang ở dưới mây nên vẫn thấy",
            "Mây làm cực quang sáng hơn",
            "Cơ hội thấp vì mây che, nên chờ một đêm trời quang"
          ],
          "correctIndex": 3,
          "explanation": "Mây dày che khuất ánh sáng cực quang; cần cả hoạt động mạnh và trời quang.\n\nCực quang ở cao hơn mây rất nhiều nên mây sẽ che khuất nó.",
          "hint": "Cực quang ở 100 km, mây ở vài km. Cái nào ở trên?"
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-08",
          "prompt": "Vì sao ảnh chụp thường cho thấy cực quang rực rỡ hơn khi nhìn bằng mắt thường?",
          "options": [
            "Camera thêm màu giả",
            "Camera phơi sáng lâu thu nhiều ánh sáng hơn; mắt người kém nhạy màu trong bóng tối",
            "Mắt người không nhìn được ánh sáng xanh",
            "Cực quang chỉ phát tia hồng ngoại"
          ],
          "correctIndex": 1,
          "explanation": "Phơi sáng nhiều giây gom ánh sáng yếu; tế bào cảm nhận màu của mắt hoạt động kém khi tối.\n\nMàu là thật; mắt người nhìn được màu xanh lục, chỉ kém nhạy trong tối.",
          "hint": "Ban đêm, em thấy màu sắc đồ vật có rõ như ban ngày không?"
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-09",
          "prompt": "Vì sao cực quang mạnh và nhiễu GPS thường xảy ra cùng lúc?",
          "options": [
            "Cùng nguyên nhân: năng lượng từ gió Mặt Trời xáo trộn thượng tầng khí quyển và tầng điện ly",
            "Vì vệ tinh GPS tạo ra cực quang",
            "Chỉ là trùng hợp ngẫu nhiên",
            "Vì cực quang chặn tín hiệu GPS bằng ánh sáng"
          ],
          "correctIndex": 0,
          "explanation": "Bão địa từ đồng thời tạo cực quang và làm tầng điện ly biến động, làm lệch tín hiệu GPS.\n\nÁnh sáng nhìn thấy không chặn sóng vô tuyến; vệ tinh GPS không tạo cực quang.",
          "hint": "Nhớ lại bài kỹ sư thực chiến tuần trước."
        },
        {
          "id": "w8-sun-s2-aurora-forecast-pq-10",
          "prompt": "Kính thiên văn Hubble chụp được cực quang trên Sao Mộc. Điều này cho biết Sao Mộc có gì?",
          "options": [
            "Không có gì đặc biệt",
            "Có rừng cây",
            "Có đại dương nước lỏng trên bề mặt",
            "Có từ trường và có khí quyển"
          ],
          "correctIndex": 3,
          "explanation": "Cần từ trường dẫn hạt mang điện và khí quyển để phát sáng; Sao Mộc có cả hai, từ trường rất mạnh.\n\nCực quang không cần đại dương hay sự sống.",
          "hint": "Cực quang trên Trái Đất cần hai thứ nào?"
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 2: Từ trường Trái Đất & Cực quang",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "ESA",
        "title": "Aurora and clouds (Thomas Pesquet timelapse)",
        "url": "https://www.esa.int/ESA_Multimedia/Videos/2021/09/Aurora_and_clouds",
        "searchQuery": "Aurora and clouds (Thomas Pesquet timelapse)",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Time-lapse Aurora Australis nhìn từ ISS; mô tả giải thích màu xanh lục và đỏ của oxy."
      },
      {
        "language": "en",
        "platform": "ESA Web TV",
        "title": "Firefoxes and whale spouts light up Earth's shield",
        "url": "https://www.esa.int/esatv/Videos/2023/09/Firefoxes_and_whale_spouts_light_up_Earth_s_shield",
        "searchQuery": "Firefoxes and whale spouts light up Earth's shield",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Cực quang trên Kiruna (Thụy Điển) và mạng lưới dịch vụ thời tiết không gian của ESA."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Cực quang hình thành như thế nào",
        "url": null,
        "searchQuery": "Cực quang hình thành như thế nào",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về cực quang."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "NOAA SWPC – Aurora 30-Minute Forecast",
      "platform": "NOAA",
      "url": "https://www.swpc.noaa.gov/products/aurora-30-minute-forecast",
      "verified": true,
      "tasks": [
        "Chuyển sang bản đồ Nam bán cầu.",
        "Ghi lại mức xác suất cực quang gần New Zealand.",
        "Đối chiếu với chỉ số Kp hiện tại.",
        "Viết khuyến nghị: tối nay có nên đi săn cực quang không, vì sao?"
      ]
    }
  },
  {
    "id": "w9-fri-s2-atmosphere-layers",
    "status": "ready",
    "week": 9,
    "day": "Friday",
    "weekLabel": "Week 9 · Term 4",
    "date": "2026-12-04",
    "subject": "stem",
    "title": "Layers of the Atmosphere & the Troposphere",
    "titleVi": "Các tầng khí quyển & tầng đối lưu",
    "learningIntentions": [],
    "video": {
      "title": "Các tầng khí quyển & tầng đối lưu",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Khí quyển chia thành nhiều tầng. Tầng đối lưu (từ mặt đất lên khoảng 8–15 km) chứa gần như toàn bộ mây, mưa và thời tiết; càng lên cao càng lạnh, trung bình giảm khoảng 6,5°C mỗi km. Tầng bình lưu chứa lớp ozone hấp thụ tia cực tím. Sao băng cháy chủ yếu ở tầng trung lưu. Cực quang và trạm ISS ở tầng nhiệt quyển. Không khí gồm khoảng 78% nitơ và 21% oxy.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w9-fri-s2-atmosphere-layers-cc-2",
          "prompt": "Càng lên cao trong tầng đối lưu, không khí càng ấm. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Trong tầng đối lưu nhiệt độ giảm theo độ cao (khoảng 6,5°C/km)."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w9-fri-s2-atmosphere-layers-cc-1",
          "question": "Mây và mưa xảy ra chủ yếu ở tầng khí quyển nào?",
          "answer": "Tầng đối lưu.",
          "insight": "Định vị thời tiết trong cấu trúc khí quyển."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-cc-3",
          "question": "Máy bay bay ở độ cao 11 km, gần đỉnh tầng đối lưu. Nếu mặt đất 20°C, nhiệt độ bên ngoài máy bay khoảng bao nhiêu?",
          "answer": "20 − 6,5 × 11 ≈ −51,5°C, tức khoảng −50°C.",
          "insight": "Áp dụng tỉ lệ giảm nhiệt theo độ cao."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-01",
          "prompt": "Lớp ozone nằm chủ yếu ở tầng nào?",
          "options": [
            "Tầng đối lưu",
            "Tầng bình lưu",
            "Tầng ngoại quyển",
            "Tầng nhiệt quyển"
          ],
          "correctIndex": 1,
          "explanation": "Ozone tập trung ở tầng bình lưu, khoảng 15–35 km.\n\nTầng đối lưu là nơi có thời tiết; nhiệt quyển và ngoại quyển ở cao hơn nhiều.",
          "hint": "Tầng ngay phía trên tầng đối lưu."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-02",
          "prompt": "Khí nào chiếm nhiều nhất trong không khí?",
          "options": [
            "Oxy",
            "CO₂",
            "Nitơ (khoảng 78%)",
            "Argon"
          ],
          "correctIndex": 2,
          "explanation": "Nitơ chiếm khoảng 78% thể tích không khí.\n\nOxy khoảng 21%; CO₂ và argon chỉ chiếm phần rất nhỏ.",
          "hint": "Không phải khí ta cần để thở."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-03",
          "prompt": "Trạm vũ trụ ISS bay trong tầng khí quyển nào?",
          "options": [
            "Tầng đối lưu",
            "Tầng trung lưu",
            "Tầng nhiệt quyển",
            "Tầng bình lưu"
          ],
          "correctIndex": 2,
          "explanation": "Tầng nhiệt quyển kéo dài từ khoảng 85 km lên vài trăm km.\n\nBa tầng kia đều thấp hơn 100 km; ISS ở khoảng 400 km.",
          "hint": "Tầng có cực quang."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-04",
          "prompt": "Nhiệt độ giảm 6,5°C mỗi km. Mặt đất 25°C thì đỉnh núi cao 2 km khoảng bao nhiêu độ?",
          "options": [
            "38°C",
            "18,5°C",
            "13°C",
            "12°C"
          ],
          "correctIndex": 3,
          "explanation": "25 − 13 = 12°C.\n\n18,5 là chỉ trừ cho 1 km; 38 là cộng thay vì trừ.",
          "hint": "Nhiệt độ giảm 6,5 × 2 = ?"
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-05",
          "prompt": "Đỉnh Everest cao khoảng 8,8 km. Nếu mặt biển 30°C, đỉnh núi khoảng bao nhiêu độ?",
          "options": [
            "Khoảng 87°C",
            "Khoảng −57°C",
            "Khoảng −27°C",
            "Khoảng 2°C"
          ],
          "correctIndex": 2,
          "explanation": "30 − 57,2 ≈ −27°C.\n\n−57 là lấy 57 làm nhiệt độ; 87 là cộng thay vì trừ.",
          "hint": "6,5 × 8,8 ≈ 57."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-06",
          "prompt": "Cực quang và trạm ISS đều nằm trong tầng nào?",
          "options": [
            "Tầng đối lưu",
            "Tầng trung lưu",
            "Tầng nhiệt quyển",
            "Tầng bình lưu"
          ],
          "correctIndex": 2,
          "explanation": "Cả hai đều ở tầng nhiệt quyển.\n\nCực quang ở 100–300 km và ISS ở 400 km, đều trên 85 km.",
          "hint": "Nhớ lại độ cao cực quang ở bài W8."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-07",
          "prompt": "Sao băng cháy chủ yếu ở tầng nào?",
          "options": [
            "Tầng bình lưu",
            "Tầng ngoại quyển",
            "Tầng trung lưu",
            "Tầng đối lưu"
          ],
          "correctIndex": 2,
          "explanation": "Thiên thạch nhỏ ma sát với không khí ở tầng trung lưu và cháy sáng.\n\nSao băng cháy ở khoảng 50–85 km.",
          "hint": "Tầng nằm giữa bình lưu và nhiệt quyển."
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-08",
          "prompt": "Vì sao tầng đối lưu ở xích đạo dày (khoảng 15–18 km) hơn ở vùng cực (khoảng 8 km)?",
          "options": [
            "Vì xích đạo có nhiều núi",
            "Không khí nóng ở xích đạo bốc lên mạnh, đẩy đỉnh tầng đối lưu lên cao",
            "Vì vùng cực không có không khí",
            "Vì xích đạo gần Mặt Trời hơn hàng nghìn km"
          ],
          "correctIndex": 1,
          "explanation": "Đối lưu mạnh ở vùng nóng đẩy không khí lên cao hơn.\n\nKhoảng cách tới Mặt Trời gần như bằng nhau; vùng cực vẫn có không khí.",
          "hint": "Không khí nóng nhẹ hơn nên làm gì?"
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-09",
          "prompt": "Không khí ẩm bốc lên, nguội dần. Điều gì xảy ra với hơi nước?",
          "options": [
            "Biến thành oxy",
            "Bay ra ngoài không gian",
            "Ngưng tụ thành mây và có thể gây mưa",
            "Nóng lên và biến mất"
          ],
          "correctIndex": 2,
          "explanation": "Lên cao lạnh đi, hơi nước ngưng tụ thành giọt nhỏ tạo mây, giọt lớn dần rơi thành mưa.\n\nHơi nước không biến thành oxy và không thoát ra không gian.",
          "hint": "Hơi thở của em vào ngày lạnh thành gì?"
        },
        {
          "id": "w9-fri-s2-atmosphere-layers-pq-10",
          "prompt": "Áp suất không khí giảm khoảng một nửa mỗi khi lên cao thêm khoảng 5,5 km. Ở độ cao 11 km, áp suất còn khoảng bao nhiêu so với mặt đất?",
          "options": [
            "Khoảng 1/4",
            "Khoảng 1/8",
            "Khoảng 1/2",
            "Bằng 0"
          ],
          "correctIndex": 0,
          "explanation": "Hai lần giảm một nửa: 1/2 × 1/2 = 1/4. Vì thế máy bay phải điều áp khoang hành khách.\n\n1/2 là chỉ sau 5,5 km; 1/8 là sau 16,5 km.",
          "hint": "11 km gồm mấy lần 5,5 km?"
        }
      ]
    },
    "session": 2,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 3: Khí hậu, tầng đối lưu và giám sát từ vệ tinh",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NOAA SciJinks",
        "title": "NOAA SciJinks layers of the atmosphere",
        "url": null,
        "searchQuery": "NOAA SciJinks layers of the atmosphere",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Các tầng khí quyển và nơi thời tiết xảy ra."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Địa lí 6 Lớp vỏ khí khối khí khí áp và gió",
        "url": null,
        "searchQuery": "Địa lí 6 Lớp vỏ khí khối khí khí áp và gió",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK về các tầng khí quyển."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "NASA's Eyes on the Earth",
      "platform": "NASA",
      "url": "https://eyes.nasa.gov/apps/earth/",
      "verified": true,
      "tasks": [
        "Chọn một vệ tinh đo khí quyển và xem quỹ đạo của nó.",
        "Bật lớp dữ liệu nhiệt độ hoặc mây.",
        "Ghi lại: vệ tinh này bay ở tầng khí quyển nào?"
      ]
    }
  },
  {
    "id": "w9-sat-s2-greenhouse-lab",
    "status": "ready",
    "week": 9,
    "day": "Saturday",
    "weekLabel": "Week 9 · Term 4",
    "date": "2026-12-05",
    "subject": "stem",
    "title": "Virtual Lab: The Greenhouse Effect",
    "titleVi": "Phòng thí nghiệm ảo: Hiệu ứng nhà kính",
    "learningIntentions": [],
    "video": {
      "title": "Phòng thí nghiệm ảo: Hiệu ứng nhà kính",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Ánh sáng Mặt Trời đi qua khí quyển và làm nóng mặt đất. Mặt đất phát lại năng lượng dưới dạng tia hồng ngoại. Khí nhà kính (CO₂, methane, hơi nước) hấp thụ và phát lại một phần tia hồng ngoại, giữ Trái Đất ấm: không có hiệu ứng nhà kính tự nhiên, nhiệt độ trung bình chỉ khoảng −18°C thay vì khoảng 15°C. Khi nồng độ khí nhà kính tăng, Trái Đất giữ lại nhiều nhiệt hơn và ấm lên.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w9-sat-s2-greenhouse-lab-cc-2",
          "prompt": "Hiệu ứng nhà kính hoàn toàn có hại; không có nó Trái Đất sẽ tốt hơn. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Hiệu ứng nhà kính tự nhiên giữ Trái Đất ấm đủ cho sự sống; vấn đề là phần tăng thêm."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w9-sat-s2-greenhouse-lab-cc-1",
          "question": "Khí nhà kính hấp thụ chủ yếu loại bức xạ nào phát ra từ Trái Đất?",
          "answer": "Tia hồng ngoại (bức xạ nhiệt).",
          "insight": "Phân biệt ánh sáng nhìn thấy đi vào với hồng ngoại đi ra."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-cc-3",
          "question": "Trong mô phỏng, khi tăng nồng độ khí nhà kính, nhiệt kế thay đổi thế nào?",
          "answer": "Nhiệt độ tăng dần rồi ổn định ở một mức cân bằng mới cao hơn.",
          "insight": "Quan sát khái niệm cân bằng năng lượng."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-01",
          "prompt": "Trong mô phỏng, loại photon nào bị khí nhà kính 'bắt' lại nhiều hơn?",
          "options": [
            "Photon hồng ngoại phát ra từ mặt đất",
            "Không loại nào",
            "Cả hai như nhau",
            "Photon ánh sáng nhìn thấy từ Mặt Trời"
          ],
          "correctIndex": 0,
          "explanation": "Khí nhà kính trong suốt với ánh sáng nhìn thấy nhưng hấp thụ hồng ngoại.\n\nÁnh sáng nhìn thấy phần lớn đi xuyên qua khí nhà kính.",
          "hint": "Quan sát photon nào tương tác với phân tử khí."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-02",
          "prompt": "Khí nào là khí nhà kính?",
          "options": [
            "O₂",
            "N₂",
            "Argon",
            "CO₂"
          ],
          "correctIndex": 3,
          "explanation": "CO₂, methane và hơi nước là những khí nhà kính quan trọng.\n\nNitơ, oxy và argon gần như không hấp thụ tia hồng ngoại.",
          "hint": "Khí thải ra khi đốt xăng, than."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-03",
          "prompt": "Nhiệt độ trung bình Trái Đất khoảng 15°C là nhờ điều gì?",
          "options": [
            "Ánh trăng",
            "Gió Mặt Trời",
            "Hiệu ứng nhà kính tự nhiên",
            "Lõi Trái Đất nóng"
          ],
          "correctIndex": 2,
          "explanation": "Khí nhà kính giữ lại một phần nhiệt, nâng nhiệt độ trung bình lên khoảng 15°C.\n\nNhiệt từ lõi quá nhỏ ở bề mặt; ánh trăng và gió Mặt Trời không làm ấm đáng kể.",
          "hint": "Không có nó, nhiệt độ sẽ khoảng −18°C."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-04",
          "prompt": "Không có hiệu ứng nhà kính: −18°C. Có hiệu ứng nhà kính: 15°C. Chênh lệch là bao nhiêu?",
          "options": [
            "18°C",
            "15°C",
            "33°C",
            "3°C"
          ],
          "correctIndex": 2,
          "explanation": "15 − (−18) = 33°C.\n\n3 là lấy 18 − 15 mà bỏ qua dấu âm.",
          "hint": "Từ −18 lên 0 rồi từ 0 lên 15."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-05",
          "prompt": "Vì sao mặt băng trắng giúp làm mát Trái Đất?",
          "options": [
            "Băng tạo ra khí lạnh",
            "Phản xạ phần lớn ánh sáng Mặt Trời trở lại không gian",
            "Băng chặn gió Mặt Trời",
            "Băng hấp thụ nhiều ánh sáng hơn đất"
          ],
          "correctIndex": 1,
          "explanation": "Bề mặt sáng có hệ số phản xạ (albedo) cao, ít hấp thụ năng lượng.\n\nBăng phản xạ chứ không hấp thụ nhiều; không liên quan gió Mặt Trời.",
          "hint": "Mặc áo trắng hay áo đen dưới nắng mát hơn?"
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-06",
          "prompt": "Băng tan → lộ ra nước và đất tối màu → hấp thụ nhiều nhiệt hơn → băng tan thêm. Hiện tượng này gọi là gì?",
          "options": [
            "Hiệu ứng làm mát",
            "Vòng phản hồi âm",
            "Cân bằng hoàn hảo",
            "Vòng phản hồi dương"
          ],
          "correctIndex": 3,
          "explanation": "Thay đổi tự khuếch đại chính nó: đó là phản hồi dương.\n\nPhản hồi âm làm thay đổi yếu đi; ở đây thay đổi được khuếch đại.",
          "hint": "Kết quả quay lại làm nguyên nhân mạnh thêm."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-07",
          "prompt": "Nồng độ CO₂ khoảng 317 ppm năm 1960 và khoảng 420 ppm hiện nay. Đã tăng khoảng bao nhiêu phần trăm?",
          "options": [
            "Khoảng 100%",
            "Khoảng 32%",
            "Khoảng 50%",
            "Khoảng 10%"
          ],
          "correctIndex": 1,
          "explanation": "(420 − 317) ÷ 317 ≈ 103 ÷ 317 ≈ 32%.\n\n100% nghĩa là tăng gấp đôi; 10% và 50% là ước lượng sai.",
          "hint": "Phần tăng ÷ giá trị ban đầu × 100%."
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-08",
          "prompt": "Sao Kim xa Mặt Trời hơn Sao Thủy nhưng nóng hơn (khoảng 460°C). Vì sao?",
          "options": [
            "Sao Kim có lõi nóng hơn",
            "Khí quyển rất dày CO₂ tạo hiệu ứng nhà kính cực mạnh",
            "Sao Kim quay nhanh nhất",
            "Sao Kim có nhiều núi lửa đang phun"
          ],
          "correctIndex": 1,
          "explanation": "Lớp CO₂ dày đặc giữ gần như toàn bộ nhiệt, biến Sao Kim thành nơi nóng nhất trong các hành tinh.\n\nNúi lửa, tốc độ quay hay lõi không giải thích được nhiệt độ cao đều khắp hành tinh.",
          "hint": "Khí quyển Sao Kim chủ yếu là khí gì?"
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-09",
          "prompt": "Vì sao các nhà khoa học đo CO₂ toàn cầu bằng vệ tinh (như OCO-2 của NASA)?",
          "options": [
            "Vệ tinh phủ toàn cầu, kể cả đại dương và vùng xa xôi",
            "Trạm mặt đất không đo được CO₂",
            "Vệ tinh tạo ra CO₂",
            "Vệ tinh rẻ hơn mọi trạm đo"
          ],
          "correctIndex": 0,
          "explanation": "Vệ tinh bổ sung cho trạm mặt đất bằng dữ liệu phủ khắp hành tinh.\n\nTrạm mặt đất đo được CO₂ rất chính xác nhưng chỉ tại chỗ.",
          "hint": "Có bao nhiêu trạm đo giữa Thái Bình Dương?"
        },
        {
          "id": "w9-sat-s2-greenhouse-lab-pq-10",
          "prompt": "Nếu năng lượng Trái Đất nhận vào bằng năng lượng phát ra, nhiệt độ trung bình sẽ thế nào?",
          "options": [
            "Ổn định (cân bằng)",
            "Tăng liên tục",
            "Giảm liên tục",
            "Dao động mạnh mỗi ngày"
          ],
          "correctIndex": 0,
          "explanation": "Vào = ra → năng lượng không tích tụ → nhiệt độ cân bằng.\n\nChỉ khi vào khác ra thì nhiệt độ mới tăng hay giảm.",
          "hint": "Bồn nước có nước chảy vào bằng nước chảy ra thì mực nước thế nào?"
        }
      ]
    },
    "session": 2,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 3: Khí hậu, tầng đối lưu và giám sát từ vệ tinh",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "ESA Paxi",
        "title": "Paxi - The Greenhouse Effect",
        "url": null,
        "searchQuery": "Paxi - The Greenhouse Effect",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Paxi giải thích khí nhà kính giữ nhiệt trong khí quyển."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Địa lí 6 Lớp vỏ khí khối khí khí áp và gió",
        "url": null,
        "searchQuery": "Địa lí 6 Lớp vỏ khí khối khí khí áp và gió",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK về các tầng khí quyển."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Greenhouse Effect",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/greenhouse-effect",
      "verified": true,
      "tasks": [
        "Tab Waves hoặc Photons: bật ánh sáng Mặt Trời, quan sát photon đi vào và đi ra.",
        "Tăng nồng độ khí nhà kính, theo dõi nhiệt kế đến khi ổn định.",
        "Thêm mây và ghi lại thay đổi.",
        "So sánh nhiệt độ ổn định ở ba mức nồng độ khác nhau."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/greenhouse-effect/latest/greenhouse-effect_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w9-sun-s2-earth-observation",
    "status": "ready",
    "week": 9,
    "day": "Sunday",
    "weekLabel": "Week 9 · Term 4",
    "date": "2026-12-06",
    "subject": "stem",
    "title": "Hands-on Engineer: Earth-Observation Satellites & Weather Forecasting",
    "titleVi": "Kỹ sư thực chiến: Vệ tinh quan sát Trái Đất & dự báo thời tiết",
    "learningIntentions": [],
    "video": {
      "title": "Why Don't Satellites Fall out of the Sky?",
      "videoUrlEn": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Vệ tinh địa tĩnh như Himawari (Nhật Bản) chụp liên tục khu vực châu Á – Thái Bình Dương, gồm cả Việt Nam và New Zealand, giúp theo dõi bão từng phút. Vệ tinh quỹ đạo cực như dòng Sentinel của chương trình Copernicus (Liên minh châu Âu và ESA) chụp chi tiết toàn cầu. Cảm biến ánh sáng nhìn thấy cho ảnh như mắt người; cảm biến hồng ngoại đo nhiệt độ mây cả ban đêm; radar chụp xuyên mây. Dữ liệu này nuôi các mô hình dự báo thời tiết và giám sát khí nhà kính, cháy rừng, lũ lụt.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w9-sun-s2-earth-observation-cc-2",
          "prompt": "Radar trên vệ tinh (như Sentinel-1) có thể chụp xuyên mây. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Sóng radar dài hơn ánh sáng nên đi xuyên qua mây."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w9-sun-s2-earth-observation-cc-1",
          "question": "Vì sao vệ tinh hồng ngoại vẫn quan sát được mây vào ban đêm?",
          "answer": "Nó đo bức xạ nhiệt do mây và mặt đất phát ra, không cần ánh sáng Mặt Trời.",
          "insight": "Nối kiến thức hồng ngoại (bài lab) với cảm biến vệ tinh."
        },
        {
          "id": "w9-sun-s2-earth-observation-cc-3",
          "question": "Cần theo dõi một cơn bão nhiệt đới tiến vào Việt Nam, cập nhật mỗi 10 phút. Chọn loại vệ tinh nào?",
          "answer": "Vệ tinh địa tĩnh (như Himawari), vì luôn nhìn cùng một vùng.",
          "insight": "Chọn quỹ đạo theo yêu cầu nhiệm vụ."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w9-sun-s2-earth-observation-pq-01",
          "prompt": "Copernicus là chương trình quan sát Trái Đất của ai?",
          "options": [
            "JAXA (Nhật Bản)",
            "Một công ty tư nhân",
            "Liên minh châu Âu, phối hợp với ESA",
            "NASA (Mỹ)"
          ],
          "correctIndex": 2,
          "explanation": "Copernicus là chương trình của EU; ESA phát triển các vệ tinh Sentinel.\n\nNASA và JAXA có chương trình riêng; Copernicus do châu Âu điều hành.",
          "hint": "Copernicus là tên nhà thiên văn người Ba Lan."
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-02",
          "prompt": "Loại vệ tinh nào quan sát liên tục một vùng cố định?",
          "options": [
            "Tàu thăm dò Sao Hỏa",
            "Vệ tinh quỹ đạo cực",
            "Vệ tinh địa tĩnh",
            "Vệ tinh quỹ đạo thấp bất kỳ"
          ],
          "correctIndex": 2,
          "explanation": "Vệ tinh địa tĩnh 'đứng yên' so với mặt đất.\n\nVệ tinh quỹ đạo cực và LEO bay qua mỗi vùng trong thời gian ngắn.",
          "hint": "Nhớ lại bài quỹ đạo tuần 4."
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-03",
          "prompt": "Việc nào KHÔNG phải ứng dụng của vệ tinh quan sát Trái Đất?",
          "options": [
            "Đo khí nhà kính",
            "Theo dõi băng tan",
            "Điều khiển lò vi sóng trong nhà",
            "Giám sát cháy rừng"
          ],
          "correctIndex": 2,
          "explanation": "Vệ tinh quan sát môi trường, thời tiết, khí hậu, không điều khiển đồ gia dụng.\n\nBa phương án kia đều là ứng dụng thật của vệ tinh quan sát Trái Đất.",
          "hint": "Vệ tinh nhìn xuống Trái Đất từ hàng trăm km."
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-04",
          "prompt": "Himawari chụp toàn bộ đĩa Trái Đất mỗi 10 phút. Một ngày có bao nhiêu ảnh toàn đĩa?",
          "options": [
            "144 ảnh",
            "1 440 ảnh",
            "24 ảnh",
            "240 ảnh"
          ],
          "correctIndex": 0,
          "explanation": "6 ảnh/giờ × 24 giờ = 144 ảnh.\n\n1 440 là số phút trong ngày; 24 là số giờ.",
          "hint": "Một giờ có mấy lần 10 phút?"
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-05",
          "prompt": "Ảnh có độ phân giải 10 m (mỗi điểm ảnh là ô 10 m × 10 m). Sân bóng 100 m × 70 m chiếm bao nhiêu điểm ảnh?",
          "options": [
            "7 000 điểm ảnh",
            "700 điểm ảnh",
            "17 điểm ảnh",
            "70 điểm ảnh"
          ],
          "correctIndex": 3,
          "explanation": "10 × 7 = 70 điểm ảnh.\n\n17 là cộng 10 + 7; 7 000 là diện tích tính bằng m² chia 1.",
          "hint": "Chiều dài chiếm 10 điểm ảnh, chiều rộng chiếm 7 điểm ảnh."
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-06",
          "prompt": "Một cặp vệ tinh quan sát lại cùng một nơi mỗi 5 ngày. Trong 30 ngày, nơi đó được chụp bao nhiêu lần?",
          "options": [
            "5 lần",
            "150 lần",
            "25 lần",
            "6 lần"
          ],
          "correctIndex": 3,
          "explanation": "30 ÷ 5 = 6 lần.\n\n150 là nhân thay vì chia; 25 là trừ.",
          "hint": "Chia tổng số ngày cho chu kỳ."
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-07",
          "prompt": "Trên ảnh hồng ngoại, mây rất cao và rất lạnh hiện màu trắng sáng. Loại mây này thường báo hiệu điều gì?",
          "options": [
            "Không có thời tiết gì",
            "Sương mù sát mặt đất",
            "Mưa giông mạnh, vì mây đối lưu phát triển rất cao",
            "Trời nắng đẹp"
          ],
          "correctIndex": 2,
          "explanation": "Đỉnh mây rất lạnh cho thấy mây vươn cao gần đỉnh tầng đối lưu, đặc trưng của mây giông.\n\nSương mù ở thấp nên ấm hơn và tối hơn trên ảnh hồng ngoại.",
          "hint": "Mây càng cao thì đỉnh càng lạnh vì ...?"
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-08",
          "prompt": "Vì sao dự báo thời tiết cần cả dữ liệu vệ tinh và trạm đo mặt đất?",
          "options": [
            "Chỉ cần một loại là đủ",
            "Trạm mặt đất bao phủ cả đại dương",
            "Vệ tinh phủ rộng, trạm mặt đất đo chính xác tại chỗ để hiệu chỉnh",
            "Vệ tinh không đo được gì"
          ],
          "correctIndex": 2,
          "explanation": "Kết hợp độ phủ rộng của vệ tinh với độ chính xác của trạm mặt đất cho dự báo tốt nhất.\n\nVệ tinh rất hữu ích nhưng cần đối chiếu; trạm mặt đất không phủ được đại dương.",
          "hint": "Mỗi nguồn có điểm mạnh nào?"
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-09",
          "prompt": "Một vệ tinh truyền 1 GB dữ liệu mỗi lần bay qua trạm mặt đất, 14 lần mỗi ngày. Trong 30 ngày truyền được bao nhiêu?",
          "options": [
            "44 GB",
            "4 200 GB",
            "420 GB",
            "140 GB"
          ],
          "correctIndex": 2,
          "explanation": "14 GB/ngày × 30 = 420 GB.\n\n44 là cộng 14 + 30; 140 là chỉ 10 ngày.",
          "hint": "Tính dữ liệu mỗi ngày trước."
        },
        {
          "id": "w9-sun-s2-earth-observation-pq-10",
          "prompt": "Cần theo dõi lũ lụt trong lúc mưa bão, trời phủ kín mây dày. Chọn cảm biến nào?",
          "options": [
            "Radar (SAR)",
            "Kính thiên văn quang học",
            "Camera ánh sáng nhìn thấy",
            "Cảm biến hồng ngoại nhiệt"
          ],
          "correctIndex": 0,
          "explanation": "Radar khẩu độ tổng hợp (SAR) chụp xuyên mây, ngày lẫn đêm, rất hợp để lập bản đồ ngập lụt.\n\nMây dày chặn ánh sáng nhìn thấy và hồng ngoại; kính thiên văn dùng để nhìn ra vũ trụ.",
          "hint": "Cảm biến nào xuyên được mây?"
        }
      ]
    },
    "session": 2,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 6: Space Weather & Earth Systems",
    "topic": "Chủ đề 3: Khí hậu, tầng đối lưu và giám sát từ vệ tinh",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NOAA SciJinks (YouTube)",
        "title": "Why Don't Satellites Fall out of the Sky?",
        "url": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
        "searchQuery": "Why Don't Satellites Fall out of the Sky?",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Động lượng từ tên lửa + lực hút Trái Đất = quỹ đạo; vệ tinh thấp phải bay nhanh hơn."
      },
      {
        "language": "en",
        "platform": "ESA Web TV",
        "title": "Preparing for an Earth Observation satellite mission",
        "url": null,
        "searchQuery": "Preparing for an Earth Observation satellite mission",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Các bước chuẩn bị một sứ mệnh vệ tinh quan sát Trái Đất (3:30)."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "Vệ tinh khí tượng hoạt động như thế nào",
        "url": null,
        "searchQuery": "Vệ tinh khí tượng hoạt động như thế nào",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Video tiếng Việt về vệ tinh dự báo thời tiết."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "NASA's Eyes on the Earth",
      "platform": "NASA",
      "url": "https://eyes.nasa.gov/apps/earth/",
      "verified": true,
      "tasks": [
        "Tìm hai vệ tinh: một địa tĩnh và một quỹ đạo cực; so sánh độ cao.",
        "Bật lớp dữ liệu (nhiệt độ bề mặt biển, CO₂ hoặc mây).",
        "Đóng vai nhà dự báo: chọn vệ tinh phù hợp để theo dõi một cơn bão tiến vào Việt Nam."
      ]
    }
  },
  {
    "id": "w10-mon-renewables-intro",
    "status": "ready",
    "week": 10,
    "day": "Monday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-07",
    "subject": "stem",
    "title": "Renewable Energy on Earth",
    "titleVi": "Năng lượng tái tạo trên Trái Đất",
    "learningIntentions": [],
    "video": {
      "title": "How do solar panels work? – Richard Komp",
      "videoUrlEn": "https://www.youtube.com/watch?v=xKxrkht7CpY",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Năng lượng tái tạo đến từ nguồn được bổ sung liên tục: Mặt Trời, gió, nước, địa nhiệt, sinh khối. Than, dầu, khí đốt là không tái tạo vì cần hàng triệu năm để hình thành. Nhà máy thủy điện biến thế năng của nước trên hồ cao thành động năng, quay tua-bin và máy phát để tạo điện. Tua-bin gió biến động năng gió thành điện; pin mặt trời biến quang năng thành điện. New Zealand có hơn 80% điện từ nguồn tái tạo, phần lớn nhất là thủy điện; Việt Nam cũng có nhiều thủy điện và điện mặt trời phát triển nhanh.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-mon-renewables-intro-cc-2",
          "prompt": "Than đá là nguồn năng lượng tái tạo. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Than hình thành qua hàng triệu năm, dùng nhanh hơn rất nhiều so với tốc độ tạo ra."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-mon-renewables-intro-cc-1",
          "question": "Nhà máy thủy điện chuyển hóa năng lượng qua những bước nào?",
          "answer": "Thế năng của nước trên hồ cao → động năng dòng nước → động năng quay của tua-bin → điện năng.",
          "insight": "Áp dụng kiến thức chuyển hóa năng lượng (W3) vào công trình thực."
        },
        {
          "id": "w10-mon-renewables-intro-cc-3",
          "question": "Một hòn đảo nhỏ nhiều nắng và gió nhưng không có sông lớn. Nên chọn nguồn điện nào?",
          "answer": "Kết hợp pin mặt trời, tua-bin gió và pin lưu trữ.",
          "insight": "Chọn nguồn theo điều kiện địa phương và kết hợp nhiều nguồn."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-mon-renewables-intro-pq-01",
          "prompt": "Nguồn năng lượng nào là tái tạo?",
          "options": [
            "Gió",
            "Than đá",
            "Khí tự nhiên",
            "Dầu mỏ"
          ],
          "correctIndex": 0,
          "explanation": "Gió được Mặt Trời tạo ra liên tục nên là nguồn tái tạo.\n\nThan, dầu, khí là nhiên liệu hóa thạch, không tái tạo.",
          "hint": "Nguồn nào không bao giờ 'cạn'?"
        },
        {
          "id": "w10-mon-renewables-intro-pq-02",
          "prompt": "Tua-bin gió chuyển hóa năng lượng như thế nào?",
          "options": [
            "Hóa năng → điện năng",
            "Quang năng → điện năng",
            "Nhiệt năng → điện năng",
            "Động năng của gió → điện năng"
          ],
          "correctIndex": 3,
          "explanation": "Gió làm cánh quạt quay; máy phát biến chuyển động quay thành điện.\n\nTua-bin gió không đốt nhiên liệu và không dùng ánh sáng.",
          "hint": "Gió làm gì với cánh quạt?"
        },
        {
          "id": "w10-mon-renewables-intro-pq-03",
          "prompt": "Pin mặt trời phổ biến nhất được làm từ vật liệu bán dẫn nào?",
          "options": [
            "Đồng",
            "Silic",
            "Nhựa",
            "Sắt"
          ],
          "correctIndex": 1,
          "explanation": "Tế bào silic là loại pin mặt trời phổ biến nhất (xem video TED-Ed).\n\nSắt và đồng là kim loại dẫn điện tốt, không phải bán dẫn; nhựa là chất cách điện.",
          "hint": "Nguyên tố có nhiều trong cát."
        },
        {
          "id": "w10-mon-renewables-intro-pq-04",
          "prompt": "1 000 kg nước trên hồ rơi xuống 100 m (g = 10 N/kg). Thế năng của lượng nước đó là bao nhiêu?",
          "options": [
            "100 000 J",
            "10 000 J",
            "1 000 000 J",
            "10 000 000 J"
          ],
          "correctIndex": 2,
          "explanation": "1 000 × 10 × 100 = 1 000 000 J.\n\nCác phương án khác là thiếu hoặc thừa một hệ số 10.",
          "hint": "Wt = m × g × h."
        },
        {
          "id": "w10-mon-renewables-intro-pq-05",
          "prompt": "Nhà máy thủy điện hiệu suất 90%. Từ 1 000 000 J thế năng, tạo ra bao nhiêu điện năng?",
          "options": [
            "90 000 J",
            "100 000 J",
            "900 000 J",
            "1 000 000 J"
          ],
          "correctIndex": 2,
          "explanation": "1 000 000 × 0,9 = 900 000 J.\n\n100 000 J là phần hao phí; 1 000 000 J là bỏ qua hiệu suất.",
          "hint": "Lấy 90% của 1 000 000."
        },
        {
          "id": "w10-mon-renewables-intro-pq-06",
          "prompt": "Một gia đình dùng 10 kWh/ngày. Mỗi tấm pin 400 W nhận nắng hiệu quả 5 giờ/ngày. Cần ít nhất bao nhiêu tấm?",
          "options": [
            "5 tấm",
            "25 tấm",
            "50 tấm",
            "2 tấm"
          ],
          "correctIndex": 0,
          "explanation": "400 W × 5 h = 2 kWh/tấm; 10 ÷ 2 = 5 tấm.\n\n25 là chia 10 cho 0,4 mà quên 5 giờ; 2 là chia ngược.",
          "hint": "Mỗi tấm tạo bao nhiêu kWh mỗi ngày?"
        },
        {
          "id": "w10-mon-renewables-intro-pq-07",
          "prompt": "Vì sao hệ thống điện mặt trời thường cần pin lưu trữ?",
          "options": [
            "Pin mặt trời không phát điện ban đêm và phát ít khi trời nhiều mây",
            "Vì luật yêu cầu",
            "Để tăng hiệu suất lên 100%",
            "Để pin mặt trời nhẹ hơn"
          ],
          "correctIndex": 0,
          "explanation": "Lưu điện ban ngày để dùng ban đêm, giống pin dự trữ của vệ tinh khi vào vùng tối.\n\nPin lưu trữ không làm tấm pin nhẹ hơn hay đạt 100% hiệu suất.",
          "hint": "Buổi tối nhà em vẫn bật đèn, điện từ đâu?"
        },
        {
          "id": "w10-mon-renewables-intro-pq-08",
          "prompt": "Công suất gió tỉ lệ với lập phương tốc độ gió (v³). Tốc độ gió tăng gấp đôi thì công suất tăng bao nhiêu lần?",
          "options": [
            "4 lần",
            "8 lần",
            "6 lần",
            "2 lần"
          ],
          "correctIndex": 1,
          "explanation": "2³ = 8. Vì vậy tua-bin đặt ở nơi gió mạnh hơn một chút cho điện nhiều hơn hẳn.\n\n2 lần là tỉ lệ bậc nhất; 4 lần là tỉ lệ bình phương.",
          "hint": "2 × 2 × 2 = ?"
        },
        {
          "id": "w10-mon-renewables-intro-pq-09",
          "prompt": "Hạn hán kéo dài làm hồ thủy điện cạn nước. Hậu quả và giải pháp là gì?",
          "options": [
            "Sản lượng điện giảm; cần nguồn dự phòng như gió, mặt trời hoặc pin lưu trữ",
            "Không ảnh hưởng gì",
            "Nhà máy chạy bằng hơi nước của hồ",
            "Sản lượng điện tăng"
          ],
          "correctIndex": 0,
          "explanation": "Phụ thuộc một nguồn là rủi ro; hệ thống điện cần đa dạng nguồn.\n\nÍt nước hơn thì ít thế năng hơn; nhà máy thủy điện không dùng hơi nước.",
          "hint": "Không có nước trên cao thì lấy đâu ra thế năng?"
        },
        {
          "id": "w10-mon-renewables-intro-pq-10",
          "prompt": "Tấm pin 1,6 m², nắng 1 000 W/m², hiệu suất 20%. Công suất điện tạo ra là bao nhiêu?",
          "options": [
            "8 000 W",
            "200 W",
            "320 W",
            "1 600 W"
          ],
          "correctIndex": 2,
          "explanation": "1 600 W × 0,2 = 320 W.\n\n1 600 W là quên nhân hiệu suất; 200 W là quên nhân diện tích; 8 000 W là chia cho 20%.",
          "hint": "Tính ánh sáng tới trước: 1 000 × 1,6."
        }
      ]
    },
    "session": 1,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 2: Năng lượng tái tạo trên Trái Đất",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "TED-Ed (YouTube)",
        "title": "How do solar panels work? – Richard Komp",
        "url": "https://www.youtube.com/watch?v=xKxrkht7CpY",
        "searchQuery": "How do solar panels work? – Richard Komp",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tế bào silic: photon đánh bật electron tạo dòng điện (dài 4:59)."
      },
      {
        "language": "en",
        "platform": "TED-Ed",
        "title": "TED-Ed How do wind turbines work",
        "url": null,
        "searchQuery": "TED-Ed How do wind turbines work",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Cánh quạt, hộp số và máy phát biến động năng gió thành điện."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Cánh Diều Bài 32 Nhiên liệu và năng lượng tái tạo",
        "url": null,
        "searchQuery": "KHTN 6 Cánh Diều Bài 32 Nhiên liệu và năng lượng tái tạo",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK phân biệt năng lượng tái tạo và không tái tạo."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Energy Forms and Changes",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/energy-forms-and-changes",
      "verified": true,
      "tasks": [
        "Tab Systems: ghép vòi nước → máy phát → bóng đèn (mô hình thủy điện).",
        "Ghép Mặt Trời → pin mặt trời → bóng đèn.",
        "Ghi chuỗi chuyển hóa năng lượng cho từng hệ."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w10-tue-energy-systems-lab",
    "status": "ready",
    "week": 10,
    "day": "Tuesday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-08",
    "subject": "stem",
    "title": "Virtual Lab: Building an Energy System",
    "titleVi": "Phòng thí nghiệm ảo: Xây hệ thống năng lượng",
    "learningIntentions": [],
    "video": {
      "title": "How do solar panels work? – Richard Komp",
      "videoUrlEn": "https://www.youtube.com/watch?v=xKxrkht7CpY",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Trong mô phỏng, em ghép một nguồn (Mặt Trời, vòi nước, người đạp xe, ấm nước) với bộ chuyển đổi (máy phát, pin mặt trời) và thiết bị dùng điện (bóng đèn, quạt). Mỗi bước chuyển hóa đều có hao phí, nên hiệu suất của cả chuỗi bằng tích hiệu suất các bước. Kỹ sư dùng cách tính này để biết cần bao nhiêu năng lượng đầu vào cho một nhu cầu cụ thể.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-tue-energy-systems-lab-cc-2",
          "prompt": "Thêm mây trong mô phỏng làm pin mặt trời tạo ra ít điện hơn. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Mây chặn bớt ánh sáng tới tấm pin."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-tue-energy-systems-lab-cc-1",
          "question": "Hệ Mặt Trời → pin mặt trời → bóng đèn chuyển hóa năng lượng thế nào?",
          "answer": "Quang năng → điện năng → quang năng (và nhiệt năng hao phí).",
          "insight": "Lập chuỗi từ quan sát mô phỏng."
        },
        {
          "id": "w10-tue-energy-systems-lab-cc-3",
          "question": "Dùng người đạp xe làm nguồn, đèn sáng yếu. Làm sao để đèn sáng hơn?",
          "answer": "Đạp nhanh hơn (nhiều động năng hơn); người đạp cũng cần năng lượng từ thức ăn để tiếp tục.",
          "insight": "Nối nguồn năng lượng hóa học của con người với đầu ra điện."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-tue-energy-systems-lab-pq-01",
          "prompt": "Trong hệ vòi nước → máy phát, năng lượng đi vào máy phát ở dạng nào?",
          "options": [
            "Quang năng",
            "Nhiệt năng",
            "Hóa năng",
            "Động năng của dòng nước"
          ],
          "correctIndex": 3,
          "explanation": "Dòng nước chuyển động mang động năng làm quay máy phát.\n\nDòng nước chuyển động, không nóng lên, không phát sáng.",
          "hint": "Nước làm bánh xe quay vì nước đang ...?"
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-02",
          "prompt": "Ấm nước đun sôi tạo hơi nước quay máy phát. Chuỗi chuyển hóa là gì?",
          "options": [
            "Quang năng → hóa năng",
            "Nhiệt năng → động năng → điện năng",
            "Thế năng → động năng → âm năng",
            "Điện năng → nhiệt năng → quang năng"
          ],
          "correctIndex": 1,
          "explanation": "Nhiệt làm nước sôi → hơi nước quay máy phát → điện.\n\nĐây là mô hình nhà máy nhiệt điện, bắt đầu bằng nhiệt.",
          "hint": "Bắt đầu từ bếp nóng."
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-03",
          "prompt": "Người đạp xe trong mô phỏng lấy năng lượng từ đâu?",
          "options": [
            "Hóa năng trong thức ăn",
            "Quang năng từ Mặt Trời trực tiếp",
            "Điện năng từ ổ cắm",
            "Thế năng của xe đạp"
          ],
          "correctIndex": 0,
          "explanation": "Thức ăn chứa hóa năng; cơ bắp biến nó thành động năng.\n\nCơ thể không cắm điện; người không quang hợp.",
          "hint": "Vì sao người đạp xe cần ăn?"
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-04",
          "prompt": "100 J ánh sáng → pin mặt trời 20% → điện → đèn LED 40% → ánh sáng. Cuối cùng có bao nhiêu J ánh sáng?",
          "options": [
            "60 J",
            "8 J",
            "40 J",
            "20 J"
          ],
          "correctIndex": 1,
          "explanation": "100 × 0,2 = 20 J điện; 20 × 0,4 = 8 J ánh sáng.\n\n20 J chỉ là điện năng sau bước 1; 40 J là áp hiệu suất LED cho 100 J.",
          "hint": "Tính từng bước: 100 × 0,2 rồi × 0,4."
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-05",
          "prompt": "Hiệu suất tổng của chuỗi ở câu trước là bao nhiêu?",
          "options": [
            "8%",
            "60%",
            "40%",
            "20%"
          ],
          "correctIndex": 0,
          "explanation": "8 J ÷ 100 J = 8% (= 0,2 × 0,4).\n\n60% là cộng 20 + 40; hiệu suất chuỗi là tích, không phải tổng.",
          "hint": "Có ích cuối cùng ÷ đầu vào ban đầu."
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-06",
          "prompt": "Thay đèn LED 40% bằng bóng sợi đốt 5% trong cùng chuỗi. Còn bao nhiêu J ánh sáng?",
          "options": [
            "8 J",
            "1 J",
            "5 J",
            "0,1 J"
          ],
          "correctIndex": 1,
          "explanation": "20 × 0,05 = 1 J, ít hơn 8 lần so với LED.\n\n5 J là áp 5% cho 100 J; 8 J là kết quả của LED.",
          "hint": "20 J điện × 0,05."
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-07",
          "prompt": "Máy phát hiệu suất 80% cấp điện cho động cơ hiệu suất 50%. Hiệu suất tổng là bao nhiêu?",
          "options": [
            "30%",
            "65%",
            "130%",
            "40%"
          ],
          "correctIndex": 3,
          "explanation": "0,8 × 0,5 = 0,4 = 40%.\n\n130% là cộng; 65% là trung bình cộng; hiệu suất không vượt 100%.",
          "hint": "Nhân hai hiệu suất."
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-08",
          "prompt": "Vì sao truyền tải điện đi xa phải dùng điện áp rất cao?",
          "options": [
            "Để điện đi nhanh hơn ánh sáng",
            "Để dây điện nhẹ hơn",
            "Để giảm dòng điện trên dây, giảm hao phí nhiệt",
            "Để tạo ra nhiều điện hơn"
          ],
          "correctIndex": 2,
          "explanation": "Cùng công suất, điện áp cao → dòng nhỏ → ít nhiệt hao phí trên dây.\n\nĐiện áp cao không tạo thêm năng lượng và không vượt tốc độ ánh sáng.",
          "hint": "Dây điện nóng lên khi dòng điện lớn hay nhỏ?"
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-09",
          "prompt": "Một chuỗi có 3 bước, mỗi bước hiệu suất 90%. Hiệu suất tổng khoảng bao nhiêu?",
          "options": [
            "90%",
            "30%",
            "Khoảng 73%",
            "270%"
          ],
          "correctIndex": 2,
          "explanation": "0,9³ ≈ 0,729 ≈ 73%. Càng nhiều bước, hao phí càng tích lũy.\n\n90% là chỉ một bước; 270% là cộng; 30% là chia 90 cho 3.",
          "hint": "0,9 × 0,9 × 0,9 = ?"
        },
        {
          "id": "w10-tue-energy-systems-lab-pq-10",
          "prompt": "Cần 10 J ánh sáng từ chuỗi: pin mặt trời 20% → đèn LED 50%. Cần bao nhiêu ánh sáng Mặt Trời chiếu vào tấm pin?",
          "options": [
            "100 J",
            "20 J",
            "50 J",
            "10 J"
          ],
          "correctIndex": 0,
          "explanation": "Hiệu suất tổng 10%; 10 ÷ 0,1 = 100 J.\n\n20 J là điện năng cần cho đèn; 50 J là chỉ chia cho 20%.",
          "hint": "Hiệu suất tổng = 0,2 × 0,5. Lấy 10 chia cho hiệu suất tổng."
        }
      ]
    },
    "session": 1,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 2: Năng lượng tái tạo trên Trái Đất",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "TED-Ed (YouTube)",
        "title": "How do solar panels work? – Richard Komp",
        "url": "https://www.youtube.com/watch?v=xKxrkht7CpY",
        "searchQuery": "How do solar panels work? – Richard Komp",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tế bào silic: photon đánh bật electron tạo dòng điện (dài 4:59)."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "url": null,
        "searchQuery": "KHTN 6 Kết nối tri thức Bài 48 Sự chuyển hóa năng lượng",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK về chuyển hóa năng lượng trong các thiết bị quen thuộc."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Energy Forms and Changes",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/energy-forms-and-changes",
      "verified": true,
      "tasks": [
        "Tab Systems: thử lần lượt 4 nguồn với cùng một bóng đèn.",
        "Với người đạp xe: quan sát khi người đạp hết năng lượng và cho ăn thêm.",
        "Thêm mây vào hệ pin mặt trời, đếm khối năng lượng tới bóng đèn.",
        "Ghi bảng: nguồn → chuyển đổi → thiết bị → dạng năng lượng hao phí."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w10-wed-microgrid-design",
    "status": "ready",
    "week": 10,
    "day": "Wednesday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-09",
    "subject": "stem",
    "title": "Hands-on Engineer: Designing a School Microgrid",
    "titleVi": "Kỹ sư thực chiến: Thiết kế lưới điện mini cho trường học",
    "learningIntentions": [],
    "video": {
      "title": "How do solar panels work? – Richard Komp",
      "videoUrlEn": "https://www.youtube.com/watch?v=xKxrkht7CpY",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Thiết kế hệ thống điện là cân bằng cung và cầu theo từng giờ. Công suất (W, kW) là tốc độ dùng hoặc tạo năng lượng; năng lượng (Wh, kWh) là công suất nhân thời gian. Pin lưu trữ được đo bằng kWh và thường chỉ xả khoảng 80% để bền lâu. Hệ thống tốt có dự phòng cho ngày mây và kết hợp nhiều nguồn như mặt trời với gió.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-wed-microgrid-design-cc-2",
          "prompt": "Pin 10 kWh có thể cấp 1 kW trong khoảng 10 giờ (bỏ qua hao phí). Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Năng lượng = công suất × thời gian."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-wed-microgrid-design-cc-1",
          "question": "kW và kWh khác nhau thế nào?",
          "answer": "kW là công suất (tốc độ dùng hoặc tạo năng lượng); kWh là lượng năng lượng (công suất × thời gian).",
          "insight": "Sửa nhầm lẫn phổ biến giữa công suất và năng lượng."
        },
        {
          "id": "w10-wed-microgrid-design-cc-3",
          "question": "Trường dùng 20 kWh mỗi đêm nhưng pin chỉ chứa 15 kWh. Em đề xuất gì?",
          "answer": "Thêm pin lưu trữ, giảm tải ban đêm (tắt thiết bị không cần), hoặc dùng lưới điện/máy phát dự phòng.",
          "insight": "Tìm nhiều giải pháp cho cùng một vấn đề."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-wed-microgrid-design-pq-01",
          "prompt": "1 kWh bằng bao nhiêu jun?",
          "options": [
            "3 600 J",
            "60 000 J",
            "3 600 000 J",
            "1 000 J"
          ],
          "correctIndex": 2,
          "explanation": "1 000 × 3 600 = 3 600 000 J.\n\n1 000 là chỉ đổi kilo; 3 600 là số giây trong một giờ.",
          "hint": "1 kWh = 1 000 W × 3 600 s."
        },
        {
          "id": "w10-wed-microgrid-design-pq-02",
          "prompt": "Bóng đèn 10 W bật 10 giờ tiêu thụ bao nhiêu năng lượng?",
          "options": [
            "20 Wh",
            "100 Wh (0,1 kWh)",
            "1 Wh",
            "1 000 Wh"
          ],
          "correctIndex": 1,
          "explanation": "10 W × 10 h = 100 Wh = 0,1 kWh.\n\n20 Wh là cộng; 1 Wh là chia.",
          "hint": "Năng lượng = công suất × thời gian."
        },
        {
          "id": "w10-wed-microgrid-design-pq-03",
          "prompt": "Vì sao lưới điện mini dùng pin mặt trời cần pin lưu trữ?",
          "options": [
            "Để tấm pin quay theo Mặt Trời",
            "Để tăng diện tích tấm pin",
            "Để tích điện ban ngày và dùng vào ban đêm",
            "Để làm mát tấm pin"
          ],
          "correctIndex": 2,
          "explanation": "Pin lưu trữ dịch chuyển năng lượng từ lúc thừa (ban ngày) sang lúc thiếu (ban đêm).\n\nPin lưu trữ không xoay hay làm mát tấm pin.",
          "hint": "Ban đêm tấm pin tạo ra bao nhiêu điện?"
        },
        {
          "id": "w10-wed-microgrid-design-pq-04",
          "prompt": "Một lớp học có 10 bóng đèn 20 W, bật 6 giờ/ngày. Tiêu thụ bao nhiêu kWh mỗi ngày?",
          "options": [
            "12 kWh",
            "1,2 kWh",
            "0,12 kWh",
            "120 kWh"
          ],
          "correctIndex": 1,
          "explanation": "10 × 20 W = 200 W; × 6 h = 1 200 Wh = 1,2 kWh.\n\nCác phương án khác là đổi đơn vị sai.",
          "hint": "Tính tổng W, nhân giờ, rồi đổi Wh sang kWh."
        },
        {
          "id": "w10-wed-microgrid-design-pq-05",
          "prompt": "Máy chiếu 300 W bật 5 giờ tiêu thụ bao nhiêu kWh?",
          "options": [
            "15 kWh",
            "1,5 kWh",
            "60 kWh",
            "0,15 kWh"
          ],
          "correctIndex": 1,
          "explanation": "1 500 Wh = 1,5 kWh.\n\n60 là chia 300 cho 5; 15 và 0,15 là đổi đơn vị sai.",
          "hint": "300 × 5 = ? Wh."
        },
        {
          "id": "w10-wed-microgrid-design-pq-06",
          "prompt": "Pin lưu trữ 5 kWh, chỉ nên xả tối đa 80% để bền. Thực tế dùng được bao nhiêu?",
          "options": [
            "5 kWh",
            "6,25 kWh",
            "1 kWh",
            "4 kWh"
          ],
          "correctIndex": 3,
          "explanation": "5 × 0,8 = 4 kWh.\n\n1 kWh là phần giữ lại; 6,25 là chia cho 0,8.",
          "hint": "Lấy 80% của 5."
        },
        {
          "id": "w10-wed-microgrid-design-pq-07",
          "prompt": "Mỗi tấm pin 400 W nhận 5 giờ nắng hiệu quả. Trường cần 12 kWh/ngày. Cần ít nhất bao nhiêu tấm?",
          "options": [
            "3 tấm",
            "12 tấm",
            "6 tấm",
            "30 tấm"
          ],
          "correctIndex": 2,
          "explanation": "2 kWh/tấm; 12 ÷ 2 = 6 tấm.\n\n30 là quên nhân giờ nắng; 12 là coi mỗi tấm tạo 1 kWh.",
          "hint": "Mỗi tấm tạo 400 × 5 = ? Wh mỗi ngày."
        },
        {
          "id": "w10-wed-microgrid-design-pq-08",
          "prompt": "Ngày nhiều mây, sản lượng chỉ còn 40%. 6 tấm (mỗi tấm 2 kWh ngày nắng) tạo được bao nhiêu?",
          "options": [
            "7,2 kWh",
            "12 kWh",
            "2,4 kWh",
            "4,8 kWh"
          ],
          "correctIndex": 3,
          "explanation": "6 × 2 = 12 kWh; 12 × 0,4 = 4,8 kWh.\n\n7,2 kWh là phần bị mất; 12 kWh là sản lượng ngày nắng.",
          "hint": "Tổng ngày nắng × 0,4."
        },
        {
          "id": "w10-wed-microgrid-design-pq-09",
          "prompt": "Nhu cầu 12 kWh/ngày, ngày mây chỉ tạo 4,8 kWh. Để chịu được 2 ngày mây liên tiếp, pin cần cấp thêm tổng cộng bao nhiêu?",
          "options": [
            "14,4 kWh",
            "7,2 kWh",
            "24 kWh",
            "9,6 kWh"
          ],
          "correctIndex": 0,
          "explanation": "7,2 kWh/ngày × 2 = 14,4 kWh (chưa tính giới hạn xả 80%).\n\n7,2 là chỉ một ngày; 24 là tổng nhu cầu; 9,6 là tổng sản lượng.",
          "hint": "Thiếu mỗi ngày = 12 − 4,8."
        },
        {
          "id": "w10-wed-microgrid-design-pq-10",
          "prompt": "Lắp thêm một tua-bin gió nhỏ cạnh hệ pin mặt trời có lợi gì?",
          "options": [
            "Gió thường có cả ban đêm và mùa đông, bổ trợ cho mặt trời",
            "Không có lợi gì",
            "Tua-bin làm tấm pin hiệu suất 100%",
            "Gió chỉ thổi khi trời nắng"
          ],
          "correctIndex": 0,
          "explanation": "Đa dạng nguồn giúp các nguồn bù cho nhau, giảm số giờ thiếu điện.\n\nTua-bin không thay đổi hiệu suất tấm pin; gió không phụ thuộc trời nắng.",
          "hint": "Khi nào pin mặt trời yếu nhất?"
        }
      ]
    },
    "session": 1,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 2: Năng lượng tái tạo trên Trái Đất",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "TED-Ed (YouTube)",
        "title": "How do solar panels work? – Richard Komp",
        "url": "https://www.youtube.com/watch?v=xKxrkht7CpY",
        "searchQuery": "How do solar panels work? – Richard Komp",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tế bào silic: photon đánh bật electron tạo dòng điện (dài 4:59)."
      },
      {
        "language": "vi",
        "platform": "YouTube (tìm kiếm)",
        "title": "KHTN 6 Cánh Diều Bài 32 Nhiên liệu và năng lượng tái tạo",
        "url": null,
        "searchQuery": "KHTN 6 Cánh Diều Bài 32 Nhiên liệu và năng lượng tái tạo",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Bài giảng SGK phân biệt năng lượng tái tạo và không tái tạo."
      }
    ],
    "simulator": {
      "kind": "custom",
      "name": "Microgrid Planner (tự xây trong app)",
      "platform": "Crab Pulsar (custom)",
      "url": null,
      "verified": false,
      "tasks": [
        "Nhập thiết bị của một lớp học (đèn, máy chiếu, quạt) với công suất và số giờ dùng.",
        "Chọn số tấm pin và dung lượng pin lưu trữ.",
        "Chạy mô phỏng ngày nắng và ngày mây; ghi số giờ thiếu điện.",
        "Điều chỉnh đến khi không thiếu điện với chi phí thấp nhất."
      ],
      "spec": {
        "summary": "Lập kế hoạch lưới điện mini cho trường học: tấm pin, tua-bin gió nhỏ, pin lưu trữ, theo giờ trong 24 giờ.",
        "inputs": {
          "panels": "0–40 tấm (400 W)",
          "sun_hours": "0–8 giờ nắng hiệu quả",
          "cloud_factor": "0.2–1.0",
          "battery_kwh": "0–50",
          "max_discharge": "80%",
          "loads": "danh sách thiết bị: công suất (W) × giờ dùng"
        },
        "outputs": "Biểu đồ cung – cầu theo giờ, mức pin theo giờ, số giờ thiếu điện; cảnh báo khi pin < 20%.",
        "learning_goal": "Phân biệt kW (công suất) với kWh (năng lượng); hiểu vai trò của lưu trữ và đa dạng nguồn."
      }
    }
  },
  {
    "id": "w10-thu-space-solar-arrays",
    "status": "ready",
    "week": 10,
    "day": "Thursday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-10",
    "subject": "stem",
    "title": "Solar Panels on Space Stations & Satellites",
    "titleVi": "Pin mặt trời trên trạm vũ trụ & vệ tinh",
    "learningIntentions": [],
    "video": {
      "title": "How do solar panels work? – Richard Komp",
      "videoUrlEn": "https://www.youtube.com/watch?v=xKxrkht7CpY",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Ngoài khí quyển, gần Trái Đất, ánh sáng Mặt Trời có cường độ khoảng 1 360 W/m², không bị mây hay không khí làm yếu đi. ISS có các cánh pin mặt trời lớn, xoay theo Mặt Trời nhờ cơ cấu truyền động (SADM). Mỗi vòng quỹ đạo khoảng 90 phút, trạm ở trong bóng Trái Đất khoảng 35 phút, khi đó pin lithium-ion cấp điện. Theo thời gian, bức xạ và vi thiên thạch làm tấm pin suy giảm, nên NASA lắp thêm tấm pin cuộn mới (iROSA). Pin dùng trong không gian thường đa lớp, hiệu suất khoảng 30%, cao hơn pin mái nhà.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-thu-space-solar-arrays-cc-2",
          "prompt": "Vệ tinh ở quỹ đạo thấp luôn được chiếu sáng 100% thời gian. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Mỗi vòng, vệ tinh LEO đi qua bóng Trái Đất khoảng một phần ba thời gian."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-thu-space-solar-arrays-cc-1",
          "question": "Vì sao pin mặt trời trên quỹ đạo nhận nhiều năng lượng hơn trên mặt đất?",
          "answer": "Không có khí quyển hấp thụ và tán xạ, không có mây, và không có đêm dài (chỉ có vùng tối ngắn).",
          "insight": "Phân biệt điều kiện chiếu sáng trên mặt đất và ngoài không gian."
        },
        {
          "id": "w10-thu-space-solar-arrays-cc-3",
          "question": "Sau 20 năm, các tấm pin của ISS tạo ít điện hơn ban đầu. Vì sao và giải pháp là gì?",
          "answer": "Bức xạ, vi thiên thạch và chu kỳ nóng – lạnh làm suy giảm tế bào pin; giải pháp là lắp thêm tấm pin mới (như iROSA).",
          "insight": "Hiểu tuổi thọ thiết bị và bảo trì trên quỹ đạo."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-thu-space-solar-arrays-pq-01",
          "prompt": "Ngoài khí quyển, gần Trái Đất, cường độ ánh sáng Mặt Trời khoảng bao nhiêu?",
          "options": [
            "Khoảng 13 600 W/m²",
            "Khoảng 136 W/m²",
            "Khoảng 100 W/m²",
            "Khoảng 1 360 W/m²"
          ],
          "correctIndex": 3,
          "explanation": "Hằng số Mặt Trời khoảng 1 360 W/m².\n\nCác phương án khác là sai một hoặc hai chữ số 0.",
          "hint": "Bài mẫu dùng số làm tròn 1 400 W/m²."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-02",
          "prompt": "Khi ISS bay vào bóng Trái Đất, điện lấy từ đâu?",
          "options": [
            "Pin sạc lithium-ion",
            "Tua-bin gió",
            "Truyền điện không dây từ mặt đất",
            "Máy phát chạy dầu"
          ],
          "correctIndex": 0,
          "explanation": "Pin được sạc lúc có nắng và phóng điện lúc ở vùng tối.\n\nKhông có oxy để đốt dầu, không có gió trong chân không.",
          "hint": "Laptop chạy bằng gì khi rút sạc?"
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-03",
          "prompt": "Cơ cấu SADM trên vệ tinh dùng để làm gì?",
          "options": [
            "Phát tín hiệu về Trái Đất",
            "Xoay tấm pin để luôn hướng về Mặt Trời",
            "Gập tấm pin khi hạ cánh",
            "Làm mát tấm pin"
          ],
          "correctIndex": 1,
          "explanation": "Giữ tấm pin vuông góc với tia nắng để thu nhiều năng lượng nhất.\n\nSADM không làm mát hay phát tín hiệu.",
          "hint": "SADM: Solar Array Drive Mechanism."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-04",
          "prompt": "Tấm pin 10 m², ánh sáng 1 360 W/m², hiệu suất 30%. Công suất điện là bao nhiêu?",
          "options": [
            "4 080 W",
            "1 360 W",
            "13 600 W",
            "408 W"
          ],
          "correctIndex": 0,
          "explanation": "13 600 W × 0,3 = 4 080 W.\n\n13 600 W là quên nhân hiệu suất; 408 là sai một chữ số 0.",
          "hint": "Ánh sáng tới = 1 360 × 10."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-05",
          "prompt": "Một vòng quỹ đạo 90 phút, trong đó 35 phút ở vùng tối. Thời gian có nắng là bao lâu?",
          "options": [
            "125 phút",
            "35 phút",
            "45 phút",
            "55 phút"
          ],
          "correctIndex": 3,
          "explanation": "90 − 35 = 55 phút.\n\n125 là cộng; 45 là chia đôi.",
          "hint": "Lấy tổng trừ phần vùng tối."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-06",
          "prompt": "Thiết bị cần 2 000 W liên tục. Trong 35 phút ở vùng tối, pin phải cấp khoảng bao nhiêu năng lượng?",
          "options": [
            "Khoảng 2 kWh",
            "Khoảng 70 kWh",
            "Khoảng 1,17 kWh",
            "Khoảng 0,57 kWh"
          ],
          "correctIndex": 2,
          "explanation": "2 000 W × (35/60) h ≈ 1 167 Wh ≈ 1,17 kWh.\n\n70 kWh là nhân 2 000 × 35 mà quên đổi phút ra giờ; 2 kWh là tính cho 1 giờ.",
          "hint": "Đổi 35 phút ra giờ: 35 ÷ 60."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-07",
          "prompt": "Tấm pin tạo 4 000 W khi hướng thẳng vào Mặt Trời. Khi bị nghiêng nên chỉ nhận một nửa ánh sáng, nó tạo bao nhiêu?",
          "options": [
            "2 000 W",
            "8 000 W",
            "1 000 W",
            "4 000 W"
          ],
          "correctIndex": 0,
          "explanation": "4 000 ÷ 2 = 2 000 W. Đó là lý do cần SADM.\n\nÍt ánh sáng hơn thì ít điện hơn; 1 000 W là chia 4.",
          "hint": "Một nửa ánh sáng → ? điện."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-08",
          "prompt": "Trong 55 phút có nắng, tấm pin phải vừa cấp 2 000 W cho thiết bị vừa sạc lại 1,17 kWh cho pin. Công suất tấm pin tối thiểu khoảng bao nhiêu (bỏ qua hao phí)?",
          "options": [
            "Khoảng 3,3 kW",
            "Khoảng 2 kW",
            "Khoảng 4,4 kW",
            "Khoảng 1,3 kW"
          ],
          "correctIndex": 0,
          "explanation": "Sạc ≈ 1 273 W; tổng ≈ 2 000 + 1 273 ≈ 3 273 W ≈ 3,3 kW.\n\n2 kW chỉ đủ cho thiết bị; 1,3 kW chỉ đủ để sạc.",
          "hint": "Công suất sạc = 1 167 Wh ÷ (55/60) h."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-09",
          "prompt": "Vì sao vệ tinh dùng pin đa lớp hiệu suất khoảng 30% dù đắt hơn nhiều so với pin mái nhà khoảng 20%?",
          "options": [
            "Pin đa lớp rẻ hơn",
            "Pin mái nhà không hoạt động trong chân không",
            "Vì trông đẹp hơn",
            "Mỗi kg phóng lên rất đắt; pin hiệu suất cao cho nhiều điện hơn trên mỗi kg và mỗi m²"
          ],
          "correctIndex": 3,
          "explanation": "Tiết kiệm khối lượng và diện tích quan trọng hơn giá tế bào pin.\n\nPin silic thường vẫn hoạt động trong không gian; pin đa lớp đắt hơn.",
          "hint": "Nhớ lại chi phí phóng mỗi kg ở bài W5."
        },
        {
          "id": "w10-thu-space-solar-arrays-pq-10",
          "prompt": "Giả sử tấm pin mất 0,5% công suất ban đầu mỗi năm. Sau 20 năm còn bao nhiêu phần trăm?",
          "options": [
            "80%",
            "10%",
            "99,5%",
            "90%"
          ],
          "correctIndex": 3,
          "explanation": "Mất 10% → còn 90% công suất ban đầu.\n\n80% là mất 1%/năm; 10% là phần mất.",
          "hint": "Tổng mất = 0,5% × 20."
        }
      ]
    },
    "session": 1,
    "role": "concept",
    "roleVi": "Khám phá khái niệm",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 3: Cung cấp năng lượng trong không gian",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NASA",
        "title": "NASA ISS Roll-Out Solar Array iROSA installation",
        "url": null,
        "searchQuery": "NASA ISS Roll-Out Solar Array iROSA installation",
        "timestampRange": "full",
        "verified": false,
        "visualFocus": "Lắp tấm pin cuộn iROSA mới để bù suy giảm của tấm pin cũ."
      },
      {
        "language": "en",
        "platform": "TED-Ed (YouTube)",
        "title": "How do solar panels work? – Richard Komp",
        "url": "https://www.youtube.com/watch?v=xKxrkht7CpY",
        "searchQuery": "How do solar panels work? – Richard Komp",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tế bào silic: photon đánh bật electron tạo dòng điện (dài 4:59)."
      }
    ],
    "simulator": {
      "kind": "custom",
      "name": "Spacecraft Power Calculator (tự xây trong app)",
      "platform": "Crab Pulsar (custom)",
      "url": null,
      "verified": false,
      "tasks": [
        "Đặt khoảng cách 1 AU, diện tích 10 m², hiệu suất 30%: đọc công suất.",
        "Đặt vùng tối 35 phút và tải 2 000 W: pin cần bao nhiêu Wh?",
        "Giảm hiệu suất còn 20% (pin mái nhà): cần thêm bao nhiêu m²?"
      ],
      "spec": {
        "summary": "Máy tính ngân sách năng lượng cho tàu vũ trụ: chọn khoảng cách tới Mặt Trời, diện tích tấm pin, hiệu suất, RTG, thiết bị.",
        "inputs": {
          "distance_au": "0.7–30",
          "array_area_m2": "0–100",
          "efficiency": "15–32%",
          "rtg_units": "0–3 (≈110 W mỗi bộ khi mới)",
          "loads": "liên lạc, máy tính, camera, sưởi (W)",
          "eclipse_minutes": "0–70",
          "storm_mode": "on | off"
        },
        "formulas": {
          "solar_power_W": "1360 / distance_au² × area × efficiency",
          "eclipse_energy_Wh": "load_W × eclipse_minutes / 60"
        },
        "outputs": "Dư/thiếu công suất (W), năng lượng pin cần cho vùng tối (Wh), khuyến nghị: tấm pin hay RTG."
      }
    }
  },
  {
    "id": "w10-fri-rtg-deep-space",
    "status": "ready",
    "week": 10,
    "day": "Friday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-11",
    "subject": "stem",
    "title": "RTGs: Power for Probes Far from the Sun",
    "titleVi": "RTG – nguồn điện cho tàu thăm dò xa Mặt Trời",
    "learningIntentions": [],
    "video": {
      "title": "RTG – nguồn điện cho tàu thăm dò xa Mặt Trời",
      "videoUrlEn": "",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Cường độ ánh sáng giảm theo bình phương khoảng cách: ở Sao Mộc (khoảng 5 lần xa hơn Trái Đất) chỉ còn khoảng 1/25, ở Sao Thổ (khoảng 10 lần) chỉ còn khoảng 1/100. Vì vậy Voyager, Cassini, New Horizons dùng RTG: nhiệt từ phân rã tự nhiên của plutonium-238 được cặp nhiệt điện biến thành điện, không có bộ phận chuyển động. MMRTG trên rover Curiosity và Perseverance tạo khoảng 110 W khi mới. Tàu Juno lại dùng pin mặt trời ở Sao Mộc, với các tấm pin rất lớn.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-fri-rtg-deep-space-cc-2",
          "prompt": "RTG cần ánh sáng Mặt Trời để hoạt động. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "RTG dùng nhiệt phân rã, hoạt động cả trong bóng tối và nơi rất xa."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-fri-rtg-deep-space-cc-1",
          "question": "RTG biến đổi năng lượng như thế nào?",
          "answer": "Nhiệt từ phân rã phóng xạ (plutonium-238) được cặp nhiệt điện biến thành điện; không có bộ phận chuyển động.",
          "insight": "Phân biệt RTG với lò phản ứng hạt nhân và pin mặt trời."
        },
        {
          "id": "w10-fri-rtg-deep-space-cc-3",
          "question": "Sứ mệnh tới Sao Thổ, nơi ánh sáng chỉ còn khoảng 1/100 so với Trái Đất. Nên chọn nguồn điện nào?",
          "answer": "RTG, vì tấm pin mặt trời sẽ phải lớn gấp khoảng 100 lần.",
          "insight": "Áp dụng định luật nghịch đảo bình phương vào quyết định thiết kế."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-fri-rtg-deep-space-pq-01",
          "prompt": "RTG của NASA dùng nhiên liệu gì?",
          "options": [
            "Than đá",
            "Plutonium-238",
            "Pin lithium",
            "Hydro lỏng"
          ],
          "correctIndex": 1,
          "explanation": "Pu-238 phân rã tự nhiên, tỏa nhiệt ổn định trong nhiều thập kỷ.\n\nThan cần oxy để cháy; hydro lỏng là nhiên liệu tên lửa; pin lithium không tự sinh năng lượng.",
          "hint": "Một đồng vị phóng xạ tỏa nhiệt khi phân rã."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-02",
          "prompt": "Bộ phận nào trong RTG biến nhiệt thành điện?",
          "options": [
            "Tua-bin hơi nước",
            "Động cơ điện",
            "Cặp nhiệt điện (thermocouple)",
            "Tấm pin mặt trời"
          ],
          "correctIndex": 2,
          "explanation": "Chênh lệch nhiệt độ giữa hai đầu cặp nhiệt điện tạo ra điện áp.\n\nRTG không có tua-bin hay bộ phận quay; không dùng pin mặt trời.",
          "hint": "Một đầu nóng, một đầu lạnh."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-03",
          "prompt": "Tàu nào dùng RTG làm nguồn điện?",
          "options": [
            "Vệ tinh GPS",
            "Voyager 1",
            "Trạm ISS",
            "Kính thiên văn Hubble"
          ],
          "correctIndex": 1,
          "explanation": "Voyager 1 bay quá xa nên chỉ RTG mới cấp điện được.\n\nISS, Hubble và vệ tinh GPS ở gần Trái Đất nên dùng pin mặt trời.",
          "hint": "Tàu đã bay ra khỏi Hệ Mặt Trời từ năm 1977."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-04",
          "prompt": "Sao Mộc xa Mặt Trời khoảng 5 lần so với Trái Đất. Cường độ ánh sáng ở đó còn bao nhiêu?",
          "options": [
            "Khoảng 1/5",
            "Khoảng 1/10",
            "Khoảng 1/125",
            "Khoảng 1/25"
          ],
          "correctIndex": 3,
          "explanation": "1/5² = 1/25.\n\n1/5 là tỉ lệ nghịch bậc nhất; 1/125 là lập phương.",
          "hint": "Cường độ ∝ 1/d². 5² = ?"
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-05",
          "prompt": "Tấm pin tạo 1 000 W gần Trái Đất. Ở khoảng cách 5 AU, nó tạo khoảng bao nhiêu?",
          "options": [
            "8 W",
            "100 W",
            "200 W",
            "40 W"
          ],
          "correctIndex": 3,
          "explanation": "1 000 ÷ 25 = 40 W.\n\n200 W là chia 5; 8 W là chia 125.",
          "hint": "Chia cho 25."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-06",
          "prompt": "Ở Sao Mộc ánh sáng còn 1/25. Muốn có cùng công suất như ở Trái Đất, diện tích tấm pin phải lớn gấp bao nhiêu lần?",
          "options": [
            "25 lần",
            "10 lần",
            "625 lần",
            "5 lần"
          ],
          "correctIndex": 0,
          "explanation": "Mỗi m² chỉ nhận 1/25 ánh sáng → cần diện tích gấp 25 lần.\n\n5 lần là tỉ lệ bậc nhất; 625 là bình phương thêm lần nữa.",
          "hint": "Ánh sáng yếu đi bao nhiêu thì diện tích phải tăng bấy nhiêu."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-07",
          "prompt": "MMRTG tạo khoảng 110 W liên tục. Trong 24 giờ nó tạo bao nhiêu năng lượng?",
          "options": [
            "Khoảng 2,6 kWh",
            "Khoảng 110 kWh",
            "Khoảng 0,11 kWh",
            "Khoảng 26 kWh"
          ],
          "correctIndex": 0,
          "explanation": "2 640 Wh ≈ 2,6 kWh mỗi ngày, rover dùng pin để có công suất đỉnh cao hơn khi cần.\n\n0,11 kWh là chỉ 1 giờ; 26 và 110 là sai đơn vị.",
          "hint": "110 W × 24 h = ? Wh."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-08",
          "prompt": "Chu kỳ bán rã của Pu-238 khoảng 88 năm. Sau 88 năm, nhiệt lượng tỏa ra còn khoảng bao nhiêu?",
          "options": [
            "Bằng 0",
            "Khoảng 1/2",
            "Khoảng 1/4",
            "Không đổi"
          ],
          "correctIndex": 1,
          "explanation": "Còn khoảng một nửa nhiệt. Điện năng thực tế giảm nhanh hơn một chút vì cặp nhiệt điện cũng xuống cấp.\n\n1/4 là sau hai chu kỳ bán rã (176 năm).",
          "hint": "'Bán rã' nghĩa là còn một nửa."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-09",
          "prompt": "Vì sao nhiệt dư từ RTG lại có ích cho rover và tàu thăm dò?",
          "options": [
            "Làm tàu bay nhanh hơn",
            "Tạo ra oxy",
            "Dùng để nấu ăn cho phi hành gia",
            "Giữ ấm thiết bị trong môi trường cực lạnh"
          ],
          "correctIndex": 3,
          "explanation": "Nhiệt dư được dẫn đi giữ ấm điện tử và cơ cấu, tiết kiệm điện cho máy sưởi.\n\nRover không có người; nhiệt không đẩy tàu hay tạo oxy.",
          "hint": "Đêm trên Sao Hỏa có thể xuống dưới −70°C."
        },
        {
          "id": "w10-fri-rtg-deep-space-pq-10",
          "prompt": "Tàu Juno dùng pin mặt trời ở Sao Mộc thay vì RTG. Kỹ sư phải đánh đổi điều gì?",
          "options": [
            "Không có đánh đổi gì",
            "Juno phải bay rất gần Mặt Trời",
            "Juno không có thiết bị khoa học",
            "Tấm pin phải rất lớn vì ánh sáng chỉ còn khoảng 1/25"
          ],
          "correctIndex": 3,
          "explanation": "Pin mặt trời tránh được nhiên liệu phóng xạ nhưng cần diện tích cực lớn, làm tàu cồng kềnh.\n\nJuno bay quanh Sao Mộc, không gần Mặt Trời; nó có nhiều thiết bị khoa học.",
          "hint": "Áp dụng kết quả câu tính diện tích ở trên."
        }
      ]
    },
    "session": 1,
    "role": "lab",
    "roleVi": "Phòng thí nghiệm ảo",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 3: Cung cấp năng lượng trong không gian",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NASA Science",
        "title": "Spacecraft Power for Mars Rovers (MMRTG whiteboard)",
        "url": "https://science.nasa.gov/video-detail/mmrtg-whiteboard-perseverance-20211/",
        "searchQuery": "Spacecraft Power for Mars Rovers (MMRTG whiteboard)",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Nhiệt từ phân rã phóng xạ → cặp nhiệt điện → điện cho rover."
      },
      {
        "language": "en",
        "platform": "NASA Science",
        "title": "MMRTG Pull-Apart Animation",
        "url": "https://science.nasa.gov/video-detail/mmrtg-animation-2013-labels/",
        "searchQuery": "MMRTG Pull-Apart Animation",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Hoạt hình 3D tháo rời các bộ phận của MMRTG (1:23)."
      }
    ],
    "simulator": {
      "kind": "custom",
      "name": "Solar vs RTG Calculator (tự xây trong app)",
      "platform": "Crab Pulsar (custom)",
      "url": null,
      "verified": false,
      "tasks": [
        "Giữ tấm pin 10 m², hiệu suất 30%, đổi khoảng cách 1 → 5 → 10 AU; ghi công suất.",
        "Vẽ đồ thị công suất theo khoảng cách.",
        "Tìm khoảng cách mà 1 bộ RTG (110 W) bắt đầu tốt hơn tấm pin 10 m²."
      ],
      "spec": {
        "summary": "Máy tính ngân sách năng lượng cho tàu vũ trụ: chọn khoảng cách tới Mặt Trời, diện tích tấm pin, hiệu suất, RTG, thiết bị.",
        "inputs": {
          "distance_au": "0.7–30",
          "array_area_m2": "0–100",
          "efficiency": "15–32%",
          "rtg_units": "0–3 (≈110 W mỗi bộ khi mới)",
          "loads": "liên lạc, máy tính, camera, sưởi (W)",
          "eclipse_minutes": "0–70",
          "storm_mode": "on | off"
        },
        "formulas": {
          "solar_power_W": "1360 / distance_au² × area × efficiency",
          "eclipse_energy_Wh": "load_W × eclipse_minutes / 60"
        },
        "outputs": "Dư/thiếu công suất (W), năng lượng pin cần cho vùng tối (Wh), khuyến nghị: tấm pin hay RTG."
      }
    }
  },
  {
    "id": "w10-sat-power-budget-storm",
    "status": "ready",
    "week": 10,
    "day": "Saturday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-12",
    "subject": "stem",
    "title": "Hands-on Engineer: Power Budgets & Protecting Satellites in a Solar Storm",
    "titleVi": "Kỹ sư thực chiến: Ngân sách năng lượng & bảo vệ vệ tinh khi bão Mặt Trời",
    "learningIntentions": [],
    "video": {
      "title": "How do solar panels work? – Richard Komp",
      "videoUrlEn": "https://www.youtube.com/watch?v=xKxrkht7CpY",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Ngân sách năng lượng của vệ tinh là bảng cân đối: điện tạo ra phải đủ cho thiết bị, sạc pin và có dự phòng. Khi có cảnh báo CME, kỹ sư chuyển vệ tinh sang chế độ an toàn (safe mode), tắt thiết bị không thiết yếu và xoay mép tấm pin về phía dòng hạt để giảm diện tích va đập. Hạt năng lượng cao làm tấm pin suy giảm và có thể gây tích điện bề mặt, dẫn đến phóng tĩnh điện (ESD) làm hỏng mạch. Bài này kết hợp mọi thứ từ W7 (thời tiết không gian) đến W10 (nguồn điện).",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-sat-power-budget-storm-cc-2",
          "prompt": "Tích điện bề mặt có thể dẫn đến phóng tĩnh điện làm hỏng mạch điện tử của vệ tinh. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 0,
          "explanation": "Nối mô phỏng tĩnh điện với rủi ro thực tế."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-sat-power-budget-storm-cc-1",
          "question": "Chế độ an toàn (safe mode) của vệ tinh là gì?",
          "answer": "Chế độ tắt thiết bị không thiết yếu, giữ hướng ổn định, giữ liên lạc tối thiểu và chờ lệnh để bảo vệ hệ thống.",
          "insight": "Hiểu chiến lược vận hành khi có rủi ro."
        },
        {
          "id": "w10-sat-power-budget-storm-cc-3",
          "question": "Tấm pin tạo 3 000 W; thiết bị dùng 2 400 W; sạc pin cần 800 W. Thiếu 200 W. Kỹ sư nên làm gì?",
          "answer": "Tắt hoặc hoãn thiết bị không thiết yếu khoảng 200 W, hoặc giảm tốc độ sạc pin.",
          "insight": "Cân đối ngân sách năng lượng."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-sat-power-budget-storm-pq-01",
          "prompt": "Ngân sách năng lượng của vệ tinh cân bằng khi nào?",
          "options": [
            "Pin luôn ở mức 0%",
            "Không có thiết bị nào bật",
            "Điện tạo ra lớn hơn hoặc bằng điện tiêu thụ (kể cả sạc pin)",
            "Điện tạo ra nhỏ hơn điện tiêu thụ"
          ],
          "correctIndex": 2,
          "explanation": "Cung ≥ cầu thì hệ thống bền vững.\n\nThiếu điện thì pin cạn dần; tắt hết thiết bị thì vệ tinh vô dụng.",
          "hint": "Giống tiền tiêu vặt: thu phải ... chi."
        },
        {
          "id": "w10-sat-power-budget-storm-pq-02",
          "prompt": "Trong mô phỏng, chà bóng bay vào áo len, bóng nhận thêm gì?",
          "options": [
            "Electron, nên bóng mang điện âm",
            "Ánh sáng",
            "Nhiệt, nên bóng nóng lên",
            "Proton, nên bóng mang điện dương"
          ],
          "correctIndex": 0,
          "explanation": "Electron chuyển từ áo len sang bóng → bóng âm, áo dương.\n\nProton nằm trong hạt nhân, không di chuyển khi cọ xát.",
          "hint": "Hạt nào nhẹ và dễ di chuyển?"
        },
        {
          "id": "w10-sat-power-budget-storm-pq-03",
          "prompt": "Lớp che chắn bức xạ trên vệ tinh có tác dụng gì?",
          "options": [
            "Làm vệ tinh nhẹ hơn",
            "Tạo điện năng",
            "Giảm lượng hạt năng lượng cao tới các linh kiện",
            "Tăng tốc vệ tinh"
          ],
          "correctIndex": 2,
          "explanation": "Vật liệu che chắn hấp thụ một phần hạt trước khi chúng tới chip.\n\nChe chắn làm vệ tinh nặng hơn và không tạo điện.",
          "hint": "Áo giáp cho mạch điện tử."
        },
        {
          "id": "w10-sat-power-budget-storm-pq-04",
          "prompt": "Tấm pin tạo 2 500 W. Thiết bị: liên lạc 600 W, máy tính 300 W, camera 800 W, sưởi 400 W. Dư bao nhiêu công suất?",
          "options": [
            "2 100 W",
            "0 W",
            "600 W",
            "400 W"
          ],
          "correctIndex": 3,
          "explanation": "600 + 300 + 800 + 400 = 2 100 W; 2 500 − 2 100 = 400 W.\n\n2 100 W là tổng tiêu thụ chứ không phải phần dư.",
          "hint": "Cộng tiêu thụ rồi lấy 2 500 trừ đi."
        },
        {
          "id": "w10-sat-power-budget-storm-pq-05",
          "prompt": "Chuyển sang safe mode: tắt camera, giảm liên lạc còn 200 W, giữ máy tính và sưởi. Tổng tiêu thụ còn bao nhiêu?",
          "options": [
            "700 W",
            "1 300 W",
            "900 W",
            "2 100 W"
          ],
          "correctIndex": 2,
          "explanation": "300 + 400 + 200 = 900 W.\n\n1 300 W là quên tắt camera nhưng đã giảm liên lạc; 700 W là quên máy sưởi.",
          "hint": "Cộng: máy tính + sưởi + liên lạc mới."
        },
        {
          "id": "w10-sat-power-budget-storm-pq-06",
          "prompt": "Bão làm tấm pin mất vĩnh viễn 10% công suất. Tấm pin 2 500 W còn bao nhiêu?",
          "options": [
            "2 750 W",
            "2 250 W",
            "250 W",
            "2 490 W"
          ],
          "correctIndex": 1,
          "explanation": "2 500 × 0,9 = 2 250 W.\n\n250 W là phần mất; 2 750 W là cộng thay vì trừ.",
          "hint": "Mất 10% → còn 90%."
        },
        {
          "id": "w10-sat-power-budget-storm-pq-07",
          "prompt": "Pin 1,5 kWh. Trong 30 phút ở vùng tối, vệ tinh tiêu thụ 2 100 W. Sau đó pin còn bao nhiêu?",
          "options": [
            "1,05 kWh",
            "0 kWh",
            "0,45 kWh",
            "1,5 kWh"
          ],
          "correctIndex": 2,
          "explanation": "Dùng 1 050 Wh = 1,05 kWh; còn 1,5 − 1,05 = 0,45 kWh.\n\n1,05 kWh là lượng đã dùng chứ không phải còn lại.",
          "hint": "Năng lượng dùng = 2 100 W × 0,5 h."
        },
        {
          "id": "w10-sat-power-budget-storm-pq-08",
          "prompt": "Vì sao kỹ sư xoay mép tấm pin về phía dòng hạt khi có CME?",
          "options": [
            "Để chụp ảnh CME",
            "Giảm diện tích bề mặt hứng hạt, giảm hư hại cho tế bào pin",
            "Để tấm pin quay nhanh hơn",
            "Để thu thêm năng lượng từ hạt"
          ],
          "correctIndex": 1,
          "explanation": "Mép mỏng hứng ít hạt hơn nhiều so với mặt rộng.\n\nTấm pin không chuyển đổi gió Mặt Trời thành điện (xem CC_2 của bài mẫu).",
          "hint": "Đứng nghiêng hay đứng thẳng khi mưa tạt vào mặt?"
        },
        {
          "id": "w10-sat-power-budget-storm-pq-09",
          "prompt": "Hai vùng bề mặt vệ tinh chênh lệch điện thế hàng nghìn volt. Cách giảm nguy cơ phóng tĩnh điện là gì?",
          "options": [
            "Không thể làm gì",
            "Tăng điện thế cho vùng còn lại",
            "Sơn toàn bộ bằng sơn cách điện dày",
            "Dùng lớp phủ dẫn điện và nối các bề mặt về cùng một điện thế chung"
          ],
          "correctIndex": 3,
          "explanation": "Cân bằng điện thế giữa các bề mặt thì không còn chênh lệch để phóng tia lửa.\n\nLớp cách điện dày khiến điện tích tích tụ nhiều hơn; tăng điện thế không giải quyết chênh lệch.",
          "hint": "Vì sao chạm vào tay nắm kim loại trước khi chạm máy tính có ích?"
        },
        {
          "id": "w10-sat-power-budget-storm-pq-10",
          "prompt": "Tàu có tấm pin 2 500 W ở gần Trái Đất đi tới khoảng cách gấp đôi tới Mặt Trời. Công suất còn bao nhiêu, và có đủ cho safe mode 900 W không?",
          "options": [
            "625 W, không đủ",
            "1 250 W, đủ",
            "625 W, đủ",
            "2 500 W, đủ"
          ],
          "correctIndex": 0,
          "explanation": "2 500 ÷ 4 = 625 W < 900 W: cần tấm pin lớn hơn hoặc RTG.\n\n1 250 W là chia 2 (tỉ lệ bậc nhất); 625 W nhỏ hơn 900 W nên không đủ.",
          "hint": "Khoảng cách gấp 2 → ánh sáng giảm 2² lần."
        }
      ]
    },
    "session": 1,
    "role": "application",
    "roleVi": "Kỹ sư thực chiến",
    "moduleName": "Module 7: Energy, Power & Propulsion",
    "topic": "Chủ đề 3: Cung cấp năng lượng trong không gian",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NASA Goddard SVS",
        "title": "Space Weather Vocabulary",
        "url": "https://svs.gsfc.nasa.gov/11179",
        "searchQuery": "Space Weather Vocabulary",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Giải thích CME, gió Mặt Trời, bão Mặt Trời và tác động lên Trái Đất; phù hợp mọi lứa tuổi."
      },
      {
        "language": "en",
        "platform": "TED-Ed (YouTube)",
        "title": "How do solar panels work? – Richard Komp",
        "url": "https://www.youtube.com/watch?v=xKxrkht7CpY",
        "searchQuery": "How do solar panels work? – Richard Komp",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Tế bào silic: photon đánh bật electron tạo dòng điện (dài 4:59)."
      }
    ],
    "simulator": {
      "kind": "external",
      "name": "Balloons and Static Electricity",
      "platform": "PhET",
      "url": "https://phet.colorado.edu/en/simulations/balloons-and-static-electricity",
      "verified": true,
      "tasks": [
        "Chà bóng bay vào áo len, quan sát điện tích chuyển sang bóng.",
        "Đưa bóng lại gần tường: chuyện gì xảy ra?",
        "Liên hệ: bề mặt vệ tinh tích điện khác nhau → chênh lệch điện thế → phóng tia lửa (ESD).",
        "Sau đó dùng Spacecraft Power Calculator (chế độ storm) để lập ngân sách năng lượng."
      ],
      "urlVi": "https://phet.colorado.edu/sims/html/balloons-and-static-electricity/latest/balloons-and-static-electricity_all.html?locale=vi",
      "note": "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh."
    }
  },
  {
    "id": "w10-sun-capstone-mission",
    "status": "ready",
    "week": 10,
    "day": "Sunday",
    "weekLabel": "Week 10 · Term 4",
    "date": "2026-12-13",
    "subject": "stem",
    "title": "Capstone Project: Design Your Own Mission",
    "titleVi": "Dự án tổng hợp: Thiết kế sứ mệnh của em",
    "learningIntentions": [],
    "video": {
      "title": "Why Don't Satellites Fall out of the Sky?",
      "videoUrlEn": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
      "videoUrlVi": "",
      "durationMinutes": 0
    },
    "visualModel": {
      "description": "Em là kỹ sư trưởng của một sứ mệnh mới. Hãy chọn mục tiêu (vệ tinh thời tiết, trạm có người ở, hoặc tàu thăm dò xa), rồi quyết định: quỹ đạo nào (W4), vật liệu và che chắn nào (W5, W8), hỗ trợ sự sống cần gì (W6), làm sao sống sót qua bão Mặt Trời (W7), đo đạc gì cho Trái Đất (W9), và nguồn điện nào (W3, W10). Cuối cùng, lập kế hoạch kết thúc sứ mệnh để không tạo rác vũ trụ (W5). Phần luyện tập là 10 câu ôn tập trộn từ cả chương trình.",
      "glossary": []
    },
    "conceptCheck": {
      "multipleChoice": [
        {
          "id": "w10-sun-capstone-mission-cc-2",
          "prompt": "Tàu thăm dò Sao Thổ chỉ cần tấm pin mặt trời cỡ mái nhà là đủ điện. Đúng hay Sai?",
          "options": [
            "Đúng",
            "Sai"
          ],
          "correctIndex": 1,
          "explanation": "Ở Sao Thổ ánh sáng còn khoảng 1/100; cần RTG hoặc tấm pin cực lớn."
        }
      ],
      "flashcards": [],
      "openChecks": [
        {
          "id": "w10-sun-capstone-mission-cc-1",
          "question": "Vệ tinh thời tiết theo dõi liên tục bão trên Việt Nam nên dùng quỹ đạo và nguồn điện nào?",
          "answer": "Quỹ đạo địa tĩnh (GEO) với pin mặt trời và pin lithium-ion dự phòng.",
          "insight": "Kết hợp kiến thức quỹ đạo (W4) và nguồn điện (W10)."
        },
        {
          "id": "w10-sun-capstone-mission-cc-3",
          "question": "Kế hoạch kết thúc sứ mệnh cho một vệ tinh ở quỹ đạo thấp là gì?",
          "answer": "Giữ lại nhiên liệu để hạ quỹ đạo, cho vệ tinh cháy hết trong khí quyển (design for demise) và không để lại rác.",
          "insight": "Áp dụng nguyên tắc ESA Clean Space (W5)."
        }
      ]
    },
    "breakMinutes": 5,
    "practice": {
      "kind": "textbook",
      "description": "",
      "items": [
        {
          "id": "w10-sun-capstone-mission-pq-01",
          "prompt": "Năng lượng không tự sinh ra và không tự mất đi. Đây là định luật gì?",
          "options": [
            "Định luật bảo toàn năng lượng",
            "Định luật nghịch đảo bình phương",
            "Định luật vạn vật hấp dẫn",
            "Định luật III Newton"
          ],
          "correctIndex": 0,
          "explanation": "Đây là định luật bảo toàn năng lượng.\n\nĐịnh luật III nói về lực và phản lực; nghịch đảo bình phương nói về cường độ theo khoảng cách.",
          "hint": "Ôn lại bài W3."
        },
        {
          "id": "w10-sun-capstone-mission-pq-02",
          "prompt": "Mây, mưa và thời tiết xảy ra chủ yếu ở tầng khí quyển nào?",
          "options": [
            "Tầng nhiệt quyển",
            "Tầng đối lưu",
            "Tầng bình lưu",
            "Tầng ngoại quyển"
          ],
          "correctIndex": 1,
          "explanation": "Tầng đối lưu, từ mặt đất lên khoảng 8–15 km.\n\nBình lưu chứa ozone; nhiệt quyển có cực quang và ISS.",
          "hint": "Ôn lại bài W9."
        },
        {
          "id": "w10-sun-capstone-mission-pq-03",
          "prompt": "Hệ thống tái chế nước và tạo oxy trên ISS gọi là gì?",
          "options": [
            "ECLSS",
            "SADM",
            "RTG",
            "GPS"
          ],
          "correctIndex": 0,
          "explanation": "ECLSS: Environmental Control and Life Support System.\n\nSADM xoay tấm pin; RTG là nguồn điện hạt nhân; GPS là định vị.",
          "hint": "Ôn lại bài W6."
        },
        {
          "id": "w10-sun-capstone-mission-pq-04",
          "prompt": "Tên lửa 3 000 kg có lực đẩy 45 000 N (g = 10 N/kg). Gia tốc ban đầu là bao nhiêu?",
          "options": [
            "5 m/s²",
            "15 m/s²",
            "10 m/s²",
            "1,5 m/s²"
          ],
          "correctIndex": 0,
          "explanation": "P = 30 000 N; hợp lực = 15 000 N; a = 15 000 ÷ 3 000 = 5 m/s².\n\n15 là chia lực đẩy cho khối lượng mà quên trừ trọng lượng.",
          "hint": "Hợp lực = lực đẩy − trọng lượng."
        },
        {
          "id": "w10-sun-capstone-mission-pq-05",
          "prompt": "Một CME bay 1 500 km/s. Nó đi 150 000 000 km tới Trái Đất mất khoảng bao lâu?",
          "options": [
            "Khoảng 8 phút",
            "Khoảng 2,8 giờ",
            "Khoảng 28 giờ",
            "Khoảng 100 giờ"
          ],
          "correctIndex": 2,
          "explanation": "100 000 s ÷ 3 600 ≈ 27,8 giờ ≈ 28 giờ.\n\n8 phút là của ánh sáng; 100 giờ là quên đổi giây ra giờ đúng cách.",
          "hint": "150 000 000 ÷ 1 500 = ? giây."
        },
        {
          "id": "w10-sun-capstone-mission-pq-06",
          "prompt": "Tấm pin 8 m², ánh sáng 1 360 W/m², hiệu suất 25%. Công suất là bao nhiêu?",
          "options": [
            "10 880 W",
            "272 W",
            "340 W",
            "2 720 W"
          ],
          "correctIndex": 3,
          "explanation": "10 880 × 0,25 = 2 720 W.\n\n10 880 W là quên hiệu suất; 340 W là quên diện tích.",
          "hint": "1 360 × 8 rồi × 0,25."
        },
        {
          "id": "w10-sun-capstone-mission-pq-07",
          "prompt": "4 phi hành gia, mỗi người dùng 0,8 kg O₂/ngày, trong 10 ngày. Cần bao nhiêu oxy?",
          "options": [
            "3,2 kg",
            "40 kg",
            "32 kg",
            "8 kg"
          ],
          "correctIndex": 2,
          "explanation": "4 × 0,8 × 10 = 32 kg.\n\n3,2 kg là một ngày; 8 kg là một người; 40 kg là dùng 1 kg/người/ngày.",
          "hint": "Nhân ba số."
        },
        {
          "id": "w10-sun-capstone-mission-pq-08",
          "prompt": "Ở Sao Thổ (khoảng 10 AU), ánh sáng còn khoảng 1/100. Tấm pin tạo 2 720 W gần Trái Đất sẽ tạo bao nhiêu ở đó?",
          "options": [
            "Khoảng 2 720 W",
            "Khoảng 272 W",
            "Khoảng 27 W",
            "Khoảng 2,7 W"
          ],
          "correctIndex": 2,
          "explanation": "2 720 ÷ 100 ≈ 27 W, ít hơn một bộ MMRTG (khoảng 110 W).\n\n272 W là chia 10 (bậc nhất); 2,7 W là chia 1 000.",
          "hint": "Chia cho 100."
        },
        {
          "id": "w10-sun-capstone-mission-pq-09",
          "prompt": "Một mảnh rác 2 g (0,002 kg) bay 8 000 m/s. Động năng của nó là bao nhiêu?",
          "options": [
            "64 000 J",
            "8 000 J",
            "16 J",
            "128 000 J"
          ],
          "correctIndex": 0,
          "explanation": "½ × 0,002 × 64 000 000 = 64 000 J.\n\n128 000 J là quên nhân ½; 16 J là quên bình phương.",
          "hint": "8 000² = 64 000 000."
        },
        {
          "id": "w10-sun-capstone-mission-pq-10",
          "prompt": "Dự báo Kp 8 trong ngày mai. Vệ tinh của em ở quỹ đạo thấp gặp những rủi ro nào?",
          "options": [
            "Chỉ ảnh hưởng tới máy bay",
            "Vệ tinh sẽ được sạc thêm điện từ bão",
            "Lực cản tăng làm mất độ cao, tích điện bề mặt và lỗi điện tử; nên chuẩn bị safe mode",
            "Không có rủi ro vì ở quỹ đạo thấp"
          ],
          "correctIndex": 2,
          "explanation": "Kp 8 là bão G4: khí quyển phồng lên, hạt năng lượng cao tăng → cần safe mode và theo dõi quỹ đạo.\n\nBão không sạc điện cho vệ tinh; LEO vẫn chịu lực cản tăng do khí quyển phồng lên.",
          "hint": "Ôn lại bài Starlink 2022 (W7)."
        }
      ]
    },
    "session": 1,
    "role": "capstone",
    "roleVi": "Dự án tổng hợp",
    "moduleName": "Modules 5–7 (tổng hợp)",
    "topic": "Dự án tổng hợp cuối khóa",
    "yearLevel": 7,
    "subjectLabel": "STEM Science – Aerospace, Space Weather & Energy",
    "media": [
      {
        "language": "en",
        "platform": "NOAA SciJinks (YouTube)",
        "title": "Why Don't Satellites Fall out of the Sky?",
        "url": "https://www.youtube.com/watch?v=YSh_S2bHrHE",
        "searchQuery": "Why Don't Satellites Fall out of the Sky?",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Động lượng từ tên lửa + lực hút Trái Đất = quỹ đạo; vệ tinh thấp phải bay nhanh hơn."
      },
      {
        "language": "en",
        "platform": "NASA Goddard SVS",
        "title": "Space Weather Vocabulary",
        "url": "https://svs.gsfc.nasa.gov/11179",
        "searchQuery": "Space Weather Vocabulary",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Giải thích CME, gió Mặt Trời, bão Mặt Trời và tác động lên Trái Đất; phù hợp mọi lứa tuổi."
      },
      {
        "language": "en",
        "platform": "NASA Science",
        "title": "Spacecraft Power for Mars Rovers (MMRTG whiteboard)",
        "url": "https://science.nasa.gov/video-detail/mmrtg-whiteboard-perseverance-20211/",
        "searchQuery": "Spacecraft Power for Mars Rovers (MMRTG whiteboard)",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Nhiệt từ phân rã phóng xạ → cặp nhiệt điện → điện cho rover."
      },
      {
        "language": "en",
        "platform": "ESA (YouTube)",
        "title": "Space Debris: Is it a Crisis?",
        "url": "https://www.youtube.com/watch?v=yIsPbysinKw",
        "searchQuery": "Space Debris: Is it a Crisis?",
        "timestampRange": "full",
        "verified": true,
        "visualFocus": "Phim ngắn 8 phút của ESA: rác vũ trụ nhiều đến mức nào, hội chứng Kessler và cách ESA Clean Space xử lý."
      }
    ],
    "simulator": {
      "kind": "custom",
      "name": "Mission Designer (tự xây trong app)",
      "platform": "Crab Pulsar (custom)",
      "url": null,
      "verified": false,
      "tasks": [
        "Chọn loại sứ mệnh và điểm đến.",
        "Điền phiếu thiết kế: quỹ đạo, khối lượng, nguồn điện, che chắn, hỗ trợ sự sống, kế hoạch cuối đời.",
        "Chạy Spacecraft Power Calculator để kiểm tra ngân sách năng lượng.",
        "Trình bày thiết kế trong 1 phút (có thể nộp kèm bài viết ngắn)."
      ],
      "spec": {
        "summary": "Phiếu thiết kế sứ mệnh nhiều bước, tái sử dụng Spacecraft Power Calculator và ECLSS Balance Simulator.",
        "steps": [
          "mission_type: weather_satellite | crewed_station | deep_space_probe",
          "orbit_or_destination",
          "power: solar_area + efficiency | rtg_units",
          "shielding_and_storm_plan",
          "life_support (nếu có người)",
          "end_of_life_plan"
        ],
        "rubric": "Mỗi lựa chọn phải có một lý do khoa học từ bài đã học; chấm theo tính đúng đắn, lập luận, và tính toán ngân sách năng lượng."
      }
    }
  }
];
