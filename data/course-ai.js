window.COURSES = window.COURSES || [];
(function() {
  function q(text, opts, ans, explain) {
    return { text, opts, ans, explain };
  }
  const lessons = [
      // MÔN 1: AI GOVERNANCE & ORCHESTRATION (Ngày 1 - 10)
      {
        day: 1, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Phân loại 3 tầng dữ liệu an toàn",
        summary: "Mọi dữ liệu đưa vào AI phải tách thành 3 tầng: Xanh (cấu trúc bảng, logic mẫu, dummy data), Vàng (KPI tổng hợp đã ẩn danh), Đỏ (SĐT, CCCD, hồ sơ vay, API key, token Telegram/GitHub). Tầng Đỏ cấm tuyệt đối dán trực tiếp vào chat AI.",
        action: "Rà soát lại 1 file script hoặc prompt gần nhất, tách toàn bộ token/key vào biến môi trường.",
        questions: [
          q("Thông tin nào thuộc Tầng Đỏ (cấm đưa trực tiếp vào khung chat AI)?", ["Tên cột bảng KPI mẫu", "API Key, Token Telegram và SĐT khách hàng", "% hoàn thành KPI của cả vùng (ẩn tên khách)", "Cấu trúc JSON trả về giả lập"], 1, "Token/API Key và thông tin định danh cá nhân (PII) luôn thuộc Tầng Đỏ."),
          q("Khi muốn AI tối ưu logic công thức Google Sheets nhưng bảng thật chứa tên khách hàng, nên làm gì?", ["Dán nguyên bảng thật cho nhanh", "Che tên bằng cách đổi màu chữ trắng", "Xuất cấu trúc cột kèm 3-5 dòng dữ liệu giả (dummy data)", "Chỉ nói miệng không cần cấu trúc"], 2, "Dùng dữ liệu giả giữ nguyên cấu trúc giúp AI hiểu đúng bài toán mà không lộ dữ liệu thật."),
          q("Số liệu '% giải ngân đạt 85% theo PGD' (không kèm hồ sơ cá nhân) thuộc tầng nào?", ["Tầng Xanh", "Tầng Vàng", "Tầng Đỏ", "Không thuộc tầng nào"], 1, "Số liệu nội bộ tổng hợp đã ẩn danh thuộc Tầng Vàng, chỉ dùng trong môi trường kiểm soát."),
          q("Cách lưu trữ Telegram Bot Token an toàn nhất trong Google Apps Script là gì?", ["Ghi thẳng vào đầu file code.gs", "Lưu trong PropertiesService (Script Properties)", "Để ở ô A1 của Google Sheet", "Đặt tên biến khác đi"], 1, "PropertiesService tách biệt bí mật khỏi mã nguồn và tránh lộ khi chia sẻ file/GitHub."),
          q("Nguyên tắc cốt lõi khi giao việc cho nhiều AI khác nhau là gì?", ["AI nào rẻ nhất thì đưa hết dữ liệu cho nó", "Chỉ cung cấp ngữ cảnh và dữ liệu tối thiểu cần thiết để giải quyết bài toán", "Gửi kèm toàn bộ file Excel công ty để AI tự lọc", "Không cần phân loại nếu chỉ dùng để hỏi đáp"], 1, "Nguyên tắc tối thiểu hóa dữ liệu (Data Minimization) giúp giảm rủi ro rò rỉ.")
        ]
      },
      {
        day: 2, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Viết Spec rõ ràng trước khi bảo AI code",
        summary: "AI làm sai phần lớn do đề bài mơ hồ. Một Spec gọn gồm 4 phần: Mục tiêu (Input -> Output), Ràng buộc môi trường (giới hạn 6 phút của Apps Script, mạng chập chờn), Định dạng dữ liệu bẩn có thể gặp, và Cách báo lỗi.",
        action: "Áp dụng khung Spec 4 phần cho yêu cầu tự động hóa tiếp theo của ông.",
        questions: [
          q("Yếu tố nào quan trọng nhất cần nêu rõ trong Spec khi viết script Google Apps Script?", ["Màu sắc giao diện đẹp", "Giới hạn thời gian chạy (timeout) và xử lý dữ liệu đầu vào bẩn", "Tên laptop đang dùng", "Yêu cầu AI viết comment tiếng Anh"], 1, "Apps Script có giới hạn 6 phút/lần chạy và rất dễ lỗi nếu ô Sheet bị trống/sai định dạng."),
          q("Tại sao câu lệnh 'Làm cho tôi bot quản lý KPI' thường cho ra sản phẩm khó dùng?", ["Vì AI không biết KPI là gì", "Vì thiếu Input, Output cụ thể và các trường hợp ngoại lệ", "Vì chưa trả phí bản cao nhất", "Vì câu lệnh quá dài"], 1, "Đề bài chung chung khiến AI phải tự đoán kiến trúc theo hướng lý thuyết."),
          q("Trong Spec, 'dữ liệu bẩn' thường ám chỉ điều gì ở file nhập tay của nhân viên?", ["File có nhiều trang tính", "Ô trống, dư khoảng trắng, sai định dạng ngày hoặc viết hoa/thường lẫn lộn", "File nặng quá 1MB", "File dùng font Arial"], 1, "Chuẩn hóa đầu vào (trim, lowercase, check null) là điều phải ghi rõ từ đầu."),
          q("Khi yêu cầu AI tạo chức năng gửi báo cáo định kỳ, nên ghi rõ đầu ra (Output) là gì?", ["Gửi sao cũng được miễn có số", "Mẫu tin nhắn chuẩn (từng dòng, đơn vị tính) và nơi nhận (Chat ID/nhóm)", "Chỉ cần AI tự chọn", "Xuất ra file PDF nặng"], 1, "Mô tả rõ template đầu ra giúp AI viết code format đúng 1 lần ăn ngay."),
          q("Lợi ích lớn nhất của việc viết Spec 4 phần trước khi code?", ["Trông chuyên nghiệp hơn", "Giảm số lần sửa đi sửa lại và tránh AI bịa thêm tính năng thừa", "Không cần test code nữa", "Code sẽ chạy nhanh gấp 10 lần tự động"], 1, "Spec chặt giúp AI đi thẳng vào vấn đề, hạn chế over-engineering.")
        ]
      },
      {
        day: 3, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Kỹ thuật Audit Prompt (AI B soi lỗi AI A)",
        summary: "Không hỏi chung chung 'code này có ổn không?'. Hãy ép AI B đóng vai System Architect khắt khe soi đúng 4 điểm: Single Point of Failure (điểm gãy), Timeout/Rate Limit, Error Handling, và cách sửa gọn nhất.",
        action: "Lấy 1 đoạn script đang chạy thật, dán vào AI khác với khung Audit Prompt 4 điểm.",
        questions: [
          q("Cụm từ 'Single Point of Failure' (Điểm gãy đơn lẻ) chỉ điều gì?", ["Một dòng code thừa dấu chấm phẩy", "Một mắt xích mà nếu nó lỗi thì cả hệ thống dừng hẳn", "Mật khẩu quá ngắn", "Giao diện xấu"], 1, "Xác định điểm gãy giúp ưu tiên đặt cơ chế dự phòng đúng chỗ."),
          q("Tại sao nên cấm AI khen ngợi khi chạy Audit Prompt?", ["Vì AI không biết khen", "Để nó tập trung tối đa vào việc vạch lỗi thực tế thay vì nói xã giao", "Vì tốn pin máy tính", "Không nên cấm"], 1, "Yêu cầu khách quan, không nịnh nọt giúp chất lượng phản biện tăng rõ rệt."),
          q("Dấu hiệu nào cho thấy hệ thống đang bị 'chết âm thầm' (Silent Failure)?", ["Telegram bắn cảnh báo đỏ liên tục", "Hôm nay không có báo cáo KPI gửi về và cũng không có thông báo lỗi nào", "Màn hình laptop bị đen", "Nhân viên phản hồi số đúng"], 1, "Chết âm thầm cực nguy hiểm vì quản lý không biết hệ thống đã dừng."),
          q("Khi dữ liệu tăng gấp 3 lần, rủi ro nào hay xuất hiện nhất trong Apps Script?", ["Sai màu sắc bảng", "Vượt quá giới hạn thời gian chạy (Timeout) hoặc Rate Limit API", "Google tự xóa file", "Không có rủi ro nào"], 1, "Vòng lặp gọi API hoặc đọc/ghi từng ô riêng lẻ sẽ nghẽn rất nhanh khi dữ liệu phình to."),
          q("Yêu cầu 'chỉ đưa ra phương án sửa ít xáo trộn cấu trúc hiện tại nhất' nhằm mục đích gì?", ["Tránh AI đập đi xây lại toàn bộ gây phát sinh thêm lỗi mới", "Để code ngắn hơn", "Để AI trả lời nhanh hơn", "Không có tác dụng"], 0, "Sửa tối thiểu đúng điểm gãy giúp hệ thống ổn định và dễ kiểm soát.")
        ]
      },
      {
        day: 4, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Kiến trúc chịu lỗi: Logging & Retry",
        summary: "Mạng chập chờn và API bên thứ ba lỗi tạm thời là chuyện bình thường. Hệ thống bền vững cần 2 lớp bảo vệ: Retry (tự thử lại 2-3 lần cách nhau vài giây) và Try-Catch kèm gửi log lỗi về Telegram riêng của quản trị viên.",
        action: "Bổ sung khối try-catch gửi thông báo lỗi về Telegram cá nhân cho các script chạy ngầm.",
        questions: [
          q("Khi gọi API Telegram hoặc scraper gặp lỗi mạng tạm thời, cơ chế nào giúp hệ thống tự phục hồi?", ["Xóa luôn script", "Retry (thử lại sau vài giây chờ)", "Đổi tên file", "Gửi email cho khách hàng"], 1, "Nhiều lỗi mạng chỉ kéo dài vài giây; Retry xử lý triệt để tình huống này."),
          q("Thông báo lỗi (error log) gửi về Telegram quản trị nên chứa tối thiểu thông tin gì?", ["Chỉ chữ 'Lỗi rồi'", "Tên hàm bị lỗi, thời điểm và nguyên nhân lỗi (e.message)", "Toàn bộ mã nguồn file", "Mật khẩu tài khoản"], 1, "Có tên hàm + e.message giúp ông biết ngay lỗi ở tầng nào để xử lý trong 30 giây."),
          q("Nên gửi log lỗi kỹ thuật vào đâu?", ["Nhóm chung toàn bộ nhân viên PGD", "Kênh/chat Telegram riêng của người quản trị hệ thống", "Gửi qua SMS cho khách hàng", "Không cần gửi đâu cả"], 1, "Nhân viên không cần thấy lỗi kỹ thuật; chỉ quản trị viên cần nhận để sửa sớm."),
          q("Cơ chế Exponential Backoff trong Retry nghĩa là gì?", ["Thử lại liên tục không nghỉ", "Tăng dần thời gian chờ sau mỗi lần thử lại thất bại (vd: 2s -> 4s -> 8s)", "Chỉ thử 1 lần duy nhất", "Tắt nguồn máy"], 1, "Tránh spam API khi máy chủ bên kia đang quá tải."),
          q("Khối lệnh try { ... } catch (err) { ... } giúp giải quyết vấn đề gì?", ["Tăng tốc độ mạng", "Bắt gọn lỗi để xử lý/báo động thay vì để script sập đột ngột", "Mã hóa dữ liệu", "Tự động sửa code"], 1, "Try-catch là lớp bảo hiểm cơ bản nhất cho mọi luồng tự động hóa.")
        ]
      },
      {
        day: 5, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Function Calling: Read-Only vs Write Action",
        summary: "Khi xây AI Agent biết tự gọi tool, hãy tách rõ tool 'Đọc' (tra cứu số KPI, xem tiến độ) cho AI tự do gọi, và tool 'Ghi/Hành động mạnh' (xóa dữ liệu, chốt số, gửi tin hàng loạt) bắt buộc có bước con người duyệt (Human-in-the-loop).",
        action: "Liệt kê tất cả các hàm trong bot của ông và gắn nhãn [READ] hoặc [WRITE].",
        questions: [
          q("Hàm nào dưới đây an toàn nhất để AI Agent tự động gọi mà không cần hỏi duyệt lại?", ["Xóa toàn bộ bảng dữ liệu tháng trước", "Lấy % hoàn thành KPI hôm nay của PGD Phù Mỹ", "Gửi thông báo nhắc nhở toàn vùng trên nhóm chung", "Chốt số lương cuối tháng"], 1, "Hàm Read-only không làm thay đổi trạng thái hệ thống nên an toàn."),
          q("'Human-in-the-loop' nghĩa là gì trong tự động hóa?", ["Thuê thêm người nhập liệu tay", "Bắt buộc có bước con người xác nhận trước khi AI thực thi hành động quan trọng", "Tắt hết bot tự động", "Cho AI tự quyết 100%"], 1, "Giữ con người ở khâu chốt cuối giúp tránh hậu quả khi AI hiểu nhầm ý."),
          q("Vì sao không nên gộp tất cả chức năng vào 1 hàm khổng lồ tên xu_ly_tat_ca()?", ["Tốn bộ nhớ", "AI chọn tool dựa trên description; hàm tách nhỏ rõ ràng giúp AI gọi chính xác hơn", "Không chạy được trên Chrome", "Vi phạm bản quyền"], 1, "Tool nhỏ, đơn nhiệm, mô tả rõ ràng giúp giảm tối đa tỷ lệ AI gọi nhầm hàm."),
          q("AI có tự chui vào Google Sheet của ông để đọc số trực tiếp không?", ["Có, nó tự đọc ngầm", "Không, AI chỉ trả yêu cầu gọi tool; code của ông mới thực thi và gửi kết quả lại cho AI", "Tùy phiên bản mạng", "Chỉ khi dùng điện thoại"], 1, "App/Backend luôn là người giữ chìa khóa và thực thi thật."),
          q("Khi gặp hàm có rủi ro cao (gửi tin nhắn hàng loạt), bước chặn tốt nhất là gì?", ["Để AI tự gửi lúc nửa đêm", "AI chỉ soạn bản nháp và trả nút bấm 'Xác nhận gửi' cho quản lý", "Gửi thử cho khách hàng trước", "Không cần bước chặn"], 1, "Luồng Draft -> Confirm vừa nhanh vừa an toàn tuyệt đối.")
        ]
      },
      {
        day: 6, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Nguyên tắc 'Code tính — AI đọc văn'",
        summary: "AI (LLM) rất mạnh về hiểu ngôn ngữ, phân loại và tóm tắt, nhưng hay tính nhẩm sai ở bảng số lớn. Nguyên tắc vàng: mọi phép cộng, trừ, %, xếp hạng đều do code/SQL/Sheet tính sẵn; AI chỉ nhận kết quả cuối để viết nhận xét.",
        action: "Kiểm tra lại các prompt phân tích KPI: đảm bảo mọi con số % đều được tính sẵn bằng công thức trước khi đưa cho AI.",
        questions: [
          q("Nhiệm vụ nào dưới đây nên giao cho CODE truyền thống thay vì AI?", ["Viết nhận xét ngắn động viên đội ngũ", "Tính tổng dư nợ và % tăng trưởng của 13 PGD", "Tóm tắt nội dung biên bản họp", "Gợi ý câu hỏi phỏng vấn"], 1, "Code tính toán chính xác tuyệt đối, nhanh và không tốn phí token."),
          q("Vì sao không nên đưa 500 dòng giao dịch thô rồi bảo AI 'tính tổng doanh thu'?", ["Sẽ bị tính sai/ảo giác số liệu và tốn rất nhiều token", "AI sẽ xóa file", "Không ai làm thế vì tốn điện", "AI chỉ tính được số âm"], 0, "LLM sinh token theo xác suất nên dễ cộng sai khi bảng số lớn."),
          q("Vai trò mạnh nhất của AI trong pipeline báo cáo KPI là gì?", ["Thay thế hoàn toàn hàm SUM/AVERAGE", "Nhận số đã tính sẵn, phát hiện điểm bất thường và soạn thảo nhận xét điều hành", "Lưu trữ dữ liệu vĩnh viễn", "Thay thế Google Sheets"], 1, "Kết hợp thế mạnh chính xác của Code + diễn giải tự nhiên của AI là tối ưu nhất."),
          q("Định dạng dữ liệu gọn nhẹ và chuẩn nhất để code truyền kết quả cho AI đọc là gì?", ["Ảnh chụp màn hình mờ", "JSON cấu trúc rõ ràng (key-value ngắn gọn)", "File âm thanh", "Đoạn văn dài không xuống dòng"], 1, "JSON gọn nhẹ giúp tiết kiệm token và AI đọc hiểu cực chuẩn."),
          q("Nếu AI viết nhận xét có chứa con số, bước kiểm tra nào nên có?", ["Tin tưởng 100%", "Đối chiếu nhanh con số AI nêu với kết quả JSON gốc mà code tính ra", "Hỏi lại AI 'đúng chưa?'", "Bỏ qua không đọc"], 1, "Luôn xác thực số liệu trước khi phát ngôn điều hành.")
        ]
      },
      {
        day: 7, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Tối ưu Batch Processing (Đọc/Ghi theo lô)",
        summary: "Lỗi phổ biến nhất khiến Apps Script chậm rì hoặc timeout là đọc/ghi từng ô trong vòng lặp (getValue/setValue). Giải pháp chuẩn: dùng getValues() kéo cả mảng về RAM xử lý, rồi dùng setValues() ghi 1 lần duy nhất.",
        action: "Soi lại 1 vòng lặp trong script đang dùng và chuyển sang đọc/ghi theo mảng.",
        questions: [
          q("Tại sao dùng sheet.getRange(i,1).getValue() trong vòng lặp 1.000 dòng lại rất chậm?", ["Do mỗi lần gọi là 1 lượt giao tiếp mạng với máy chủ Google", "Do máy tính yếu", "Do font chữ lớn", "Không chậm chút nào"], 0, "Mỗi lệnh API call tốn độ trễ; 1.000 lần sẽ kéo dài vài chục giây đến vài phút."),
          q("Cách đọc toàn bộ dữ liệu bảng tính nhanh nhất trong Apps Script là gì?", ["getValue() từng ô", "getValues() 1 lần vào mảng 2 chiều rồi xử lý trong bộ nhớ", "Mở trình duyệt copy tay", "Dùng timer chờ"], 1, "Xử lý mảng trong RAM nhanh hơn hàng trăm lần so với gọi Spreadsheet API liên tục."),
          q("Khi cần ghi kết quả 500 dòng xuống Sheet, nên làm thế nào?", ["Ghi từng dòng bằng appendRow()", "Gom hết vào mảng 2 chiều rồi gọi setValues() đúng 1 lần", "Tạo 500 file mới", "Gửi email rồi dán"], 1, "Batch write giúp giảm tối đa thời gian chạy và tránh lỗi quota."),
          q("Chìa khóa để không bị timeout khi script phải quét dữ liệu lớn là gì?", ["Giảm tối đa số lần gọi dịch vụ ngoài (Sheet/API) bên trong vòng lặp", "Mở thêm nhiều tab Chrome", "Đổi màu nền Sheet", "Không có cách nào"], 0, "Tối ưu I/O (Input/Output) luôn là cách tăng tốc hiệu quả nhất."),
          q("Nếu phải gọi AI API cho từng dòng, kỹ thuật nào giúp tiết kiệm thời gian và tiền?", ["Gọi từng từ một", "Gom nhóm (batch) nhiều bản ghi ngắn vào 1 lần gọi kèm CacheService nếu dữ liệu lặp", "Tắt Internet rồi bật lại", "Gọi ngẫu nhiên"], 1, "Batching + Caching giảm mạnh số lượt gọi API.")
        ]
      },
      {
        day: 8, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Khi nào giữ Apps Script, khi nào Scale?",
        summary: "Không phải lúc nào cũng cần công cụ phức tạp. Giữ Google Apps Script + Sheet khi quy mô nhỏ/vừa, ít người ghi đồng thời. Chỉ nên chuyển lên n8n/Supabase khi dữ liệu trên vài chục nghìn dòng, cần webhook độ trễ thấp hoặc phân quyền đa tầng.",
        action: "Đánh giá hệ thống KPI hiện tại: đã chạm trần của Apps Script chưa hay chỉ cần tối ưu code?",
        questions: [
          q("Khi nào nên GIỮ NGUYÊN Google Apps Script + Google Sheets?", ["Khi hệ thống đang chạy ổn, dữ liệu vừa phải, chi phí bằng 0 và dễ bàn giao", "Khi muốn khoe công nghệ mới", "Khi có 100.000 người dùng đồng thời", "Không bao giờ nên giữ"], 0, "Đừng phức tạp hóa hệ thống (over-engineering) khi công cụ đơn giản vẫn giải quyết tốt."),
          q("Dấu hiệu rõ nhất cho thấy cần nâng cấp từ Google Sheet lên Database thực thụ (Supabase/PostgreSQL)?", ["Bảng Sheet hết màu để tô", "Dữ liệu lên tới hàng trăm nghìn dòng, chậm, dễ xung đột khi nhiều người cùng sửa", "Nhân viên thích giao diện tối", "Có 2 chi nhánh"], 1, "Google Sheets không được thiết kế làm hệ quản trị CSDL hiệu năng cao cho dữ liệu khổng lồ."),
          q("Ưu điểm lớn nhất của nền tảng điều phối như n8n/Make so với tự code thuần?", ["Không bao giờ có lỗi", "Trực quan hóa luồng dữ liệu, tích hợp sẵn node kết nối nhiều app, dễ bảo trì", "Miễn phí vô hạn mọi trường hợp", "Không cần internet"], 1, "Low-code orchestration giúp ghép nối nhiều dịch vụ cực nhanh và dễ theo dõi log."),
          q("Trước khi quyết định chuyển sang nền tảng mới, câu hỏi quản trị quan trọng nhất là?", ["Công cụ nào đang hot trên mạng?", "Nỗi đau hiện tại có thực sự lớn đến mức xứng đáng với chi phí học & chuyển đổi không?", "Màu logo có đẹp không?", "Đối thủ có dùng không?"], 1, "Luôn cân đối ROI (lợi ích thu lại / công sức bỏ ra)."),
          q("Chiến lược nâng cấp hệ thống an toàn nhất là gì?", ["Đập bỏ hệ thống cũ ngay lập tức rồi xây mới", "Chạy song song bản mới và bản cũ vài ngày để đối chiếu số liệu rồi mới chuyển hẳn", "Bảo nhân viên tự ghi tay trong 1 tháng", "Chờ hệ thống cũ sập mới làm"], 1, "Chạy song song (Parallel Run) đảm bảo không đứt gãy báo cáo điều hành.")
        ]
      },
      {
        day: 9, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Chống ảo giác (Anti-Hallucination) cho Bot nội bộ",
        summary: "Bot nội bộ trả lời sai chính sách/KPI còn hại hơn không có bot. Áp dụng 3 khóa: System Prompt yêu cầu 'Chỉ trả lời dựa trên ngữ cảnh được cung cấp', trích dẫn nguồn/ngày cập nhật, và trả lời 'Tôi chưa có dữ liệu' nếu không tìm thấy.",
        action: "Thêm câu ràng buộc 'Nếu không có dữ liệu trong ngữ cảnh, hãy báo không có — tuyệt đối không suy đoán' vào prompt bot của ông.",
        questions: [
          q("Nguyên nhân chính gây 'ảo giác' (hallucination) ở bot tra cứu nội bộ?", ["Bot bị virus", "AI được huấn luyện để luôn cố gắng trả lời trôi chảy ngay cả khi thiếu dữ liệu thật", "Màn hình bị chói", "Mạng nhanh quá"], 1, "LLM tối ưu xác suất sinh câu tự nhiên nên dễ 'tự bịa' khi không có dữ liệu gốc."),
          q("Câu lệnh nào trong System Prompt giúp giảm ảo giác hiệu quả nhất?", ["Hãy trả lời thật sáng tạo và dài dòng", "Chỉ dựa vào dữ liệu được cung cấp; nếu thiếu thông tin, nói rõ 'Chưa có dữ liệu'", "Hãy đoán con số hợp lý nhất", "Đừng bao giờ nói 'không biết'"], 1, "Cho phép AI 'nói không biết' là van an toàn cực quan trọng."),
          q("Nên kèm theo thông tin gì ở cuối mỗi câu trả lời KPI của bot?", ["Lời chúc buổi tối", "Dấu thời gian cập nhật dữ liệu (vd: Số liệu cập nhật lúc 08:00 ngày 24/12)", "Tên lập trình viên", "Không cần gì thêm"], 1, "Timestamp giúp nhân viên biết số đó mới hay cũ để tránh hiểu nhầm."),
          q("Kỹ thuật hạ nhiệt độ (Temperature) về mức thấp (0.0 – 0.2) dùng để làm gì?", ["Giúp câu trả lời nhất quán, bám sát dữ liệu và ít bịa đặt hơn", "Giúp AI làm thơ hay hơn", "Tắt quạt laptop", "Tăng tốc độ gõ"], 0, "Nhiệt độ thấp phù hợp cho báo cáo, phân loại và tra cứu chính xác."),
          q("Khi nhân viên phát hiện bot trả lời sai số 1 lần, quản lý nên làm gì?", ["Gỡ bot ngay lập tức", "Truy ngược xem sai ở dữ liệu đầu vào, tool lấy số hay prompt để vá đúng gốc", "Đổ lỗi cho nhân viên hỏi sai", "Bỏ qua không sửa"], 1, "Mỗi lần lỗi là một test case quý giá để siết chặt hệ thống.")
        ]
      },
      {
        day: 10, module: "AI", moduleName: "Môn 1: AI Governance & Orchestration",
        title: "Tổng kết Môn 1: Thiết kế SOP bàn giao hệ thống",
        summary: "Hệ thống tốt không phụ thuộc vào trí nhớ của người tạo ra nó. Một tài liệu SOP 1 trang gồm: Sơ đồ luồng (Input->Xử lý->Output), Lịch chạy Trigger, Nơi lưu Token/Config, và Cách xử lý 3 lỗi thường gặp.",
        action: "Viết nhanh SOP 10 dòng cho con script quan trọng nhất của ông.",
        questions: [
          q("Mục tiêu lớn nhất của việc viết SOP ngắn cho hệ thống tự động hóa cá nhân?", ["Để nộp báo cáo hình thức", "Để 3 tháng sau chính mình hoặc người khác nhìn vào sửa được ngay mà không phải mò lại từ đầu", "Để in ra dán tường", "Không cần SOP nếu tự mình làm"], 1, "Chính ông sau 3 tháng cũng sẽ quên chi tiết mình từng code gì."),
          q("SOP của một hệ thống KPI tự động nên có mục nào?", ["Lịch sử mua laptop", "Sơ đồ luồng, lịch chạy Trigger và hướng dẫn xử lý lỗi thường gặp", "Sở thích cá nhân", "Danh sách game hay"], 1, "Thông tin vận hành cốt lõi giúp khôi phục hệ thống nhanh khi có sự cố."),
          q("Khi cần bàn giao quyền vận hành bot cho một nhân sự khác, không nên làm gì?", ["Hướng dẫn đọc log lỗi", "Gửi mật khẩu/API key qua nhóm chat công cộng không xóa", "Tạo tài khoản riêng với quyền tối thiểu", "Viết checklist kiểm tra sáng hằng ngày"], 1, "Chia sẻ bí mật ở nơi công cộng là rủi ro bảo mật nghiêm trọng."),
          q("Tư duy đúng nhất của cấp quản lý khi làm chủ AI Automation là gì?", ["Tự tay gõ mọi dòng code từ đầu đến cuối", "Nắm kiến trúc, kiểm soát dữ liệu, biết đặt đề bài và dùng AI kiểm tra chéo AI", "Phó mặc hoàn toàn không cần kiểm chứng", "Tránh xa mọi công cụ tự động"], 1, "Làm Kiến trúc sư điều phối mang lại đòn bẩy thời gian lớn nhất."),
          q("Bạn đã sẵn sàng bước sang Môn 2 (Data Storytelling) bằng cách đảm bảo đầu ra dữ liệu?", ["Chưa cần", "Sạch, chính xác, có timestamp và đã phân loại an toàn", "Chỉ cần chạy được là xong", "Bỏ qua kiểm tra"], 1, "Dữ liệu sạch và tin cậy là nền móng của mọi phân tích kinh doanh.")
        ]
      },

      // MÔN 2: DATA STORYTELLING & DECISION MAKING (Ngày 11 - 20)
      {
        day: 11, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Phân biệt Leading vs Lagging Indicators",
        summary: "Lagging (Kết quả) là doanh số giải ngân, % KPI tháng — lúc số xấu thì đã muộn. Leading (Dẫn dắt) là số khách tiếp cận mới/ngày, số hồ sơ đang chờ duyệt, tỷ lệ chuyển đổi — giúp can thiệp sớm trước khi hết tháng.",
        action: "Chọn thêm 1 Leading Indicator thiết thực nhất để bổ sung vào báo cáo hằng ngày.",
        questions: [
          q("Chỉ số nào sau đây là Leading Indicator (chỉ số dẫn dắt)?", ["Tổng doanh số giải ngân cuối tháng", "Số lượng khách hàng tiềm năng mới tiếp cận mỗi ngày", "Xếp hạng KPI quý trước", "Lợi nhuận ròng năm ngoái"], 1, "Số khách tiếp cận hôm nay dự báo doanh số của những ngày tới."),
          q("Tại sao chỉ nhìn vào Lagging Indicator khiến quản lý luôn ở thế bị động?", ["Vì số liệu khó đọc", "Vì đó là kết quả đã xảy ra, không thể sửa quá khứ", "Vì nó thay đổi theo giờ", "Không phải thế"], 1, "Cần nhìn chỉ số dẫn dắt để điều chỉnh hành động kịp thời."),
          q("Một PGD doanh số hôm nay thấp nhưng số khách tiếp cận mới tăng mạnh và nhiều hồ sơ đang thẩm định. Điều này gợi ý gì?", ["PGD đang làm việc cực tệ", "Tín hiệu tích cực tiềm năng, cần tháo gỡ khâu thẩm định để chốt sớm", "Nên sa thải nhân viên", "Không có ý nghĩa gì"], 1, "Kết hợp Leading + Lagging cho bức tranh chính xác và công bằng hơn."),
          q("Nguyên tắc chọn Leading Indicator tốt nhất là gì?", ["Càng nhiều càng tốt (20-30 chỉ số)", "Dễ đo hằng ngày, đội ngũ kiểm soát được và có tác động trực tiếp đến kết quả", "Chỉ đo được vào cuối năm", "Phải do phòng IT giữ bí mật"], 1, "Tối giản 2-3 chỉ số dẫn dắt mà nhân viên tác động trực tiếp mỗi ngày."),
          q("Khi họp đầu ngày, nên dành nhiều thời gian hơn cho loại chỉ số nào?", ["Đọc lại kết quả tháng trước", "Các Leading Indicator hôm qua & việc ưu tiên hôm nay để tác động kết quả", "Chỉ xem xếp hạng cuối cùng", "Không cần xem số"], 1, "Họp để hành động hướng tới tương lai chứ không chỉ nhìn gương chiếu hậu.")
        ]
      },
      {
        day: 12, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "So sánh Baseline: Tụt đồng loạt hay cá biệt?",
        summary: "Trước khi kết luận 1 PGD làm kém, phải so sánh với Baseline (mặt bằng chung toàn vùng và cùng kỳ tuần/tháng trước). Tụt toàn vùng thường do yếu tố thị trường/chính sách; tụt cá biệt thường do nội tại vận hành/nhân sự.",
        action: "Kiểm tra các PGD đang đỏ KPI: so với trung bình vùng thì họ đang lệch bao nhiêu %?",
        questions: [
          q("Nếu cả 13 PGD đều giảm 20% doanh số so với tuần trước, giả thuyết đầu tiên nên kiểm tra là?", ["Cả 13 trưởng nhóm đều lười đi cùng lúc", "Yếu tố chung: thị trường, lễ/tết, chính sách giá hoặc lỗi hệ thống ghi nhận", "Bỏ qua không xem", "Phạt toàn bộ vùng"], 1, "Biến động đồng loạt thường xuất phát từ nguyên nhân hệ thống hoặc bên ngoài."),
          q("Baseline (đường cơ sở) dùng để làm gì trong phân tích kinh doanh?", ["Làm đẹp biểu đồ", "Tạo mốc so sánh khách quan để biết con số hiện tại là bình thường hay bất thường", "Để tăng khối lượng báo cáo", "Không có tác dụng"], 1, "Một con số đứng một mình không nói lên được điều gì nếu thiếu mốc so sánh."),
          q("Chỉ 1 PGD duy nhất tụt 40% trong khi 12 PGD còn lại đi ngang/tăng. Nên xử lý thế nào?", ["Chờ cuối tháng xem sao", "Khoanh vùng ngay PGD đó để trao đổi 1-1 tìm điểm nghẽn nội tại", "Gửi cảnh báo mắng cả vùng", "Đổi chỉ tiêu cho toàn vùng"], 1, "Can thiệp đúng điểm nóng cá biệt giúp tiết kiệm thời gian và đúng người đúng việc."),
          q("Vì sao nên xem thêm xu hướng 3 ngày & 7 ngày bên cạnh số 1 ngày?", ["Cho bảng số dài hơn", "Loại bỏ nhiễu ngẫu nhiên của 1 ngày lẻ để thấy xu hướng thật", "Vì dễ tính hơn", "Không cần thiết"], 1, "Một ngày xấu có thể do ngẫu nhiên; 3-7 ngày xấu liên tục là xu hướng cần xử lý."),
          q("Mốc so sánh nào thường công bằng nhất cho các PGD quy mô khác nhau?", ["Chỉ so tuyệt đối doanh thu", "So % hoàn thành kế hoạch được giao và tốc độ tăng trưởng so với chính nó", "So số lượng bàn ghế", "So tên chi nhánh"], 1, "So % và tốc độ tăng trưởng giúp đánh giá đúng hiệu suất thực tế.")
        ]
      },
      {
        day: 13, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Cô lập phễu (Funnel Isolation)",
        summary: "Không bao giờ nói 'doanh số yếu'. Hãy bóc tách phễu thành 3 đoạn: Đầu vào (Khách mới) -> Giữa (Tư vấn/Chốt) -> Đầu ra (Thẩm định/Giải ngân). Gãy ở đoạn nào thì kê đúng 'thuốc' ở đoạn đó.",
        action: "Vẽ phễu 3 bước cho mảng kinh doanh của ông và xác định điểm nghẽn của Bottom 2 PGD.",
        questions: [
          q("PGD có lượng khách hàng mới dồi dào nhưng số hợp đồng giải ngân lại rất thấp. Nên nghi ngờ khâu nào?", ["Thiếu biển hiệu ngoài đường", "Khâu tư vấn chuyển đổi hoặc chất lượng lọc khách/thẩm định", "Do thời tiết", "Không có vấn đề gì"], 1, "Đầu vào tốt mà đầu ra thấp nghĩa là đang 'rò rỉ' ở giữa hoặc cuối phễu."),
          q("PGD có tỷ lệ chốt khách rất cao (80%) nhưng tổng doanh số vẫn thiếu. Vấn đề nằm ở đâu?", ["Nhân viên tư vấn quá kém", "Đầu vào (lượng khách hàng tiếp cận mới) quá ít", "Phần mềm tính sai", "Không cần sửa"], 1, "Tỷ lệ tốt trên mẫu nhỏ không đủ doanh số — cần mở rộng đầu vào."),
          q("Lợi ích lớn nhất của việc bóc tách phễu trước khi góp ý nhân viên?", ["Để nhân viên sợ hơn", "Giúp chỉ đúng khâu cần cải thiện thay vì hô hào chung chung 'cố lên'", "Tốn thêm 2 tiếng họp", "Không có lợi ích"], 1, "Chẩn đoán đúng bệnh mới kê đúng đơn."),
          q("Nếu nhiều hồ sơ đều bị rớt ở khâu thẩm định, hướng cải thiện nhanh nhất là?", ["Tăng gấp đôi số lượng gọi điện ngẫu nhiên", "Rà soát lại tiêu chí lọc khách sơ bộ của nhân viên để không tốn công cho hồ sơ không đạt", "Ngừng nhận khách", "Đợi tháng sau"], 1, "Cải thiện chất lượng lọc đầu vào giảm lãng phí thời gian cho cả đội."),
          q("Khi dùng AI phân tích phễu, cần cung cấp dữ liệu gì?", ["Chỉ tổng doanh số cuối", "Số lượng và tỷ lệ chuyển đổi qua từng bước của phễu", "Ảnh văn phòng", "Tên giám đốc"], 1, "AI cần số liệu từng nấc để chỉ ra nấc nào rơi rớt mạnh nhất.")
        ]
      },
      {
        day: 14, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Phân biệt Tương quan và Nhân quả",
        summary: "Hai chỉ số tăng giảm cùng lúc chưa chắc cái này gây ra cái kia (tương quan ≠ nhân quả). Trước khi kết luận nguyên nhân gốc rễ, hãy luôn tự hỏi: 'Có yếu tố thứ ba nào tác động lên cả hai không?'.",
        action: "Kiểm chứng lại 1 nhận định kinh doanh quen thuộc bằng dữ liệu thực tế thay vì cảm tính.",
        questions: [
          q("Câu nào thể hiện đúng sự nhầm lẫn giữa tương quan và nhân quả?", ["Lượng kem bán ra tăng cùng lúc số người đi bơi tăng, nên ăn kem gây ra việc đi bơi", "Gọi nhiều khách tiềm năng hơn giúp tăng cơ hội chốt", "Tối ưu script giảm thời gian chạy", "Đào tạo tốt cải thiện kỹ năng"], 0, "Cả hai cùng tăng do yếu tố thứ ba là thời tiết nóng."),
          q("Khi AI đề xuất nguyên nhân từ bảng số liệu, quản lý nên làm gì?", ["Tin ngay 100%", "Coi đó là giả thuyết ban đầu và kiểm chứng lại với tình hình thực tế tại PGD", "Bỏ qua luôn", "Gửi thẳng cho sếp lớn"], 1, "AI chỉ thấy con số; quản lý mới có ngữ cảnh thực địa."),
          q("Cách tốt nhất để kiểm chứng một giả thuyết kinh doanh?", ["Cãi nhau trong cuộc họp", "Thử nghiệm nhỏ (A/B test hoặc thí điểm ở 1-2 PGD) trong 1 tuần rồi đo lại kết quả", "Áp dụng ngay cho toàn bộ vùng", "Hỏi ý kiến ngẫu nhiên 1 người"], 1, "Thử nghiệm nhỏ giảm rủi ro và cho bằng chứng số liệu rõ ràng."),
          q("Thiên lệch xác nhận (Confirmation Bias) trong đọc số liệu là gì?", ["Đọc sai dấu phẩy", "Chỉ tìm những con số ủng hộ cho niềm tin sẵn có của mình và lờ đi số trái ngược", "Dùng Excel bản cũ", "Chụp ảnh mờ"], 1, "Quản lý giỏi luôn chủ động tìm dữ liệu phản biện lại giả thuyết của chính mình."),
          q("Trước khi đổ lỗi cho 'chính sách khó', câu hỏi kiểm chứng sắc bén nhất là?", ["Có PGD nào trong vùng vẫn làm tốt với đúng chính sách này không?", "Tại sao công ty lại ra chính sách đó?", "Bao giờ đổi chính sách?", "Có ai thấy khó nữa không?"], 0, "Nếu vẫn có điểm sáng vượt lên cùng điều kiện, vấn đề nằm ở cách làm.")
        ]
      },
      {
        day: 15, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Cấu trúc Báo cáo Điều hành (Pyramid Principle)",
        summary: "Sếp và đội ngũ rất bận. Đừng kể lể quá trình rồi mới tới kết luận ở cuối. Luôn đi ngược lại: (1) Kết luận/Thông điệp chính lên đầu -> (2) 2-3 số liệu chứng minh -> (3) Hành động đề xuất.",
        action: "Áp dụng cấu trúc 3 phần (Kết luận -> Bằng chứng -> Hành động) cho tin nhắn báo cáo tiếp theo.",
        questions: [
          q("Theo nguyên lý Kim tự tháp (Pyramid Principle), phần nào đặt ở câu đầu tiên của báo cáo?", ["Lịch sử hình thành dữ liệu", "Thông điệp/kết luận quan trọng nhất cần người đọc nắm ngay", "Lời cảm ơn dài dòng", "Phụ lục 10 bảng"], 1, "Đưa kết luận lên đầu giúp người ra quyết định nắm trọng tâm trong 5 giây."),
          q("Một bản nhận xét điều hành trên nhóm chat nên dài khoảng bao nhiêu?", ["Dưới 150 chữ, gạch đầu dòng rõ ràng", "Khoảng 2.000 chữ cho chi tiết", "Gửi file Word 10 trang", "Chỉ gửi 1 bức ảnh không chú thích"], 0, "Ngắn gọn, sắc bén và dễ đọc trên điện thoại luôn hiệu quả hơn."),
          q("Phần nào thường bị thiếu nhất trong các báo cáo số liệu thông thường?", ["Màu sắc biểu đồ", "Đề xuất hành động cụ thể tiếp theo (Next Action)", "Tiêu đề báo cáo", "Ngày tháng"], 1, "Số liệu không đi kèm hành động chỉ là thông tin vô nghĩa."),
          q("Khi dùng AI tóm tắt bảng KPI, nên ép AI xuất theo khung nào?", ["Văn xuôi tự do", "Top 2 điểm sáng -> Bottom 2 điểm nóng -> 2 câu hỏi gợi mở hành động", "Liệt kê lại toàn bộ bảng", "Kể chuyện cười"], 1, "Khung cố định giúp người đọc quét thông tin cực nhanh mỗi sáng."),
          q("Đọc báo cáo theo hướng 'So What?' (Vậy thì sao?) có ý nghĩa gì?", ["Chê bai người làm báo cáo", "Luôn chuyển hóa từ con số khô khan sang hàm ý kinh doanh và việc cần làm", "Không cần quan tâm số liệu", "Chỉ xem tiêu đề"], 1, "Đây là ranh giới giữa người làm báo cáo và người làm quản lý.")
        ]
      },
      {
        day: 16, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Phân bổ nguồn lực theo Quy tắc 80/20",
        summary: "Không phải PGD nào hay nhân sự nào cũng cần lượng thời gian kèm cặp như nhau. 80% cơ hội tăng trưởng hoặc 80% sự sụt giảm thường tập trung vào khoảng 20% điểm nóng. Dồn năng lực quản lý vào đúng chỗ tạo tác động lớn nhất.",
        action: "Xác định 20% PGD đang chiếm phần lớn sự thiếu hụt kế hoạch tháng này để ưu tiên hỗ trợ.",
        questions: [
          q("Khi thời gian quản lý trong tuần có hạn, nên ưu tiên hỗ trợ nhóm nào trước để kéo số vùng nhanh nhất?", ["Dành thời gian chia đều y hệt nhau cho cả 13 PGD", "Tập trung vào các PGD có quy mô lớn/tiềm năng nhưng đang hụt xa kế hoạch", "Chỉ ngồi ở PGD gần nhà nhất", "Chỉ họp với PGD đã vượt KPI"], 1, "Tác động vào điểm đòn bẩy lớn giúp tối ưu kết quả toàn vùng."),
          q("Với nhóm nhân sự Top đầu đã tự chạy tốt, quản lý nên làm gì?", ["Can thiệp từng việc nhỏ hằng ngày", "Ghi nhận, trao quyền tự chủ và đúc kết cách làm hay của họ để nhân rộng", "Bỏ quên luôn không hỏi han", "Tăng gấp đôi việc hành chính cho họ"], 1, "Nhân bản best-practice từ nhóm Top giúp kéo mặt bằng chung lên."),
          q("Nguyên lý Pareto (80/20) trong dữ liệu khách hàng thường gợi ý điều gì?", ["Khách hàng nào cũng giống nhau", "Một nhóm nhỏ phân khúc khách hàng chất lượng tạo ra phần lớn doanh số/lợi nhuận", "Nên từ chối 80% khách hàng", "Không áp dụng được trong tài chính"], 1, "Hiểu phân khúc chủ lực giúp tập trung kênh tìm kiếm hiệu quả."),
          q("Một sai lầm phổ biến của quản lý khi nhìn bảng KPI 13 chi nhánh?", ["Xếp hạng từ cao xuống thấp", "Bị cuốn vào những điểm chênh lệch nhỏ không đáng kể thay vì tập trung điểm lệch lớn", "Chú ý nhóm cuối bảng", "Xem xu hướng tuần"], 1, "Biết bỏ qua nhiễu nhỏ để tập trung vấn đề lớn là bản lĩnh quản lý."),
          q("Khi nhân rộng cách làm hay của 1 PGD Top cho toàn vùng, bước đầu tiên là?", ["Ép mọi người làm y chang ngay lập tức", "Đúc kết thành 2-3 bước đơn giản nhất rồi cho PGD khác áp dụng thử", "Chỉ gửi ảnh khen thưởng", "Không cần làm gì"], 1, "Đơn giản hóa công thức thành công giúp dễ chuyển giao.")
        ]
      },
      {
        day: 17, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Cảnh báo sớm (Anomaly Detection) tự động",
        summary: "Đừng đợi cuối ngày tự mở bảng dò từng dòng. Hãy cài ngưỡng cảnh báo tự động ngay trong code: chỉ khi nào PGD tụt >20% so với trung bình 7 ngày hoặc 3 ngày liên tiếp không có hồ sơ mới thì bot mới bắn cờ đỏ.",
        action: "Đặt 1 ngưỡng cảnh báo đơn giản vào script báo cáo sáng của ông.",
        questions: [
          q("Lợi ích lớn nhất của Alert theo ngưỡng (Threshold) so với gửi full bảng số?", ["Giảm nhiễu thông tin, giúp quản lý tập trung ngay vào các ngoại lệ thực sự bất thường", "Ẩn giấu số liệu xấu", "Tốn nhiều dung lượng hơn", "Không có lợi ích"], 0, "Quản trị theo ngoại lệ (Management by Exception) tiết kiệm cực nhiều năng lượng não."),
          q("Ngưỡng cảnh báo nào dưới đây dễ gây 'nhiễu' (Alert Fatigue — quá nhiều cảnh báo giả)?", ["Cảnh báo khi tụt >25% trong 3 ngày liên tiếp", "Cảnh báo mỗi khi có bất kỳ PGD nào thay đổi dù chỉ 1%", "Cảnh báo khi script lỗi", "Cảnh báo khi 0 hồ sơ mới lúc 15h"], 1, "Cảnh báo liên tục cho việc nhỏ sẽ khiến người đọc chai lì và bỏ qua cảnh báo thật."),
          q("Hệ quả nguy hiểm nhất của 'Alert Fatigue' là gì?", ["Điện thoại nhanh hết pin", "Khi có sự cố nghiêm trọng thật, quản lý cũng vô thức bỏ qua vì quen thấy thông báo đỏ", "Bảng Sheet bị khóa", "Không có hậu quả"], 1, "Mỗi cảnh báo bắn ra phải đáng để hành động."),
          q("Kỹ thuật nào giúp cảnh báo sớm chính xác hơn trước khi đóng cửa ngày?", ["Chỉ báo lúc 23h59", "So tiến độ cùng giờ (ví dụ 11h trưa nay so với 11h trưa trung bình tuần trước)", "Đợi hết tháng", "Đoán mò"], 1, "So cùng khung giờ (Intra-day pacing) giúp cứu ngày kinh doanh ngay trong buổi chiều."),
          q("Khi bot bắn cờ đỏ cảnh báo, ai nên là người nhận đầu tiên?", ["Khách hàng", "Quản lý trực tiếp để xác minh trước khi truyền thông xuống dưới", "Gửi tất cả mọi người", "Không gửi ai"], 1, "Quản lý cần kiểm tra nhanh xem có lỗi dữ liệu hay sự cố thực tế không.")
        ]
      },
      {
        day: 18, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Tránh 'Chỉ số phù phiếm' (Vanity Metrics)",
        summary: "Vanity Metrics là những con số nhìn to, đẹp mắt để báo cáo nhưng không giúp ra quyết định tốt hơn (vd: tổng lượt xem bài đăng không ra khách). Luôn ưu tiên Actionable Metrics (chỉ số thúc đẩy hành động cụ thể).",
        action: "Loại bỏ ít nhất 1 chỉ số không mang lại hành động thực tế khỏi bảng theo dõi.",
        questions: [
          q("Ví dụ nào là Vanity Metric (chỉ số phù phiếm) trong bán hàng?", ["Số cuộc hẹn tư vấn chất lượng", "Tổng lượt xem (views) bài đăng quảng cáo nhưng không rõ có ai hỏi vay không", "Tỷ lệ chốt hợp đồng", "Số khách hàng quay lại"], 1, "Views cao mà không ra lead thì không giúp ra quyết định doanh số."),
          q("Tiêu chí để kiểm tra một chỉ số có phải Actionable Metric hay không?", ["Nhìn số có to không", "Nếu chỉ số này tăng/giảm 20%, chúng ta có biết rõ cần thay đổi hành động gì không?", "Có dễ vẽ biểu đồ tròn không", "Có nhiều chữ số thập phân không"], 1, "Chỉ giữ lại chỉ số gắn với quyết định."),
          q("Trong theo dõi tin nhắn/bài đăng nhóm nội bộ, chỉ số nào thực chất hơn số lượt 'thả tim'?", ["Số người online", "Tỷ lệ nhân sự hoàn thành cam kết hành động đúng hạn sau thông báo", "Số emoji dùng", "Chiều dài tin nhắn"], 1, "Tương tác cảm xúc không bằng kỷ luật thực thi."),
          q("Tại sao bảng dashboard càng nhiều chỉ số càng dễ làm đội ngũ rối?", ["Vì tốn mực in", "Vì làm phân tán sự tập trung, không biết đâu là ưu tiên số 1", "Vì máy tính chậm", "Không hề rối"], 1, "Dashboard điều hành tốt nhất thường gói gọn trong 1 màn hình với 5-7 chỉ số cốt lõi."),
          q("Khi nhân viên chỉ chạy theo KPI dễ để làm đẹp số mà bỏ quên chất lượng khách hàng, điều gì xảy ra?", ["Doanh nghiệp phát triển bền vững", "Tăng rủi ro nợ xấu/rớt hồ sơ về sau (Goodhart's Law)", "Không ảnh hưởng gì", "Sếp sẽ vui mãi"], 1, "Cần cặp chỉ số cân bằng giữa Số lượng và Chất lượng.")
        ]
      },
      {
        day: 19, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Đặt câu hỏi gợi mở từ số liệu (Socratic Coaching)",
        summary: "Thay vì quát 'Sao PGD em đạt thấp thế?', hãy dùng chính số liệu để đặt câu hỏi gợi mở giúp nhân viên tự nhận ra điểm nghẽn: 'Số liệu cho thấy khách vào ổn nhưng khâu chốt giảm 15%. Em thấy khách đang lăn tăn nhất ở điểm nào?'",
        action: "Soạn sẵn 2 câu hỏi gợi mở từ số liệu thực tế cho buổi trao đổi đầu ngày mai.",
        questions: [
          q("Câu hỏi nào thể hiện tốt nhất tư duy Socratic Coaching dựa trên dữ liệu?", ["Tại sao em làm ăn chán thế?", "Khâu thẩm định đang kẹt 4 hồ sơ quá 24h; em cần anh hỗ trợ gỡ khâu nào để giải ngân kịp?", "Bao giờ mới đủ số?", "Em có định cố gắng không?"], 1, "Câu hỏi cụ thể, trung lập và hướng tới giải pháp giúp nhân viên mở lòng chia sẻ điểm nghẽn thật."),
          q("Tại sao đặt câu hỏi mở hiệu quả hơn áp đặt mệnh lệnh ngay lập tức?", ["Vì đỡ phải nghĩ", "Vì nhân viên tự nghĩ ra giải pháp thì mức độ cam kết thực hiện cao hơn hẳn", "Vì nói ít tốn hơi", "Không hiệu quả bằng"], 1, "Con người luôn bảo vệ và nỗ lực cho ý tưởng mà họ cùng đóng góp."),
          q("Nên tránh bắt đầu câu hỏi phân tích KPI bằng từ gì?", ["Cái gì (What)", "Tại sao em... (mang tính chất vấn/buộc tội)", "Làm thế nào (How)", "Em thấy điểm nào (Which)"], 1, "Câu hỏi 'Tại sao...' khi căng thẳng dễ đẩy nhân viên vào thế phòng thủ/đổ lỗi."),
          q("Dùng số liệu khách quan khi góp ý mang lại lợi ích gì?", ["Giảm cảm giác bị công kích cá nhân; tập trung vào vấn đề thay vì con người", "Để dọa nhân viên", "Để kết thúc cuộc họp nhanh không cần nghe", "Không có lợi ích"], 0, "Số liệu khách quan là chiếc cầu nối cho cuộc trò chuyện thẳng thắn mà tôn trọng."),
          q("Sau khi nhân viên tự nêu ra nguyên nhân, bước tiếp theo quản lý nên chốt là?", ["Cảm ơn rồi thôi", "Chốt đúng 1 hành động cụ thể + thời hạn hoàn thành để theo dõi lại", "Chuyển đề tài khác", "Bắt viết bản kiểm điểm dài"], 1, "Luôn khép lại bằng cam kết hành động đo lường được.")
        ]
      },
      {
        day: 20, module: "DATA", moduleName: "Môn 2: Data Storytelling & Decision Making",
        title: "Tổng kết Môn 2: Chu trình Ra quyết định bằng Dữ liệu",
        summary: "Chu trình hoàn chỉnh: Quan sát tín hiệu sớm (Leading) -> So sánh mốc (Baseline) -> Cô lập phễu (Funnel) -> Đặt câu hỏi kiểm chứng -> Hành động thử nghiệm nhỏ -> Đo lại sau 48h.",
        action: "Áp dụng trọn vẹn chu trình 6 bước này cho 1 bài toán KPI khó nhất tuần này.",
        questions: [
          q("Thứ tự đúng của chu trình ra quyết định từ số liệu?", ["Hành động vội -> Xem số -> Đổ lỗi", "Số liệu dẫn dắt -> So sánh Baseline -> Cô lập điểm nghẽn -> Hành động cụ thể -> Đo lại", "Họp dài -> Quên luôn", "Đợi cuối tháng -> Tính lại"], 1, "Quy trình chuẩn giúp giảm quyết định cảm tính."),
          q("Mục tiêu cuối cùng của Data Storytelling trong vai trò quản lý là?", ["Làm slide thật lộng lẫy", "Khiến người nghe hiểu nhanh bản chất vấn đề và thúc đẩy hành động đúng đắn", "Chứng minh mình giỏi Excel", "Kéo dài thời gian họp"], 1, "Câu chuyện hay nhất là câu chuyện tạo ra hành động và kết quả."),
          q("Thời gian phù hợp nhất để kiểm tra lại kết quả của một can thiệp kinh doanh ngắn hạn là?", ["48 giờ đến 1 tuần tùy chu kỳ bán hàng", "1 năm sau", "5 phút sau khi vừa nói", "Không cần kiểm tra lại"], 0, "Vòng lặp phản hồi nhanh giúp điều chỉnh kịp thời."),
          q("Khi kết quả thử nghiệm thất bại dù dựa trên số liệu tốt, thái độ quản lý nên là?", ["Che giấu đi", "Coi đó là dữ liệu học hỏi quý giá để điều chỉnh giả thuyết nhanh hơn", "Ngừng dùng dữ liệu mãi mãi", "Phạt cả đội"], 1, "Thất bại nhanh ở quy mô nhỏ giúp tránh thất bại lớn."),
          q("Sự kết hợp hoàn hảo giữa AI và Quản lý ở Môn 2 là gì?", ["AI tự điều hành luôn", "AI tổng hợp/phát hiện bất thường nhanh; Quản lý đưa ngữ cảnh thực địa và chốt quyết định", "Bỏ AI dùng máy tính bỏ túi", "Quản lý chỉ đọc tin nhắn AI"], 1, "AI là đòn bẩy tốc độ; quản lý là người giữ tay lái.")
        ]
      },

      // MÔN 3: HYBRID LEADERSHIP & DIGITAL COMMUNICATION (Ngày 21 - 30)
      {
        day: 21, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Cấu trúc giao việc 4 yếu tố: WHO - WHAT - WHEN - DONE",
        summary: "Giao việc qua Telegram/GapoWork rất dễ hiểu sai nếu thiếu chi tiết. Luôn gói gọn trong 4 yếu tố: Ai làm (WHO) — Làm gì cụ thể (WHAT) — Trước mấy giờ (WHEN) — Tiêu chuẩn xong là gì (DONE).",
        action: "Soát lại 3 tin nhắn giao việc gần nhất của ông xem có đủ 4 yếu tố chưa.",
        questions: [
          q("Tin nhắn nào dưới đây đạt chuẩn giao việc qua kênh số?", ["Anh em đẩy mạnh số nhé", "PGD A đang hụt 150tr. Trước 17h hôm nay, Nam lọc 5 khách đang kẹt hồ sơ và báo phương án xử lý lên nhóm", "Ai rảnh thì xem lại file hộ anh", "Tập trung làm tốt vào"], 1, "Có đủ người chịu trách nhiệm, đầu việc, deadline và tiêu chuẩn hoàn thành."),
          q("Thiếu chữ WHO (ai làm) trong nhóm chat đông người thường dẫn đến hậu quả gì?", ["Ai cũng tranh nhau làm", "Hiệu ứng người ngoài cuộc (bystander effect): ai cũng nghĩ người khác sẽ làm nên không ai làm", "Mạng chậm lại", "Không có hậu quả"], 1, "Giao cho cả nhóm không tên cụ thể thường đồng nghĩa với không giao cho ai."),
          q("Chữ DONE (tiêu chuẩn hoàn thành) giúp tránh điều gì?", ["Tránh việc nhân viên hiểu sai mức độ hoàn thành và phải làm đi làm lại", "Tránh phải trả lương", "Giúp tin nhắn dài hơn", "Không cần thiết"], 0, "Định nghĩa rõ 'xong là trông như thế nào' tiết kiệm thời gian cho cả sếp và lính."),
          q("Khi giao việc quan trọng qua tin nhắn, bước xác nhận ngắn nhất là?", ["Im lặng coi như đã hiểu", "Yêu cầu người nhận thả biểu tượng/nhắn lại 1 dòng xác nhận timeline", "Gọi điện 10 lần", "Chụp màn hình gửi lại"], 1, "Vòng lặp xác nhận đảm bảo thông điệp đã được tiếp nhận đúng."),
          q("Lợi ích lớn nhất của sự rõ ràng trong giao tiếp từ xa?", ["Giảm hiểu lầm, giảm cảm giác sếp hay soi mói và tăng tốc độ thực thi", "Tạo áp lực căng thẳng", "Kiểm soát mọi phút giây", "Không có lợi ích"], 0, "Rõ ràng là hình thức tôn trọng cao nhất đối với đội ngũ.")
        ]
      },
      {
        day: 22, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Nghệ thuật 'Bot báo số — Người gỡ rối'",
        summary: "Để bot/hệ thống làm vai trung lập: bắn báo cáo tiến độ, nhắc lịch khách quan. Con người (ông) xuất hiện để lắng nghe, khen ngợi công khai và gọi 1-1 gỡ rối khi thấy số đỏ kéo dài.",
        action: "Áp dụng nguyên tắc không mắng trên nhóm chung khi bot vừa bắn số đỏ; gọi 1-1 thay thế.",
        questions: [
          q("Tại sao nên để Bot đảm nhận việc nhắc deadline và bắn bảng số KPI hằng ngày?", ["Vì bot gõ nhanh", "Nhân viên coi đó là dữ liệu hệ thống khách quan, giảm cảm giác sếp cá nhân hóa hay khó tính", "Vì sếp lười nhắn", "Không nên dùng bot"], 1, "Tách vai giúp quản lý giữ được mối quan hệ tốt để tập trung coaching."),
          q("Khi bot bắn bảng số cho thấy 1 PGD đỏ 3 ngày liên tục, hành động tinh tế nhất của quản lý?", ["Tag tên trưởng nhóm mắng trên nhóm chung", "Nhắn riêng hoặc gọi Meet 1-1 ngắn 10 phút hỏi xem đang vướng ở đâu để hỗ trợ", "Xóa nhân viên khỏi nhóm", "Thả mặt buồn"], 1, "Góp ý riêng giữ thể diện cho nhân viên và giúp họ dám nói thật khó khăn."),
          q("Khen thưởng hiệu quả nhất trong môi trường phân tán là?", ["Khen chung chung 'làm tốt lắm'", "Vinh danh công khai, nêu đích danh thành tích/hành động cụ thể đáng học hỏi", "Khen thầm không ai biết", "Chỉ khen người thân"], 1, "Khen công khai đúng hành động giúp nhân rộng văn hóa tốt."),
          q("Khi nhân viên cảm thấy bot thông báo như đang 'bị soi mói', quản lý cần điều chỉnh gì?", ["Tắt bot vĩnh viễn", "Truyền thông rõ mục đích bot là giúp mọi người tự nắm tiến độ để chủ động về đích sớm, giảm báo cáo tay", "Bắn thêm nhiều tin hơn", "Mặc kệ"], 1, "Giải thích chữ 'Vì sao' (Intent) thay đổi hoàn toàn góc nhìn của đội ngũ."),
          q("Tỷ lệ giữa tin nhắn hỗ trợ/gỡ rối và tin nhắn nhắc số nên thế nào?", ["100% nhắc số", "Cân bằng: số tự động từ bot, tin nhắn từ quản lý ưu tiên gỡ rối & định hướng", "Không cần liên lạc", "Chỉ nhắn khi có lỗi"], 1, "Con người kết nối con người; máy móc lo việc lặp lại.")
        ]
      },
      {
        day: 23, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Họp nhanh 15 phút Async-First trên Google Meet",
        summary: "Không dùng cuộc họp để đọc lại bảng số. Gửi số liệu và nhận xét tự động trước họp 1-2 tiếng (Async). Trong 15 phút Meet chỉ xoay quanh 3 câu hỏi: Điểm nghẽn lớn nhất? Ưu tiên số 1 hôm nay? Cần tháo gỡ gì?",
        action: "Áp dụng khung họp 15 phút 3 câu hỏi cho buổi họp online kế tiếp.",
        questions: [
          q("Nguyên tắc 'Async-First' trước khi họp online nghĩa là gì?", ["Mọi người tự tắt camera", "Thông tin, số liệu và báo cáo đọc trước qua tin nhắn; thời gian họp chỉ để thảo luận & ra quyết định", "Họp không cần giờ giấc", "Chỉ gửi email sau họp"], 1, "Tiết kiệm tối đa thời gian vàng của cả đội ngũ."),
          q("Đâu là câu hỏi thừa thãi làm lãng phí thời gian nhất trong cuộc họp đầu ngày?", ["Hôm nay em chốt việc ưu tiên số 1 nào?", "Đọc lại cho anh từng con số trên bảng mà bot đã gửi lúc sáng", "Có điểm nghẽn nào cần hỗ trợ liên phòng ban không?", "Khách nào cần xử lý gấp?"], 1, "Mọi người tự đọc nhanh gấp 3 lần nghe đọc to."),
          q("Nếu cuộc họp 15 phút có 1 vấn đề kỹ thuật phức tạp chỉ liên quan đến 2 người, nên làm gì?", ["Bắt cả 15 người ngồi nghe tranh luận", "Tách riêng ra (Take offline): 2 người đó trao đổi sau để giữ đúng nhịp 15 phút cho số đông", "Hủy luôn cuộc họp", "Mắng 2 người đó"], 1, "Tôn trọng thời gian của tập thể giữ uy tín của người chủ trì."),
          q("Sau khi kết thúc buổi họp Meet 15 phút, nên chốt lại điều gì ngay trên nhóm chat?", ["Cảm ơn mọi người", "3-5 gạch đầu dòng action items (ai làm gì, khi nào xong)", "Gửi file ghi âm 1 tiếng không tóm tắt", "Không cần gửi gì"], 1, "Biên bản cực gọn giúp biến lời nói trong họp thành hành động thực tế."),
          q("Tại sao họp ngắn 15 phút đều đặn thường hiệu quả hơn họp 2 tiếng cuối tuần?", ["Vì đỡ tốn tiền điện", "Phát hiện và gỡ điểm nghẽn mỗi ngày, không để sai sót tích tụ cả tuần", "Vì ai cũng thích nghe ít", "Không hiệu quả hơn"], 1, "Nhịp ngắn (Daily Pulse) giữ đội ngũ luôn sắc nét.")
        ]
      },
      {
        day: 24, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Xây dựng An toàn Tâm lý (Psychological Safety)",
        summary: "Đội ngũ ở xa sẽ có xu hướng giấu tin xấu nếu sợ bị mắng. An toàn tâm lý không phải là dễ dãi bỏ qua KPI, mà là tạo môi trường nhân viên dám báo sớm khi có vấn đề để cùng sửa trước khi vỡ trận.",
        action: "Ghi nhận tích cực ngay khi có 1 nhân sự chủ động báo sớm rủi ro hoặc khó khăn.",
        questions: [
          q("Dấu hiệu cho thấy đội ngũ đang thiếu An toàn Tâm lý?", ["Nhân viên chủ động đề xuất cách làm mới", "Mọi người luôn báo 'mọi thứ vẫn ổn' nhưng đến cuối tháng số rớt thảm hại", "Tranh luận thẳng thắn về số liệu", "Nhắn tin hỏi khi gặp ca khó"], 1, "Giấu lỗi/tin xấu là triệu chứng rõ nhất của văn hóa sợ hãi."),
          q("Phản ứng nào của sếp khuyến khích nhân viên báo sớm tin xấu lần sau?", ["Trách mắng ngay lập tức vì để xảy ra lỗi", "Cảm ơn vì đã báo sớm, rồi tập trung ngay vào cách xử lý rủi ro", "Phớt lờ tin nhắn", "Trừ lương ngay chưa hỏi rõ"], 1, "Tách bạch giữa xử lý vấn đề ngay lập tức và rút kinh nghiệm sau."),
          q("An toàn tâm lý có đồng nghĩa với việc hạ thấp tiêu chuẩn KPI không?", ["Có, ai làm sao cũng được", "Không; giữ tiêu chuẩn cao nhưng tạo sự an toàn để học hỏi, thử nghiệm và báo thật", "Có, nên bỏ luôn KPI", "Tùy tâm trạng"], 1, "High Standards + High Safety tạo ra đội ngũ hiệu suất cao nhất."),
          q("Khi chính quản lý mắc sai sót (vd: giao nhầm thông tin/số liệu), nên xử lý thế nào?", ["Đổ lỗi cho hệ thống hoặc cấp dưới", "Thừa nhận thẳng thắn, sửa ngay và nêu bài học rút ra", "Xóa tin nhắn lờ đi", "Không bao giờ nhận sai"], 1, "Sự thẳng thắn của sếp là bài học làm gương mạnh mẽ nhất."),
          q("Câu nói nào giúp mở cửa An toàn tâm lý trong buổi 1-1?", ["Tháng này mà không đạt thì biết tay anh", "Có rủi ro hoặc điểm kẹt nào em đang lo lắng nhất tuần này mà anh chưa thấy không?", "Sao lúc nào em cũng có vấn đề?", "Tự lo đi"], 1, "Mời gọi góc nhìn thực tế từ tuyến đầu.")
        ]
      },
      {
        day: 25, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Phản hồi đúng lúc theo mô hình SBI",
        summary: "Góp ý qua kênh số rất dễ gây hiểu nhầm cảm xúc. Dùng mô hình SBI ngắn gọn: Situation (Bối cảnh cụ thể) -> Behavior (Hành vi quan sát được) -> Impact (Tác động lên kết quả/đội ngũ).",
        action: "Soạn 1 phản hồi góp ý hoặc khen ngợi theo đúng 3 bước S-B-I.",
        questions: [
          q("Chữ B (Behavior) trong mô hình phản hồi SBI yêu cầu nói về điều gì?", ["Đánh giá tính cách ('em hay lười')", "Hành vi cụ thể, khách quan quan sát được ('hồ sơ khách X chưa được gọi lại sau 24h')", "Suy đoán động cơ", "Kể chuyện người khác"], 1, "Nói về hành vi cụ thể không gây phản kháng cá nhân."),
          q("Ví dụ nào áp dụng đúng mô hình SBI để góp ý?", ["Em làm việc thiếu trách nhiệm quá", "Sáng nay lúc 9h (S), em gửi báo cáo thiếu số dư nợ (B), làm cả vùng chậm họp chốt phương án 20 phút (I)", "Lần sau cố gắng nhé", "Em tệ hơn bạn A"], 1, "Rõ bối cảnh, hành vi và hệ quả giúp người nghe hiểu ngay cần sửa gì."),
          q("Có thể dùng mô hình SBI để khen ngợi không?", ["Không, chỉ để chê", "Có, khen đúng S-B-I giúp nhân viên biết chính xác hành động nào cần phát huy tiếp", "Chỉ dùng khi thưởng tiền", "Tùy công ty"], 1, "Khen cụ thể giá trị hơn nhiều lời khen xã giao."),
          q("Với phản hồi góp ý nhạy cảm qua làm việc từ xa, kênh nào tốt nhất?", ["Bình luận công khai trên nhóm 50 người", "Gọi video/thoại 1-1 để nghe được giọng điệu và thái độ", "Viết toàn bộ bằng chữ IN HOA", "Gửi qua trung gian"], 1, "Kênh giàu cảm xúc (giọng nói/hình ảnh) hạn chế tối đa hiểu lầm."),
          q("Nên phản hồi SBI vào thời điểm nào?", ["Gom hết lại cuối năm nói 1 thể", "Càng gần thời điểm sự việc diễn ra càng tốt khi ký ức còn rõ", "Lúc cả hai đang nóng giận", "Không cần phản hồi"], 1, "Kịp thời nhưng giữ bình tĩnh là nguyên tắc vàng.")
        ]
      },
      {
        day: 26, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Quản trị Năng lượng & Nhịp độ gửi tin (Async Etiquette)",
        summary: "Gửi tin nhắn công việc liên tục lúc 22h-23h dễ gây burnout và làm nhân viên căng thẳng ngầm. Tập thói quen: dùng tính năng Hẹn giờ gửi tin (Schedule Send) vào 8h sáng hôm sau cho các việc không khẩn cấp.",
        action: "Dùng tính năng 'Schedule Send' trên Telegram/Zalo cho tin nhắn công việc nghĩ ra vào buổi tối.",
        questions: [
          q("Thói quen nào bảo vệ năng lượng đội ngũ tốt nhất khi sếp hay làm việc/nghĩ ý tưởng vào buổi tối?", ["Nhắn liên tục lúc 23h kèm 'mai xem cũng được'", "Soạn sẵn rồi hẹn giờ gửi (Schedule Send) vào 8h sáng hôm sau", "Gọi điện thẳng lúc nửa đêm", "Gửi vào nhóm chung để đỡ quên"], 1, "Khi sếp nhắn lúc tối, nhân viên vẫn mang tâm lý áp lực phải nghĩ đến việc."),
          q("Phân biệt việc khẩn cấp (gọi ngay) và việc bình thường (nhắn tin async)?", ["Mọi việc đều khẩn cấp", "Khẩn cấp là sự cố ảnh hưởng khách hàng/tiền bạc/hệ thống cần xử lý ngay; còn lại dùng kênh async", "Không có việc nào khẩn", "Tùy hứng"], 1, "Kỷ luật kênh giao tiếp giúp đội ngũ làm việc sâu tốt hơn."),
          q("Khi gửi tin nhắn công việc dài hơn 5 dòng, cách trình bày tốt nhất?", ["Viết liền một khối không dấu câu", "Dùng gạch đầu dòng, in đậm từ khóa quan trọng để đọc lướt 5 giây là nắm ý", "Viết toàn chữ in hoa", "Đổi sang file ảnh"], 1, "Dễ đọc là cách giảm ma sát giao tiếp nhanh nhất."),
          q("Văn hóa 'Im lặng sau giờ làm' mang lại lợi ích gì cho chính người quản lý?", ["Không ảnh hưởng gì", "Cho não thời gian hồi phục để hôm sau ra quyết định sáng suốt hơn và giữ được nhân sự giỏi lâu dài", "Làm nhân viên lười đi", "Bị mất kiểm soát"], 1, "Hiệu suất bền vững đi đôi với nhịp nghỉ ngơi hợp lý."),
          q("Nên thống nhất trước với đội ngũ điều gì về kênh liên lạc?", ["Không cần thống nhất", "SLA phản hồi: việc gấp gọi điện, việc trong ngày dùng Telegram/GapoWork, báo cáo cố định do bot gửi", "Ai thích nhắn đâu thì nhắn", "Tắt hết thông báo"], 1, "Thỏa thuận rõ giúp ai cũng yên tâm làm việc.")
        ]
      },
      {
        day: 27, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Trao quyền theo cấp độ trưởng thành (Situational Leadership)",
        summary: "Không quản lý mọi nhân viên bằng 1 công thức. Người mới -> chỉ dẫn cụ thể từng bước. Người cứng tay -> giao mục tiêu và khung tự quyết, chỉ kiểm tra đầu ra. Quản lý micromanage người giỏi sẽ làm họ nhanh nghỉ việc.",
        action: "Phân nhóm nhanh đội ngũ hiện tại để điều chỉnh mức độ kèm cặp phù hợp.",
        questions: [
          q("Với nhân viên mới chưa nắm chắc quy trình, phong cách quản lý phù hợp nhất là?", ["Thả hoàn toàn cho tự bơi", "Chỉ dẫn rõ ràng từng bước kèm kiểm tra nhanh định kỳ", "Mắng khi làm sai", "Không giao việc"], 1, "Người mới cần khung rõ ràng để xây sự tự tin ban đầu."),
          q("Với nhân sự Top đầu đã cứng tay và tự giác cao, điều nào dễ khiến họ chán nản nhất?", ["Được giao mục tiêu thách thức hơn", "Bị sếp soi từng bước nhỏ (micromanagement) không cần thiết", "Được khen công khai", "Được chia sẻ bức tranh lớn"], 1, "Người giỏi cần quyền tự chủ (Autonomy) để phát huy hết năng lực."),
          q("Trao quyền hiệu quả (Effective Delegation) khác với 'đẩy việc/bỏ mặc' ở điểm nào?", ["Không khác gì nhau", "Có chốt rõ kết quả kỳ vọng, nguồn lực hỗ trợ, ranh giới tự quyết và mốc kiểm tra lại", "Giao xong không bao giờ hỏi", "Vẫn tự làm lại toàn bộ"], 1, "Trao quyền có khung an toàn giúp cả sếp và nhân viên cùng yên tâm."),
          q("Dấu hiệu bạn đang bị 'nút thắt cổ chai' trong chính đội ngũ của mình?", ["Đội ngũ tự xử lý tốt việc thường ngày", "Mọi quyết định dù nhỏ nhất nhân viên đều phải chờ sếp gật đầu mới dám làm", "Có báo cáo tự động", "Họp 15 phút đúng giờ"], 1, "Nếu bạn nghỉ 2 ngày mà đội đứng hình, nghĩa là bạn chưa trao quyền đủ."),
          q("Cách phát triển nhanh nhất một trưởng nhóm kế cận?", ["Giữ kín toàn bộ bí quyết quản lý", "Giao thử phạm vi nhỏ có rủi ro kiểm soát được rồi phản hồi coaching sau", "Bắt họ làm hết việc vặt hành chính", "Không tin tưởng giao việc"], 1, "Trưởng thành đến từ trải nghiệm ra quyết định thật.")
        ]
      },
      {
        day: 28, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Chuyển hóa xung đột trực tuyến (Online Conflict)",
        summary: "Nhắn tin qua lại khi có bất đồng chỉ làm mọi thứ tệ hơn vì thiếu ngữ điệu và ánh mắt. Quy tắc 3 tin nhắn: nếu trao đổi qua chat quá 3 lượt vẫn chưa thông, hãy nhấc máy gọi ngay 5 phút.",
        action: "Áp dụng 'quy tắc 3 lượt tin nhắn' ngay khi thấy một cuộc thảo luận bắt đầu căng thẳng.",
        questions: [
          q("Quy tắc '3 lượt tin nhắn' trong làm việc từ xa là gì?", ["Mỗi ngày chỉ nhắn 3 tin", "Nếu tranh luận qua chat quá 3 lượt chưa hiểu ý nhau, chuyển ngay sang gọi điện/Meet để giải quyết dứt điểm", "Phải trả lời trong 3 giây", "Xóa tin nhắn sau 3 lượt"], 1, "Giọng nói giải quyết hiểu lầm trong 2 phút thay vì 2 tiếng gõ phím căng thẳng."),
          q("Tại sao xung đột qua tin nhắn rất dễ leo thang?", ["Do mạng lag", "Do người đọc thường tự áp giọng điệu tiêu cực vào câu chữ trung lập khi thiếu ngôn ngữ cơ thể", "Do bàn phím cứng", "Không dễ leo thang"], 1, "Thiếu tín hiệu phi ngôn ngữ tạo khoảng trống cho sự suy diễn."),
          q("Khi hai nhân sự đang tranh cãi gay gắt trên nhóm chung, quản lý nên làm gì?", ["Ngồi xem cho vui", "Dừng luồng chat trên nhóm và đưa cả hai vào cuộc gọi riêng ngắn để chốt hướng đi chung", "Chọn bênh 1 người ngay lập tức", "Thoát nhóm"], 1, "Không để tranh cãi cá nhân lan năng lượng xấu ra toàn đội."),
          q("Kỹ thuật hạ nhiệt nhanh trong cuộc gọi giải quyết mâu thuẫn?", ["Ai nói to hơn người đó thắng", "Nhắc lại mục tiêu chung của cả hai rồi hỏi 'Giờ mình cần làm gì tốt nhất cho mục tiêu này?'", "Lôi lỗi cũ năm ngoái ra", "Ngắt lời liên tục"], 1, "Hướng từ 'ai đúng ai sai' sang 'cách nào tốt nhất cho công việc'."),
          q("Sau khi đã gọi giải quyết xong, bước cuối cùng nên là?", ["Quên luôn", "Nhắn lại 1-2 dòng chốt thống nhất lên kênh chung để mọi người cùng rõ", "Nhắc lại lỗi cũ", "Không cần làm gì"], 1, "Ghi nhận kết quả thống nhất giúp tránh tranh cãi lặp lại.")
        ]
      },
      {
        day: 29, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Xây dựng tài liệu tự phục vụ (Self-Serve Knowledge Base)",
        summary: "Nếu nhân viên hỏi cùng 1 câu quá 3 lần (vd: quy trình xử lý hồ sơ, cách xem KPI), đừng trả lời lặp lại mãi. Đóng gói câu trả lời thành 1 ghi chú chuẩn hoặc nạp vào bot nội bộ để đội ngũ tự tra cứu.",
        action: "Gom 3 câu hỏi nhân viên hay hỏi nhất tuần qua vào 1 tin nhắn ghim hoặc tài liệu FAQ.",
        questions: [
          q("Lợi ích lớn nhất của Knowledge Base / FAQ nội bộ cho đội ngũ phân tán?", ["Trang trí cho đẹp", "Nhân viên tự tra cứu được ngay không phải chờ sếp, giúp sếp giải phóng thời gian lặp lại", "Để sa thải nhân viên", "Không có lợi ích"], 0 + 1, "Đây là đòn bẩy cực lớn khi quản lý quy mô nhiều PGD."),
          q("Dấu hiệu rõ nhất cho thấy cần tạo ngay 1 mục hướng dẫn chuẩn?", ["Một câu hỏi được lặp lại từ 3 lần trở lên bởi các nhân sự khác nhau", "Có nhân viên mới xin nghỉ", "Máy tính hết pin", "Cuối năm"], 1, "Quy tắc số 3 (Rule of 3) giúp tối ưu hóa vận hành cực nhanh."),
          q("Định dạng hướng dẫn nội bộ nào dễ dùng nhất trên điện thoại?", ["File PDF 40 trang chữ nhỏ", "Checklist từng bước ngắn gọn (kèm ảnh chụp màn hình nếu cần) hoặc nạp vào bot hỏi đáp", "Video quay màn hình 1 tiếng không chia đoạn", "Bản vẽ tay"], 1, "Nhân viên tuyến đầu cần câu trả lời trong 15 giây."),
          q("Khi quy trình thay đổi, việc quan trọng nhất cần làm với tài liệu cũ là?", ["Để nguyên đó", "Cập nhật ngay bản mới và đánh dấu ngày hiệu lực để tránh làm sai", "Tạo 5 bản trùng tên", "Xóa hết không báo ai"], 1, "Thông tin cũ gây sai sót nghiêm trọng hơn không có thông tin."),
          q("Ai nên tham gia đóng góp cập nhật bộ FAQ?", ["Chỉ mình sếp", "Khuyến khích các nhân sự cứng tay cập nhật các mẹo thực tế đã kiểm chứng", "Không ai cả", "Khách hàng"], 1, "Tài liệu sống được xây từ thực tế luôn hữu ích nhất.")
        ]
      },
      {
        day: 30, module: "LEAD", moduleName: "Môn 3: Hybrid Leadership & Digital Communication",
        title: "Tổng kết 30 Ngày: Hệ điều hành Quản lý Cá nhân",
        summary: "Chúc mừng ông đã đi hết hành trình 30 ngày! Kết hợp cả 3 trụ cột thành 1 hệ điều hành cá nhân: (1) AI Governance để tự động hóa an toàn & bền vững, (2) Data Storytelling để nhìn sớm điểm gãy, (3) Hybrid Leadership để giữ lửa và nâng tầm đội ngũ.",
        action: "Chọn ra 3 thói quen đắt giá nhất từ 30 ngày qua để duy trì thành nhịp làm việc cố định hằng tuần.",
        questions: [
          q("Ba trụ cột chiến lược giúp cấp quản lý kinh doanh bứt phá trong kỷ nguyên AI là?", ["Code nhanh, gõ phím khỏe, họp dài", "Kiểm soát/điều phối AI — Đọc vị quyết định từ dữ liệu — Lãnh đạo đội ngũ phân tán", "Chạy theo mọi trend công nghệ", "Tự làm hết mọi việc bằng tay"], 1, "Đây là bộ kỹ năng có tính đòn bẩy cao nhất cho cả hiện tại và tương lai."),
          q("Công cụ tự động hóa tốt nhất trong tay một người quản lý dùng để làm gì?", ["Thay thế hoàn toàn con người", "Giải phóng thời gian tay chân để quản lý tập trung vào phân tích, ra quyết định và coaching đội ngũ", "Gây áp lực lên nhân viên", "Chỉ để nghịch cho vui"], 1, "Công nghệ phục vụ con người và hiệu quả kinh doanh."),
          q("Nhịp rà soát cá nhân bền vững nhất để không bị tụt hậu?", ["Học 10 tiếng 1 ngày rồi bỏ cả tháng", "Duy trì nhịp tự học/cải tiến nhỏ đều đặn mỗi ngày và áp dụng ngay vào bài toán thật", "Chờ đến khi mất việc mới học", "Không cần học nữa"], 1, "Kỷ luật đều đặn luôn thắng sự bùng nổ ngắn hạn."),
          q("Khi gặp một vấn đề vận hành mới trong tương lai, bước tư duy đầu tiên nên là?", ["Hoảng loạn hỏi lung tung", "Phân tách vấn đề: phần nào chuẩn hóa/tự động hóa được, số liệu nào cần đo, và cần giao tiếp thế nào với đội ngũ", "Đổ lỗi cho thị trường", "Bỏ qua không xử lý"], 1, "Tư duy hệ thống giúp bạn bình tĩnh trước mọi quy mô lớn hơn."),
          q("Bạn đã sẵn sàng vận dụng Hệ điều hành Quản lý mới vào công việc hằng ngày?", ["Sẵn sàng!", "Rất sẵn sàng!", "Sẵn sàng nâng cấp mỗi ngày!", "Sẵn sàng tuyệt đối!"], 0, "Chúc mừng ông đã hoàn thành xuất sắc lộ trình 30 ngày!")
        ]
      }
    ];
  window.COURSES.push({
    id: "ai-lead-30",
    legacyStorageKey: "hoc_30_ngay_progress_v1",
    icon: "🤖",
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.14)",
    badge: "30 Ngày • Nền tảng",
    title: "Thực Chiến Quản Lý & AI",
    subtitle: "AI Governance, Data Storytelling & Hybrid Leadership cho Quản lý Khu vực",
    modules: [
      { id: "AI", label: "Môn 1: AI Governance (1–10)", short: "AI Gov" },
      { id: "DATA", label: "Môn 2: Data Storytelling (11–20)", short: "Data" },
      { id: "LEAD", label: "Môn 3: Hybrid Leadership (21–30)", short: "Leadership" }
    ],
    lessons: lessons
  });
})();
