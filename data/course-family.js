window.COURSES = window.COURSES || [];
(function() {
  function q(text, opts, ans, explain) {
    return { text, opts, ans, explain };
  }

  const lessons = [
    {
      day: 1,
      module: "DAD",
      moduleName: "Chuyên đề 1: Hiện diện Thật của Người cha Bận rộn",
      title: "Cai \"Hiện diện giả\" (Technoference): 30 phút cất điện thoại không để chế độ chờ",
      summary: "Ở cạnh con cả buổi tối nhưng mắt vẫn liếc Zalo 14 PGD không phải là \"ở bên con\" — tâm lý học gọi đó là Technoference (nhiễu công nghệ). Chỉ cần 30 phút mỗi ngày cất điện thoại hẳn sang phòng khác, bạn sẽ tạo ra cảm giác an toàn và được ưu tiên mà 3 tiếng ngồi chung phòng kiểu \"hiện diện giả\" không bao giờ có được.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tiến sĩ Brandon McDaniel (Đại học Illinois) đặt tên hiện tượng điện thoại cắt ngang tương tác gia đình là *Technoference*. Nghiên cứu cho thấy ngay cả khi điện thoại chỉ đặt úp trên bàn ăn (không rung, không mở), não người lớn vẫn duy trì trạng thái \"chờ tín hiệu\" (continuous partial attention), còn trẻ nhỏ phản ứng bằng cách quấy hơn hoặc thu mình lại vì cảm nhận mình đang thua một khối kính phát sáng.",
        "**Cái bẫy hay gặp của bố bận rộn:** Quản lý 14 PGD tạo ra phản xạ \"trực chiến\" — sợ bỏ lỡ một tin nhắn duyệt hồ sơ hay báo cáo sự cố. Bạn tự nhủ \"chỉ xem 10 giây thôi\", nhưng 10 giây đó biến thành 7 phút trả lời Zalo, cắt đứt mạch kể chuyện của con và gửi đi thông điệp ngầm: \"Việc ở ngoài kia luôn quan trọng hơn con.\"",
        "**Cách thực hành nhẹ nhàng:** Thiết lập \"Khung giờ 30 phút Vàng\" (ví dụ 19h30–20h00 sau bữa tối). Nhắn trước cho nhóm quản lý quy ước: khung giờ này chỉ gọi thẳng nếu thực sự khẩn cấp, còn tin nhắn sẽ xử lý sau 20h30. Cắm sạc điện thoại ở phòng khác hoặc bỏ vào hộp sạc chung của cả nhà — không đặt trong túi quần, không đặt trên bàn."
      ],
      realCase: "Anh Thái ngồi chơi lắp Lego cùng con ở phòng khách. Cứ 5 phút Zalo nhóm PGD lại nháy sáng, anh cầm lên liếc rồi đáp \"Ừ, đẹp lắm con\" trong khi mắt vẫn dán vào màn hình. Đến lần thứ ba, con lẳng lặng đẩy hộp Lego ra xa và bảo: \"Thôi bố làm việc đi, con tự chơi một mình.\"",
      sayInstead: [
        {
          avoid: "Bố đang nghe con nói đây, con cứ kể tiếp đi! (tay vẫn lướt Zalo)",
          say: "Cho bố đúng 2 phút nhắn nốt việc này, rồi bố cất điện thoại lên kệ và nghe con kể trọn vẹn nhé."
        },
        {
          avoid: "Bố phải xem điện thoại để đi làm kiếm tiền nuôi cả nhà chứ!",
          say: "Công việc của bố hay có tin nhắn, nên từ 19h30 đến 20h bố cất máy hẳn để làm \"giờ chỉ của bố con mình\"."
        }
      ],
      ageGuide: {
        under6: "Trẻ nhỏ đọc kết nối hoàn toàn qua ánh mắt và cử chỉ. Hãy ngồi ngang tầm mắt con, để điện thoại ngoài tầm nhìn của cả hai trong 20–30 phút chơi tự do.",
        age6to11: "Đặt một chiếc \"hộp ngủ cho điện thoại\" ở phòng khách và mời con cùng làm trọng tài: ai chạm điện thoại trong 30 phút vàng sẽ phải kể một câu chuyện cười hoặc rửa thêm một cái bát.",
        age12plus: "Trẻ tuổi teen rất nhạy với sự thiếu chân thành. Nếu bạn yêu cầu con bỏ điện thoại khi ăn cơm hay nói chuyện, chính bạn phải là người đặt máy ra ngoài trước."
      },
      keyTakeaways: [
        "30 phút hiện diện 100% có giá trị gắn kết cao gấp nhiều lần 3 tiếng ngồi cùng phòng nhưng mắt dán vào Zalo.",
        "Đặt điện thoại ở phòng khác — chỉ cần máy còn trong tầm mắt, não bạn vẫn ở chế độ chờ công việc.",
        "Nếu có việc thật sự khẩn, hãy xin phép con minh bạch và hẹn mốc quay lại thay vì vừa nghe vừa lướt."
      ],
      action: "Tối nay, chọn đúng 30 phút sau bữa cơm: tắt chuông thông báo Zalo, cắm điện thoại ở phòng khác, và toàn tâm chơi hoặc trò chuyện với con (hoặc vợ) mà không kiểm tra màn hình một lần nào.",
      questions: [
        q("Con đang hào hứng khoe bức tranh mới vẽ thì tin nhắn báo cáo ngày từ một PGD hiện lên. Cách xử lý nào bảo vệ kết nối tốt nhất?", [
          "Đặt úp điện thoại lại, nhìn thẳng vào mắt con 2–3 phút hỏi chi tiết bức tranh, rồi mới xử lý tin nhắn sau",
          "Vừa nhìn điện thoại vừa khen \"Đẹp lắm con, vẽ tiếp đi\"",
          "Bảo con \"Ra chỗ mẹ khoe đi, bố đang bận việc công ty\"",
          "Trả lời tin nhắn trước cho xong, 15 phút sau quay lại hỏi con vẽ gì"
        ], 0, "Chỉ cần 2–3 phút hiện diện trọn vẹn đúng lúc con cần, con cảm thấy mình được ưu tiên. Tin nhắn báo cáo thường có thể đợi vài phút, nhưng khoảnh khắc con muốn chia sẻ thì trôi qua rất nhanh."),
        q("Vì sao các nhà nghiên cứu khuyên nên để điện thoại ở phòng khác thay vì chỉ để chế độ im lặng trên bàn ăn?", [
          "Để tránh sóng điện từ ảnh hưởng thức ăn",
          "Để con không lấy điện thoại chơi game",
          "Vì chỉ cần thấy điện thoại trong tầm mắt, não vẫn bị chia một phần chú ý vào trạng thái \"chờ tin nhắn\"",
          "Để tiết kiệm pin buổi tối"
        ], 2, "Nghiên cứu về \"Brain Drain\" và Technoference chứng minh sự hiện diện vật lý của điện thoại đã đủ làm giảm độ sâu của cuộc trò chuyện và khả năng lắng nghe đồng cảm."),
        q("Vào khung giờ 30 phút vàng cùng con, bỗng có một sự cố vận hành thực sự khẩn cấp cần bạn gọi điện xử lý 5 phút. Bạn nên nói với con thế nào?", [
          "Lẳng lặng đứng dậy đi ra ban công nghe máy cho đỡ ồn",
          "Nói rõ với con: \"Bố có cuộc gọi gấp 5 phút, xong bố quay lại chơi tiếp ván này và bù thêm 5 phút cho con\"",
          "Cáu gắt với đầu dây bên kia trước mặt con để con thấy bố áp lực",
          "Hủy luôn buổi chơi hôm đó vì đã mất hứng"
        ], 1, "Sự minh bạch và giữ lời (bù giờ) dạy con hai điều: công việc bố có lúc khẩn cấp thật, nhưng lời hứa với con vẫn luôn được tôn trọng."),
        q("Dấu hiệu nào cho thấy gia đình đang bị ảnh hưởng bởi \"Hiện diện giả\" (Technoference)?", [
          "Cả nhà cùng xem một bộ phim trên TV rồi bàn luận",
          "Bạn tra cứu bản đồ khi cả nhà đi chơi cuối tuần",
          "Bạn dùng điện thoại chụp ảnh kỷ niệm cho con",
          "Con phải gọi \"Bố ơi\" 3–4 lần bạn mới ngẩng lên, hoặc con ngày càng ít chủ động kể chuyện với bạn"
        ], 3, "Khi trẻ phải lặp đi lặp lại lời gọi hoặc dần ngừng tìm đến bố, đó là tín hiệu rõ nhất rằng bức tường màn hình đang làm mòn sợi dây gắn kết."),
        q("Để không bị áp lực \"sợ lỡ việc 14 PGD\" trong 30 phút cất điện thoại, bước chuẩn bị khôn ngoan nhất là gì?", [
          "Thống nhất trước với đội ngũ: từ 19h30–20h00 mình không check Zalo, việc thực sự khẩn hãy gọi điện trực tiếp",
          "Tắt nguồn điện thoại từ 18h đến sáng hôm sau không báo ai",
          "Giao hết việc cho vợ trả lời hộ",
          "Đeo đồng hồ thông minh để đọc lén tin nhắn khi chơi với con"
        ], 0, "Ranh giới rõ ràng với đội ngũ vừa giúp bạn yên tâm trọn vẹn bên gia đình, vừa rèn cho nhân sự khả năng phân biệt việc khẩn và việc có thể đợi.")
      ]
    },
    {
      day: 2,
      module: "DAD",
      moduleName: "Chuyên đề 1: Hiện diện Thật của Người cha Bận rộn",
      title: "Nghi thức 5 phút chuyển pha: Tháo vai QLKV trước khi bước qua cửa nhà",
      summary: "Một ngày đi tuyến 3–4 PGD, họp số căng thẳng và chạy KPI khiến hệ thần kinh của bạn vẫn còn ở chế độ \"chiến đấu\" khi về tới cửa. Nếu không có nghi thức chuyển pha 5 phút, bạn sẽ vô tình mang giọng điệu sếp và cơn bực dọc ngoài đường đổ lên vợ con ngay câu chào đầu tiên.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tâm lý học gọi hiện tượng cảm xúc công việc tràn sang đời sống gia đình là *Emotional Spillover* (tràn cảm xúc). Sau 10 tiếng dùng vỏ não trước trán để ra quyết định và chịu áp lực, lượng cortisol vẫn còn cao; một tiếng khóc của con hay đôi dép để bừa ở cửa rất dễ kích hoạt phản ứng bùng nổ không tương xứng.",
        "**Cái bẫy hay gặp của bố bận rộn:** Nhiều người cha bước vào nhà là lao ngay vào \"kiểm tra hiện trường\": nhà sao bừa thế, con ăn chưa, sao chưa đi tắm... Với giọng sắc lạnh của phòng họp, bạn khiến cả nhà co rúm lại thay vì vui mừng khi thấy bố về.",
        "**Cách thực hành nhẹ nhàng:** Tạo một \"Trạm chuyển pha 5 phút\" (Transition Ritual) cố định trước khi mở cửa: ngồi yên trong xe 5 phút (hoặc đứng ngoài hiên), tắt nhạc/podcast công việc, hít sâu 4 nhịp – thở ra 6 nhịp để hạ nhịp tim, gửi nốt tin nhắn cuối cùng, rồi tự nhủ một câu chuyển vai: \"Ngoài cửa là QLKV 5.6; bước qua ngưỡng cửa này, mình là chồng và là bố.\""
      ],
      realCase: "Sau buổi chiều họp căng vì 2 PGD tụt tiến độ và tắc đường về nhà lúc 19h15, anh Thái mở cửa thấy đồ chơi bày đầy sàn, con đang mếu vì không tìm thấy siêu nhân. Anh lập tức gắt: \"Nhà cửa gì mà như bãi chiến trường thế này!\" — không khí cả bữa tối hôm đó nặng nề hẳn đi.",
      sayInstead: [
        {
          avoid: "Đi làm mệt muốn chết mà về nhà nhìn cảnh bừa bộn này phát điên lên được!",
          say: "Bố mới về, hôm nay đầu bố hơi căng một chút. Cho bố 5 phút thay đồ rửa mặt rồi bố ra chơi với con nhé!"
        },
        {
          avoid: "Sao giờ này chưa tắm, chưa dọn đồ chơi? Làm cái gì cũng phải nhắc!",
          say: "Chào hai mẹ con! Hôm nay ở nhà có chuyện gì vui không? Mình dọn nhanh góc này rồi ăn cơm nhé."
        }
      ],
      ageGuide: {
        under6: "Trẻ nhỏ đón bố rất háo hức ngay ở cửa. Hãy dành 60 giây đầu tiên cúi xuống ôm con một cái thật chặt trước khi nói bất kỳ chuyện gì khác.",
        age6to11: "Nếu bạn quá mệt, hãy nói thật với con như một người bạn: \"Pin của bố hôm nay còn 15%, cho bố sạc 10 phút tắm nước ấm rồi bố chơi cờ với con nhé.\"",
        age12plus: "Trẻ lớn rất dễ cảm thấy bị soi mói nếu câu đầu tiên bố nói khi về nhà là câu hỏi kiểm tra bài vở. Hãy bắt đầu bằng một câu hỏi nhẹ nhàng không liên quan đến điểm số."
      },
      keyTakeaways: [
        "5 phút ngồi yên trong xe để \"tháo vai sếp\" rẻ hơn rất nhiều so với 2 tiếng sửa chữa bầu không khí nặng nề trong nhà.",
        "60 giây đầu tiên khi bước qua cửa quyết định nhiệt độ cảm xúc của cả buổi tối.",
        "Xin vợ con 10 phút \"sạc pin\" khi quá kiệt sức là hành động văn minh, không phải ích kỷ."
      ],
      action: "Chiều tối nay, trước khi mở cửa nhà, hãy dừng đúng 5 phút trong xe (hoặc ngoài cửa): thở chậm 5 nhịp, cất hết chuyện 14 PGD vào sổ ghi chú ngày mai, và bước vào nhà với một cái ôm cho vợ con trước khi nhận xét bất cứ điều gì.",
      questions: [
        q("Bạn vừa trải qua một ngày cực kỳ căng thẳng ngoài tuyến, về đến trước cổng nhà lúc 19h00 và cảm thấy đầu óc nóng bừng. Việc nên làm nhất lúc này là gì?", [
          "Mở cửa vào nhà ngay cho kịp giờ ăn, cố nén bực dọc trong lòng",
          "Đi nhậu với bạn đến khuya mới về để đỡ cáu với vợ con",
          "Gọi điện cho vợ phàn nàn về nhân viên ngay khi đang dắt xe vào nhà",
          "Ngồi lại trong xe 5 phút, hít thở sâu để hạ nhịp tim, chủ động chuyển vai từ QLKV sang người chồng/người cha rồi mới vào"
        ], 3, "5 phút chuyển pha giúp hệ thần kinh rời khỏi chế độ chiến đấu, chặn đứng hiện tượng tràn cảm xúc tiêu cực vào bữa cơm gia đình."),
        q("Bước vào nhà thấy phòng khách bừa bộn đồ chơi và vợ cũng đang mệt mỏi trong bếp. Phản ứng nào tạo ra kết nối tốt nhất?", [
          "Nhăn mặt hỏi: \"Sao cả ngày ở nhà mà để đồ chơi bừa thế này?\"",
          "Ôm chào vợ con trước, hỏi \"Hôm nay mẹ con có mệt không?\", rồi cùng con dọn nhanh 2 phút",
          "Im lặng đi thẳng vào phòng tắm, tỏ thái độ khó chịu",
          "Quát con dọn ngay lập tức nếu không sẽ vứt hết đồ chơi"
        ], 1, "Kết nối cảm xúc trước khi xử lý sự việc giúp cả vợ và con cảm thấy bạn là đồng đội, không phải \"thanh tra\" bước vào nhà."),
        q("Hôm nay bạn họp từ sáng đến tối, thực sự kiệt sức và cần 15 phút yên tĩnh trước khi chơi với con. Cách nói nào vừa giữ được ranh giới vừa ấm áp?", [
          "\"Hôm nay bố đi nhiều nên hơi đuối, cho bố 15 phút tắm và nằm thở chút, đúng 7h30 bố ra chơi với con nhé!\"",
          "\"Bố mệt lắm, đừng ai làm phiền bố tối nay!\"",
          "Vào phòng đóng sầm cửa lại không nói gì",
          "Gắng gượng chơi trong trạng thái mặt cau có, dễ quát"
        ], 0, "Gọi tên trạng thái mệt mỏi một cách bình tĩnh và đưa ra mốc thời gian cụ thể giúp con yên tâm chờ đợi mà không cảm thấy bị từ chối."),
        q("Khi đi công tác xa và gọi video về nhà buổi tối, \"nghi thức chuyển pha\" nên áp dụng thế nào?", [
          "Gọi tranh thủ lúc đang ngồi ăn nhậu ồn ào với đối tác",
          "Vừa gọi video vừa gõ máy tính xử lý slide báo cáo",
          "Chọn 10 phút yên tĩnh trong phòng khách sạn, gập laptop lại và tập trung hoàn toàn vào cuộc gọi với vợ con",
          "Chỉ nhắn tin \"Bố mệt rồi, ngủ sớm đi\" cho nhanh"
        ], 2, "Dù xa nhà, 10 phút gọi video toàn tâm không bị phân tâm bởi laptop hay bàn tiệc vẫn mang lại cảm giác được yêu thương trọn vẹn."),
        q("Câu nói nội tâm nào hữu ích nhất trong 5 phút chuyển pha trước cửa nhà?", [
          "\"Mình phải giữ uy nghiêm để vợ con nghe lời\"",
          "\"Phải tranh thủ tối nay kiểm tra bài vở và kỷ luật của con\"",
          "\"Tối nay ăn nhanh rồi còn mở máy tính làm tiếp\"",
          "\"Ngoài kia là KPI và 14 PGD; trong cánh cửa này là những người yêu mình nhất, mình chọn sự ấm áp\""
        ], 3, "Một câu nhắc ngắn giúp não bộ đóng khung lại mục tiêu: khi về nhà, mục tiêu số 1 là tình yêu thương và sự bình an, không phải hiệu suất.")
      ]
    },
    {
      day: 3,
      module: "DAD",
      moduleName: "Chuyên đề 1: Hiện diện Thật của Người cha Bận rộn",
      title: "Quality Time cho bố ít giờ: Ít nhưng đều, sâu và nhường quyền dẫn dắt cho con",
      summary: "Người cha bận rộn thường mang mặc cảm tội lỗi vì ít thời gian bên con, rồi tìm cách bù đắp bằng quà đắt tiền hoặc những chuyến đi chơi lớn nhưng hiếm hoi. Nghiên cứu tâm lý phát triển chỉ ra: trẻ nhớ và lớn lên từ \"liều nhỏ nhưng đều đặn\" — nơi con được làm đạo diễn và bố thực sự nhập cuộc.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tiến sĩ Lawrence Cohen (tác giả *Playful Parenting*) chỉ ra rằng \"Special Time\" (Giờ đặc biệt) chỉ cần 15–20 phút đều đặn mỗi ngày hoặc 4–5 buổi/tuần, với quy tắc vàng: **con chọn trò chơi, bố theo nhịp con**, không dạy đời, không sửa sai, không kiểm tra kiến thức trong giờ này. Chính sự đều đặn giúp trẻ xây dựng \"sự gắn bó an toàn\" (secure attachment).",
        "**Cái bẫy hay gặp của bố bận rộn:** Một là \"mua chuộc bằng đồ chơi\" để giảm cảm giác có lỗi. Hai là biến giờ chơi thành giờ dạy học: con đang lắp Lego thì bố chen vào \"Lắp thế này mới chắc chứ\", con đang vẽ thì bố bảo \"Con bò làm gì có màu tím\". Khi bố cầm lái mọi thứ, con mất hứng thú và cảm giác được tôn trọng.",
        "**Cách thực hành nhẹ nhàng:** Dùng công thức **15 phút Đều + 1 buổi Hẹn riêng/tuần**. Trong 15 phút đó, đặt tên rõ ràng (ví dụ \"Giờ Đặc Biệt của bố và Bin\"), để con toàn quyền quyết định chơi gì trong phạm vi an toàn. Với con lớn hơn, đó có thể là 20 phút đi mua trà sữa, chạy bộ cùng nhau hoặc ngồi nghe con kể về tựa game con thích."
      ],
      realCase: "Cuối tuần rảnh hiếm hoi, anh Thái quyết định \"bù đắp\" bằng cách chở con đi khu vui chơi lớn, mua bộ đồ chơi đắt tiền rồi ngồi ghế ngoài bấm điện thoại nhìn con chơi. Tối về, con lại hỏi: \"Bố ơi, mai bố có chơi đá bóng 15 phút ngoài sân với con như hôm trước không?\"",
      sayInstead: [
        {
          avoid: "Lắp thế sai rồi, đưa bố lắp mẫu cho mà xem!",
          say: "Ồ, con đang thiết kế tàu vũ trụ kiểu mới à? Bố làm trợ lý, con giao việc cho bố đi!"
        },
        {
          avoid: "Bố bận lắm, cuối tháng bố mua cho con món đồ chơi xịn bù nhé.",
          say: "Tuần này bố đi công tác 2 ngày, nhưng tối thứ Tư và sáng Chủ nhật là giờ độc quyền của hai bố con mình, con chọn trước mình làm gì nhé!"
        }
      ],
      ageGuide: {
        under6: "Chơi trò nhập vai (bác sĩ, siêu nhân, bán hàng) và để con làm sếp chỉ huy bạn. Tiếng cười và vận động thể chất nhẹ (vật nhau trên nệm, cõng) giúp trẻ giải tỏa căng thẳng cực tốt.",
        age6to11: "Chơi board game, lắp ráp, đá cầu, đạp xe hoặc cùng làm một món ăn đơn giản. Tránh biến trò chơi thành bài kiểm tra toán hay tiếng Anh.",
        age12plus: "Con tuổi teen ít chịu \"ngồi nói chuyện nghiêm túc\" đối mặt. Hãy tạo kết nối song song (side-by-side): cùng lái xe đi ăn vặt, tập gym, chơi một ván game con thích, hoặc hỏi con dạy lại mình một trend/công nghệ mới."
      },
      keyTakeaways: [
        "Trẻ cần sự đều đặn có thể dự đoán được hơn là những lần \"bù đắp hoành tráng\" nhưng thất thường.",
        "Trong Giờ Đặc Biệt, hãy nhường ghế đạo diễn cho con — bố đóng vai đồng đội nhiệt tình, không đóng vai giám thị.",
        "Kết nối song song (làm chung một việc) hiệu quả hơn nhiều so với kiểu ngồi đối mặt tra hỏi."
      ],
      action: "Lên lịch cố định 15 phút \"Giờ Đặc Biệt\" trong tối nay hoặc sáng mai, thông báo cho con rằng con được toàn quyền chọn trò chơi/hoạt động và bạn sẽ chơi theo luật của con 100%.",
      questions: [
        q("Khi chơi xếp hình cùng con 6 tuổi, con xếp một ngôi nhà hơi lệch và dễ đổ. Trong \"Giờ Đặc Biệt\", phản ứng nào đúng tinh thần nhất?", [
          "Cầm tay con chỉnh lại ngay cho thẳng để con học cách làm chuẩn",
          "Hỏi con: \"Ồ, ngôi nhà này đang nghiêng kiểu tháp Pisa hay con định thêm cột chống? Bố phụ giữ giúp con nhé!\"",
          "Xếp hộ con một ngôi nhà thật đẹp để con bắt chước",
          "Nhận xét: \"Làm ẩu thế này tí đổ lại khóc đấy\""
        ], 1, "Nhường quyền dẫn dắt và đặt câu hỏi gợi mở giúp con phát huy sáng tạo, tự chủ và cảm thấy bố thực sự thích chơi cùng mình."),
        q("Giữa hai lựa chọn sau, điều nào xây dựng sự gắn bó bền vững hơn với con của một người cha bận rộn?", [
          "Cả tháng bận không chơi cùng, nhưng cuối tháng mua quà đắt tiền và đi resort 2 ngày",
          "Đăng ký cho con thật nhiều lớp năng khiếu để con không buồn",
          "Ngồi cạnh con 3 tiếng mỗi tối nhưng vừa ngồi vừa họp online",
          "Mỗi ngày 15–20 phút chơi toàn tâm không điện thoại, cộng thêm một buổi hẹn sáng cuối tuần đều đặn"
        ], 3, "Tâm lý học gắn bó khẳng định \"nhịp điệu đều đặn\" (consistency) tạo ra cảm giác an toàn sâu sắc hơn nhiều so với những phần thưởng lớn nhưng thưa thớt."),
        q("Con 13 tuổi chỉ thích ngồi trong phòng nghe nhạc và chơi game, rất ngại nói chuyện khi bố hỏi \"Hôm nay đi học có gì không?\". Cách mở kết nối nào tự nhiên nhất?", [
          "Gõ cửa vào ngồi đối diện yêu cầu con kể chuyện ở trường",
          "Tịch thu máy tính để ép con ra phòng khách ngồi với bố mẹ",
          "Rủ con đi mua đồ uống con thích hoặc nhờ con giải thích trò game con đang chơi với thái độ tò mò thật sự",
          "Bỏ mặc vì nghĩ tuổi teen đứa nào cũng thế"
        ], 2, "Trẻ lớn mở lòng tốt nhất qua hoạt động song song và khi cảm thấy người lớn thực sự tôn trọng thế giới sở thích của mình."),
        q("Trong 15 phút \"Giờ Đặc Biệt\", điều gì cần TRÁNH nhất?", [
          "Lồng ghép nhắc lỗi ban ngày hoặc kiểm tra kiến thức học tập của con",
          "Cười đùa và nhập vai theo con",
          "Để con quyết định luật chơi trong giới hạn an toàn",
          "Báo trước cho con khi còn 2 phút nữa là hết giờ"
        ], 0, "Nếu bạn lồng ghép nhắc lỗi hay giảng đạo vào giờ chơi, con sẽ thấy đây là \"cái bẫy\" chứ không còn là không gian an toàn để gắn kết."),
        q("Bạn có 2 con và thường bị cảnh hai đứa tranh giành bố khi chơi. Giải pháp tối ưu là gì?", [
          "Chỉ chơi chung cả hai, đứa nào tranh thì dừng chơi",
          "Thiết kế thêm các khung 10–15 phút \"1-kèm-1\" luân phiên cho từng con để mỗi bé đều có thời gian độc quyền với bố",
          "Ưu tiên chơi với bé nhỏ hơn vì bé lớn đã tự lập rồi",
          "Mua hai món đồ chơi giống hệt nhau để tự chơi riêng"
        ], 1, "Thời gian 1-kèm-1 ngắn nhưng đều đặn giúp giảm mạnh sự ghen tị giữa anh chị em, vì mỗi đứa trẻ đều biết mình có vị trí riêng không ai thay thế được trong lòng bố.")
      ]
    },
    {
      day: 4,
      module: "DAD",
      moduleName: "Chuyên đề 1: Hiện diện Thật của Người cha Bận rộn",
      title: "Làm gương trí tuệ cảm xúc: Tập nói \"Bố mệt / Bố sai\" thay vì gồng hoàn hảo hay cáu gắt",
      summary: "Nhiều người đàn ông lớn lên với niềm tin rằng làm bố phải luôn mạnh mẽ, không được yếu đuối và càng không được nhận sai trước mặt con. Thực tế, khoảnh khắc bạn bình tĩnh gọi tên cảm xúc thật và biết xin lỗi con đúng cách lại là bài học trí tuệ cảm xúc (EQ) đắt giá nhất đời con.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tiến sĩ Dan Siegel (tác giả *The Whole-Brain Child*) nêu nguyên tắc *\"Name it to tame it\"* — gọi tên được cảm xúc sẽ làm dịu vùng hạch hạnh nhân (amygdala) đang kích động. Con cái học cách quản lý cơn giận không phải qua lời dạy \"con không được cáu\", mà qua việc quan sát bố xử lý cơn cáu của chính bố.",
        "**Cái bẫy hay gặp của bố bận rộn:** Vì quen giữ hình ảnh bản lĩnh trước nhân viên, về nhà bạn thường rơi vào một trong hai thái cực: hoặc gồng lên chịu đựng đến lúc nổ tung quát mắng vô cớ, hoặc sau khi lỡ quát con thì thấy hối hận nhưng ngại mất uy nên im lặng lờ đi (hoặc mua đồ ăn bù mà không xin lỗi).",
        "**Cách thực hành nhẹ nhàng:** Thực hành 2 kỹ năng vàng: (1) **Gọi tên cảm xúc trước khi bùng nổ** (\"Bố đang bắt đầu thấy bực rồi, bố cần ra ngoài uống ngụm nước 2 phút\"), và (2) **Xin lỗi 3 bước khi lỡ sai** — Nhận trách nhiệm cụ thể + Công nhận cảm xúc của con + Nói cách làm tốt hơn lần sau, tuyệt đối không kèm chữ \"nhưng tại con...\"."
      ],
      realCase: "Buổi tối anh Thái đang gọi điện xử lý gấp một hồ sơ khách hàng thì con chạy vào hỏi bài liên tục. Anh quay sang quát lớn khiến con giật mình òa khóc. Mười phút sau gọi xong, anh thấy thương con lắm nhưng trong đầu thoáng nghĩ: \"Xin lỗi con liệu nó có nhờn không?\" rồi chỉ lặng lẽ mang đĩa trái cây vào đặt trên bàn.",
      sayInstead: [
        {
          avoid: "Bố xin lỗi vì quát con, NHƯNG cũng tại con không chịu nhìn xem bố đang bận chứ!",
          say: "Lúc nãy bố quát to là bố sai, chắc con bị giật mình và buồn lắm. Bố xin lỗi con nhé. Lần sau nếu bố đang nghe máy gấp, bố sẽ ra hiệu bàn tay để con đợi 3 phút."
        },
        {
          avoid: "Đàn ông con trai hơi tí là khóc lóc, nín ngay!",
          say: "Bố thấy con đang rất ấm ức/buồn. Con cứ khóc cho nhẹ lòng, bố ngồi cạnh đây, khi nào bình tĩnh hơn mình cùng nghĩ cách nhé."
        }
      ],
      ageGuide: {
        under6: "Trẻ nhỏ rất dễ nghĩ \"bố giận là tại mình hư\". Hãy dùng từ đơn giản: \"Bố đang hơi mệt nên giọng bố to, không phải bố hết thương con đâu.\"",
        age6to11: "Cùng con xây \"thang nhiệt độ cảm xúc\" (Xanh – Vàng – Đỏ). Khi bố ở mức Vàng, bố chủ động nói cho con biết để con thấy người lớn cũng cần hít thở và hạ nhiệt.",
        age12plus: "Một lời xin lỗi chân thành, sòng phẳng từ người cha có sức mạnh phá băng cực lớn với trẻ tuổi teen — con học được rằng thừa nhận sai lầm là dấu hiệu của bản lĩnh, không phải yếu đuối."
      },
      keyTakeaways: [
        "Xin lỗi con khi mình sai KHÔNG làm mất uy nghiêm — ngược lại, nó dạy con sự trung thực và trách nhiệm.",
        "Một lời xin lỗi có chữ \"nhưng tại con...\" thực chất là một lời đổ lỗi trá hình.",
        "Gọi tên cảm xúc (\"Bố đang căng thẳng\") giúp ngăn cơn giận bùng nổ và dạy con ngôn ngữ cảm xúc."
      ],
      action: "Hôm nay, hãy tập nói thành lời ít nhất 1 cảm xúc thật của bạn trước mặt vợ/con theo cách bình tĩnh (ví dụ: \"Hôm nay bố hơi mệt nhưng thấy vui vì về ăn cơm với cả nhà\"). Nếu tuần này có lúc lỡ cáu vô cớ, hãy chủ động xin lỗi con không kèm chữ \"nhưng\".",
      questions: [
        q("Bạn vừa lỡ quát lớn vì bực chuyện công việc khiến con sợ hãi. Sau khi bình tĩnh lại, câu xin lỗi nào mang tính chữa lành và giáo dục cao nhất?", [
          "\"Thôi nín đi, bố mua kem cho, đừng giận nữa nhé\"",
          "\"Bố xin lỗi vì đã quát con, nhưng tại con cứ nói chen lúc bố đang đau đầu\"",
          "\"Lúc nãy bố để chuyện công việc làm mình mất bình tĩnh và quát con là bố sai. Con có bị sợ không? Bố xin lỗi con, lần sau bố sẽ nói nhẹ nhàng hơn\"",
          "Không nhắc lại chuyện cũ nữa, cố tỏ ra vui vẻ hơn để con tự quên"
        ], 2, "Lời xin lỗi trọn vẹn gồm: nhận lỗi thẳng thắn không đổ thừa, chạm tới cảm xúc của con và cam kết hành vi tốt hơn."),
        q("Con trai 7 tuổi bị ngã xe đạp, đầu gối trầy nhẹ và đang khóc nức nở. Phản ứng nào giúp con phát triển trí tuệ cảm xúc lành mạnh?", [
          "Ngồi xuống kiểm tra vết trầy, ôm con và nói: \"Đau và giật mình đúng không con? Bố ở đây, con khóc một chút rồi mình rửa vết thương nhé\"",
          "\"Con trai mà hơi tí đã khóc, đứng dậy ngay cho bố!\"",
          "Đánh vào cái xe đạp rồi bảo: \"Tại cái xe hư làm con bố đau nhé!\"",
          "Cười trêu: \"Ối giời, có tí xíu mà cũng khóc nhè kìa\""
        ], 0, "Công nhận nỗi đau thật của con giúp con hạ nhiệt nhanh hơn nhiều so với việc cấm khóc, đồng thời tránh gieo tư duy đổ lỗi cho ngoại cảnh (đánh cái xe)."),
        q("Bạn cảm thấy cơn bực dọc đang dâng lên rất nhanh khi con mãi không chịu đi đánh răng. Kỹ thuật \"Name it to tame it\" áp dụng thế nào?", [
          "Nín nhịn đến khi không chịu nổi nữa rồi quát một trận cho nhớ",
          "Kệ con không cần đánh răng nữa cho đỡ mệt",
          "Cầm bàn chải ép con đánh răng ngay lập tức",
          "Nói rõ với con: \"Bố đang bắt đầu thấy bực rồi vì muộn giờ ngủ. Bố ra uống ngụm nước 1 phút, quay lại bố mong thấy con ở bồn rửa mặt nhé\""
        ], 3, "Tạm dừng 1 phút và gọi tên cảm xúc giúp bạn giữ quyền kiểm soát bản thân, đồng thời làm mẫu cho con cách xử lý cơn nóng giận mà không làm tổn thương người khác."),
        q("Vì sao việc người cha \"gồng mình luôn hoàn hảo, không bao giờ nhận sai\" lại gây hại lâu dài cho con?", [
          "Vì con sẽ không sợ bố nữa",
          "Vì con học được thói quen giấu dốt, sợ sai và không dám chia sẻ thật mỗi khi con gặp rắc rối ngoài xã hội",
          "Vì con sẽ ỷ lại vào bố",
          "Không gây hại gì, người lớn phải luôn đúng trước mặt trẻ con"
        ], 1, "Khi bố dám nhận sai và sửa sai, ngôi nhà trở thành môi trường an toàn để con dám thừa nhận lỗi lầm thay vì nói dối để che giấu."),
        q("Khi thấy con đang tức giận vì thua một ván cờ và ném quân cờ xuống sàn, bạn nên làm gì trước tiên?", [
          "Giảng giải ngay một bài đạo đức về tinh thần thể thao",
          "Cấm con chơi cờ trong 1 tháng",
          "Giữ giọng trầm, công nhận cảm giác cay cú khi thua trước, rồi mới yêu cầu con nhặt quân cờ lên khi đã hạ nhiệt",
          "Cố tình nhường con thắng ván sau để con vui lại"
        ], 2, "Cảm xúc (tức giận khi thua) luôn được công nhận, còn hành vi (ném đồ) thì có giới hạn rõ ràng — nhưng phải hạ nhiệt trước rồi mới uốn nắn hành vi.")
      ]
    },
    {
      day: 5,
      module: "DAD",
      moduleName: "Chuyên đề 1: Hiện diện Thật của Người cha Bận rộn",
      title: "Cai bẫy \"Quản lý gia đình bằng KPI\": Ngừng biến nhà thành PGD thứ 15",
      summary: "Kỹ năng của một QLKV xuất sắc — tối ưu tốc độ, soi lỗi sai, hỏi \"tại sao chưa đạt\", thúc deadline — giúp bạn thắng ở công ty nhưng lại âm thầm bóp nghẹt sự ấm áp trong gia đình. Ở nhà không có nhân viên hay chỉ tiêu; ở nhà chỉ có những người cần được yêu thương vô điều kiện.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Ở công sở, giá trị thường gắn với *hiệu suất có điều kiện* (làm tốt thì được thưởng). Trong gia đình, tâm lý học phát triển khẳng định trẻ cần *tình yêu vô điều kiện* (unconditional positive regard) làm nền tảng tự tin. Khi người cha giao tiếp bằng giọng điệu kiểm tra tiến độ, não vợ con tự động bật cơ chế phòng vệ như nhân viên bị sếp chất vấn.",
        "**Cái bẫy hay gặp của bố bận rộn:** Bữa tối biến thành cuộc họp giao ban: \"Hôm nay được mấy điểm?\", \"Sao môn Toán vẫn 8?\", \"Làm xong bài tập chưa?\", hay nói với vợ \"Sao em không tối ưu cách đi chợ cho nhanh?\". Mọi tương tác đều hướng tới \"sửa cho tối ưu\" thay vì \"tận hưởng cùng nhau\".",
        "**Cách thực hành nhẹ nhàng:** Dùng quy tắc **Đổi câu hỏi KPI thành câu hỏi Kết nối**. Thay vì hỏi kết quả/điểm số, hãy hỏi về trải nghiệm, cảm xúc và sự tò mò (\"Hôm nay ở lớp có chuyện gì làm con buồn cười nhất?\", \"Có lúc nào hôm nay con thấy khó nhưng vẫn cố thử không?\"). Và chấp nhận rằng 20% sự chậm chạp, bừa bộn ở nhà chính là giá của sự bình yên."
      ],
      realCase: "Bữa cơm tối, anh Thái hỏi con liên tiếp 4 câu: \"Hôm nay kiểm tra Toán mấy điểm?\", \"Chép phạt xong chưa?\", \"Còn mấy bài tiếng Anh nữa?\", \"Sao ăn chậm thế, 15 phút nữa phải vào bàn học đấy!\". Con ăn được nửa bát thì buông đũa, thở dài bảo con no rồi.",
      sayInstead: [
        {
          avoid: "Hôm nay được mấy điểm? Có bị cô nhắc gì không?",
          say: "Hôm nay ở trường có khoảnh khắc nào làm con thấy vui nhất, và có lúc nào hơi chán không?"
        },
        {
          avoid: "Sao em/con làm việc này lâu thế, phải tối ưu lại quy trình đi chứ!",
          say: "Việc này trông hơi tốn sức nhỉ, bố phụ một tay để hai bố con/hai vợ chồng mình làm cho vui nhé."
        }
      ],
      ageGuide: {
        under6: "Trẻ nhỏ làm mọi thứ rất chậm (tự mang giày, tự xúc cơm) vì đang học kỹ năng. Đừng thúc giục theo đồng hồ công sở — hãy trừ hao thêm 10 phút để con được tự làm.",
        age6to11: "Bữa cơm là \"vùng cấm nhắc điểm số và bài tập\". Mọi chuyện học hành để riêng vào khung giờ ngắn sau khi đã ăn uống và trò chuyện vui vẻ.",
        age12plus: "Trẻ lớn chịu rất nhiều áp lực so sánh ở trường. Nếu về nhà bố lại là một \"bảng KPI biết đi\", con sẽ đóng cửa phòng và xa cách dần. Hãy là bến đỗ an toàn chứ không phải giám khảo thứ hai."
      },
      keyTakeaways: [
        "Công ty vận hành bằng KPI và hiệu suất; gia đình vận hành bằng kết nối, an toàn và tình yêu vô điều kiện.",
        "Bữa cơm gia đình nên là vùng xanh: không tra hỏi điểm số, không phê bình, không họp giao ban.",
        "Chấp nhận gia đình có những lúc chậm, lệch kế hoạch và hơi bừa — hạnh phúc không đo bằng độ tối ưu."
      ],
      action: "Trong bữa cơm tối nay, đặt luật \"0 câu hỏi KPI\" cho chính mình: không hỏi điểm số, không giục ăn nhanh, không chê tiến độ. Chỉ hỏi vợ và con đúng 2 câu về niềm vui hoặc câu chuyện thú vị trong ngày.",
      questions: [
        q("Câu hỏi nào sau đây giúp con muốn kể chuyện với bạn nhất trong bữa cơm tối?", [
          "\"Hôm nay ở lớp có chuyện gì bất ngờ hoặc buồn cười nhất xảy ra với con?\"",
          "\"Bài tập về nhà còn nhiều không, mấy giờ làm xong?\"",
          "\"Hôm nay kiểm tra được mấy điểm, đứng thứ mấy lớp?\"",
          "\"Hôm nay có bị cô giáo nhắc nhở gì không?\""
        ], 0, "Câu hỏi mở về trải nghiệm và cảm xúc kích hoạt vùng ký ức tích cực, giúp con thấy bố quan tâm đến con người mình chứ không chỉ bảng điểm."),
        q("Cuối tuần cả nhà đi công viên, nhưng vợ con chuẩn bị chậm hơn 20 phút so với lịch bạn dự tính. Phản ứng nào tránh được \"bẫy KPI\"?", [
          "Đứng ngoài cửa bấm còi thúc giục và càu nhàu suốt dọc đường đi",
          "Lập bảng checklist thời gian dán lên tủ lạnh yêu cầu lần sau ký cam kết",
          "Hủy luôn chuyến đi để dạy vợ con bài học về đúng giờ",
          "Hít sâu, mỉm cười bảo: \"Không sao, mình đi chơi để vui chứ không chạy deadline, bố ra phụ mang đồ xuống trước nhé\""
        ], 3, "Mục tiêu của chuyến đi chơi là niềm vui chung, không phải KPI đúng giờ tuyệt đối. Giữ được tâm thế nhẹ nhàng giúp cả ngày cuối tuần không bị phá hỏng."),
        q("Con 5 tuổi mất gần 5 phút vẫn chưa xỏ xong đôi giày trong khi bạn đang chuẩn bị đưa con đi học. Cách xử lý phù hợp nhất là gì?", [
          "Giằng lấy giày xỏ hộ thật nhanh rồi bảo \"Lề mề quá!\"",
          "Lần sau gọi con chuẩn bị sớm hơn 5 phút, còn lúc này khen sự cố gắng của con và gợi ý: \"Bố giữ cổ giày, con tự đẩy gót vào nhé\"",
          "Đứng khoanh tay đếm ngược 10 giây ép con làm nhanh",
          "Quát con vì làm bố trễ giờ họp"
        ], 1, "Hỗ trợ vừa đủ (scaffolding) và trừ hao thời gian giúp con học được tính tự lập mà không bị tổn thương bởi sự sốt ruột của người lớn."),
        q("Dấu hiệu nào cho thấy bạn đang vô tình biến gia đình thành \"PGD thứ 15\"?", [
          "Cả nhà cùng lên lịch dọn nhà cuối tuần trong không khí vui vẻ",
          "Bạn giúp con lập kế hoạch ôn thi khi con chủ động nhờ",
          "Bạn hay dùng giọng kiểm tra tiến độ, soi lỗi tối ưu và chỉ thực sự vui khi vợ con làm đúng tiêu chuẩn mình đặt ra",
          "Bạn quản lý tài chính gia đình minh bạch cùng vợ"
        ], 2, "Khi niềm vui của bạn chỉ xuất hiện lúc mọi thứ \"đạt chuẩn\", vợ con sẽ sống trong trạng thái căng thẳng sợ bị đánh giá."),
        q("Kết thúc Chuyên đề 1, nền tảng quan trọng nhất của một người cha bận rộn nhưng vẫn gắn kết sâu với con là gì?", [
          "Hiện diện thật trong khung giờ ngắn nhưng đều, biết chuyển pha cảm xúc, dám nhận sai và yêu con vô điều kiện",
          "Phải nghỉ việc quản lý để ở nhà cả ngày với con",
          "Đầu tư cho con học trường quốc tế đắt tiền nhất",
          "Giữ kỷ luật quân đội trong nhà để con thành công sớm"
        ], 0, "Chất lượng hiện diện, độ an toàn cảm xúc và sự đều đặn mới là những viên gạch xây nên ký ức tuổi thơ hạnh phúc của con.")
      ]
    },
    {
      day: 6,
      module: "KIDS",
      moduleName: "Chuyên đề 2: Kỷ luật Tích cực & Con Kỷ nguyên AI",
      title: "Kết nối trước, uốn nắn sau: Hạ nhiệt cơn chống đối bằng hậu quả logic, không quát/chiều",
      summary: "Nhiều bố mẹ nghĩ kỷ luật tích cực là nuông chiều, còn nghiêm khắc là phải quát phạt. Thực tế, Kỷ luật Tích cực (Positive Discipline) đứng ở điểm cân bằng vàng: vừa Ấm áp vừa Kiên định — kết nối để hạ nhiệt não cảm xúc của con trước, rồi áp dụng hậu quả logic gắn liền với hành vi.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tiến sĩ Jane Nelsen (tác giả *Positive Discipline*) và khoa học thần kinh chỉ ra: khi trẻ đang cáu gắt hay chống đối, \"não tầng dưới\" (cảm xúc/phản vệ) đang chiếm quyền, còn \"não tầng trên\" (lý trí/tiếp thu) tạm đóng cửa. Quát mắng hay giảng đạo lúc này chỉ đổ thêm dầu vào lửa. Phải **Kết nối trước** (hạ nhiệt) thì **Uốn nắn sau** mới đi vào đầu con được.",
        "**Cái bẫy hay gặp của bố bận rộn:** Thường dao động giữa hai thái cực: lúc mệt thì chiều cho yên chuyện (nuông chiều), đến khi quá tải thì quát phạt nặng tay (độc đoán). Cả hai đều khiến con không học được trách nhiệm tự thân — chỉ học cách né đòn hoặc ăn vạ.",
        "**Cách thực hành nhẹ nhàng:** Dùng **Hậu quả Logic (4R)** thay cho hình phạt: *Related* (liên quan trực tiếp hành vi), *Respectful* (tôn trọng, không sỉ nhục), *Reasonable* (hợp lý với tuổi), *Revealed in advance* (báo trước). Ví dụ: con cố tình ném đồ chơi → hậu quả logic là cất món đồ chơi đó 24 giờ, không phải bắt úp mặt vào tường hay đánh đòn."
      ],
      realCase: "Con 7 tuổi đang xem hoạt hình, đến giờ tắt TV như đã hẹn nhưng con nhất quyết không tắt, còn hét lên \"Bố quá đáng!\" và ném điều khiển xuống ghế sofa. Anh Thái bốc hỏa định quát và cấm TV cả tháng, nhưng kịp dừng lại hít thở.",
      sayInstead: [
        {
          avoid: "Mày dám ném điều khiển à? Cấm TV cả tháng, đứng úp mặt vào tường ngay!",
          say: "Bố biết con đang rất tức vì phải dừng lúc phim hay. Nhưng ném điều khiển là không an toàn. Con bình tĩnh lại, nhặt điều khiển lên, và vì hôm nay quá giờ nên ngày mai giờ xem sẽ bớt đi 15 phút như mình đã thống nhất nhé."
        },
        {
          avoid: "Thôi được rồi, xem thêm 10 phút nữa đi cho bố yên thân!",
          say: "Bố hiểu con muốn xem nốt tập này. Mình đã hẹn 20h tắt máy — con muốn tự bấm nút tắt hay để bố bấm giúp con?"
        }
      ],
      ageGuide: {
        under6: "Đưa ra **lựa chọn có giới hạn** (2 phương án đều ổn với bố): \"Con muốn tự đi đánh răng hay để bố bế như máy bay vào đánh răng?\". Tránh giải thích dài dòng khi con đang ăn vạ.",
        age6to11: "Cùng con thỏa thuận trước các hậu quả logic vào lúc vui vẻ (ví dụ: quên dọn xe đạp thì hôm sau không được đi xe đạp ra sân). Khi xảy ra sự việc, bố chỉ cần bình tĩnh thực thi thỏa thuận, không cần quát.",
        age12plus: "Trẻ tuổi teen phản kháng mạnh với sự áp đặt. Hãy hỏi ngược để con tự chịu trách nhiệm: \"Con dự định giải quyết chuyện làm hỏng/trễ hẹn này thế nào để lần sau không lặp lại?\""
      },
      keyTakeaways: [
        "Kỷ luật tích cực = Ấm áp (tôn trọng con) + Kiên định (giữ vững giới hạn), không quát mắng và cũng không chiều theo ăn vạ.",
        "Não đang nóng không thể học bài học lý trí — luôn hạ nhiệt trước, uốn nắn sau.",
        "Hậu quả logic phải gắn liền với hành vi và được thực thi bằng giọng bình tĩnh, không trút giận."
      ],
      action: "Chọn 1 tình huống hay gây xung đột nhất ở nhà (giờ ngủ, dọn đồ chơi, tắt TV) và tối nay lúc cả nhà đang vui vẻ, cùng con thống nhất trước 1 hậu quả logic rõ ràng nếu vi phạm.",
      questions: [
        q("Con 6 tuổi cố tình vẽ bậy bút sáp lên tường phòng khách. Đâu là \"Hậu quả Logic\" đúng chuẩn Kỷ luật Tích cực?", [
          "Đánh vào tay con và cấm con ăn tráng miệng tối nay",
          "Mắng con là \"đồ phá hoại\" trước mặt cả nhà",
          "Đưa cho con khăn ướt và cùng con lau sạch vết bút sáp trên tường, đồng thời cất hộp bút lên cao hôm đó",
          "Lờ đi rồi tự mình lấy khăn lau cho nhanh"
        ], 2, "Cùng con lau tường liên quan trực tiếp đến hành vi (Related), giữ sự tôn trọng (Respectful) và dạy con chịu trách nhiệm khắc phục hậu quả."),
        q("Tại sao không nên giảng giải đạo lý ngay lúc con đang khóc lóc, gào thét ăn vạ?", [
          "Vì hàng xóm sẽ nghe thấy",
          "Vì lúc đó não cảm xúc đang chiếm quyền, não lý trí tạm đóng nên con không thể tiếp thu bài học",
          "Vì trẻ con vốn không hiểu đạo lý",
          "Vì nên chờ con ăn vạ xong rồi mua quà dỗ"
        ], 1, "Khi cơn bão cảm xúc đang nổ ra, ưu tiên duy nhất là giữ an toàn và giúp con hạ nhiệt. Bài học chỉ hiệu quả khi cả bố và con đã bình tĩnh."),
        q("Đến giờ đi ngủ nhưng con 5 tuổi cứ chạy quanh nhà không chịu lên giường. Câu nói nào thể hiện đúng \"Ấm áp + Kiên định\"?", [
          "\"Đếm đến 3 mà không lên giường là bố lấy roi ngay đấy!\"",
          "\"Thôi thích chơi đến mấy giờ thì chơi, mai mệt ráng chịu!\"",
          "\"Sao con hư thế, nhìn bạn hàng xóm đi ngủ sớm kìa!\"",
          "\"Đến giờ ngủ rồi con yêu. Con muốn chọn đọc truyện khủng long hay truyện ô tô trên giường trước khi tắt đèn?\""
        ], 3, "Vẫn giữ vững giới hạn (phải lên giường ngủ), nhưng trao cho con quyền lựa chọn trong khung cho phép để giảm sự chống đối."),
        q("Điểm khác biệt cốt lõi giữa \"Trừng phạt\" và \"Hậu quả Logic\" là gì?", [
          "Trừng phạt tập trung làm con đau/sợ để trả giá quá khứ; hậu quả logic gắn với hành vi để dạy con kỹ năng cho tương lai",
          "Hậu quả logic nhẹ hơn trừng phạt",
          "Hậu quả logic không cần đặt ra giới hạn",
          "Trừng phạt dùng cho con lớn, hậu quả logic dùng cho con nhỏ"
        ], 0, "Mục đích của kỷ luật tích cực không phải là khiến con thấy tồi tệ, mà là giúp con hiểu mối quan hệ nhân – quả và tự điều chỉnh lần sau."),
        q("Bạn và con đã thống nhất: nếu không cất giày lên kệ thì sáng hôm sau con phải tự dậy sớm hơn 5 phút dọn tủ giày. Sáng đó con quên thật, bạn nên phản ứng thế nào?", [
          "Quát ầm lên để con nhớ đời",
          "Thương con buồn ngủ nên bỏ qua luôn cho xong",
          "Bình tĩnh nhắc thỏa thuận đã ký và thực thi đúng, không mắng nhiếc hay mỉa mai \"Bố đã bảo rồi mà\"",
          "Phạt thêm tội không được xem TV cả tuần"
        ], 2, "Sự kiên định điềm tĩnh (không mỉa mai, không đổi luật giữa chừng) chính là yếu tố tạo ra uy tín thật sự của người cha.")
      ]
    },
    {
      day: 7,
      module: "KIDS",
      moduleName: "Chuyên đề 2: Kỷ luật Tích cực & Con Kỷ nguyên AI",
      title: "Khen quá trình để gieo Growth Mindset (và bỏ câu khen độc hại \"Con thông minh quá\")",
      summary: "Ai cũng muốn khích lệ con, nhưng câu khen tưởng chừng vô hại nhất — \"Con bố thông minh quá!\" — lại dễ khiến con sợ thất bại và né thử thách. Khen đúng vào nỗ lực, chiến lược và sự kiên trì sẽ gieo cho con Tư duy Phát triển (Growth Mindset) bền bỉ suốt đời.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Giáo sư Carol Dweck (Đại học Stanford) thực hiện thí nghiệm kinh điển trên hàng trăm học sinh: nhóm được khen \"Con thông minh quá\" (khen tố chất cố định) có xu hướng chọn bài dễ ở vòng sau để giữ danh hiệu thông minh, và dễ bỏ cuộc khi gặp bài khó. Ngược lại, nhóm được khen \"Con đã rất cố gắng và tìm cách giải hay\" (khen quá trình) lại háo hức chọn bài khó hơn và tiến bộ vượt trội.",
        "**Cái bẫy hay gặp của bố bận rộn:** Một là khen chung chung cho qua chuyện (\"Giỏi lắm!\") khiến con thấy sáo rỗng. Hai là gán nhãn tố chất (\"Con thông minh\", \"Con vẽ đẹp bẩm sinh\"), vô tình gieo tư duy cố định (Fixed Mindset): khi gặp bài không làm được, con kết luận ngay \"Vậy là mình ngu rồi\".",
        "**Cách thực hành nhẹ nhàng:** Áp dụng công thức khen **3 Cụ thể**: (1) Mô tả hành động bạn thấy, (2) Ghi nhận chiến lược/nỗ lực của con, (3) Thêm sức mạnh của từ **\"CHƯA\"** (Power of Yet) khi con nản chí — đổi \"Con không làm được\" thành \"Con *chưa* làm được thôi, mình thử cách khác nhé\"."
      ],
      realCase: "Con 8 tuổi loay hoay giải bài toán đố 20 phút mới ra đáp án đúng, hí hửng khoe bố. Thay vì buột miệng \"Đúng là con trai bố, thông minh quá!\", anh Thái nhìn vào tờ giấy nháp chi chít nét gạch và nói: \"Bố thấy con đã thử tới 3 cách nháp khác nhau mà không bỏ cuộc, chính sự kiên trì đó giúp con tìm ra đáp án đấy!\"",
      sayInstead: [
        {
          avoid: "Con thông minh quá / Đúng là thiên tài của bố!",
          say: "Bố để ý thấy bài này khó nhưng con đã chịu khó đọc lại đề 2 lần và tự chia nhỏ từng bước để giải. Cách làm đó rất thông minh!"
        },
        {
          avoid: "Thôi bài này khó quá, con không có năng khiếu toán đâu.",
          say: "Bài này con CHƯA làm được ở lần thử đầu tiên thôi. Não mình giống cơ bắp, gặp bài khó là lúc nó đang tập tạ để khỏe hơn đấy!"
        }
      ],
      ageGuide: {
        under6: "Khen đúng chi tiết mắt bạn thấy: \"Bố thấy con đã tự chọn màu cam pha với vàng cho mặt trời, và con tô rất cẩn thận không lem ra ngoài.\"",
        age6to11: "Khi con bị điểm thấp, đừng vội chê hay an ủi suông. Hãy hỏi: \"Lần này có phần nào con làm tốt rồi, và phần nào mình cần đổi cách ôn cho lần sau?\"",
        age12plus: "Trẻ lớn rất ghét lời khen giả tạo. Hãy ghi nhận cụ thể sự kỷ luật, cách quản lý thời gian, hoặc sự dũng cảm của con khi dám làm một việc mới dù có nguy cơ thất bại."
      },
      keyTakeaways: [
        "Khen tố chất (\"thông minh\") tạo ra nỗi sợ thất bại; khen quá trình (nỗ lực, chiến lược, kiên trì) tạo ra sự bền bỉ.",
        "Một lời khen cụ thể dài 2 câu có sức nặng hơn 10 lời khen \"giỏi quá\" sáo rỗng.",
        "Từ \"CHƯA\" (Not Yet) là chiếc chìa khóa giúp con xem thất bại là dữ liệu để học tiếp, không phải bản án năng lực."
      ],
      action: "Tối nay, tìm đúng 1 việc nhỏ con làm (tự dọn bàn, hoàn thành bài tập, giúp mẹ, vẽ tranh) và khen con theo công thức: mô tả chi tiết nỗ lực/chiến lược con đã dùng, tuyệt đối không dùng từ \"thông minh\" hay \"giỏi quá\" chung chung.",
      questions: [
        q("Theo nghiên cứu của GS. Carol Dweck, câu khen nào sau đây dễ khiến trẻ sợ thử thách và hay chọn việc dễ trong tương lai?", [
          "\"Bố thấy con đã luyện tập rất đều cả tuần nay nên đánh đàn mượt hẳn!\"",
          "\"Bố thích cách con không bỏ cuộc dù bị sai hai lần đầu.\"",
          "\"Con đã đổi chiến lược rất hay khi cách đầu tiên không hiệu quả.\"",
          "\"Con bố thông minh bẩm sinh, nhìn qua là làm được ngay!\""
        ], 3, "Khen tố chất cố định khiến trẻ tin rằng thành công đến từ \"thông minh sẵn\", nên khi gặp việc khó phải chật vật, trẻ sợ bị lộ là mình \"không thông minh\" nữa."),
        q("Con 9 tuổi tập đi xe đạp bị ngã hai lần rồi ném xe bảo: \"Con ngu lắm, con không bao giờ đi được đâu!\". Câu đáp nào gieo Growth Mindset tốt nhất?", [
          "\"Con chỉ CHƯA giữ thăng bằng được hôm nay thôi. Lần hai con đã đạp được xa hơn lần một 3 mét rồi đấy, nghỉ 2 phút mình thử lại nhé!\"",
          "\"Thôi mệt rồi, không tập nữa, lớn lên tự biết đi\"",
          "\"Đừng nói thế, con thông minh lắm mà!\"",
          "\"Nhìn em bé kia nhỏ hơn con mà còn đi được kìa!\""
        ], 0, "Dùng từ \"CHƯA\" kết hợp với bằng chứng tiến bộ cụ thể (xa hơn 3 mét) giúp não con thấy mình đang đi lên nhờ luyện tập."),
        q("Khi con mang về bài kiểm tra 10 điểm một môn rất dễ mà con không cần ôn nhiều, bạn nên phản hồi thế nào?", [
          "\"Xuất sắc, con đúng là số 1 lớp!\"",
          "\"10 điểm là chuyện bình thường, có gì đâu mà khoe\"",
          "\"Chúc mừng con làm bài cẩn thận! Lần tới nếu thấy bài này hơi dễ với con, mình thử tìm thêm 1–2 bài nâng cao để não được thử thách thêm nhé\"",
          "Thưởng ngay tiền mặt thật lớn cho mỗi điểm 10"
        ], 2, "Ghi nhận sự cẩn thận, đồng thời khéo léo hướng con tới niềm vui của việc chinh phục thử thách mới thay vì chỉ săn điểm dễ."),
        q("Con đạt điểm kém một bài kiểm tra vì chủ quan không ôn kỹ. Cách đồng hành theo Growth Mindset là gì?", [
          "Mắng con lười biếng và cắt hết giờ chơi cả tháng",
          "Cùng con nhìn lại xem lỗi sai rơi vào đâu và hỏi: \"Lần sau mình cần thay đổi cách ôn thế nào để chắc chắn hơn?\"",
          "An ủi \"Thôi điểm số không quan trọng, không sao đâu\" rồi bỏ qua",
          "So sánh con với bạn được điểm cao trong lớp để con có động lực"
        ], 1, "Không mắng nhiếc và cũng không xoa dịu bỏ qua — biến điểm kém thành cơ hội phân tích quy trình học giúp con trưởng thành thực sự."),
        q("Vì sao lời khen cụ thể (\"Bố thấy con tự giác gấp chăn gọn gàng ngay khi ngủ dậy\") lại hiệu quả hơn lời khen chung chung (\"Con ngoan quá\")?", [
          "Vì câu dài hơn nghe sang hơn",
          "Vì đỡ phải thưởng quà cho con",
          "Vì trẻ con không hiểu từ \"ngoan\"",
          "Vì con biết chính xác hành vi tích cực nào đang được ghi nhận và cảm nhận bố thực sự để ý đến mình"
        ], 3, "Lời khen cụ thể đóng vai trò như một tấm gương phản chiếu rõ ràng, giúp con củng cố đúng thói quen tốt và tin tưởng vào sự chân thành của bố.")
      ]
    },
    {
      day: 8,
      module: "KIDS",
      moduleName: "Chuyên đề 2: Kỷ luật Tích cực & Con Kỷ nguyên AI",
      title: "Thỏa thuận màn hình & Short-form Video (TikTok/YouTube): Ranh giới cứng thay vì cấm suông",
      summary: "Cuộc chiến lớn nhất trong mọi gia đình hiện đại là chiếc điện thoại và những video ngắn 30 giây gây nghiện dopamine. Cấm tiệt khiến con lén lút, thả nổi khiến con mất tập trung — giải pháp bền vững là \"Hợp đồng Màn hình\" rõ ràng kết hợp với kỷ luật làm gương của chính bố mẹ.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Video ngắn (TikTok, YouTube Shorts, Reels) hoạt động theo cơ chế \"phần thưởng biến thiên\" (variable reward) giống máy đánh bạc, kích thích dopamine tăng vọt liên tục. Ở trẻ em, vỏ não trước trán (phụ trách tự kiểm soát) chưa phát triển hoàn thiện cho tới tuổi 25, nên bảo con \"tự biết dừng đi\" là yêu cầu bất khả thi nếu không có ranh giới môi trường.",
        "**Cái bẫy hay gặp của bố bận rộn:** Dùng điện thoại làm \"bảo mẫu kỹ thuật số\" lúc bận việc hoặc đi ăn nhà hàng, đến khi thấy con dán mắt quá lâu lại nổi nóng giật máy khỏi tay con. Việc giật máy đột ngột khi não con đang ngập dopamine gần như chắc chắn gây ra cơn bùng nổ.",
        "**Cách thực hành nhẹ nhàng:** Thiết lập **3 Vùng Cấm Màn Hình** cho CẢ NHÀ (không chỉ riêng con): (1) Bàn ăn, (2) Phòng ngủ trước giờ ngủ 60 phút, (3) Trên xe di chuyển ngắn. Phân biệt rõ **Màn hình Chủ động** (học, lập trình, sáng tạo, xem tài liệu dài) với **Màn hình Thụ động** (lướt video ngắn vô thức). Dùng công cụ kỹ thuật (Family Link / Screen Time) cài sẵn giới hạn để máy tự khóa — \"để phần mềm làm người xấu\", bố mẹ giữ vai đồng hành."
      ],
      realCase: "Cứ tối thứ Sáu là con 9 tuổi xin mượn iPad xem YouTube. Ban đầu hẹn 30 phút, nhưng cứ hết giờ anh Thái đòi lại máy là con cáu gắt, xin thêm \"nốt video này thôi\" rồi kéo dài thành gần 2 tiếng, hai bố con lại to tiếng trước giờ ngủ.",
      sayInstead: [
        {
          avoid: "Cả ngày cứ cắm mặt vào cái điện thoại, đưa đây ngay không bố đập bây giờ!",
          say: "Còn 5 phút nữa là iPad tự khóa theo lịch mình đã ký nhé. Con xem nốt đoạn này rồi cất máy vào trạm sạc, mình ra chơi bài Uno."
        },
        {
          avoid: "Bố xem điện thoại là để làm việc, trẻ con không được so bì!",
          say: "Bàn ăn và phòng ngủ là vùng không màn hình của cả nhà, kể cả bố. Nếu bố vi phạm, con có quyền nhắc bố nộp phạt nhé."
        }
      ],
      ageGuide: {
        under6: "Hạn chế tối đa video ngắn tốc độ nhanh (chuyển cảnh 1–2 giây/lần). Nếu cho xem, chọn chương trình nhịp chậm, xem trên TV phòng khách cùng bố mẹ và báo trước mốc dừng 5 phút.",
        age6to11: "Cùng con ký \"Hợp đồng Màn hình\" bằng giấy dán tủ lạnh: làm xong việc cần làm (ăn, bài tập, vận động) mới tới giờ màn hình; cài đặt Family Link/Screen Time để khóa tự động thay vì đôi co bằng miệng.",
        age12plus: "Không thể cấm tuyệt đối ở tuổi teen. Hãy thương lượng nguyên tắc: sạc điện thoại ngoài phòng ngủ ban đêm, giữ mật khẩu minh bạch vì lý do an toàn, và dạy con nhận diện thuật toán giữ chân người xem của TikTok/YouTube."
      },
      keyTakeaways: [
        "Đừng đòi hỏi trẻ tự thắng thuật toán tỷ đô bằng ý chí suông — hãy thiết kế ranh giới môi trường và công cụ tự khóa.",
        "Luật màn hình chỉ hiệu lực khi bố mẹ cũng tuân thủ ở 3 vùng cấm: bàn ăn, phòng ngủ và giờ trò chuyện.",
        "Chuyển tiếp êm bằng quy tắc \"báo trước 5 phút\" và có một hoạt động thay thế hấp dẫn ngoài đời thực."
      ],
      action: "Tối nay, cùng vợ (và con nếu trên 6 tuổi) thống nhất 2 \"Vùng cấm màn hình\" áp dụng cho cả bố mẹ lẫn con, và kiểm tra lại cài đặt Screen Time / Google Family Link trên thiết bị con hay dùng.",
      questions: [
        q("Tại sao việc dùng tính năng khóa giờ tự động (Family Link / Screen Time) lại giảm xung đột hơn việc bố mẹ tự canh giờ rồi giật máy?", [
          "Vì bố mẹ đỡ phải nhớ giờ",
          "Vì giới hạn trở thành quy tắc khách quan đã thống nhất trước, tránh biến bố thành \"kẻ phản diện\" cướp máy của con",
          "Vì trẻ con sợ công nghệ hơn sợ bố mẹ",
          "Vì giúp tiết kiệm pin thiết bị"
        ], 1, "Khi máy tự thông báo còn 5 phút và tự khóa đúng giờ đã ký thỏa thuận, con không còn chỗ để mặc cả hay đổ giận sang bố mẹ."),
        q("Đâu là cách tốt nhất để chuyển con ra khỏi màn hình mà ít gây cáu gắt nhất?", [
          "Tắt phụt Wi-Fi hoặc giật máy bất ngờ để con không kịp phản ứng",
          "Hứa \"tắt máy đi bố cho ăn kẹo\" mỗi lần đòi máy",
          "Ngồi cạnh quan sát 1–2 phút, báo trước \"còn 5 phút nữa\", rồi gợi ý một hoạt động vui ngay sau đó",
          "Cho con xem đến lúc tự chán rồi ngủ quên"
        ], 2, "Báo trước 5 phút giúp não con có vùng đệm chuyển pha, còn hoạt động thay thế hấp dẫn giúp lấp khoảng trống dopamine sau khi tắt máy."),
        q("Loại nội dung màn hình nào ảnh hưởng tiêu cực nhất đến khả năng tập trung sâu của trẻ?", [
          "Lướt liên tục các video ngắn 15–30 giây (Shorts/TikTok) tự động phát nối tiếp",
          "Xem một bộ phim tài liệu thiên nhiên dài 30 phút cùng bố",
          "Dùng ứng dụng học vẽ hoặc lập trình kéo thả có tương tác",
          "Gọi video trò chuyện với ông bà"
        ], 0, "Short-form video cuộn vô tận rèn cho não trẻ thói quen đòi hỏi kích thích tức thì sau vài giây, làm suy giảm sức bền tập trung khi đọc sách hay làm bài tập."),
        q("Con 11 tuổi thắc mắc: \"Sao bố cấm con xem điện thoại trên giường mà tối nào bố cũng nằm lướt máy?\". Phản ứng nào xây dựng uy tín tốt nhất?", [
          "\"Bố là người lớn, bố làm việc khác với con xem chơi!\"",
          "Giấu điện thoại dưới gối để con không thấy nữa",
          "\"Không nói nhiều, đi ngủ ngay!\"",
          "\"Con nói đúng đấy, bố cũng hay bị dính máy buổi tối. Từ hôm nay cả hai bố con cùng cắm sạc điện thoại ngoài phòng ngủ từ 21h30 nhé!\""
        ], 3, "Trẻ học bằng mắt nhiều hơn bằng tai. Khi bạn thừa nhận và cùng sửa với con, con sẽ tuân thủ quy tắc tự nguyện hơn gấp nhiều lần."),
        q("Đi ăn nhà hàng cùng gia đình, con 5 tuổi bắt đầu chán và đòi điện thoại trong lúc chờ đồ ăn. Giải pháp thay thế thông minh nào nên chuẩn bị sẵn?", [
          "Đưa ngay điện thoại bật YouTube cho yên tĩnh",
          "Mang theo một cuốn sổ vẽ nhỏ, bộ sticker, hoặc chơi trò \"đoán đồ vật quanh phòng\" cùng con trong 10 phút chờ món",
          "Quát con ngồi im không được nhúc nhích",
          "Không bao giờ cho con đi ăn ngoài nữa"
        ], 1, "Chuẩn bị sẵn \"bộ đồ chơi bỏ túi\" hoặc trò chơi tương tác ngắn giúp con học cách chịu đựng sự chờ đợi — một kỹ năng cực quý trong kỷ nguyên số.")
      ]
    },
    {
      day: 9,
      module: "KIDS",
      moduleName: "Chuyên đề 2: Kỷ luật Tích cực & Con Kỷ nguyên AI",
      title: "Dạy con dùng AI để tư duy sâu, không để lười (chống lệ thuộc & gian lận học tập)",
      summary: "Là một người bố yêu công nghệ và dùng AI hằng ngày, bạn có lợi thế tuyệt vời để dẫn dắt con bước vào kỷ nguyên AI một cách tỉnh táo. Mục tiêu không phải cấm con đụng vào AI, mà dạy con biến AI thành \"gia sư đặt câu hỏi\" thay vì \"máy làm bài hộ\" khiến não con teo đi.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Các nghiên cứu giáo dục mới nhất cảnh báo hiện tượng *Cognitive Offloading* (ủy thác tư duy): khi học sinh dùng ChatGPT/Gemini để viết trọn bài văn hay giải trọn bài toán, kết quả nộp cô rất đẹp nhưng vùng não xử lý lập luận và trí nhớ dài hạn không hề được rèn luyện. Ngược lại, dùng AI như người phản biện (Socratic tutor) lại tăng tốc độ hiểu sâu đáng kể.",
        "**Cái bẫy hay gặp của bố bận rộn (đam mê AI):** Thấy con hỏi bài khó, bố mở AI gõ prompt lấy đáp án nhanh cho con chép để tiết kiệm thời gian. Vô tình, bạn đang dạy con rằng: \"Khó quá thì đẩy cho máy nghĩ hộ, chỉ cần đáp án cuối cùng.\"",
        "**Cách thực hành nhẹ nhàng:** Đặt nguyên tắc **\"Não con đi trước, AI đi sau\" (Human-First AI)**: (1) Con phải tự viết dàn ý hoặc tự nháp cách giải của mình trước; (2) Dùng AI bằng prompt gia sư (\"Đừng đưa đáp án ngay, hãy chỉ ra bước con làm sai và gợi ý 1 câu hỏi để con tự nghĩ tiếp\"); (3) Luôn kiểm chứng (Fact-check) vì AI có thể \"ảo giác\" (bịa thông tin cực kỳ tự tin)."
      ],
      realCase: "Con 11 tuổi có bài tập làm văn tả cảnh buổi sáng và thuyết trình về năng lượng sạch. Thay vì tự nghĩ, con định gõ thẳng vào AI \"Viết cho em bài văn 300 chữ...\". Anh Thái ngồi cạnh bảo: \"Khoan đã, con tự kể cho bố 3 chi tiết con tự thấy sáng nay trước, rồi mình nhờ AI đóng vai biên tập viên góp ý xem cách diễn đạt nào hay hơn nhé!\"",
      sayInstead: [
        {
          avoid: "Bài này dễ ợt, để bố hỏi AI cho ra đáp án rồi con chép cho nhanh.",
          say: "Con thử viết ra cách hiểu của con trước đi, dù sai cũng không sao. Xong hai bố con mình nhờ AI gợi ý từng bước chứ không xin đáp án sẵn nhé."
        },
        {
          avoid: "Cấm tuyệt đối không được dùng AI làm bài tập!",
          say: "AI là trợ lý rất giỏi, nhưng người làm sếp phải là bộ não của con. Dùng AI để hỏi \"vì sao\" và luyện tập thì rất tốt; chép nguyên xi của AI là tự làm yếu não mình."
        }
      ],
      ageGuide: {
        under6: "Trẻ dưới 6 tuổi chưa cần tự dùng chatbot AI. Bố có thể dùng AI cùng con tạo truyện tranh từ chính ý tưởng nhân vật con nghĩ ra, để con thấy AI là công cụ sáng tạo chứ không phải thứ thay thế trí tưởng tượng.",
        age6to11: "Cùng con thực hành \"AI Gia sư\": dùng AI giải thích hiện tượng khoa học bằng ví dụ đời thường, tạo câu đố ôn tập, hoặc đóng vai nhân vật lịch sử để con phỏng vấn (luôn có bố mẹ đồng hành).",
        age12plus: "Thống nhất bộ quy tắc liêm chính học thuật với AI: không copy-paste nộp bài; biết viết prompt phản biện (\"Hãy tìm 3 lỗ hổng trong lập luận bài viết này của mình\"); và luôn kiểm chứng nguồn tin AI đưa ra."
      },
      keyTakeaways: [
        "Nguyên tắc vàng: \"Não con đi trước, AI đi sau\" — luôn tự nháp ý tưởng trước khi mở công cụ AI.",
        "Dạy con dùng AI làm Gia sư (gợi ý, đặt câu hỏi, phản biện) thay vì Người làm thuê (chép đáp án).",
        "Kỹ năng quan trọng nhất kỷ nguyên AI không phải gõ prompt hoa mỹ, mà là tư duy phản biện và khả năng kiểm chứng sự thật."
      ],
      action: "Cuối tuần này, dành 15 phút ngồi cùng con làm một thí nghiệm vui với AI: chọn một chủ đề con thích (khủng long, vũ trụ, bóng đá, bài học ở lớp) và cùng con thử prompt yêu cầu AI đặt câu hỏi đố ngược thay vì trả lời sẵn.",
      questions: [
        q("Con 12 tuổi cần làm bài thuyết trình về bảo vệ môi trường. Cách dùng AI nào giúp con thực sự phát triển tư duy?", [
          "Con tự liệt kê 3 ý chính mình nghĩ ra, sau đó nhờ AI góp ý cách sắp xếp mạch lạc hơn và đặt 3 câu hỏi phản biện để con tự tập trả lời",
          "Nhờ AI viết trọn bài thuyết trình rồi con học thuộc lòng",
          "Cấm con đụng vào máy tính, chỉ cho chép sách giáo khoa",
          "Nhờ bố dùng AI tạo sẵn slide đẹp rồi con chỉ việc đọc"
        ], 0, "Khi con tự tạo khung ý tưởng trước rồi dùng AI để phản biện và luyện tập, AI trở thành đòn bẩy tư duy thay vì công cụ thay thế tư duy."),
        q("Câu lệnh (prompt) nào đúng tinh thần \"AI Gia sư\" khi con đang bí một bài toán?", [
          "\"Giải chi tiết bài toán này và cho đáp án cuối cùng\"",
          "\"Mình đang làm tới bước này thì bị kẹt. Đừng cho đáp án ngay, hãy giải thích lỗi sai tư duy của mình và gợi ý 1 bước nhỏ tiếp theo\"",
          "\"Tóm tắt nhanh đáp án A, B, C hay D\"",
          "\"Làm hộ mình 5 bài toán giống thế này để nộp cô\""
        ], 1, "Yêu cầu AI không đưa đáp án ngay mà dẫn dắt theo từng bước giữ cho vùng não tư duy của con luôn hoạt động tích cực."),
        q("Vì sao cần dạy con về hiện tượng \"AI ảo giác\" (hallucination) ngay từ khi con bắt đầu tiếp xúc với AI?", [
          "Để con sợ không dám dùng AI nữa",
          "Để con biết AI hay bị lỗi mạng",
          "Vì AI chỉ đúng với tiếng Anh",
          "Để con hiểu AI có thể bịa số liệu, sự kiện lịch sử nghe rất thuyết phục, nên luôn phải kiểm chứng lại bằng sách vở hoặc nguồn uy tín"
        ], 3, "Tư duy kiểm chứng (fact-checking) là vắc-xin trí tuệ quan trọng nhất giúp con không trở thành người tin mù quáng vào máy móc."),
        q("Khi bố bận rộn và con hỏi một câu khó (ví dụ: \"Tại sao bầu trời màu xanh?\"), cách dùng AI cùng con nào mang lại giá trị kết nối cao nhất?", [
          "Đưa điện thoại cho con bảo \"Tự hỏi ChatGPT đi\"",
          "Trả lời đại cho xong chuyện",
          "Đố con đoán thử trước 1 câu, rồi hai bố con cùng hỏi AI giải thích theo kiểu dễ hiểu cho lứa tuổi của con và bàn luận thêm",
          "Bảo con lớn lên học Vật lý sẽ biết"
        ], 2, "Kích thích sự tò mò của con trước rồi cùng khám phá giúp biến công nghệ thành cầu nối giữa hai bố con."),
        q("Rủi ro lớn nhất nếu học sinh thường xuyên dùng AI làm hộ bài tập về nhà là gì?", [
          "Mất dần khả năng tập trung, lập luận độc lập và tự tin vào năng lực thật của bản thân (ủy thác tư duy)",
          "Tốn tiền mua gói tài khoản AI",
          "Chữ viết tay bị xấu đi",
          "Máy tính nhanh hết pin"
        ], 0, "Điểm số giả tạo từ việc chép AI sẽ tạo ra khoảng trống năng lực thật, khiến con càng ngày càng lệ thuộc và lo âu khi phải tự thi cử hay giải quyết vấn đề ngoài đời.")
      ]
    },
    {
      day: 10,
      module: "KIDS",
      moduleName: "Chuyên đề 2: Kỷ luật Tích cực & Con Kỷ nguyên AI",
      title: "Lá chắn an toàn số cho con: Riêng tư, bắt nạt mạng, deepfake & lừa đảo online",
      summary: "Thế hệ con cái chúng ta lớn lên trong môi trường mà lừa đảo giả giọng AI, deepfake, người lạ dụ dỗ trong game và bắt nạt mạng chỉ cách một cú chạm. Bạn không thể theo sau con mãi trên Internet — nhưng bạn có thể trang bị cho con \"lá chắn nhận thức\" và giữ mình làm nơi đầu tiên con dám chạy tới khi gặp chuyện.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Trên không gian mạng, trẻ em thường mắc kẹt vì hai lý do: (1) Chưa nhận thức được \"dấu chân số\" (một bức ảnh hay thông tin cá nhân đăng lên sẽ tồn tại mãi), và (2) **Sợ bị bố mẹ mắng hoặc tịch thu máy** nên khi bị đe dọa, lừa nạp tiền game hay bắt nạt mạng, trẻ chọn cách giấu nhẹm và tự chịu đựng một mình.",
        "**Cái bẫy hay gặp của bố bận rộn:** Một là vô tư đăng ảnh con kèm đồng phục có tên trường, lịch sinh hoạt, thậm chí ảnh con lúc nhạy cảm lên mạng xã hội (*Sharenting*). Hai là phản ứng quá gay gắt khi con lỡ click link lạ hay bị lừa — khiến con khóa chặt cánh cửa chia sẻ vào lần sau.",
        "**Cách thực hành nhẹ nhàng:** Xây dựng **3 Lá Chắn An Toàn Số**: (1) **Quy tắc 4 KHÔNG tiết lộ** với người lạ online (Tên trường/địa chỉ – Số điện thoại – Ảnh cá nhân – Mật khẩu/OTP); (2) **Mật khẩu An toàn Gia đình** (Family Safe Word) để chống lừa đảo giả giọng/deepfake gọi điện báo \"bố/mẹ bị tai nạn cần chuyển tiền hoặc ra ngoài gặp người lạ\"; (3) **Cam kết \"Không mắng trước khi cứu\"**: hễ gặp điều gì kỳ lạ, đáng sợ hay lỡ làm sai trên mạng, con báo bố ngay, bố sẽ bảo vệ con trước tiên."
      ],
      realCase: "Một cậu bé 10 tuổi chơi game online kết bạn với một \"anh lớp 8\" rất tốt bụng, hay tặng vật phẩm rồi hỏi tên trường, giờ tan học và xin chụp ảnh gửi qua chat. Nhờ trước đó bố đã tập diễn tình huống \"người lạ ngọt ngào trên mạng\", cậu bé dừng lại và mang máy ra hỏi bố ngay lập tức.",
      sayInstead: [
        {
          avoid: "Sao con ngu thế, cái link lừa đảo rõ mồn một mà cũng bấm vào! Thu máy luôn!",
          say: "Cảm ơn con đã dũng cảm nói ngay với bố. Bọn lừa đảo thiết kế rất tinh vi, người lớn đôi khi cũng suýt dính. Bố con mình cùng xử lý khóa tài khoản trước, rồi xem dấu hiệu nhận biết nhé."
        },
        {
          avoid: "Chơi game toàn lũ xấu, cấm kết bạn với ai trên mạng hết!",
          say: "Người lạ trên mạng có thể dùng ảnh đại diện và giọng nói giả. Nên nguyên tắc của nhà mình là: không bao giờ chia sẻ tên trường, địa chỉ, ảnh thật hay gặp riêng ai quen qua mạng khi chưa có bố mẹ."
        }
      ],
      ageGuide: {
        under6: "Trách nhiệm nằm ở bố mẹ: không đăng ảnh con mặc đồng phục lộ tên trường, ảnh nhạy cảm hoặc lịch trình đi học lên Facebook/Zalo công khai (hạn chế Sharenting).",
        age6to11: "Đóng vai tập diễn 3 tình huống: (1) Người lạ trong game hỏi thông tin/tặng quà, (2) Pop-up báo trúng thưởng, (3) Bắt gặp hình ảnh đáng sợ. Quy ước: thấy lạ là úp máy gọi bố mẹ ngay.",
        age12plus: "Trao đổi thẳng thắn về deepfake, lừa đảo giả giọng AI, bắt nạt mạng (cyberbullying) và quyền riêng tư hình ảnh. Thiết lập \"Mật khẩu bí mật gia đình\" để xác minh khi có cuộc gọi khẩn cấp bất thường."
      },
      keyTakeaways: [
        "Lá chắn mạnh nhất không phải phần mềm chặn web, mà là niềm tin của con: \"Gặp chuyện trên mạng, chạy về nói với bố sẽ được bảo vệ chứ không bị chửi.\"",
        "Dạy con 4 KHÔNG với người lạ online và thiết lập \"Mật khẩu bí mật gia đình\" chống lừa đảo AI/deepfake.",
        "Chính bố mẹ cần làm gương bảo vệ quyền riêng tư của con (không đăng thông tin trường lớp, hình ảnh nhạy cảm của con lên mạng)."
      ],
      action: "Tối nay, cả nhà cùng đặt một \"Mật khẩu bí mật gia đình\" (ví dụ một từ khóa hài hước chỉ nhà mình biết) để xác minh khi có ai gọi điện/nhắn tin tự xưng người thân nhờ việc gấp, và dặn con cam kết: gặp gì lạ trên mạng cứ báo bố ngay, không bị mắng.",
      questions: [
        q("Con 10 tuổi hốt hoảng chạy ra thú nhận vừa lỡ bấm vào đường link \"nhận kim cương miễn phí\" trong game và nhập mật khẩu tài khoản. Phản ứng đầu tiên của bạn nên là gì?", [
          "Quát mắng con dại dột và thu luôn iPad để trừng phạt",
          "Cấm con chơi mọi trò chơi điện tử vĩnh viễn",
          "Cười bảo không sao đâu rồi bỏ qua không cần đổi mật khẩu",
          "Khen con đã báo ngay, bình tĩnh đổi mật khẩu/kiểm tra bảo mật cùng con trước, rồi mới nhẹ nhàng phân tích chiêu trò lừa đảo"
        ], 3, "Nếu bạn quát mắng ngay lần đầu con thú nhận, lần sau gặp nguy hiểm lớn hơn con sẽ giấu nhẹm. Bảo vệ và giữ niềm tin luôn là ưu tiên số 1."),
        q("Công dụng thực tế của \"Mật khẩu bí mật gia đình\" (Family Safe Word) trong kỷ nguyên AI là gì?", [
          "Để mở khóa Wi-Fi trong nhà",
          "Để đăng nhập vào trường học của con",
          "Để xác minh thật – giả khi nhận cuộc gọi khẩn cấp bị nghi ngờ là lừa đảo giả giọng AI hoặc deepfake video",
          "Để con nhớ mật khẩu điện thoại của bố"
        ], 2, "Công nghệ AI có thể giả giọng nói và khuôn mặt chỉ từ vài giây video trên mạng xã hội; một mật khẩu bí mật chỉ nội bộ gia đình biết sẽ lập tức vạch trần kịch bản lừa đảo."),
        q("Thói quen nào của chính bố mẹ (Sharenting) có thể vô tình tạo rủi ro an toàn cho con?", [
          "Chụp ảnh gia đình lưu trong album riêng tư trên máy",
          "Đăng công khai ảnh con mặc đồng phục rõ tên trường, lớp, kèm check-in địa điểm và giờ đón con hằng ngày",
          "Gửi ảnh con vào nhóm gia đình chỉ có ông bà nội ngoại",
          "Hỏi ý kiến con trước khi đăng một bức ảnh con lên Facebook"
        ], 1, "Thông tin tên trường, lớp và lịch trình công khai là dữ liệu vàng cho kẻ xấu xây dựng kịch bản lừa đảo hoặc tiếp cận con ngoài đời thực."),
        q("Con 13 tuổi kể rằng một nhóm bạn trong lớp lập group chat nói xấu và chế ảnh trêu chọc con. Bạn nên đồng hành thế nào?", [
          "Lắng nghe trọn vẹn, lưu lại bằng chứng (ảnh chụp màn hình), trấn an con không có lỗi, rồi cùng con bàn cách phối hợp với giáo viên/nhà trường xử lý",
          "Bảo con: \"Kệ chúng nó, tập trung học đi, chuyện trẻ con chấp làm gì!\"",
          "Nhắn tin chửi thẳng các bạn kia trong nhóm chat ngay lập tức",
          "Xóa hết tài khoản mạng xã hội của con để cắt đứt liên lạc"
        ], 0, "Bắt nạt mạng gây tổn thương tâm lý rất sâu. Con cần được tin tưởng, bảo vệ bài bản (lưu bằng chứng, phối hợp nhà trường) thay vì bị xem nhẹ hay xử lý bốc đồng."),
        q("Trong quy tắc \"4 KHÔNG tiết lộ\" với người lạ trên mạng, nhóm thông tin nào sau đây con cần bảo vệ tuyệt đối?", [
          "Tên món ăn yêu thích và bộ phim hoạt hình thích xem",
          "Tên môn thể thao con hay chơi",
          "Tên nhân vật siêu nhân con thích",
          "Địa chỉ nhà, tên trường học, số điện thoại, ảnh cá nhân và mật khẩu/mã OTP"
        ], 3, "Bốn nhóm thông tin định danh và bảo mật này giúp ngăn chặn cả rủi ro mất tài khoản lẫn rủi ro tiếp cận ngoài đời thực.")
      ]
    },
    {
      day: 11,
      module: "HOME",
      moduleName: "Chuyên đề 3: Hôn nhân Bền vững & Văn hóa Gia đình",
      title: "Gỡ bẫy \"Ông chồng sửa lỗi\" (Fix-it Trap): Nghe vợ giãi bày mà không lao vào tư vấn giải pháp",
      summary: "Là một nhà quản lý, bản năng của bạn khi thấy vấn đề là phân tích nguyên nhân và đưa ngay giải pháp trong 30 giây. Nhưng trong hôn nhân, khi vợ đang mệt mỏi kể chuyện, việc bạn lao vào \"tư vấn sửa lỗi\" lại khiến vợ cảm thấy không được thấu hiểu và chỉ muốn ngừng nói chuyện.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tiến sĩ John Gottman (Viện nghiên cứu Hôn nhân Gottman) gọi những lời than thở, kể chuyện nhỏ hằng ngày của bạn đời là *\"Bids for Connection\"* (Lời mời kết nối). Những cặp đôi hạnh phúc bền vững đáp lại lời mời này (*Turn Toward*) tới 86% số lần. Khi vợ kể \"Hôm nay ở cơ quan mệt quá\" hay \"Con hôm nay quấy quá\", 80% nhu cầu lúc đó là **được lắng nghe và đồng cảm**, không phải nghe một bài giảng quản trị.",
        "**Cái bẫy hay gặp của người chồng làm quản lý:** Vợ mới kể được 2 câu, bạn đã cắt ngang: \"Sao em không làm thế này?\", \"Em cả nghĩ quá rồi, chuyện nhỏ xíu mà!\", hoặc \"Lần trước anh đã bảo em rồi\". Bạn nghĩ mình đang giúp vợ giải quyết vấn đề, nhưng vợ lại nghe thấy: \"Anh đang chê em kém và muốn kết thúc câu chuyện cho nhanh.\"",
        "**Cách thực hành nhẹ nhàng:** Dùng câu hỏi phép màu trước khi tư vấn: **\"Em đang muốn anh chỉ ngồi nghe để xả cho nhẹ lòng, hay muốn hai vợ chồng mình cùng nghĩ cách xử lý?\"**. Trong 5 phút đầu, chỉ làm 3 việc: gác điện thoại, giữ ánh mắt ấm áp, và gọi tên cảm xúc của vợ (\"Nghe thôi anh đã thấy mệt thay em rồi\")."
      ],
      realCase: "Buổi tối vợ anh Thái than: \"Hôm nay đồng nghiệp đẩy việc sang em, về nhà con lại đổ hết bát canh, em ức chế muốn khóc luôn!\" Anh Thái phản xạ ngay kiểu QLKV: \"Ai bảo em hiền quá cứ nhận việc, mai em từ chối thẳng đi! Còn con ăn thì em đừng để bát đầy quá.\" Vợ im bặt, quay đi rửa bát không nói thêm câu nào nữa.",
      sayInstead: [
        {
          avoid: "Chuyện có thế mà cũng buồn, em cứ nói thẳng với người ta là xong chứ có gì đâu!",
          say: "Nghe thôi anh đã thấy ấm ức và mệt thay em rồi. Hôm nay một mình em gánh bao nhiêu thứ như thế, lại đây anh ôm cái đã."
        },
        {
          avoid: "Thế bây giờ em làm theo 3 bước này đi...",
          say: "Em cứ xả hết ra đi anh nghe. Xong lúc nào em muốn hai vợ chồng cùng bàn cách xử lý vụ này thì bảo anh nhé."
        }
      ],
      ageGuide: {
        under6: "Trẻ nhỏ cảm nhận bầu không khí hôn nhân như nhiệt độ trong phòng. Khi thấy bố lắng nghe và ôm mẹ lúc mẹ mệt, con học được bài học đầu tiên về sự dịu dàng.",
        age6to11: "Con quan sát cách bố đối xử với cảm xúc của mẹ để hình thành khuôn mẫu tôn trọng người khác — đặc biệt cách con trai sau này cư xử với phụ nữ và con gái kỳ vọng được yêu thương.",
        age12plus: "Trẻ tuổi teen rất tinh ý: nếu thấy bố mẹ biết lắng nghe nhau thay vì dạy đời nhau, con cũng sẽ tin tưởng tìm đến bố mẹ khi con gặp chuyện buồn ở trường."
      },
      keyTakeaways: [
        "Khi vợ giãi bày, hãy đồng cảm cảm xúc trước — chỉ đưa giải pháp khi vợ thực sự cần hoặc gật đầu.",
        "Hỏi một câu cực kỳ hiệu quả: \"Em muốn anh lắng nghe cho nhẹ lòng hay cùng tìm giải pháp?\"",
        "Đừng bao giờ thu nhỏ nỗi buồn của vợ bằng câu \"Chuyện nhỏ xíu mà cũng nghĩ\"."
      ],
      action: "Tối nay, khi vợ kể bất kỳ chuyện gì trong ngày (dù nhỏ), hãy cất điện thoại, không đưa ra bất kỳ lời khuyên hay giải pháp nào trong suốt 5 phút đầu — chỉ lắng nghe, gật đầu và xác nhận cảm xúc của vợ.",
      questions: [
        q("Vợ bạn vừa kể với giọng rất mệt mỏi về việc bị một đồng nghiệp nói xấu sau lưng. Phản ứng đầu tiên nào giúp kết nối hôn nhân tốt nhất?", [
          "\"Em cứ quan tâm lời thiên hạ làm gì, bơ đi mà sống!\"",
          "\"Nghe bực thật đấy, chắc em khó chịu cả buổi chiều nay rồi. Em kể thêm đi anh nghe\"",
          "\"Hay em cũng nói lại cho sếp biết, để anh bày cách xử lý cho\"",
          "\"Ở chỗ anh 14 PGD chuyện này còn nhiều gấp mười, bình thường thôi em\""
        ], 1, "Công nhận cảm xúc ấm ức của vợ trước giúp vợ cảm thấy mình có đồng minh. So sánh nỗi khổ (\"chỗ anh còn khổ hơn\") là cách nhanh nhất dập tắt cuộc trò chuyện."),
        q("Vì sao nhiều ông chồng làm quản lý rất dễ rơi vào \"Fix-it Trap\" (Bẫy sửa lỗi) khi nói chuyện với vợ?", [
          "Vì thói quen nghề nghiệp huấn luyện não họ nhảy ngay sang phân tích nguyên nhân và đưa giải pháp tối ưu, bỏ qua bước đồng cảm cảm xúc",
          "Vì họ không yêu vợ",
          "Vì họ không biết cách lắng nghe nhân viên",
          "Vì phụ nữ không bao giờ cần giải pháp"
        ], 0, "Bản năng sửa lỗi xuất phát từ ý tốt muốn giúp vợ hết khổ, nhưng nếu nhảy cóc qua bước lắng nghe thì lại gây tác dụng ngược."),
        q("Câu hỏi nào được xem là \"chìa khóa vàng\" giúp bạn biết chính xác vợ đang cần gì lúc giãi bày?", [
          "\"Thế rốt cuộc em muốn anh làm gì bây giờ?\"",
          "\"Em kể nhanh lên xem vấn đề cốt lõi là gì?\"",
          "\"Em đang muốn anh chỉ ngồi nghe và ôm em cho nhẹ lòng, hay muốn hai vợ chồng mình cùng nghĩ cách giải quyết?\"",
          "\"Em có chắc là lỗi không phải tại em không?\""
        ], 2, "Câu hỏi này vừa ấm áp vừa minh bạch, giúp hai vợ chồng đồng bộ kỳ vọng ngay lập tức mà không hiểu lầm nhau."),
        q("Theo TS. John Gottman, hành động \"Turn Toward\" (Quay về phía lời mời kết nối) trong đời sống vợ chồng là gì?", [
          "Tổ chức kỷ niệm ngày cưới thật hoành tráng mỗi năm một lần",
          "Chuyển toàn bộ lương cho vợ quản lý",
          "Luôn đồng ý với mọi quyết định của vợ dù mình thấy sai",
          "Đáp lại những tín hiệu nhỏ hằng ngày của bạn đời (một tiếng thở dài, một câu kể chuyện, một cái chạm tay) bằng sự chú ý ấm áp"
        ], 3, "Hôn nhân bền vững được xây bằng hàng nghìn khoảnh khắc \"quay về phía nhau\" nho nhỏ mỗi ngày, không phải chỉ vài dịp lễ lớn."),
        q("Sau khi bạn đã lắng nghe đồng cảm 10 phút, vợ hỏi: \"Theo anh vụ này em nên làm sao?\". Lúc này bạn nên làm gì?", [
          "Tiếp tục chỉ im lặng gật đầu không nói gì",
          "Lúc này mới chia sẻ góc nhìn/gợi ý nhẹ nhàng dưới dạng lựa chọn để vợ tự quyết, giữ thái độ đồng đội",
          "Nhân cơ hội giảng cho vợ một bài học dài về kỹ năng giao tiếp",
          "Gọi điện trực tiếp cho sếp của vợ để giải quyết hộ"
        ], 1, "Khi vợ đã xả xong cảm xúc và chủ động hỏi ý kiến, góc nhìn sắc bén của một nhà quản lý lúc này sẽ phát huy tác dụng tuyệt vời nhất.")
      ]
    },
    {
      day: 12,
      module: "HOME",
      moduleName: "Chuyên đề 3: Hôn nhân Bền vững & Văn hóa Gia đình",
      title: "Chia sẻ Tải nhận thức (Mental Load): Từ \"bảo gì làm nấy\" sang đồng sở hữu việc nhà",
      summary: "Nhiều ông chồng rất chịu khó phụ vợ rửa bát, đổ rác nhưng vợ vẫn thấy kiệt sức và tủi thân. Nguyên nhân nằm ở \"Tải nhận thức\" (Mental Load) — toàn bộ công việc vô hình như nhớ lịch tiêm, nghĩ tối nay ăn gì, kiểm tra dầu ăn sắp hết, nhớ sinh nhật nội ngoại... đều dồn lên một mình vợ làm \"quản lý dự án\".",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Xã hội học định nghĩa *Mental Load* (hay Cognitive Labor) là gánh nặng lập kế hoạch, theo dõi, dự báo và nhắc nhở mọi việc vận hành trong gia đình. Nếu chồng chỉ nói \"Em cứ bảo gì anh làm nấy\", thì chồng đang đóng vai **nhân viên chờ giao việc**, còn vợ vẫn phải gánh 100% vai trò **giám đốc vận hành** (mà việc nhắc chồng đôi khi còn mệt hơn tự làm).",
        "**Cái bẫy hay gặp của người chồng bận rộn:** Vì đi làm áp lực và kiếm thu nhập chính, bạn dễ nghĩ \"anh phụ rửa bát cuối tuần là tốt lắm rồi\". Nhưng sự công bằng trong gia đình không đo bằng ai rửa nhiều bát hơn, mà đo bằng việc **ai cũng được có thời gian nghỉ ngơi thực sự** và cả hai cùng chủ động sở hữu đầu việc.",
        "**Cách thực hành nhẹ nhàng:** Áp dụng cơ chế **Đồng sở hữu trọn gói (Full Ownership)** như khi bạn phân quyền cho TPGD: chồng nhận hẳn 2–3 mảng cố định từ A đến Z (nghĩ – mua – làm – kiểm tra) mà vợ không cần nhắc một câu nào. Ví dụ: mảng Hóa đơn/Điện nước/Sửa chữa + Đưa đón & tắm cho con buổi tối + Lên kế hoạch ăn chơi cuối tuần. Dùng một lịch Google Calendar chung cho cả hai vợ chồng."
      ],
      realCase: "Anh Thái rất thương vợ, cuối tuần nào cũng bảo: \"Hôm nay có việc gì cần làm em cứ liệt kê ra anh làm cho!\" Nhưng vợ anh thở dài: \"Em không muốn lúc nào cũng phải làm người sai việc anh ạ, nhiều khi em chỉ ước thấy bình nước hết hay con sắp hết bỉm thì anh tự để ý đặt luôn giúp em.\"",
      sayInstead: [
        {
          avoid: "Em muốn anh làm gì thì cứ bảo, anh có ngại làm đâu mà em cứ kêu mệt!",
          say: "Anh nhận ra lâu nay em phải nhớ quá nhiều thứ trong đầu. Từ tuần này mảng hóa đơn, đổ rác, tắm con và đặt đồ dùng định kỳ để anh ôm trọn gói, em xóa hẳn khỏi đầu nhé."
        },
        {
          avoid: "Hôm nay anh vừa phụ em rửa bát với lau nhà rồi đấy nhé!",
          say: "Nhà này là của chung hai vợ chồng, anh dọn xong bếp rồi, em vào nghỉ đi."
        }
      ],
      ageGuide: {
        under6: "Khi thấy bố tự giác dọn bàn ăn, phơi đồ hay chăm sóc cây mà không cần mẹ nhắc, trẻ nhỏ tiếp nhận một cách tự nhiên rằng việc nhà là trách nhiệm của tất cả mọi người.",
        age6to11: "Bắt đầu giao cho con 1–2 \"đầu việc sở hữu riêng\" phù hợp tuổi (tưới cây, sắp đũa bát, tự dọn bàn học) để cả nhà cùng vận hành như một đội.",
        age12plus: "Trẻ tuổi teen học cách nhìn nhận bình đẳng giới rất thực tế từ chính phân công việc nhà của bố mẹ — đặc biệt quan trọng để con không mang định kiến \"việc nhà là của phụ nữ\" vào hôn nhân sau này."
      },
      keyTakeaways: [
        "Đừng dùng từ \"phụ vợ việc nhà\" — nhà là của chung, cả hai là đồng sở hữu.",
        "\"Bảo gì làm nấy\" vẫn đẩy 100% gánh nặng quản lý (Mental Load) lên đầu vợ.",
        "Nhận trọn gói 2–3 đầu việc cố định (từ nhớ lịch, mua sắm đến thực thi) sẽ giải phóng tâm trí cho vợ gấp nhiều lần việc thỉnh thoảng làm theo yêu cầu."
      ],
      action: "Tối nay, ngồi với vợ 10 phút để chọn ra 2–3 đầu việc trong nhà bạn sẽ nhận \"sở hữu trọn gói 100%\" (tự nhớ, tự làm, không cần vợ nhắc) và tạo một lịch Google Calendar chung cho các mốc quan trọng của gia đình.",
      questions: [
        q("\"Tải nhận thức\" (Mental Load) trong gia đình thực chất là gì?", [
          "Là số lượng việc chân tay nặng nhọc như bê đồ, sửa điện",
          "Là áp lực kiếm tiền của người trụ cột",
          "Là gánh nặng vô hình của việc phải nhớ, lập kế hoạch, theo dõi và nhắc nhở mọi thứ để gia đình vận hành trơn tru",
          "Là việc phải học kèm cho con mỗi tối"
        ], 2, "Mental Load mệt mỏi không phải ở động tác tay chân, mà ở việc bộ não luôn phải chạy ngầm hàng chục đầu việc không bao giờ tắt."),
        q("Tại sao câu nói nghe rất thiện chí \"Em cần gì cứ bảo anh làm\" đôi khi vẫn khiến vợ thấy mệt mỏi?", [
          "Vì vợ không thích nhờ chồng",
          "Vì câu nói đó thiếu lễ phép",
          "Vì chồng thường làm chậm hơn vợ",
          "Vì vợ vẫn phải giữ vai trò \"quản lý dự án\": tự nhớ việc, tự chia việc và tự nhắc chồng làm"
        ], 3, "Chuyển từ \"chờ giao việc\" sang \"tự sở hữu trọn gói một số mảng\" mới thực sự san sẻ gánh nặng tâm trí cho bạn đời."),
        q("Cách phân công nào sau đây thể hiện đúng tinh thần \"Đồng sở hữu trọn gói\" (Full Ownership)?", [
          "Chồng nhận trọn gói khâu tắm và đọc truyện trước giờ ngủ cho con: tự canh giờ, tự chuẩn bị đồ, tự dọn phòng tắm sau khi xong",
          "Vợ nhắc \"Tắm cho con đi\" thì chồng đi tắm, vợ phải chuẩn bị sẵn quần áo khăn tắm",
          "Chồng hỏi vợ \"Tối nay ăn gì để anh đi mua?\"",
          "Cuối tháng chồng đưa thêm tiền thuê giúp việc còn mình không đụng tay vào việc gì"
        ], 0, "Full Ownership nghĩa là sở hữu trọn quy trình (canh giờ – chuẩn bị – làm – dọn dẹp) để vợ có thể hoàn toàn yên tâm \"xóa việc đó khỏi bộ nhớ\"."),
        q("Công cụ công nghệ đơn giản nào một người chồng yêu công nghệ nên áp dụng ngay để giảm Mental Load cho vợ?", [
          "Bắt vợ gửi báo cáo công việc nhà cuối tuần bằng Excel",
          "Tạo lịch Google Calendar chung (lịch tiêm, họp phụ huynh, sinh nhật nội ngoại, đóng tiền học) và danh sách mua sắm đồng bộ",
          "Cài camera theo dõi việc nhà",
          "Lập nhóm Zalo riêng chỉ để vợ nhắn sai việc"
        ], 1, "Lịch chung và checklist mua sắm dùng chung giúp thông tin minh bạch, ai cũng nhìn thấy và chủ động xử lý được mà không cần nhắc nhở qua lại."),
        q("Thước đo công bằng bền vững nhất trong một gia đình có cả hai vợ chồng cùng bận rộn là gì?", [
          "Chia đôi chính xác 50/50 từng cái bát và từng đồng tiền",
          "Ai kiếm nhiều tiền hơn thì không phải làm việc nhà",
          "Cả hai vợ chồng đều có khoảng thời gian nghỉ ngơi, tái tạo năng lượng tương đương nhau mỗi tuần",
          "Người nào ở nhà nhiều hơn thì tự lo toàn bộ"
        ], 2, "Công bằng thực sự trong hôn nhân được đo bằng \"thời gian nghỉ ngơi bình đẳng\" và cảm giác được đồng hành, không phải bảng tính chi li.")
      ]
    },
    {
      day: 13,
      module: "HOME",
      moduleName: "Chuyên đề 3: Hôn nhân Bền vững & Văn hóa Gia đình",
      title: "Nghệ thuật cãi đúng & \"Sửa chữa nhanh\" (Repair Attempt) trong 24 giờ, không chiến tranh lạnh",
      summary: "Hôn nhân hạnh phúc không phải là hôn nhân không bao giờ cãi nhau — mà là hai người biết cách cãi để hiểu nhau hơn thay vì làm nhau tổn thương, và luôn có cơ chế \"Sửa chữa nhanh\" trong vòng 24 giờ thay vì im lặng chiến tranh lạnh nhiều ngày.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Qua 40 năm nghiên cứu hơn 3.000 cặp đôi, TS. John Gottman chỉ ra **\"Tứ Kỵ Sĩ\" (Four Horsemen)** hủy hoại hôn nhân: (1) *Chỉ trích nhân cách* (\"Anh/Em lúc nào cũng ích kỷ\"), (2) *Khinh thường/mỉa mai* (độc hại nhất!), (3) *Phòng thủ đổ lỗi*, và (4) *Bức tường đá* (im lặng bỏ đi, chiến tranh lạnh). Yếu tố dự báo cặp đôi sống hạnh phúc lâu dài không phải là ít xung đột, mà là khả năng thực hiện **Repair Attempt** (Nỗ lực sửa chữa) kịp thời.",
        "**Cái bẫy hay gặp của người chồng bận rộn:** Một là dùng lý lẽ sắc bén như tranh luận công việc để \"thắng\" vợ — nhưng trong hôn nhân, nếu bạn thắng cuộc cãi vã mà vợ tổn thương thì cả hai cùng thua. Hai là chọn \"chiến tranh lạnh\" (stonewalling) vì nghĩ im lặng cho đỡ cãi, nhưng thực chất sự im lặng kéo dài khiến bạn đời cảm thấy bị bỏ rơi.",
        "**Cách thực hành nhẹ nhàng:** Áp dụng 3 quy tắc vàng: (1) **Khởi đầu mềm** (Soft Startup) dùng câu \"Anh cảm thấy...\" thay vì \"Em lúc nào cũng...\"; (2) **Tạm dừng 20 phút có hẹn quay lại** khi tim đập trên 100 nhịp/phút (\"Anh đang hơi nóng, cho anh 20 phút hạ nhiệt rồi mình nói tiếp, anh không bỏ đi đâu\"); (3) **Nguyên tắc 24 giờ**: không để chiến tranh lạnh qua đêm hôm sau — ai bình tĩnh trước thì chìa tay trước bằng một câu Repair Attempt nhỏ (pha ly nước, chạm vai, nói \"Hai mình cùng một phe mà\")."
      ],
      realCase: "Hai vợ chồng bất đồng chuyện chi tiêu biếu quà hai bên gia đình. Trong lúc nóng giận, cả hai nói mấy câu hơi nặng lời rồi im lặng. Trước đây anh Thái hay giữ cái tôi, chiến tranh lạnh tận 3 ngày. Lần này, 2 tiếng sau khi đã hạ nhiệt, anh pha cốc trà gừng mang ra cho vợ rồi cười nhẹ: \"Lúc nãy giọng anh hơi gắt, anh xin lỗi. Hai vợ chồng mình cùng một phe, ngồi tính lại cho cả hai cùng thoải mái nhé.\"",
      sayInstead: [
        {
          avoid: "Em lúc nào cũng vô lý và chỉ nghĩ cho nhà em thôi!",
          say: "Anh đang hơi căng thẳng về khoản chi tháng này, anh muốn hai vợ chồng mình ngồi xem lại ngân sách để cân bằng cho cả hai bên."
        },
        {
          avoid: "(Im lặng đi thẳng vào phòng, 3 ngày không nói chuyện)",
          say: "Lúc này anh đang khá nóng, sợ nói lời làm em tổn thương. Cho anh 20 phút ra ngoài hít thở, 9h mình ngồi nói tiếp nhẹ nhàng nhé."
        }
      ],
      ageGuide: {
        under6: "Tránh cãi nhau lớn tiếng trước mặt trẻ nhỏ. Nếu con lỡ chứng kiến bố mẹ căng thẳng, hãy nhớ để con thấy cảnh bố mẹ làm hòa sau đó để con biết xung đột có thể được chữa lành.",
        age6to11: "Trẻ ở tuổi này rất dễ tự trách \"bố mẹ cãi nhau là tại mình\". Hãy trấn an con rõ ràng: \"Bố mẹ đang bất đồng chuyện người lớn, không phải tại con, và bố mẹ đang tự giải quyết.\"",
        age12plus: "Nhìn thấy bố mẹ bất đồng nhưng vẫn tôn trọng nhau, không xúc phạm và biết chủ động làm hòa là lớp học kỹ năng giải quyết xung đột tốt nhất cho con trước khi bước vào đời."
      },
      keyTakeaways: [
        "Trong hôn nhân, mục tiêu của tranh luận là \"hai ta chống lại vấn đề\", không phải \"anh chống lại em\".",
        "Tránh xa sự mỉa mai/khinh thường và chiến tranh lạnh kéo dài — hãy dùng \"tạm dừng 20 phút có hẹn quay lại\".",
        "Người chủ động chìa tay làm hòa (Repair Attempt) không phải người thua, mà là người bản lĩnh hơn."
      ],
      action: "Cùng vợ thống nhất một \"Tín hiệu Tạm dừng\" (Time-out signal) hài hước khi hai người bắt đầu nóng nảy (ví dụ: giơ chữ T hoặc nói \"Hạ nhiệt 20 phút nhé!\") và quy ước không kéo chiến tranh lạnh quá 24 giờ.",
      questions: [
        q("Theo nghiên cứu của TS. John Gottman, hành vi nào trong \"Tứ Kỵ Sĩ\" có sức tàn phá hôn nhân mạnh nhất?", [
          "Sự khinh thường, mỉa mai, trợn mắt hoặc chê bai nhân cách bạn đời",
          "Bất đồng quan điểm về tiền bạc",
          "Xin tạm dừng 20 phút để hạ nhiệt khi đang nóng giận",
          "Nói thẳng cảm xúc buồn của mình"
        ], 0, "Khinh thường (Contempt) gửi đi thông điệp \"tôi ở trên bạn\", ăn mòn sự tôn trọng cốt lõi và là yếu tố dự báo tan vỡ mạnh nhất trong nghiên cứu của Gottman."),
        q("Khi cuộc tranh luận đang lên cao trào và bạn cảm thấy tim đập nhanh, sắp buột miệng nói lời sát thương. Cách xử lý đúng chuẩn khoa học là gì?", [
          "Cố nói cho hết lý lẽ để phân thắng bại ngay lập tức",
          "Đứng dậy bỏ đi biệt tăm không nói một lời để vợ tự suy nghĩ",
          "Nói rõ: \"Anh đang hơi nóng, sợ nói lời làm tổn thương em. Cho anh 20 phút hạ nhiệt, rồi mình ngồi lại nói tiếp nhé\"",
          "Mỉa mai vài câu cho hả giận rồi đi ngủ"
        ], 2, "Nghiên cứu sinh lý học cho thấy cơ thể cần tối thiểu 20 phút để hormone căng thẳng hạ xuống. Báo trước mốc quay lại khác hoàn toàn với việc bỏ đi chiến tranh lạnh."),
        q("Đâu là một ví dụ của \"Khởi đầu mềm\" (Soft Startup) khi bạn muốn góp ý chuyện vợ hay đi ngủ quá muộn?", [
          "\"Em lúc nào cũng ôm điện thoại đến nửa đêm, chẳng biết lo cho sức khỏe gì cả!\"",
          "Im lặng khó chịu cả ngày hôm sau",
          "\"Sao em sống thiếu kỷ luật thế?\"",
          "\"Anh lo cho sức khỏe của em mấy hôm nay thấy em hơi mệt. Mình thử cùng tắt máy đi ngủ trước 23h từ tuần này được không em?\""
        ], 3, "Khởi đầu mềm tập trung vào cảm xúc quan tâm của bản thân và nhu cầu tích cực, không tấn công nhân cách bằng từ \"lúc nào cũng / chẳng bao giờ\"."),
        q("Con 8 tuổi vô tình nghe thấy bố mẹ to tiếng ở phòng khách và tỏ ra lo lắng, sợ hãi. Điều quan trọng nhất bố mẹ nên làm sau khi giải quyết xong là gì?", [
          "Coi như chưa có chuyện gì xảy ra, không nhắc lại nữa",
          "Ôm con, khẳng định chuyện bất đồng không phải lỗi của con, và cho con thấy bố mẹ đã bình tĩnh làm hòa với nhau",
          "Kéo con vào phân xử xem bố đúng hay mẹ đúng",
          "Mắng con vì tội nghe lén người lớn"
        ], 1, "Khi trẻ thấy bố mẹ biết làm hòa sau bất đồng, trẻ học được sự an tâm và niềm tin rằng tình yêu không biến mất chỉ vì một lần tranh cãi."),
        q("\"Repair Attempt\" (Nỗ lực sửa chữa) trong xung đột vợ chồng có ý nghĩa gì?", [
          "Bất kỳ hành động hoặc lời nói nhỏ nào giúp hạ nhiệt căng thẳng và nhắc nhau rằng hai người vẫn cùng một phe",
          "Mua một món quà thật đắt tiền sau mỗi lần cãi nhau",
          "Nhận hết lỗi về mình dù mình không hiểu sai ở đâu",
          "Nhờ người thân bên ngoài đứng ra hòa giải"
        ], 0, "Một cái nắm tay, một câu đùa nhẹ, một ly nước ấm hay câu \"Lúc nãy anh hơi gắt, mình nói lại nhẹ hơn nhé\" đều là Repair Attempt cực kỳ quyền lực.")
      ]
    },
    {
      day: 14,
      module: "HOME",
      moduleName: "Chuyên đề 3: Hôn nhân Bền vững & Văn hóa Gia đình",
      title: "Thống nhất mặt trận dạy con giữa Vợ–Chồng & hóa giải lệch pha với Ông bà",
      summary: "Một trong những nguồn xung đột ngầm lớn nhất trong gia đình Việt là lệch pha dạy con: bố nghiêm mẹ chiều (hoặc ngược lại), hay ông bà thương cháu theo cách cũ làm vỡ nguyên tắc của bố mẹ. Giữ được \"mặt trận thống nhất\" giữa vợ chồng và khéo léo cầu nối với ông bà sẽ giúp con an toàn, còn vợ chồng không bị chia rẽ.",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Trẻ em cực kỳ thông minh trong việc đọc vị sự thiếu thống nhất của người lớn. Nếu bố bảo \"không\" nhưng chạy sang mẹ hoặc ông bà lại được \"có\", con sẽ học thói quen chia rẽ người lớn để đạt mục đích, đồng thời chính vợ chồng nảy sinh oán giận vì cảm thấy bị phá nguyên tắc trước mặt con.",
        "**Cái bẫy hay gặp của người chồng:** Hai cái bẫy kinh điển: (1) Can thiệp, gạt phăng lời vợ ngay trước mặt con khi thấy vợ đang hơi gắt (làm mất uy của vợ và khiến con nhờn); (2) Đứng giữa mẹ mình và vợ trong chuyện chăm cháu nhưng lại im lặng né tránh hoặc bảo \"Em nhịn bà đi cho êm nhà\" — đẩy vợ vào thế đơn độc.",
        "**Cách thực hành nhẹ nhàng:** Dùng quy tắc **2 Mặt trận**: (1) **Trước mặt con, luôn đứng cùng một phe**: nếu thấy cách vợ xử lý chưa ổn, hãy hỗ trợ hạ nhiệt chung rồi góp ý riêng trong phòng kín sau; (2) **Với ông bà, con đẻ làm cầu nối**: vợ chồng thống nhất trước 3 nguyên tắc \"lằn ranh đỏ\" không nhân nhượng (an toàn, sức khỏe/đồ ngọt, màn hình), còn những chuyện nhỏ (như mặc thêm cái áo hay ăn hơi vãi) thì linh hoạt để ông bà vui. Chuyện bên nội thì chồng đứng ra nói nhẹ nhàng, chuyện bên ngoại thì vợ đứng ra nói."
      ],
      realCase: "Vợ đang yêu cầu con 6 tuổi dọn xong đồ chơi mới được ăn bánh. Con chạy sang ôm bà nội khóc, bà nội thương cháu liền lấy bánh đưa ngay rồi bảo: \"Có mấy món đồ chơi mà mẹ nó làm quá lên!\". Vợ anh Thái đỏ mắt nhìn chồng. Thay vì im lặng, anh Thái mỉm cười ôm vai bà bảo: \"Mẹ thương cháu nhất nhà, nhưng hai vợ chồng con đang tập cho cháu tự dọn đồ chơi để vào lớp 1 đỡ vất vả. Con dọn nhanh 2 phút rồi ra ăn bánh bà thưởng nhé!\"",
      sayInstead: [
        {
          avoid: "Em làm gì mà cứ gắt với con thế, có tí chuyện cũng quát! (nói ngay trước mặt con)",
          say: "Để bố hỗ trợ con bình tĩnh lại chút nhé. (Sau đó góp ý riêng với vợ trong phòng: \"Lúc nãy anh thấy em cũng mệt, lần sau mình thử cách này xem sao nhé\")"
        },
        {
          avoid: "Bà già rồi, em cứ nhịn đi cho yên cửa yên nhà, tranh cãi làm gì!",
          say: "Anh hiểu em ấm ức vì nguyên tắc bị vỡ. Để anh lựa lời nói chuyện riêng với bà, vừa giữ sự kính trọng với bà vừa bảo vệ cách dạy con của hai vợ chồng mình."
        }
      ],
      ageGuide: {
        under6: "Trẻ nhỏ cần sự nhất quán cao về nề nếp ăn ngủ và an toàn. Hãy dán 3 nguyên tắc đơn giản ở nhà để cả bố, mẹ và ông bà cùng dễ nhớ theo kiểu tích cực.",
        age6to11: "Nếu có sự khác biệt nhỏ giữa nhà bố mẹ và nhà ông bà (ví dụ sang nhà ông bà cuối tuần được ăn thêm chút kem), hãy dạy con hiểu \"mỗi nơi có quy tắc riêng\" — miễn không vượt lằn ranh đỏ.",
        age12plus: "Con tuổi teen rất cần thấy bố bảo vệ sự tôn trọng dành cho mẹ và hiếu thảo khéo léo với ông bà. Đó là bài học sống động nhất về cách ứng xử đa thế hệ."
      },
      keyTakeaways: [
        "Trước mặt con, vợ chồng luôn là một đội thống nhất — mọi góp ý về cách dạy con chỉ diễn ra riêng tư sau cánh cửa.",
        "Phân tách rõ: 3 \"lằn ranh đỏ\" bắt buộc giữ vững, còn chuyện nhỏ linh hoạt để giữ hòa khí với ông bà.",
        "Nguyên tắc cầu nối vàng: chuyện bên nội chồng đứng ra trao đổi khéo, chuyện bên ngoại vợ đứng ra trao đổi — không để bạn đời đơn độc."
      ],
      action: "Tối nay, hai vợ chồng ngồi cùng nhau chốt đúng 3 \"lằn ranh đỏ\" trong việc dạy con (ví dụ: giờ ngủ, màn hình, cách ứng xử lễ phép) mà cả hai cam kết cùng bảo vệ trước mặt con và thống nhất cách trao đổi êm đẹp với ông bà.",
      questions: [
        q("Bạn thấy vợ đang hơi nóng nảy và quát con hơi nặng lời trước mặt bạn. Cách xử lý nào vừa bảo vệ con vừa giữ tôn trọng cho vợ?", [
          "Quát lại vợ ngay trước mặt con: \"Em đừng có vô lý thế!\"",
          "Ôm con đi chỗ khác và bảo con: \"Kệ mẹ, mẹ đang khó tính đấy\"",
          "Đứng khoanh tay nhìn mặc kệ hai mẹ con tự xử lý",
          "Nhẹ nhàng bước vào giúp hạ nhiệt: \"Mẹ đang hơi mệt, để bố ngồi cùng con 5 phút cho hai mẹ con cùng nghỉ chút nhé\", rồi trao đổi riêng với vợ sau"
        ], 3, "Hỗ trợ hạ nhiệt êm ái giúp bảo vệ cả con lẫn thể diện của vợ, giữ vững mặt trận thống nhất trước mặt trẻ."),
        q("Khi bà nội có thói quen hay cho cháu uống nhiều nước ngọt và xem điện thoại để dỗ ăn — trái với nguyên tắc của hai vợ chồng. Ai nên là người đứng ra trao đổi khéo với bà?", [
          "Để vợ tự nói thẳng với mẹ chồng vì vợ là người chăm ăn chính",
          "Chồng là người chủ động trao đổi nhẹ nhàng với mẹ đẻ mình, nhấn mạnh lời khuyên bác sĩ và mong bà cùng hỗ trợ rèn cháu",
          "Cấm không cho con sang chơi với ông bà nữa",
          "Im lặng nhịn chịu đựng để giữ hòa khí dù con bị sâu răng"
        ], 1, "Nguyên tắc \"con đẻ làm cầu nối\" giúp lời góp ý dễ được ông bà tiếp nhận hơn rất nhiều và bảo vệ mối quan hệ mẹ chồng – nàng dâu."),
        q("Cách tiếp cận nào khôn ngoan nhất khi dung hòa cách dạy con hiện đại với cách chăm cháu truyền thống của ông bà?", [
          "Bắt ông bà phải tuân thủ 100% mọi chi tiết nhỏ như sách nuôi dạy con",
          "Giao toàn quyền cho ông bà dạy theo kiểu cũ",
          "Giữ vững 2–3 \"lằn ranh đỏ\" quan trọng nhất (an toàn, sức khỏe, màn hình), còn những việc nhỏ không ảnh hưởng lớn thì linh hoạt để ông bà thấy vui và được tôn trọng",
          "Gửi hàng loạt bài báo phê phán cách nuôi con kiểu cũ vào nhóm Zalo gia đình"
        ], 2, "Chọn đúng trận đánh (lằn ranh đỏ) và linh hoạt ở việc nhỏ giúp giữ được cả nguyên tắc giáo dục lẫn tình cảm ấm áp giữa các thế hệ."),
        q("Điều gì dễ xảy ra nhất nếu bố và mẹ thường xuyên trái ngược nhau công khai trước mặt con (bố cấm, mẹ lại lén cho)?", [
          "Con học cách \"đi cửa sau\", thiếu tôn trọng nguyên tắc và dễ hình thành tâm lý bất an vì không biết ranh giới thật ở đâu",
          "Con sẽ yêu cả bố lẫn mẹ hơn",
          "Con sẽ tự lập sớm hơn",
          "Không ảnh hưởng gì vì trẻ con mau quên"
        ], 0, "Sự thiếu nhất quán khiến trẻ mất cảm giác an toàn về ranh giới và dễ nảy sinh thói quen thao túng giữa người lớn."),
        q("Khi trao đổi với ông bà về nguyên tắc nuôi dạy con, cách mở lời nào ít gây cảm giác bị chê bai nhất?", [
          "\"Cách ngày xưa lạc hậu rồi mẹ ạ, giờ khoa học chứng minh khác hẳn!\"",
          "\"Mẹ cứ chiều thế này sau này cháu hư ai chịu?\"",
          "\"Từ nay ông bà đừng can thiệp vào chuyện dạy cháu nữa!\"",
          "\"Chúng con rất biết ơn ông bà thương và đỡ đần cháu. Hôm trước đi khám bác sĩ dặn cháu cần hạn chế đường và màn hình để bảo vệ mắt, ông bà giúp vợ chồng con cùng rèn cháu nhé!\""
        ], 3, "Ghi nhận tình thương của ông bà trước, mượn \"người thứ ba khách quan\" (bác sĩ/cô giáo) và mời ông bà làm đồng đội giúp chuyển từ đối đầu sang hợp tác.")
      ]
    },
    {
      day: 15,
      module: "HOME",
      moduleName: "Chuyên đề 3: Hôn nhân Bền vững & Văn hóa Gia đình",
      title: "Hiến pháp & Nghi thức Gia đình: Tiền bạc minh bạch, lịch hẹn đôi và ký ức thường niên",
      summary: "Ở công ty, bạn xây văn hóa đội ngũ bằng tầm nhìn, nguyên tắc minh bạch và những nghi thức gắn kết. Gia đình cũng vậy — nếu không chủ động thiết kế văn hóa, lịch hẹn đôi vợ chồng và những nghi thức ký ức, guồng quay cơm áo sẽ biến hai người thành \"hai đồng nghiệp nuôi con chung nhà\".",
      deepDive: [
        "**Góc nhìn khoa học & thực tế:** Tiến sĩ John Gottman gọi tầng cao nhất của \"Ngôi nhà Hôn nhân Vững chắc\" là *Create Shared Meaning* (Tạo dựng ý nghĩa chung) thông qua các **Nghi thức Kết nối** (Rituals of Connection). Một gia đình có bản sắc rõ ràng — minh bạch tài chính, bố mẹ vẫn hẹn hò riêng, và có những truyền thống nhỏ lặp lại mỗi tuần/mỗi năm — tạo ra sức đề kháng cực mạnh trước mọi sóng gió.",
        "**Cái bẫy hay gặp của bố mẹ bận rộn:** Dồn 100% thời gian và tiền bạc cho công việc và con cái, bỏ quên luôn mối quan hệ vợ chồng (\"Cưới nhau 10 năm rồi hẹn hò gì nữa cho vẽ chuyện\"). Quên mất rằng món quà lớn nhất bạn có thể tặng con không phải là tài sản thừa kế, mà là một cặp bố mẹ yêu thương nhau thật lòng.",
        "**Cách thực hành nhẹ nhàng:** Xây dựng **3 Trụ cột Văn hóa Gia đình**: (1) **Họp Tài chính Minh bạch 30 phút/tháng** (thu – chi – quỹ dự phòng – mục tiêu chung, không giấu quỹ đen gây nghi ngờ); (2) **Lịch Hẹn Đôi (Date Night) ít nhất 2 lần/tháng** chỉ có 2 vợ chồng — không nói chuyện công việc, không chỉ bàn chuyện con cái; (3) **Hiến pháp & Ký ức Gia đình**: 3–5 giá trị cốt lõi nhà mình theo đuổi + 1 nghi thức tuần (ví dụ tối Chủ nhật ăn cơm đặc biệt/xem phim chung) + 1 chuyến đi thường niên không điện thoại công việc."
      ],
      realCase: "Cuối tuần, anh Thái gửi con sang nhà ông bà 3 tiếng, rủ vợ đi ăn quán nhỏ cả hai từng thích thời mới yêu. Không bàn chuyện KPI 14 PGD, không bàn chuyện học hành của con — hai vợ chồng chỉ nói chuyện ước mơ năm tới và cười nghiêng ngả. Về nhà, vợ bảo: \"Lâu lắm rồi em mới thấy hai đứa mình lại là người yêu của nhau.\"",
      sayInstead: [
        {
          avoid: "Vợ chồng già rồi bày đặt hẹn hò làm gì cho tốn kém, ở nhà cho khỏe!",
          say: "Tối thứ Bảy này anh đặt bàn hai đứa mình đi ăn riêng 2 tiếng nhé — anh muốn nạp lại năng lượng cho hai vợ chồng mình."
        },
        {
          avoid: "Tiền bạc anh lo đủ rồi, em cứ cầm mà tiêu, hỏi chi tiết làm gì cho mệt đầu!",
          say: "Cuối tháng mình ngồi cùng nhau 20 phút xem lại thu chi và mục tiêu tiết kiệm năm nay nhé, để cả hai cùng yên tâm và đồng lòng."
        }
      ],
      ageGuide: {
        under6: "Những nghi thức đơn giản lặp lại mỗi tuần (tối Thứ Sáu ăn pizza tự làm, Chủ nhật đi công viên) trở thành \"mỏ neo ký ức\" ấm áp theo con suốt tuổi thơ.",
        age6to11: "Cho con cùng tham gia viết \"Hiến pháp Gia đình\" (3–5 nguyên tắc chung như: Nhà mình nói lời tử tế, Nhà mình biết xin lỗi và cảm ơn, Nhà mình cùng dọn dẹp) rồi cả nhà cùng ký tên dán lên tường.",
        age12plus: "Cho con thấy bố mẹ vẫn hẹn hò, vẫn nắm tay nhau và minh bạch tài chính dạy con hình mẫu thực tế nhất về một cuộc hôn nhân trưởng thành và lành mạnh."
      },
      keyTakeaways: [
        "Đừng để vợ chồng biến thành \"đồng nghiệp nuôi con\" — hãy bảo vệ lịch hẹn đôi riêng ít nhất 2 lần/tháng.",
        "Minh bạch tài chính 30 phút/tháng xóa bỏ 90% nghi ngờ và bất an ngầm trong hôn nhân.",
        "Con cái quên rất nhanh món đồ chơi đắt tiền, nhưng nhớ cả đời những nghi thức gia đình ấm áp lặp đi lặp lại."
      ],
      action: "Ngay hôm nay, hãy mở lịch đặt trước 1 buổi \"Hẹn đôi 2 tiếng\" cho hai vợ chồng trong tuần này hoặc tuần tới, và cùng vợ phác thảo 3 giá trị cốt lõi cho \"Hiến pháp Gia đình\" của riêng nhà bạn.",
      questions: [
        q("Vì sao việc duy trì \"Lịch Hẹn Đôi\" (Date Night) riêng cho hai vợ chồng lại mang lại lợi ích trực tiếp cho chính con cái?", [
          "Vì con được sang nhà ông bà chơi nhiều hơn",
          "Vì hôn nhân vững vàng và ấm áp của bố mẹ chính là nền tảng an toàn tâm lý lớn nhất cho con cái",
          "Vì bố mẹ sẽ mua quà về cho con sau buổi hẹn",
          "Vì giúp bố mẹ đỡ mệt nên ít mắng con hơn một chút"
        ], 1, "Mối quan hệ vợ chồng là \"mái nhà\" che chở cho con. Khi bố mẹ nuôi dưỡng tình yêu của nhau, con lớn lên trong sự an tâm và học được cách yêu thương lành mạnh."),
        q("Nguyên tắc nào nên đặt ra trong một buổi \"Hẹn đôi 2 tiếng\" của hai vợ chồng bận rộn?", [
          "Tranh thủ chốt hết danh sách việc nhà và lịch học thêm của con",
          "Kiểm tra báo cáo Zalo công ty tranh thủ lúc chờ đồ ăn",
          "Phải đi nhà hàng thật sang trọng đắt tiền mới có ý nghĩa",
          "Cất điện thoại, tạm gác chuyện công việc và phàn nàn về con sang một bên để trò chuyện về cảm xúc, sở thích và dự định của hai người"
        ], 3, "Giá trị của buổi hẹn đôi nằm ở sự kết nối 1-1 như hai người yêu, không cần đắt đỏ — chỉ cần một quán cà phê yên tĩnh hay buổi đi dạo không màn hình."),
        q("Lợi ích lớn nhất của buổi \"Họp Tài chính Minh bạch\" ngắn 20–30 phút mỗi tháng giữa vợ chồng là gì?", [
          "Tạo cảm giác an toàn chung, đồng bộ mục tiêu tương lai (quỹ dự phòng, giáo dục con, du lịch) và tránh xung đột ngầm vì tiền bạc",
          "Để kiểm soát xem bạn đời tiêu những gì mỗi ngày",
          "Để cắt giảm hết mọi khoản chi vui chơi",
          "Để khoe thu nhập của bản thân"
        ], 0, "Tiền bạc là một trong những nguyên nhân gây cãi vã hàng đầu khi thiếu minh bạch; một cuộc trao đổi nhẹ nhàng, rõ ràng biến tiền bạc thành công cụ phục vụ hạnh phúc chung."),
        q("Cách xây dựng \"Hiến pháp Gia đình\" (3–5 nguyên tắc chung) hiệu quả nhất là gì?", [
          "Bố tự viết 10 điều luật thật nghiêm rồi bắt vợ con tuân theo",
          "Tải một mẫu nội quy trên mạng in ra dán lên cửa",
          "Cả nhà (kể cả con) cùng ngồi thảo luận, chọn 3–5 giá trị tích cực ngắn gọn, cùng ký tên và sống theo mỗi ngày",
          "Chỉ áp dụng cho con cái, bố mẹ không cần theo"
        ], 2, "Khi mọi thành viên đều có tiếng nói trong việc tạo ra nguyên tắc chung, ai cũng cảm thấy mình thuộc về gia đình và tự giác giữ gìn văn hóa đó."),
        q("Nhìn lại trọn hành trình 15 ngày của khóa học, công thức cốt lõi nhất để một người cha bận rộn xây dựng gia đình hạnh phúc là gì?", [
          "Kiếm thật nhiều tiền để bù đắp thời gian vắng nhà",
          "Kiểm soát chặt chẽ mọi hoạt động của con bằng công nghệ",
          "Hiện diện thật mỗi ngày dù ít giờ + Kỷ luật ấm áp & dẫn dắt con tỉnh táo kỷ nguyên AI + Đồng hành, tôn trọng và giữ lửa với bạn đời",
          "Luôn cố gắng trở thành người cha hoàn hảo không bao giờ mắc lỗi"
        ], 2, "Gia đình hạnh phúc không cần một người cha hoàn hảo — chỉ cần một người chồng, người cha hiện diện thật lòng, biết lắng nghe, dám sửa sai và kiên trì giữ những nghi thức ấm áp mỗi ngày.")
      ]
    }
  ];

  window.COURSES.push({
    id: "family-parenting-15",
    icon: "🏡",
    accent: "#f43f5e",
    accentSoft: "rgba(244, 63, 94, 0.14)",
    badge: "15 Ngày • Gia đình & Con cái",
    title: "Giáo Dục Con & Gia Đình Hạnh Phúc",
    subtitle: "Hiện diện thật cùng con, kỷ luật tích cực kỷ nguyên AI và giữ lửa hôn nhân bền vững",
    modules: [
      { id: "DAD", label: "Chuyên đề 1: Người cha Hiện diện (1–5)", short: "Làm cha" },
      { id: "KIDS", label: "Chuyên đề 2: Dạy con Kỷ nguyên AI (6–10)", short: "Dạy con" },
      { id: "HOME", label: "Chuyên đề 3: Hôn nhân & Gia đình (11–15)", short: "Gia đình" }
    ],
    lessons: lessons
  });
})();
