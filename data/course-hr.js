window.COURSES = window.COURSES || [];
(function() {
  function q(text, opts, ans, explain) {
    return { text, opts, ans, explain };
  }

  const lessons = [
    {
      day: 1,
      module: "HIRE",
      moduleName: "Chuyên đề 1: Tuyển dụng, Liêm chính & Phân loại",
      title: "Phỏng vấn hành vi (STAR) bóc mặt nạ ứng viên tài chính bán lẻ",
      summary: "Ứng viên ngành tài chính tiêu dùng thường rất giỏi nói miệng về doanh số nhưng lại giấu nhẹm cách họ chạy số ẩu, cắt quy trình thẩm định hoặc bỏ rơi nợ quá hạn. Phỏng vấn hành vi STAR cấp QLKV không hỏi giả định mà đào sâu bằng chứng quá khứ có số liệu kiểm chứng để bóc lớp vỏ diễn xuất.",
      deepDive: [
        "**Cấm hỏi câu giả định, chỉ khoan bằng chứng hành vi (Behavioral Probing):** Thay vì hỏi 'Nếu khách thiếu giấy tờ nhưng sắp chốt giải ngân cuối tháng, bạn xử lý sao?' (ai cũng sẽ trả lời đúng sách giáo khoa), hãy hỏi: 'Kể lại lần gần nhất bạn từ chối một hồ sơ giá trị lớn khi chỉ tiêu GNN của phòng đang thiếu dưới 85%'. Ép ứng viên mô tả rõ bối cảnh (S), nhiệm vụ (T), hành động thực tế của chính họ (A — tránh chữ 'chúng tôi') và kết quả đo được (R).",
        "**Kỹ thuật 'Đào 3 tầng' (3-Layer Follow-up) để kiểm tra độ thật:** Khi ứng viên kể thành tích đạt 140% GNN, QLKV hỏi tiếp 3 lớp: (1) Tỷ lệ DPD0 và FPD (First Payment Default) của rổ hồ sơ đó sau 60 ngày là bao nhiêu? (2) Khách hàng đó đến từ nguồn tự khai thác, môi giới (cò) hay data công ty? (3) Có hồ sơ nào bị Audit/Kiểm soát nội bộ nhắc nhở không? Ứng viên làm thật nhớ chi tiết cực sắc; ứng viên bịa chuyện hoặc chạy số bẩn sẽ lập tức lúng túng ở tầng 2.",
        "**Nhận diện 3 cờ đỏ (Red Flags) đặc thù tài chính bán lẻ:** (1) Đổ lỗi toàn bộ nợ xấu hoặc chỉ tiêu thấp cho bộ phận Thẩm định/Thu hồi nợ/Thị trường; (2) Khoe 'linh hoạt bỏ qua bước xác minh thực địa' như một chiến công; (3) Không trả lời được con số tỷ lệ chuyển đổi (Lead-to-Disbursement) hoặc cơ cấu danh mục nợ của chính mình quản lý."
      ],
      realCase: "Một ứng viên từng làm Trưởng nhóm tín dụng ngân hàng tư nhân ứng tuyển vị trí TPGD huyện X, CV ghi vượt 150% doanh số 6 tháng liên tiếp. Khi QLKV đào sâu bằng STAR ở tầng 2 về tỷ lệ quá hạn kỳ đầu (FPD) và nguồn khách, ứng viên thừa nhận 70% hồ sơ đến từ 2 đầu mối cò xe máy cũ và không nắm được tỷ lệ thu hồi sau giải ngân vì 'đó là việc của bộ phận thu nợ'. QLKV lập tức loại dù phòng đang khuyết TPGD 3 tuần — tránh nguy cơ rước về quả bom RFW.",
      keyTakeaways: [
        "Hành vi quá khứ trong áp lực chỉ tiêu là chỉ báo chính xác nhất cho hành vi tương lai tại PGD.",
        "Luôn tách chữ 'chúng tôi' thành 'cá nhân bạn đã làm gì' và đối chiếu doanh số đi kèm chất lượng nợ (DPD0/RFW).",
        "Thà để trống ghế TPGD thêm 2 tuần còn hơn tuyển một người giỏi nói nhưng mang tư duy chạy số bất chấp."
      ],
      action: "Viết ra 5 câu hỏi phỏng vấn STAR kèm câu hỏi đào tầng 2 dành riêng cho vị trí TPGD và CVKD tại khu vực 14 PGD (tập trung vào: áp lực GNN cuối tháng, từ chối hồ sơ rủi ro, xử lý khách hàng gian dối, và kiểm soát nợ kỳ đầu). Lưu thành bộ câu hỏi chuẩn để dùng ngay buổi phỏng vấn tới.",
      questions: [
        q(
          "Trong phỏng vấn tuyển TPGD cho chi nhánh đang thiếu 20% GNN, câu hỏi nào giúp QLKV bóc tách hành vi thực tế tốt nhất?",
          [
          "Nếu cuối tháng thiếu số, bạn có đồng ý duyệt hồ sơ thiếu xác minh nhà không?",
          "Bạn đánh giá thế nào về tầm quan trọng của việc kiểm soát rủi ro tín dụng?",
          "Bạn tự tin mình sẽ đưa PGD này đạt 120% GNN trong bao lâu?",
          "Hãy kể cụ thể một lần bạn buộc phải từ chối hồ sơ lớn dù phòng đang rất khát doanh số cuối tháng, bạn đã làm gì và hậu quả ra sao?"
          ],
          3,
          "Câu hỏi hành vi quá khứ (STAR) buộc ứng viên phải đưa ra sự kiện cụ thể, hành động thực tế và kết quả, khó tô hồng hơn câu hỏi giả định hay lý thuyết."
        ),
        q(
          "Khi ứng viên liên tục dùng từ 'chúng tôi đã xử lý', 'team em đã đẩy số lên 130%', QLKV nên phản ứng thế nào?",
          [
          "Ghi nhận ứng viên có tinh thần đồng đội cao và chuyển sang câu tiếp theo.",
          "Chấp nhận nếu CV của ứng viên có giấy khen tập thể.",
          "Trừ điểm ngay vì ứng viên không có năng lực lãnh đạo cá nhân.",
          "Ngắt nhẹ và hỏi rõ: 'Trong kết quả đó, phần việc trực tiếp của riêng bạn là gì, bạn tự quyết định điều gì?'"
          ],
          3,
          "Nhiều ứng viên 'ăn theo' thành tích của tập thể hoặc địa bàn. Bắt buộc bóc tách hành động cá nhân (Action) để biết năng lực thực."
        ),
        q(
          "Ứng viên khoe đạt 160% doanh số ở công ty cũ. Câu hỏi đào tầng 2 sắc bén nhất trong ngành tài chính bán lẻ là gì?",
          [
          "Lúc đó bạn được thưởng bao nhiêu tiền?",
          "Sếp cũ có khen ngợi bạn trước toàn công ty không?",
          "Bạn có nghĩ mình lặp lại được con số đó ở F88 không?",
          "Tỷ lệ khách trễ hạn kỳ đầu (FPD) hoặc quá hạn DPD0 của rổ hồ sơ đó sau 2-3 tháng là bao nhiêu, và nguồn khách đến từ đâu?"
          ],
          3,
          "Trong tín dụng bán lẻ, doanh số không đi kèm chất lượng danh mục (FPD/DPD0) và nguồn khách sạch là con số vô nghĩa, thậm chí nguy hiểm."
        ),
        q(
          "Dấu hiệu nào sau đây là Cờ Đỏ (Red Flag) nghiêm trọng nhất cần cân nhắc loại ngay khi phỏng vấn TPGD?",
          [
          "Ứng viên tự hào kể chuyện từng 'lách' bước thẩm định hiện trường để kịp giải ngân cho khách quen.",
          "Ứng viên chưa từng dùng phần mềm CRM của công ty mình.",
          "Ứng viên yêu cầu mức lương cao hơn 10% so với khung đề xuất.",
          "Ứng viên đặt nhiều câu hỏi chi tiết về cơ chế tính thưởng RFW."
          ],
          0,
          "Thiếu kỹ năng phần mềm có thể đào tạo, hỏi kỹ thưởng RFW là người hiểu nghề; nhưng tư duy tự hào vì 'lách' quy trình thẩm định là mầm mống gian lận và nổ nợ."
        ),
        q(
          "Khi đang gấp người cho một PGD vùng xa đã trống TPGD 3 tuần, nguyên tắc tuyển dụng đúng của QLKV là gì?",
          [
          "Hạ chuẩn phỏng vấn xuống để lấp ghế ngay, vào làm rồi uốn nắn sau.",
          "Giữ nguyên chuẩn STAR và chuẩn liêm chính; tạm thời điều phối TPGD lân cận hoặc phó tướng kiêm nhiệm hỗ trợ thay vì tuyển sai người.",
          "Dùng trợ lý AI chấm điểm tự động bản ghi âm phỏng vấn rồi ra quyết định nhận việc.",
          "Tuyển người có doanh số cũ cao nhất bất kể dấu hiệu rủi ro liêm chính."
          ],
          1,
          "Tuyển sai một TPGD ở xa gây thiệt hại gấp nhiều lần việc trống ghế tạm thời (nổ RFW, hỏng văn hóa phòng, mất thời gian xử lý kỷ luật)."
        )
      ]
    },
    {
      day: 2,
      module: "HIRE",
      moduleName: "Chuyên đề 1: Tuyển dụng, Liêm chính & Phân loại",
      title: "Chân dung TPGD & CVKD 'Sạch': Chấm Liêm chính ngang bằng Doanh số",
      summary: "Trong tài chính bán lẻ cầm cố/cho vay, một nhân sự giỏi bán hàng nhưng thiếu liêm chính không phải là tài sản mà là khoản nợ xấu tiềm ẩn. QLKV cần định nghĩa bộ tiêu chí 'Sạch' đo lường được bằng hành vi và dữ liệu thay vì cảm tính 'trông hiền lành, thật thà'.",
      deepDive: [
        "**Định nghĩa 'Sạch' bằng 4 trụ cột kiểm chứng được:** (1) Sạch nguồn khách: không bắt tay cò đen, không làm hồ sơ khống/đứng tên hộ; (2) Sạch định giá tài sản: không nâng khống giá trị xe/tài sản để đẩy hạn mức GNN vượt khung; (3) Sạch thu phí & dòng tiền: thu đúng biểu phí, không cầm tiền mặt của khách qua đêm, không vay mượn riêng với khách; (4) Sạch báo cáo: báo cáo trung thực cả tin xấu (hồ sơ có dấu hiệu trốn nợ) ngay lập tức thay vì giấu đến khi nhảy nhóm nợ.",
        "**Thang chấm điểm kép (Dual Scorecard) khi tuyển và đánh giá:** Chấm Liêm chính (Integrity) trên thang 1–5 ngang trọng số với Năng lực Kinh doanh (Sales Capability), nhưng Liêm chính đóng vai trò là **Cổng chặn (Knock-out Gate)**. Điểm Kinh doanh 5/5 mà Liêm chính dưới 3/5 = Loại tuyệt đối. Không có khái niệm 'bù trừ doanh số cho lỗi đạo đức'.",
        "**Kiểm tra chéo (Reference Check) thực chiến ngành tài chính:** Không chỉ gọi số người tham chiếu do ứng viên tự ghi trong CV (vì thường là bạn thân). QLKV tận dụng mạng lưới quản lý đồng nghiệp trong ngành ở địa phương (ngân hàng, công ty tài chính tiêu dùng khác) để hỏi 2 câu ngắn: 'Bạn ấy có từng vướng khiếu nại khách hàng về tiền bạc/hồ sơ không?' và 'Nếu có vị trí trống, anh/chị có tuyển lại bạn ấy không?'"
      ],
      realCase: "Một CVKD kỳ cựu ở PGD huyện Y luôn đứng Top 2 khu vực về GNN, nhưng khi QLKV rà soát chéo dữ liệu định giá xe và gọi kiểm tra ngẫu nhiên 5 khách hàng (Call Back), phát hiện nhân sự này thường xuyên nhờ khách ký sẵn giấy tờ trắng và thu thêm 'phí trà nước' 200.000đ/hồ sơ. Dù PGD đang rất cần số cuối quý, QLKV áp dụng nguyên tắc Cổng chặn Liêm chính, chuyển Kiểm soát nội bộ xác minh và chấm dứt hợp tác đúng quy định thay vì 'nhắc nhở nhẹ cho qua'.",
      keyTakeaways: [
        "Liêm chính là Cổng chặn (Knock-out Gate), không phải tiêu chí cộng điểm bù trừ cho doanh số.",
        "Không đánh giá liêm chính bằng cảm giác 'hiền lành'; hãy đo bằng 4 trụ cột: nguồn khách, định giá, dòng tiền và báo cáo sự thật.",
        "Reference Check chéo ngoài danh sách CV là tấm khiên rẻ nhất để chặn nhân sự 'nhảy việc chạy án' từ đơn vị tài chính khác."
      ],
      action: "Soạn bảng tiêu chí 1 trang 'Chân dung TPGD & CVKD Sạch KV 5.6' gồm 5 hành vi chuẩn mực và 5 hành vi cấm tuyệt đối, sau đó thực hiện 3 cuộc gọi ngẫu nhiên (Mystery Call Back) cho khách hàng vừa giải ngân tuần trước tại 3 PGD khác nhau để kiểm chứng thực tế.",
      questions: [
        q(
          "Trong mô hình Dual Scorecard đánh giá ứng viên TPGD, vai trò đúng của tiêu chí Liêm chính là gì?",
          [
          "Chiếm 20% tổng điểm, có thể bù bằng điểm doanh số cao.",
          "Đánh giá sau 6 tháng làm việc dựa trên cảm nhận của QLKV.",
          "Chỉ áp dụng cho vị trí kế toán, thủ quỹ, không cần gắt với nhân viên kinh doanh.",
          "Là Cổng chặn (Knock-out Gate): không đạt ngưỡng tối thiểu thì loại ngay dù doanh số đạt 5/5."
          ],
          3,
          "Trong tài chính bán lẻ, rủi ro gian lận của một người có thể xóa sạch lợi nhuận cả năm của cả PGD. Liêm chính bắt buộc là cổng chặn tuyệt đối."
        ),
        q(
          "Hành vi nào sau đây vi phạm trụ cột 'Sạch báo cáo' của một TPGD?",
          [
          "Biết 3 hồ sơ lớn có nguy cơ quá hạn DPD0 nhưng im lặng tự bỏ tiền túi đóng hộ kỳ đầu để giấu báo cáo.",
          "Chủ động đề xuất giảm hạn mức giải ngân vì thấy địa bàn đang có sóng vỡ hụi.",
          "Báo cáo ngay cho QLKV khi phát hiện khách hàng giải ngân tuần trước có dấu hiệu tẩu tán tài sản.",
          "Gửi báo cáo tiến độ GNN chậm 15 phút vì đang tiếp khách tại quầy."
          ],
          0,
          "Tự bỏ tiền túi đóng hộ kỳ đầu (đảo nợ/che giấu nợ xấu) là hành vi làm sai lệch dữ liệu rủi ro cực kỳ nguy hiểm, vi phạm nghiêm trọng tính liêm chính."
        ),
        q(
          "Cách làm Reference Check (kiểm tra tham chiếu) hiệu quả nhất cho ứng viên từng làm công ty tài chính khác là gì?",
          [
          "Chỉ gọi đúng 2 số điện thoại bạn bè ứng viên ghi sẵn trong CV.",
          "Hỏi chéo qua mạng lưới quản lý uy tín cùng địa bàn/cùng ngành với 2 câu hỏi trọng tâm về tiền bạc và khả năng tuyển lại.",
          "Tin vào bằng khen và bảng lương chụp màn hình ứng viên gửi.",
          "Bỏ qua Reference Check để tiết kiệm thời gian tuyển dụng."
          ],
          1,
          "Người tham chiếu trong CV thường đã được dặn trước. Kênh tham chiếu chéo từ quản lý cũ trong ngành giúp phát hiện lịch sử gian lận hoặc nợ xấu ẩn."
        ),
        q(
          "Một CVKD mang về 180% GNN nhưng bị phát hiện định giá xe máy cao hơn khung 20% cho 3 khách hàng quen của một tiệm cầm đồ địa phương. QLKV nên xử lý thế nào?",
          [
          "Bỏ qua lần này vì 3 hồ sơ đó chưa bị quá hạn và phòng đang cần số.",
          "Nhắc nhở miệng riêng rồi vẫn cho nhận thưởng Top bán hàng tháng đó.",
          "Kích hoạt quy trình kiểm tra độc lập toàn bộ rổ hồ sơ của CVKD đó và xử lý nghiêm theo khung kỷ luật liêm chính.",
          "Điều chuyển CVKD đó sang PGD khác ở xa để tránh dị nghị."
          ],
          2,
          "Nâng khống định giá cho nguồn cò/tiệm cầm đồ là dấu hiệu điển hình của trục lợi có hệ thống. Phải rà soát toàn bộ danh mục của nhân sự đó ngay lập tức."
        ),
        q(
          "Tại sao việc QLKV tự gọi điện ngẫu nhiên cho 3–5 khách hàng mới giải ngân (Call Back) lại quan trọng trong quản trị liêm chính?",
          [
          "Để kiểm chứng trực tiếp tính thật của hồ sơ, thái độ tư vấn phí và phát hiện sớm hành vi thu phí ngoài hoặc đứng tên hộ.",
          "Để bán thêm sản phẩm bảo hiểm cho khách hàng.",
          "Để thay thế hoàn toàn công việc của bộ phận Tổng đài CSKH.",
          "Để tạo áp lực tâm lý khiến TPGD sợ hãi."
          ],
          0,
          "Call Back ngẫu nhiên là công cụ kiểm soát trực tiếp giúp QLKV nghe sự thật từ khách hàng, phát hiện sớm các sai phạm mà báo cáo trên hệ thống không thể hiện."
        )
      ]
    },
    {
      day: 3,
      module: "HIRE",
      moduleName: "Chuyên đề 1: Tuyển dụng, Liêm chính & Phân loại",
      title: "Bản đồ Nhân sự 14 PGD: Từ 9-Box hàn lâm sang 4 ô hành động (Hiệu suất × Liêm chính)",
      summary: "Ma trận 9-Box truyền thống quá rườm rà và thiếu tính quyết đoán khi QLKV phải điều hành 14 PGD phân tán. Chuyển sang ma trận 4 ô hành động dựa trên trục Hiệu suất thực chất (GNN + RFW) và trục Liêm chính/Kỷ luật giúp ra quyết định quản trị rõ ràng cho từng TPGD trong 15 phút.",
      deepDive: [
        "**4 ô hành động cho 14 TPGD (2×2 Operational Matrix):**\n- **Ô 1 — Thủ lĩnh Nòng cốt (Hiệu suất Cao × Liêm chính/Kỷ luật Cao):** Giao quyền cao hơn, đưa vào đội ngũ Phó tướng/Mentor kèm PGD yếu, ưu tiên lộ trình thăng tiến.\n- **Ô 2 — Viên ngọc cần mài (Hiệu suất Thấp × Liêm chính/Kỷ luật Cao):** Người làm đúng quy trình, sạch số nhưng kỹ năng bán hàng/quản trị đội nhóm còn yếu. Tập trung Coach 1-1 và ghép Peer Shadowing trong 60 ngày.\n- **Ô 3 — Bom nổ chậm (Hiệu suất Cao × Liêm chính/Kỷ luật Thấp):** Đây là nhóm nguy hiểm nhất! Thường là TPGD số GNN rất to nhưng hay lách luật, báo cáo đối phó, xem nhẹ RFW hoặc tạo phe phái. Tuyệt đối KHÔNG tung hô; phải siết kiểm soát ngay, đặt ranh đỏ và sẵn sàng thay thế nếu không sửa.\n- **Ô 4 — Vùng báo động đỏ (Hiệu suất Thấp × Liêm chính/Kỷ luật Thấp):** Không đầu tư thời gian Coach vô ích; lập hồ sơ đánh giá khách quan, kích hoạt PIP chặt chẽ hoặc lộ trình thay thế dứt khoát.",
        "**Phân bổ thời gian của QLKV theo quy tắc 50-30-20 ngược thói quen cũ:** Sai lầm kinh điển của QLKV là dành 70% thời gian đi chữa cháy cho Ô 4 và bỏ mặc Ô 1. Phân bổ đúng: 40% thời gian đầu tư giữ chân & nhân bản Ô 1, 40% thời gian Coach nâng cấp Ô 2, 20% thời gian kiểm soát/xử lý dứt điểm Ô 3 và Ô 4.",
        "**Cập nhật Bản đồ Nhân sự theo quý (Quarterly Calibration):** Không dán nhãn chết một nhân sự cả năm. Mỗi quý, QLKV chấm lại vị trí của 14 TPGD dựa trên số liệu lũy kế 3 tháng (GNN, RFW/DPD0, kết quả kiểm tra tuân thủ, tỷ lệ nghỉ việc nhân viên dưới quyền) để theo dõi sự dịch chuyển giữa các ô."
      ],
      realCase: "Khi rà soát 14 PGD cuối quý 1, QLKV phát hiện TPGD chi nhánh Z đứng Top 1 doanh số GNN nhưng liên tục chậm họp giao ban, 2 lần bị Audit nhắc lỗi lưu trữ hồ sơ gốc và tỷ lệ nghỉ việc CVKD lên tới 50%. Thay vì tiếp tục vinh danh làm gương, QLKV xếp chi nhánh Z vào Ô 3 (Bom nổ chậm), trực tiếp xuống kiểm tra đột xuất 1 ngày, chấn chỉnh kỷ luật vận hành và đặt điều kiện cải thiện tuân thủ trong 30 ngày thay vì để 'số đẹp che lỗi'.",
      keyTakeaways: [
        "Ô 3 (Hiệu suất Cao × Liêm chính/Kỷ luật Thấp) là mối đe dọa lớn nhất vì dễ khiến QLKV mờ mắt và phá hỏng văn hóa cả khu vực.",
        "Đừng đốt 70% năng lượng của QLKV để cố 'cứu' Ô 4 trong khi để Ô 1 kiệt sức và rời đi.",
        "Phân loại nhân sự phải dựa trên dữ liệu lũy kế 3 tháng (GNN + RFW + Tuân thủ), không dựa trên ấn tượng của tuần gần nhất."
      ],
      action: "Vẽ ma trận 4 ô (Hiệu suất × Liêm chính/Kỷ luật) trên 1 trang giấy và điền tên cả 14 TPGD của khu vực vào đúng ô dựa trên dữ liệu 90 ngày gần nhất. Khoanh đỏ các trường hợp thuộc Ô 3 và Ô 4 để lên lịch hành động tuần này.",
      questions: [
        q(
          "Trong ma trận 4 ô hành động (Hiệu suất × Liêm chính/Kỷ luật), nhóm TPGD nào được coi là 'Bom nổ chậm' nguy hiểm nhất cho khu vực 14 PGD?",
          [
          "Hiệu suất Cao × Liêm chính/Kỷ luật Thấp (Ô 3).",
          "Hiệu suất Thấp × Liêm chính Cao (Ô 2).",
          "Hiệu suất Thấp × Liêm chính Thấp (Ô 4).",
          "Hiệu suất Cao × Liêm chính Cao (Ô 1)."
          ],
          0,
          "Ô 4 dễ nhận diện để xử lý, còn Ô 3 có doanh số đẹp nên dễ được dung túng, gây tiền lệ xấu cho 13 PGD còn lại và tiềm ẩn rủi ro nổ nợ/gian lận quy mô lớn."
        ),
        q(
          "Cách xử lý tối ưu nhất của QLKV đối với một TPGD thuộc Ô 2 (Hiệu suất Thấp × Liêm chính/Kỷ luật Cao) là gì?",
          [
          "Đưa vào PIP sa thải ngay sau 1 tháng không đạt GNN.",
          "Bỏ mặc vì ít nhất họ không gây ra rủi ro nợ xấu.",
          "Chẩn đoán đúng lỗ hổng kỹ năng, Coach 1-1 có mục tiêu và ghép Peer Shadowing với TPGD Ô 1 trong 60 ngày.",
          "Cắt giảm chỉ tiêu GNN xuống một nửa vĩnh viễn để họ dễ đạt."
          ],
          2,
          "Người có nền tảng liêm chính và kỷ luật tốt rất quý trong ngành tài chính. Nếu họ chỉ thiếu kỹ năng bán hàng/quản trị, đầu tư Coach 60 ngày mang lại ROI rất cao."
        ),
        q(
          "Sai lầm phổ biến nhất của QLKV khi phân bổ thời gian cho 14 PGD là gì?",
          [
          "Đặt tiêu chí kiểm tra tuân thủ vào trục Liêm chính/Kỷ luật.",
          "Cập nhật bản đồ nhân sự định kỳ mỗi quý một lần.",
          "Dành quá nhiều thời gian (60–70%) đi chữa cháy cho nhóm Ô 4 và bỏ bê việc công nhận, phát triển nhóm Ô 1.",
          "Nhờ TPGD Ô 1 kèm cặp TPGD Ô 2."
          ],
          2,
          "Dồn hết năng lượng vào nhóm yếu kém kém kỷ luật khiến QLKV kiệt sức còn các TPGD giỏi cảm thấy bất công và dễ rời đi."
        ),
        q(
          "Dữ liệu nào nên được dùng để xếp hạng trục Hiệu suất thực chất của 14 TPGD trong ma trận 4 ô?",
          [
          "Chỉ dùng tổng doanh số giải ngân GNN của tháng gần nhất.",
          "Dữ liệu lũy kế ít nhất 1 quý kết hợp cả tăng trưởng GNN, chất lượng danh mục (RFW/DPD0) và sức khỏe phễu chuyển đổi.",
          "Dùng cảm nhận của QLKV về độ nhiệt tình của TPGD khi họp nhóm.",
          "Số lượng tin nhắn TPGD tương tác trong nhóm Zalo khu vực."
          ],
          1,
          "Hiệu suất thực chất phải đo theo chuỗi thời gian (lũy kế 1 quý) và cân bằng giữa tăng trưởng (GNN) với rủi ro (RFW/DPD0)."
        ),
        q(
          "Nếu một TPGD Ô 3 liên tục viện cớ 'em mang về doanh số top đầu cho khu vực' để phớt lờ quy trình lưu trữ hồ sơ và kiểm soát DPD0, QLKV cần làm gì?",
          [
          "Trao đổi thẳng 1-1: ghi nhận doanh số nhưng khẳng định kỷ luật tuân thủ là điều kiện bắt buộc để giữ vị trí, đồng thời đưa vào diện giám sát chặt 30 ngày.",
          "Tạm chấp nhận đến hết năm rồi tính sau để giữ thành tích chung của khu vực.",
          "Công khai phê bình gay gắt trên nhóm Zalo chung 14 PGD ngay lập tức.",
          "Giảm chỉ tiêu GNN của phòng đó để họ bớt áp lực."
          ],
          0,
          "Phải tách bạch ghi nhận doanh số với yêu cầu tuân thủ không thương lượng; trao đổi thẳng 1-1 kèm mốc kiểm soát 30 ngày rõ ràng."
        )
      ]
    },
    {
      day: 4,
      module: "HIRE",
      moduleName: "Chuyên đề 1: Tuyển dụng, Liêm chính & Phân loại",
      title: "Tách bạch 'Ngôi sao thật' vs 'Hưởng lợi địa bàn' & 'Làm đẹp số'",
      summary: "Ở hệ thống 14 PGD trải dài từ trung tâm thành phố đến huyện lẻ, nhìn bảng xếp hạng GNN thô rất dễ thưởng nhầm người. QLKV sắc bén phải biết bóc tách năng lực quản trị thực sự của TPGD khỏi lợi thế vị trí mặt bằng và các thủ thuật làm đẹp số ngắn hạn.",
      deepDive: [
        "**Nhận diện 'Hưởng lợi địa bàn' (Location-Driven Performance):** Một PGD đặt ngay ngã tư lớn trung tâm thành phố có lượng khách vãng lai (Walk-in) và data MKT đổ về gấp 3 lần PGD huyện xa. TPGD ở đó đạt 105% GNN nhưng tỷ lệ chuyển đổi (Conversion Rate) chỉ 18%, trong khi TPGD huyện xa chỉ đạt 92% GNN nhưng tỷ lệ chuyển đổi đạt 34% và 40% khách tự khai thác. Ai mới là người có năng lực thực? Luôn so sánh **hiệu suất chuyển đổi (Conversion)**, **tỷ trọng khách tự khai thác/tái vay** và **tốc độ tăng trưởng so với chính nền lịch sử của PGD đó**.",
        "**Bóc trần 3 chiêu 'Làm đẹp số' (Window Dressing) kinh điển trong tài chính bán lẻ:**\n1. *Dồn số cuối tháng (Hockey Stick):* 20 ngày đầu lẹt đẹt 40%, 5 ngày cuối tháng nới lỏng thẩm định để giải ngân ồ ạt 60% còn lại -> hậu quả là FPD nổ tung vào tháng sau.\n2. *Đảo nợ/Tái cấp vòng tròn (Evergreening):* Vận động khách sắp quá hạn tất toán ảo rồi làm hợp đồng mới cao hơn để làm đẹp tỷ lệ DPD0 trong ngắn hạn.\n3. *Chăm số cũ bỏ quên phễu mới:* Chỉ tập trung khai thác khách tái vay sẵn có (Top-up) mà không đi thị trường tìm khách mới (New-to-Brand), khiến dư nợ tăng trưởng giả và hụt hơi sau 2 quý.",
        "**Bài test 'Đổi ghế' trong đầu (Mental Stress Test):** Trước khi thăng chức hoặc trao thưởng lớn cho một TPGD, QLKV tự hỏi: 'Nếu hôm nay điều chuyển bạn này về quản lý PGD hạng 12 ở huyện xa, sau 90 ngày chỉ số chuyển đổi và kỷ luật ở đó có tăng lên không?' Nếu câu trả lời là Không, đó chỉ là người giữ ghế tốt trên mảnh đất màu mỡ."
      ],
      realCase: "PGD A (trung tâm TP) 4 tháng liền đạt 110% GNN, nhưng khi QLKV bóc dữ liệu phễu 5 bước, phát hiện lượng lead MKT đổ về PGD A cao nhất khu vực nhưng tỷ lệ tồn lead quá 48h không xử lý lên tới 28%, và 45% GNN phát sinh trong 4 ngày cuối tháng. Ngược lại, PGD B (huyện ven) đạt 96% GNN nhưng xử lý 100% lead trong 2 giờ, DPD0 thấp nhất khu vực. QLKV điều chỉnh đánh giá: yêu cầu PGD A chấn chỉnh xả tồn MKT và rải đều tiến độ tuần, đồng thời đưa TPGD PGD B vào danh sách quy hoạch Phó tướng.",
      keyTakeaways: [
        "Đừng nhầm lẫn giữa 'mặt bằng đẹp' với 'TPGD giỏi' — hãy đo bằng tỷ lệ chuyển đổi, tỷ trọng tự khai thác và độ sạch danh mục.",
        "Biểu đồ giải ngân hình gậy khúc côn cầu (dồn 50%+ vào 5 ngày cuối tháng) là chỉ báo sớm của nợ xấu kỳ đầu (FPD).",
        "Kiểm tra cấu trúc nguồn khách (New vs Top-up) và tỷ lệ tồn lead để phân biệt người làm thật với người ăn sẵn."
      ],
      action: "Mở dữ liệu tháng gần nhất của 14 PGD, lập bảng so sánh nhanh 3 chỉ số cho 3 PGD đứng đầu GNN và 3 PGD nhóm giữa: (1) Tỷ lệ chuyển đổi Lead -> Giải ngân, (2) % GNN phát sinh trong 5 ngày cuối tháng, và (3) Tỷ lệ RFW/DPD0. Tìm xem có 'ngôi sao ảo' nào đang ẩn nấp không.",
      questions: [
        q(
          "PGD A ở trung tâm đạt 112% GNN với tỷ lệ chuyển đổi lead 16%, tồn lead 25%. PGD B ở huyện xa đạt 94% GNN với tỷ lệ chuyển đổi 32%, tồn lead 0%, DPD0 rất thấp. Nhận định nào sắc bén nhất?",
          [
          "TPGD A chắc chắn giỏi hơn TPGD B vì đạt trên 100% chỉ tiêu GNN.",
          "Cả hai PGD đều có năng lực ngang nhau.",
          "Nên cắt bớt data MKT của PGD B chuyển sang PGD A.",
          "PGD A đang có dấu hiệu hưởng lợi địa bàn/data MKT và lãng phí phễu; TPGD B thể hiện năng lực quản trị chuyển đổi tốt hơn."
          ],
          3,
          "Tỷ lệ chuyển đổi gấp đôi và không để tồn lead chứng tỏ TPGD B tối ưu hóa nguồn lực tốt hơn nhiều, còn PGD A đang lãng phí nguồn khách sẵn có."
        ),
        q(
          "Hiện tượng 'Hockey Stick' (50–60% doanh số GNN chỉ dồn vào 4–5 ngày cuối tháng) thường ẩn chứa rủi ro lớn nhất nào?",
          [
          "Nhân viên sẽ phải tăng ca và tốn tiền điện văn phòng.",
          "Khách hàng không thích nhận tiền vào cuối tháng.",
          "Áp lực chạy số giờ chót dễ dẫn đến nới lỏng thẩm định, làm tăng vọt tỷ lệ quá hạn kỳ đầu (FPD) và RFW vào tháng sau.",
          "Không có rủi ro nào miễn là tổng tháng đạt 100%."
          ],
          2,
          "Dồn số cuối tháng là nguyên nhân hàng đầu dẫn đến thẩm định ẩu, bỏ qua xác minh thực địa và làm nổ FPD ở kỳ đóng tiền đầu tiên."
        ),
        q(
          "Thủ thuật 'Evergreening' (đảo nợ/tái cấp vòng tròn cho khách sắp trễ hạn) làm sai lệch chỉ số nào trước mắt?",
          [
          "Làm tăng tỷ lệ nhân viên nghỉ việc.",
          "Làm giảm doanh số GNN ngay lập tức.",
          "Làm giảm giả tạo tỷ lệ quá hạn DPD0/RFW ngắn hạn, che giấu chất lượng danh mục đang mục ruỗng.",
          "Làm giảm lượng khách hàng mới từ kênh Marketing."
          ],
          2,
          "Đảo nợ tạo ảo giác DPD0 sạch và GNN tăng, nhưng thực chất đang phình to dư nợ xấu không có khả năng trả thực sự."
        ),
        q(
          "Chỉ số nào giúp QLKV kiểm tra xem một PGD có đang 'ăn sẵn' khách cũ mà bỏ bê phát triển thị trường mới hay không?",
          [
          "Tổng số giờ mở cửa của PGD.",
          "Chi phí văn phòng phẩm hàng tháng.",
          "Số lượng ảnh chụp checkin đầu ngày của nhân viên.",
          "Tỷ trọng giải ngân khách mới (New-to-Brand) so với khách tái vay/Top-up và số lượng điểm liên kết địa phương mới mở."
          ],
          3,
          "Theo dõi cơ cấu khách mới vs tái vay giúp phát hiện PGD chỉ ngồi chờ khách cũ quay lại thay vì chủ động mở rộng phễu."
        ),
        q(
          "Câu hỏi 'Stress Test' tốt nhất trước khi QLKV đề bạt một TPGD làm Mentor hoặc Quản lý cụm là gì?",
          [
          "Bạn ấy có hay đồng ý với ý kiến của QLKV trong cuộc họp không?",
          "PGD của bạn ấy có tổng doanh số GNN cao nhất khu vực không?",
          "Nếu chuyển bạn ấy sang dẫn dắt một PGD nhóm dưới ở huyện xa, năng lực vận hành của bạn ấy có kéo được tỷ lệ chuyển đổi và kỷ luật ở đó lên trong 90 ngày không?",
          "Bạn ấy đã làm việc ở công ty được bao nhiêu năm?"
          ],
          2,
          "Bài test 'đổi ghế' giúp tách bạch năng lực lãnh đạo thực chất (có thể nhân bản ở bất cứ đâu) khỏi lợi thế thừa hưởng từ địa bàn sẵn có."
        )
      ]
    },
    {
      day: 5,
      module: "HIRE",
      moduleName: "Chuyên đề 1: Tuyển dụng, Liêm chính & Phân loại",
      title: "Xây phễu tuyển dụng chủ động (Talent Pipeline) cho PGD tỉnh lẻ/vùng xa",
      summary: "Ở các huyện xa, đợi nhân sự nộp đơn nghỉ mới đăng tin tuyển dụng là công thức chắc chắn dẫn đến 2 tháng trống ghế và sập doanh số. QLKV giỏi luôn duy trì một 'Kho ứng viên ấm' (Talent Bench) chủ động tại địa phương trước khi phát sinh nhu cầu.",
      deepDive: [
        "**Tư duy 'Tuyển dụng như bán hàng' (Recruiting Funnel):** Cũng giống phễu GNN cần có Lead đầu vào liên tục, nhân sự 14 PGD cần phễu ứng viên liên tục. Đặt KPI mềm cho chính QLKV và 14 TPGD: mỗi tháng mỗi cụm địa bàn phải có ít nhất 3–5 cuộc trò chuyện cà phê/điện thoại làm quen với nhân sự tiềm năng tại địa phương (dù chưa có ghế trống).",
        "**4 nguồn ứng viên chất lượng cao nhất ở thị trường tỉnh/huyện (không phụ thuộc web tuyển dụng):**\n1. *Giới thiệu nội bộ có kiểm soát (Employee Referral):* Nhân viên Ô 1 giới thiệu bạn bè cùng quê — tỷ lệ trụ việc thường cao gấp đôi nguồn ngoài.\n2. *Săn chéo ngành liền kề (Adjacent Industry Poaching):* Nhân viên bán lẻ điện máy (Thế Giới Di Động, FPT Shop), nhân viên bán xe máy (HEAD Honda, Yamaha), nhân viên bảo hiểm/tín dụng tiêu dùng, sales FMCG địa phương — họ đã quen đi thị trường, am hiểu địa bàn và có tệp khách sẵn.\n3. *Cộng đồng địa phương:* Hội nhóm việc làm cấp huyện, cựu sinh viên cao đẳng/đại học tỉnh muốn về quê làm việc ổn định.\n4. *Cựu nhân viên tốt (Boomerang Employees):* Những người từng làm tốt, nghỉ vì lý do cá nhân/gia đình — giữ liên lạc định kỳ 6 tháng/lần.",
        "**Quản lý 'Danh sách Ấm' (Warm Bench) bằng 1 bảng tính đơn giản:** Lưu 15–20 cái tên tiềm năng chia theo 3 cụm huyện (Tên, SĐT, Vị trí hiện tại, Năng lực nổi bật, Mức thu nhập mong muốn, Ngày chạm gần nhất). Mỗi 45–60 ngày nhắn tin hỏi thăm công việc hoặc chia sẻ 1 thông tin thị trường địa phương — không cần đợi lúc khẩn cấp mới gọi."
      ],
      realCase: "PGD huyện miền núi W bị 2 CVKD cùng nộp đơn nghỉ trước mùa cao điểm 30 ngày. Nhờ trước đó 2 tháng QLKV đã giao TPGD kết nối và lưu sẵn 4 nhân sự sales xe máy và điện máy tại thị trấn vào danh sách Warm Bench, chỉ trong 5 ngày QLKV đã phỏng vấn và chốt được 2 ứng viên phù hợp, kịp đào tạo bàn giao trước khi nhân sự cũ nghỉ — PGD W không bị tụt nhịp GNN ngày nào.",
      keyTakeaways: [
        "Tuyển dụng bị động (đợi trống ghế mới đăng tin) luôn buộc bạn phải thỏa hiệp về chất lượng ở địa bàn tỉnh lẻ.",
        "Nguồn ứng viên tốt nhất ở huyện là nhân sự bán lẻ điện máy, xe máy, sales FMCG và giới thiệu từ chính nhân viên Ô 1.",
        "Duy trì Warm Bench 15–20 ứng viên tiềm năng và chạm lại mỗi 60 ngày giúp rút ngắn thời gian lấp ghế từ 45 ngày xuống dưới 10 ngày."
      ],
      action: "Tạo ngay file 'Talent Bench KV 5.6' gồm 6 cột cơ bản. Nhắn riêng cho 4 TPGD Ô 1 của bạn đề nghị mỗi người giới thiệu 2 gương mặt sales/quản lý bán lẻ uy tín tại địa bàn huyện họ biết để đưa vào danh sách kết nối tháng này.",
      questions: [
        q(
          "Vì sao chiến lược 'đợi nhân sự nghỉ mới đăng tin tuyển trên các trang việc làm' thường thất bại ở các PGD tuyến huyện?",
          [
          "Vì chi phí đăng tin quá cao.",
          "Vì nhân sự ở huyện không thích làm ngành tài chính.",
          "Vì ứng viên chất lượng ở huyện ít lên web tìm việc; khi gấp ghế, QLKV dễ bị áp lực phải hạ chuẩn và tuyển nhầm người.",
          "Vì phòng Nhân sự không duyệt tin đăng."
          ],
          2,
          "Thị trường lao động tuyến huyện mang tính cục bộ và quan hệ cao. Tuyển bị động vừa mất thời gian vừa dễ ép QLKV thỏa hiệp chất lượng."
        ),
        q(
          "Nhóm ngành liền kề nào sau đây là nguồn ứng viên CVKD/TPGD phù hợp nhất để săn chủ động ở địa bàn tỉnh/huyện?",
          [
          "Lập trình viên làm việc từ xa.",
          "Nhân viên bán lẻ điện máy, đại lý xe máy (HEAD), sales FMCG hoặc tín dụng tiêu dùng tại địa phương.",
          "Công nhân dây chuyền nhà máy khu công nghiệp chưa từng giao tiếp khách hàng.",
          "Sinh viên năm nhất chưa có phương tiện di chuyển."
          ],
          1,
          "Nhân sự bán lẻ điện máy, xe máy và sales FMCG địa phương đã có sẵn kỹ năng tư vấn trực tiếp, chịu áp lực chỉ tiêu và am hiểu văn hóa khách hàng vùng huyện."
        ),
        q(
          "Mục tiêu chính của việc duy trì danh sách 'Warm Bench' (Kho ứng viên ấm) là gì?",
          [
          "Để xây sẵn mối quan hệ tin cậy với các nhân sự giỏi tại địa bàn, giúp rút ngắn thời gian tuyển dụng và giữ vững tiêu chuẩn khi có biến động.",
          "Để hù dọa nhân sự hiện tại rằng lúc nào cũng có người thay thế.",
          "Để có dữ liệu báo cáo cho Giám đốc Vùng thấy mình chăm chỉ.",
          "Để lấy thông tin bí mật kinh doanh của đối thủ."
          ],
          0,
          "Warm Bench giúp QLKV chủ động hoàn toàn về nguồn người, không bao giờ rơi vào thế bị động phải nhắm mắt tuyển đại khi có nhân sự nghỉ đột ngột."
        ),
        q(
          "Khi tận dụng kênh giới thiệu nội bộ (Employee Referral), QLKV cần lưu ý nguyên tắc nào để không tạo phe phái hay tuyển sai người?",
          [
          "Cấm tuyệt đối nhân viên giới thiệu người quen vì sợ kéo bè phái.",
          "Miễn phỏng vấn nếu do TPGD giới thiệu.",
          "Ai giới thiệu cũng thưởng ngay khi ứng viên nộp CV.",
          "Ưu tiên nhận nguồn giới thiệu từ nhân sự thuộc Ô 1 (Hiệu suất cao × Liêm chính cao), nhưng vẫn bắt buộc qua đủ vòng phỏng vấn STAR và kiểm tra liêm chính như mọi ứng viên khác."
          ],
          3,
          "Người giỏi và sạch thường chơi với người tương tự, nhưng tuyệt đối không được bỏ qua quy trình phỏng vấn STAR và thẩm định liêm chính độc lập."
        ),
        q(
          "Tần suất hợp lý để QLKV hoặc TPGD 'làm ấm' mối quan hệ với ứng viên trong Warm Bench khi chưa có vị trí trống là gì?",
          [
          "Nhắn tin rủ đi làm mỗi tuần một lần.",
          "Lưu tên vào file rồi để yên đó 2 năm, khi nào cần mới gọi.",
          "Chỉ gửi tin nhắn quảng cáo sản phẩm vay của công ty.",
          "Chủ động kết nối nhẹ nhàng mỗi 45–60 ngày (hỏi thăm công việc, chia sẻ cơ hội hoặc tin thị trường địa phương)."
          ],
          3,
          "Tần suất 45–60 ngày đủ giữ sự thân thiện, tôn trọng mà không gây phiền nhiễu, đảm bảo khi có ghế trống họ sẵn sàng lắng nghe đề nghị."
        )
      ]
    },
    {
      day: 6,
      module: "COACH",
      moduleName: "Chuyên đề 2: Coaching 1-1 & Giữ người giỏi",
      title: "Chẩn đoán đúng bệnh trước khi Coach: Thiếu kỹ năng, Thiếu động lực hay Hệ thống chặn?",
      summary: "Không phải vấn đề nào của PGD cũng giải quyết bằng Coaching. Đem bài nói chuyện truyền động lực đi chữa cho người thiếu kỹ năng là lãng phí, còn đem đào tạo kỹ năng đi ép người đang bị hệ thống chặn sẽ gây ức chế. QLKV phải chẩn đoán đúng gốc bệnh trước khi bốc thuốc.",
      deepDive: [
        "**Bài test 'Khẩu súng' (The Gun-to-the-Head Test) tách Kỹ năng vs Động lực:** Tự hỏi: 'Nếu ngày mai bắt buộc phải đạt tỷ lệ chuyển đổi 30% mới được giữ việc, TPGD/CVKD này có làm được ngay không?'\n- Nếu **KHÔNG làm được** dù cố hết sức -> **Thiếu Kỹ năng (Skill Gap)**: Cần hướng dẫn cầm tay chỉ việc (Training/Shadowing), không phải mắng hay truyền lửa.\n- Nếu **LÀM ĐƯỢC** (từng làm tốt trước đây) nhưng dạo này tụt -> **Thiếu Động lực/Thái độ (Will Gap)** hoặc **Kiệt sức**: Cần đối thoại 1-1 tìm nguyên nhân gốc (áp lực gia đình, bất mãn cơ chế, mất phương hướng).",
        "**Kiểm tra nhóm bệnh thứ 3 hay bị bỏ quên — Hệ thống/Rào cản vận hành (System Blocker):** Trước khi kết luận nhân sự yếu, QLKV kiểm tra 3 câu: (1) Data MKT đổ về PGD này có bị rác/sai địa bàn không? (2) Tốc độ duyệt thẩm định trung tâm có đang nghẽn khiến khách bỏ đi không? (3) TPGD có đang phải gánh thêm việc hành chính/thiếu người khiến không còn giờ đi thị trường? Nếu lỗi do Hệ thống, việc của QLKV là **Gỡ rào cản**, không phải đi Coach nhân viên.",
        "**Ma trận 'Bắt mạch — Kê đơn' 1 phút:**\n- Thiếu Kỹ năng -> Đào tạo + Shadowing thực chiến.\n- Thiếu Động lực -> Coaching 1-1 + Làm rõ mục tiêu cá nhân/Hậu quả.\n- Hệ thống chặn -> QLKV trực tiếp can thiệp gỡ nút thắt quy trình/nguồn lực.\n- Thiếu Liêm chính -> Kỷ luật, tuyệt đối không Coach."
      ],
      realCase: "PGD huyện K tụt tỷ lệ chốt hợp đồng từ 29% xuống 17% trong 3 tuần liền. QLKV định mở cuộc gọi chấn chỉnh thái độ TPGD, nhưng trước khi gọi đã kiểm tra lại log hệ thống: hóa ra 60% lead MKT tháng này chạy nhầm bán kính sang xã giáp ranh tỉnh khác không thuộc vùng hỗ trợ định giá tại nhà, đồng thời PGD vừa bị hỏng máy in hợp đồng 4 ngày chưa được cấp mới. QLKV dừng ngay ý định phê bình, phối hợp MKT chỉnh lại vùng phủ và xử lý thiết bị trong 24h — tỷ lệ chốt lập tức hồi phục về 27%.",
      keyTakeaways: [
        "Coaching không phải thuốc bách bệnh: chỉ Coach đúng lúc, đúng loại vấn đề.",
        "Luôn kiểm tra Rào cản Hệ thống trước khi quy lỗi cho Kỹ năng hay Thái độ của nhân sự tuyến đầu.",
        "Dùng bài test 'Có làm được không nếu bị ép tối đa?' để tách rạch ròi Thiếu Kỹ năng (cần dạy) và Thiếu Động lực (cần khai thông)."
      ],
      action: "Chọn 2 PGD đang có chỉ số GNN hoặc DPD0 tụt giảm nhất tuần này. Trước khi nhắn tin thúc số, dành 10 phút kiểm tra dữ liệu gốc để phân loại chính xác từng PGD thuộc nhóm nào: Thiếu Kỹ năng, Thiếu Động lực hay Hệ thống chặn.",
      questions: [
        q(
          "Một CVKD mới vào nghề 45 ngày rất chăm chỉ, gọi điện đúng giờ, không bỏ sót lead nhưng tỷ lệ chốt chỉ đạt 10% (trung bình KV là 25%). Đây là nhóm vấn đề nào và QLKV/TPGD cần làm gì?",
          [
          "Thiếu Động lực — cần họp phê bình và cắt thưởng để tạo áp lực.",
          "Thiếu Kỹ năng — cần nghe lại ghi âm tư vấn, mẫu hóa kịch bản xử lý từ chối và cho đi kèm cặp (Shadowing) với người giỏi.",
          "Thiếu Liêm chính — cần đưa vào diện theo dõi đặc biệt.",
          "Hệ thống chặn — cần xin giảm chỉ tiêu cho bạn này."
          ],
          1,
          "Nhân sự mới rất chăm chỉ nhưng tỷ lệ chốt thấp là biểu hiện kinh điển của Thiếu Kỹ năng. Truyền động lực hay mắng mỏ lúc này chỉ làm họ nản và nghỉ việc."
        ),
        q(
          "PGD M có TPGD từng đạt Top 3 khu vực suốt 6 tháng, nhưng 2 tháng gần đây đột ngột tụt xuống Top cuối, họp hay tắt camera và ít chủ động phát biểu. Dữ liệu MKT và vận hành của PGD M hoàn toàn bình thường. Chẩn đoán hợp lý nhất là gì?",
          [
          "Thiếu Kỹ năng cơ bản về quy trình giải ngân.",
          "Thiếu Động lực / Kiệt sức hoặc có khúc mắc ngầm cần đối thoại 1-1 sâu.",
          "Hệ thống phần mềm bị lỗi.",
          "Địa bàn đột ngột không còn khách hàng."
          ],
          1,
          "Người từng làm rất tốt trong điều kiện tương tự không thể đột ngột mất kỹ năng. Đây là dấu hiệu rõ của sụt giảm động lực, kiệt sức hoặc khúc mắc cá nhân/tổ chức."
        ),
        q(
          "Khi kiểm tra thấy nguyên nhân chính khiến PGD không chốt được khách là do bộ phận Thẩm định duyệt hồ sơ chậm hơn 3 tiếng so với cam kết khiến khách bỏ sang đối thủ, QLKV nên làm gì?",
          [
          "Tổ chức buổi Coaching 1-1 yêu cầu TPGD tự tìm cách giữ chân khách.",
          "Yêu cầu nhân viên PGD ở lại làm thêm giờ buổi tối.",
          "Đưa TPGD vào diện theo dõi PIP vì không đạt GNN.",
          "Trực tiếp làm việc với cấp quản lý Thẩm định để gỡ nút thắt SLA và báo cáo dữ liệu cụ thể, không đổ lỗi cho PGD."
          ],
          3,
          "Đây là lỗi Hệ thống chặn (System Blocker). Trách nhiệm của QLKV là dùng thẩm quyền cấp quản lý để gỡ rào cản liên phòng ban cho tuyến đầu."
        ),
        q(
          "Mục đích của 'Bài test Khẩu súng' (nếu buộc phải làm ngay để giữ việc, họ có làm được không?) là gì?",
          [
          "Để hù dọa nhân viên làm việc hết công suất.",
          "Để kiểm tra xem nhân viên có chịu được áp lực sa thải không.",
          "Để phân biệt nhanh nhân sự đang Thiếu Kỹ năng (không biết cách làm) với Thiếu Động lực/Kỷ luật (biết làm nhưng không làm).",
          "Để tính toán mức thưởng cuối năm."
          ],
          2,
          "Bài test giúp quản lý không kê sai đơn thuốc: không mang bài giảng kỹ năng đi dạy người đã biết làm, và không mang bài truyền lửa đi ép người chưa biết cách làm."
        ),
        q(
          "Trường hợp nào sau đây TUYỆT ĐỐI KHÔNG dùng Coaching mà phải chuyển sang quy trình kiểm soát/kỷ luật?",
          [
          "TPGD mới lên chức chưa biết cách chia chỉ tiêu ngày cho CVKD.",
          "CVKD bị sụt giảm năng lượng sau khi bị khách hàng mắng nặng lời.",
          "TPGD cố tình thông đồng với cò ngoài làm sai lệch hồ sơ định giá để ăn chênh lệch.",
          "TPGD lúng túng khi đọc báo cáo phễu 5 bước mới cập nhật."
          ],
          2,
          "Coaching dùng cho năng lực và động lực. Gian lận cố ý vi phạm liêm chính phải xử lý bằng kỷ luật và kiểm soát nội bộ, không dùng Coaching."
        )
      ]
    },
    {
      day: 7,
      module: "COACH",
      moduleName: "Chuyên đề 2: Coaching 1-1 & Giữ người giỏi",
      title: "Khung GROW 20 phút cho cuộc gọi 1-1 với TPGD ở xa",
      summary: "Quản lý 14 PGD trải rộng trên địa bàn tỉnh khiến QLKV không thể gặp trực tiếp từng người mỗi tuần. Một cuộc gọi 1-1 theo khung GROW tinh gọn trong đúng 20 phút giúp TPGD tự tháo gỡ vấn đề thực chiến thay vì biến cuộc gọi thành buổi đọc báo cáo hay nghe QLKV chỉ đạo một chiều.",
      deepDive: [
        "**Cấu trúc cuộc gọi GROW 20 phút (cắt sạch phần đọc số liệu đã có trên Dashboard):**\n- **G — Goal (2 phút):** Chốt đúng 1 mục tiêu cụ thể cho 20 phút này (VD: 'Làm sao kéo tỷ lệ chốt khách từ kênh MKT của PGD mình từ 18% lên 26% trong 2 tuần tới?'). Không ôm 5 vấn đề trong 1 cuộc gọi.\n- **R — Reality (6 phút):** Nhìn thẳng dữ liệu thực tế (không đoán mò). Hỏi sâu: 'Trong 10 khách rớt tuần rồi, rớt nhiều nhất ở bước nào (chưa gọi kịp, chê lãi/phí, hay định giá thấp)? Hiện tại anh/chị đã thử cách gì?'\n- **O — Options (7 phút):** Ép TPGD tự đẻ giải pháp trước ('Nếu không xin thêm chính sách từ công ty, trong quyền hạn PGD của em có 3 cách nào làm được ngay ngày mai?'). QLKV chỉ bổ sung thêm 1–2 góc nhìn kinh nghiệm sau khi TPGD đã nói hết ý.\n- **W — Will / Way Forward (5 phút):** Chốt 1–2 hành động có người làm, giờ làm, con số đo và lịch kiểm tra lại. Hỏi câu khóa: 'Trên thang 1–10, em tự tin mức mấy là mình sẽ làm đúng cam kết này?' (Dưới 8 điểm -> hỏi ngay 'Còn vướng gì để lên 9?').",
        "**Quy tắc 3 Không khi gọi Coaching từ xa:** (1) Không dùng 15 phút đầu để hỏi 'tuần này số được bao nhiêu rồi?' (số đã có trên báo cáo, phải đọc trước khi gọi); (2) Không gọi khi đang lái xe hoặc vừa gọi vừa nhắn Zalo nhóm khác (TPGD cảm nhận được sự thiếu tôn trọng ngay qua giọng nói); (3) Không kết thúc cuộc gọi mà không có 1 tin nhắn tóm tắt 3 dòng chốt hành động gửi lại qua Zalo.",
        "**Ranh giới đỏ về AI trong Coaching:** Có thể dùng AI để chuẩn bị dàn ý câu hỏi hoặc tổng hợp số liệu phễu trước cuộc gọi, nhưng **CẤM TUYỆT ĐỐI** dùng AI viết tin nhắn Coaching cảm xúc, lời động viên sáo rỗng hay thư trao đổi tâm lý gửi cho TPGD. Nhân sự tuyến đầu nhận ra ngay sự giả tạo của văn mẫu AI — một tin nhắn thật 3 dòng từ trải nghiệm của chính QLKV có giá trị gấp trăm lần đoạn văn hoa mỹ do máy viết."
      ],
      realCase: "Trước đây mỗi lần gọi điện cho 14 TPGD, QLKV mất 45 phút/người vì toàn nghe than vãn thị trường khó rồi QLKV sốt ruột tự ra lệnh làm A, B, C — kết quả tuần sau đâu lại vào đấy. Khi áp dụng khung GROW 20 phút với TPGD huyện P (đang tồn 18 lead MKT và DPD0 tăng 1.2%), QLKV chốt mục tiêu duy nhất là xử lý phễu MKT. Sau 7 phút tự suy nghĩ ở bước Options, chính TPGD đề xuất chia ca trực điện thoại giờ trưa và tự nghe lại 3 cuộc gọi rớt mỗi tối. Tỷ lệ chốt tăng từ 19% lên 28% sau 14 ngày mà QLKV không phải hò hét.",
      keyTakeaways: [
        "Đọc số liệu trước khi bấm máy: 20 phút gọi 1-1 là để tư duy giải pháp, không phải để đọc lại báo cáo.",
        "Câu hỏi thang điểm tự tin (1–10) ở bước Will là chốt chặn phát hiện cam kết ảo trước khi cúp máy.",
        "CẤM dùng AI viết tin nhắn coaching cảm xúc hay động viên gửi nhân viên — sự chân thật của người quản lý là thứ không thể ủy thác cho máy."
      ],
      action: "Chọn 1 TPGD thuộc Ô 2 để đặt lịch gọi video/điện thoại đúng 20 phút vào ngày mai theo khung GROW (2-6-7-5). Gửi trước cho họ 1 dòng mục tiêu cuộc gọi trước 2 tiếng để họ chuẩn bị sẵn dữ liệu thực tế.",
      questions: [
        q(
          "Để cuộc gọi Coaching 1-1 với TPGD ở xa gói gọn hiệu quả trong 20 phút, QLKV bắt buộc phải làm gì TRƯỚC khi gọi?",
          [
          "Đọc trước toàn bộ số liệu GNN, phễu chuyển đổi và RFW của PGD đó để không mất thời gian hỏi lại số trong cuộc gọi.",
          "Chuẩn bị sẵn một danh sách dài 10 lỗi sai của PGD để phê bình một thể.",
          "Nhờ AI soạn sẵn một bài phát biểu truyền động lực dài 2 trang.",
          "Không cần chuẩn bị gì, gọi đến đâu nói đến đó cho tự nhiên."
          ],
          0,
          "Mất 10 phút đầu để hỏi số liệu khiến cuộc gọi biến thành buổi kiểm tra hành chính, không còn thời gian và tâm thế cho Coaching thực chất."
        ),
        q(
          "Ở bước W (Will/Way Forward) cuối cuộc gọi GROW, khi QLKV hỏi mức độ tự tin thực hiện cam kết trên thang 1–10 và TPGD trả lời 'Em tự tin khoảng 6/10', phản ứng sắc bén nhất là gì?",
          [
          "Chấp nhận mức 6/10 và cúp máy vì 6 là trên trung bình.",
          "Mắng TPGD thiếu quyết tâm và ép phải cam kết 10/10.",
          "Bỏ qua cam kết đó và QLKV tự làm thay.",
          "Hỏi tiếp: 'Điều gì đang kéo em lại ở mức 6? Cần bỏ bớt rào cản nào hoặc điều chỉnh hành động thế nào để mức tự tin lên 8–9?'"
          ],
          3,
          "Mức tự tin dưới 8/10 đồng nghĩa khả năng bỏ cuộc rất cao. Hỏi ngược nguyên nhân giúp lộ ra rào cản thực sự ngay trong cuộc gọi."
        ),
        q(
          "Tại sao ở bước O (Options), QLKV nên để TPGD tự nêu 2–3 phương án trước khi QLKV góp ý?",
          [
          "Vì người tự nghĩ ra giải pháp sẽ có mức độ cam kết thực thi cao gấp nhiều lần so với việc làm theo mệnh lệnh áp đặt.",
          "Để kiểm tra xem TPGD có lười suy nghĩ không.",
          "Vì QLKV không biết cách giải quyết nên phải hỏi TPGD.",
          "Để kéo dài đủ 20 phút cuộc gọi."
          ],
          0,
          "Quyền sở hữu giải pháp (Ownership) là cốt lõi của Coaching: giải pháp của chính họ sẽ được thực thi nghiêm túc kể cả khi QLKV ở cách xa 50km."
        ),
        q(
          "Quan điểm nào sau đây ĐÚNG về việc sử dụng AI hỗ trợ hoạt động Coaching 1-1?",
          [
          "Dùng AI viết tin nhắn động viên cảm xúc dài và mượt để gửi cho TPGD đang tụt tinh thần.",
          "Ghi âm cuộc gọi 1-1 rồi để AI tự viết email nhận xét gửi thẳng cho TPGD.",
          "Có thể dùng AI tổng hợp số liệu phễu hoặc gợi ý cấu trúc câu hỏi trước cuộc gọi, nhưng CẤM dùng AI viết lời coaching cảm xúc gửi trực tiếp nhân sự.",
          "Cấm hoàn toàn không dùng AI trong mọi khâu phân tích số liệu."
          ],
          2,
          "AI hỗ trợ chuẩn bị dữ liệu rất tốt, nhưng giao tiếp cảm xúc và niềm tin giữa quản lý với nhân viên phải do chính con người thực hiện chân thật."
        ),
        q(
          "Sai lầm nào dễ phá hỏng nhất một cuộc gọi GROW 20 phút?",
          [
          "Chỉ chọn đúng 1 vấn đề trọng tâm nhất để giải quyết trong cuộc gọi.",
          "Cố nhồi nhét 4–5 chủ đề (GNN, RFW, tuyển dụng, vệ sinh quầy, đồng phục) vào cùng một cuộc gọi 20 phút.",
          "Gửi tin nhắn tóm tắt 3 dòng hành động đã chốt ngay sau khi cúp máy.",
          "Dùng số liệu thực tế làm nền cho bước Reality."
          ],
          1,
          "Ôm quá nhiều chủ đề trong 20 phút khiến mọi thứ đều hời hợt, TPGD bị quá tải và cuối cùng không hành động dứt điểm được việc nào."
        )
      ]
    },
    {
      day: 8,
      module: "COACH",
      moduleName: "Chuyên đề 2: Coaching 1-1 & Giữ người giỏi",
      title: "Peer Shadowing: Thiết kế cơ chế ghép PGD Top kèm PGD yếu thay vì QLKV ôm hết",
      summary: "Một QLKV không thể tự tay cầm tay chỉ việc cho cả 14 PGD và hàng chục CVKD. Cơ chế Peer Shadowing (kèm cặp ngang hàng có cấu trúc) biến những TPGD Ô 1 thành cánh tay nối dài nhân bản năng lực, đồng thời tạo động lực tự hào cho chính người giỏi.",
      deepDive: [
        "**Tại sao Peer Shadowing hiệu quả hơn QLKV tự đi giảng bài?** Khi QLKV nói 'PGD cần tăng tỷ lệ chốt lên 30%', TPGD yếu dễ nghĩ 'Sếp ngồi trên cao không hiểu thực tế quầy'. Nhưng khi họ trực tiếp đứng cạnh một TPGD đồng cấp (cùng chính sách, cùng sản phẩm, cùng tệp khách tỉnh lẻ) xem cách người kia tư vấn, xử lý từ chối lãi suất và chia ca gọi lead, mọi lời bao biện lập tức biến mất.",
        "**Thiết kế quy trình ghép cặp 3 bước (không ghép cảm tính):**\n1. *Ghép theo kỹ năng cụ thể (Skill-Matched Pairing):* Không ghép chung chung 'PGD giỏi kèm PGD yếu'. Hãy ghép đích danh: PGD giỏi xử lý phễu MKT kèm PGD đang tồn lead; PGD giỏi thu hồi DPD0 sớm kèm PGD đang tăng nợ kỳ đầu.\n2. *Cấu trúc 1 ngày Shadowing (4 giờ thực chiến):* 2 giờ đầu người yếu chỉ quan sát và ghi chép bảng kiểm (Checklist) cách người giỏi tiếp khách, gọi điện, họp đầu ngày; 2 giờ sau đảo vai — người yếu trực tiếp làm, người giỏi quan sát và góp ý ngay sau khi khách ra về.\n3. *Chuyển giao và đo kết quả sau 14 ngày:* Người yếu mang 2 kỹ thuật học được về áp dụng tại PGD mình; sau 14 ngày cả hai cùng báo cáo kết quả tiến bộ cho QLKV.",
        "**Cơ chế tạo động lực cho người đi kèm (Mentor Incentive):** Tuyệt đối không biến Peer Shadowing thành 'việc vặt làm thêm không công' khiến TPGD Ô 1 bực bội. QLKV phải: (1) Công nhận công khai danh hiệu 'Cố vấn chuyên môn khu vực' trước toàn bộ 14 PGD và báo cáo Giám đốc Vùng; (2) Tính thành tích kèm cặp PGD yếu tiến bộ là điểm cộng bắt buộc trong hồ sơ quy hoạch Phó tướng/Quản lý cấp cao; (3) Không giao quá 1 cặp kèm/tháng để tránh ảnh hưởng số PGD gốc."
      ],
      realCase: "PGD huyện L liên tục đứng cuối về tỷ lệ thu hồi trước hạn (DPD0) dù TPGD rất chăm chỉ (Ô 2). Thay vì QLKV trực tiếp xuống dạy 3 ngày, QLKV ghép TPGD L sang PGD huyện M (nơi có quy trình nhắc nợ mềm 5 ngày trước hạn tốt nhất khu vực) làm Peer Shadowing đúng 1 buổi sáng. TPGD L ghi chép trọn bộ kịch bản gọi điện thân thiện trước hạn và bảng theo dõi khách rủi ro cao của PGD M mang về áp dụng. Sau 3 tuần, DPD0 của PGD L giảm từ 6.8% xuống 3.9%, còn TPGD M được QLKV đề cử lên Giám đốc Vùng khen thưởng năng lực đào tạo.",
      keyTakeaways: [
        "Ghép cặp theo đúng 1 kỹ năng cụ thể (chuyển đổi MKT, tư vấn phí, hay quản trị DPD0) thay vì ghép chung chung.",
        "Peer Shadowing phải có 2 pha: Quan sát có Checklist -> Đảo vai thực hành ngay, và đo kết quả sau 14 ngày.",
        "Bảo vệ năng lượng và công nhận xứng đáng cho TPGD Ô 1 đi kèm cặp — biến đó thành bước đệm thăng tiến của chính họ."
      ],
      action: "Chọn 1 cặp PGD phù hợp nhất trong khu vực (1 PGD Ô 1 mạnh về kỹ năng X và 1 PGD Ô 2 đang yếu đúng kỹ năng X). Gọi riêng cho TPGD Ô 1 trước để đặt vấn đề theo hướng ghi nhận năng lực và lên lịch 1 buổi Peer Shadowing 4 giờ trong tuần tới.",
      questions: [
        q(
          "Lợi ích tâm lý lớn nhất của Peer Shadowing (TPGD đồng cấp kèm nhau) so với việc QLKV tự đi giảng bài là gì?",
          [
          "QLKV không phải tốn tiền xăng xe đi công tác.",
          "Xóa bỏ tâm lý bao biện 'Sếp không hiểu thực tế quầy', vì người làm mẫu cũng chịu cùng chính sách và điều kiện thị trường tỉnh lẻ.",
          "TPGD yếu sẽ sợ TPGD giỏi hơn sợ QLKV.",
          "Giúp hai PGD chia sẻ khách hàng cho nhau."
          ],
          1,
          "Bằng chứng từ người đồng cấp trong cùng điều kiện thị trường có sức thuyết phục cực mạnh, đánh sập tư duy đổ lỗi cho chính sách hay thị trường."
        ),
        q(
          "Cách ghép cặp Peer Shadowing nào dưới đây được thiết kế ĐÚNG chuẩn thực chiến?",
          [
          "Ghép PGD hạng 1 kèm PGD hạng 14 trong suốt 1 tháng không cần mục tiêu cụ thể.",
          "Ghép PGD có kỹ năng xử lý tồn lead MKT tốt nhất kèm PGD đang tồn lead cao trong 1 buổi 4 giờ (2h quan sát + 2h đảo vai), đo lại tỷ lệ chốt sau 14 ngày.",
          "Ghép hai PGD yếu lại với nhau để tự tìm cách tháo gỡ.",
          "Ép TPGD giỏi tự chạy xe sang làm thay công việc tại PGD yếu 3 ngày/tuần."
          ],
          1,
          "Ghép đúng điểm mạnh - điểm yếu cụ thể, có cấu trúc quan sát + đảo vai và có mốc đo kết quả sau 14 ngày mới tạo ra chuyển hóa thật."
        ),
        q(
          "Rủi ro lớn nhất nếu QLKV lạm dụng việc nhờ TPGD Ô 1 đi kèm cặp các PGD yếu là gì?",
          [
          "TPGD Ô 1 sẽ giấu nghề không chịu dạy.",
          "Khách hàng ở PGD giỏi sẽ bỏ đi vì thấy người lạ.",
          "PGD yếu sẽ học nhanh hơn cả PGD giỏi.",
          "TPGD Ô 1 bị quá tải, tụt số PGD gốc và cảm thấy bất công vì làm thêm việc mà không được ghi nhận hay định hướng phát triển."
          ],
          3,
          "Người giỏi sẵn sàng chia sẻ nếu được tôn trọng, bảo vệ khối lượng công việc và thấy rõ lợi ích phát triển sự nghiệp. Lạm dụng sẽ gây kiệt sức và bất mãn."
        ),
        q(
          "Trong buổi Peer Shadowing 4 giờ, tại sao bắt buộc phải có pha 'Đảo vai thực hành' (người yếu tự làm dưới sự quan sát của người giỏi)?",
          [
          "Để người giỏi được nghỉ ngơi uống trà 2 tiếng.",
          "Vì chỉ ngồi nhìn rất dễ tạo ảo giác 'hiểu rồi', nhưng khi tự mở miệng tư vấn mới lộ ra lỗ hổng ngôn từ và thói quen sai cần sửa ngay.",
          "Để đủ thời lượng báo cáo với phòng Đào tạo.",
          "Để kiểm tra xem người yếu có thuộc quy trình không."
          ],
          1,
          "Học kỹ năng bán hàng/thu hồi nợ chỉ thực sự ngấm khi tự thực hành và nhận phản hồi chỉnh sửa ngay tại chỗ."
        ),
        q(
          "Cách ghi nhận phi tài chính hiệu quả nhất cho TPGD Ô 1 khi họ kèm cặp thành công một PGD yếu là gì?",
          [
          "Vinh danh vai trò Cố vấn chuyên môn trước toàn khu vực, báo cáo thành tích đào tạo lên Giám đốc Vùng và tính vào tiêu chí quy hoạch Phó tướng.",
          "Chỉ nhắn một chữ 'Cảm ơn nhé' trong tin nhắn riêng.",
          "Giao thêm cho họ kèm tiếp 3 PGD yếu khác ngay lập tức.",
          "Hứa miệng cuối năm sẽ xin tăng lương dù biết vượt trần khung."
          ],
          0,
          "Công nhận công khai, tăng độ hiện diện trước lãnh đạo cấp trên (Visibility) và gắn với lộ trình thăng tiến là phần thưởng cực giá trị với người giỏi."
        )
      ]
    },
    {
      day: 9,
      module: "COACH",
      moduleName: "Chuyên đề 2: Coaching 1-1 & Giữ người giỏi",
      title: "Giữ chân Top Performer bằng đòn bẩy phi tài chính khi trần lương thưởng cứng",
      summary: "Ở quy mô công ty tài chính bán lẻ, QLKV không có quyền tự phá trần lương hay tự ý thay đổi cơ chế hoa hồng. Nhưng phần lớn Top Performer không rời đi chỉ vì thiếu 2 triệu lương cứng — họ rời đi vì hết cảm giác phát triển, bị quản lý vi mô hoặc mất niềm tin vào sếp trực tiếp.",
      deepDive: [
        "**4 đòn bẩy phi tài chính nằm trọn trong tay QLKV (không tốn 1 đồng ngân sách):**\n1. *Quyền tự chủ thực chất (Autonomy):* Với TPGD Ô 1 đã chứng minh kỷ luật và số sạch 2 quý liên tiếp, giảm tần suất kiểm tra vặt hàng ngày; chuyển sang quản trị theo mốc tuần và cho họ quyền chủ động thử nghiệm 1–2 sáng kiến khai thác địa bàn.\n2. *Độ hiện diện trước lãnh đạo cấp trên (Executive Visibility):* Đừng độc chiếm công lao trong các buổi Họp Vùng. Hãy cho TPGD giỏi trực tiếp trình bày 5 phút case study thành công của họ trước Giám đốc Vùng/Ban lãnh đạo — cảm giác được nhìn thấy ở cấp cao giữ chân người tài cực mạnh.\n3. *Lộ trình phát triển rõ ràng (Career Pathing):* Ngồi xuống vẽ lộ trình 6–12 tháng với họ: 'Nếu em giữ vững Top 3 và kèm tốt 1 PGD yếu, anh sẽ đề xuất em vào lớp quy hoạch Quản lý cụm/Phó QLKV quý 4'.\n4. *Loại bỏ sự ức chế công việc (Friction Removal):* Ưu tiên giải quyết nhanh nhất các vướng mắc vận hành, thiết bị, hỗ trợ MKT hay mâu thuẫn nội bộ cho người giỏi để họ tập trung làm điều tạo ra tiền.",
        "**Phỏng vấn Giữ chân (Stay Interview) 20 phút mỗi quý:** Đừng đợi nhân sự nộp đơn nghỉ mới làm Exit Interview (lúc đó đã muộn 90%). Mỗi quý, QLKV hỏi riêng từng Top Performer 3 câu: (1) Điều gì ở công việc hiện tại khiến em hứng thú nhất mỗi sáng đi làm? (2) Có điều gì đang làm em mệt mỏi hoặc ức chế nhất trong 3 tháng qua? (3) Nếu có 1 thứ anh có thể thay đổi để giúp em phát triển hơn trong 6 tháng tới, đó là gì?",
        "**Cạm bẫy 'Trừng phạt người giỏi' (Performance Punishment):** Rất nhiều QLKV vô tình phạt người giỏi bằng cách cứ có PGD nát, khách hàng khó tính hay báo cáo gấp lại đẩy hết cho họ gánh, trong khi người làm ẩu lại nhàn tênh. Muốn giữ Top Performer, phải chấm dứt ngay sự bất công này bằng kỷ luật nghiêm với nhóm yếu kém."
      ],
      realCase: "TPGD chi nhánh Q (Top 2 khu vực 5 tháng liền) nhận được lời mời từ một công ty tài chính đối thủ với mức lương cứng cao hơn 15%. Trong buổi Stay Interview trước đó 1 tháng, QLKV đã biết bạn này không chỉ cần tiền mà rất khát khao lên vị trí quản lý đa điểm. QLKV chủ động giao cho bạn phụ trách điều phối chương trình Peer Shadowing của cụm 4 PGD lân cận, đưa vào danh sách quy hoạch Phó tướng khu vực và cho trực tiếp trình bày mô hình khai thác khách tại buổi Họp Vùng. TPGD Q từ chối lời mời đối thủ vì thấy rõ tương lai sự nghiệp tại F88.",
      keyTakeaways: [
        "Không có quyền phá trần lương không có nghĩa là bất lực: Tự chủ, Độ hiện diện trước cấp trên, Lộ trình phát triển và Gỡ ức chế là 4 vũ khí mạnh của QLKV.",
        "Làm Stay Interview mỗi quý với Top Performer thay vì đợi nộp đơn mới cuống cuồng giữ người.",
        "Xử lý dứt điểm người làm ẩu cũng chính là cách giữ chân người giỏi — đừng để xảy ra 'trừng phạt người giỏi'."
      ],
      action: "Chọn 3 TPGD/CVKD Top Performer quan trọng nhất trong 14 PGD mà nếu họ nghỉ bạn sẽ mất ngủ. Đặt lịch 3 cuộc trò chuyện Stay Interview (20 phút/người) trong tuần này với đúng 3 câu hỏi cốt lõi.",
      questions: [
        q(
          "Khi không có quyền tăng lương vượt khung cho một TPGD Top Performer, đòn bẩy nào sau đây QLKV có thể áp dụng ngay và mang lại hiệu quả giữ chân cao nhất?",
          [
          "Tăng quyền tự chủ vận hành, cho cơ hội trình bày thành tích trước Giám đốc Vùng và vạch lộ trình quy hoạch Phó tướng rõ ràng.",
          "Hứa bừa rằng quý sau công ty sẽ tăng lương 30%.",
          "Cho phép họ bỏ qua các quy trình kiểm soát rủi ro để đỡ mệt.",
          "Giảm chỉ tiêu GNN của họ xuống thấp hơn các PGD khác."
          ],
          0,
          "Tự chủ, độ hiện diện trước lãnh đạo cấp cao và lộ trình thăng tiến rõ ràng đánh trúng nhu cầu phát triển của Top Performer mà không vi phạm khung lương hay rủi ro."
        ),
        q(
          "Hiện tượng 'Trừng phạt người giỏi' (Performance Punishment) trong quản lý 14 PGD biểu hiện rõ nhất qua hành động nào của QLKV?",
          [
          "Đặt chỉ tiêu GNN tăng trưởng hợp lý dựa trên tiềm năng địa bàn.",
          "Yêu cầu mọi PGD đều phải tuân thủ chuẩn liêm chính như nhau.",
          "Tổ chức Stay Interview định kỳ mỗi quý.",
          "Cứ có việc khó, báo cáo gấp hay PGD nát là đẩy hết cho TPGD giỏi gánh, trong khi dung túng cho TPGD lười biếng/làm ẩu."
          ],
          3,
          "Đẩy thêm gánh nặng không công cho người giỏi trong khi nương tay với người kém tạo ra cảm giác bất công sâu sắc — nguyên nhân hàng đầu khiến người tài ra đi."
        ),
        q(
          "Mục đích cốt lõi của 'Stay Interview' (Phỏng vấn giữ chân) khác gì với 'Exit Interview' (Phỏng vấn nghỉ việc)?",
          [
          "Stay Interview chỉ dành cho nhân viên mới thử việc.",
          "Stay Interview là để hỏi xem nhân viên có định nhảy sang đối thủ không để kịp sa thải trước.",
          "Stay Interview được làm chủ động khi nhân sự giỏi vẫn đang làm tốt, nhằm phát hiện sớm điểm ức chế và giữ họ trước khi họ tìm việc mới.",
          "Hai khái niệm này giống hệt nhau."
          ],
          2,
          "Khi nhân sự đã nộp đơn (Exit Interview), tâm lý họ đã rời đi từ lâu. Stay Interview giúp QLKV can thiệp từ sớm khi còn giữ được lòng người."
        ),
        q(
          "Trong cuộc họp Vùng với Ban lãnh đạo, hành động nào của QLKV giúp tăng 'Executive Visibility' (độ hiện diện) cho TPGD giỏi?",
          [
          "QLKV tự trình bày hết tất cả thành tích và chỉ nhắc thoáng qua tên PGD ở cuối slide.",
          "Chỉ gọi tên TPGD lên họp khi PGD đó bị sụt số hoặc nổ nợ.",
          "Mời trực tiếp TPGD giỏi tham gia chia sẻ 5 phút bài học thực chiến của họ trước Giám đốc Vùng và ghi nhận rõ công lao của họ.",
          "Gửi email khen thưởng chung chung cho cả 14 PGD giống nhau."
          ],
          2,
          "Được lãnh đạo cấp cao biết mặt, biết tên và ghi nhận năng lực thực chiến tạo ra niềm tự hào và sự gắn kết rất lớn với tổ chức."
        ),
        q(
          "Khi một Top Performer chia sẻ trong Stay Interview rằng họ đang rất ức chế vì phải làm quá nhiều báo cáo thủ công trùng lặp, phản ứng tốt nhất của QLKV là gì?",
          [
          "Khuyên họ cố gắng chịu đựng vì quy định chung của công ty là vậy.",
          "Đánh giá họ đang có thái độ chống đối.",
          "Nói rằng các PGD khác cũng phải làm chứ không riêng gì họ.",
          "Lắng nghe cụ thể mẫu báo cáo nào đang thừa, rà soát cắt bỏ ngay các báo cáo tự phát ở cấp khu vực và phản ánh lên cấp trên những điểm bất hợp lý."
          ],
          3,
          "Gỡ bỏ những ma sát vận hành vô nghĩa (Friction Removal) chứng minh QLKV thực sự lắng nghe và hành động vì tuyến đầu."
        )
      ]
    },
    {
      day: 10,
      module: "COACH",
      moduleName: "Chuyên đề 2: Coaching 1-1 & Giữ người giỏi",
      title: "Đọc vị dấu hiệu 'rời đi ngầm' (Quiet Quitting) trước khi nhân sự nộp đơn 60 ngày",
      summary: "Hiếm có TPGD hay CVKD nào tự nhiên sáng ngủ dậy rồi nộp đơn nghỉ việc. Trước ngày đặt đơn lên bàn 45–60 ngày, họ đã phát ra hàng loạt tín hiệu 'rời đi ngầm' cả về hành vi lẫn dữ liệu vận hành. QLKV tinh tường phải bắt được sóng sớm để chọn: cứu vãn kịp thời hoặc chủ động chuẩn bị phương án thay thế.",
      deepDive: [
        "**5 tín hiệu hành vi của Quiet Quitting ở TPGD quản lý từ xa:**\n1. *Ngừng phản biện và ngừng đề xuất:* Người trước đây hay tranh luận gay gắt để bảo vệ PGD, đòi hỗ trợ MKT nay đột ngột cái gì cũng 'Dạ vâng anh' — sự im lặng dễ chịu này chính là dấu hiệu họ đã buông bỏ cảm xúc.\n2. *Chuyển sang chế độ 'Làm vừa đủ không bị phạt':* Không còn cố đẩy vượt 110% GNN, chỉ giữ quanh ngưỡng 85–90% để không bị nhắc tên, tắt máy đúng giờ hành chính.\n3. *Tụt tương tác tập thể:* Tắt camera khi họp online, không còn chia sẻ kinh nghiệm trong nhóm Zalo 14 PGD, vắng mặt hoặc tìm cớ về sớm các buổi gặp mặt khu vực.\n4. *Giảm đầu tư vào tương lai PGD:* Ngừng tuyển dụng bổ sung, không còn kèm cặp nhân viên mới, không quan tâm sửa chữa cơ sở vật chất nhỏ tại quầy.\n5. *Tăng đột biến các buổi xin nghỉ phép lẻ (nửa ngày/1 ngày giữa tuần):* Thường là thời gian đi phỏng vấn nơi khác hoặc chạy việc kinh doanh riêng bên ngoài.",
        "**Tín hiệu dữ liệu rủi ro đi kèm (Cực kỳ quan trọng trong ngành tài chính):** Khi nhân sự đã có ý định nghỉ việc trong 30–60 ngày tới, họ thường có xu hướng lơ là việc nhắc nợ sớm (DPD0 bắt đầu nhích lên nhẹ nhưng đều) hoặc nguy hiểm hơn là dễ dãi duyệt hồ sơ cuối kỳ để ăn nốt thưởng giải ngân trước khi rút lui (rủi ro bùng nổ FPD sau khi họ đã nghỉ).",
        "**Quy trình 2 mũi giáp công khi phát hiện tín hiệu:**\n- *Mũi 1 — Đối thoại thẳng thắn 1-1 không phán xét:* Dùng quan sát cụ thể ('Anh để ý 3 tuần nay em ít phát biểu trong họp khu vực và không đề xuất thêm chiến dịch địa phương như trước — có điều gì đang làm em mệt mỏi hay phân tâm không?'). Nghe thật kỹ để xem có thể tháo gỡ và giữ lại không.\n- *Mũi 2 — Phòng thủ dữ liệu & Kế cận ngầm:* Nếu sau buổi nói chuyện thấy họ đã thực sự cạn động lực hoặc đang tìm đường đi, QLKV lập tức kích hoạt 2 việc: (a) Tăng tần suất kiểm tra ngẫu nhiên hồ sơ giải ngân mới của PGD đó để chặn rủi ro 'chạy số ăn thưởng rồi nghỉ'; (b) Mở danh sách Warm Bench/Phó tướng sẵn sàng tiếp quản."
      ],
      realCase: "TPGD chi nhánh T (vốn rất máu lửa, hay tranh luận đòi thêm ngân sách tờ rơi) bỗng dưng 1 tháng liền họp chỉ 'Dạ em rõ rồi', xin nghỉ phép lẻ 3 buổi thứ Năm trong tháng và tỷ lệ thu hồi trước hạn nhích giảm nhẹ 1.5%. QLKV gọi riêng hỏi thăm chân thành thì phát hiện bạn đang mở quán ăn cùng gia đình và chuẩn bị xin nghỉ sau khi nhận thưởng quý. Nhờ phát hiện sớm trước 45 ngày, QLKV vừa kiểm soát chặt chất lượng hồ sơ mới trong tháng cuối, vừa kịp đưa Phó tướng sang tiếp nhận bàn giao êm thấm — không bị vỡ trận.",
      keyTakeaways: [
        "Sự im lặng đột ngột ('Dạ vâng' mọi thứ) của một nhân sự từng rất nhiệt huyết là báo động đỏ lớn nhất của Quiet Quitting.",
        "Trong tín dụng bán lẻ, Quiet Quitting đi kèm nguy cơ nhân sự lơ là nhắc nợ hoặc chạy số ẩu ăn thưởng tháng cuối trước khi nghỉ.",
        "Phát hiện sớm 60 ngày cho QLKV 2 lựa chọn chủ động: tháo gỡ để giữ người giỏi, hoặc siết kiểm soát hồ sơ + chuẩn bị kế cận."
      ],
      action: "Quét nhanh 14 TPGD theo 5 tín hiệu hành vi của Quiet Quitting ngay hôm nay. Nếu thấy bất kỳ ai có từ 2 dấu hiệu trở lên (đặc biệt là đột ngột im lặng và nghỉ phép lẻ), đặt lịch gọi 1-1 hỏi thăm chân thành trong 48 giờ tới.",
      questions: [
        q(
          "Tín hiệu hành vi nào sau đây thường là dấu hiệu rõ ràng nhất của 'rời đi ngầm' (Quiet Quitting) ở một TPGD trước đây rất năng nổ?",
          [
          "Vẫn tranh luận gay gắt với QLKV để xin thêm nguồn lực MKT cho PGD.",
          "Hỏi rất kỹ về lộ trình thăng tiến trong 6 tháng tới.",
          "Đột ngột ngừng phản biện, ngừng đề xuất sáng kiến, cuộc họp nào cũng chỉ 'Dạ vâng' và làm vừa đủ mức không bị phạt.",
          "Chủ động đề nghị được đi Peer Shadowing học hỏi PGD khác."
          ],
          2,
          "Khi còn tâm huyết, nhân sự sẽ còn phản biện và đòi hỏi để làm tốt hơn. Khi đã buông bỏ cảm xúc, họ chọn cách im lặng 'Dạ vâng' cho xong chuyện."
        ),
        q(
          "Rủi ro tài chính đặc thù nào có thể xảy ra nếu QLKV không phát hiện sớm một TPGD/CVKD đang có ý định nghỉ việc trong 30–45 ngày tới?",
          [
          "Họ lơ là chăm sóc nợ (làm tăng DPD0) hoặc cố tình nới lỏng thẩm định để ăn nốt thưởng GNN tháng cuối rồi nghỉ, để lại nợ xấu FPD cho người sau.",
          "Họ sẽ làm hỏng máy tính của phòng.",
          "Họ sẽ tự ý đóng cửa PGD sớm hơn 1 tiếng mỗi ngày.",
          "Không có rủi ro tài chính nào đáng kể."
          ],
          0,
          "Đây là rủi ro đạo đức nghề nghiệp kinh điển trong ngành tín dụng (hit-and-run). Phát hiện sớm giúp QLKV siết hậu kiểm hồ sơ mới kịp thời."
        ),
        q(
          "Khi nhận thấy một TPGD giỏi có 3 dấu hiệu Quiet Quitting, cách mở lời 1-1 khéo léo và hiệu quả nhất của QLKV là gì?",
          [
          "Nêu quan sát khách quan không quy chụp: 'Anh để ý tháng này em ít chia sẻ ý tưởng trong họp và trông có vẻ mệt hơn trước — có điều gì đang khiến em áp lực hay chưa hài lòng không?'",
          "Hỏi thẳng: 'Em đang đi phỏng vấn bên đối thủ đúng không, nói thật để anh còn tuyển người?'",
          "Gửi tin nhắn cảnh cáo trên nhóm chung về tinh thần làm việc.",
          "Lập tức cắt quyền truy cập hệ thống của họ ngay hôm đó."
          ],
          0,
          "Cách mở lời dựa trên quan sát cụ thể và sự quan tâm chân thật giúp nhân sự mở lòng nói sự thật thay vì phòng thủ hoặc chối quanh."
        ),
        q(
          "Sau khi đối thoại 1-1 và nhận ra TPGD thực sự đã quyết tâm rời đi trong 1–2 tháng tới vì lý do cá nhân không thể đảo ngược, QLKV nên ưu tiên hành động kép nào?",
          [
          "Lạnh nhạt, cô lập họ và ép họ nghỉ ngay lập tức không cần bàn giao.",
          "Tăng cường hậu kiểm chất lượng hồ sơ giải ngân mới/DPD0 của PGD đó, đồng thời kích hoạt phương án nhân sự kế cận và kế hoạch bàn giao êm thấm.",
          "Giấu kín không làm gì cho đến ngày họ chính thức nộp đơn giấy.",
          "Đẩy toàn bộ chỉ tiêu khó cho PGD đó trong tháng cuối."
          ],
          1,
          "Vừa bảo vệ chất lượng danh mục tín dụng (chặn nổ RFW/FPD), vừa chuẩn bị bàn giao mượt mà là cách hành xử chuyên nghiệp nhất của QLKV."
        ),
        q(
          "Tại sao việc một TPGD đột ngột ngừng quan tâm tuyển dụng hay kèm cặp nhân viên mới lại là dấu hiệu của Quiet Quitting?",
          [
          "Vì họ muốn tự mình làm hết việc của CVKD.",
          "Vì PGD đó đã thừa quá nhiều nhân sự.",
          "Vì tuyển dụng và đào tạo là đầu tư cho tương lai 3–6 tháng tới; người không còn thấy mình ở lại tương lai đó sẽ ngừng đầu tư.",
          "Vì họ không biết cách phỏng vấn."
          ],
          2,
          "Hành vi đầu tư cho trung-dài hạn (đào tạo, tuyển người, sửa quầy) luôn dừng lại đầu tiên khi một quản lý đã quyết định rời đi trong tâm trí."
        )
      ]
    },
    {
      day: 11,
      module: "DISC",
      moduleName: "Chuyên đề 3: Kỷ luật, PIP, Offboarding & Kế cận",
      title: "Kỷ luật tích cực vs Nương tay độc hại: Vạch ranh đỏ không thương lượng trong tín dụng",
      summary: "Nhiều QLKV nhầm lẫn giữa 'sống tình cảm' với 'nương tay độc hại'. Trong kinh doanh tài chính, dung túng cho một hành vi sai phạm quy trình hay gian lận nhẹ không phải là lòng tốt — đó là sự bất công với 13 PGD còn lại đang làm ăn đàng hoàng và là cách nhanh nhất để phá nát kỷ luật khu vực.",
      deepDive: [
        "**Phân biệt rạch ròi 2 loại lỗi để ứng xử đúng:**\n- **Lỗi Năng lực / Sai sót vô ý (Honest Mistakes):** Tính nhầm lịch thu nợ, lỡ tay chậm cập nhật trạng thái CRM, tư vấn chưa khéo làm rớt khách -> Xử lý bằng **Kỷ luật tích cực**: nhắc nhở minh bạch, sửa quy trình, hướng dẫn lại để không lặp lại.\n- **Lỗi Đạo đức / Cố ý phá rào (Red-Line Violations):** Làm hồ sơ giả/đứng tên hộ, tự ý cầm tiền mặt khách quá hạn nộp quỹ, cấu kết cò nâng khống định giá, che giấu nợ xấu/đảo nợ, tuồn dữ liệu khách hàng ra ngoài -> **Ranh đỏ không thương lượng**: lập biên bản sự việc đầy đủ chứng cứ, chuyển Kiểm soát nội bộ/Nhân sự xử lý đúng Nội quy lao động, không xin xỏ, không 'để em rút kinh nghiệm lần cuối'.",
        "**Cái giá đắt của 'Nương tay độc hại' (Toxic Leniency):** Khi bạn bỏ qua cho một TPGD làm sai chỉ vì họ thân quen hoặc vì họ mang lại doanh số cao, bạn đang gửi đi 2 thông điệp ngầm chết người cho cả 14 PGD: (1) 'Quy định chỉ để trang trí'; (2) 'Cứ chạy số to đi rồi muốn làm gì cũng được'. Sau 3 tháng, người sạch sẽ nản và bỏ đi, còn người ẩu sẽ làm liều hơn.",
        "**Nguyên tắc 'Lò nóng' (Hot Stove Rule) trong kỷ luật quản trị:** Kỷ luật hiệu quả phải giống như chạm vào lò nóng: (1) **Cảnh báo trước** (ranh đỏ đã phổ biến rõ từ ngày đầu); (2) **Tức thì** (phát hiện sai phạm là xử lý ngay, không dồn cuối năm mới lôi ra); (3) **Nhất quán** (TPGD Top 1 hay CVKD mới vi phạm ranh đỏ đều xử lý ngang nhau); (4) **Không cá nhân hóa** (xử lý hành vi vi phạm, không mạt sát nhân phẩm con người)."
      ],
      realCase: "Một TPGD kỳ cựu gắn bó 3 năm bị phát hiện tự ý giữ lại 15 triệu tiền khách đóng tất toán trong 4 ngày để giải quyết việc gia đình rồi mới nộp vào hệ thống. TPGD gọi điện khóc lóc xin QLKV 'nể tình anh em bao năm cho qua vì đã nộp đủ tiền rồi'. QLKV kiên quyết không bao che: lắng nghe hoàn cảnh nhưng khẳng định chiếm dụng tiền quỹ dù 1 ngày là ranh đỏ tuyệt đối của ngành tài chính, tiến hành lập biên bản xác nhận sự việc và chuyển quy trình xử lý kỷ luật công ty. Hành động dứt khoát này giữ vững tuyệt đối kỷ cương dòng tiền tại 13 PGD còn lại.",
      keyTakeaways: [
        "Nương tay với sai phạm liêm chính là hình thức phản bội lớn nhất đối với những nhân sự đang làm việc trung thực.",
        "Tách bạch hoàn toàn Lỗi năng lực (dạy và sửa) với Ranh đỏ đạo đức/tiền bạc (không thương lượng).",
        "Áp dụng nguyên tắc Lò nóng: Rõ luật từ đầu — Xử lý tức thì — Nhất quán không thiên vị — Tôn trọng nhân phẩm."
      ],
      action: "Rà soát lại xem trong 14 PGD hiện có hành vi sai phạm lặp lại nào bạn đang 'tặc lưỡi cho qua' vì nể nang hoặc sợ mất số không. Ghi rõ 1 trường hợp cần chấm dứt sự nương tay ngay trong tuần này và hành động chấn chỉnh cụ thể.",
      questions: [
        q(
          "Hành vi nào sau đây thuộc nhóm 'Ranh đỏ không thương lượng' trong ngành tài chính bán lẻ, tuyệt đối không được nương tay cho rút kinh nghiệm miệng?",
          [
          "Nhân sự tự ý cầm tiền mặt khách đóng nợ để chi tiêu cá nhân 3 ngày rồi mới nộp vào quỹ công ty.",
          "TPGD nộp báo cáo kế hoạch tuần trễ 30 phút.",
          "CVKD mới tư vấn chưa khéo khiến khách hàng từ chối vay.",
          "PGD chạy chương trình tờ rơi địa phương không mang lại khách hàng như kỳ vọng."
          ],
          0,
          "Chiếm dụng dòng tiền/tiền mặt của khách hàng dù chỉ tạm thời và đã hoàn trả vẫn là vi phạm nghiêm trọng ranh đỏ liêm chính tài chính."
        ),
        q(
          "Hệ lụy nguy hiểm nhất của 'Nương tay độc hại' (bỏ qua lỗi tuân thủ cho TPGD có doanh số cao) là gì?",
          [
          "QLKV phải viết ít biên bản hơn.",
          "Phá hủy lòng tin và kỷ luật của 13 PGD còn lại; người làm sạch thấy bất công rồi rời đi, còn người làm ẩu sẽ ngày càng liều lĩnh.",
          "Giúp doanh số cả khu vực tăng trưởng bền vững hơn.",
          "Không có hệ lụy nếu QLKV giữ kín chuyện đó."
          ],
          1,
          "Trong mạng lưới 14 PGD, tin tức lan rất nhanh. Bao che cho một người làm sai sẽ phá hỏng chuẩn mực đạo đức của toàn bộ khu vực."
        ),
        q(
          "Theo nguyên tắc 'Lò nóng' (Hot Stove Rule), kỷ luật quản trị hiệu quả cần đảm bảo 4 yếu tố nào?",
          [
          "Bất ngờ — Nặng tay — Công khai mạt sát — Nhớ lâu thù dai.",
          "Linh hoạt tùy thân quen — Để dồn cuối năm — Chỉ phạt người yếu — Giữ bí mật tiêu chí.",
          "Cảnh báo trước rõ ràng — Xử lý tức thì — Nhất quán mọi đối tượng — Nhắm vào hành vi chứ không xúc phạm nhân phẩm.",
          "Chỉ áp dụng khi Giám đốc Vùng xuống kiểm tra."
          ],
          2,
          "Nguyên tắc Lò nóng giúp kỷ luật trở nên công bằng, dễ dự đoán và mang tính răn đe văn minh thay vì cảm tính cá nhân."
        ),
        q(
          "Khi một CVKD mới mắc sai sót vô ý do chưa thành thạo thao tác nhập liệu (lần đầu, không có động cơ trục lợi), phản ứng đúng của QLKV/TPGD là gì?",
          [
          "Áp dụng Kỷ luật tích cực: chỉ rõ lỗi sai, hướng dẫn khắc phục hậu quả, kiểm tra chéo lại thao tác và thiết lập bước rà soát để không lặp lại.",
          "Đề xuất sa thải ngay để làm gương cho toàn phòng.",
          "Bỏ qua không nhắc gì để nhân viên đỡ buồn.",
          "Phạt tiền cá nhân trực tiếp bỏ vào quỹ liên hoan phòng."
          ],
          0,
          "Lỗi năng lực vô ý cần được sửa bằng đào tạo và kiểm soát quy trình (Kỷ luật tích cực), không dùng hình phạt cực đoan hay phạt tiền trái luật."
        ),
        q(
          "Tại sao nguyên tắc 'Không cá nhân hóa' khi xử lý kỷ luật lại đặc biệt quan trọng?",
          [
          "Để nhân viên không giận QLKV.",
          "Vì luật không cho phép gọi tên nhân viên trong biên bản.",
          "Để QLKV không phải chịu trách nhiệm về quyết định kỷ luật.",
          "Để cuộc trao đổi tập trung hoàn toàn vào hành vi vi phạm và bằng chứng khách quan, tránh trượt sang cãi vã cảm xúc hoặc rủi ro khiếu nại xúc phạm danh dự."
          ],
          3,
          "Tập trung vào hành vi và quy định giúp quyết định kỷ luật giữ được tính chuyên nghiệp, thuyết phục và vững chắc về mặt pháp lý."
        )
      ]
    },
    {
      day: 12,
      module: "DISC",
      moduleName: "Chuyên đề 3: Kỷ luật, PIP, Offboarding & Kế cận",
      title: "Thiết kế PIP 30–60 ngày chuẩn bằng chứng (tuân thủ Luật Lao động Việt Nam)",
      summary: "Đuổi việc theo cảm tính ('thấy làm yếu quá cho nghỉ') là con đường ngắn nhất dẫn đến thua kiện tranh chấp lao động và bồi thường nặng nề. PIP (Performance Improvement Plan) 30–60 ngày vừa là cơ hội công bằng cuối cùng để nhân sự cải thiện, vừa là bộ hồ sơ bằng chứng hợp pháp chặt chẽ theo Bộ luật Lao động 2019.",
      deepDive: [
        "**Nền tảng pháp lý Việt Nam (Bộ luật Lao động 2019) QLKV bắt buộc phải nắm:**\n- **Không dùng từ 'Sa thải' cho lỗi yếu năng lực:** Theo Điều 125 BLLĐ 2019, sa thải chỉ áp dụng cho các hành vi kỷ luật đặc biệt nghiêm trọng (trộm cắp, tham ô, tiết lộ bí mật kinh doanh, tự ý bỏ việc 5 ngày cộng dồn trong 30 ngày...).\n- **Với nhân sự yếu hiệu suất:** Muốn đơn phương chấm dứt HĐLĐ theo Điều 36 khoản 1 điểm a (*thường xuyên không hoàn thành công việc*), công ty bắt buộc phải có **Quy chế đánh giá mức độ hoàn thành công việc** đã ban hành hợp lệ, có **bằng chứng đánh giá không đạt lặp lại**, và phải **báo trước đúng thời hạn** (45 ngày với HĐ không xác định thời hạn, 30 ngày với HĐ xác định thời hạn 12–36 tháng). Trong thực tế quản trị, khi có hồ sơ PIP minh bạch, phần lớn trường hợp sẽ chuyển sang **Thỏa thuận chấm dứt HĐLĐ (Điều 34 khoản 3)** êm thấm, ít rủi ro pháp lý nhất.",
        "**4 yếu tố cấu thành một bản PIP 30–60 ngày chuẩn bằng chứng:**\n1. *Chỉ tiêu đo lường được (KPI cụ thể, công bằng):* Không ghi 'cải thiện thái độ bán hàng'. Ghi rõ: 'Đạt tối thiểu 85% chỉ tiêu GNN, tỷ lệ chuyển đổi lead >= 22%, không để tồn lead quá 24h, DPD0 <= 4.5% trong 30 ngày'. Chỉ tiêu phải nằm trong khung quy chế chung của công ty, không cố tình đặt chỉ tiêu bất khả thi để 'gài bẫy'.\n2. *Cam kết hỗ trợ từ QLKV:* Ghi rõ QLKV sẽ hỗ trợ gì (VD: họp rà soát 1-1 mỗi thứ Sáu, cử TPGD mẫu kèm cặp 1 buổi) để chứng minh công ty thiện chí giúp nhân sự thành công.\n3. *Lịch rà soát bằng văn bản (Weekly Check-in):* Mỗi tuần có biên bản/email xác nhận kết quả thực tế so với mốc PIP (có xác nhận của 2 bên).\n4. *Hậu quả rõ ràng & Phối hợp HR:* Ghi rõ 2 kịch bản khi hết hạn PIP (Đạt -> quay lại bình thường; Không đạt -> xem xét điều chuyển vị trí hoặc chấm dứt HĐLĐ theo quy định). Mọi bước đều có HR đồng hành rà soát văn bản.",
        "**Ranh giới đỏ về AI trong đánh giá PIP/Sa thải:** **CẤM TUYỆT ĐỐI** dùng AI để tự động chấm điểm ra quyết định đưa nhân sự vào PIP hay quyết định sa thải. AI có thể giúp QLKV kiểm tra định dạng văn bản hoặc rà soát lỗi chính tả, nhưng đánh giá năng lực, cân nhắc bối cảnh địa bàn và quyết định số phận nghề nghiệp của một con người bắt buộc phải do QLKV và HR chịu trách nhiệm trực tiếp bằng dữ liệu kiểm chứng."
      ],
      realCase: "Một TPGD huyện H liên tục đạt dưới 65% GNN 3 tháng liền dù đã được Coach 1-1 và địa bàn không có biến động bất thường. Thay vì gọi điện ép nghỉ việc ngay (rủi ro kiện đơn phương trái luật), QLKV phối hợp HR thiết lập PIP 45 ngày với 3 chỉ số đo lường sát quy chế đánh giá của công ty, kèm lịch rà soát hàng tuần có biên bản ký nhận và 1 buổi hỗ trợ thực địa. Sau 45 ngày, TPGD chỉ đạt 68% và tự nhận thấy không phù hợp vai trò quản lý; hai bên ký thỏa thuận chấm dứt HĐLĐ (Điều 34.3) nhẹ nhàng, đầy đủ quyền lợi và không phát sinh bất kỳ khiếu nại nào.",
      keyTakeaways: [
        "Yếu năng lực không phải là 'sa thải' (Điều 125); muốn chấm dứt hợp pháp phải dựa trên Quy chế đánh giá công việc, bằng chứng lặp lại và đúng thời hạn báo trước (Điều 36) hoặc Thỏa thuận chấm dứt (Điều 34).",
        "PIP chuẩn phải có 4 phần: KPI đo được theo quy chế chung, Hỗ trợ thiện chí của QLKV, Biên bản rà soát hàng tuần, và Hậu quả minh bạch có HR đồng hành.",
        "CẤM dùng AI chấm điểm sa thải tự động — mọi quyết định nhân sự phải dựa trên bằng chứng kiểm chứng và trách nhiệm trực tiếp của QLKV + HR."
      ],
      action: "Tải lại 'Quy chế đánh giá mức độ hoàn thành công việc' và 'Nội quy lao động' hiện hành của công ty để đọc kỹ 10 phút phần tiêu chí đánh giá không hoàn thành nhiệm vụ. Lưu sẵn 1 mẫu khung PIP 4 phần chuẩn để phối hợp HR khi cần.",
      questions: [
        q(
          "Theo Bộ luật Lao động 2019 Việt Nam, đối với một nhân sự không phạm lỗi đạo đức nhưng liên tục không đạt chỉ tiêu GNN, nhận định nào sau đây là ĐÚNG?",
          [
          "QLKV có quyền ra quyết định sa thải ngay lập tức theo Điều 125.",
          "Không được áp dụng hình thức sa thải kỷ luật; phải đánh giá dựa trên Quy chế đánh giá mức độ hoàn thành công việc đã ban hành, có bằng chứng lặp lại và tuân thủ thời hạn báo trước (Điều 36) hoặc thỏa thuận chấm dứt (Điều 34).",
          "Chỉ cần nhắn tin qua Zalo báo nghỉ việc trước 3 ngày là hợp pháp.",
          "Không bao giờ có thể chấm dứt hợp đồng với nhân sự yếu năng lực."
          ],
          1,
          "Sa thải (Điều 125) chỉ dành cho các hành vi kỷ luật nghiêm trọng được luật định. Yếu năng lực xử lý theo Điều 36.1.a (kèm quy chế + báo trước) hoặc Điều 34.3 (thỏa thuận)."
        ),
        q(
          "Yếu tố nào dưới đây là BẮT BUỘC phải có trong bản kế hoạch PIP 30–60 ngày để vừa công bằng vừa vững chắc về mặt pháp lý?",
          [
          "Đặt chỉ tiêu cao gấp đôi mức trung bình khu vực để nhân viên chắc chắn rớt.",
          "Chỉ tiêu đo lường rõ ràng theo quy chế chung, cam kết hỗ trợ cụ thể từ QLKV, lịch rà soát hàng tuần có xác nhận bằng văn bản và sự đồng hành của HR.",
          "Chỉ trao đổi miệng trong cuộc gọi điện thoại để giữ thể diện cho nhân viên.",
          "Giao cho công cụ AI tự động tính điểm và gửi thông báo chấm dứt hợp đồng."
          ],
          1,
          "PIP phải chứng minh tính công bằng, thiện chí hỗ trợ và có chuỗi bằng chứng ghi nhận qua từng tuần, phối hợp chặt với bộ phận Nhân sự."
        ),
        q(
          "Khi công ty đơn phương chấm dứt HĐLĐ không xác định thời hạn theo Điều 36.1.a (thường xuyên không hoàn thành công việc), thời hạn báo trước tối thiểu theo BLLĐ 2019 là bao nhiêu ngày?",
          [
          "3 ngày làm việc.",
          "15 ngày.",
          "30 ngày.",
          "45 ngày."
          ],
          3,
          "Theo Điều 36 khoản 2 BLLĐ 2019, thời hạn báo trước ít nhất là 45 ngày đối với hợp đồng lao động không xác định thời hạn (và 30 ngày với hợp đồng 12–36 tháng)."
        ),
        q(
          "Tại sao trong thực tế quản trị, khi có bộ hồ sơ PIP minh bạch, QLKV và HR thường ưu tiên phương án Thỏa thuận chấm dứt HĐLĐ (Điều 34 khoản 3) nếu nhân sự không vượt qua PIP?",
          [
          "Vì giúp công ty không phải trả lương những ngày nhân sự đã làm việc.",
          "Vì QLKV có thể tự ký mà không cần thông qua HR.",
          "Vì không cần phải làm thủ tục bàn giao công việc.",
          "Vì dựa trên sự đồng thuận bằng văn bản của hai bên, giúp giữ phẩm giá cho nhân sự (hồ sơ đẹp hơn khi xin việc mới) và giảm tối đa rủi ro tranh chấp pháp lý cho công ty."
          ],
          3,
          "Thỏa thuận chấm dứt HĐLĐ dựa trên dữ liệu PIP rõ ràng là giải pháp văn minh, win-win về cả nhân văn lẫn an toàn pháp lý."
        ),
        q(
          "Về việc ứng dụng AI trong quy trình PIP và đánh giá cho nghỉ việc, nguyên tắc ranh giới bắt buộc là gì?",
          [
          "Dùng AI viết toàn bộ lời giải thích cảm xúc gửi nhân sự bị PIP.",
          "Nên để AI chấm điểm sa thải tự động để đảm bảo khách quan tuyệt đối.",
          "Cấm dùng AI để tự động chấm điểm PIP hay ra quyết định sa thải; QLKV và HR phải trực tiếp đánh giá dựa trên dữ liệu thực tế và bối cảnh cụ thể.",
          "Chỉ dùng AI chấm sa thải với nhân viên thử việc."
          ],
          2,
          "Quyết định kỷ luật và chấm dứt việc làm tác động trực tiếp đến sinh kế con người và có hệ quả pháp lý cao — tuyệt đối không được ủy thác cho AI chấm tự động."
        )
      ]
    },
    {
      day: 13,
      module: "DISC",
      moduleName: "Chuyên đề 3: Kỷ luật, PIP, Offboarding & Kế cận",
      title: "Kịch bản cho nghỉ việc thẳng thắn, giữ phẩm giá & không kéo lê cảm xúc",
      summary: "Buổi nói chuyện thông báo chấm dứt hợp tác là một trong những thời khắc khó nhất của người QLKV. Kéo dài lê thê, vòng vo xin lỗi hoặc tranh cãi đúng sai chỉ làm tổn thương sâu thêm và đẩy cảm xúc lên cực đoan. Sự tử tế lớn nhất lúc này là thẳng thắn, ngắn gọn, tôn trọng và rõ ràng quyền lợi.",
      deepDive: [
        "**Cấu trúc cuộc họp 15 phút chuẩn mực (Trực tiếp hoặc Video có HR tham dự):**\n- **Phút 1–2 (Đi thẳng vào kết luận — Không vòng vo):** Tuyệt đối không mở đầu bằng 'Dạo này gia đình em khỏe không?' rồi mới giáng tin sét đánh. Vào thẳng trọng tâm bằng giọng điềm tĩnh: 'Hôm nay anh và chị HR gặp em để trao đổi kết quả sau 45 ngày PIP. Dựa trên số liệu chúng ta đã cùng rà soát mỗi tuần, kết quả vẫn chưa đạt yêu cầu của vị trí TPGD, nên công ty quyết định sẽ dừng hợp tác ở vị trí này.'\n- **Phút 3–7 (Lắng nghe cảm xúc — Không tranh cãi lại quá khứ):** Nhân sự có thể sốc, buồn, khóc hoặc phản ứng phòng vệ ('Tại địa bàn khó', 'Tại khách tháng này ít'). QLKV lắng nghe trong im lặng tôn trọng, gật đầu công nhận cảm xúc ('Anh hiểu tin này rất khó đón nhận'), nhưng **KHÔNG** bị cuốn vào cuộc tranh cãi phân tích lại từng hợp đồng cũ (mọi dữ liệu đã rà soát trong PIP rồi).\n- **Phút 8–13 (Chuyển sang tương lai & Quyền lợi minh bạch):** HR và QLKV trình bày rõ ngày làm việc cuối, lộ trình bàn giao, cách tính lương thưởng/phép năm tồn/sổ BHXH minh bạch và đúng luật.\n- **Phút 14–15 (Đóng lại giữ phẩm giá):** Ghi nhận những đóng góp thực tế họ từng làm được trong thời gian gắn bó và thống nhất cách thông báo lịch sự với đội ngũ PGD.",
        "**3 điều CẤM tuyệt đối trong buổi thông báo nghỉ việc:**\n1. *Cấm nói dối để tránh khó xử* ('Công ty đang cắt giảm nhân sự chung' khi thực tế họ không đạt hiệu suất — nếu tuần sau họ thấy bạn tuyển người mới thay thế, sự oán hận sẽ bùng nổ và dễ dẫn đến khiếu nại).\n2. *Cấm đẩy trách nhiệm cho cấp trên* ('Anh muốn giữ em lắm nhưng trên Vùng/HR ép anh làm' — câu nói hèn nhát này phá hủy uy tín lãnh đạo của chính bạn).\n3. *Cấm tự ý hứa hẹn ngoài thẩm quyền* về các khoản đền bù hay hỗ trợ tiền mặt khi chưa được HR phê duyệt bằng văn bản.",
        "**Truyền thông sau đó với 13 PGD còn lại và nhân viên tại PGD đó:** Thông báo ngắn gọn trong vòng 24 giờ sau khi hoàn tất với đương sự: nêu rõ sự thay đổi nhân sự, người tạm thời tiếp nhận điều hành, khẳng định tôn trọng quyền riêng tư của người rời đi và tuyệt đối không nói xấu hay kể lể chi tiết lỗi sai của họ trước đám đông."
      ],
      realCase: "Một QLKV mới lên chức từng rất ngại làm mất lòng nên khi cho một TPGD nghỉ việc đã vòng vo suốt 20 phút, rồi đổ lỗi 'tại Giám đốc Vùng thấy số thấp nên bắt anh làm'. TPGD đó tức giận chụp màn hình tin nhắn, đăng bài bóc phốt công ty trên hội nhóm địa phương và từ chối hợp tác bàn giao hồ sơ khách hàng. Rút kinh nghiệm xương máu, ở lần sau QLKV chuẩn bị kỹ kịch bản 15 phút có HR đồng hành, nói thẳng nguyên nhân từ kết quả PIP, lắng nghe tôn trọng và giải quyết nhanh gọn quyền lợi — nhân sự rời đi trong sự tôn trọng và bàn giao trọn vẹn 100% danh mục.",
      keyTakeaways: [
        "Thẳng thắn trong 2 phút đầu là sự tôn trọng lớn nhất — đừng kéo lê cảm xúc hay hỏi thăm xã giao trước khi báo tin xấu.",
        "Lắng nghe cảm xúc nhưng không tranh cãi lại dữ liệu quá khứ; luôn có HR đồng hành để đảm bảo chuẩn mực và quyền lợi.",
        "Không bao giờ nói dối lý do hoặc đổ lỗi cho cấp trên/HR để tự cứu lấy hình ảnh 'người tốt' của bản thân."
      ],
      action: "Viết sẵn 1 kịch bản ngắn 10 dòng (Opening — Acknowledgement — Transition — Closing) vào sổ tay quản lý của bạn để không bao giờ bị lúng túng hay lỡ lời cảm tính khi phải thực hiện buổi trao đổi chấm dứt hợp tác.",
      questions: [
        q(
          "Trong buổi gặp thông báo chấm dứt hợp tác sau khi nhân sự không vượt qua PIP, QLKV nên mở lời như thế nào trong 2 phút đầu?",
          [
          "Đi thẳng vào quyết định một cách điềm tĩnh, rõ ràng, dựa trên kết quả PIP đã rà soát cùng nhau.",
          "Hỏi thăm chuyện gia đình, con cái 10 phút cho không khí nhẹ nhàng rồi mới nói.",
          "Nhắn tin thông báo trước qua Zalo rồi mới gọi điện.",
          "Kể lại toàn bộ lỗi sai của nhân sự trong suốt 1 năm qua."
          ],
          0,
          "Vòng vo xã giao trước khi báo tin chấm dứt hợp tác khiến nhân sự cảm thấy bị lừa dối và căng thẳng hơn. Đi thẳng vào quyết định rõ ràng, điềm tĩnh là cách chuyên nghiệp nhất."
        ),
        q(
          "Khi nhân sự bật khóc hoặc lớn tiếng tranh cãi rằng 'Do địa bàn huyện em quá nghèo chứ không phải em kém', phản ứng bản lĩnh nhất của QLKV là gì?",
          [
          "Mở lại bảng Excel cãi tay đôi từng hợp đồng để chứng minh mình đúng.",
          "Mủi lòng rút lại quyết định và cho gia hạn thêm 30 ngày nữa ngay tại chỗ.",
          "Giữ giọng điềm tĩnh, công nhận cảm xúc của họ ('Anh hiểu em rất thất vọng'), không tranh cãi lại quá khứ và nhẹ nhàng đưa cuộc trao đổi về phần quyền lợi & bàn giao.",
          "Đứng dậy bỏ ra ngoài để HR tự xử lý."
          ],
          2,
          "Công nhận cảm xúc giúp hạ nhiệt, nhưng tuyệt đối không sa đà tranh cãi đúng-sai hay thay đổi quyết định đã chốt kỹ trước đó."
        ),
        q(
          "Tại sao câu nói 'Anh quý em lắm nhưng trên Vùng/HR ép anh phải cho em nghỉ' lại cực kỳ tai hại?",
          [
          "Vì làm mất thời gian cuộc họp.",
          "Vì vừa thiếu trung thực, vừa phá hủy uy tín lãnh đạo của chính QLKV và gây kích động oán hận hướng về công ty/HR.",
          "Vì HR sẽ không đồng ý trả lương tháng cuối.",
          "Không tai hại, câu này giúp QLKV giữ được tình cảm với nhân viên cũ."
          ],
          1,
          "QLKV phải chịu trách nhiệm cho quyết định quản trị của mình. Đổ lỗi cho cấp trên biến bạn thành người quản lý yếu kém và kích thích mâu thuẫn không đáng có."
        ),
        q(
          "Sau khi hoàn tất buổi trao đổi cho nghỉ việc với TPGD, QLKV nên truyền thông với nhân viên tại PGD đó và 13 PGD còn lại như thế nào?",
          [
          "Im lặng hoàn toàn, để mọi người tự đồn đoán.",
          "Thông báo ngắn gọn, tôn trọng quyền riêng tư của người rời đi, đồng thời nêu rõ người tạm thời tiếp nhận điều hành để ổn định tâm lý đội ngũ.",
          "Kể chi tiết toàn bộ các lỗi yếu kém của TPGD cũ trên nhóm Zalo chung để răn đe.",
          "Họp bỏ phiếu xem các nhân viên khác có đồng ý với quyết định không."
          ],
          1,
          "Cách bạn đối xử với người ra đi chính là thông điệp mạnh nhất gửi tới những người ở lại về văn hóa và sự tử tế của tổ chức."
        ),
        q(
          "Vai trò quan trọng nhất của việc có đại diện HR cùng tham dự buổi thông báo chấm dứt hợp tác là gì?",
          [
          "Để HR đóng vai 'người xấu' nói thay QLKV.",
          "Để đảm bảo tính khách quan (người làm chứng), giải thích chính xác các quyền lợi lương/BHXH/thủ tục theo Luật Lao động và giảm rủi ro tranh chấp.",
          "Để ép nhân viên phải ký đơn ngay trong 5 phút.",
          "Chỉ mang tính thủ tục hình thức."
          ],
          1,
          "QLKV trực tiếp truyền đạt quyết định công việc, còn HR đảm bảo tính chuẩn xác về pháp lý, quyền lợi và chứng kiến khách quan quá trình trao đổi."
        )
      ]
    },
    {
      day: 14,
      module: "DISC",
      moduleName: "Chuyên đề 3: Kỷ luật, PIP, Offboarding & Kế cận",
      title: "Quy trình Offboarding an toàn: Khóa quyền dữ liệu, bàn giao hồ sơ nóng & chặn nổ RFW",
      summary: "Trong ngành tài chính cầm cố/cho vay, giai đoạn bàn giao nghỉ việc là 'khoảng trống tử thần' dễ xảy ra thất thoát tài sản đảm bảo, rò rỉ tệp khách hàng sang đối thủ và bùng nổ nợ quá hạn DPD0/RFW do đứt gãy chăm sóc. QLKV phải kiểm soát Offboarding bằng Checklist 3 lớp chặt chẽ.",
      deepDive: [
        "**Lớp 1 — An ninh Dữ liệu & Tài sản (Khóa đúng thời điểm):**\n- Phối hợp IT/Vận hành thu hồi quyền truy cập CRM, hệ thống duyệt giải ngân, xuất danh sách khách hàng và nhóm Zalo nội bộ/nhóm khách hàng ngay tại thời điểm chốt dừng công việc (đặc biệt với trường hợp nghỉ do vi phạm liêm chính phải thu hồi ngay lập tức trong giờ làm việc).\n- Kiểm kê 100% tài sản vật lý tại PGD: chìa khóa kho bãi/két sắt (đổi mã két sắt ngay!), chứng từ gốc (đăng ký xe/cavet), hợp đồng chưa đóng dấu, tiền mặt tồn quỹ và thiết bị công ty. Bắt buộc lập Biên bản kiểm kê có chữ ký 3 bên: Người bàn giao — Người nhận — QLKV/Kiểm soát.",
        "**Lớp 2 — Bàn giao 'Danh mục Nóng' (Hot Portfolio Handover):** Không bàn giao kiểu chung chung 'trao lại file Excel 300 hợp đồng'. QLKV yêu cầu tách riêng **Danh sách Đỏ** gồm: (1) Toàn bộ khách hàng đang quá hạn DPD1–30 và khách đến kỳ đóng tiền trong 15 ngày tới; (2) Các hồ sơ giải ngân trong 30 ngày gần nhất (nguy cơ FPD cao nhất); (3) Các khách hàng có thỏa thuận đặc biệt hoặc đang khiếu nại. Người nhận bàn giao phải gọi xác nhận thực tế (Verification Call) tối thiểu 20% khách trong Danh sách Đỏ trước khi ký chốt bàn giao.",
        "**Lớp 3 — Hậu kiểm 30 ngày sau nghỉ việc (Post-Exit Audit):** Rất nhiều sai phạm ẩn (hồ sơ đứng tên hộ, khách báo đã đưa tiền mặt cho nhân viên cũ) chỉ lộ ra ở kỳ đóng tiền kế tiếp. QLKV thiết lập mốc rà soát bắt buộc vào ngày thứ 15 và ngày thứ 30 sau khi nhân sự cũ nghỉ để kiểm tra tỷ lệ FPD/DPD0 của rổ hồ sơ họ để lại, kịp thời xử lý trước khi nợ nhảy nhóm nặng."
      ],
      realCase: "Một CVKD tại PGD huyện V xin nghỉ việc gấp. Do TPGD chủ quan chỉ ký nhận bàn giao qua loa trên giấy mà không kiểm kê chứng từ gốc và không gọi xác minh danh sách khách sắp đến hạn, 20 ngày sau có 4 khách hàng khiếu nại rằng họ đã chuyển khoản tiền đóng kỳ vào số tài khoản cá nhân của CVKD cũ (tổng 18 triệu), đồng thời 1 bộ hồ sơ gốc bị thiếu chữ ký. Từ sự cố này, QLKV ban hành bắt buộc Checklist Offboarding 3 lớp cho toàn bộ 14 PGD: đổi mã két, gọi xác minh Danh sách Đỏ và hậu kiểm ngày thứ 15/30 — chấm dứt hoàn toàn sự cố sau bàn giao.",
      keyTakeaways: [
        "Offboarding ngành tài chính không chỉ là trả thẻ nhân viên — mà là bảo vệ két sắt, chứng từ gốc, dữ liệu khách hàng và chất lượng danh mục nợ.",
        "Bắt buộc tách riêng 'Danh sách Đỏ' (khách sắp đến kỳ, khách quá hạn sớm, hồ sơ mới 30 ngày) và gọi xác minh thực tế trước khi ký bàn giao.",
        "Luôn đặt lịch hậu kiểm ngày thứ 15 và 30 sau khi nhân sự nghỉ để phát hiện sớm rủi ro FPD hoặc thu tiền ngoài luồng."
      ],
      action: "Tạo Checklist Offboarding 1 trang gồm 3 mục (An ninh & Két sắt / Bàn giao Danh sách Đỏ / Hậu kiểm 15–30 ngày) và gửi phổ biến cho cả 14 TPGD để áp dụng bắt buộc cho mọi trường hợp nghỉ việc hoặc luân chuyển sắp tới.",
      questions: [
        q(
          "Trong quy trình Offboarding một TPGD nghỉ việc, hành động an ninh tài sản nào dưới đây tuyệt đối không được bỏ sót?",
          [
          "Chỉ cần thu lại chìa khóa cửa cuốn là đủ.",
          "Chỉ cần kiểm tra xác suất 5 bộ hồ sơ gốc cho nhanh.",
          "Để TPGD cũ giữ quyền truy cập CRM thêm 2 tuần để hỗ trợ từ xa khi cần.",
          "Kiểm kê 100% chứng từ gốc (đăng ký xe), tồn quỹ tiền mặt, lập biên bản 3 bên, thu hồi quyền hệ thống và ĐỔI MÃ KÉT SẮT ngay lập tức."
          ],
          3,
          "Chứng từ gốc tài sản, tiền mặt và quyền dữ liệu là tài sản sống còn của PGD. Đổi mã két sắt và kiểm kê 100% là yêu cầu bắt buộc."
        ),
        q(
          "Tại sao khi bàn giao danh mục khách hàng, QLKV bắt buộc phải tách riêng 'Danh sách Đỏ' thay vì bàn giao chung một file tổng?",
          [
          "Để trang trí báo cáo cho đẹp mắt.",
          "Vì phần mềm chỉ cho xuất từng danh sách nhỏ.",
          "Để người mới chỉ cần chăm nhóm đó và bỏ qua các khách còn lại.",
          "Vì khách đang quá hạn sớm, sắp đến kỳ trong 15 ngày và hồ sơ mới giải ngân 30 ngày là nhóm có nguy cơ nổ DPD0/FPD và phát sinh khiếu nại cao nhất nếu bị đứt gãy chăm sóc."
          ],
          3,
          "Tập trung nguồn lực xác minh và tiếp quản ngay nhóm rủi ro cao nhất giúp chặn đứng làn sóng nổ nợ dây chuyền sau khi đổi nhân sự."
        ),
        q(
          "Việc yêu cầu người nhận bàn giao gọi xác minh thực tế (Verification Call) ít nhất 20% khách trong Danh sách Đỏ trước khi ký chốt nhằm mục đích gì?",
          [
          "Để làm khó người nghỉ việc không cho họ lấy lương.",
          "Để bán thêm khoản vay mới cho khách ngay trong ngày bàn giao.",
          "Để giới thiệu người quản lý mới và phát hiện sớm các bất thường (như khách đã đưa tiền riêng cho nhân sự cũ, hồ sơ đứng tên hộ hoặc khách có dấu hiệu bỏ trốn).",
          "Để giảm thời gian kiểm kê chứng từ gốc."
          ],
          2,
          "Gọi xác minh trực tiếp vừa tạo sự chuyển tiếp chuyên nghiệp với khách hàng, vừa là chốt chặn phát hiện gian lận ẩn trước khi nhân sự cũ rời khỏi hệ thống."
        ),
        q(
          "Tại sao vẫn cần thực hiện 'Hậu kiểm ngày thứ 15 và 30' sau khi nhân sự cũ đã nghỉ việc?",
          [
          "Vì các sai phạm ẩn như làm hồ sơ ẩu ăn thưởng tháng cuối hoặc thu tiền ngoài của khách thường chỉ bộc lộ rõ ở kỳ thu nợ đầu tiên sau khi họ nghỉ.",
          "Để tìm lý do nói xấu nhân sự cũ với đội ngũ mới.",
          "Để kiểm tra xem nhân sự cũ đã tìm được việc mới chưa.",
          "Không cần thiết vì đã ký biên bản bàn giao xong rồi."
          ],
          0,
          "Chu kỳ đóng tiền tín dụng là hàng tháng; hậu kiểm ngày 15 và 30 giúp QLKV bắt kịp độ trễ của rủi ro FPD và khoanh vùng xử lý sớm."
        ),
        q(
          "Với trường hợp nhân sự bị chấm dứt hợp tác do vi phạm ranh đỏ liêm chính (gian lận hồ sơ/dòng tiền), thời điểm khóa quyền truy cập hệ thống CRM và nhóm Zalo nội bộ phải là lúc nào?",
          [
          "Sau khi họ làm việc thêm 15 ngày bàn giao.",
          "Ngay lập tức tại thời điểm thông báo đình chỉ/chấm dứt công việc để ngăn chặn hành vi xóa dấu vết hoặc đánh cắp dữ liệu khách hàng.",
          "Cuối tháng khi bộ phận IT tổng hợp danh sách nghỉ việc.",
          "Để nhân sự tự giác thoát nhóm Zalo."
          ],
          1,
          "Với vi phạm liêm chính, chậm trễ khóa quyền dù chỉ 1 giờ cũng tạo nguy cơ tiêu hủy bằng chứng, phá hoại dữ liệu hoặc lôi kéo khách hàng."
        )
      ]
    },
    {
      day: 15,
      module: "DISC",
      moduleName: "Chuyên đề 3: Kỷ luật, PIP, Offboarding & Kế cận",
      title: "Đào tạo 'Phó tướng' & Bản đồ Kế cận (Succession Bench) 90 ngày cho 14 PGD",
      summary: "Thước đo đỉnh cao của một QLKV không phải là bạn bận rộn chữa cháy giỏi đến đâu, mà là nếu ngày mai 2 TPGD bất ngờ nghỉ việc hoặc bạn được thăng chức lên Quản lý Vùng, hệ thống 14 PGD vẫn chạy mượt mà nhờ có sẵn đội ngũ Phó tướng kế cận.",
      deepDive: [
        "**Xây dựng Bản đồ Kế cận 3 tầng (Succession Bench) cho 14 PGD:** Với mỗi trong 14 PGD, QLKV phải điền rõ 2 tên dự phòng trên 1 bảng theo dõi:\n- *Sẵn sàng ngay (Ready Now — 0–30 ngày):* CVKD xuất sắc (Senior) đã nắm quy trình vận hành hoặc TPGD cụm lân cận có thể kiêm nhiệm tức thì.\n- *Sẵn sàng sau 90 ngày (Ready in 90 Days):* 3–4 ứng viên nội bộ tiềm năng nhất toàn khu vực đang được đào tạo chuyên biệt để lên TPGD.\nMục tiêu an toàn của khu vực 14 PGD: luôn có ít nhất **3–4 'Phó tướng' (TPGD nguồn)** sẵn sàng bổ nhiệm bất cứ lúc nào.",
        "**Lộ trình 90 ngày rèn 'Phó tướng' (không đào tạo lý thuyết suông):**\n- *Tháng 1 (Vận hành & Kỷ luật):* Cho Phó tướng đứng chủ trì họp đầu ngày 2 lần/tuần, trực tiếp rà soát bảng phễu 5 bước và danh sách nhắc nợ DPD0 của PGD dưới sự giám sát của TPGD/QLKV.\n- *Tháng 2 (Con người & Giải quyết vấn đề):* Giao Phó tướng làm người kèm cặp (Buddy) cho 1 CVKD mới và trực tiếp xử lý 2–3 tình huống khách hàng khó/khiếu nại nhẹ.\n- *Tháng 3 (Thử lửa thực chiến — Acting Manager):* Khi TPGD nghỉ phép 3–5 ngày hoặc có PGD khuyết quản lý tạm thời, giao Phó tướng toàn quyền điều hành ngắn hạn (có QLKV hỗ trợ từ xa) rồi chấm điểm đánh giá năng lực thực tế trước khi đề xuất bổ nhiệm chính thức.",
        "**Tư duy 'Tự thay thế chính mình' (Replace Yourself):** Đừng giữ khư khư mọi mối quan hệ và quyền quyết định vì sợ nhân viên giỏi hơn mình. Chỉ khi bạn đào tạo được 1–2 TPGD nòng cốt có khả năng điều phối cụm 4–5 PGD thay bạn những lúc cần thiết, bạn mới thực sự giải phóng thời gian khỏi việc sự vụ để tư duy chiến lược — và mở cánh cửa thăng tiến lên cấp Quản lý Vùng cho chính bạn."
      ],
      realCase: "Khu vực 5.6 từng rơi vào cảnh khủng hoảng mỗi khi có TPGD nghỉ đột ngột vì phải điều QLKV xuống ngồi trực quầy 2 tuần, làm bỏ bê 13 PGD còn lại. Sau khi thiết lập nhóm '4 Phó tướng nguồn' từ các CVKD Ô 1 và cho họ trải qua lộ trình thử lửa 90 ngày (chủ trì họp sáng, kèm nhân sự mới, điều hành thay khi TPGD nghỉ phép), khi 2 PGD phát sinh biến động nhân sự cuối năm, QLKV đã bổ nhiệm nội bộ ngay trong 48 giờ. Cả 2 PGD mới đều giữ vững trên 95% GNN và DPD0 ổn định ngay tháng đầu tiên.",
      keyTakeaways: [
        "Khu vực 14 PGD chỉ thực sự an toàn khi luôn duy trì tối thiểu 3–4 Phó tướng nguồn sẵn sàng tiếp quản.",
        "Đào tạo Phó tướng bằng lộ trình 90 ngày thử lửa thực chiến (Vận hành -> Kèm người -> Điều hành thay) thay vì chỉ cho đi học lớp lý thuyết.",
        "Không có người kế cận nghĩa là bạn tự khóa chặt mình ở vị trí hiện tại — xây đội ngũ kế cận chính là cách tốt nhất để nâng tầm sự nghiệp của QLKV."
      ],
      action: "Hoàn thiện 'Bản đồ Kế cận 14 PGD' ngay hôm nay: chọn đích danh 3–4 CVKD Ô 1 tiềm năng nhất khu vực làm Phó tướng nguồn, gọi điện chia sẻ định hướng phát triển 90 ngày và giao ngay nhiệm vụ Tháng 1 (chủ trì họp đầu ngày & rà soát phễu) cho từng người.",
      questions: [
        q(
          "Số lượng 'Phó tướng nguồn' (TPGD dự bị sẵn sàng bổ nhiệm) tối thiểu nên duy trì thường trực cho một khu vực 14 PGD để chống sốc biến động nhân sự là bao nhiêu?",
          [
          "Không cần ai, khi nào có TPGD nghỉ mới tuyển từ bên ngoài.",
          "Chỉ cần 1 người dự phòng cho cả 14 PGD.",
          "Duy trì thường trực 3–4 Phó tướng nguồn phân bổ theo các cụm địa bàn, sẵn sàng tiếp quản trong 0–90 ngày.",
          "Bắt buộc cả 14 PGD mỗi phòng phải có 2 TPGD song song."
          ],
          2,
          "Với quy mô 14 PGD phân tán địa lý, lực lượng 3–4 Phó tướng nguồn đảm bảo phủ đều các cụm và ứng phó kịp thời khi có biến động đột ngột hoặc mở rộng điểm bán."
        ),
        q(
          "Trong lộ trình 90 ngày rèn Phó tướng, bài kiểm tra 'Thử lửa thực chiến' (Tháng 3) có giá trị nhất là gì?",
          [
          "Cho làm bài thi trắc nghiệm lý thuyết 100 câu trên giấy.",
          "Giao quyền điều hành tạm thời (Acting Manager) 3–5 ngày khi TPGD nghỉ phép hoặc PGD khuyết quản lý, sau đó đánh giá trực tiếp trên kết quả vận hành thực tế.",
          "Chỉ cho ngồi nghe họp khu vực và ghi biên bản.",
          "Yêu cầu tự bán doanh số cá nhân cao gấp đôi."
          ],
          1,
          "Giỏi bán hàng cá nhân không tự động đồng nghĩa giỏi làm quản lý. Cho điều hành thay ngắn hạn bộc lộ rõ nhất năng lực phân việc, giữ kỷ luật và xử lý tình huống."
        ),
        q(
          "Sai lầm phổ biến nhất khi chọn CVKD đưa vào danh sách quy hoạch Phó tướng (TPGD nguồn) là gì?",
          [
          "Chỉ chọn người bán hàng cá nhân cao nhất mà bỏ qua yếu tố liêm chính, kỷ luật và khả năng dẫn dắt người khác.",
          "Chọn người thuộc Ô 1 (Hiệu suất cao × Liêm chính/Kỷ luật cao) và có tinh thần hỗ trợ đồng đội.",
          "Đánh giá qua lộ trình thử thách 90 ngày trước khi bổ nhiệm chính thức.",
          "Tham khảo thêm nhận xét của TPGD hiện tại và dữ liệu RFW của họ."
          ],
          0,
          "Thăng chức một 'ngôi sao bán hàng ích kỷ' hoặc thiếu kỷ luật lên làm TPGD thường làm mất đi một nhân viên bán hàng giỏi và tạo ra một quản lý yếu kém."
        ),
        q(
          "Nhiệm vụ nào phù hợp nhất để giao cho Phó tướng nguồn ngay trong Tháng 1 của lộ trình 90 ngày?",
          [
          "Chủ trì họp đầu ngày 2 lần/tuần, rà soát bảng phễu 5 bước và theo dõi danh sách nhắc nợ DPD0 dưới sự giám sát của TPGD/QLKV.",
          "Toàn quyền ký duyệt sa thải nhân viên trong phòng.",
          "Tự đi đàm phán thuê mặt bằng mới cho công ty.",
          "Chỉ làm công việc cá nhân như cũ, đợi ngày bổ nhiệm mới học quản lý."
          ],
          0,
          "Bắt đầu từ nhịp vận hành cốt lõi (họp đầu ngày, phễu chuyển đổi, kiểm soát DPD0) trong phạm vi có giám sát giúp Phó tướng làm quen tư duy quản trị mà không gây rủi ro."
        ),
        q(
          "Tư duy 'Tự thay thế chính mình' (Replace Yourself) mang lại lợi ích trực tiếp nhất nào cho chính QLKV?",
          [
          "Giải phóng QLKV khỏi việc chữa cháy sự vụ hàng ngày, giúp hệ thống 14 PGD vận hành ổn định và mở ra cơ hội thăng tiến lên cấp Quản lý Vùng.",
          "Khiến QLKV bị mất việc vì nhân viên làm thay hết.",
          "Cho phép QLKV không cần kiểm tra số liệu khu vực nữa.",
          "Giúp giảm quỹ lương của cả khu vực."
          ],
          0,
          "Cấp trên chỉ có thể đề bạt bạn lên vị trí cao hơn khi khu vực bạn đang quản lý có đội ngũ kế cận đủ mạnh để không sụp đổ khi bạn rời đi."
        )
      ]
    }
  ];

  window.COURSES.push({
    id: "hr-coaching-15",
    icon: "👥",
    accent: "#10b981",
    accentSoft: "rgba(16, 185, 129, 0.14)",
    badge: "15 Ngày • Quản trị Đội ngũ",
    title: "Quản Lý Nhân Sự & Coaching Thực Chiến",
    subtitle: "Tuyển đúng người, chấm Liêm chính, Coach 14 TPGD từ xa & xây đội ngũ kế cận",
    modules: [
      { id: "HIRE", label: "Chuyên đề 1: Tuyển dụng & Liêm chính (1–5)", short: "Tuyển & Liêm chính" },
      { id: "COACH", label: "Chuyên đề 2: Coaching & Giữ người (6–10)", short: "Coaching" },
      { id: "DISC", label: "Chuyên đề 3: Kỷ luật, PIP & Kế cận (11–15)", short: "Kỷ luật & Kế cận" }
    ],
    lessons: lessons
  });
})();
