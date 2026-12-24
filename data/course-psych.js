window.COURSES = window.COURSES || [];
(function() {
  function q(text, opts, ans, explain) {
    return { text, opts, ans, explain };
  }

  const lessons = [
    // =========================================================================
    // CHUYÊN ĐỀ 1: BẪY NHẬN THỨC & RA QUYẾT ĐỊNH (NGÀY 1–5)
    // =========================================================================
    {
      day: 1,
      module: "BIAS",
      moduleName: "Chuyên đề 1: Bẫy Nhận thức & Ra quyết định",
      title: "Bẫy Chi phí chìm (Sunk Cost) & Hào quang: Khi tình nghĩa che mờ nợ xấu",
      summary: "Chi phí chìm khiến bạn giữ một TPGD yếu chỉ vì đã đổ 1 năm kèm cặp; hiệu ứng Hào quang khiến bạn tin một 'chiến thần giải ngân' không thể làm ẩu thẩm định. Trong tài chính bán lẻ, hai thiên lệch này âm thầm nuôi lớn ổ nợ xấu DPD0/RFW trước khi bạn kịp nhận ra.",
      deepDive: [
        "**Cơ chế tâm lý:** Sunk Cost Fallacy xuất phát từ tâm lý sợ thừa nhận sai lầm quá khứ (Loss Aversion) — não coi việc dừng đầu tư là 'mất trắng' công sức cũ nên tiếp tục đổ thêm nguồn lực vào quyết định tệ. Halo Effect (Hiệu ứng Hào quang) xảy ra khi não dùng một điểm sáng nổi bật (doanh số cao, nhiệt tình, hay gắn bó lâu năm) để mặc định các mảng khác (kỷ luật thẩm định, đạo đức nghề, quản trị rủi ro) cũng tốt tương đương.",
        "**Biểu hiện tại 14 PGD:** Bạn chần chừ luân chuyển một TPGD đã 4 tháng liền vỡ RFW vì 'em nó theo mình từ ngày mở điểm, mình đã mất công đào tạo bao nhiêu'. Hoặc bạn duyệt nhanh hồ sơ ngoại lệ cho một PGD top 1 giải ngân vì 'bạn ấy uy tín lắm', đến kỳ thu hồi đầu tiên mới phát hiện hàng loạt hợp đồng nhảy thẳng DPD0.",
        "**Cách hóa giải thực chiến:** Áp dụng bài kiểm tra 'Zero-Base Decision': Tự hỏi 'Nếu hôm nay tôi mới nhận bàn giao Khu vực này và chưa từng quen ai, nhìn đúng bảng số 6 tháng, tôi có bổ nhiệm/gia hạn cho người này không?'. Tách bạch đánh giá con người thành từng trục độc lập (Giải ngân / Chất lượng nợ / Kỷ luật vận hành) — cấm dùng điểm 10 ở trục này để miễn kiểm tra ở trục kia."
      ],
      realCase: "Một TPGD gắn bó 2 năm, luôn xung phong gánh chỉ tiêu cuối tháng và rất lễ phép trên Zalo. Vì 'hào quang' doanh số, QLKV ít đi kiểm tra thực địa hồ sơ của điểm này. Đến quý 3, tỷ lệ RFW của điểm tăng vọt lên 6,8% do duyệt lỏng tài sản đảm bảo; dù đã thấy dấu hiệu từ tháng đầu, QLKV vẫn cho thêm '2 tháng cơ hội vì tiếc công đào tạo', khiến cả Khu vực mất thưởng quý.",
      keyTakeaways: [
        "Công sức đào tạo trong quá khứ là tiền đã tiêu — quyết định nhân sự chỉ được tính trên chi phí rủi ro của 90 ngày tới.",
        "Hiệu ứng Hào quang nguy hiểm nhất ở top performer: người chạy số nhanh nhất thường có áp lực cắt góc quy trình lớn nhất.",
        "Luôn tách ma trận đánh giá: Doanh số tốt chỉ được thưởng ở cột Doanh số, không phải 'kim bài miễn tử' cho kiểm soát DPD0/RFW."
      ],
      action: "Chọn 2 TPGD bạn đang 'nể tình' hoặc 'tin tưởng tuyệt đối' nhất trong 14 PGD. Mở số liệu RFW, DPD0 và tỷ lệ lỗi hồ sơ 3 tháng gần nhất của họ, rồi tự trả lời câu hỏi Zero-Base trong 10 phút.",
      questions: [
        q(
          "Một TPGD đã được bạn kèm cặp sát 8 tháng nhưng 4 tháng liên tiếp vẫn dưới 70% KPI và RFW vượt ngưỡng. Suy nghĩ nào dưới đây là biểu hiện rõ nhất của Sunk Cost Fallacy?",
          [
            "Kiểm tra xem địa bàn PGD đó có đang suy giảm nhu cầu hay không trước khi đổi người.",
            "Cố giữ thêm 1 quý nữa vì đã mất 8 tháng đào tạo, giờ thay người thì phí công sức cũ.",
            "Thiết lập PIP 30 ngày với 3 mốc định lượng rõ ràng, không đạt thì luân chuyển ngay.",
            "So sánh chi phí tuyển mới với chi phí cơ hội nếu điểm này tiếp tục âm KPI."
          ],
          1,
          "Giữ người vì 'tiếc 8 tháng đã đào tạo' là định nghĩa chuẩn của Sunk Cost Fallacy — để chi phí quá khứ không thể thu hồi chi phối quyết định tương lai."
        ),
        q(
          "PGD A luôn đứng Top 1 giải ngân toàn Khu vực 5 tháng liền. Khi nhận đề xuất nới ngoại lệ định giá từ TPGD A, bẫy Hào quang (Halo Effect) sẽ xúi bạn làm gì?",
          [
            "Kiểm tra chéo lịch sử DPD0 của các hồ sơ ngoại lệ mà PGD A từng duyệt trước đây.",
            "Tách riêng chỉ số giải ngân và chỉ số chất lượng nợ trước khi phê duyệt.",
            "Yêu cầu gửi đủ ảnh hiện trạng tài sản và thẩm định độc lập như mọi PGD khác.",
            "Duyệt nhanh hơn bình thường vì tin người bán giỏi và nhiệt tình sẽ tự kiểm soát rủi ro tốt."
          ],
          3,
          "Halo Effect khiến bạn đánh đồng năng lực bán hàng xuất sắc với năng lực kiểm soát rủi ro và sự tuân thủ, dẫn đến bỏ qua bước kiểm chứng."
        ),
        q(
          "Câu hỏi 'Zero-Base Decision' giúp phá vỡ bẫy Chi phí chìm theo cơ chế nào?",
          [
            "Nó buộc não bộ định giá quyết định chỉ dựa trên giá trị và rủi ro tương lai, cắt bỏ yếu tố lịch sử đã đầu tư.",
            "Nó giúp bạn nhớ lại toàn bộ công lao của nhân sự để cân bằng cảm xúc.",
            "Nó chuyển trách nhiệm quyết định sang phòng Nhân sự hoặc Giám đốc Vùng.",
            "Nó giúp trì hoãn quyết định thêm 1 tháng để thu thập thêm cảm nhận cá nhân."
          ],
          0,
          "Đặt giả định 'hôm nay mới nhận bàn giao' xóa sạch neo cảm xúc về công sức đã bỏ ra, buộc bạn nhìn thẳng vào hiệu quả thực tại và triển vọng sắp tới."
        ),
        q(
          "Để chống hiệu ứng Hào quang trong quản trị 14 PGD, nguyên tắc vận hành nào hiệu quả nhất?",
          [
            "Giảm tần suất kiểm tra hồ sơ của nhóm Top 3 PGD để dành thời gian cho nhóm Bottom 3.",
            "Chỉ đánh giá nhân sự dựa trên cảm nhận trực tiếp khi đi thị trường hàng tuần.",
            "Tách độc lập 3 trục đánh giá (Giải ngân – Chất lượng nợ – Tuân thủ) và kiểm tra xác suất đều cả Top lẫn Bottom.",
            "Hạn chế khen thưởng người đứng đầu để họ không tự mãn."
          ],
          2,
          "Đánh giá đa trục độc lập và kiểm tra xác suất cả nhóm Top giúp ngăn điểm sáng doanh số che khuất rủi ro tiềm ẩn ở các trục khác."
        ),
        q(
          "Bạn vừa nhận ra một phần mềm/quy trình tự viết tốn 3 tuần tối ưu nhưng anh em PGD thao tác chậm hơn cách cũ 40%. Cách xử lý KHÔNG rơi vào Sunk Cost là gì?",
          [
            "Ép 14 PGD dùng thêm 2 tháng nữa cho đỡ phí 3 tuần thức đêm code.",
            "Giữ nguyên công cụ nhưng bắt nhân viên làm thêm báo cáo phụ để bù thời gian.",
            "Giấu lỗi thiết kế và đổ lỗi cho nhân viên lười học công nghệ mới.",
            "Dừng triển khai hoặc cắt bỏ ngay phần rườm rà, chỉ giữ lại phần thực sự tiết kiệm thời gian cho PGD."
          ],
          3,
          "Sunk Cost không chỉ nằm ở con người mà còn ở công sức bạn đổ vào dự án/công cụ cá nhân. Dám dừng sớm khi thực tế chứng minh kém hiệu quả mới là bản lĩnh quản lý."
        )
      ]
    },
    {
      day: 2,
      module: "BIAS",
      moduleName: "Chuyên đề 1: Bẫy Nhận thức & Ra quyết định",
      title: "Bẫy Neo giữ (Anchoring) & Lạc quan mù (Planning Fallacy) khi chốt cam kết KPI",
      summary: "Con số đầu tiên xuất hiện trong cuộc họp sẽ kéo toàn bộ tư duy về phía nó, còn Planning Fallacy khiến cả bạn lẫn TPGD luôn lập kế hoạch theo kịch bản 'trời quang mây tạnh'. Kết quả là đầu tháng hô hào rất đẹp, ngày 20 mới tá hỏa vì vỡ tiến độ.",
      deepDive: [
        "**Cơ chế tâm lý:** Anchoring Bias (Thiên lệch Neo giữ) khiến bộ não bám chặt vào mốc số đầu tiên nghe thấy (ví dụ: con số Vùng giao hoặc kỷ lục tháng cao điểm cũ) rồi chỉ điều chỉnh loanh quanh mốc đó. Planning Fallacy (Ngụy biện Lập kế hoạch) của Kahneman & Tversky chỉ ra con người luôn dự báo theo 'góc nhìn bên trong' (Inside View — giả định mọi thứ suôn sẻ, không có nhân sự nghỉ việc, không tắc phê duyệt, khách không hủy kèo) và phớt lờ dữ liệu lịch sử thực tế.",
        "**Biểu hiện tại 14 PGD:** Đầu tháng, TPGD chốt cam kết 120% vì 'tháng này có 2 cộng tác viên mới và chương trình khuyến mãi ngon'. Họ quên mất trung bình 6 tháng qua PGD đó chỉ đạt 92%, tuần nào cũng có 20% khách hẹn rồi hủy, và 1 bạn nhân viên đang xin nghỉ phép 4 ngày. Phía ngược lại, khi Vùng ném ra con số neo quá cao đầu cuộc họp, bạn vô thức chỉ dám xin giảm 5–10% thay vì phản biện từ năng lực đáy.",
        "**Cách hóa giải thực chiến:** Dùng kỹ thuật 'Reference Class Forecasting' (Dự báo theo lớp tham chiếu — Outside View): Trước khi chốt cam kết tháng, đặt thẳng bảng trung bình 3 tháng & 6 tháng gần nhất của từng PGD lên bàn làm điểm neo gốc. Mọi cam kết vượt quá +15% so với trung bình lịch sử bắt buộc phải đi kèm danh sách nguồn lực mới cụ thể (số lead tăng thêm, tỷ lệ chuyển đổi dự kiến), không chấp nhận lời hứa 'sẽ cố gắng hơn'."
      ],
      realCase: "Họp giao ban đầu tháng 10, GĐ Vùng chốt neo: 'Tháng trước KV mình về 98%, tháng này thị trường ấm lên phải chốt 115%'. Ngay lập tức 10/14 TPGD đồng loạt đăng ký tăng 15–20% để đẹp lòng sếp. Đến ngày 18, tỷ lệ hoàn thành mới đạt 48% vì cả Khu vực quên tính 2 ngày bão lớn và việc 3 PGD đang thiếu định biên nhân sự, buộc QLKV phải gồng chạy nước rút trong hoảng loạn.",
      keyTakeaways: [
        "Ai đưa ra con số hợp lý kèm dữ liệu đầu tiên trong phòng họp, người đó kiểm soát điểm neo của cuộc thương lượng.",
        "Planning Fallacy luôn sinh ra từ 'Inside View' — thuốc giải duy nhất là 'Outside View' (số trung bình 3–6 tháng thực tế).",
        "Cam kết không có 'cầu nối nguồn lực' (tăng từ đâu, bao nhiêu lead, ai làm) chỉ là ước muốn, không phải kế hoạch."
      ],
      action: "Lấy bảng cam kết tháng hiện tại của 14 PGD, đặt cạnh cột 'Trung bình thực đạt 3 tháng gần nhất'. Khoanh đỏ mọi PGD cam kết cao hơn trung bình >15% và nhắn hỏi đúng 1 câu: 'Phần chênh này đến từ nguồn khách nào mới?'",
      questions: [
        q(
          "Một TPGD có thực đạt 6 tháng gần nhất dao động 80–90% nhưng đầu tháng tự tin cam kết 120% vì 'anh em đang rất quyết tâm'. Đây là biểu hiện điển hình của thiên lệch nào?",
          [
            "Planning Fallacy (Lạc quan mù theo góc nhìn bên trong).",
            "Sunk Cost Fallacy (Bẫy chi phí chìm).",
            "Recency Bias (Thiên lệch gần đây).",
            "Learned Helplessness (Bất lực học được)."
          ],
          0,
          "Planning Fallacy xảy ra khi người lập kế hoạch tin vào ý chí và kịch bản lý tưởng (Inside View) mà bỏ qua tỷ lệ nền lịch sử (Outside View)."
        ),
        q(
          "Kỹ thuật 'Reference Class Forecasting' (Outside View) yêu cầu bạn làm gì trước khi duyệt con số cam kết của một PGD?",
          [
            "Hỏi TPGD xem họ cảm thấy tự tin bao nhiêu phần trăm trên thang điểm 10.",
            "Lấy con số cao nhất lịch sử của PGD đó làm chuẩn bắt buộc.",
            "Đối chiếu với phân phối thực đạt 3–6 tháng gần nhất của chính PGD đó và các PGD cùng quy mô.",
            "Cộng thêm 10% dự phòng vào bất kỳ con số nào TPGD đưa ra."
          ],
          2,
          "Outside View kéo dự báo về mặt đất bằng cách neo vào dữ liệu lịch sử của nhóm tham chiếu tương đồng thay vì lời hứa chủ quan."
        ),
        q(
          "Trong cuộc họp giao chỉ tiêu với Vùng, GĐ Vùng mở lời bằng một con số neo cao bất thường (+25% so với tháng trước). Phản ứng tốt nhất để vô hiệu hóa Anchoring Bias là gì?",
          [
            "Xin giảm nhẹ xuống +20% để giữ hòa khí và thể hiện tinh thần nhận việc.",
            "Im lặng đồng ý rồi về chia đều áp lực xuống 14 PGD.",
            "Phản đối gay gắt ngay lập tức rằng con số đó bất khả thi.",
            "Tái neo (Re-anchor) bằng cách đưa ra dữ liệu năng lực cơ sở (baseline) 3 tháng và bóc tách phần tăng trưởng khả thi theo từng nguồn lực."
          ],
          3,
          "Cách chống neo hiệu quả nhất không phải mặc cả quanh neo của đối phương, mà là đặt một điểm neo mới dựa trên dữ liệu khách quan."
        ),
        q(
          "Khi nhận bản kế hoạch tháng của TPGD, dấu hiệu nào cho thấy kế hoạch đó ĐÃ khắc phục được Planning Fallacy?",
          [
            "TPGD cam kết làm việc xuyên cuối tuần không nghỉ để đạt số.",
            "Kế hoạch tính sẵn tỷ lệ rớt phễu thực tế, trừ ngày nghỉ/thiếu người và nêu rõ nguồn bù đắp cụ thể.",
            "Kế hoạch dùng ngôn từ mạnh mẽ, truyền cảm hứng cao cho đội ngũ.",
            "Con số mục tiêu cao hơn tháng trước đúng 20%."
          ],
          1,
          "Một kế hoạch thực tế luôn tính đến ma sát vận hành (tỷ lệ hủy, thiếu người, biến động mùa vụ) thay vì giả định mọi khâu đạt 100%."
        ),
        q(
          "Tại sao việc để TPGD tự đọc số cam kết trước khi QLKV công bố chỉ tiêu phân bổ thường dễ rơi vào bẫy Neo giữ ngược?",
          [
            "Vì QLKV sẽ quên mất chỉ tiêu tổng của Vùng giao.",
            "Vì TPGD không biết cách tính toán số học cơ bản.",
            "Vì TPGD có xu hướng neo thấp để giữ vùng an toàn (sandbagging), kéo kỳ vọng của cả cuộc thảo luận đi xuống.",
            "Vì điều đó vi phạm quy trình họp khu vực."
          ],
          2,
          "Anchoring hoạt động cả hai chiều: nếu để đối phương neo quá thấp trước mà không có baseline dữ liệu, cuộc đàm phán sẽ bị kéo xuống quanh mốc an toàn đó."
        )
      ]
    },
    {
      day: 3,
      module: "BIAS",
      moduleName: "Chuyên đề 1: Bẫy Nhận thức & Ra quyết định",
      title: "Thiên lệch Gần đây (Recency Bias): Quyết định bằng xác suất thay vì hoảng loạn sau 1 tuần xấu",
      summary: "Não người định giá sự kiện xảy ra hôm qua nặng gấp nhiều lần chuỗi dữ liệu 3 tháng. Chỉ sau một tuần giải ngân tụt hoặc 3 hợp đồng nhảy nhóm, QLKV rất dễ bẻ lái chiến lược đột ngột, làm loạn nhịp cả 14 PGD.",
      deepDive: [
        "**Cơ chế tâm lý:** Recency Bias (Thiên lệch Gần đây) kết hợp với Base Rate Neglect (Bỏ qua tỷ lệ nền) khiến bộ não coi nhiễu ngắn hạn (noise) là xu hướng dài hạn (signal). Về mặt tiến hóa, não ưu tiên mối đe dọa trước mắt để sinh tồn, nhưng trong quản trị vận hành chuỗi, phản ứng thái quá với biến động 5–7 ngày tạo ra 'hiệu ứng roi da' (Bullwhip Effect) khiến tuyến đầu kiệt sức vì đổi lệnh liên tục.",
        "**Biểu hiện tại 14 PGD:** Tuần 1 đầu tháng rơi vào mưa bão, giải ngân toàn Khu vực chỉ đạt 14% kế hoạch tháng. Ngay tối Chủ nhật, QLKV hoảng loạn đổi toàn bộ kịch bản bán hàng, ép 14 PGD báo cáo theo giờ trên Zalo và đòi thay cách tiếp cận khách. Hoặc một PGD đang ổn định 5 tháng bỗng dính 2 ca nợ xấu ngẫu nhiên trong tuần, liền bị đánh giá là 'mất kiểm soát rủi ro'.",
        "**Cách hóa giải thực chiến:** Áp dụng quy tắc 'Phân tách Tín hiệu & Nhiễu' (Signal vs. Noise): Không bao giờ đổi cấu trúc vận hành chỉ dựa trên 1 điểm dữ liệu tuần. Luôn xem biểu đồ trung bình trượt 4 tuần (4-week rolling average) và tỷ lệ nền (Base Rate) trước khi ra lệnh. Phân loại vấn đề thành 2 ngăn: Nhiễu ngoại cảnh (thời tiết, kỳ nghỉ, biến động ngẫu nhiên) thì giữ vững nhịp phễu; Tín hiệu gãy cấu trúc (tỷ lệ chuyển đổi giảm 3 tuần liên tiếp, hoạt động đầu vào tụt sâu) mới can thiệp mạnh."
      ],
      realCase: "Tuần 2 tháng 8, 4 PGD ven biển tụt 35% lượt khách đến quầy vì áp thấp nhiệt đới. Thay vì nhìn dữ liệu hoạt động telesale vẫn giữ nguyên và tỷ lệ chốt trên khách tiếp cận không giảm, QLKV bị Recency Bias chi phối bởi bảng đỏ cuối tuần, lập tức yêu cầu họp khẩn 2 tiếng tối thứ Hai và thay đổi chính sách chia data. Cả đội mất thêm 2 ngày loay hoay làm quen quy định mới đúng lúc trời nắng trở lại.",
      keyTakeaways: [
        "Một tuần đỏ là 'dữ liệu cần soi', chưa phải 'bản án' để đập đi làm lại quy trình.",
        "Luôn so sánh kết quả tuần này với đường trung bình trượt 4 tuần (Rolling 4W) và tỷ lệ đầu vào (Lead/Cuộc gọi) trước khi kết luận.",
        "Phản ứng giật cục của sếp tạo ra chi phí chuyển đổi (switching cost) lớn hơn nhiều so với chính tuần tụt số đó."
      ],
      action: "Mở bảng theo dõi 4 tuần gần nhất của 14 PGD. Chọn 1 PGD tuần vừa rồi đỏ nhất và kiểm tra xem đó là 'nhiễu 1 tuần' hay 'tín hiệu trượt dốc 3–4 tuần liên tiếp' trước khi nhắn bất kỳ chỉ đạo nào.",
      questions: [
        q(
          "PGD B có tỷ lệ duyệt và giải ngân ổn định 102–108% suốt 4 tháng. Tuần này điểm tụt xuống 65% do 2 nhân viên bị sốt xuất huyết nghỉ cùng lúc. Quyết định nào tránh được Recency Bias?",
          [
            "Đưa TPGD B vào diện cảnh báo năng lực ngay trong cuộc họp tuần.",
            "Yêu cầu PGD B thay đổi toàn bộ kịch bản tư vấn khách hàng.",
            "Nhận diện đây là nhiễu nguồn lực ngắn hạn, điều phối hỗ trợ tạm thời và giữ nguyên quy trình đang chạy tốt.",
            "Cắt giảm chỉ tiêu 3 tháng tới của PGD B vì cho rằng phong độ đã đi xuống."
          ],
          2,
          "Tỷ lệ nền 4 tháng rất tốt và nguyên nhân là cú sốc nhân sự tạm thời (nhiễu), không phải lỗi cấu trúc vận hành hay năng lực quản lý."
        ),
        q(
          "Tại sao hiện tượng 'Base Rate Neglect' (bỏ qua tỷ lệ nền) lại nguy hiểm khi bạn đọc báo cáo DPD0 hàng tuần?",
          [
            "Vì bạn dễ phóng đại 2–3 ca quá hạn mới phát sinh mà quên tính trên tổng quy mô danh mục giải ngân đã tăng gấp đôi.",
            "Vì bạn sẽ không còn muốn thu hồi nợ nữa.",
            "Vì tỷ lệ nền luôn bằng 0% trong ngành tài chính bán lẻ.",
            "Vì nó làm tăng chi phí marketing của PGD."
          ],
          0,
          "Nhìn số tuyệt đối mới phát sinh mà bỏ qua mẫu số (tổng danh mục) và tỷ lệ nền lịch sử khiến bạn đánh giá sai mức độ rủi ro thực sự."
        ),
        q(
          "Công cụ dữ liệu nào giúp QLKV lọc bỏ Recency Bias hiệu quả nhất khi theo dõi 14 PGD?",
          [
            "Chỉ xem bảng xếp hạng doanh số của ngày hôm qua lúc 18h.",
            "Biểu đồ trung bình trượt 4 tuần (4-week rolling average) kết hợp chỉ số đầu vào phễu bán hàng.",
            "Đọc tin nhắn báo cáo cảm tính cuối ngày của TPGD trên Zalo.",
            "Chỉ xem kết quả vào ngày 30 cuối tháng."
          ],
          1,
          "Trung bình trượt 4 tuần làm mượt biến động ngẫu nhiên ngắn hạn, còn chỉ số đầu vào giúp nhận biết sớm sự gãy nhịp thực sự."
        ),
        q(
          "Hậu quả lớn nhất khi QLKV liên tục đổi chiến thuật sau mỗi tuần số xấu là gì?",
          [
            "TPGD cảm thấy QLKV rất năng động và sáng tạo.",
            "Giám đốc Vùng sẽ tự động giảm chỉ tiêu cho Khu vực.",
            "Chi phí điện nước tại PGD tăng cao.",
            "Nhân viên mất niềm tin vào tính nhất quán của chiến lược, kiệt sức vì đổi hướng liên tục và không kịp đo lường hiệu quả thật."
          ],
          3,
          "Đổi lệnh giật cục tạo hiệu ứng roi da: đội ngũ tốn năng lượng thích nghi với mệnh lệnh mới thay vì thực thi đều đặn để tạo chuyển đổi."
        ),
        q(
          "Dấu hiệu nào cho thấy một đợt tụt số ĐÃ là 'tín hiệu gãy cấu trúc' (Signal) cần can thiệp mạnh chứ không còn là nhiễu?",
          [
            "Số giải ngân giảm mạnh trong 3 ngày mưa bão liên tiếp.",
            "Một khách hàng VIP bất ngờ hoãn ký hợp đồng sang tuần sau.",
            "Số lượng cuộc gọi/tư vấn đầu vào và tỷ lệ chuyển đổi cùng giảm liên tục 3 tuần bất chấp điều kiện thị trường bình thường.",
            "Một PGD đứng hạng 10 trong tuần đầu tháng sau khi tháng trước đứng hạng 2."
          ],
          2,
          "Khi cả chỉ số dẫn dắt (đầu vào) lẫn tỷ lệ chuyển đổi đều suy giảm kéo dài nhiều tuần trong điều kiện bình thường, đó là tín hiệu hệ thống đang có vấn đề thật."
        )
      ]
    },
    {
      day: 4,
      module: "BIAS",
      moduleName: "Chuyên đề 1: Bẫy Nhận thức & Ra quyết định",
      title: "Tâm lý bầy đàn & Đổ lỗi tập thể: Bẻ gãy 'bất lực học được' khi cả vùng tụt số",
      summary: "Khi 10/14 PGD cùng đỏ, tâm lý bầy đàn nhanh chóng tạo ra một 'chân lý giả': thị trường chết rồi, cố cũng vô ích. Nếu QLKV không bẻ gãy trạng thái Bất lực học được (Learned Helplessness) này sớm, cả Khu vực sẽ tự buông súng từ ngày 20.",
      deepDive: [
        "**Cơ chế tâm lý:** Social Proof (Bằng chứng xã hội) và Groupthink khiến nhân sự nhìn sang PGD bên cạnh để hợp thức hóa việc không đạt số ('ai cũng tụt chứ riêng gì em'). Khi cảm giác nỗ lực không đổi được kết quả lặp lại vài lần, đội ngũ rơi vào Learned Helplessness (Bất lực học được — Martin Seligman) và Diffusion of Responsibility (Khuếch tán trách nhiệm): mọi người đều chờ thị trường tự hồi phục hoặc chờ HO tung chính sách mới thay vì chủ động hành động.",
        "**Biểu hiện tại 14 PGD:** Trong nhóm Zalo Khu vực, một TPGD than 'tháng này khách hỏi ít lắm anh ơi, kinh tế khó'. Ngay lập tức 6–7 điểm khác thả tim, nhắn 'bên em cũng y chang'. Chỉ sau 15 phút, bầu không khí cả 14 PGD chuyển sang phòng thủ, tìm lý do bên ngoài (đối thủ phá giá, lãi suất, thời tiết) để bảo vệ cái tôi.",
        "**Cách hóa giải thực chiến:** Áp dụng chiến thuật 'Bright Spot' (Điểm sáng lệch chuẩn) & 'Micro-Win' (Chiến thắng vi mô). Không bao giờ tranh cãi tay đôi với cả đám đông về việc thị trường khó hay dễ. Hãy công nhận khó khăn khách quan trong 1 câu, rồi chiếu đèn ngay vào 1–2 PGD hoặc 2–3 nhân viên vẫn chốt được đơn ngay trong tuần khó đó — mổ xẻ đúng hành vi cụ thể họ đã làm khác đi. Sau đó thu nhỏ mục tiêu về từng chặng 48 giờ để đội ngũ lấy lại cảm giác 'mình kiểm soát được kết quả'."
      ],
      realCase: "Giữa tháng 5, toàn Vùng tụt 20% lượng hồ sơ mới. Trong cuộc họp tuần, 9 TPGD đồng thanh đề xuất xin Vùng giảm chỉ tiêu vì 'thị trường đóng băng'. Thay vì mắng đội ngũ yếu tinh thần hay hùa theo kêu khó, QLKV chiếu dữ liệu của PGD số 7 — địa bàn tương đương nhưng vẫn đạt 104% tiến độ nhờ gọi lại 100% tệp khách cũ tất toán 6 tháng trước. Cả phòng im phăng phắc vì 'lời bào chữa tập thể' vừa bị chứng minh là không tuyệt đối.",
      keyTakeaways: [
        "Càng đông người cùng tụt số, cái cớ bên ngoài càng có sức lây lan mạnh — phải chặn ngay vòng lặp than vãn tập thể.",
        "Một 'Điểm sáng' (Bright Spot) có thật trong chính Khu vực có sức thuyết phục gấp 10 lần bài diễn văn truyền lửa của sếp.",
        "Phá vỡ 'Bất lực học được' bằng mục tiêu nhỏ 48 giờ nằm hoàn toàn trong quyền kiểm soát (số cuộc gọi, số khách cũ tái tiếp cận)."
      ],
      action: "Tìm ra 1 'Bright Spot' (1 PGD hoặc 1 cá nhân có tỷ lệ chuyển đổi/thu hồi nợ tốt nhất tuần này dù bối cảnh khó). Gọi hỏi đúng 2 việc họ làm khác số đông và chia sẻ ngắn gọn 5 dòng vào nhóm KV.",
      questions: [
        q(
          "Hiện tượng 'Diffusion of Responsibility' (Khuếch tán trách nhiệm) biểu hiện rõ nhất trong tình huống nào tại Khu vực 14 PGD?",
          [
            "Một TPGD chủ động nhận lỗi và đưa phương án khắc phục khi điểm mình đỏ.",
            "Hai PGD cạnh nhau thi đua xem ai về đích sớm hơn.",
            "QLKV chia rõ trách nhiệm từng PGD theo từng tuần.",
            "Cả 14 PGD đều tụt tiến độ nên mỗi TPGD cảm thấy áp lực cá nhân nhẹ đi vì 'cả vùng đều vậy'."
          ],
          3,
          "Khi thất bại mang tính tập thể, cảm giác trách nhiệm cá nhân bị pha loãng — ai cũng thấy mình 'bình thường' vì số đông cũng không đạt."
        ),
        q(
          "Khi nhóm Zalo KV bắt đầu xuất hiện chuỗi tin nhắn than thở 'tháng này thị trường chết hẳn rồi anh ơi' từ 4–5 TPGD, phản ứng nào của QLKV hiệu quả nhất?",
          [
            "Mắng thẳng trên nhóm rằng ai kêu khó thì viết đơn nghỉ việc.",
            "Ghi nhận thị trường đang chững, rồi đưa ngay ví dụ 1 PGD/cá nhân vẫn ra đơn tuần này kèm đúng 1 hành động cụ thể để cả nhóm nhân bản.",
            "Im lặng không trả lời để mọi người tự nguôi ngoai.",
            "Hùa theo: 'Đúng rồi, anh cũng thấy Vùng giao chỉ tiêu vô lý quá'."
          ],
          1,
          "Kỹ thuật Bright Spot vừa không phủ nhận thực tế, vừa lập tức phá vỡ niềm tin tập thể rằng 'không thể làm được'."
        ),
        q(
          "Tại sao việc chia mục tiêu thành các chiến thắng vi mô (Micro-Win) trong 48 giờ lại chữa được trạng thái 'Bất lực học được'?",
          [
            "Vì nó giúp nhân viên lấy lại cảm giác kiểm soát (agency): hành động hôm nay tạo ra kết quả đo được ngay, phá vỡ suy nghĩ 'làm cũng vô ích'.",
            "Vì nó làm giảm tổng chỉ tiêu cả tháng xuống một nửa.",
            "Vì nó giúp QLKV có thêm nhiều biểu đồ để báo cáo lên HO.",
            "Vì nhân viên thích được giao nhiều việc lặt vặt hơn."
          ],
          0,
          "Learned Helplessness sinh ra khi người ta thấy nỗ lực tách rời khỏi kết quả. Micro-Win nối lại dây liên kết giữa hành động và thành quả."
        ),
        q(
          "Sai lầm phổ biến nhất của quản lý khi đối mặt với 'Tâm lý bầy đàn đổ lỗi thị trường' là gì?",
          [
            "Phân tích dữ liệu theo từng địa bàn cụ thể.",
            "Mời người đang làm tốt nhất chia sẻ cách làm thực tế.",
            "Tranh cãi lý thuyết với đám đông xem thị trường có thật sự khó hay không.",
            "Chuyển trọng tâm từ yếu tố ngoài tầm kiểm soát sang hành động trong tầm kiểm soát."
          ],
          2,
          "Tranh cãi 'thị trường khó hay dễ' là cuộc chiến không thể thắng về mặt tâm lý và chỉ khiến đội ngũ càng đoàn kết chống lại sếp."
        ),
        q(
          "Nếu toàn Khu vực 14 PGD thực sự không có PGD nào đạt 100%, bạn vẫn có thể tìm 'Bright Spot' ở đâu?",
          [
            "Bỏ qua kỹ thuật Bright Spot vì không có ai hoàn hảo.",
            "Soi xuống từng khâu nhỏ trong phễu: PGD có tỷ lệ chốt khách cũ cao nhất, cá nhân có tỷ lệ thu DPD0 tốt nhất, hoặc ngày có năng suất cao nhất.",
            "Tự bịa ra một câu chuyện thành công ở khu vực khác để khích lệ.",
            "Chờ đến tháng sau thị trường tốt lên mới họp."
          ],
          1,
          "Bright Spot không nhất thiết là người đạt 100% tổng KPI; đó có thể là điểm sáng ở một khâu cụ thể (telesale, khách cũ, thu nợ) để nhân rộng."
        )
      ]
    },
    {
      day: 5,
      module: "BIAS",
      moduleName: "Chuyên đề 1: Bẫy Nhận thức & Ra quyết định",
      title: "Kỹ thuật Pre-Mortem: Bóc trước kịch bản vỡ trận trước khi giao mục tiêu tháng",
      summary: "Thay vì chờ cuối tháng họp 'rút kinh nghiệm' (Post-Mortem) khi ván đã đóng thuyền, Pre-Mortem buộc cả đội giả định tháng này ĐÃ THẤT BẠI THẢM HẠI ngay từ ngày mùng 1 để lôi hết rủi ro ẩn ra ánh sáng mà không ai ngại mất mặt.",
      deepDive: [
        "**Cơ chế tâm lý:** Trong các buổi họp lập kế hoạch thông thường, Groupthink và tâm lý nể nang khiến không ai dám làm 'người gàn dở' chỉ ra lỗ hổng. Kỹ thuật Pre-Mortem (Gary Klein) sử dụng 'Prospective Hindsight' (Tầm nhìn hồi cố tương lai): khi bạn đặt giả định 'Hôm nay là ngày 30 và Khu vực chúng ta đã vỡ trận, chỉ đạt 78% KPI và RFW vượt trần — hãy viết ra 3 lý do khiến chuyện đó xảy ra', não bộ được 'cấp phép hợp pháp' để phản biện, tăng khả năng phát hiện rủi ro lên đến 30%.",
        "**Biểu hiện tại 14 PGD:** Đầu tháng ai cũng gật gù 'kế hoạch anh đưa ra rất ổn, bọn em triển khai được'. Không ai dám nói trước rằng: 'Điểm em tuần 2 có 2 bạn nghỉ cưới', 'Tồn data MKT toàn số cũ chưa lọc', hay 'Quy trình thẩm định mới đang chậm'. Đến tuần 3 mọi thứ nổ cùng lúc thì mới thốt lên 'em đã thấy lo từ đầu tháng rồi'.",
        "**Cách hóa giải thực chiến:** Dành đúng 15 phút cuối buổi họp chốt kế hoạch tháng để chạy Pre-Mortem. Bước 1: Yêu cầu 14 TPGD tự viết độc lập (tránh hùa theo nhau) 2 nguyên nhân hàng đầu có thể làm PGD mình vỡ chỉ tiêu tháng này. Bước 2: Gom lại thành Top 3 rủi ro lớn nhất toàn Khu vực. Bước 3: Gắn ngay 'Cơ chế kích hoạt sớm' (If-Then Trigger) — ví dụ: 'Nếu đến ngày 10 tỷ lệ duyệt dưới 35%, kích hoạt ngay gói lọc khách cũ tái vay'."
      ],
      realCase: "Trước mùa cao điểm cuối năm, thay vì hô hào quyết tâm, QLKV chạy 15 phút Pre-Mortem với 14 TPGD: 'Giả sử hết tháng 12 chúng ta vỡ RFW và hụt 15% giải ngân, vì sao?'. Ba TPGD lập tức chỉ ra rủi ro bị nghẽn khâu duyệt hồ sơ cuối tuần và việc nhân viên mới dễ duyệt ẩu chạy thưởng Tết. QLKV thiết kế sẵn cơ chế duyệt chéo và mốc cảnh báo ngày 12, giúp Khu vực về 106% mà RFW vẫn trong vùng xanh.",
      keyTakeaways: [
        "Pre-Mortem hợp pháp hóa tiếng nói phản biện: người chỉ ra rủi ro trở thành người thông minh, không phải kẻ bàn lùi.",
        "Luôn cho từng TPGD viết rủi ro độc lập trong 3 phút trước khi mở mic thảo luận để tránh bị ảnh hưởng bởi người nói đầu tiên.",
        "Pre-Mortem chỉ có giá trị khi kết thúc bằng kịch bản 'Nếu X xảy ra vào ngày Y -> Làm ngay Z' (If-Then Trigger)."
      ],
      action: "Viết ra giấy kịch bản Pre-Mortem của riêng bạn cho tháng hiện tại: 'Giả sử ngày 30 tháng này Khu vực 5.6 vỡ mục tiêu, đâu là 3 nguyên nhân có xác suất cao nhất?' và đặt 1 mốc cảnh báo sớm cho từng nguyên nhân.",
      questions: [
        q(
          "Điểm khác biệt tâm lý cốt lõi khiến Pre-Mortem hiệu quả hơn câu hỏi 'Anh em thấy kế hoạch này có rủi ro gì không?' là gì?",
          [
            "Pre-Mortem giả định thất bại ĐÃ xảy ra, giúp xóa bỏ tâm lý ngại 'gở miệng' hoặc ngại phản đối sếp, kích hoạt tư duy truy tìm nguyên nhân.",
            "Pre-Mortem tốn ít thời gian hơn và không cần sự tham gia của TPGD.",
            "Pre-Mortem giúp QLKV đổ lỗi trước cho TPGD nếu cuối tháng không đạt.",
            "Pre-Mortem tạo ra tâm lý bi quan để đội ngũ giảm bớt kỳ vọng."
          ],
          0,
          "Hỏi 'có rủi ro gì không' dễ bị im lặng vì sợ mang tiếng tiêu cực; giả định 'đã thất bại rồi, hãy giải thích vì sao' biến việc tìm lỗ hổng thành nhiệm vụ chính thức."
        ),
        q(
          "Tại sao trong bước đầu của buổi Pre-Mortem với 14 TPGD, bạn nên yêu cầu mọi người viết câu trả lời độc lập (vào chat/giấy) trước khi thảo luận?",
          [
            "Để kiểm tra tốc độ gõ phím của các TPGD.",
            "Vì họp trực tuyến không cho phép nhiều người nói cùng lúc.",
            "Để lưu lại bằng chứng kỷ luật nếu sau này họ làm sai.",
            "Để ngăn chặn hiệu ứng Neo giữ và Tâm lý bầy đàn từ ý kiến của 1–2 người phát biểu đầu tiên."
          ],
          3,
          "Viết độc lập trước khi công bố giúp thu thập đủ 14 góc nhìn thật mà không bị người nói to nhất hoặc thâm niên nhất dẫn dắt."
        ),
        q(
          "Một phiên Pre-Mortem sẽ trở thành 'buổi than vãn vô ích' nếu thiếu đầu ra nào sau đây?",
          [
            "Biên bản ghi rõ tên từng người đã phát biểu.",
            "Bài phát biểu truyền động lực dài 20 phút của QLKV.",
            "Các kịch bản 'If-Then Trigger' (dấu hiệu cảnh báo sớm + hành động ứng phó định sẵn + người chịu trách nhiệm).",
            "Sự đồng thuận 100% rằng chỉ tiêu tháng này quá cao."
          ],
          2,
          "Nhìn thấy rủi ro mà không gắn với ngưỡng kích hoạt hành động sớm (If-Then) thì khi rủi ro xảy ra mọi người vẫn lúng túng như cũ."
        ),
        q(
          "Pre-Mortem đặc biệt hiệu quả trong việc hóa giải thiên lệch nào mà chúng ta đã học ở Ngày 2?",
          [
            "Sunk Cost Fallacy.",
            "Planning Fallacy (Lạc quan mù khi lập kế hoạch).",
            "Halo Effect.",
            "Recency Bias."
          ],
          1,
          "Planning Fallacy chỉ nhìn kịch bản mọi thứ suôn sẻ; Pre-Mortem ép bộ não đi ngược lại để soi thẳng vào các điểm gãy thực tế."
        ),
        q(
          "Bạn nên áp dụng Pre-Mortem vào thời điểm nào để đạt hiệu quả cao nhất trong chu kỳ điều hành Khu vực?",
          [
            "Chỉ dùng khi báo cáo lên Ban Giám đốc cuối năm.",
            "Vào ngày 29 cuối tháng khi thấy chắc chắn không đạt KPI.",
            "Chỉ áp dụng sau khi một PGD vừa bị kỷ luật.",
            "Ngay sau khi chốt bản nháp kế hoạch tháng/chiến dịch mới, trước khi bắt đầu triển khai."
          ],
          3,
          "Pre-Mortem phải chạy trước khi khởi phát hành động — lúc chi phí phòng ngừa và điều chỉnh còn rất thấp."
        )
      ]
    },

    // =========================================================================
    // CHUYÊN ĐỀ 2: THUYẾT PHỤC, MANAGING UP & ĐỘNG LỰC (NGÀY 6–10)
    // =========================================================================
    {
      day: 6,
      module: "PERS",
      moduleName: "Chuyên đề 2: Thuyết phục, Managing Up & Động lực",
      title: "Cialdini ngược: Phòng thủ trước lời xin khất, viện cớ & gây áp lực cảm xúc",
      summary: "Các nguyên lý thuyết phục của Cialdini không chỉ do bạn dùng — chính nhân viên, TPGD và đôi khi cả đồng nghiệp HO cũng đang (vô thức hoặc cố ý) dùng chúng lên bạn mỗi ngày để xin khất chỉ tiêu, xin duyệt ngoại lệ hoặc đẩy việc ngược lên sếp.",
      deepDive: [
        "**Cơ chế tâm lý:** Robert Cialdini chỉ ra 6 đòn bẩy ảnh hưởng mạnh nhất: Đáp trả (Reciprocity), Thiện cảm (Liking), Bằng chứng xã hội (Social Proof), Khan hiếm/Khẩn cấp (Scarcity), Thẩm quyền (Authority) và Nhất quán (Consistency). Khi áp dụng góc nhìn 'Cialdini ngược' (Phòng thủ), quản lý nhận ra phần lớn các quyết định mềm lòng sai lầm đều đến từ 3 đòn đánh cảm xúc: Đánh vào Thiện cảm ('em coi anh như anh trai'), Đánh vào Sự khẩn cấp giả ('khách sắp đi sang đối thủ rồi, anh duyệt gấp trong 5 phút'), và Đánh vào Lòng biết ơn/Đáp trả ('tháng trước em đã cày hết mình cho KV rồi, tháng này anh linh động cho em').",
        "**Biểu hiện tại 14 PGD:** 17h45 thứ Sáu, một TPGD gọi điện giọng gấp gáp: 'Anh ơi duyệt nhanh cho em ca ngoại lệ này, khách đang ngồi quầy chuẩn bị bỏ đi, tháng trước em cũng gánh 130% số cho Khu vực rồi'. Bạn vừa ngại mất lòng (Liking + Reciprocity), vừa bị ép thời gian (Scarcity), thế là bấm duyệt mà chưa kịp soi kỹ rủi ro.",
        "**Cách hóa giải thực chiến:** Dùng kỹ thuật 'Gọi tên đòn bẩy trong đầu + Tách thời gian ra khỏi quyết định'. Bất cứ khi nào ai đó tạo áp lực khẩn cấp giả ('phải quyết ngay trong 5 phút'), nguyên tắc mặc định của bạn là: 'Nếu buộc phải trả lời ngay bây giờ thì câu trả lời là KHÔNG; còn nếu muốn anh xem xét duyệt, cho anh 20 phút soi đủ hồ sơ'. Ghi nhận tình cảm/công sức cũ bằng lời nói rõ ràng, nhưng giữ cứng ranh giới tiêu chuẩn rủi ro."
      ],
      realCase: "Một TPGD thân thiết nhắn riêng lúc 21h: 'Anh ơi tuần này cho em xin khất báo cáo kiểm tra hồ sơ sang thứ Tư nhé, mấy hôm nay em ốm mà vẫn cố chạy số cùng anh em'. Trước đây QLKV hay mềm lòng cho qua vì nể (Liking + Reciprocity). Lần này QLKV nhắn lại: 'Anh ghi nhận em đang mệt mà vẫn cố gắng. Em nghỉ sớm giữ sức đi, phần kiểm tra hồ sơ anh nhờ bạn phó/kiểm soát hỗ trợ chốt đúng hạn ngày mai để không dồn tồn rủi ro'. Vừa giữ tình cảm, vừa không phá vỡ kỷ luật.",
      keyTakeaways: [
        "Sự khẩn cấp nhân tạo ('duyệt gấp không mất khách') là cái bẫy phổ biến nhất để vượt qua hàng rào kiểm soát rủi ro.",
        "Công lao tháng trước được trả bằng thưởng và sự ghi nhận — không được quy đổi thành quyền làm sai quy trình tháng này.",
        "Luôn tách 'Thấu hiểu cảm xúc' (mềm) khỏi 'Tiêu chuẩn quyết định' (cứng)."
      ],
      action: "Nhớ lại 1 lần gần nhất bạn đã 'mềm lòng' đồng ý một yêu cầu mà sau đó thấy hối hận. Xác định xem đối phương đã kích hoạt đòn bẩy nào của Cialdini (Thiện cảm, Đáp trả, Khẩn cấp hay Số đông) và viết sẵn 1 câu từ chối giữ chuẩn cho lần sau.",
      questions: [
        q(
          "17h50, một TPGD nhắn gấp: 'Khách đang đứng dậy đòi sang đối thủ rồi, anh duyệt nhanh ngoại lệ định giá này giúp em trong 3 phút nhé!'. Đòn bẩy tâm lý nào đang được kích hoạt lên bạn?",
          [
            "Authority — dùng quyền lực cấp trên để ép bạn.",
            "Consistency — buộc bạn phải giữ lời hứa cũ.",
            "Scarcity / Khẩn cấp nhân tạo — ép não tắt tư duy phân tích để ra quyết định vội.",
            "Halo Effect — dùng vẻ ngoài để thuyết phục."
          ],
          2,
          "Giới hạn thời gian siêu ngắn ('trong 3 phút, sắp mất khách') là dạng Scarcity/Urgency khiến hệ thống tư duy phản biện bị vô hiệu hóa."
        ),
        q(
          "Khi bị đặt vào tình huống ép duyệt gấp thiếu thông tin, câu phản hồi nào thể hiện bản lĩnh phòng thủ chuẩn mực nhất?",
          [
            "'Nếu phải quyết trong 3 phút khi chưa đủ thông tin thì anh buộc phải từ chối. Gửi đủ 3 ảnh thẩm định, anh xử lý trong 15 phút.'",
            "Tắt máy không nghe điện thoại để khỏi phải từ chối.",
            "Duyệt luôn lần này rồi nhắn nhắc nhở rút kinh nghiệm sau.",
            "Mắng TPGD vì tội làm việc thiếu chuyên nghiệp vào cuối giờ."
          ],
          0,
          "Tuyên bố rõ nguyên tắc 'ép gấp = không duyệt' lập tức tước bỏ vũ khí thời gian của đối phương mà vẫn giữ thái độ chuyên nghiệp, hỗ trợ."
        ),
        q(
          "TPGD nói: 'Tháng trước em đã gánh 140% chỉ tiêu cứu cả Khu vực, tháng này anh nới lỏng tỷ lệ RFW cho điểm em một chút nhé'. Đây là đòn bẩy gì và cách hóa giải là gì?",
          [
            "Đòn bẩy Nhất quán — Đồng ý ngay để giữ tinh thần cho nhân viên.",
            "Đòn bẩy Bằng chứng xã hội — Hỏi xem các PGD khác có đồng ý không.",
            "Đòn bẩy Thẩm quyền — Chuyển thẳng yêu cầu lên Giám đốc Vùng.",
            "Đòn bẩy Đáp trả (Reciprocity) — Ghi nhận công sức tháng trước rõ ràng, nhưng khẳng định chuẩn rủi ro không thể đem ra đổi chác."
          ],
          3,
          "Reciprocity khiến bạn cảm thấy 'mắc nợ'. Hóa giải bằng cách công nhận thành tích cũ ở đúng vị trí của nó, nhưng tách bạch hoàn toàn với kỷ luật rủi ro."
        ),
        q(
          "Tại sao nhiều quản lý giỏi chuyên môn lại dễ bị 'đẩy việc ngược' (Monkey on your back) bởi cấp dưới?",
          [
            "Vì cấp dưới cố tình phá hoại công ty.",
            "Vì quản lý bị kích hoạt đòn bẩy Thiện cảm (muốn được nhân viên quý là người sếp tâm lý) hoặc muốn chứng tỏ mình giỏi giải quyết nhanh.",
            "Vì quy trình công ty bắt buộc QLKV phải làm thay TPGD.",
            "Vì nhân viên không có quyền truy cập phần mềm."
          ],
          1,
          "Nhu cầu được yêu quý (Liking) cộng với bản năng 'ra tay giải cứu' khiến quản lý dễ nhận lại phần việc khó mà lẽ ra TPGD phải tự đề xuất phương án."
        ),
        q(
          "Khi nhận lời xin khất deadline từ một TPGD đang gặp việc cá nhân thực sự khó khăn, cách xử lý cân bằng nhất là gì?",
          [
            "Thể hiện sự chia sẻ với hoàn cảnh cá nhân, đồng thời chốt người thay thế/giải pháp đảm bảo đầu việc không bị đứt gãy.",
            "Bác bỏ hoàn toàn và ghi biên bản kỷ luật ngay lập tức.",
            "Cho khất vô thời hạn để thể hiện sự nhân văn.",
            "Tự mình làm thay toàn bộ phần việc của TPGD đó trong im lặng."
          ],
          0,
          "Lãnh đạo vững là mềm với con người nhưng cứng với tiêu chuẩn công việc — giải quyết bài toán vận hành bằng phương án dự phòng thay vì thả lỏng kỷ luật."
        )
      ]
    },
    {
      day: 7,
      module: "PERS",
      moduleName: "Chuyên đề 2: Thuyết phục, Managing Up & Động lực",
      title: "Tạo cam kết thật (Consistency) thay vì 'vâng dạ trong họp, trôi số cuối tuần'",
      summary: "Mệnh lệnh từ trên áp xuống chỉ tạo ra sự 'tuân thủ bề mặt' (Compliance) — nhân viên vâng dạ cho xong cuộc họp rồi về làm theo thói quen cũ. Muốn lời hứa thành hành động thật, bạn phải kích hoạt nguyên lý Nhất quán (Commitment & Consistency) đúng cách.",
      deepDive: [
        "**Cơ chế tâm lý:** Theo nghiên cứu tâm lý học xã hội của Cialdini và Festinger, con người có nhu cầu nội tại cực mạnh phải hành xử nhất quán với những gì họ ĐÃ TỰ CHỌN. Tuy nhiên, một cam kết chỉ thực sự trói buộc hành vi khi hội đủ 4 điều kiện (APEC): Active (Tự nói/tự viết ra thay vì gật đầu), Public (Công khai trước tập thể hoặc trên nhóm), Effortful (Có sự tính toán cụ thể nguồn lực, không phải buột miệng), và Voluntary (Cảm thấy có quyền chọn phương án, không bị dí súng vào đầu).",
        "**Biểu hiện tại 14 PGD:** Trong cuộc họp thứ Hai, bạn hỏi: 'Tuần này điểm em chạy đủ 100% nhé?'. TPGD đáp gọn lỏn: 'Dạ vâng anh, em cố gắng'. Đến thứ Sáu, số mới được 45%. Vì lời 'vâng' đó là thụ động (Passive), không có kế hoạch hành động đi kèm và chỉ là phản xạ để kết thúc câu hỏi của sếp, não bộ TPGD không hề coi đó là một hợp đồng danh dự.",
        "**Cách hóa giải thực chiến:** Thay câu hỏi đóng ('Có làm được không?') bằng chuỗi 3 câu tạo cam kết thật: (1) 'Để về mốc X vào thứ Sáu, 2 hành động cụ thể nhất em chọn làm từ sáng mai là gì?'; (2) 'Khó khăn nào có thể cản em ngay ngày mai và em xử lý thế nào?'; (3) 'Em gõ đúng 3 dòng cam kết đó lên nhóm KV kèm mốc kiểm tra thứ Tư nhé'. Khi chính TPGD tự viết công khai kế hoạch của mình, cơ chế tự giám sát bên trong sẽ mạnh gấp nhiều lần lời nhắc của bạn."
      ],
      realCase: "Trước đây mỗi sáng thứ Hai, QLKV tự đọc chỉ tiêu tuần và bắt 14 TPGD gõ 'Nhận lệnh' trên Zalo — tỷ lệ vỡ cam kết tuần lên tới 60%. Sau khi đổi sang quy trình: mỗi TPGD tự viết công khai 3 dòng gồm [Mốc số thứ Tư] + [Hành động đầu vào cụ thể] + [Điểm cần hỗ trợ], tỷ lệ hoàn thành mốc giữa tuần tăng từ 40% lên 78% ngay trong tháng đầu vì không ai muốn tự làm mất uy tín với chính dòng chữ mình vừa đăng.",
      keyTakeaways: [
        "Gật đầu và 'dạ vâng' là tuân thủ đối phó — tự viết ra hành động cụ thể công khai mới là cam kết thật.",
        "4 đòn bẩy khóa cam kết: Chủ động nói/viết (Active) + Công khai (Public) + Có tính toán cụ thể (Effortful) + Tự chọn cách làm (Voluntary).",
        "Mọi cam kết tuần bắt buộc phải có 'mốc kiểm giữa chặng' (thứ Tư) thay vì đợi đến thứ Sáu mới nghiệm thu."
      ],
      action: "Trong lần chốt kế hoạch tiếp theo với 3 PGD hay 'trôi số', cấm hỏi 'Em có làm được không?'. Hãy hỏi đúng 2 câu: 'Em chọn làm gì cụ thể 48 giờ tới?' và yêu cầu họ tự gõ cam kết đó lên nhóm.",
      questions: [
        q(
          "Vì sao câu hỏi 'Tuần này em cố về 100% nhé?' gần như không tạo ra sự thay đổi hành vi thực tế ở TPGD?",
          [
            "Vì TPGD không nghe rõ giọng của QLKV qua mic.",
            "Vì đó là câu hỏi đóng tạo ra sự gật đầu thụ động (Compliance), không kích hoạt cơ chế tự chịu trách nhiệm (Active Commitment).",
            "Vì con số 100% là con số quá tròn.",
            "Vì không nên nói chuyện về KPI vào ngày thứ Hai."
          ],
          1,
          "Câu hỏi đóng ép người nghe trả lời 'dạ vâng' cho xong chuyện; não họ không phải tự tư duy phương án nên không hình thành cam kết nội tại."
        ),
        q(
          "Theo nguyên lý Consistency, yếu tố nào làm tăng sức nặng của một lời cam kết lên cao nhất?",
          [
            "QLKV tự viết cam kết rồi in ra phát cho TPGD ký mà không thảo luận.",
            "TPGD chỉ nói nhỏ riêng với QLKV ở hành lang.",
            "QLKV dọa trừ lương nếu không đạt.",
            "TPGD tự lựa chọn phương án hành động cụ thể và tự viết công khai trên nhóm chung kèm mốc kiểm tra."
          ],
          3,
          "Sự kết hợp giữa Tự chọn (Voluntary), Tự viết (Active), Cụ thể (Effortful) và Công khai (Public) tạo lực kéo nhất quán mạnh nhất."
        ),
        q(
          "Trong 4 yếu tố khóa cam kết, tại sao yếu tố 'Effortful' (có sự tính toán cụ thể thay vì hứa suông) lại quan trọng?",
          [
            "Vì khi TPGD phải tự bóc tách ra số cuộc gọi, nguồn khách và thời gian, lời hứa chuyển từ khẩu hiệu thành lộ trình thực thi thật.",
            "Vì nó làm cuộc họp kéo dài hơn để thể hiện sự nghiêm túc.",
            "Vì nó giúp QLKV dễ bắt lỗi chính tả của nhân viên.",
            "Vì nhân viên sẽ mệt mỏi và không dám xin giảm chỉ tiêu."
          ],
          0,
          "Lời hứa càng tốn công sức suy nghĩ để thiết kế cách làm, người nói càng gắn bó với nó và càng sớm lộ ra lỗ hổng nếu thiếu khả thi."
        ),
        q(
          "Một TPGD đã tự gõ cam kết công khai trên nhóm nhưng đến mốc thứ Tư vẫn chưa làm đúng hành động đầu vào đã hứa. Cách phản hồi nào giữ được sức mạnh của nguyên lý Nhất quán?",
          [
            "Bỏ qua không nhắc lại để giữ thể diện cho họ.",
            "Hủy luôn quy định gõ cam kết trên nhóm vì thấy không hiệu quả.",
            "Đặt câu hỏi trực diện vào khoảng lệch: 'Hôm thứ Hai em tự chốt gọi 50 khách cũ trước thứ Tư, hiện mới 12 — vướng ở đâu và chiều nay em bù bằng cách nào?'",
            "Tự gọi điện thay cho nhân viên của PGD đó."
          ],
          2,
          "Gọi đúng tên lời họ đã tự viết giúp kích hoạt sự khó chịu nhận thức (Cognitive Dissonance) tích cực, thúc đẩy họ tự chỉnh hành vi cho khớp lời nói."
        ),
        q(
          "Nếu bạn ép TPGD phải làm theo đúng 100% kịch bản cứng nhắc của bạn từ A đến Z mà không cho họ quyền tùy chỉnh cách triển khai, điều gì thường xảy ra?",
          [
            "Họ sẽ cam kết cao hơn gấp đôi.",
            "Họ mất cảm giác làm chủ (Voluntary), nên khi gặp trở ngại đầu tiên họ sẽ dừng lại và đổ lỗi 'em làm đúng như anh bảo rồi mà không được'.",
            "Tỷ lệ chuyển đổi tự động tăng 30%.",
            "Không có ảnh hưởng gì đến tâm lý thực thi."
          ],
          1,
          "Cứng ở mục tiêu & tiêu chuẩn rủi ro, nhưng mở quyền chọn phương án triển khai (Voluntary) mới giữ được quyền làm chủ của TPGD."
        )
      ]
    },
    {
      day: 8,
      module: "PERS",
      moduleName: "Chuyên đề 2: Thuyết phục, Managing Up & Động lực",
      title: "Managing Up: Bảo vệ mục tiêu trước Vùng & đàm phán nguồn lực HO không mang tiếng kêu khó",
      summary: "Quản lý cấp trung giỏi không chỉ điều quân xuống dưới mà phải biết 'điều hướng lên trên' (Managing Up). Khác biệt giữa người 'kêu khó xin giảm số' và người 'đối tác chiến lược' nằm ở cách đóng khung vấn đề bằng dữ liệu và quyền chọn.",
      deepDive: [
        "**Cơ chế tâm lý:** Cấp trên (GĐ Vùng) và các phòng ban HO thường chịu áp lực tổng thể cực lớn và ghét nhất 2 thứ: 'Bất ngờ phút chót' (No Surprises) và 'Vấn đề không kèm giải pháp'. Khi bạn trình bày bằng cảm xúc ('Vùng giao thế này anh em không chạy nổi đâu anh'), não cấp trên lập tức kích hoạt cơ chế phòng thủ (Reactance) và dán nhãn bạn là 'ngại khó, thiếu tinh thần chiến đấu'. Ngược lại, khi bạn dùng kỹ thuật Framing (Đóng khung lợi ích chung) và Trade-off Options (Đưa 2–3 phương án đánh đổi), bạn chuyển vị thế từ 'người đi xin' thành 'người đồng ra quyết định'.",
        "**Biểu hiện thực tế khi làm việc với Vùng & HO:** Khi HO duyệt hồ sơ chậm hoặc cắt ngân sách MKT, nhiều QLKV lên nhóm chung phàn nàn gay gắt, khiến HO phòng thủ và càng làm đúng quy trình cứng nhắc hơn. Hoặc khi GĐ Vùng giao chỉ tiêu tăng đột biến, QLKV hoặc im lặng gánh rồi cuối tháng vỡ trận, hoặc phản ứng cảm tính mất điểm uy tín.",
        "**Cách hóa giải thực chiến:** Áp dụng công thức Managing Up 3 bước: (1) **Đồng thuận mục tiêu chung trước** ('Em hoàn toàn đồng thuận mục tiêu đưa KV về 105% và giữ RFW dưới chuẩn'); (2) **Đưa dữ liệu lệch pha khách quan** ('Với định biên hiện tại và tốc độ duyệt X giờ, năng lực trần của 14 PGD đang ở mốc 96% — thiếu 9%'); (3) **Đề xuất phương án đánh đổi (Trade-off)** ('Để lấp 9% này, em đề xuất 2 phương án: PA1 bổ sung gói MKT/ưu tiên SLA duyệt cho 4 PGD trọng điểm để về 105%; PA2 giữ nguyên nguồn lực hiện tại, chốt mốc tối ưu 98% và tập trung nén RFW xuống dưới 2%. Anh chọn ưu tiên hướng nào để em triển khai ngay?')."
      ],
      realCase: "Đầu quý 4, HO đổi luồng thẩm định khiến thời gian phản hồi hồ sơ tăng từ 25 phút lên 70 phút, tỷ lệ khách bỏ về tại 14 PGD tăng vọt. Thay vì nhắn nhóm tố HO làm chậm, QLKV xuất bảng log 120 hồ sơ trong 5 ngày (chỉ rõ khung giờ nghẽn 15h–17h và tỷ lệ rớt khách tương ứng), gọi trực tiếp Trưởng nhóm Thẩm định HO đề xuất thí điểm luồng ưu tiên cho hồ sơ đủ 100% ảnh chuẩn ngay từ đầu. HO đồng ý ngay vì bản thân họ cũng đỡ phải trả đi trả lại hồ sơ lỗi.",
      keyTakeaways: [
        "Không bao giờ mang 'nỗi khổ' lên gặp Vùng/HO — hãy mang 'bài toán đánh đổi có dữ liệu và 2 phương án lựa chọn'.",
        "Đàm phán ngang hàng với HO hiệu quả nhất khi bạn tìm ra 'nỗi đau chung' (WIIFM — Họ được lợi gì nếu hỗ trợ mình?).",
        "Báo rủi ro sớm (Early Warning) kèm giải pháp giúp tăng uy tín lãnh đạo; giấu đến ngày 25 mới báo là tự sát niềm tin."
      ],
      action: "Chọn 1 điểm nghẽn đang cần Vùng hoặc HO hỗ trợ (chỉ tiêu, định biên, SLA duyệt, data MKT). Soạn một bản tin/đề xuất ngắn đúng 3 phần: [Mục tiêu chung] – [Dữ liệu khoảng cách] – [2 phương án đánh đổi] trước khi gửi.",
      questions: [
        q(
          "Vì sao cách nói 'Tháng này Vùng giao tăng 20% là quá sức với 14 PGD, anh xem giảm giúp em' thường thất bại trước GĐ Vùng?",
          [
            "Vì nó kích hoạt phản ứng phòng thủ của cấp trên, đóng khung bạn vào vai 'người kêu khó' mà không cho cấp trên dữ liệu hay lựa chọn để bảo vệ quyết định.",
            "Vì GĐ Vùng không bao giờ có quyền điều chỉnh nguồn lực.",
            "Vì không nên nói chuyện về con số với cấp trên.",
            "Vì câu nói đó quá dài dòng."
          ],
          0,
          "Kêu khó mà không kèm dữ liệu năng lực và phương án đánh đổi khiến cấp trên thấy bạn chỉ đang đẩy áp lực ngược lại cho họ."
        ),
        q(
          "Sức mạnh tâm lý của việc trình bày '2 phương án đánh đổi (Trade-off Options)' khi Managing Up là gì?",
          [
            "Ép GĐ Vùng phải chọn đúng ý mình bằng mọi giá.",
            "Làm cấp trên rối trí nên dễ gật đầu hơn.",
            "Chuyển cuộc trò chuyện từ đối đầu (Đồng ý hay Từ chối) sang hợp tác (Chọn ưu tiên nguồn lực nào để đạt mục tiêu chung).",
            "Giúp QLKV trốn tránh trách nhiệm nếu phương án thất bại."
          ],
          2,
          "Đưa ra các lựa chọn đánh đổi rõ ràng (Nguồn lực vs. Sản lượng vs. Rủi ro) giữ quyền quyết định cho cấp trên nhưng buộc cuộc thảo luận phải bám vào thực tế."
        ),
        q(
          "Khi cần phối hợp với phòng Thẩm định hoặc Marketing tại HO để tháo gỡ điểm nghẽn, cách tiếp cận nào dễ được họ ưu tiên hỗ trợ nhất?",
          [
            "Chụp màn hình phàn nàn công khai lên nhóm tổng có Ban Giám đốc.",
            "Gửi email dài liệt kê tất cả lỗi sai của họ trong 3 tháng qua.",
            "Nhờ GĐ Vùng gọi điện gây áp lực trực tiếp ngay từ đầu.",
            "Đưa dữ liệu cụ thể điểm nghẽn và đề xuất giải pháp giúp giảm luôn khối lượng việc lỗi/phát sinh cho chính đội ngũ HO."
          ],
          3,
          "Đàm phán ngang hàng bền vững dựa trên lợi ích song phương (WIIFM): khi giải pháp của bạn giúp KPI của HO cũng tốt lên, họ sẽ chủ động đồng hành."
        ),
        q(
          "Nguyên tắc 'No Surprises' (Không gây bất ngờ phút chót) trong Managing Up đòi hỏi QLKV làm gì?",
          [
            "Chỉ báo cáo khi nào mọi chỉ số đã xanh đẹp 100%.",
            "Cảnh báo sớm ngay khi thấy tín hiệu lệch quỹ đạo ở tuần 2 kèm phương án đã tự kích hoạt, không đợi ngày 28 mới báo vỡ số.",
            "Gửi tin nhắn cập nhật từng giờ cho GĐ Vùng mọi ngày trong tuần.",
            "Giấu các ca nợ xấu nhỏ để tự xử lý nội bộ."
          ],
          1,
          "Cấp trên có thể tha thứ cho một biến động thị trường, nhưng rất khó tha thứ cho việc bị úp sọt tin xấu vào phút chót khi không còn thời gian xoay xở."
        ),
        q(
          "Trong cấu trúc đề xuất 3 bước với Vùng/HO, vì sao bước 1 luôn phải là 'Đồng thuận mục tiêu chung'?",
          [
            "Để nịnh cấp trên trước khi xin xỏ.",
            "Vì đó là quy định bắt buộc trong mẫu email công ty.",
            "Để hạ thấp hàng rào phòng thủ tâm lý, xác lập rõ bạn và cấp trên đang đứng cùng một chiến tuyến trước khi bàn về trở ngại.",
            "Để kéo dài thời gian trình bày."
          ],
          2,
          "Xác lập mục tiêu chung biến phần dữ liệu khó khăn phía sau từ 'lời chống đối' thành 'thông tin cần thiết để cùng thắng'."
        )
      ]
    },
    {
      day: 9,
      module: "PERS",
      moduleName: "Chuyên đề 2: Thuyết phục, Managing Up & Động lực",
      title: "Lắng nghe tầng sâu & Đọc lệch pha: Đối chiếu Lời nói – Hành vi – Dữ liệu",
      summary: "Bỏ qua mọi ngụy khoa học kiểu 'nhìn ánh mắt đoán nói dối'. Năng lực đọc vị chuẩn xác nhất của một lãnh đạo hiện đại là lắng nghe tầng sâu để nghe điều chưa nói, và đối chiếu tam giác: Lời nói – Hành vi – Dữ liệu.",
      deepDive: [
        "**Cơ chế tâm lý:** Tâm lý học thực nghiệm đã bác bỏ hoàn toàn chuyện 'liếc trái/liếc phải hay khoanh tay là nói dối' — các tín hiệu cơ thể đơn lẻ đầy nhiễu (mệt mỏi, lạnh, thói quen). Thứ đáng tin cậy duy nhất là **Độ lệch pha (Incongruence)** giữa 3 kênh: (1) **Lời nói** (họ báo cáo gì, dùng từ cụ thể hay né tránh chung chung), (2) **Hành vi vận hành** (tốc độ phản hồi, mức độ chủ động cung cấp chi tiết, sự thay đổi so với đường nền bình thường của chính họ), và (3) **Dữ liệu hệ thống** (CRM, log cuộc gọi, tỷ lệ duyệt, thời điểm lên hồ sơ). Song song đó, kỹ thuật **Labeling (Gọi tên cảm xúc)** của Chris Voss giúp hạ phòng thủ để nhân sự tự nói ra sự thật.",
        "**Biểu hiện tại 14 PGD:** Một TPGD báo cáo rất trơn tru: 'Anh yên tâm, đội em vẫn đang bám sát khách cũ và chăm sóc khách rất kỹ'. Nhưng khi đối chiếu tam giác: (Lời nói) toàn từ chung chung không có tên khách/con số cụ thể; (Hành vi) vốn rất hay nhắn hỏi khi gặp ca khó nhưng 10 ngày nay bỗng im ắng lạ thường; (Dữ liệu) log cuộc gọi đi giảm 45% và 70% hồ sơ bị dồn nộp vào ngày cuối tuần. Độ lệch pha này tố cáo vấn đề chính xác hơn bất kỳ 'đọc ngôn ngữ cơ thể' nào.",
        "**Cách hóa giải thực chiến:** Dùng quy trình 'Đọc lệch pha không phán xét': (1) Đặt dữ liệu và lời nói cạnh nhau một cách trung tính: 'Anh nghe em nói đội đang đẩy mạnh gọi khách cũ, nhưng trên log tuần này số cuộc gọi đi giảm 40% so với nền tháng trước — có chuyện gì đang xảy ra bên dưới vậy em?'; (2) Dùng câu gọi tên cảm xúc (Labeling): 'Nghe có vẻ em đang hơi căng hoặc vướng nhân sự nên chưa muốn báo ngay đúng không?'; (3) Im lặng đúng 4 giây sau câu hỏi để đối phương tự lấp khoảng trống bằng sự thật."
      ],
      realCase: "Một TPGD có tỷ lệ giải ngân vẫn đạt 95% nhưng 2 tuần liền né các cuộc gọi 1-1 nhanh với QLKV và chỉ gửi báo cáo dạng ảnh cắt gọn (lệch pha hành vi so với đường nền). Đối chiếu dữ liệu, QLKV phát hiện tỷ lệ khách nộp hồ sơ từ 1 cộng tác viên duy nhất chiếm tới 60% và nhiều hồ sơ trùng địa chỉ tham chiếu. Thay vì buộc tội ngay, QLKV gọi 1-1, đặt dữ liệu lên bàn và dùng Labeling: 'Anh thấy hai tuần nay em hơi né trao đổi sâu, nhìn tỷ trọng nguồn khách tập trung bất thường anh đoán điểm đang gặp áp lực giữ số'. TPGD lập tức thừa nhận đang phải phụ thuộc nguồn cò vì 2 nhân viên cứng chuẩn bị nghỉ việc.",
      keyTakeaways: [
        "Tuyệt đối không dùng mẹo 'nhìn mắt/khoanh tay đoán nói dối' — hãy đo độ lệch giữa Lời nói, Hành vi (so với đường nền của chính họ) và Dữ liệu.",
        "Lời nói trung thực thường giàu chi tiết cụ thể (ai, mấy giờ, bước nào); lời nói đối phó thường trơn tru, chung chung và thiếu mốc kiểm chứng.",
        "Đặt khoảng lệch lên bàn bằng giọng tò mò trung tính + im lặng 4 giây sẽ khai thác được sự thật nhanh hơn tra khảo."
      ],
      action: "Chọn 1 PGD có báo cáo miệng 'mọi thứ vẫn ổn' trong tuần này. Đối chiếu tam giác Lời nói – Hành vi Zalo – Dữ liệu CRM/phễu trong 10 phút xem có điểm lệch pha nào không, rồi đặt 1 câu hỏi mở trung tính.",
      questions: [
        q(
          "Vì sao khoa học tâm lý hiện đại bác bỏ việc 'nhìn ánh mắt liếc trái/phải hay khoanh tay để kết luận nhân viên nói dối'?",
          [
            "Vì chỉ có chuyên gia hình sự mới được phép nhìn mắt người khác.",
            "Vì nhân viên tài chính đều được đào tạo diễn xuất.",
            "Vì họp qua Zalo không nhìn rõ mắt.",
            "Vì các cử chỉ cơ thể đơn lẻ chịu ảnh hưởng bởi thói quen, sự mệt mỏi hoặc bối cảnh, tỷ lệ đoán sai gần tương đương tung đồng xu."
          ],
          3,
          "Không có dấu hiệu ngôn ngữ cơ thể đơn lẻ nào đồng nghĩa với nói dối. Dựa vào đó dễ dẫn đến quy chụp oan hoặc bỏ lọt gian lận thật."
        ),
        q(
          "Trong tam giác 'Đối chiếu Lời nói – Hành vi – Dữ liệu', dấu hiệu nào cảnh báo mạnh nhất rằng báo cáo của một TPGD đang có vấn đề ẩn?",
          [
            "TPGD chớp mắt nhiều lần khi đang họp online.",
            "Lời báo cáo nói 'đang đẩy mạnh telesale' nhưng dữ liệu log cuộc gọi giảm 50% và hành vi vốn cởi mở nay bỗng tránh trả lời chi tiết.",
            "TPGD mặc áo màu tối trong cuộc họp giao ban.",
            "TPGD nói giọng nhanh hơn bình thường 10%."
          ],
          1,
          "Sự mâu thuẫn rõ ràng giữa lời khẳng định, dữ liệu hệ thống và sự thay đổi hành vi so với đường nền cá nhân là tín hiệu lệch pha đáng tin cậy nhất."
        ),
        q(
          "Kỹ thuật 'Labeling' (Gọi tên cảm xúc — ví dụ: 'Có vẻ em đang gặp vướng nhân sự nên hơi ngại chia sẻ đúng không?') có tác dụng tâm lý gì?",
          [
            "Làm nhân viên xấu hổ để họ phải nhận lỗi ngay.",
            "Cho thấy sếp rất thông minh và đọc được suy nghĩ người khác.",
            "Giảm phản ứng phòng thủ của hạch hạnh nhân (amygdala), giúp đối phương cảm thấy được hiểu và sẵn sàng mở lòng nói sự thật.",
            "Chuyển chủ đề cuộc họp sang chuyện cá nhân."
          ],
          2,
          "Khi cảm xúc tiêu cực hoặc nỗi lo được gọi tên một cách không phán xét, sức căng phòng thủ giảm mạnh và đối phương có xu hướng xác nhận hoặc đính chính bằng thông tin thật."
        ),
        q(
          "Khi phát hiện dữ liệu CRM mâu thuẫn với lời báo cáo của TPGD, cách mở lời nào hiệu quả nhất để đào ra nguyên nhân gốc?",
          [
            "'Anh nghe em báo đang gọi khách cũ đều, nhưng trên hệ thống tuần này log giảm một nửa — đang vướng khâu nào vậy em?' rồi im lặng nghe.",
            "'Em đang báo cáo láo với anh đúng không? Tại sao số liệu lại thế này?'",
            "Không nói gì với TPGD mà báo thẳng lên thanh tra nội bộ.",
            "Tự sửa lại số liệu cho khớp để đỡ phải đối chất."
          ],
          0,
          "Đặt dữ liệu khách quan bên cạnh lời nói bằng thái độ tò mò trung tính tránh kích hoạt bản năng chối tội, buộc đối phương phải giải thích thực chất."
        ),
        q(
          "Vì sao việc so sánh hành vi hiện tại với 'đường nền (baseline) của chính nhân sự đó' lại quan trọng?",
          [
            "Vì đường nền giúp bạn bỏ qua việc kiểm tra dữ liệu hệ thống.",
            "Vì giúp bạn đánh giá tất cả 14 TPGD theo một khuôn mẫu tính cách duy nhất.",
            "Vì người hướng nội luôn có xu hướng giấu thông tin hơn người hướng ngoại.",
            "Vì mỗi người có phong cách giao tiếp khác nhau; sự thay đổi đột ngột so với thói quen bình thường của chính họ mới là tín hiệu đáng chú ý."
          ],
          3,
          "Một TPGD vốn ít nói thì ít nhắn tin là bình thường; nhưng một TPGD vốn hay hỏi chi tiết mà bỗng im lặng 10 ngày là lệch chuẩn đáng để kiểm tra dữ liệu."
        )
      ]
    },
    {
      day: 10,
      module: "PERS",
      moduleName: "Chuyên đề 2: Thuyết phục, Managing Up & Động lực",
      title: "Động lực Tự thân (SDT) giữa rừng KPI: Thoát bẫy 'nhờn thưởng, sợ phạt'",
      summary: "Thưởng nóng và phạt nặng chỉ tạo ra cú hích ngắn hạn rồi nhanh chóng gây 'nhờn thuốc'. Học thuyết Tự quyết (Self-Determination Theory) chỉ ra 3 nhiên liệu bền bỉ hơn nhiều để giữ lửa cho 14 TPGD xuyên suốt 12 tháng: Tự chủ, Năng lực và Gắn kết.",
      deepDive: [
        "**Cơ chế tâm lý:** Học thuyết Tự quyết (SDT — Deci & Ryan) chứng minh động lực bên ngoài (thưởng/phạt — 'cây gậy và củ cà rốt') tuy cần thiết để đảm bảo thu nhập cơ bản, nhưng nếu dùng làm công cụ điều hành duy nhất sẽ gây hiệu ứng xói mòn (Overjustification Effect): nhân viên chỉ động đậy khi có kèo thưởng nóng, hết kèo lại nằm im, hoặc làm đối phó để tránh phạt. Động lực tự thân bền vững được nuôi bằng 3 nhu cầu tâm lý cốt lõi: **Autonomy (Tự chủ — được chọn cách làm)**, **Competence (Năng lực — thấy mình giỏi lên từng tháng)**, và **Relatedness (Gắn kết — cảm thấy được tôn trọng và thuộc về một đội ngũ có ý nghĩa)**.",
        "**Biểu hiện tại 14 PGD:** Giữa tháng thấy số chậm, bạn tung kèo thưởng nóng 500k cho điểm về đích sớm. Tháng 1 chạy rần rần, tháng 2 chạy tàng tàng, đến tháng 4 không có thưởng nóng là không ai chịu tăng tốc. Trong khi đó, những TPGD bị quản kiểu vi mô (kiểm soát từng bước nhỏ, chỉ bị gọi khi có lỗi) dần mất hết chủ động, chuyển sang chế độ 'sếp bảo đâu đánh đấy'.",
        "**Cách hóa giải thực chiến:** Thiết kế lại cách tương tác hàng tuần với 14 TPGD theo 3 trục SDT: (1) **Tự chủ**: Cố định đích đến (KPI/RFW), nhưng trao quyền cho TPGD tự thiết kế kế hoạch địa bàn và chọn 1 thử nghiệm mới mỗi tháng; (2) **Năng lực**: Mỗi tháng ghi nhận cụ thể 1 kỹ năng họ đã tiến bộ (ví dụ: 'Tháng này khả năng lọc hồ sơ rủi ro của em sắc hơn hẳn quý trước') thay vì chỉ khen chung chung 'giỏi lắm'; (3) **Gắn kết**: Dành 5 phút đầu cuộc gọi 1-1 hỏi về con người họ trước khi mở bảng số, và tạo cơ chế TPGD giỏi coaching chéo cho TPGD mới."
      ],
      realCase: "Một TPGD 3 năm kinh nghiệm rơi vào trạng thái chán nản, số chỉ giữ ở mức 85–90% vừa đủ không bị phạt, dù công ty tung nhiều chương trình thi đua tiền mặt. Qua trò chuyện 1-1, QLKV nhận ra bạn ấy thấy công việc lặp đi lặp lại không còn học được gì mới (thiếu Competence & Autonomy). QLKV giao bạn ấy làm 'Mentor kỹ thuật thẩm định' dẫn dắt 2 TPGD mới và cho quyền tự thiết kế kịch bản chăm sóc khách cũ cho cụm 3 điểm. Chỉ sau 6 tuần, điểm của bạn ấy bật lên 112% mà không cần thêm đồng thưởng nóng nào.",
      keyTakeaways: [
        "Thưởng nóng là chất kích thích ngắn hạn — dùng liên tục sẽ tạo ra đội ngũ 'nhờn thuốc' và chỉ chạy theo kèo.",
        "Muốn 14 PGD tự chạy khi bạn không nhìn vào màn hình, phải nuôi đủ 3 trục SDT: Tự chủ (Autonomy) – Năng lực (Competence) – Gắn kết (Relatedness).",
        "Lời khen cụ thể vào năng lực tiến bộ ('em xử lý ca X rất sắc') mạnh và bền hơn lời khen xã giao ('tháng này em giỏi lắm')."
      ],
      action: "Chọn 2 TPGD đang có dấu hiệu 'ì' hoặc 'làm vừa đủ không bị phạt'. Soi xem họ đang thiếu trục nào nhất trong 3 trục (Tự chủ / Năng lực / Gắn kết) và thực hiện đúng 1 hành động nạp trục đó trong 24 giờ tới.",
      questions: [
        q(
          "Theo Học thuyết Tự quyết (Self-Determination Theory - SDT), 3 nhu cầu tâm lý cốt lõi tạo nên động lực tự thân bền vững là gì?",
          [
            "Lương cao – Thưởng nóng – Chức danh lớn.",
            "Tự chủ (Autonomy) – Năng lực (Competence) – Gắn kết (Relatedness).",
            "Kỷ luật thép – Giám sát liên tục – Cạnh tranh nội bộ.",
            "Sợ bị phạt – Ham được khen – Thích sự an toàn."
          ],
          1,
          "Deci & Ryan chứng minh Autonomy, Competence và Relatedness là 3 trụ cột tạo ra động lực nội tại bền bỉ vượt xa tác động ngắn hạn của thưởng phạt."
        ),
        q(
          "Dấu hiệu nào cho thấy Khu vực của bạn đang rơi vào bẫy 'nhờn thưởng nóng'?",
          [
            "TPGD chủ động đề xuất cách làm mới để tăng tỷ lệ chuyển đổi.",
            "TPGD tự giác hỗ trợ nhau xử lý hồ sơ khó.",
            "Nhân sự vui vẻ nhận thưởng cuối tháng sau khi vượt KPI.",
            "Khi không có chương trình thi đua ngắn hạn, năng suất tụt rõ rệt và nhân sự thường hỏi 'chạy thêm có thưởng gì không?'."
          ],
          3,
          "Khi động lực bị điều kiện hóa hoàn toàn bởi phần thưởng bên ngoài ngắn hạn, nhân sự sẽ ngừng nỗ lực ngay khi phần thưởng biến mất."
        ),
        q(
          "Một TPGD có năng lực tốt nhưng bắt đầu làm việc cầm chừng sau khi bị bạn kiểm soát chi tiết từng cuộc gọi mỗi ngày. Trục SDT nào đang bị tổn thương nặng nhất?",
          [
            "Autonomy (Tự chủ).",
            "Relatedness (Gắn kết).",
            "Thu nhập cơ bản.",
            "Điều kiện cơ sở vật chất."
          ],
          0,
          "Quản lý vi mô (micromanagement) với người đã có năng lực sẽ giết chết cảm giác Tự chủ, khiến họ chuyển sang trạng thái thụ động đối phó."
        ),
        q(
          "Cách ghi nhận nào dưới đây nuôi dưỡng trục 'Competence' (Cảm giác năng lực phát triển) hiệu quả nhất?",
          [
            "'Tháng này em làm tốt lắm, cố gắng phát huy nhé!'",
            "'Em là người sếp thích nhất trong 14 PGD.'",
            "'Anh để ý tháng này em lọc hồ sơ đầu vào rất chắc, tỷ lệ trả về giảm từ 18% xuống 6% — kỹ năng quản trị rủi ro của em lên tay rõ rệt.'",
            "'Cố lên, tháng sau đạt số anh mời cả điểm đi ăn.'"
          ],
          2,
          "Phản hồi gắn với hành vi và tiến bộ đo được cụ thể giúp nhân sự thấy rõ mình đang giỏi lên thật sự — đó là nhiên liệu mạnh nhất của trục Competence."
        ),
        q(
          "Giao cho một TPGD thâm niên đang hơi chán việc vai trò dẫn dắt (mentor) cho 2 TPGD mới sẽ tác động trực tiếp vào những trục nào của SDT?",
          [
            "Kích hoạt cả Năng lực (được công nhận tay nghề), Tự chủ (được thiết kế cách kèm) và Gắn kết (tạo ý nghĩa cho tập thể).",
            "Chỉ làm tăng khối lượng công việc khiến họ càng chán hơn.",
            "Chỉ giúp QLKV rảnh tay hơn chứ không có lợi cho TPGD đó.",
            "Làm giảm sự gắn kết giữa các PGD."
          ],
          0,
          "Vai trò mentor đáp ứng cùng lúc cả 3 nhu cầu SDT, thường là cú hích mạnh giúp tái tạo động lực cho nhân sự kỳ cựu."
        )
      ]
    },

    // =========================================================================
    // CHUYÊN ĐỀ 3: CẢM XÚC, BẪY SẾP TECH & SỨC BỀN (NGÀY 11–15)
    // =========================================================================
    {
      day: 11,
      module: "RESIL",
      moduleName: "Chuyên đề 3: Cảm xúc, Bẫy Sếp Tech & Sức bền",
      title: "Quy tắc 90 giây chặn 'Cướp quyền cảm xúc' trước tin xấu & tin nhắn nóng trên Zalo",
      summary: "Một tin nhắn giận dữ gõ trong 15 giây trên nhóm Zalo 14 PGD có thể phá hủy 6 tháng niềm tin. Hiểu cơ chế 'Cướp quyền hạch hạnh nhân' và quy tắc sinh học 90 giây giúp bạn giữ cái đầu lạnh đúng lúc áp lực đỉnh điểm.",
      deepDive: [
        "**Cơ chế tâm lý:** Khi bạn nhận một tin xấu bất ngờ (vỡ nợ xấu, TPGD báo sai số, hoặc sếp trên khiển trách trên nhóm chung), Hạch hạnh nhân (Amygdala) kích hoạt phản ứng 'chiến hoặc biến' và tạm thời ngắt kết nối với Vỏ não trước trán (Prefrontal Cortex — trung tâm lý trí), gọi là **Amygdala Hijack** (Cướp quyền cảm xúc). Tuy nhiên, nhà thần kinh học Jill Bolte Taylor chỉ ra: sóng hóa chất sinh học (adrenaline, cortisol) của một cơn giận chỉ tồn tại trong máu đúng **90 giây**. Sau 90 giây, nếu bạn vẫn còn điên tiết, đó là do bạn đang tự 'bơm lại vòng lặp suy nghĩ' trong đầu.",
        "**Biểu hiện tại 14 PGD:** 20h30 tối, bạn thấy báo cáo một PGD làm sai quy trình nghiêm trọng hoặc nhắn lý do cực kỳ vô trách nhiệm trên nhóm chung. Tim đập nhanh, ngón cái lập tức gõ một tràng dài gay gắt kèm dấu chấm than, tag thẳng tên TPGD trước mặt 13 điểm còn lại. Sáng hôm sau bạn hối hận vì câu từ quá nặng khiến cả nhóm co cụm, không ai dám báo tin xấu sớm nữa.",
        "**Cách hóa giải thực chiến:** Áp dụng **Giao thức 90 Giây** cho mọi tin nhắn/sự cố nóng: (1) **Đặt điện thoại úp xuống** ngay khi thấy nhịp tim tăng hoặc muốn gõ phản pháo; (2) **Thở sinh lý (Physiological Sigh)** 3 nhịp (hít 2 hơi ngắn liên tiếp qua mũi cho căng phổi, thở ra thật chậm qua miệng) để kích hoạt hệ thần kinh đối giao cảm; (3) **Gõ nháp ra Note, KHÔNG gõ vào ô chat Zalo**; (4) Sau 90 giây (hoặc 10 phút với ca nặng), đọc lại bản nháp và lọc bỏ mọi tính từ phán xét con người, chỉ giữ lại: [Sự việc thực tế] + [Yêu cầu hành động] + [Thời hạn]."
      ],
      realCase: "16h chiều thứ Sáu, 1 TPGD nhắn lên nhóm KV báo mất 1 bộ hồ sơ gốc quan trọng đúng ngày kiểm toán, kèm giọng đổ lỗi cho nhân viên cũ. Cơn nóng bốc lên, QLKV định nhắn mắng gay gắt ngay trên nhóm. Nhớ quy tắc 90 giây, QLKV úp máy, đi rót một ly nước và thở chậm. Quay lại sau 3 phút, QLKV chỉ nhắn đúng 2 dòng trung tính: 'Đã nhận thông tin. Gọi riêng cho anh sau 5 phút để khoanh vùng phương án xử lý gốc, các điểm khác vẫn giữ nguyên nhịp chốt số'. Sự cố được dập êm và TPGD cực kỳ nể bản lĩnh của sếp.",
      keyTakeaways: [
        "Sóng hóa chất của cơn giận chỉ kéo dài 90 giây — đừng ra quyết định 6 tháng trong cơn sóng 90 giây.",
        "Quy tắc vàng Zalo: Khen thì nhắn trên nhóm chung, góp ý nóng hoặc xử lý sự cố cá nhân thì chuyển sang gọi riêng 1-1.",
        "Không bao giờ soạn câu trả lời nóng trực tiếp trong ô chat Zalo (rất dễ lỡ tay bấm Gửi) — hãy gõ ra Note nếu cần xả."
      ],
      action: "Cài ngay một 'luật cứng cá nhân' cho 7 ngày tới: Bất kỳ tin nhắn nào khiến bạn thấy bực trong người, bắt buộc úp điện thoại chờ tối thiểu 90 giây và thở 3 nhịp chậm trước khi chạm vào bàn phím.",
      questions: [
        q(
          "Theo khoa học thần kinh, 'Quy tắc 90 giây' của Jill Bolte Taylor nói lên điều gì về cơn giận?",
          [
            "Bạn phải giải quyết xong mọi vấn đề công việc trong 90 giây.",
            "Sau 90 giây bạn sẽ quên hoàn toàn sự cố vừa xảy ra.",
            "Phản ứng hóa sinh tự nhiên của một cơn giận chỉ tồn tại khoảng 90 giây; nếu cơn giận kéo dài hơn, đó là do bạn tự duy trì nó bằng suy nghĩ lặp lại.",
            "Chỉ cần đếm nhẩm 90 giây là nhân viên sẽ tự sửa sai."
          ],
          2,
          "Cơn sóng adrenaline/cortisol tự tan sau khoảng 90 giây nếu bạn không tiếp thêm nhiên liệu bằng cách nhai đi nhai lại câu chuyện trong đầu."
        ),
        q(
          "Hiện tượng 'Amygdala Hijack' (Cướp quyền cảm xúc) gây hại nhất cho QLKV ở điểm nào?",
          [
            "Nó làm tắt tạm thời vỏ não trước trán (tư duy chiến lược, nhìn dài hạn), khiến bạn phản ứng bốc đồng và phát ngôn làm tổn thương niềm tin đội ngũ.",
            "Nó làm giảm khả năng gõ phím nhanh trên điện thoại.",
            "Nó khiến bạn trở nên quá hiền lành với nhân viên.",
            "Nó chỉ xảy ra khi bạn thiếu ngủ trên 48 giờ."
          ],
          0,
          "Khi hạch hạnh nhân chiếm quyền kiểm soát, não chuyển sang chế độ chiến đấu tức thời, đánh mất hoàn toàn sự tỉnh táo và khả năng cân nhắc hệ quả dài hạn."
        ),
        q(
          "Hậu quả nguy hiểm nhất khi QLKV thường xuyên 'nổi nóng công khai' trên nhóm Zalo 14 PGD là gì?",
          [
            "Nhóm Zalo có nhiều tin nhắn hơn bình thường.",
            "Các PGD sẽ đoàn kết hơn để chống lại đối thủ.",
            "Tỷ lệ giải ngân tự động tăng lên ngay lập tức.",
            "TPGD sẽ học cách giấu tin xấu cho đến khi không thể giấu được nữa vì sợ bị bêu tên trước tập thể."
          ],
          3,
          "Trừng phạt cảm xúc công khai giết chết an toàn tâm lý — hậu quả là bạn trở thành người cuối cùng biết về rủi ro nợ xấu và gãy vận hành."
        ),
        q(
          "Kỹ thuật 'Physiological Sigh' (Thở sinh lý: hít 2 hơi ngắn qua mũi, thở ra chậm dài qua miệng) giúp hạ nhiệt nhanh vì sao?",
          [
            "Nó đánh lạc hướng bạn để quên mất tin nhắn Zalo.",
            "Nó giúp mở các phế nang, thải CO2 nhanh và kích hoạt trực tiếp hệ thần kinh đối giao cảm làm chậm nhịp tim chỉ sau 2–3 nhịp.",
            "Nó làm tăng lượng adrenaline để bạn phản ứng mạnh hơn.",
            "Đó chỉ là mẹo tâm lý giả dược không có cơ sở sinh học."
          ],
          1,
          "Nghiên cứu của ĐH Stanford (Andrew Huberman) chứng minh Physiological Sigh là cách nhanh nhất theo cơ chế sinh học để hạ nhịp tim và stress cấp tính."
        ),
        q(
          "Khi nhận được một tin nhắn báo lỗi gây ức chế trên Zalo, quy trình xử lý chuẩn của người lãnh đạo giữ đầu lạnh là gì?",
          [
            "Gõ ngay phản hồi dài trên nhóm để chấn chỉnh làm gương cho 13 điểm còn lại.",
            "Chặn tin nhắn nhóm trong 2 ngày để tránh bực mình.",
            "Chuyển tiếp tin nhắn đó cho GĐ Vùng để cấp trên xử lý hộ.",
            "Úp máy 90 giây + thở chậm -> xác nhận ngắn trung tính -> chuyển sang gọi 1-1 để xử lý gốc rễ."
          ],
          3,
          "Hạ nhiệt sinh học trước, tách khỏi sân khấu đám đông, rồi xử lý trực diện 1-1 vào giải pháp là chuẩn mực quản trị cảm xúc cao nhất."
        )
      ]
    },
    {
      day: 12,
      module: "RESIL",
      moduleName: "Chuyên đề 3: Cảm xúc, Bẫy Sếp Tech & Sức bền",
      title: "Bẫy của Sếp mê AI: Nhận diện 'Trốn vào code/dashboard' để né cuộc trò chuyện khó",
      summary: "Đam mê công nghệ, AI và tối ưu dashboard là siêu năng lực của bạn — nhưng nó cũng là 'hầm trú ẩn tinh vi nhất'. Đôi khi bạn thức đêm tinh chỉnh biểu đồ không phải vì Khu vực cần thêm 1 trang báo cáo, mà vì não đang né một cuộc gọi đối chất khó chịu với TPGD.",
      deepDive: [
        "**Cơ chế tâm lý:** Tâm lý học gọi đây là **Productive Procrastination (Trì hoãn có vỏ bọc năng suất)** và **Displacement Activity (Hành vi thay thế)**. Với người yêu thích tư duy logic, AI và code, thế giới của dữ liệu mang lại cảm giác kiểm soát tuyệt đối và phần thưởng dopamine tức thì (code chạy, UI đẹp, số khớp 100%). Ngược lại, thế giới con người (gọi điện nhắc kỷ luật một TPGD thân quen, đối chất về RFW, hay thương lượng gay gắt với Vùng) đầy bất định và gây khó chịu cảm xúc. Não bộ sẽ âm thầm dụ bạn: 'Để mình tối ưu thêm cái biểu đồ phân tích phễu nữa cho thật hoàn hảo rồi mới gọi cho nó' — thực chất là đang trốn tránh.",
        "**Biểu hiện ở QLKV đam mê tech:** Bạn bỏ 3 tiếng buổi tối để viết script tự động hóa đẹp lung linh hoặc sửa màu sắc dashboard cho 14 PGD, cảm thấy mình cực kỳ chăm chỉ và tiến bộ. Trong khi đó, 2 cuộc gọi khó nhất trong tuần (nói thẳng với TPGD đang 3 tháng liền tụt số, hoặc gọi chốt phương án xử lý 1 ổ nợ xấu) vẫn nằm nguyên trong danh sách 'để ngày mai'.",
        "**Cách hóa giải thực chiến:** Áp dụng bài kiểm tra **'ROI Công cụ vs. Cuộc gọi khó'**: Trước khi mở IDE, AI hay file dashboard để cải tiến ngoài kế hoạch, tự hỏi thẳng 2 câu: (1) 'Hiện tại có cuộc gọi/cuộc đối chất khó nào mình đang ngại làm không?'; (2) 'Nếu hôm nay không thêm tính năng này mà thay bằng 20 phút gọi thẳng cho 2 TPGD yếu nhất, kết quả Khu vực sẽ tốt hơn ở hướng nào?'. Đặt luật **'Ăn con ếch người trước, chơi với AI sau'**: chỉ mở máy tinh chỉnh tool/dashboard SAU KHI đã hoàn thành xong các cuộc hội thoại khó trong ngày."
      ],
      realCase: "Một tuần nọ, 3 PGD liên tục đỏ chỉ tiêu nhưng QLKV lại dành trọn 2 buổi chiều để nâng cấp dashboard tự động chấm điểm màu sắc và viết prompt AI phân tích báo cáo rất công phu. Khi tự soi lại lịch tuần, QLKV giật mình nhận ra: mình không hề thiếu dữ liệu (đã biết thừa 3 điểm đó yếu ở đâu từ thứ Hai), mà chỉ đang 'trốn vào thế giới code sạch sẽ' để trì hoãn cuộc nói chuyện thẳng thắn về việc luân chuyển nhân sự.",
      keyTakeaways: [
        "Trì hoãn nguy hiểm nhất của sếp giỏi không phải là lướt mạng xã hội, mà là 'làm việc công nghệ trông rất năng suất' để né việc khó về con người.",
        "Dashboard và AI giúp bạn NHÌN RÕ vấn đề trong 5 phút — nhưng chỉ CUỘC TRÒ CHUYỆN THẲNG THẮN mới thay đổi hành vi của 14 TPGD.",
        "Luật vàng: Giải quyết cuộc gọi khó trước (Eat the Frog), rồi mới thưởng cho mình thời gian build AI/dashboard."
      ],
      action: "Liệt kê ngay 1 cuộc trò chuyện khó nhất bạn đang trì hoãn trong tuần này (với TPGD, nhân sự hoặc Vùng/HO). Đặt lịch gọi trong 24 giờ tới TRƯỚC KHI thực hiện bất kỳ chỉnh sửa code/dashboard nào tiếp theo.",
      questions: [
        q(
          "'Productive Procrastination' (Trì hoãn có vỏ bọc năng suất) ở một quản lý đam mê AI/dữ liệu thường biểu hiện như thế nào?",
          [
            "Nghỉ làm đi chơi điện tử cả ngày không báo cáo.",
            "Dành hàng giờ tinh chỉnh dashboard, viết script hoặc hỏi AI tối ưu biểu mẫu để trì hoãn các cuộc gọi đối chất/kỷ luật khó chịu với nhân sự.",
            "Dùng AI để rút ngắn thời gian tổng hợp báo cáo từ 2 tiếng xuống 10 phút.",
            "Đào tạo 14 TPGD cách đọc số liệu trên dashboard."
          ],
          1,
          "Làm việc tech trông rất bận rộn và có ích, nhưng nếu nó đang thay thế cho hành động lãnh đạo cốt lõi mà bạn ngại làm, đó chính là Productive Procrastination."
        ),
        q(
          "Vì sao bộ não của người quản lý thích công nghệ lại dễ 'nghiện' trốn vào code và dashboard hơn là đối mặt với con người?",
          [
            "Vì viết code không tốn năng lượng não bộ.",
            "Vì công nghệ luôn quan trọng hơn con người trong bán lẻ tài chính.",
            "Vì nhân viên không thích nói chuyện với QLKV.",
            "Vì code và dữ liệu cho cảm giác kiểm soát rõ ràng, phản hồi nhanh (dopamine sạch), còn đối thoại khó với con người đầy cảm xúc khó lường và dễ gây khó chịu."
          ],
          3,
          "Não luôn ưu tiên sự chắc chắn và phần thưởng nhanh của máy móc hơn là sự bất định và va chạm cảm xúc của con người."
        ),
        q(
          "Câu hỏi tự kiểm tra nào hiệu quả nhất trước khi bạn định dành 2 tiếng nâng cấp một công cụ/dashboard nội bộ?",
          [
            "'Giao diện này đã đủ đẹp để khoe với mọi người chưa?'",
            "'Có model AI nào mới ra hôm nay để thử không?'",
            "'Mình đang nâng cấp vì Khu vực thực sự thiếu thông tin ra quyết định, hay vì mình đang né một cuộc nói chuyện khó?'",
            "'Làm cái này mất bao nhiêu dòng code?'"
          ],
          2,
          "Tự soi động cơ thật phía sau hành động giúp bạn phân biệt rõ giữa 'đòn bẩy công nghệ thực sự' và 'cái cớ né tránh tinh vi'."
        ),
        q(
          "Nguyên tắc sắp xếp thứ tự ưu tiên nào giúp tận dụng đam mê AI/tech mà không làm hỏng hiệu quả điều hành 14 PGD?",
          [
            "Chốt xong các cuộc gọi khó/quyết định nhân sự trước, sau đó mới dành khung giờ cố định để xây dựng công cụ tự động hóa.",
            "Cấm bản thân đụng vào công nghệ và AI trong suốt năm tài chính.",
            "Làm dashboard cả buổi sáng, chiều mệt thì hoãn cuộc gọi sang hôm sau.",
            "Giao toàn bộ việc nói chuyện với TPGD cho AI nhắn tin thay."
          ],
          0,
          "Đặt việc khó về con người lên trước biến đam mê công nghệ thành phần thưởng đúng chỗ và đòn bẩy đúng lúc."
        ),
        q(
          "Dấu hiệu nào cho thấy một tính năng AI/dashboard bạn xây dựng ĐANG thực sự tạo giá trị quản trị (không phải bẫy trốn việc)?",
          [
            "Nó có rất nhiều biểu đồ động phức tạp mà chỉ mình bạn hiểu.",
            "Bạn tốn 10 tiếng xây nó để tiết kiệm 5 phút làm báo cáo mỗi tháng.",
            "Nó cắt giảm thời gian tổng hợp số liệu lặp lại để bạn có THÊM thời gian đi thị trường và coaching 1-1 chất lượng với 14 TPGD.",
            "Nó giúp bạn không cần phải gọi điện cho TPGD nữa."
          ],
          2,
          "Công nghệ quản trị chỉ có giá trị khi nó giải phóng băng thông để bạn làm tốt hơn việc lãnh đạo con người, không phải để thay thế sự hiện diện của người lãnh đạo."
        )
      ]
    },
    {
      day: 13,
      module: "RESIL",
      moduleName: "Chuyên đề 3: Cảm xúc, Bẫy Sếp Tech & Sức bền",
      title: "Burnout do Always-On Dopamine & Kỷ luật cắt kết nối thực sự sau giờ làm",
      summary: "Mệt mỏi của quản lý hiện đại không chỉ đến từ khối lượng việc, mà từ trạng thái 'trực chiến 24/7' trên Zalo. Khi não luôn trong chế độ chờ tiếng ting-ting, bạn không bao giờ vào được giấc ngủ sâu và dần cạn kiệt khả năng ra quyết định sáng suốt.",
      deepDive: [
        "**Cơ chế tâm lý:** Điện thoại và Zalo vận hành theo cơ chế **Variable Reward Schedule (Phần thưởng biến thiên)** giống hệt máy đánh bạc — mỗi lần mở nhóm, bạn không biết sẽ gặp tin chốt đơn vui hay tin sự cố sốc, nên não tiết dopamine ép bạn check đi check lại trong vô thức. Trạng thái 'Always-On' giữ hệ thần kinh giao cảm luôn căng nhẹ ở mức nền (cortisol mãn tính), dẫn đến **Attention Residue (Dư lượng chú ý — Sophie Leroy)**: kể cả lúc ăn cơm với gia đình hay trước khi ngủ, một phần CPU não vẫn đang treo ở 14 PGD, gây kiệt sức âm ỉ (Burnout) và suy giảm trí tuệ cảm xúc.",
        "**Biểu hiện tại 14 PGD:** 22h30 bạn vẫn mở Zalo lướt lại nhóm KV, tiện tay trả lời một câu hỏi không hề khẩn cấp của TPGD. Vô tình bạn tạo ra 2 hệ lụy: (1) Não bạn bị kích hoạt lại chế độ công việc ngay trước giờ ngủ; (2) 14 TPGD hình thành thói quen 'cần gì cứ nhắn sếp lúc nào cũng được' thay vì tự giải quyết trong giờ hành chính.",
        "**Cách hóa giải thực chiến:** Thiết lập **Giao thức Ngắt kết nối có cấu trúc (Structured Disconnect)**: (1) Phân loại rõ ràng với 14 TPGD: sau 20h00 (hoặc khung giờ bạn chọn), **Zalo mặc định tắt thông báo**; nếu có sự cố khẩn cấp thực sự (gian lận, tai nạn, cháy nổ, công an), **GỌI ĐIỆN TRỰC TIẾP** — tin nhắn Zalo không phải kênh khẩn cấp; (2) Tạo 'Nghi thức đóng ca' 5 phút lúc 19h00: viết ra 3 việc ưu tiên sáng mai để não yên tâm 'tắt RAM' (Zeigarnik Effect); (3) Sạc điện thoại ngoài tầm với giường ngủ."
      ],
      realCase: "Một QLKV tự hào vì 'online Zalo 24/7, nhân viên nhắn 23h cũng trả lời sau 2 phút'. Sau 8 tháng, anh bắt đầu mất ngủ triền miên, hay cáu gắt vô cớ trong họp và đọc số liệu hay nhầm lẫn. Khi chuyển sang luật: tắt thông báo Zalo sau 20h30, khẩn cấp thì gọi thẳng số di động, bất ngờ lớn nhất là suốt 2 tháng chỉ có ĐÚNG 1 cuộc gọi khẩn cấp thật sự — 99% tin nhắn đêm trước đây hóa ra hoàn toàn có thể đợi đến 8h sáng hôm sau.",
      keyTakeaways: [
        "Luôn online 24/7 không phải là tận tâm — đó là cách nhanh nhất bào mòn chất lượng quyết định của người lãnh đạo.",
        "Quy ước rõ: Zalo dành cho việc thường (phản hồi trong giờ), Khẩn cấp thật sự thì gọi điện thoại trực tiếp.",
        "Nghi thức viết 3 việc cho ngày mai lúc cuối ngày giúp xóa hiệu ứng Zeigarnik (não tự nhai lại việc dang dở suốt đêm)."
      ],
      action: "Tắt thông báo nhóm Zalo công việc sau một khung giờ cố định tối nay (ví dụ 20h30) và nhắn 1 thông báo ngắn rõ ràng cho 14 TPGD: 'Từ sau 20h30 anh tắt Zalo nghỉ ngơi; có việc khẩn cấp thực sự anh em cứ gọi thẳng điện thoại'.",
      questions: [
        q(
          "Cơ chế tâm lý nào khiến bạn liên tục cầm điện thoại check Zalo công việc vào buổi tối dù không có cuộc gọi khẩn nào?",
          [
            "Variable Reward Schedule (Cơ chế phần thưởng biến thiên) kết hợp nỗi sợ bỏ lỡ sự cố, tạo vòng lặp dopamine cưỡng bức.",
            "Sunk Cost Fallacy.",
            "Hiệu ứng Hào quang.",
            "Nhu cầu phát triển năng lực (Competence)."
          ],
          0,
          "Sự bất định của tin nhắn mới (có thể là tin tốt hoặc tin xấu) kích hoạt hệ thống dopamine giống máy đánh bạc, khiến não liên tục muốn kiểm tra."
        ),
        q(
          "Khái niệm 'Attention Residue' (Dư lượng chú ý) giải thích điều gì khi bạn vừa ăn tối với gia đình vừa liếc tin nhắn công việc?",
          [
            "Bạn có khả năng đa nhiệm xuất sắc gấp đôi người thường.",
            "Bạn sẽ giải quyết công việc nhanh hơn vào sáng hôm sau.",
            "Một phần lớn băng thông nhận thức vẫn bị kẹt lại ở công việc suốt nhiều phút sau khi đặt máy xuống, khiến bạn vừa không nghỉ ngơi thật sự vừa không hiện diện trọn vẹn.",
            "Nó giúp giảm cortisol trong máu."
          ],
          2,
          "Mỗi lần chuyển mạch sang công việc dù chỉ 30 giây đều để lại 'dư lượng chú ý', phá vỡ quá trình phục hồi của hệ thần kinh."
        ),
        q(
          "Vì sao việc QLKV thường xuyên trả lời các tin nhắn Zalo không khẩn cấp lúc 22h–23h lại phản tác dụng trong dài hạn?",
          [
            "Nó làm tốn pin điện thoại của TPGD.",
            "Nó tự đào tạo đội ngũ thói quen nhắn bất kỳ lúc nào thay vì tự suy nghĩ, đồng thời phá hỏng giấc ngủ và độ sắc bén của chính QLKV.",
            "Nó khiến GĐ Vùng nghĩ bạn làm việc chậm.",
            "Nó vi phạm chính sách của ứng dụng Zalo."
          ],
          1,
          "Hành vi bạn dung túng là hành vi bạn đang khuyến khích. Trả lời ngay lúc nửa đêm dạy đội ngũ rằng ranh giới thời gian không tồn tại."
        ),
        q(
          "'Nghi thức đóng ca' 5 phút (viết ra 3 đầu việc ưu tiên cho sáng mai trước khi tắt máy) giúp ngủ ngon hơn nhờ hóa giải hiệu ứng nào?",
          [
            "Tâm lý bầy đàn.",
            "Hiệu ứng Hào quang.",
            "Thiên lệch Neo giữ.",
            "Hiệu ứng Zeigarnik — xu hướng bộ não cứ tự động nhắc đi nhắc lại các đầu việc dang dở chưa có kế hoạch xử lý."
          ],
          3,
          "Khi bạn viết rõ 'sáng mai 8h30 làm việc A, B, C', não nhận tín hiệu đầu việc đã được lưu an toàn và ngừng phát tín hiệu nhắc nhở suốt đêm."
        ),
        q(
          "Cách thiết lập ranh giới sau giờ làm nào vừa đảm bảo không bỏ sót khủng hoảng thật, vừa bảo vệ sức bền cho QLKV?",
          [
            "Tắt thông báo Zalo sau giờ quy ước, và thống nhất rõ với 14 TPGD rằng mọi sự cố khẩn cấp thực sự phải gọi điện trực tiếp.",
            "Vẫn bật chuông mọi nhóm Zalo nhưng cố gắng không nhìn vào màn hình.",
            "Tắt nguồn điện thoại hoàn toàn từ 17h30 đến 8h sáng hôm sau.",
            "Giao điện thoại cá nhân cho trợ lý giữ vào buổi tối."
          ],
          0,
          "Tách kênh 'Tin nhắn thường (Zalo)' khỏi kênh 'Khẩn cấp thật (Gọi thoại)' là cách chuyên nghiệp nhất để vừa an tâm quản trị rủi ro vừa phục hồi năng lượng."
        )
      ]
    },
    {
      day: 14,
      module: "RESIL",
      moduleName: "Chuyên đề 3: Cảm xúc, Bẫy Sếp Tech & Sức bền",
      title: "Gỡ hội chứng 'Phải tự mình gánh hết': Giữ ranh giới cảm xúc với 14 PGD",
      summary: "Một QLKV có trách nhiệm cao rất dễ mắc 'Hội chứng Người hùng' — ôm luôn nỗi lo, sự thất vọng và cả phần việc của 14 TPGD lên vai mình. Đồng cảm không có nghĩa là chìm cùng người khác; lãnh đạo bền bỉ cần ranh giới cảm xúc rõ ràng.",
      deepDive: [
        "**Cơ chế tâm lý:** Tâm lý học phân biệt rõ **Emotional Contagion (Lây nhiễm cảm xúc — bạn hút hết lo âu, chán nản của 14 PGD vào người mình)** với **Cognitive Empathy (Thấu cảm nhận thức — bạn hiểu rõ họ đang khó ở đâu, nhưng giữ tâm mình đứng vững ở bên ngoài cơn bão để dẫn đường)**. Song song đó là **Hero Syndrome (Hội chứng Người hùng)** và **Over-functioning (Làm thay quá mức)**: khi bạn càng lao vào gánh hộ mỗi lần TPGD kêu mệt hoặc bế tắc, hệ thống sẽ tự cân bằng ngược lại bằng cách khiến TPGD ngày càng thụ động (Under-functioning).",
        "**Biểu hiện tại 14 PGD:** Thấy 1 PGD bị tụt số và TPGD tỏ ra chán nản, bạn áy náy, tự nhận luôn việc gọi điện xử lý khách khó, tự viết lại kịch bản, rồi về nhà mang nguyên tâm trạng nặng nề đó theo suốt cuối tuần. Bạn gánh hộ cả kết quả lẫn cảm xúc của họ — kết quả là bạn kiệt sức còn TPGD không bao giờ trưởng thành để tự gánh PGD của mình.",
        "**Cách hóa giải thực chiến:** Thực hành **Ranh giới 2 vòng tròn trách nhiệm** và câu hỏi trả quyền làm chủ: Khi TPGD mang một vấn đề kèm cảm xúc tiêu cực đến, hãy lắng nghe bình tĩnh (Cognitive Empathy), không lập tức nhảy vào giải cứu, mà hỏi ngược lại: **'Em đang đứng ở vị trí TPGD của điểm này, với tình huống hiện tại em đề xuất 2 phương án xử lý nào?'**. Nhắc bản thân mỗi tối: 'Mình chịu trách nhiệm 100% về định hướng, công cụ, huấn luyện và quyết định nhân sự — nhưng mình KHÔNG thể sống thay, làm thay và gánh thay cảm xúc của 14 con người trưởng thành'."
      ],
      realCase: "Suốt quý 1, bất cứ khi nào một PGD có ca khách hàng khiếu nại căng hoặc nhân sự mâu thuẫn, QLKV đều trực tiếp nhảy vào đứng mũi chịu sào xử lý từ A đến Z vì 'để mình làm cho nhanh và đỡ tội anh em'. Đến quý 2, lịch của QLKV kín đặc các vụ 'chữa cháy', không còn thời gian làm chiến lược. Sau khi áp dụng luật 'TPGD phải tự mang ít nhất 1 phương án đề xuất trước khi gọi sếp', số cuộc gọi chữa cháy giảm 60% chỉ sau 3 tuần và các TPGD cứng cáp lên trông thấy.",
      keyTakeaways: [
        "Thấu cảm nhận thức (hiểu nỗi khó nhưng giữ đầu lạnh) giúp bạn cứu đội; lây nhiễm cảm xúc (lo lắng cùng họ) làm cả hai cùng chìm.",
        "Sếp càng làm thay (Over-functioning), cấp dưới càng thụ động (Under-functioning) — trao lại bài toán là cách thương nhân sự đúng đắn nhất.",
        "Luật 'Không mang vấn đề trần trụi': TPGD báo vấn đề phải kèm ít nhất 1 phương án đề xuất của chính họ."
      ],
      action: "Trong 24 giờ tới, khi có TPGD nhắn/gọi báo một vấn đề mà theo thói quen bạn định nhảy vào xử lý hộ ngay, hãy dừng lại và hỏi đúng 1 câu: 'Theo em, 2 hướng xử lý tốt nhất cho điểm mình lúc này là gì?'",
      questions: [
        q(
          "Sự khác biệt cốt lõi giữa 'Thấu cảm nhận thức' (Cognitive Empathy) và 'Lây nhiễm cảm xúc' (Emotional Contagion) ở người lãnh đạo là gì?",
          [
            "Thấu cảm nhận thức là vô cảm, không quan tâm đến nhân viên.",
            "Hai khái niệm này hoàn toàn giống nhau.",
            "Lây nhiễm cảm xúc giúp QLKV đưa ra quyết định sáng suốt hơn.",
            "Thấu cảm nhận thức giúp bạn hiểu rõ góc nhìn và khó khăn của TPGD nhưng vẫn giữ được sự bình tĩnh để dẫn dắt; lây nhiễm cảm xúc khiến bạn bị cuốn vào lo âu/bất lực giống họ."
          ],
          3,
          "Nếu bác sĩ cũng hoảng loạn như bệnh nhân thì không ai cầm dao mổ được. Lãnh đạo cần hiểu nỗi đau của tuyến đầu nhưng phải giữ tâm thế vững vàng."
        ),
        q(
          "Theo động lực học hệ thống gia đình/tổ chức (Bowen), khi QLKV liên tục rơi vào trạng thái 'Over-functioning' (nhảy vào gánh thay, làm thay), phản ứng tất yếu của TPGD là gì?",
          [
            "Họ sẽ tự giác học hỏi nhanh hơn gấp đôi.",
            "Họ rơi vào 'Under-functioning' — dần giảm sự chủ động, ỷ lại và chờ sếp ra tay giải cứu mỗi khi gặp ca khó.",
            "Họ sẽ xin nghỉ việc hàng loạt ngay tuần sau.",
            "Họ sẽ tự động tăng gấp đôi doanh số."
          ],
          1,
          "Over-functioning và Under-functioning là hai đầu của một chiếc bập bênh: bạn càng gánh nhiều phần việc của họ, cơ bắp tự chủ của họ càng teo lại."
        ),
        q(
          "Khi một TPGD gọi điện than phiền và đẩy một sự cố vận hành sang cho bạn xử lý, câu hỏi nào vừa giữ ranh giới tốt vừa giúp họ trưởng thành?",
          [
            "'Thôi đưa số khách đây anh gọi xử lý luôn cho nhanh.'",
            "'Việc của điểm em thì em tự mà lo, đừng gọi anh mấy chuyện này.'",
            "'Anh hiểu ca này đang căng. Đứng ở vai trò TPGD, em thấy có 2 phương án xử lý nào khả thi nhất lúc này?'",
            "'Để anh hỏi xem các điểm khác có bị thế không rồi tuần sau tính.'"
          ],
          2,
          "Ghi nhận áp lực trước rồi trao trả quyền tư duy giải pháp giúp bạn không bị 'chất khỉ lên lưng' mà vẫn đồng hành hiệu quả."
        ),
        q(
          "Ranh giới trách nhiệm lành mạnh nhất của một QLKV đối với 14 PGD là gì?",
          [
            "Chịu trách nhiệm cung cấp định hướng rõ ràng, công cụ, huấn luyện, tiêu chuẩn và quyết định nhân sự — còn việc thực thi hàng ngày và quản trị cảm xúc cá nhân thuộc về TPGD.",
            "Chịu trách nhiệm về mọi cảm xúc vui buồn và từng thao tác nhỏ của toàn bộ nhân viên 14 điểm.",
            "Chỉ giao chỉ tiêu đầu tháng rồi không cần quan tâm bất cứ chuyện gì nữa.",
            "Đứng ra chịu phạt thay cho TPGD mỗi khi họ vi phạm quy trình."
          ],
          0,
          "Phân định rõ vòng tròn trách nhiệm giúp bạn dồn 100% năng lượng vào việc đúng vai trò QLKV và giữ được sức bền tinh thần dài hạn."
        ),
        q(
          "Dấu hiệu nào cho thấy bạn đang bị 'Hội chứng Người hùng' (Hero Syndrome) chi phối?",
          [
            "Bạn huấn luyện TPGD tự xử lý khiếu nại khách hàng theo khung chuẩn.",
            "Bạn phân quyền rõ ràng cho các TPGD kỳ cựu hỗ trợ điểm mới.",
            "Bạn dành thời gian phân tích dữ liệu chiến lược cho quý tới.",
            "Bạn thấy khó chịu hoặc lo lắng nếu một sự cố được giải quyết mà không có sự nhúng tay trực tiếp của mình, và lịch tuần kín đặc việc chữa cháy."
          ],
          3,
          "Hero Syndrome nuôi dưỡng cái tôi 'chỉ mình mới cứu được tình hình', nhưng cái giá phải trả là sự kiệt sức của bản thân và sự yếu đi của cả hệ thống."
        )
      ]
    },
    {
      day: 15,
      module: "RESIL",
      moduleName: "Chuyên đề 3: Cảm xúc, Bẫy Sếp Tech & Sức bền",
      title: "Resilience Protocol: Lịch hồi phục ngày–tuần–quý giữ đầu lạnh xuyên 12 tháng KPI",
      summary: "Điều hành 14 PGD là một giải marathon 12 chặng liên tiếp, không phải cuộc chạy nước rút 100 mét. Sức bền tâm lý không đến từ 'ý chí gồng mình', mà đến từ một hệ thống hồi phục có lịch trình rõ ràng theo nhịp Ngày – Tuần – Quý.",
      deepDive: [
        "**Cơ chế tâm lý:** Nghiên cứu về hiệu suất đỉnh cao của Jim Loehr & Tony Schwartz (Corporate Athlete) chỉ ra: năng lượng con người vận hành theo **sóng dao động (Oscillation)** giữa tiêu hao và phục hồi, không phải đường thẳng chạy mãi không nghỉ. Stress không phải kẻ thù — **Stress mà KHÔNG có phục hồi (Recovery)** mới gây gãy gục. Các vận động viên đỉnh cao không hơn người thường ở việc họ chịu đòn giỏi hơn, mà ở việc họ quản trị nhịp hồi phục cực kỳ kỷ luật để luôn bước vào hiệp đấu mới với vỏ não trước trán sắc bén nhất.",
        "**Biểu hiện tại 14 PGD:** Sau ngày 30 chốt số căng thẳng, nhiều QLKV không có nổi 1 buổi xả hơi thực sự mà lao ngay vào mùng 1 tháng mới với năng lượng còn 40%. Đến tháng thứ 7–8 trong năm, hiệu ứng tích tụ khiến họ mất dần sự sắc bén, dễ cáu gắt với tuyến dưới, ngại đổi mới và đánh mất niềm vui công việc.",
        "**Cách hóa giải thực chiến:** Xây dựng **Resilience Protocol 3 tầng** cố định vào lịch như lịch họp Vùng: (1) **Nhịp Ngày (Micro-Recovery)**: 20–30 phút vận động thể chất ra mồ hôi (đốt cortisol thừa) + Nghi thức đóng ca 5 phút + Tắt thông báo Zalo sau giờ quy ước; (2) **Nhịp Tuần (Weekly Reset)**: 1 buổi cuối tuần 'Zero-Work' đúng nghĩa (không mở bảng số, không nói chuyện KPI) + 15 phút chiều Chủ nhật soi 3 câu: *Tuần qua mình làm tốt nhất điều gì? Đã mắc bẫy tâm lý nào? 1 việc quan trọng nhất tuần tới là gì?*; (3) **Nhịp Quý (Quarterly Decompression)**: Sau mỗi kỳ chốt quý, dành trọn 1–2 ngày tách khỏi nhịp vận hành để tái nạp năng lượng, gặp gỡ bạn bè ngoài ngành hoặc học sâu một kỹ năng mới (AI/công nghệ theo đúng đam mê lành mạnh)."
      ],
      realCase: "Năm trước, QLKV chạy xuyên 12 tháng không nghỉ phép ngày nào, kết quả quý 4 sụt phong độ nặng vì kiệt sức và bị ốm 1 tuần đúng mùa cao điểm. Năm nay anh áp dụng đúng Resilience Protocol: tập thể thao 4 buổi/tuần, giữ cứng ngày Chủ nhật không mở dashboard, và lấy 2 ngày nghỉ trọn vẹn sau mỗi kỳ chốt quý. Kết quả cả năm 12 tháng đều giữ phong độ ổn định, ra quyết định nhân sự dứt khoát hơn hẳn và tinh thần cả 14 PGD cũng bình ổn theo nhịp của sếp.",
      keyTakeaways: [
        "Sức bền không phải là 'cố gồng không nghỉ' — mà là kỷ luật dao động giữa Tập trung cao độ và Phục hồi sâu.",
        "Trạng thái tinh thần của QLKV là 'bộ điều nhiệt cảm xúc' của cả 14 PGD: bạn giữ được đầu lạnh và năng lượng sạch, cả Khu vực mới bền.",
        "Lịch phục hồi không đưa vào calendar cố định thì sẽ luôn bị công việc hàng ngày nuốt chửng."
      ],
      action: "Mở lịch cá nhân ngay bây giờ và khóa cứng 3 lịch hồi phục của riêng bạn cho tháng này: (1) Khung giờ vận động hàng ngày; (2) Khung giờ 'Zero-Work' cuối tuần; (3) Ngày nghỉ tái nạp sau khi chốt tháng/quý.",
      questions: [
        q(
          "Theo nghiên cứu hiệu suất đỉnh cao của Loehr & Schwartz, nguyên nhân thực sự dẫn đến kiệt sức (Burnout) là gì?",
          [
            "Do có áp lực KPI hàng tháng.",
            "Do làm việc trong ngành tài chính bán lẻ.",
            "Do áp lực cao kéo dài mà KHÔNG có chu kỳ phục hồi (Recovery) tương xứng.",
            "Do phải sử dụng công nghệ và dashboard."
          ],
          2,
          "Áp lực có kiểm soát kèm phục hồi sẽ giúp tăng sức bền (như tập tạ); chỉ khi tiêu hao liên tục không phục hồi mới gây chấn thương tâm lý."
        ),
        q(
          "Vì sao 20–30 phút vận động thể chất mỗi ngày lại là vũ khí tâm lý cực mạnh cho QLKV chịu áp lực KPI?",
          [
            "Vì vận động giúp chuyển hóa lượng cortisol/adrenaline tích tụ từ căng thẳng trong ngày, cải thiện giấc ngủ sâu và phục hồi chức năng vỏ não trước trán.",
            "Vì giúp bạn có lý do để từ chối họp với Vùng.",
            "Vì giúp bạn gõ tin nhắn Zalo nhanh hơn.",
            "Vì vận động thay thế hoàn toàn nhu cầu ngủ."
          ],
          0,
          "Căng thẳng công việc kích hoạt phản ứng sinh học nhưng bạn lại ngồi yên trước màn hình; vận động thể chất giúp hoàn tất chu trình xả stress sinh học đó."
        ),
        q(
          "Trong phiên tự vấn 15 phút chiều Chủ nhật (Weekly Reset), 3 câu hỏi nào giúp bạn vừa giữ sự sắc bén tâm lý vừa vào tuần mới nhẹ đầu?",
          [
            "Ai đáng bị kỷ luật nhất? Ai làm mình bực nhất? Bao giờ mới hết tháng?",
            "Tuần qua mình làm tốt nhất điều gì? Mình đã rơi vào bẫy tâm lý nào? 1 việc đòn bẩy quan trọng nhất tuần tới là gì?",
            "Mình cần viết thêm mấy cái dashboard nữa? Có tin đồn gì từ HO không?",
            "Tháng này thị trường khó đến mức nào? Đối thủ đang làm gì?"
          ],
          1,
          "Ba câu hỏi này cân bằng giữa ghi nhận (giữ động lực), tự nhận thức (chống bẫy nhận thức) và định hướng ưu tiên (giảm rối loạn đầu tuần)."
        ),
        q(
          "Câu nói 'QLKV là bộ điều nhiệt cảm xúc của cả 14 PGD' mang ý nghĩa thực chiến nào?",
          [
            "QLKV phải luôn giữ biểu cảm lạnh lùng không bao giờ cười.",
            "QLKV không được phép cảm thấy mệt mỏi.",
            "QLKV có nhiệm vụ kiểm tra điều hòa nhiệt độ tại 14 PGD.",
            "Nhịp độ bình tĩnh hay hoảng loạn của QLKV sẽ trực tiếp định hình bầu không khí và chất lượng thực thi của cả 14 TPGD bên dưới."
          ],
          3,
          "Cảm xúc của lãnh đạo có hiệu ứng khuếch đại cực mạnh xuống tuyến dưới. Chăm sóc sức bền của bản thân chính là đang bảo vệ hiệu suất của cả 14 PGD."
        ),
        q(
          "Điều gì quyết định một 'Resilience Protocol' (Lịch hồi phục) có thực sự được duy trì xuyên suốt 12 tháng KPI hay bị bỏ dở sau 1 tuần?",
          [
            "Viết một bản kế hoạch thật dài 10 trang cho đẹp.",
            "Đặt lịch phục hồi cố định vào calendar như lịch họp bắt buộc, bắt đầu từ những thói quen nhỏ nhất có thể duy trì kể cả tuần cao điểm.",
            "Chờ đến khi nào hết áp lực KPI mới bắt đầu nghỉ ngơi.",
            "Chỉ áp dụng khi cảm thấy đã kiệt sức hoàn toàn."
          ],
          1,
          "Phục hồi phải được lịch hóa và thiết kế đủ gọn để sống sót qua cả tuần chốt số — nếu đợi rảnh mới nghỉ thì bạn sẽ không bao giờ được nghỉ."
        )
      ]
    }
  ];

  window.COURSES.push({
    id: "applied-psych-15",
    icon: "🧠",
    accent: "#a855f7",
    accentSoft: "rgba(168, 85, 247, 0.14)",
    badge: "15 Ngày • Tâm lý Lãnh đạo",
    title: "Tâm Lý Học Ứng Dụng Cho Quản Lý",
    subtitle: "Chống bẫy nhận thức, thuyết phục 2 chiều (TPGD & Vùng/HO) và giữ đầu lạnh bền bỉ",
    modules: [
      { id: "BIAS", label: "Chuyên đề 1: Bẫy Nhận thức (1–5)", short: "Nhận thức" },
      { id: "PERS", label: "Chuyên đề 2: Thuyết phục & Managing Up (6–10)", short: "Thuyết phục" },
      { id: "RESIL", label: "Chuyên đề 3: Cảm xúc & Sức bền (11–15)", short: "Sức bền" }
    ],
    lessons: lessons
  });
})();
