window.COURSES = window.COURSES || [];
(function() {
  function q(text, opts, ans, explain) {
    return { text, opts, ans, explain };
  }

  const lessons = [
    // =========================================================================
    // MODULE 1: TECH — Tiếng Anh AI, Tech & Debug (Ngày 1–5)
    // =========================================================================
    {
      day: 1,
      module: "TECH",
      moduleName: "Chuyên đề 1: Tiếng Anh AI, Tech & Debug",
      title: "Bật cỗ máy 15 phút/ngày với AI Tutor & kỹ thuật đọc hiểu không dịch thầm",
      summary: "Người bận rộn thất bại khi học tiếng Anh vì coi nó là 'môn học thêm' thay vì công cụ vận hành. Ngày đầu tiên giúp bạn thiết lập chu trình 15 phút/ngày cùng AI Tutor và bỏ thói quen dịch thầm (subvocalization) sang tiếng Việt khi đọc tài liệu Tech.",
      deepDive: [
        "**Chiến thuật 1 — Đọc theo cụm nghĩa (Chunking), cấm dịch từng từ:** Khi gặp câu 'The API enforces strict rate limits per workspace', đừng dịch từng từ 'Cái API ép buộc nghiêm ngặt tỷ lệ giới hạn'. Hãy chia thành 3 khối hình ảnh: [The API] / [enforces strict rate limits] / [per workspace] -> hiểu trực tiếp ý nghĩa vận hành trong 1 giây.",
        "**Chiến thuật 2 — Công thức 15 phút 5-5-5 mỗi ngày:** 5 phút Input thật (đọc 1 đoạn changelog AI hoặc báo cáo KPI tiếng Anh), 5 phút Shadowing/Nói tóm tắt 60 giây với Voice AI, 5 phút Active Recall (nhờ AI kiểm tra lại 4 cụm từ đắt giá vừa gặp trong ngữ cảnh công việc của bạn).",
        "**Chiến thuật 3 — Biến AI thành Executive Coach thay vì từ điển:** Đừng hỏi AI 'Từ này nghĩa là gì?'. Hãy dùng prompt: 'Explain this paragraph in plain English with a retail finance analogy, then give me 2 executive phrases I can reuse in a report.'"
      ],
      realCase: "Sáng thứ Hai, bạn mở một bài viết về mô hình AI mới hoặc một email dài từ đối tác công nghệ. Thay vì bấm Google Translate cả trang (khiến não không bao giờ tự giải mã được), bạn đọc lướt bằng kỹ thuật Chunking, gạch chân đúng 3 cụm từ khóa cốt lõi và dùng AI kiểm chứng cách hiểu trong 3 phút.",
      vocab: [
        { term: "Chunking", meaning: "Đọc/nhớ theo cụm từ thay vì từng từ rời", example: "Use chunking to scan technical docs twice as fast." },
        { term: "Plain English", meaning: "Tiếng Anh trực diện, dễ hiểu, không rườm rà", example: "Summarize this API update in plain English." },
        { term: "Active Recall", meaning: "Chủ động truy xuất kiến thức để nhớ sâu", example: "Five minutes of active recall beats an hour of passive reading." },
        { term: "Friction", meaning: "Lực cản, sự vướng mắc trong quy trình/trải nghiệm", example: "Remove friction from your daily 15-minute English routine." }
      ],
      keyTakeaways: [
        "Không bao giờ học từ đơn lẻ — luôn học theo cụm 2–4 từ gắn với ngữ cảnh KPI hoặc AI.",
        "Muốn bỏ dịch thầm, hãy tập tóm tắt lại đoạn vừa đọc bằng 1 câu tiếng Anh đơn giản thay vì dịch sang tiếng Việt.",
        "Input thật từ công việc (docs, log, dashboard) giúp não ghi nhớ nhanh gấp 3 lần giáo trình chung chung."
      ],
      outputDrill: "Mở ChatGPT/Gemini Voice hoặc ghi âm 60 giây, nói to 3 câu sau bằng ngữ điệu dứt khoát (không nhìn bản dịch Việt): 'My goal is practical English for management and AI building. I will spend 15 minutes every morning on real work inputs. I focus on clarity and speed, not textbook perfection.' Sau đó nhờ AI nhận xét 1 điểm phát âm cần sửa.",
      action: "Tạo 1 cuộc hội thoại ghim cố định mang tên 'English Executive Coach' trên AI bạn hay dùng, dán System Prompt yêu cầu AI luôn trả lời bằng Plain English, sửa lỗi tự nhiên và lấy ví dụ từ ngành tài chính bán lẻ.",
      questions: [
        q(
          "Khi đọc câu tiếng Anh: 'This update reduces latency across all endpoints without breaking backward compatibility', cách xử lý nào giúp bỏ thói quen dịch thầm hiệu quả nhất?",
          [
            "Chia thành 3 cụm nghĩa: [This update reduces latency] + [across all endpoints] + [without breaking backward compatibility] và nắm ý cốt lõi: nhanh hơn, không làm hỏng bản cũ",
            "Tra từng từ 'latency', 'endpoints', 'compatibility' sang tiếng Việt rồi ghép lại",
            "Dán cả câu vào Google Translate để đọc bản tiếng Việt cho chắc ăn",
            "Ghi chép cấu trúc ngữ pháp của giới từ 'without + V-ing' vào sổ tay"
          ],
          0,
          "Chunking giúp não xử lý trực tiếp theo khối ý nghĩa (nhanh hơn + không gãy tương thích cũ) thay vì dịch từng chữ gây nghẽn tư duy."
        ),
        q(
          "Bạn muốn nhờ AI giải thích một đoạn tài liệu kỹ thuật khó mà vẫn luyện được tư duy tiếng Anh. Prompt nào tối ưu nhất?",
          [
            "'Translate this into Vietnamese word by word.'",
            "'Explain all grammar tenses used in this text.'",
            "'Explain this in plain English in 3 bullet points, and highlight 3 high-value phrases for a manager.'",
            "'Give me a list of 50 synonyms for the words in this paragraph.'"
          ],
          2,
          "Yêu cầu giải thích bằng Plain English (tiếng Anh trực diện) giữ não ở trong môi trường tiếng Anh và chắt lọc ngay cụm từ dùng được."
        ),
        q(
          "Trong câu 'High friction in the onboarding flow killed our conversion rate', từ 'friction' mang sắc thái chuyên môn nào?",
          [
            "Lực ma sát vật lý giữa hai bề mặt",
            "Các bước rườm rà, điểm nghẽn gây khó chịu khiến khách hàng bỏ cuộc",
            "Sự xung đột cá nhân giữa hai nhân viên",
            "Chi phí quảng cáo bị đội lên cao"
          ],
          1,
          "Trong Tech & Business, 'friction' chỉ mọi rào cản/phiền toái trong quy trình làm chậm hành động của người dùng hoặc đội ngũ."
        ),
        q(
          "Câu tiếng Việt 'Tôi muốn giảm bớt rào cản trong quy trình phê duyệt' nếu dịch word-by-word thành 'I want to decrease barriers inside the approve process' nghe rất gượng. Bản Executive nào sắc nét nhất?",
          [
            "I want to cut down all the walls in approving.",
            "I hope we can reduce the hard things of approval.",
            "Let's make the approve process less difficult than before.",
            "We need to remove friction from the approval workflow."
          ],
          3,
          "'Remove friction from the approval workflow' là cách diễn đạt chuẩn xác, ngắn gọn và mang tầm quản trị."
        ),
        q(
          "Theo chu trình 5-5-5 mỗi ngày (15 phút), tại sao 5 phút cuối bắt buộc phải là Active Output/Recall thay vì đọc thêm?",
          [
            "Vì đọc nhiều quá sẽ hết tài liệu trên mạng",
            "Vì AI chỉ hoạt động tốt khi bạn nói dưới 5 phút",
            "Vì chỉ đọc thụ động (Passive Input) khiến bạn 'hiểu mang máng' nhưng không thể bật ra khi cần viết hoặc nói thật",
            "Vì ngữ pháp tiếng Anh bắt buộc phải học vào cuối buổi"
          ],
          2,
          "Não chỉ chuyển từ vựng từ 'nhận diện thụ động' sang 'phản xạ dùng được' khi bạn ép nó tự truy xuất và tạo ra câu (Active Recall/Output)."
        )
      ]
    },
    {
      day: 2,
      module: "TECH",
      moduleName: "Chuyên đề 1: Tiếng Anh AI, Tech & Debug",
      title: "Đọc lướt Release Notes & Changelog (OpenAI/Google/Anthropic) trong 3 phút",
      summary: "Mỗi tuần OpenAI, Google hay Anthropic đều ra bản cập nhật mới. Biết bộ từ vựng Changelog giúp bạn quét một trang Release Notes trong 3 phút để biết ngay: tính năng nào dùng được ngay, cái nào sắp bị khai tử (deprecated) và cái nào làm gãy tool của bạn.",
      deepDive: [
        "**Chiến thuật 1 — Bộ lọc 4 nhãn sinh tử trong Changelog:** Khi mở bất kỳ Release Notes nào, mắt chỉ săn 4 từ khóa: `Breaking Changes` (thay đổi làm gãy code/workflow cũ), `Deprecated` (sắp bỏ, cần lên kế hoạch thay), `GA / Generally Available` (đã ổn định để chạy thật), và `Preview / Beta` (bản thử nghiệm, chưa nên đưa vào vận hành lõi).",
        "**Chiến thuật 2 — Phân biệt 'Improve' vs 'Roll out' vs 'Sunset':** Tech docs rất hay dùng động từ chỉ vòng đời sản phẩm: `roll out` (triển khai dần), `ship` (phát hành chính thức), `sunset` (khai tử theo lộ trình), `migrate` (chuyển đổi sang phiên bản mới).",
        "**Chiến thuật 3 — Quét tác động kinh doanh trong 30 giây:** Luôn tự hỏi 3 câu bằng tiếng Anh khi đọc xong changelog: (1) Faster or cheaper? (latency/pricing), (2) Smarter context? (context window/reasoning), (3) Action required? (có phải sửa code/prompt cũ không?)."
      ],
      realCase: "Bạn nhận email thông báo từ OpenAI/Google: 'Model X is deprecated and will be sunset on June 30. Please migrate to Model Y to avoid service disruption. Note a breaking change in the JSON response schema.' Bạn đọc hiểu ngay trong 10 giây: hạn chót 30/6 phải đổi model và phải kiểm tra lại cấu trúc JSON đầu ra.",
      vocab: [
        { term: "Deprecated", meaning: "Lỗi thời, không còn khuyến nghị dùng và sắp bị bỏ", example: "This endpoint is deprecated; migrate to v2 before Q3." },
        { term: "Breaking Change", meaning: "Thay đổi làm hỏng/không tương thích với bản cũ", example: "Check the release notes for any breaking changes before upgrading." },
        { term: "Generally Available (GA)", meaning: "Phát hành chính thức, ổn định cho môi trường thật", example: "Structured outputs are now generally available across all regions." },
        { term: "Roll out", meaning: "Triển khai dần theo từng đợt tới người dùng", example: "We are rolling out the new voice mode over the next two weeks." }
      ],
      keyTakeaways: [
        "Thấy chữ 'Breaking Change' hoặc 'Sunset' -> ưu tiên đọc đầu tiên vì nó ảnh hưởng trực tiếp hệ thống đang chạy.",
        "Đừng bao giờ nhầm 'Deprecated' (vẫn chạy tạm nhưng sắp bỏ) với 'Removed' (đã xóa hẳn, gọi là lỗi ngay).",
        "Đọc Changelog thường xuyên là cách nhanh nhất để nạp tiếng Anh công nghệ sống động nhất."
      ],
      outputDrill: "Viết 3 câu tiếng Anh (tối đa 45 từ) giả lập tin nhắn báo cho nhóm tech/cộng sự về một bản cập nhật AI mới theo khung: '[Feature/Model] is now GA. It cuts latency by [X]% with no breaking changes. Let's migrate our workflow this week.' Đọc to 2 lần để luyện nhịp.",
      action: "Mở trang Changelog của OpenAI, Anthropic hoặc Google Gemini, chọn 1 bài cập nhật gần nhất, bấm đồng hồ 3 phút và tóm tắt lại đúng 3 ý (New / Deprecated / Impact) bằng tiếng Anh.",
      questions: [
        q(
          "Đọc dòng changelog: 'Legacy auth tokens are deprecated and will be sunset on Oct 1. Migrate to OAuth 2.0 to prevent downtime.' Hành động đúng là gì?",
          [
            "Token cũ đã chết ngay hôm nay, hệ thống đang sập",
            "Token cũ vẫn chạy tạm đến 1/10 nhưng phải chuyển sang OAuth 2.0 trước ngày đó để tránh gián đoạn",
            "Không cần làm gì vì hệ thống sẽ tự nâng cấp vào 1/10",
            "OAuth 2.0 sắp bị khai tử vào 1/10"
          ],
          1,
          "'Deprecated' nghĩa là đã lỗi thời (còn chạy tạm), 'will be sunset on Oct 1' là ngày khai tử chính thức, 'migrate' là chuyển đổi sang hệ mới."
        ),
        q(
          "Từ viết tắt 'GA' (Generally Available) trong tài liệu sản phẩm AI có ý nghĩa gì đối với người quản lý dự án?",
          [
            "Chỉ dành cho nhân viên nội bộ thử nghiệm",
            "Miễn phí hoàn toàn cho mọi tài khoản",
            "Sắp bị gỡ bỏ khỏi nền tảng",
            "Đã qua giai đoạn thử nghiệm, chính thức phát hành rộng rãi và đủ ổn định cho vận hành thực tế"
          ],
          3,
          "GA (Generally Available) là mốc sản phẩm sẵn sàng cho Production, khác với Alpha/Beta/Preview."
        ),
        q(
          "Đoạn Release Notes ghi: 'v3.0 introduces a breaking change to the billing webhook payload.' Bạn hiểu cụm 'breaking change' thế nào?",
          [
            "Thay đổi cấu trúc khiến code cũ đang đọc dữ liệu webhook có thể bị lỗi nếu không sửa lại cho khớp",
            "Một bản vá giúp hệ thống không bao giờ bị lỗi nữa",
            "Tính năng tạm dừng thanh toán tự động",
            "Một thay đổi nhỏ về giao diện không ảnh hưởng kỹ thuật"
          ],
          0,
          "Breaking change là thay đổi phá vỡ tính tương thích ngược — đòi hỏi bạn phải cập nhật code/tích hợp hiện tại."
        ),
        q(
          "Câu nào dưới đây dùng động từ 'roll out' tự nhiên và đúng chuẩn doanh nghiệp nhất?",
          [
            "The server rolled out because of a power failure.",
            "Please roll out your computer before leaving the office.",
            "We will roll out the new KPI dashboard across 14 branches next Monday.",
            "I want to roll out this error message to fix it."
          ],
          2,
          "'Roll out + [sản phẩm/chính sách/hệ thống]' mang nghĩa triển khai rộng rãi theo kế hoạch."
        ),
        q(
          "Trong bản cập nhật AI: 'We shipped a 40% reduction in time-to-first-token (TTFT).' Ý nghĩa thực tế cho người dùng cuối là gì?",
          [
            "AI bắt đầu nhả chữ đầu tiên nhanh hơn 40%, cảm giác phản hồi tức thì hơn rõ rệt",
            "Giá mỗi token tăng thêm 40%",
            "AI giao hàng vật lý nhanh hơn 40%",
            "Độ dài câu trả lời bị cắt ngắn đi 40%"
          ],
          0,
          "'Ship' trong tech nghĩa là phát hành tính năng; 'time-to-first-token' là độ trễ trước khi chữ đầu tiên xuất hiện."
        )
      ]
    },
    {
      day: 3,
      module: "TECH",
      moduleName: "Chuyên đề 1: Tiếng Anh AI, Tech & Debug",
      title: "Tiếng Anh cho Prompt Engineering & System Spec cấp kiến trúc",
      summary: "Viết prompt bằng tiếng Anh chuẩn kiến trúc không cần văn hoa — cần động từ mệnh lệnh sắc, ràng buộc cứng (hard constraints) và định nghĩa rõ ngoại lệ (edge cases). Học đúng 15 từ khóa đặc tả giúp AI nghe lời răm rắp ngay từ lần chạy đầu tiên.",
      deepDive: [
        "**Chiến thuật 1 — Dùng động từ mệnh lệnh sắc (Action Verbs) thay vì câu xin xỏ:** Bỏ ngay 'Please help me maybe write...'. Dùng thẳng: `Extract` (trích xuất), `Classify` (phân loại), `Synthesize` (tổng hợp), `Audit` (kiểm toán/soi lỗi), `Reformat` (định dạng lại), `Flag` (gắn cờ cảnh báo).",
        "**Chiến thuật 2 — Phân tách rõ Constraints, Edge Cases & Fallback:** Prompt đẳng cấp luôn có 3 phần: `Constraints` (ràng buộc bắt buộc: 'Strictly output valid JSON'), `Edge Cases` (tình huống biên: 'If a field is missing...'), và `Fallback` (phương án dự phòng: '...return null instead of guessing').",
        "**Chiến thuật 3 — Chống AI bịa số (Hallucination) bằng ngôn ngữ kiểm soát:** Dùng các cụm chốt chặn cực mạnh: `Do not fabricate numbers` (không bịa số), `Ground your answer strictly in the provided context` (chỉ bám sát ngữ cảnh cung cấp), `Preserve original keys` (giữ nguyên tên trường gốc)."
      ],
      realCase: "Bạn cần AI bóc tách báo cáo Power BI 14 PGD ra bảng chuẩn. Thay vì prompt dài dòng tiếng Việt dễ bị AI tự ý làm tròn hoặc suy diễn, bạn viết System Spec bằng tiếng Anh 6 dòng dùng đúng các từ `Strictly`, `Deterministic`, `Edge case`, `Fallback to null` — tỷ lệ chính xác nhảy vọt lên gần 100%.",
      vocab: [
        { term: "Hard Constraint", meaning: "Ràng buộc cứng, tuyệt đối không được vi phạm", example: "Hard constraint: never invent missing KPI figures." },
        { term: "Edge Case", meaning: "Tình huống biên/ngoại lệ hiếm gặp nhưng dễ gây lỗi", example: "Handle the edge case where a new branch has zero historical data." },
        { term: "Fallback", meaning: "Phương án dự phòng khi điều kiện chính thất bại", example: "If parsing fails, use a fallback message flagging manual review." },
        { term: "Ground in context", meaning: "Neo chặt câu trả lời vào dữ liệu đầu vào (không bịa)", example: "Ground every recommendation strictly in the attached report." }
      ],
      keyTakeaways: [
        "Prompt càng mơ hồ ('make it better'), kết quả càng rác. Prompt chuẩn Spec luôn có: Role -> Objective -> Constraints -> Output Schema -> Fallback.",
        "Luôn cài 'Fallback' để AI biết phải làm gì khi thiếu dữ liệu thay vì tự bịa cho đủ.",
        "Dùng cặp từ `Must` / `Must not` (hoặc `Strictly`) tạo độ tuân thủ cao hơn nhiều so với `Should` / `Try to`."
      ],
      outputDrill: "Viết 1 đoạn System Prompt tiếng Anh dài 4–5 dòng yêu cầu AI kiểm toán bảng KPI 14 chi nhánh của bạn: có đủ 1 động từ sắc (`Audit` hoặc `Flag`), 1 `Hard Constraint`, và 1 quy tắc `Fallback` khi thiếu dữ liệu.",
      action: "Chọn 1 prompt dài bạn hay dùng hàng ngày, viết lại bằng tiếng Anh theo khung 4 mục: Role / Task / Hard Constraints / Edge-Case Fallback rồi chạy thử so sánh chất lượng kết quả.",
      questions: [
        q(
          "Đoạn prompt nào kiểm soát tốt nhất tình trạng AI tự bịa số liệu khi đọc báo cáo thiếu dòng?",
          [
            "Try your best to fill in all numbers cleanly.",
            "Please be very smart and complete the whole table for me.",
            "Ground your output strictly in the source table. If a value is missing, fall back to 'N/A' — do not fabricate estimates.",
            "Use your general knowledge to guess the missing branch KPIs."
          ],
          2,
          "Kết hợp 'Ground strictly in source' + 'fall back to N/A' + 'do not fabricate' khóa chặt cơ chế suy diễn bịa số của LLM."
        ),
        q(
          "Trong đặc tả kỹ thuật (System Spec), 'Edge case' là gì?",
          [
            "Tình huống biên, bất thường hoặc ngoại lệ (như giá trị 0, ô trống, chi nhánh mới mở chưa có dữ liệu tháng trước) dễ làm hệ thống lỗi",
            "Trường hợp phổ biến nhất chiếm 80% dữ liệu",
            "Bản thiết kế giao diện viền ngoài của ứng dụng",
            "Lỗi phần cứng của máy chủ"
          ],
          0,
          "Xử lý tốt Edge Cases là ranh giới giữa một prompt/tool dùng chơi và một hệ thống chạy thật ổn định."
        ),
        q(
          "Bạn muốn AI đọc 50 phản hồi khách hàng và gắn nhãn 'Khẩn cấp' cho các ca có nguy cơ khiếu nại. Động từ mở đầu prompt nào chính xác nhất?",
          [
            "Brainstorm the customer feedback.",
            "Expand all comments into essays.",
            "Storytell the complaints nicely.",
            "Classify each comment by severity and flag any escalation risk."
          ],
          3,
          "'Classify' (phân loại) và 'flag' (gắn cờ cảnh báo) là hai động từ đặc tả cực kỳ rõ ràng cho tác vụ lọc rủi ro."
        ),
        q(
          "Câu chỉ thị 'Return strictly valid JSON with no markdown fences or preamble' yêu cầu AI làm gì?",
          [
            "Trả về JSON kèm lời chào lịch sự ở đầu cho thân thiện",
            "Chỉ trả về đúng chuỗi JSON hợp lệ, tuyệt đối không bọc ```json và không thêm lời mở đầu/giải thích thừa",
            "Bỏ qua định dạng JSON và viết thành văn xuôi",
            "Mã hóa dữ liệu JSON thành mật khẩu"
          ],
          1,
          "'Markdown fences' là dấu ```, còn 'preamble' là câu mào đầu (kiểu 'Sure, here is your JSON:'). Cấm hai thứ này giúp code parse JSON không bị lỗi."
        ),
        q(
          "Trong câu 'Keep the output deterministic and concise', từ 'deterministic' mang ý nghĩa gì?",
          [
            "Sáng tạo bay bổng, mỗi lần chạy ra một kiểu mới",
            "Rất dài và chi tiết hết mức có thể",
            "Thể hiện thái độ quyết tâm cao độ",
            "Nhất quán, có thể dự đoán trước, cùng một đầu vào sẽ cho ra cấu trúc/kết quả ổn định"
          ],
          3,
          "Trong kỹ thuật & AI, 'deterministic' nghĩa là đầu ra ổn định, nhất quán, không nhảy loạn giữa các lần chạy."
        )
      ]
    },
    {
      day: 4,
      module: "TECH",
      moduleName: "Chuyên đề 1: Tiếng Anh AI, Tech & Debug",
      title: "Giải mã API Docs, GitHub README & tham số vận hành (Rate Limit, Timeout, Auth, Token)",
      summary: "Khi dùng n8n, Google Apps Script, Claude/Gemini API hay kéo repo trên GitHub, 90% rào cản nằm ở 12 thuật ngữ vận hành lặp đi lặp lại. Nắm chắc bài này, bạn đọc mọi API Docs và README như đọc thực đơn quen thuộc.",
      deepDive: [
        "**Chiến thuật 1 — Bộ 4 trụ cột của mọi API Docs:** Đừng đọc từ trên xuống dưới. Tìm thẳng 4 mục: `Authentication / API Key` (cách xác thực), `Endpoint & Method` (địa chỉ gọi GET/POST), `Request Payload / Parameters` (dữ liệu gửi đi), và `Response & Error Codes` (dữ liệu trả về + mã lỗi).",
        "**Chiến thuật 2 — Hiểu đúng các tham số bảo vệ hệ thống:** `Rate Limit` (giới hạn số lượt gọi/phút — vượt là ăn lỗi 429), `Timeout` (thời gian chờ tối đa trước khi ngắt), `Retry with Exponential Backoff` (thử lại với thời gian giãn cách tăng dần), và `Idempotency` (gọi lặp lại không gây tạo trùng dữ liệu/giao dịch).",
        "**Chiến thuật 3 — Đọc GitHub README theo lối tắt 4 bước:** Bước 1: `Overview` (tool làm gì?), Bước 2: `Prerequisites` (cần cài sẵn gì: Node/Python?), Bước 3: `Quick Start / Usage` (lệnh chạy thử), Bước 4: `Environment Variables (.env)` (biến bí mật cần nạp)."
      ],
      realCase: "Bạn tích hợp Google Sheets với một AI API qua Apps Script. Script chạy đến chi nhánh thứ 10 thì dừng kèm dòng doc: 'Free tier enforces a 15 RPM rate limit. Exceeding quota returns HTTP 429.' Bạn hiểu ngay: 15 RPM = 15 request/phút, chỉ cần thêm độ trễ hoặc retry backoff là xong, không hề hoảng loạn.",
      vocab: [
        { term: "Rate Limit", meaning: "Giới hạn tần suất gọi API trong một khung thời gian", example: "We hit the API rate limit during peak batch sync." },
        { term: "Payload", meaning: "Gói dữ liệu thực tế gửi đi hoặc nhận về trong API", example: "Keep the JSON payload lightweight to avoid timeouts." },
        { term: "Prerequisites", meaning: "Điều kiện tiên quyết cần có trước khi cài đặt/chạy", example: "Prerequisites: Node.js 18+ and a valid API key." },
        { term: "Environment Variable", meaning: "Biến môi trường (thường lưu API key, mật khẩu ở file .env)", example: "Never hardcode secrets; store them in environment variables." }
      ],
      keyTakeaways: [
        "Thấy HTTP 401/403 -> kiểm tra Auth/API Key/Quyền; thấy 429 -> dính Rate Limit; thấy 500/504 -> lỗi phía server hoặc Timeout.",
        "Trong README, câu 'Never hardcode credentials' là nguyên tắc an ninh tối thượng: luôn dùng biến môi trường (.env).",
        "Đọc kỹ đơn vị của Rate Limit: RPM (requests/minute), TPM (tokens/minute), RPD (requests/day)."
      ],
      outputDrill: "Viết 3 câu tiếng Anh mô tả ngắn gọn sự cố kỹ thuật để hỏi AI hỗ trợ: 'I am calling the [X] API from Google Apps Script. After 10 rows, it throws HTTP 429 due to rate limits. Please add a retry mechanism with exponential backoff and a 2-second delay.'",
      action: "Mở 1 trang GitHub README hoặc API Docs của công cụ bạn đang dùng (ví dụ Gemini API hoặc Apps Script), tìm đúng 4 mục: Prerequisites, Auth, Rate Limits, và Quick Start rồi ghi chú lại 3 thông số quan trọng nhất.",
      questions: [
        q(
          "API Docs ghi: 'Tier 1 allows 60 RPM and 100,000 TPM. Exceeding either limit triggers HTTP 429.' Nếu bạn gửi 70 yêu cầu nhỏ trong 30 giây, chuyện gì xảy ra?",
          [
            "Chạy bình thường vì tổng token vẫn dưới 100,000",
            "Hệ thống tự động đổi sang gói miễn phí",
            "Tài khoản bị xóa vĩnh viễn",
            "Bị chặn với lỗi HTTP 429 vì vượt ngưỡng 60 requests/phút (RPM)"
          ],
          3,
          "'Exceeding either limit' nghĩa là vượt BẤT KỲ giới hạn nào (RPM hoặc TPM) đều kích hoạt HTTP 429 (Too Many Requests)."
        ),
        q(
          "Trong hướng dẫn GitHub: 'Set your GEMINI_API_KEY as an environment variable. Do not commit .env to version control.' Ý cảnh báo ở đây là gì?",
          [
            "Không được dùng biến môi trường khi chạy trên máy cá nhân",
            "Lưu API key vào biến môi trường (.env) và tuyệt đối không đẩy file .env lên GitHub để tránh lộ khóa bảo mật",
            "Phải dán thẳng API key vào file code chính để Git lưu lại",
            "Chỉ chạy được code nếu xóa file .env đi"
          ],
          1,
          "'Do not commit .env to version control' là quy tắc bảo mật sống còn để không làm rò rỉ API key lên kho mã nguồn."
        ),
        q(
          "Thuật ngữ 'Timeout' trong đoạn 'Request timed out after 30s — consider streaming the response' có nghĩa là gì?",
          [
            "Hết giờ làm việc của nhân viên hỗ trợ",
            "API key đã hết hạn sử dụng sau 30 ngày",
            "Yêu cầu chờ phản hồi quá 30 giây nên bị ngắt kết nối; nên dùng chế độ trả kết quả từng phần (streaming)",
            "Kết nối internet bị ngắt vĩnh viễn"
          ],
          2,
          "Timeout là quá thời gian chờ cho phép. Streaming giúp dữ liệu chảy về ngay thay vì chờ xử lý xong toàn bộ."
        ),
        q(
          "Một tài liệu về webhook thanh toán nhấn mạnh: 'Make your handler idempotent.' Với người thiết kế hệ thống tài chính, điều này quan trọng thế nào?",
          [
            "Nếu cùng một thông báo giao dịch bị gửi lặp lại 2 lần do lỗi mạng, hệ thống chỉ ghi nhận 1 lần, không bị cộng/trừ tiền hai lần",
            "Handler phải chạy nhanh dưới 1 mili-giây",
            "Handler phải tự động xóa dữ liệu sau mỗi ngày",
            "Handler phải viết bằng ngôn ngữ Python"
          ],
          0,
          "Idempotency (tính lũy đẳng) đảm bảo thao tác lặp lại không tạo ra tác dụng phụ trùng lặp — cực kỳ quan trọng trong tài chính."
        ),
        q(
          "Trong API Docs, khi thấy lỗi 'HTTP 401 Unauthorized' và 'HTTP 403 Forbidden', bước kiểm tra đầu tiên của bạn là gì?",
          [
            "Mua thêm RAM cho máy tính",
            "Kiểm tra lại API Key/Token xác thực (401) và quyền truy cập vào tài nguyên/model đó (403)",
            "Giảm độ dài câu prompt xuống dưới 10 từ",
            "Đổi trình duyệt web khác"
          ],
          1,
          "401 là chưa xác thực hợp lệ (sai/thiếu key), 403 là xác thực rồi nhưng tài khoản không có quyền truy cập vào mục đó."
        )
      ]
    },
    {
      day: 5,
      module: "TECH",
      moduleName: "Chuyên đề 1: Tiếng Anh AI, Tech & Debug",
      title: "Đọc Error Log & Stack Trace để tự debug nhanh cùng AI (hết sợ chữ đỏ)",
      summary: "Chữ đỏ trên màn hình console không phải kẻ thù — nó là manh mối rõ nhất máy tính đang chỉ cho bạn. Biết cấu trúc 3 tầng của Error Log giúp bạn đọc vị lỗi trong 15 giây và gửi đúng ngữ cảnh để AI vá lỗi chuẩn ngay phát đầu.",
      deepDive: [
        "**Chiến thuật 1 — Đọc Stack Trace từ dòng CUỐI hoặc dòng ĐẦU có tên file của bạn:** Đừng đọc cả 40 dòng chữ đỏ. Tìm 2 thứ duy nhất: (1) `Error Type + Message` (ví dụ `TypeError: Cannot read properties of undefined`), và (2) dòng chứa tên file code do bạn viết kèm số dòng (`app.js:142`).",
        "**Chiến thuật 2 — Từ điển 6 lỗi 'quốc dân' gặp hoài:** `SyntaxError` (gõ sai dấu ngoặc/phẩy), `TypeError` (dùng sai kiểu dữ liệu, hay gặp nhất là biến bị `null/undefined`), `ReferenceError` (gọi tên biến chưa khai báo), `CORS error` (trình duyệt chặn gọi chéo tên miền), `Permission denied` (thiếu quyền đọc/ghi file), `Module not found` (chưa cài thư viện hoặc sai đường dẫn).",
        "**Chiến thuật 3 — Công thức báo lỗi cho AI (3-Part Bug Report):** Không bao giờ chỉ chụp ảnh rồi nói 'Fix this'. Gửi theo mẫu: `Expected behavior` (kỳ vọng) + `Actual error log` (dòng lỗi gốc) + `Minimal repro` (đoạn code/bước tái hiện lỗi)."
      ],
      realCase: "Bạn chạy script cập nhật dashboard bị văng lỗi đỏ: `TypeError: Cannot read properties of undefined (reading 'disbursement') at renderKPI (dashboard.js:88)`. Nhìn phát thấy ngay: ở dòng 88 file `dashboard.js`, một chi nhánh nào đó bị thiếu object dữ liệu nên không đọc được trường `disbursement`.",
      vocab: [
        { term: "Stack Trace", meaning: "Chuỗi vết gọi hàm dẫn tới vị trí phát sinh lỗi", example: "Check the stack trace to find which line in our file triggered the crash." },
        { term: "Root Cause", meaning: "Nguyên nhân gốc rễ (không phải triệu chứng bề mặt)", example: "Don't just patch the symptom; identify the root cause first." },
        { term: "Reproduce (Repro)", meaning: "Tái hiện lại đúng lỗi để kiểm tra và sửa", example: "Can you reproduce this bug with a minimal sample?" },
        { term: "Expected vs. Actual", meaning: "Kết quả kỳ vọng so với kết quả thực tế xảy ra", example: "Always state expected vs. actual behavior when debugging with AI." }
      ],
      keyTakeaways: [
        "Thấy `undefined` hoặc `null` -> 90% là thiếu dữ liệu đầu vào hoặc gõ sai chính tả tên trường (ví dụ `disbursment` thay vì `disbursement`).",
        "Đừng chỉ sửa triệu chứng (symptom) — luôn hỏi AI: 'What is the root cause and how do we prevent it?'",
        "Hết sợ chữ đỏ là cột mốc tâm lý giúp bạn làm chủ công cụ AI nhanh gấp 5 lần."
      ],
      outputDrill: "Đọc lỗi sau: `SyntaxError: Unexpected token '}' in data.json at line 42`. Viết 3 câu tiếng Anh theo khung 3-Part Bug Report để gửi AI: nêu Expected, Actual error, và yêu cầu AI chỉ ra Root Cause trước khi sửa.",
      action: "Lần tới khi gặp bất kỳ dòng lỗi tiếng Anh nào trên terminal, Excel, Apps Script hay trình duyệt, dừng 20 giây tự đọc `Error Type` + `Message` + `Line number` trước khi dán vào AI.",
      questions: [
        q(
          "Console báo: `ReferenceError: branchList is not defined at calcTotal (app.js:54)`. Nguyên nhân trực tiếp là gì?",
          [
            "Ở dòng 54 file app.js, code đang gọi biến `branchList` nhưng biến này chưa từng được khai báo hoặc bị viết sai tên",
            "File app.js bị xóa khỏi máy tính",
            "Mạng internet bị rớt ở giây thứ 54",
            "Trình duyệt không hỗ trợ JavaScript"
          ],
          0,
          "`ReferenceError: X is not defined` luôn chỉ lỗi gọi một định danh/biến chưa tồn tại trong phạm vi (scope) đó."
        ),
        q(
          "Bạn gặp lỗi: `TypeError: Cannot read properties of null (reading 'target')`. Cách hiểu đúng nhất là gì?",
          [
            "Biến `target` có giá trị quá lớn",
            "Lỗi gõ thiếu dấu chấm phẩy cuối dòng",
            "Code đang cố đọc thuộc tính `.target` từ một đối tượng đang bị `null` (trống/không tồn tại)",
            "Lỗi hết dung lượng ổ cứng"
          ],
          2,
          "Trong JS, cố truy cập thuộc tính của `null` hoặc `undefined` sẽ lập tức ném ra `TypeError`."
        ),
        q(
          "Khi gọi API từ file HTML chạy trên trình duyệt, bạn thấy chữ đỏ: `Access to fetch has been blocked by CORS policy`. Đây là lỗi gì?",
          [
            "Lỗi sai mật khẩu đăng nhập Windows",
            "Chính sách bảo mật của trình duyệt chặn trang web gọi trực tiếp dữ liệu sang một tên miền/server khác chưa cấp phép",
            "Lỗi cú pháp HTML bị thiếu thẻ đóng",
            "Lỗi hết hạn mức token AI"
          ],
          1,
          "CORS (Cross-Origin Resource Sharing) là cơ chế bảo vệ của trình duyệt khi gọi chéo origin; thường xử lý ở phía server/proxy."
        ),
        q(
          "Cách gửi yêu cầu debug cho AI nào cho kết quả chính xác và nhanh nhất?",
          [
            "'My code is broken, please fix everything.'",
            "Chụp ảnh mờ màn hình console và nhắn 'Help!'",
            "Dán toàn bộ 2.000 dòng code mà không nói lỗi gì xảy ra",
            "'Expected: calculate 14-branch sum. Actual: throws TypeError at line 88 on empty branch rows. Here is the 15-line snippet. Find the root cause first.'"
          ],
          3,
          "Cung cấp đủ Expected + Actual + Minimal snippet + yêu cầu tìm Root Cause giúp AI khoanh vùng chính xác mà không sửa bừa."
        ),
        q(
          "Trong câu nói của kỹ sư: 'We added a quick workaround, but we still need to fix the root cause', từ 'workaround' nghĩa là gì?",
          [
            "Quy trình sa thải nhân sự kỹ thuật",
            "Bản nâng cấp hoàn hảo nhất của phần mềm",
            "Giải pháp chữa cháy tạm thời để hệ thống chạy tiếp trong khi chưa xử lý triệt để nguyên nhân gốc",
            "Tài liệu hướng dẫn sử dụng cho khách hàng"
          ],
          2,
          "'Workaround' là cách đi vòng/chữa cháy tạm thời — rất hay dùng trong cả quản trị vận hành lẫn kỹ thuật."
        )
      ]
    },

    // =========================================================================
    // MODULE 2: BIZ — Executive English: Tài chính & KPI (Ngày 6–10)
    // =========================================================================
    {
      day: 6,
      module: "BIZ",
      moduleName: "Chuyên đề 2: Executive English — Tài chính & KPI",
      title: "Từ vựng sống còn Tài chính Bán lẻ & Tín dụng (Disbursement, DPD, Roll Rate, Net Book, Churn)",
      summary: "Đây là ngôn ngữ cơm áo gạo tiền của một Quản lý Khu vực tài chính bán lẻ. Nắm chắc bộ thuật ngữ tín dụng và chất lượng danh mục bằng tiếng Anh giúp bạn đọc báo cáo cấp tập đoàn, đối thoại với ban lãnh đạo và viết prompt phân tích KPI chuẩn xác tuyệt đối.",
      deepDive: [
        "**Chiến thuật 1 — Bộ 3 chỉ số Tăng trưởng (Growth Metrics):** `Disbursement` (Giải ngân — phân biệt `Gross Disbursement` tổng giải ngân và `Net Disbursement` giải ngân thuần), `Net Book / Outstanding Balance` (Dư nợ thuần/tổng dư nợ đang hoạt động), và `Run Rate` (Tốc độ lũy kế quy đổi — ví dụ đang đi với tốc độ đạt 92% kế hoạch tháng).",
        "**Chiến thuật 2 — Bộ 3 chỉ số Chất lượng Danh mục (Asset Quality):** `DPD` (Days Past Due — số ngày quá hạn, ví dụ DPD0, DPD30+), `Roll Rate` (Tỷ lệ nhảy nhóm nợ — phần trăm hợp đồng từ nhóm tốt trượt sang nhóm quá hạn nặng hơn), và `NPL` (Non-Performing Loan — nợ xấu).",
        "**Chiến thuật 3 — Chỉ số Giữ chân & Năng suất (Retention & Productivity):** `Churn / Attrition` (Tỷ lệ rời bỏ/tất toán không quay lại), `Repeat Customer / Renewal` (Khách hàng quay lại/tái vay), và `Productivity per Head` (Năng suất giải ngân trên mỗi nhân sự)."
      ],
      realCase: "Trong báo cáo vùng gửi cấp trên: 'Area 5.6 achieved 104% of monthly disbursement target, lifting Net Book by 6% MoM. However, early-bucket Roll Rate ticked up slightly at two branches, requiring tighter DPD0 follow-up.' Chỉ 2 câu mà toát lên trọn vẹn bức tranh vừa tăng trưởng vừa kiểm soát rủi ro.",
      vocab: [
        { term: "Disbursement", meaning: "Giải ngân (tiền đã chuyển tới tay khách hàng)", example: "Gross disbursement reached 108% of target this week." },
        { term: "Roll Rate", meaning: "Tỷ lệ trượt/nhảy nhóm nợ sang mức quá hạn cao hơn", example: "Containing early roll rate is our top priority before month-end." },
        { term: "Net Book", meaning: "Dư nợ ròng / quy mô danh mục cho vay hiện hữu", example: "Strong renewals helped expand our Net Book by 5% MoM." },
        { term: "Run Rate", meaning: "Tốc độ thực hiện hiện tại (dự phóng cuối kỳ)", example: "At the current run rate, the region will finish at 96% of plan." }
      ],
      keyTakeaways: [
        "Không bao giờ dịch 'giải ngân' thành 'release money' hay 'give loan' — từ chuẩn duy nhất là `Disbursement`.",
        "MoM (Month-over-Month), WoW (Week-over-Week), YoY (Year-over-Year), MTD (Month-to-Date) là 4 từ viết tắt bắt buộc thuộc lòng.",
        "Luôn ghép chỉ số tăng trưởng (Disbursement/Net Book) đi cùng chất lượng nợ (DPD/Roll Rate) để thể hiện tư duy quản trị cân bằng."
      ],
      outputDrill: "Nói to trong 60 giây (tưởng tượng đang báo cáo nhanh tình hình Khu vực tuần này): 'MTD disbursement is tracking at [X]% of target, up [Y]% WoW. Our Net Book remains healthy, though we are closely monitoring DPD0 at two underperforming branches to keep roll rate flat.'",
      action: "Mở bảng KPI tháng gần nhất của Khu vực, tự dịch tiêu đề 8 cột chỉ số chính sang tiếng Anh chuẩn (Disbursement, Target, % Achievement, Net Book, DPD0, Roll Rate...) và đọc to một lượt.",
      questions: [
        q(
          "Báo cáo vùng ghi: 'At the current run rate, Branch A will miss its monthly disbursement target by 8%.' Câu này cảnh báo điều gì?",
          [
            "Chi nhánh A đã chạy hết 108% mục tiêu rồi",
            "Nếu giữ nguyên tốc độ giải ngân hiện tại, cuối tháng Chi nhánh A sẽ bị hụt 8% so với kế hoạch",
            "Chi nhánh A đang có tỷ lệ nợ xấu 8%",
            "Chi nhánh A vừa giảm 8% nhân sự"
          ],
          1,
          "'At the current run rate' = theo đà/tốc độ lũy kế hiện tại; 'miss target by 8%' = hụt 8% so với kế hoạch."
        ),
        q(
          "Cụm từ nào diễn đạt chính xác nhất ý: 'Kiểm soát tỷ lệ nhảy nhóm nợ đầu kỳ'?",
          [
            "Control the jumping debt group speed",
            "Hold the bad loan percentage down strongly",
            "Stop money from running late",
            "Contain early-bucket roll rate"
          ],
          3,
          "'Contain early-bucket roll rate' là thuật ngữ tài chính bán lẻ chuẩn xác ('contain' = kìm giữ/kiểm soát, 'early-bucket' = nhóm nợ sớm)."
        ),
        q(
          "Sự khác biệt cốt lõi giữa 'Disbursement' và 'Net Book' trong quản trị tín dụng là gì?",
          [
            "Disbursement là dòng tiền giải ngân mới trong kỳ (flow), còn Net Book là tổng quy mô dư nợ đang tồn tại tại một thời điểm (stock)",
            "Hai từ đồng nghĩa hoàn toàn, dùng thay thế nhau được",
            "Disbursement là tiền thu hồi nợ, Net Book là tiền phạt trễ hạn",
            "Net Book chỉ dùng cho kế toán kho hàng"
          ],
          0,
          "Giải ngân là lưu lượng (flow) theo tuần/tháng; Net Book là tồn dư danh mục (stock) phản ánh sức khỏe tích lũy."
        ),
        q(
          "Trong câu: 'High customer churn offset our strong new-loan disbursement, keeping Net Book flat', chuyện gì đang thực sự xảy ra?",
          [
            "Không có khách hàng mới nào giải ngân trong tháng",
            "Doanh số tăng vọt nhờ khách cũ quay lại nhiều",
            "Giải ngân mới mạnh nhưng khách cũ rời bỏ/tất toán quá nhiều, làm triệt tiêu tăng trưởng và khiến tổng dư nợ (Net Book) đi ngang",
            "Tất cả chi nhánh đều vượt chỉ tiêu Net Book"
          ],
          2,
          "'Offset' = bù trừ/triệt tiêu; 'churn' = tỷ lệ khách rời bỏ; 'flat' = đi ngang không tăng."
        ),
        q(
          "Từ viết tắt 'MTD' trong cột 'MTD Disbursement vs. Plan' có nghĩa là gì?",
          [
            "Month-to-Date (lũy kế từ đầu tháng đến ngày hiện tại)",
            "Maximum Target Daily",
            "Money Transfer Delay",
            "Monthly Team Deficit"
          ],
          0,
          "MTD (Month-to-Date) là lũy kế từ đầu tháng tới thời điểm chốt số, dùng song hành với WTD (Week-to-Date) và YTD (Year-to-Date)."
        )
      ]
    },
    {
      day: 7,
      module: "BIZ",
      moduleName: "Chuyên đề 2: Executive English — Tài chính & KPI",
      title: "Đọc hiểu Dashboard BI & tường thuật biến động 1 câu (Variance, Spike, Plateau, Baseline)",
      summary: "Quản lý giỏi không đọc lại từng con số trên biểu đồ Power BI — họ gọi tên đúng hình dáng xu hướng trong 1 câu. Bài học này trang bị bộ từ vựng 'đọc đồ thị' sắc như dao để bạn tường thuật mọi cú tăng vọt, chững lại hay lệch kế hoạch.",
      deepDive: [
        "**Chiến thuật 1 — Bộ 5 từ miêu tả hình dáng đồ thị (Trend Shapes):** `Spike / Surge` (tăng vọt đột ngột), `Dip / Drop` (sụt nhẹ / tụt mạnh), `Plateau` (chững lại đi ngang sau giai đoạn tăng), `Volatile` (trồi sụt thất thường), và `Rebound / Recover` (bật tăng phục hồi trở lại).",
        "**Chiến thuật 2 — Ngôn ngữ so sánh chuẩn mốc (Benchmarking):** `Variance` (độ lệch giữa thực tế và kế hoạch), `Baseline` (mốc nền để so sánh), `Outperform / Lag behind` (vượt trội hơn / tụt lại phía sau), và `bps` (basis points — điểm cơ bản, 100 bps = 1%, chuyên dùng khi nói về tỷ lệ phần trăm như Roll Rate hay Conversion).",
        "**Chiến thuật 3 — Công thức tường thuật 1 câu (Metric + Direction + Magnitude + Benchmark):** Thay vì nói 'This week is higher than last week', dùng công thức: '[Metric] [rebounded/dipped] by [X%/bps] [WoW/vs. plan], [outperforming/lagging] the regional baseline.'"
      ],
      realCase: "Nhìn biểu đồ tuần 3: giải ngân toàn khu vực chững lại sau 2 tuần tăng nóng, trong khi DPD0 tăng thêm 0.4 điểm phần trăm. Bạn viết 1 câu nhận định: 'Weekly disbursement plateaued after two consecutive spikes, while DPD0 crept up by 40 bps above baseline.' Ngắn, lạnh, cực kỳ thuyết phục.",
      vocab: [
        { term: "Variance", meaning: "Độ chênh lệch (giữa Thực tế vs. Kế hoạch/Mốc)", example: "Explain the negative variance in Branch 4's disbursement." },
        { term: "Plateau", meaning: "Chững lại, đi ngang (mất đà tăng)", example: "Conversion rates plateaued at 18% despite higher ad spend." },
        { term: "Baseline", meaning: "Mốc nền tham chiếu ban đầu", example: "We need to beat last quarter's baseline by at least 10%." },
        { term: "Basis points (bps)", meaning: "Điểm cơ bản (1% = 100 bps, tránh nhầm lẫn phần trăm)", example: "Early roll rate improved by 35 bps MoM." }
      ],
      keyTakeaways: [
        "Khi nói về sự thay đổi của một tỷ lệ % (như Conversion từ 10% lên 11%), dùng 'up 100 bps' hoặc 'up 1 percentage point' — tránh nói mơ hồ 'up 1%' (dễ hiểu nhầm thành 10.1%).",
        "Động từ mang sắc thái rõ (`surged`, `edged up`, `slipped`, `plateaued`) mạnh hơn nhiều so với `increased a lot` hay `decreased a bit`.",
        "Luôn neo con số vào một mốc so sánh (`vs. plan`, `WoW`, `vs. baseline`) để con số có ý nghĩa quản trị."
      ],
      outputDrill: "Nhìn vào dữ liệu giả định: Tuần này giải ngân bật tăng 14% so với tuần trước (WoW), vượt kế hoạch 6%, nhưng tỷ lệ chốt đơn bị tụt nhẹ 50 bps. Hãy viết 2 câu tiếng Anh tường thuật biến động này bằng các từ `rebounded`, `outperforming`, `slipped`, `bps`.",
      action: "Mở Dashboard Power BI của bạn hôm nay, chọn 3 biểu đồ bất kỳ và tự đặt cho mỗi biểu đồ 1 dòng tiêu đề tiếng Anh (1 câu duy nhất) tóm tắt đúng xu hướng đang xảy ra.",
      questions: [
        q(
          "Tỷ lệ duyệt hồ sơ tăng từ 20.0% lên 21.5%. Cách diễn đạt nào chính xác và chuẩn chuyên môn tài chính nhất?",
          [
            "Approval rate increased by 1.5%.",
            "Approval rate spiked to 21.5 times.",
            "Approval rate rose by 150 bps (or 1.5 percentage points).",
            "Approval rate went up slightly a lot."
          ],
          2,
          "Từ 20.0% lên 21.5% là tăng 1.5 điểm phần trăm = 150 bps (còn tăng 1.5% của 20% chỉ là 20.3%). Dùng `bps` giúp tuyệt đối không gây hiểu lầm."
        ),
        q(
          "Câu nhận xét: 'After three weeks of rapid growth, lead volume has plateaued' cho biết biểu đồ đang có hình dáng nào?",
          [
            "Đã chững lại và đi ngang ở mức hiện tại sau 3 tuần tăng nhanh",
            "Đang tăng dựng đứng lên trời",
            "Đang lao dốc không phanh",
            "Đang trồi sụt mạnh lên xuống liên tục"
          ],
          0,
          "`Plateau` (cao nguyên) trong biểu đồ nghĩa là đường tăng trưởng đã chạm trần ngắn hạn và đi ngang."
        ),
        q(
          "Câu tiếng Việt 'Chi nhánh 7 đang tụt lại khá xa so với mốc nền của khu vực' nên viết sang Executive English như thế nào?",
          [
            "Branch 7 is walking behind the area floor very far.",
            "Branch 7 dropped down the regional ground.",
            "Branch 7 has low speed than the region base.",
            "Branch 7 is lagging significantly behind the regional baseline."
          ],
          3,
          "`Lag behind + [benchmark/baseline]` là cụm chuẩn mực để chỉ một đơn vị đang tụt hậu so với chuẩn chung."
        ),
        q(
          "Trong bảng P&L hoặc KPI, cột 'Variance vs. Plan' hiển thị '-12%'. Điều này có nghĩa là gì?",
          [
            "Có 12 loại biến số khác nhau trong kế hoạch",
            "Kết quả thực tế đang thấp hơn (lệch âm) 12% so với kế hoạch đề ra",
            "Kế hoạch bị thay đổi 12 lần",
            "Dữ liệu bị thiếu 12%"
          ],
          1,
          "`Variance` là độ lệch; âm 12% so với Plan nghĩa là thực tế đang hụt 12% so với mục tiêu."
        ),
        q(
          "Từ nào diễn tả chính xác nhất hiện tượng 'số liệu trồi sụt thất thường, tuần rất cao tuần rất thấp'?",
          [
            "Steady",
            "Predictable",
            "Flat",
            "Volatile"
          ],
          3,
          "`Volatile` chỉ sự biến động mạnh và khó lường — đối lập với `steady` (ổn định) và `flat` (đi ngang)."
        )
      ]
    },
    {
      day: 8,
      module: "BIZ",
      moduleName: "Chuyên đề 2: Executive English — Tài chính & KPI",
      title: "Ngôn ngữ Phễu chuyển đổi & Hiệu quả vốn (Funnel Leakage, CAC, Conversion, Unit Economics)",
      summary: "Bán hàng mà chỉ nhìn doanh số cuối cùng giống như lái xe chỉ nhìn gương chiếu hậu. Bài học này cung cấp trọn bộ ngôn ngữ Phễu 5 tầng (Sales Funnel) và Hiệu quả vốn để bạn chẩn đoán chính xác tiền và khách hàng đang 'rò rỉ' ở khâu nào.",
      deepDive: [
        "**Chiến thuật 1 — Bộ từ vựng 5 tầng Phễu bán hàng:** `Top of Funnel / Lead Volume` (đầu vào), `Qualification / Contact Rate` (tỷ lệ liên hệ/sàng lọc), `Drop-off / Funnel Leakage` (tỷ lệ rụng/rò rỉ giữa các bước), `Conversion Rate (CVR)` (tỷ lệ chuyển đổi), và `Ticket Size` (giá trị bình quân mỗi khoản vay/đơn hàng).",
        "**Chiến thuật 2 — Ngôn ngữ Hiệu quả vốn & Đơn vị kinh tế:** `CAC` (Customer Acquisition Cost — chi phí có 1 khách hàng mới), `LTV` (Lifetime Value — giá trị vòng đời khách hàng), `Unit Economics` (kinh tế đơn vị — 1 hợp đồng lời hay lỗ sau khi trừ hết chi phí), và `ROI / Payback Period` (tỷ suất hoàn vốn / thời gian hoàn vốn).",
        "**Chiến thuật 3 — Cách chẩn đoán phễu sắc gọn:** Luôn phân tách doanh số thành phương trình tiếng Anh: `Disbursement = Leads × Conversion Rate × Average Ticket Size`. Khi số giảm, chỉ thẳng biến nào gãy: 'Volume is healthy, but mid-funnel drop-off eroded conversion.'"
      ],
      realCase: "Marketing đổ về rất nhiều data nhưng giải ngân không tăng. Bạn phân tích bảng phễu và kết luận: 'Lead volume grew 20% WoW, yet final disbursement stayed flat due to severe funnel leakage between first contact and branch visit. Fixing follow-up speed will lower our effective CAC.'",
      vocab: [
        { term: "Funnel Leakage", meaning: "Sự rò rỉ/rụng khách hàng ở các bước trung gian trong phễu", example: "We plugged a major funnel leakage at the document verification step." },
        { term: "Conversion Rate (CVR)", meaning: "Tỷ lệ chuyển đổi từ bước này sang bước tiếp theo", example: "Lead-to-disbursement conversion dropped from 14% to 11%." },
        { term: "Ticket Size", meaning: "Giá trị trung bình của một giao dịch/khoản giải ngân", example: "Higher average ticket size offset the slight dip in loan count." },
        { term: "Unit Economics", meaning: "Bài toán lời/lỗ trên từng đơn vị khách hàng hoặc hợp đồng", example: "Don't scale paid ads until the branch unit economics turn positive." }
      ],
      keyTakeaways: [
        "Thay vì nói chung chung 'khách rụng nhiều', hãy chỉ đích danh tầng phễu: `top-of-funnel`, `mid-funnel drop-off`, hay `bottom-funnel closing`.",
        "`Average Ticket Size` (giá trị đơn bình quân) là đòn bẩy cực mạnh thường bị bỏ quên khi chỉ nhìn vào số lượng hợp đồng.",
        "Luôn kiểm tra `Unit Economics` trước khi đề xuất tăng ngân sách (scale spend)."
      ],
      outputDrill: "Nói hoặc viết 3 câu chẩn đoán phễu cho 1 chi nhánh có nhiều data Marketing nhưng chốt thấp: dùng đủ 3 cụm `Lead volume`, `mid-funnel drop-off`, và `average ticket size`. Đọc to với tốc độ đều, nhấn mạnh vào các từ khóa.",
      action: "Lấy báo cáo Phễu 5 bước tuần gần nhất của Khu vực, viết 1 câu tiếng Anh chỉ ra đúng 1 điểm `Funnel Leakage` lớn nhất và 1 câu đề xuất hành động vá lỗ rò đó.",
      questions: [
        q(
          "Câu báo cáo: 'Higher average ticket size fully offset the 10% drop in loan volume.' Điều gì đã xảy ra với tổng giải ngân?",
          [
            "Tổng giải ngân giảm mạnh 10%",
            "Chi phí bán hàng tăng gấp đôi",
            "Giá vé máy bay tăng làm giảm 10% lượng khách",
            "Số lượng hợp đồng giảm 10%, nhưng giá trị bình quân mỗi khoản vay tăng lên đủ để bù đắp hoàn toàn, giữ tổng giải ngân không giảm"
          ],
          3,
          "`Ticket size` = giá trị trung bình mỗi khoản vay/đơn hàng; `fully offset` = bù đắp hoàn toàn."
        ),
        q(
          "Khách hàng để lại số điện thoại rất nhiều, nhân viên gọi được nhưng đến bước hẹn ra PGD thì rụng 70%. Thuật ngữ nào mô tả chính xác nhất hiện tượng này?",
          [
            "Strong bottom-funnel closing",
            "Severe mid-funnel leakage (or drop-off)",
            "Low top-of-funnel volume",
            "Healthy unit economics"
          ],
          1,
          "Rụng ở khâu trung gian giữa lúc đã liên hệ và lúc chốt là điển hình của `mid-funnel leakage / drop-off`."
        ),
        q(
          "Một giám đốc tài chính hỏi: 'How are the unit economics looking for this new marketing channel?' Ông ấy đang hỏi điều gì?",
          [
            "Kênh marketing này có giao diện đẹp không?",
            "Kênh này chạy ở bao nhiêu quốc gia?",
            "Tính trên từng khách hàng/hợp đồng từ kênh này, doanh thu thu về có đủ bù chi phí tìm khách (CAC) và vận hành để có lãi không?",
            "Đội marketing có bao nhiêu nhân sự?"
          ],
          2,
          "`Unit economics` kiểm tra sức khỏe tài chính ở cấp độ từng đơn vị (1 khách hàng / 1 khoản vay) trước khi nhân rộng."
        ),
        q(
          "Cách dịch nào chuẩn Executive nhất cho câu: 'Cần vá lỗ hổng rò rỉ ở bước chăm sóc lại khách hàng chưa nghe máy'?",
          [
            "We need to plug funnel leakage in our no-answer follow-up workflow.",
            "We need to repair the leaking hole in calling back people who didn't hear the phone.",
            "Let's fix the water drop when customers don't pick up.",
            "Please stop losing people at the phone step."
          ],
          0,
          "`Plug funnel leakage` (vá lỗ rò phễu) + `no-answer follow-up workflow` là cách diễn đạt sắc sảo và chuyên nghiệp."
        ),
        q(
          "Nếu chi phí quảng cáo giữ nguyên nhưng tỷ lệ chuyển đổi (CVR) tăng gấp đôi, chỉ số `CAC` (Customer Acquisition Cost) sẽ biến động thế nào?",
          [
            "CAC tăng gấp đôi",
            "CAC giảm đi một nửa (hiệu quả vốn tăng mạnh)",
            "CAC không thay đổi gì",
            "CAC biến mất hoàn toàn"
          ],
          1,
          "Cùng một khoản chi phí mà chốt được gấp đôi số khách -> chi phí để có 1 khách hàng mới (CAC) giảm 50%."
        )
      ]
    },
    {
      day: 9,
      module: "BIZ",
      moduleName: "Chuyên đề 2: Executive English — Tài chính & KPI",
      title: "Lập luận nhân quả sắc gọn (Executive Framing: Correlation, Driver, Bottleneck, Trade-off)",
      summary: "Sự khác biệt giữa nhân viên báo cáo và lãnh đạo điều hành nằm ở 'Executive Framing' — khả năng tách bạch đâu là nguyên nhân gốc (driver), đâu chỉ là trùng hợp (correlation), đâu là cổ chai (bottleneck), và quyết định nào đòi hỏi sự đánh đổi (trade-off).",
      deepDive: [
        "**Chiến thuật 1 — Thay thế từ 'Because' đơn điệu bằng bộ từ nhân quả sắc bén:** Dùng `Driven by` (được thúc đẩy bởi), `Stem from` (bắt nguồn từ — thường dùng cho vấn đề/lỗi), `Attributed to` (quy về nguyên nhân), và `Compound` (làm trầm trọng thêm).",
        "**Chiến thuật 2 — Gọi đúng tên điểm nghẽn và sự đánh đổi:** `Bottleneck` (nút thắt cổ chai đang kìm hãm cả dây chuyền), `Lever` (đòn bẩy tác động lớn nhất), và `Trade-off` (sự đánh đổi bắt buộc — ví dụ nới lỏng duyệt vay để tăng giải ngân sẽ đánh đổi bằng rủi ro DPD tăng).",
        "**Chiến thuật 3 — Cảnh giác bẫy tư duy 'Correlation vs. Causation':** Khi đọc báo cáo hoặc phản biện trong họp, dùng ngay câu kinh điển: 'That looks like correlation, not causation — let's isolate the primary driver.' (Đó mới là tương quan, chưa phải nhân quả — hãy cô lập động lực chính)."
      ],
      realCase: "Họp đánh giá khu vực, có ý kiến cho rằng doanh số giảm do trời mưa. Bạn dùng Executive Framing kéo cả phòng về thực tế: 'Weather is a minor factor, not the root driver. The real bottleneck stems from slow lead response time, and we must avoid a risky trade-off between speed and credit quality.'",
      vocab: [
        { term: "Primary Driver", meaning: "Động lực/nguyên nhân tác động chính yếu nhất", example: "Repeat renewals were the primary driver behind Q2 growth." },
        { term: "Bottleneck", meaning: "Nút thắt cổ chai làm tắc nghẽn toàn bộ tiến độ", example: "Manual credit checks have become our biggest bottleneck." },
        { term: "Trade-off", meaning: "Sự đánh đổi (được cái này phải chấp nhận nhượng cái kia)", example: "There is a clear trade-off between aggressive disbursement and DPD control." },
        { term: "Stem from", meaning: "Bắt nguồn từ (thường dùng phân tích nguyên nhân sự cố)", example: "Most branch delays stem from incomplete customer documentation." }
      ],
      keyTakeaways: [
        "Trong tiếng Anh quản trị, `Driven by` dùng cho cả tăng/giảm, còn `Stem from` cực đắt khi truy vết nguyên nhân vấn đề.",
        "Nói rõ `Trade-off` cho thấy bạn có tư duy chiến lược đa chiều, không nhìn vấn đề một chiều.",
        "Luôn chỉ ra 1 `Bottleneck` lớn nhất và 1 `High-impact lever` (đòn bẩy mạnh nhất) thay vì liệt kê 10 lý do dàn trải."
      ],
      outputDrill: "Viết 3 câu tiếng Anh phân tích 1 vấn đề thực tế ở đơn vị bạn theo đúng mạch: (1) Vấn đề bắt nguồn từ đâu (`stems from`), (2) Đâu là nút thắt cổ chai (`bottleneck`), (3) Đâu là sự đánh đổi cần tránh (`trade-off`).",
      action: "Trước cuộc họp hoặc khi viết báo cáo tuần này, kiểm tra lại phần 'Nguyên nhân' xem có đang dùng quá nhiều từ 'do/vì' chung chung không; thử chuyển 2 ý cốt lõi sang cấu trúc `Primary Driver` và `Bottleneck` bằng tiếng Anh.",
      questions: [
        q(
          "Câu nào thể hiện rõ tư duy 'Executive Framing' nhất khi giải thích việc giải ngân tăng 15%?",
          [
            "The 15% disbursement lift was primarily driven by higher repeat renewals at Top-5 branches.",
            "Disbursement went up 15% because everyone tried very hard.",
            "We got 15% more money because of good luck and good sales.",
            "15% growth happened due to many different reasons."
          ],
          0,
          "Chỉ rõ mức tăng (`15% lift`), dùng cấu trúc nhân quả sắc (`primarily driven by`) và khoanh đúng nguồn (`repeat renewals at Top-5 branches`)."
        ),
        q(
          "Trong câu: 'Pushing volume at all costs creates an unacceptable trade-off on portfolio quality', người nói đang cảnh báo điều gì?",
          [
            "Cần đẩy mạnh doanh số bằng mọi giá để đổi thưởng",
            "Chất lượng danh mục không liên quan gì đến sản lượng",
            "Chạy theo sản lượng bằng mọi giá sẽ tạo ra sự đánh đổi không thể chấp nhận đối với chất lượng danh mục nợ",
            "Nên ngừng cho vay hoàn toàn để giảm chi phí"
          ],
          2,
          "`Trade-off` nhấn mạnh mối quan hệ đánh đổi giữa hai mục tiêu xung đột (sản lượng nóng vs. chất lượng nợ)."
        ),
        q(
          "Từ 'Bottleneck' trong vận hành 14 phòng giao dịch dùng để chỉ điều gì?",
          [
            "Chi nhánh có doanh số cao nhất khu vực",
            "Khâu bị tắc nghẽn nhất làm chậm toàn bộ luồng xử lý hồ sơ dù các khâu khác làm rất nhanh",
            "Chi phí mua nước uống tại phòng giao dịch",
            "Chương trình khuyến mãi cuối tháng"
          ],
          1,
          "Theo thuyết điểm nghẽn, cải thiện mọi khâu khác đều vô nghĩa nếu không giải tỏa đúng `bottleneck`."
        ),
        q(
          "Câu 'Slow follow-up compounded the impact of lower lead quality' mang nghĩa chính xác là gì?",
          [
            "Việc chăm sóc chậm đã giúp bù đắp cho chất lượng data thấp",
            "Tốc độ chăm sóc đã được giải quyết xong",
            "Chất lượng data thấp không ảnh hưởng đến tốc độ chăm sóc",
            "Việc chăm sóc chậm đã làm trầm trọng thêm tác động xấu của chất lượng data đầu vào thấp"
          ],
          3,
          "Động từ `compound` (làm chồng chất/trầm trọng thêm) rất hay dùng khi hai vấn đề xấu cộng hưởng với nhau."
        ),
        q(
          "Khi đồng nghiệp đưa ra hai biểu đồ cùng đi lên và kết luận cái A gây ra cái B, câu phản biện chuyên nghiệp nhất là gì?",
          [
            "You are completely wrong about data.",
            "I don't believe in charts.",
            "Let's be careful — that may be correlation rather than causation. Can we verify the root driver?",
            "Maybe it's true, maybe not, let's skip it."
          ],
          2,
          "`Correlation rather than causation` là cách phản biện vừa lịch sự, vừa thể hiện trình độ tư duy dữ liệu sắc bén."
        )
      ]
    },
    {
      day: 10,
      module: "BIZ",
      moduleName: "Chuyên đề 2: Executive English — Tài chính & KPI",
      title: "Viết Executive Summary 5 dòng (BLUF — kết luận lên đầu) từ bảng KPI thô",
      summary: "Lãnh đạo cấp cao không có thời gian đọc tiểu thuyết trinh thám chờ đến cuối trang mới biết kết luận. Phương pháp BLUF (Bottom Line Up Front) giúp bạn nén cả một bảng KPI 14 chi nhánh thành 5 dòng tiếng Anh sắc lạnh: đọc 15 giây là ra quyết định ngay.",
      deepDive: [
        "**Chiến thuật 1 — Nguyên tắc BLUF (Bottom Line Up Front):** Dòng đầu tiên PHẢI trả lời thẳng 1 câu: Đang Xanh (On track), Vàng (At risk), hay Đỏ (Off track) và con số chốt là bao nhiêu. Không bao giờ mở bài bằng 'Kính gửi anh, sau đây là báo cáo tuần...'.",
        "**Chiến thuật 2 — Khung 5 dòng bất bại (1-2-1-1):** Dòng 1: `Bottom Line` (trạng thái + KPI chính). Dòng 2–3: `Key Drivers & Risks` (1 điểm sáng lớn nhất + 1 rủi ro/điểm nghẽn lớn nhất). Dòng 4: `Action Plan` (ai làm gì, xong khi nào). Dòng 5: `Ask / Support Needed` (cần cấp trên duyệt/gỡ nút thắt gì — nếu không có ghi 'No escalation needed').",
        "**Chiến thuật 3 — Cắt sạch 'mỡ thừa' (Fluff Removal):** Gạch bỏ các cụm rườm rà như `In order to` -> `To`, `Due to the fact that` -> `Because`, `At this point in time` -> `Now`, `We are in the process of reviewing` -> `We are reviewing`."
      ],
      realCase: "Từ bảng Excel 14 PGD dày đặc số liệu, bạn viết Executive Summary 5 dòng gửi Giám đốc Vùng: (1) Area 5.6 is on track at 102% MTD disbursement (+7% WoW). (2) Growth was driven by Top-4 branches hitting 115%+ via renewals. (3) Risk: 3 branches lag below 80% due to mid-funnel drop-off. (4) Action: Daily 15-min pipeline audits on lagging branches through Friday. (5) Ask: Fast-track MKT lead reallocation by tomorrow noon.",
      vocab: [
        { term: "BLUF (Bottom Line Up Front)", meaning: "Đưa kết luận cốt lõi lên ngay dòng đầu tiên", example: "Always use BLUF when emailing senior leadership." },
        { term: "On track / At risk / Off track", meaning: "Đúng tiến độ / Có nguy cơ trượt / Lệch kế hoạch", example: "Disbursement is on track, but DPD0 is currently at risk." },
        { term: "Escalation", meaning: "Báo cáo vượt cấp để nhờ cấp trên can thiệp/gỡ vướng", example: "No escalation needed — the team has a clear recovery plan." },
        { term: "Actionable", meaning: "Có thể hành động ngay được (cụ thể, không chung chung)", example: "Replace vague updates with actionable next steps and owners." }
      ],
      keyTakeaways: [
        "Lãnh đạo bận rộn đọc từ trên xuống và dừng ngay khi nắm đủ ý — nếu bạn giấu kết luận ở cuối, họ sẽ không bao giờ thấy.",
        "Mọi Action Plan không có Owner (người chịu trách nhiệm) và Deadline (hạn chót) đều chỉ là lời hứa suông.",
        "Cắt giảm 30% số chữ mà giữ nguyên 100% thông tin là đỉnh cao của Executive Writing."
      ],
      outputDrill: "Viết đúng 5 dòng Executive Summary bằng tiếng Anh theo khung 1-2-1-1 (BLUF -> Bright spot -> Risk -> Action + Deadline -> Ask) dựa trên tình hình thật tuần này của Khu vực bạn. Tổng độ dài không quá 90 từ.",
      action: "Dùng AI chấm điểm bản Executive Summary 5 dòng bạn vừa viết bằng prompt: 'Grade this Executive Summary out of 10 on BLUF clarity, conciseness, and executive tone. Cut 20% of the words without losing any data.'",
      questions: [
        q(
          "Câu mở đầu email báo cáo nào tuân thủ đúng nguyên tắc BLUF (Bottom Line Up Front)?",
          [
            "Dear Boss, I hope this email finds you well. Today I would like to share some background on our branches.",
            "BLUF: Area 5.6 is at risk of missing June target by 6%, driven by mid-funnel drop-off at 3 branches; recovery plan starts today.",
            "In this report, we will first review the market context, then look at each branch, and finally state our conclusion.",
            "Please see the attached Excel file for our weekly numbers."
          ],
          1,
          "Đưa thẳng trạng thái (`at risk`), định lượng (`6%`), nguyên nhân chính và hành động ngay dòng đầu tiên."
        ),
        q(
          "Cần rút gọn câu rườm rà: 'Due to the fact that we are currently in the process of reviewing the loan files, we will not be able to provide a final decision at this point in time.' Bản nào chuẩn Executive nhất?",
          [
            "Because we are reviewing the files, we cannot decide right now.",
            "At this time, file review prevents final decision making.",
            "Reviewing files is happening so decision is delayed now.",
            "We are reviewing the files and will share the final decision by 5 PM."
          ],
          3,
          "Cắt sạch cụm thừa (`Due to the fact that`, `in the process of`, `at this point in time`) và bổ sung mốc cam kết rõ ràng (`by 5 PM`)."
        ),
        q(
          "Trong báo cáo trạng thái KPI, cụm 'At risk' khác gì với 'Off track'?",
          [
            "'At risk' là vẫn còn cơ hội về đích nhưng đang có dấu hiệu nguy hiểm cần can thiệp ngay; 'Off track' là đã trượt khỏi quỹ đạo mục tiêu",
            "Hai cụm hoàn toàn giống nhau",
            "'At risk' nghĩa là đã hoàn thành xuất sắc",
            "'Off track' nghĩa là chưa bắt đầu làm"
          ],
          0,
          "Phân biệt 3 đèn giao thông: On track (Xanh) — At risk (Vàng, cảnh báo sớm) — Off track (Đỏ, đã lệch chuẩn)."
        ),
        q(
          "Dòng cuối 'Ask: Need regional approval to reallocate 20% of MKT budget by Thursday 12 PM' có tác dụng gì trong Executive Summary?",
          [
            "Kể lể khó khăn cho sếp thông cảm",
            "Hỏi thăm ý kiến chung chung của cả phòng",
            "Nêu rõ yêu cầu quyết định cụ thể cần cấp trên phê duyệt kèm thời hạn để không bị tắc việc",
            "Đẩy trách nhiệm kết quả sang cho cấp trên"
          ],
          2,
          "Một mục `Ask` rõ ràng giúp lãnh đạo biết chính xác họ cần ký/duyệt điều gì và trước mấy giờ."
        ),
        q(
          "Câu kết nào dưới đây mang tính 'Actionable' (hành động được ngay) cao nhất?",
          [
            "Branch Managers of B2 and B5 will audit 100% of aged leads and report recovery numbers by Friday 4 PM.",
            "All branches will try harder to improve sales next week.",
            "We hope conversion rates will get better soon.",
            "Everyone should pay more attention to customer service."
          ],
          0,
          "Có đủ 3 yếu tố: Ai làm (Branch Managers of B2 & B5) + Làm việc gì đo được (audit 100% aged leads) + Hạn chót (Friday 4 PM)."
        )
      ]
    },

    // =========================================================================
    // MODULE 3: COMM — Email, Họp hành & Phản xạ Output (Ngày 11–15)
    // =========================================================================
    {
      day: 11,
      module: "COMM",
      moduleName: "Chuyên đề 3: Email, Họp hành & Phản xạ Output",
      title: "Email ngắn gọn sắc nét: Giao việc, nhắc hạn, báo tin xấu & từ chối lịch sự",
      summary: "Email công việc không phải bài thi văn — nó là công cụ kích hoạt hành động. Bài học này cung cấp 4 mẫu câu 'sát thủ' cho 4 tình huống quản lý hay gặp nhất: giao việc rõ ràng, nhắc hạn không gắt, báo tin xấu có phương án, và từ chối mà vẫn giữ được thiện cảm.",
      deepDive: [
        "**Chiến thuật 1 — Giao việc & Nhắc hạn không gây khó chịu:** Giao việc luôn chốt 3 thứ: `Scope + Owner + Deadline` ('Could you own [X] and share the draft by Wednesday 3 PM?'). Nhắc hạn chuyên nghiệp dùng `Gentle nudge / Quick follow-up`: 'Quick follow-up on [X] — are we still on track for 5 PM today? Let me know if anything is blocking you.'",
        "**Chiến thuật 2 — Báo tin xấu kiểu lãnh đạo (Bad News + Mitigation):** Không bao giờ ném tin xấu trơ trọi rồi bỏ đấy. Công thức: `Heads-up (báo sớm) + Impact (tác động) + Mitigation (cách xử lý) + New ETA (mốc mới)`. Ví dụ: 'Quick heads-up: the data sync will slip by 2 hours due to an API limit. I've switched to batch mode; updated ETA is 4 PM.'",
        "**Chiến thuật 3 — Từ chối lịch sự nhưng giữ vững ranh giới (The Soft No):** Đừng nói 'No, I am too busy'. Dùng cấu trúc `Acknowledge + Trade-off + Alternative`: 'I'd love to support this, but my bandwidth is maxed out on the Q3 plan this week. Could we push this to next Tuesday, or trim the scope to just the top 3 KPIs?'"
      ],
      realCase: "Đối tác yêu cầu thêm gấp một báo cáo phụ vào chiều nay đúng lúc bạn đang chốt số khu vực. Thay vì im lặng hoặc từ chối cộc lốc, bạn gửi email 3 dòng bằng khung `Soft No`: vừa bảo vệ được thời gian cho việc ưu tiên số 1, vừa khiến đối tác nể trọng vì sự chuyên nghiệp.",
      vocab: [
        { term: "Heads-up", meaning: "Thông báo sớm trước để người nhận chủ động chuẩn bị", example: "Quick heads-up: I'll be 10 minutes late to the sync." },
        { term: "Bandwidth", meaning: "Quỹ thời gian và sức chứa công việc hiện tại", example: "I don't have the bandwidth to take on another project this week." },
        { term: "Blocker", meaning: "Vướng mắc đang làm tắc nghẽn tiến độ công việc", example: "Flag any blockers early so we can unblock you before Friday." },
        { term: "ETA (Estimated Time of Arrival)", meaning: "Thời điểm dự kiến hoàn thành/bàn giao", example: "What is your updated ETA for the final reconciliation?" }
      ],
      keyTakeaways: [
        "Tiêu đề email (Subject Line) nên chứa hành động và hạn chót: `[Action Required] Q3 KPI Review — Due Thu 3 PM`.",
        "Hỏi 'Is anything blocking you?' hiệu quả và tạo tâm lý hợp tác hơn nhiều so với 'Why haven't you finished yet?'.",
        "Từ chối kèm 1 phương án thay thế (đổi ngày hoặc thu hẹp phạm vi) luôn được đón nhận tích cực."
      ],
      outputDrill: "Viết 1 email tiếng Anh dài tối đa 4 câu để báo tin xấu sớm (`Heads-up`) cho sếp/đối tác rằng báo cáo tuần sẽ trễ 3 tiếng do lỗi đồng bộ dữ liệu, kèm phương án xử lý và `New ETA` rõ ràng.",
      action: "Lưu 4 mẫu câu (Delegate, Follow-up, Bad News, Soft No) vào ghi chú nhanh (Snippet/Notion) để có thể dùng ngay trong email hoặc Slack/Teams tuần này.",
      questions: [
        q(
          "Nhân viên sắp trễ hạn nộp báo cáo, câu nhắc hạn nào vừa chuyên nghiệp vừa thúc đẩy hành động tốt nhất?",
          [
            "Why didn't you send the report yet? Hurry up!",
            "I am very disappointed that I don't see your email.",
            "Quick follow-up on the branch report — are we still on track for 5 PM today? Let me know if anything is blocking you.",
            "Remember the report, okay?"
          ],
          2,
          "Nhắc thẳng mốc thời gian (`on track for 5 PM`) và mở đường tháo gỡ (`anything blocking you`) là phong cách quản lý hiện đại."
        ),
        q(
          "Trong email công việc, từ 'Bandwidth' trong câu 'My team has zero bandwidth until Friday' có nghĩa là gì?",
          [
            "Đội ngũ đã kín lịch/quá tải công việc, không còn sức chứa để nhận thêm việc mới cho đến thứ Sáu",
            "Đường truyền wifi văn phòng bị đứt đến thứ Sáu",
            "Đội ngũ không biết làm việc đó",
            "Công ty chưa trả tiền mạng"
          ],
          0,
          "Trong môi trường doanh nghiệp quốc tế, `bandwidth` nghĩa bóng là năng lực/quỹ thời gian rảnh để nhận thêm việc."
        ),
        q(
          "Bạn phải từ chối một yêu cầu đột xuất vì đang dồn lực cho mục tiêu quan trọng hơn. Câu trả lời nào thể hiện bản lĩnh quản lý tốt nhất?",
          [
            "No, I cannot do it. Ask someone else.",
            "Okay I will try my best (dù biết chắc không làm kịp).",
            "I am very busy right now, sorry.",
            "I'd like to help, but my bandwidth is fully committed to month-end closing. Can we move this to next Monday, or narrow the scope?"
          ],
          3,
          "Nêu rõ ưu tiên hiện tại + đưa ra 2 lựa chọn thay thế (dời lịch hoặc thu gọn phạm vi) giúp kiểm soát kỳ vọng xuất sắc."
        ),
        q(
          "Cụm từ 'Quick heads-up' ở đầu email báo hiệu điều gì cho người đọc?",
          [
            "Lời chào hỏi xã giao bình thường",
            "Một thông báo sớm về sự thay đổi/rủi ro/cập nhật quan trọng để người nhận chủ động nắm tình hình",
            "Yêu cầu mọi người ngẩng đầu lên nhìn màn hình",
            "Lời cảm ơn sau cuộc họp"
          ],
          1,
          "`Heads-up` là tín hiệu cực tốt của người làm việc chủ động — báo sớm trước khi sự cố bùng phát."
        ),
        q(
          "Tiêu đề email (Subject Line) nào tối ưu nhất khi bạn cần 14 TPGD xác nhận cam kết số trước 17h chiều nay?",
          [
            "Meeting update",
            "Important!!! Read now",
            "Hello team, quick question",
            "[Action Required] Confirm Week-3 KPI Commitment — Due Today 5 PM"
          ],
          3,
          "Tiêu đề có thẻ hành động (`[Action Required]`), nội dung cụ thể và hạn chót (`Due Today 5 PM`) giúp tăng tốc độ phản hồi."
        )
      ]
    },
    {
      day: 12,
      module: "COMM",
      moduleName: "Chuyên đề 3: Email, Họp hành & Phản xạ Output",
      title: "Họp Online & xử lý khi nghe chưa kịp (Clarify, Push Back, Align Next Steps)",
      summary: "Nỗi sợ lớn nhất khi họp tiếng Anh online là nghe không kịp một đoạn rồi im lặng luôn vì ngại. Thực tế, người bản xứ cũng liên tục hỏi lại để làm rõ. Nắm 3 bộ câu 'cứu nguy' (Clarify, Bridge, Align) giúp bạn làm chủ phòng họp thay vì ngồi nghe thụ động.",
      deepDive: [
        "**Chiến thuật 1 — Hỏi lại khi nghe chưa kịp mà vẫn cực kỳ tự tin (Clarify):** Đừng nói 'Sorry, my English is bad, say again'. Dùng 3 mẫu chuẩn bản xứ: 'Could you unpack that last point?' (giải thích sâu hơn ý vừa rồi), 'Just to make sure we're aligned, are you saying [X]?' (nhắc lại theo ý hiểu của mình), hoặc 'The audio cut out for a second — could you repeat the timeline?'",
        "**Chiến thuật 2 — Xin 5 giây để suy nghĩ và cướp nhịp lịch sự (Buy Time & Jump In):** Khi bị hỏi bất ngờ: 'That's a great question — let me take a second to frame my answer.' Khi muốn xen vào một cuộc thảo luận đang sôi nổi: 'May I jump in here with one quick data point?'",
        "**Chiến thuật 3 — Chốt cuộc họp ra việc thật (Align Next Steps):** 2 phút cuối cuộc họp là lúc người lãnh đạo tỏa sáng nhất. Dùng câu chốt: 'Before we wrap up, let's align on next steps: [A] owns [X] by [Date], and [B] owns [Y]. Did I miss anything?'"
      ],
      realCase: "Trong cuộc gọi với đối tác công nghệ nước ngoài, họ nói rất nhanh về lộ trình tích hợp API. Thay vì gật đầu đại rồi sau họp không hiểu gì, bạn ngắt nhẹ: 'Just to make sure we're on the same page — are we prioritizing the data sync in Phase 1 and leaving the dashboard UI for Phase 2?' Cả phòng họp lập tức chậm lại và chốt cực rõ.",
      vocab: [
        { term: "Unpack (a point)", meaning: "Bóc tách, giải thích chi tiết hơn một ý vừa nêu", example: "Could you unpack the assumptions behind that 15% forecast?" },
        { term: "On the same page", meaning: "Hiểu thống nhất cùng một cách, không lệch pha", example: "Let's recap quickly to make sure we're all on the same page." },
        { term: "Take it offline", meaning: "Đưa chủ đề chi tiết ra bàn riêng sau cuộc họp để khỏi loãng", example: "Let's take the technical debugging offline so we stay on schedule." },
        { term: "Wrap up", meaning: "Khép lại, tổng kết cuộc họp", example: "Before we wrap up, let's lock in owners and deadlines." }
      ],
      keyTakeaways: [
        "Đừng bao giờ xin lỗi vì tiếng Anh của mình trong họp — hãy tập trung vào việc làm rõ nội dung (`clarify`) để cả nhóm không hiểu nhầm.",
        "Kỹ thuật 'Paraphrase Check' ('So if I hear you right, ...') vừa giúp bạn kiểm tra mình nghe đúng chưa, vừa cho thấy bạn đang lắng nghe sâu.",
        "Cụm `Let's take this offline` là vũ khí vàng để cắt những tranh luận lạc đề kéo dài cuộc họp."
      ],
      outputDrill: "Thực hành nói to 60 giây (đóng vai người điều phối họp): Mở bằng 1 câu hỏi làm rõ (`Could you unpack...`), tiếp theo 1 câu cắt lạc đề (`Let's take this offline`), và kết bằng 1 câu chốt đầu việc (`Before we wrap up, let's align on next steps...`).",
      action: "Bật Voice Mode của AI, yêu cầu đóng vai 1 đối tác nước ngoài nói nhanh về kế hoạch Q3 trong 3 phút; nhiệm vụ của bạn là ngắt lời lịch sự ít nhất 2 lần bằng `Clarify` và chốt 2 `Next Steps` ở cuối.",
      questions: [
        q(
          "Trong cuộc họp online, đối tác nói quá nhanh một chi tiết quan trọng về ngân sách. Cách phản ứng chuyên nghiệp nhất là gì?",
          [
            "Im lặng gật đầu để khỏi ngại, lát nữa đoán sau",
            "Nói: 'Sorry my English is terrible, speak slowly please.'",
            "Tắt mic và nhắn tin hỏi đồng nghiệp bên cạnh",
            "Nói: 'Just to make sure we're on the same page, could you unpack the budget assumption one more time?'"
          ],
          3,
          "Dùng `on the same page` + `unpack` vừa tự nhiên, vừa thể hiện sự cẩn trọng của người quản lý."
        ),
        q(
          "Hai thành viên đang sa đà tranh luận 10 phút về một lỗi kỹ thuật nhỏ trong cuộc họp chiến lược có 12 người. Bạn nên nói câu nào để kéo cuộc họp về đúng trục?",
          [
            "Stop talking about that right now!",
            "This is an important detail, but let's take it offline so we can stay on track with the main agenda.",
            "I don't care about technical bugs.",
            "Let's cancel the meeting."
          ],
          1,
          "`Take it offline` là cách điều phối họp chuẩn mực quốc tế: tôn trọng vấn đề nhưng giữ kỷ luật thời gian cho cả phòng."
        ),
        q(
          "Bạn đang họp và muốn góp một số liệu quan trọng khi hai người khác đang thảo luận sôi nổi. Câu mở lời nào lịch sự và hiệu quả nhất?",
          [
            "Hey, listen to me!",
            "Wait, you guys are missing something big.",
            "May I jump in here with one quick data point?",
            "Excuse me, I have a long story to share."
          ],
          2,
          "`May I jump in here with one quick data point?` ngắn gọn, báo trước giá trị đóng góp (`quick data point`) nên ai cũng nhường lời ngay."
        ),
        q(
          "Cụm từ 'Before we wrap up' thường được dùng vào thời điểm nào của cuộc họp?",
          [
            "Vài phút cuối cùng để tổng kết quyết định, người phụ trách và hạn chót",
            "Ngay phút đầu tiên để giới thiệu thành viên",
            "Khi kết nối mạng bị ngắt giữa chừng",
            "Khi đang ăn trưa"
          ],
          0,
          "`Wrap up` = khép lại/tổng kết. Đây là thời điểm vàng để khóa `Next Steps`."
        ),
        q(
          "Khi bị hỏi một câu khó cần vài giây sắp xếp ý trong đầu, câu nào giúp bạn 'mua thời gian' mượt mà nhất?",
          [
            "Uhhhh... I don't know... wait...",
            "That's a fair question — let me take a quick second to structure my thoughts.",
            "Ask me tomorrow.",
            "Can you skip me?"
          ],
          1,
          "Khen câu hỏi (`fair/great question`) + xin vài giây sắp xếp ý (`structure my thoughts`) giúp bạn giữ phong thái điềm tĩnh tuyệt đối."
        )
      ]
    },
    {
      day: 13,
      module: "COMM",
      moduleName: "Chuyên đề 3: Email, Họp hành & Phản xạ Output",
      title: "Phản biện & đàm phán mềm dẻo bằng tiếng Anh (Softeners, Trade-offs, Boundaries)",
      summary: "Người Việt khi nói tiếng Anh hay bị hai thái cực: hoặc quá thẳng thừng nghe như ra lệnh ('You are wrong'), hoặc quá nhũn nhặn mất vị thế. Nghệ thuật dùng Softeners (từ làm mềm) kết hợp với lập luận dựa trên dữ liệu giúp bạn phản biện sắc bén mà đối phương vẫn nể phục.",
      deepDive: [
        "**Chiến thuật 1 — Phản biện mà không gây phòng thủ (Push Back with Data):** Thay vì nói 'I disagree' hay 'That won't work', dùng công thức `Validate + Pivot + Data`: 'I see the upside of that approach. My main concern is the impact on DPD0 — based on last quarter's numbers, we saw a 60 bps jump.'",
        "**Chiến thuật 2 — Bộ Softeners giữ thể diện cho cả hai bên:** Dùng `From my perspective` (từ góc nhìn của tôi), `One risk to consider is...` (một rủi ro cần cân nhắc là), `I'd push back slightly on...` (tôi xin phản biện nhẹ ở điểm...), và `Would you be open to...` (bạn có cởi mở với phương án...).",
        "**Chiến thuật 3 — Đàm phán bằng phương trình 'If–Then' (Trade-off Negotiation):** Khi bị ép thêm chỉ tiêu hoặc rút ngắn hạn chót mà không thêm nguồn lực, đặt thẳng bài toán đánh đổi lên bàn: 'We can hit that accelerated timeline **if** we defer Feature B or add two more headcount. Which trade-off do you prefer?'"
      ],
      realCase: "Cấp trên hoặc đối tác đề xuất tăng gấp đôi chỉ tiêu giải ngân trong 2 tuần cuối tháng mà không nới ngân sách Marketing. Bạn phản biện mềm dẻo: 'I'm aligned with the ambition. To hit that stretch target without hurting credit quality, we'd need either extra MKT spend or a temporary shift in approval SLA. How would you like to prioritize?'",
      vocab: [
        { term: "Push back", meaning: "Phản biện, bày tỏ sự không đồng tình có cơ sở", example: "I'd like to push back slightly on the Friday deadline." },
        { term: "Stretch target", meaning: "Mục tiêu thách thức cao hơn mức kế hoạch chuẩn", example: "We can aim for the stretch target if lead volume scales up." },
        { term: "Prioritize", meaning: "Sắp xếp thứ tự ưu tiên (chọn cái gì làm trước)", example: "With limited resources, we have to prioritize high-ROI branches." },
        { term: "Devil's advocate", meaning: "Đóng vai người phản biện để soi lỗ hổng kế hoạch", example: "Let me play devil's advocate: what if roll rate spikes in Week 4?" }
      ],
      keyTakeaways: [
        "Phản biện vào **dữ liệu và rủi ro** (`the numbers / the risk`), tuyệt đối không công kích **con người** (`your idea is bad`).",
        "Câu hỏi 'Which trade-off do you prefer?' (Bạn chọn sự đánh đổi nào?) chuyển quyền quyết định một cách thông minh mà không biến bạn thành người chống đối.",
        "`Play devil's advocate` là câu 'xin phép phản biện' cực hay giúp cả phòng mở lòng nghe ý kiến trái chiều."
      ],
      outputDrill: "Đặt tình huống đối tác muốn bạn ra mắt một tính năng AI mới sớm hơn 1 tuần. Hãy viết hoặc nói 3 câu đàm phán theo cấu trúc: (1) Ghi nhận mục tiêu (`I'm aligned with...`), (2) Nêu 1 rủi ro (`My main concern is...`), (3) Đưa phương trình đánh đổi `If–Then`.",
      action: "Chọn 1 tình huống bạn từng phải từ chối hoặc phản biện gần đây trong công việc, viết lại câu trả lời bằng tiếng Anh sử dụng `Validate + Pivot + Data` để luyện phản xạ mềm dẻo.",
      questions: [
        q(
          "Bạn thấy một đề xuất cắt giảm bước thẩm định để giải ngân nhanh hơn tiềm ẩn rủi ro nợ xấu rất lớn. Câu phản biện nào sắc bén mà không gây căng thẳng?",
          [
            "I see the speed upside, but my main concern is asset quality — skipping that check could push DPD30+ up significantly.",
            "That is a terrible idea and will destroy our portfolio.",
            "No, I don't agree with you at all.",
            "Whatever you say, I will follow."
          ],
          0,
          "Ghi nhận mặt tích cực (`speed upside`) rồi chuyển hướng sang rủi ro dữ liệu (`asset quality / DPD30+`) là kỹ năng phản biện bậc cao."
        ),
        q(
          "Sếp yêu cầu bạn vừa hoàn thành dự án A gấp trong tuần này, vừa nhận thêm dự án B ngay lập tức. Câu đàm phán `Trade-off` nào chuyên nghiệp nhất?",
          [
            "I can't do both, pick one yourself.",
            "Yes boss, I'll work 18 hours a day (rồi làm hỏng cả hai).",
            "I'm happy to take on Project B. To keep quality high, we'll need to either push Project A to Tuesday or assign extra support — which trade-off works best for you?",
            "Project B is not my job."
          ],
          2,
          "Thể hiện thái độ sẵn sàng (`happy to take on`), nhưng đặt rõ bài toán nguồn lực/thời gian để cấp trên chọn ưu tiên."
        ),
        q(
          "Khi một quản lý nói: 'Let me play devil's advocate for a minute...', anh ấy chuẩn bị làm gì?",
          [
            "Khen ngợi kế hoạch là hoàn hảo không tì vết",
            "Chủ động đóng vai người phản biện để tìm ra các điểm yếu/rủi ro tiềm ẩn của kế hoạch trước khi triển khai",
            "Tuyên bố dừng cuộc họp vì bất đồng quan điểm",
            "Kể một câu chuyện vui để giải lao"
          ],
          1,
          "`Play devil's advocate` là kỹ thuật phản biện xây dựng giúp đội nhóm nhìn thấy điểm mù mà không ai cảm thấy bị công kích cá nhân."
        ),
        q(
          "Cụm từ 'Would you be open to...' được dùng trong đàm phán với mục đích gì?",
          [
            "Hỏi xem văn phòng đối tác có đang mở cửa không",
            "Kết thúc hợp đồng hợp tác",
            "Yêu cầu đối tác phải đồng ý ngay lập tức",
            "Đề xuất một phương án thay thế một cách mềm dẻo, gợi mở để giảm tâm lý phòng thủ của đối phương"
          ],
          3,
          "`Would you be open to [alternative]?` là một trong những Softeners hiệu quả nhất trong đàm phán tiếng Anh."
        ),
        q(
          "Trong câu: 'I'd push back slightly on the Q4 stretch target unless we increase lead supply', người nói đang truyền tải điều gì?",
          [
            "Họ đồng ý hoàn toàn với mục tiêu Q4 không cần điều kiện gì",
            "Họ muốn lùi lịch họp sang quý 4 năm sau",
            "Họ phản biện nhẹ đối với mục tiêu thách thức Q4 trừ phi được bổ sung thêm nguồn khách hàng (lead)",
            "Họ đề xuất giảm nguồn lead xuống"
          ],
          2,
          "`Push back on X unless Y` = phản biện/không nhận mục tiêu X nếu thiếu điều kiện Y."
        )
      ]
    },
    {
      day: 14,
      module: "COMM",
      moduleName: "Chuyên đề 3: Email, Họp hành & Phản xạ Output",
      title: "Luyện Speaking 60 giây & nối âm (Connected Speech) mỗi ngày cùng Voice AI",
      summary: "Người Việt thường nói tiếng Anh bị 'rời từng chữ như robot' và thiếu âm đuôi (ending sounds) khiến người nghe khó hiểu dù bạn biết rất nhiều từ. Chỉ cần nắm 3 quy tắc cốt lõi — Ending Sounds, Word Stress và Connected Speech — giọng nói của bạn sẽ tự nhiên và có lực hơn hẳn.",
      deepDive: [
        "**Chiến thuật 1 — Cứu sống 3 âm đuôi 'sinh tử' (Ending Sounds):** Bỏ âm cuối làm đổi hoàn toàn nghĩa (`plan` vs `plant`, `rate` vs `raise`, `five` vs `file`). Tập trung bật rõ 3 nhóm đuôi quan trọng nhất: `/s - z/` (số nhiều/chia động từ), `/t - d/` (quá khứ: `worked`, `improved`), và `/k - p/` (`book`, `drop`).",
        "**Chiến thuật 2 — Trọng âm câu (Sentence Stress) quan trọng hơn phát âm chuẩn Anh-Anh:** Tiếng Anh là ngôn ngữ theo nhịp điệu. Nhấn mạnh và kéo dài nhẹ các **từ mang nghĩa** (Con số, Động từ, Danh từ chính: `DISBURSEMENT grew TWELVE percent`) và lướt nhanh các **từ chức năng** (`the`, `of`, `to`, `in`, `for`).",
        "**Chiến thuật 3 — Nối âm tự nhiên (Connected Speech) & Shadowing 60 giây:** Khi một từ kết thúc bằng phụ âm gặp từ sau bắt đầu bằng nguyên âm, nối chúng lại: `check_it_out`, `wrap_up`, `on_track_at_eighty`, `step_in`. Mỗi ngày bật Voice AI đọc 1 đoạn 4 câu Executive Summary, bạn nhại lại đúng nhịp điệu (Shadowing) 3 lần."
      ],
      realCase: "Bạn cần trình bày 60 giây về kết quả tháng bằng tiếng Anh. Thay vì đọc đều đều từng chữ một với tốc độ nhanh dễ vấp, bạn chậm lại 15%, ngắt nghỉ đúng sau từng cụm nghĩa (pausing), nhấn mạnh vào các con số KPI và bật rõ âm đuôi — người nghe cảm nhận ngay phong thái đĩnh đạc của một lãnh đạo.",
      vocab: [
        { term: "Connected Speech", meaning: "Hiện tượng nối âm, lướt âm tự nhiên khi nói liền mạch", example: "Connected speech is why 'wrap up' sounds like 'wra-pup'." },
        { term: "Shadowing", meaning: "Kỹ thuật nhại theo giọng chuẩn cùng lúc để luyện nhịp và ngữ điệu", example: "Do 5 minutes of shadowing every morning to build speaking rhythm." },
        { term: "Sentence Stress", meaning: "Nhấn trọng âm vào các từ khóa mang thông tin chính trong câu", example: "Good sentence stress makes your KPI update instantly clear." },
        { term: "Pacing & Pausing", meaning: "Tốc độ nói và điểm ngắt nghỉ có chủ đích", example: "Slow down your pacing and pause before key numbers for impact." }
      ],
      keyTakeaways: [
        "Nói **chậm hơn 15% + ngắt nghỉ đúng chỗ** luôn nghe quyền lực và dễ hiểu hơn nói nhanh mà nuốt âm đuôi.",
        "Không cần cố giả giọng Anh hay Mỹ — mục tiêu của Executive Speaking là `Clarity` (rõ ràng) và `Authority` (có trọng lượng).",
        "Ghi âm 60 giây và nghe lại chính giọng mình 1 lần/tuần giúp sửa lỗi nhanh hơn đọc sách 1 tháng."
      ],
      outputDrill: "Ghi âm 60 giây (hoặc nói với Voice AI) đoạn sau, chú ý bật rõ âm cuối ở các từ in hoa và nối âm dấu gạch dưới: 'Quick UPDATE: our NET BOOK grew_EIGHT percent this MONTH. Conversion_is_ON TRACK, and_we PLANNED_a_NEW audit_for FRIDAY. Let's WRAP_UP_and_ALIGN on NEXT STEPS.'",
      action: "Mở chế độ thoại (Voice Mode) của ChatGPT/Gemini trong 5 phút với prompt: 'Act as an executive speaking coach. I will give a 60-second KPI update. Give me feedback ONLY on pacing, ending sounds, and 1 sentence I can make punchier.'",
      questions: [
        q(
          "Tại sao một người thuộc nhiều từ vựng tiếng Anh nhưng khi nói vẫn khiến đối tác nước ngoài khó hiểu?",
          [
            "Vì họ chưa nói giọng Anh-Anh cổ điển",
            "Vì hay nuốt âm đuôi (ending sounds), nói đều đều không có trọng âm câu (sentence stress) và không ngắt nghỉ theo cụm nghĩa",
            "Vì họ nói quá chậm và quá rõ ràng",
            "Vì họ không dùng nhiều thành ngữ văn học"
          ],
          1,
          "Clarity trong giao tiếp quốc tế phụ thuộc mạnh nhất vào âm đuôi, trọng âm từ/câu và nhịp ngắt nghỉ — không phải việc giả giọng bản xứ."
        ),
        q(
          "Trong câu: 'Our NET BOOK GREW TWELVE percent LAST MONTH', tại sao các từ viết hoa lại cần được nhấn mạnh hơn các từ 'our', 'this/last'?",
          [
            "Vì đó là các từ dài nhất trong câu",
            "Để kéo dài thời gian phát biểu",
            "Vì quy tắc viết hoa đầu dòng",
            "Vì đó là các từ mang thông tin cốt lõi (Content Words), giúp người nghe bắt trọn ý chính ngay cả khi đường truyền họp bị nhiễu"
          ],
          3,
          "Tiếng Anh nhấn vào Content Words (danh từ, động từ chính, con số, tính từ) và lướt nhẹ Function Words (giới từ, mạo từ)."
        ),
        q(
          "Hiện tượng 'Connected Speech' xảy ra ở cụm từ nào dưới đây khi người bản xứ nói tự nhiên?",
          [
            "Wrap up -> nghe liền mạch như 'wra-pup'; check it out -> 'che-ki-tout'",
            "Đọc tách rời từng từ có khoảng nghỉ 1 giây giữa mỗi chữ",
            "Bỏ qua toàn bộ nguyên âm trong câu",
            "Chỉ đọc từ đầu tiên và từ cuối cùng của câu"
          ],
          0,
          "Phụ âm cuối của từ trước nối sang nguyên âm đầu của từ sau là quy luật cơ bản nhất của Connected Speech — hiểu điều này giúp bạn tăng đột biến cả kỹ năng Nghe lẫn Nói."
        ),
        q(
          "Kỹ thuật 'Pacing & Pausing' (nhịp độ và ngắt nghỉ) giúp ích gì nhất khi bạn báo cáo con số quan trọng?",
          [
            "Làm người nghe buồn ngủ",
            "Giúp che giấu việc không thuộc số liệu",
            "Ngắt nhẹ 0.5 giây trước con số/kết luận chính giúp tạo điểm nhấn quyền lực và cho bạn thời gian lấy hơi, không bị vấp",
            "Làm giảm độ chính xác của phát âm"
          ],
          2,
          "Im lặng có chủ đích (strategic pause) là dấu hiệu của sự tự tin ở cấp quản lý."
        ),
        q(
          "Cách luyện Speaking với Voice AI nào hiệu quả nhất trong quỹ thời gian 5 phút/ngày?",
          [
            "Tự trình bày bản cập nhật công việc 60 giây, nhờ AI sửa đúng 2 lỗi phát âm/diễn đạt lớn nhất rồi nói lại ngay 1 lần nữa cho mượt",
            "Yêu cầu AI đọc một bài báo dài 10 phút rồi ngồi nghe thụ động",
            "Nhờ AI liệt kê bảng phiên âm quốc tế IPA của 100 từ ngẫu nhiên",
            "Chỉ nhắn tin chữ chứ không bấm nút thu âm giọng nói"
          ],
          0,
          "Vòng lặp Output -> Feedback hẹp (chỉ 1-2 điểm) -> Re-speak ngay lập tức giúp não ghi đè thói quen phát âm sai cực nhanh."
        )
      ]
    },
    {
      day: 15,
      module: "COMM",
      moduleName: "Chuyên đề 3: Email, Họp hành & Phản xạ Output",
      title: "Đóng gói Personal English OS: Duy trì 15 phút/ngày bằng input thật & SRS suốt 90 ngày",
      summary: "Hoàn thành 15 ngày mới là khởi động động cơ — duy trì được 90 ngày không cần ý chí mới là thứ thay đổi đẳng cấp. Ngày cuối cùng giúp bạn đóng gói 'Personal English OS': hệ thống tự vận hành 15 phút/ngày kết hợp nguồn Input thật, lặp lại ngắt quãng (SRS) và kiểm toán tiến độ hàng tuần.",
      deepDive: [
        "**Chiến thuật 1 — Thay thế môi trường (Environment Swap), không thêm giờ học:** Chuyển giao diện AI, trình duyệt, GitHub, Power BI và ghi chú kỹ thuật sang tiếng Anh. Mỗi ngày bạn đã có sẵn 10 phút 'Input miễn phí' ngay trong lúc làm việc mà không tốn thêm một phút nào ngoài giờ.",
        "**Chiến thuật 2 — Sổ tay cụm từ thực chiến + SRS (Spaced Repetition):** Đừng ghi 500 từ vào sổ rồi đóng bụi. Chỉ lưu tối đa **3 cụm từ/ngày** bạn thực sự muốn dùng (như `contain roll rate`, `plug funnel leakage`, `take it offline`). Cuối mỗi tuần, dán 15 cụm từ của tuần vào AI để AI tạo 1 bài kiểm tra tình huống 3 phút giúp bạn ôn theo chu kỳ 1–3–7–21 ngày (SRS).",
        "**Chiến thuật 3 — Thước đo năng lực 90 ngày (Output-Based Milestones):** Đừng đo bằng 'học được bao nhiêu bài'. Đo bằng 3 cột mốc thật: Ngày 30 — đọc hiểu Changelog/API Docs không cần Google Translate; Ngày 60 — tự viết Executive Summary 5 dòng trong 5 phút; Ngày 90 — tự tin thuyết trình/phản biện 3 phút với Voice AI không cần kịch bản."
      ],
      realCase: "Sau 90 ngày chạy Personal English OS (mỗi sáng 15 phút trước khi vào họp khu vực: 5 phút đọc 1 tin AI/Tech, 5 phút nói 60s cập nhật KPI với Voice AI, 5 phút ôn 3 cụm từ cũ), bạn không còn thấy tiếng Anh là rào cản — nó trở thành 'vũ khí thứ hai' giúp bạn tiếp cận tri thức AI và quản trị quốc tế sớm hơn thị trường 1–2 năm.",
      vocab: [
        { term: "Spaced Repetition (SRS)", meaning: "Ôn tập ngắt quãng theo chu kỳ tối ưu trí nhớ dài hạn", example: "Use spaced repetition to lock high-value phrases into long-term memory." },
        { term: "Compounding", meaning: "Hiệu ứng lãi kép (tích lũy nhỏ mỗi ngày tạo bứt phá lớn)", example: "Fifteen minutes a day creates massive compounding over 90 days." },
        { term: "Sustainable Habit", meaning: "Thói quen bền vững, duy trì được cả những ngày bận rộn nhất", example: "Build a sustainable habit instead of burning out in week one." },
        { term: "Milestone", meaning: "Cột mốc đo lường tiến độ rõ ràng", example: "Our Day-30 milestone is reading API docs without full-page translation." }
      ],
      keyTakeaways: [
        "Kỷ luật đến từ hệ thống ít lực cản (`low-friction system`), không đến từ cảm hứng nhất thời.",
        "Quy tắc 'Không bao giờ bỏ 2 ngày liên tiếp' (Never miss twice): ngày quá bận chỉ cần làm bản rút gọn 3 phút (đọc 1 đoạn + nói 3 câu).",
        "Gắn tiếng Anh trực tiếp vào 2 mục tiêu sống còn của bạn: Quản trị Khu vực (KPI) và Xây hệ thống AI."
      ],
      outputDrill: "Nói to 60 giây bản tuyên ngôn vận hành 90 ngày của chính bạn (bằng tiếng Anh): nêu khung giờ cố định 15 phút/ngày, nguồn Input thật bạn chọn, và cột mốc Ngày 30 / Ngày 60 / Ngày 90 bạn cam kết đạt được.",
      action: "Cài 1 lịch nhắc cố định 15 phút mỗi sáng (từ Thứ 2 đến Thứ 6) mang tên 'English OS — 5/5/5' và tạo 1 file ghi chú 'My Top Executive & AI Phrases' để bắt đầu tích lũy tối đa 3 cụm từ/ngày từ ngày mai.",
      questions: [
        q(
          "Nguyên lý cốt lõi của 'Environment Swap' trong Personal English OS là gì?",
          [
            "Phải xin nghỉ việc 6 tháng để sang nước ngoài sống",
            "Xóa hết sách tiếng Việt trong nhà",
            "Chuyển sẵn các công cụ làm việc hàng ngày (AI, docs, dashboard, note) sang tiếng Anh để tạo Input tự nhiên mà không cần thêm quỹ thời gian mới",
            "Chỉ xem phim Hollywood 3 tiếng mỗi tối"
          ],
          2,
          "Environment Swap biến chính thời gian làm việc thành thời gian tiếp xúc tiếng Anh tự nhiên với lực cản bằng 0."
        ),
        q(
          "Tại sao kỹ thuật SRS (Spaced Repetition System) khuyên bạn ôn lại cụm từ theo chu kỳ 1–3–7–21 ngày thay vì chép đi chép lại 50 lần trong 1 buổi?",
          [
            "Vì não chỉ chuyển thông tin sang trí nhớ dài hạn khi bạn truy xuất lại nó ngay trước thời điểm sắp quên",
            "Vì viết 50 lần tốn mực",
            "Vì SRS chỉ áp dụng được cho máy tính",
            "Vì chép nhiều làm hỏng ngữ pháp"
          ],
          0,
          "Lặp lại ngắt quãng đánh đúng đường cong quên lãng (Forgetting Curve), giúp nhớ bền mà tốn ít thời gian nhất."
        ),
        q(
          "Vào một ngày cuối tháng siêu bận rộn họp từ sáng đến tối, cách áp dụng quy tắc 'Never miss twice' đúng nhất cho chuỗi 15 phút/ngày là gì?",
          [
            "Bỏ luôn cả tuần cho đỡ áp lực, đầu tháng sau học lại từ đầu",
            "Cảm thấy tội lỗi và xóa ứng dụng học tiếng Anh",
            "Thức đến 2 giờ sáng học bù 2 tiếng",
            "Chạy phiên bản tối thiểu 3 phút (đọc 1 đoạn changelog hoặc nói 3 câu tóm tắt KPI với Voice AI) để giữ mạch thói quen không bị đứt"
          ],
          3,
          "Bản tối thiểu (Minimum Viable Habit — 3 phút) giúp bảo vệ tính liên tục và hiệu ứng lãi kép (`compounding`)."
        ),
        q(
          "Thước đo nào phản ánh đúng nhất hiệu quả của khóa Tiếng Anh Thực Chiến sau 90 ngày?",
          [
            "Thuộc lòng 200 quy tắc chia thì ngữ pháp hàn lâm",
            "Đọc hiểu trực tiếp API Docs/KPI report không cần dịch cả trang, viết Executive Summary 5 dòng trong 5 phút và phản xạ nói 60s mượt mà",
            "Tải về máy tính 50 file PDF từ vựng",
            "Mua thêm 5 khóa học tiếng Anh mới"
          ],
          1,
          "Mục tiêu tối thượng là năng lực Output gắn trực tiếp với hiệu suất công việc Quản lý & AI Builder."
        ),
        q(
          "Câu kết tiếng Anh nào diễn đạt trọn vẹn tinh thần duy trì hệ thống 90 ngày của bạn?",
          [
            "I will try to study English whenever I have free time.",
            "I finished 15 days so I don't need to practice anymore.",
            "English is very hard so I need to learn slowly forever.",
            "Consistency beats intensity: 15 minutes of real-world input and output every day compounds into executive fluency."
          ],
          3,
          "`Consistency beats intensity` (Đều đặn thắng cường độ) + `compounds into executive fluency` là triết lý chuẩn mực của người xây hệ thống."
        )
      ]
    }
  ];

  window.COURSES.push({
    id: "exec-english-15",
    icon: "🌐",
    accent: "#f59e0b",
    accentSoft: "rgba(245, 158, 11, 0.14)",
    badge: "15 Ngày • Executive & Tech",
    title: "Tiếng Anh Thực Chiến: Quản Lý & AI",
    subtitle: "Đọc docs AI/API, phân tích KPI tài chính bằng tiếng Anh & phản xạ nói/viết 15 phút/ngày",
    modules: [
      { id: "TECH", label: "Chuyên đề 1: Tech, AI & Debug (1–5)", short: "Tech & AI" },
      { id: "BIZ", label: "Chuyên đề 2: Tài chính & KPI (6–10)", short: "Biz & KPI" },
      { id: "COMM", label: "Chuyên đề 3: Email, Họp & Speaking (11–15)", short: "Giao tiếp" }
    ],
    lessons: lessons
  });
})();
