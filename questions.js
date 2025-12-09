const QUESTIONS = [
  {
    id: 1,
    number: 1,
    question: "Loại khoa học nào sau đây không thuộc cách phân loại khoa học theo phương pháp hình thành khoa học:",
    options: [
      { label: "A", text: "Khoa học hậu nghiệm" },
      { label: "B", text: "Khoa học nông nghiệp" },
      { label: "C", text: "Khoa học tiền nghiệm" },
      { label: "D", text: "Khoa học tích hợp" },
    ],
    correct: "B",
    explanation: "TL trang 6 - Phân loại khoa học: Theo cách hình thành khoa học có 4 loại: KH tiên nghiệm; KH hậu nghiệm; KH phân lập; KH tích hợp. (Khoa học nông nghiệp không nằm trong nhóm này)."
  },
  {
    id: 2,
    number: 2,
    question: "Theo quy định của luật KH&CN, nhiệm vụ KH&CN được tổ chức theo hình thức nào:",
    options: [
      { label: "A", text: "Tất cả các phương án đều đúng" },
      { label: "B", text: "Đề án" },
      { label: "C", text: "Đề tài nghiên cứu khoa học, dự án khoa học và công nghệ" },
      { label: "D", text: "Chương trình" },
    ],
    correct: "A",
    explanation: "Chương IV – Mục 1 – Điều 25: Nhiệm vụ KH&CN được tổ chức dưới hình thức chương trình, đề tài, dự án, nhiệm vụ nghiên cứu theo chức năng của tổ chức khoa học và công nghệ và các hình thức khác."
  },
  {
    id: 3,
    number: 3,
    question: "Theo phương pháp hình thành khoa học, khoa học được phân thành mấy loại:",
    options: [
      { label: "A", text: "4" },
      { label: "B", text: "2" },
      { label: "C", text: "1" },
      { label: "D", text: "3" },
    ],
    correct: "A",
    explanation: "TL trang 15 - Phân loại khoa học: Theo cách hình thành khoa học có 4 loại: KH tiên nghiệm; KH hậu nghiệm; Kh phân lập; KH tích hợp."
  },
  {
    id: 4,
    number: 4,
    question: "Giả thuyết khoa học là gì?",
    options: [
      { label: "A", text: "Là một nhận định sơ bộ, một kết luận có tính giả định đứng trước một vấn đề khoa học hoặc một câu hỏi về bản chất của hiện tượng, sự vật hay phương pháp nhận biết chúng." },
      { label: "B", text: "Là một điều kiện để đảm bảo vấn đề khoa học có ý nghĩa." },
      { label: "C", text: "Là một giả định lý thuyết về vấn đề khoa học" },
      { label: "D", text: "Là một nhận định sơ bộ, một kết luận có tính giả định đứng trước một câu trả lời về bản chất của sự vật, hiện tượng hay phương pháp nhận biết chúng." },
    ],
    correct: "A",
    explanation: "Giả thuyết khoa học là nhận định sơ bộ, kết luận giả định về bản chất sự vật/hiện tượng nhằm giải thích cho vấn đề khoa học đặt ra."
  },
  {
    id: 5,
    number: 5,
    question: "Trình tự logic trong NCKH gồm có mấy bước:",
    options: [
      { label: "A", text: "5" },
      { label: "B", text: "6" },
      { label: "C", text: "4" },
      { label: "D", text: "7" },
    ],
    correct: "D",
    explanation: "TL trang 59: Gồm 7 bước (Từ B1: Tìm hiểu đề xuất vấn đề đến B7: Kết luận và khuyến nghị)."
  },
  {
    id: 6,
    number: 6,
    question: "Khái niệm về mỗi sự vật, hiện tượng bao gồm những thành phần nào?",
    options: [
      { label: "A", text: "Nội hàm" },
      { label: "B", text: "Nội hàm và ngoại diên" },
      { label: "C", text: "Ngoại diên" },
      { label: "D", text: "Phần định nghĩa và phần diễn giải" },
    ],
    correct: "B",
    explanation: "Cấu trúc logic của một khái niệm bao gồm hai phần: Nội hàm (thuộc tính bản chất) và Ngoại diên (phạm vi đối tượng)."
  },
  {
    id: 7,
    number: 7,
    question: "Phát triển công nghệ gồm các hoạt động:",
    options: [
      { label: "A", text: "Tất cả các phương án đều đúng." },
      { label: "B", text: "Tài chính, con người, phòng thí nghiệm và tổ chức" },
      { label: "C", text: "Con người, máy móc, nhà xưởng, phòng thí nghiệm" },
      { label: "D", text: "Triển khai thử nghiệm và sản xuất thử nghiệm" },
    ],
    correct: "D",
    explanation: "Hoạt động phát triển công nghệ (Technology Development) tập trung vào triển khai thực nghiệm (Experimental development) và sản xuất thử nghiệm."
  },
  {
    id: 8,
    number: 8,
    question: "Theo luật KH&CN, hoạt động KHCN bao gồm:",
    options: [
      { label: "A", text: "Hoạt động nghiên cứu khoa học, nghiên cứu và triển khai thực nghiệm, phát triển công nghệ, ứng dụng công nghệ, dịch vụ khoa học và công nghệ, thông tin về KH&CN và hoạt động sáng tạo khác nhằm phát triển KH&CN." },
      { label: "B", text: "Hoạt động nghiên cứu khoa học, nghiên cứu và triển khai thực nghiệm, phát triển công nghệ, ứng dụng công nghệ, dịch vụ khoa học và công nghệ, thiết kế sản phẩm và hoạt động sáng tạo khác nhằm phát triển KH&CN." },
      { label: "C", text: "Hoạt động nghiên cứu khoa học, nghiên cứu và triển khai thực nghiệm, phát triển công nghệ, ứng dụng công nghệ, dịch vụ khoa học và công nghệ, hoạt động nghệ thuật và hoạt động sáng tạo khác nhằm phát triển KH&CN." },
      { label: "D", text: "Hoạt động nghiên cứu khoa học, nghiên cứu và triển khai thực nghiệm, phát triển công nghệ, ứng dụng công nghệ, dịch vụ khoa học và công nghệ, phát huy sáng kiến và hoạt động sáng tạo khác nhằm phát triển KH&CN." },
    ],
    correct: "D",
    explanation: "Theo Điều 3 Luật KH&CN: Hoạt động KH&CN bao gồm... phát huy sáng kiến, cải tiến kỹ thuật, hợp lý hóa sản xuất và các hoạt động sáng tạo khác."
  },
  {
    id: 9,
    number: 9,
    question: "Theo chức năng, NCKH được phân thành mấy loại:",
    options: [
      { label: "A", text: "2" },
      { label: "B", text: "3" },
      { label: "C", text: "1" },
      { label: "D", text: "4" },
    ],
    correct: "D",
    explanation: "TL trang 46: Phân loại NCKH theo chức năng có 4 loại: NC mô tả; NC giải thích; NC dự báo; NC sáng tạo."
  },
  {
    id: 10,
    number: 10,
    question: "Khái niệm trong logic học là gì?",
    options: [
      { label: "A", text: "Là sự khái quát hóa vần đề nghiên cứu" },
      { label: "B", text: "Là sự định nghĩa một sự vật, hiện tượng" },
      { label: "C", text: "Là một hình thức tư duy trừu tượng của con người về thế giới khách quan" },
      { label: "D", text: "Là một trong những hình thức phản ánh thế giới vào tư duy, nhờ nó mà người ta nhận thức được bản chất của các hiện tượng, các quá trình và khái quát được những mặt và những dấu hiệu cơ bản của chúng." },
    ],
    correct: "D",
    explanation: "Khái niệm là hình thức cơ bản của tư duy, phản ánh những thuộc tính chung, bản chất của sự vật, hiện tượng."
  },
  {
    id: 11,
    number: 11,
    question: "Khi phân loại theo chức năng nghiên cứu, nghiên cứu khoa học bao gồm:",
    options: [
      { label: "A", text: "Nghiên cứu mô tả, NC giải thích, NG giải pháp, NC triển khai." },
      { label: "B", text: "Nghiên cứu mô tả, NC giải thích, NG giải pháp, NC cơ bản." },
      { label: "C", text: "Nghiên cứu mô tả, NC giải thích, NG giải pháp, NC ứng dụng." },
      { label: "D", text: "Nghiên cứu mô tả, NC giải thích, NG giải pháp, NC dự báo." },
    ],
    correct: "D",
    explanation: "TL trang 46: 4 loại theo chức năng là NC mô tả; NC giải thích; NC dự báo; NC sáng tạo (giải pháp)."
  },
  {
    id: 12,
    number: 12,
    question: "Sự giống nhau cơ bản giữa tri thức tiên nghiệm và tri thức khoa học:",
    options: [
      { label: "A", text: "Cả hai đều là những tri thức cơ bản được con người sử dụng để giải thích các hiện tượng và các vấn đề đặt ra." },
      { label: "B", text: "Cả hai loại đều được đưa vào kho tàng tri thức" },
      { label: "C", text: "Cả hai loại đều đều do các nhà nghiên cứu tìm ra" },
      { label: "D", text: "Cả hai tri thức đều được tích lũy qua hoạt động sản xuất, sinh tồn và chiến đấu." },
    ],
    correct: "B",
    explanation: "TL trang 14: Tri thức khoa học cùng với tri thức kinh nghiệm là kho tàng tri thức quan trọng của loài người."
  },
  {
    id: 13,
    number: 13,
    question: "Trường hợp sử dụng suy luận trong NCKH",
    options: [
      { label: "A", text: "Chứng minh tính khả thi của các giải pháp" },
      { label: "B", text: "Chứng minh các biểu thức toán học dựa trên các định lý, định luật và các quy luật phổ biến." },
      { label: "C", text: "Tất cả các trường hợp" },
      { label: "D", text: "Chứng minh sự vật hiện tượng quan sát được thuộc lớp, loài sự vật hiện tượng đã biết và tuân theo quy luật của lớp loài sự vật hiện tượng đó." },
    ],
    correct: "C",
    explanation: "TL trang 85: Trong quá trình NCKH, đi từ vấn đề KH tới giả thuyết là một quá trình suy luận liên tục. Suy luận được dùng trong cả chứng minh toán học, giải pháp và phân loại sự vật."
  },
  {
    id: 14,
    number: 14,
    question: "Đ/c Nguyễn Văn A thực hiện nghiên cứu cải tiến súng TLAK có lực giật nhỏ nên độ tản mát bắn nhỏ hơn, trong đó có 3 sản phẩm mẫu. Sản phẩm khoa học của nghiên cứu là:",
    options: [
      { label: "A", text: "Chỉ gồm 3 sản phẩm mẫu." },
      { label: "B", text: "Biên bản và hồ sơ nghiệm thu đề tài." },
      { label: "C", text: "Nguyên tắc, giải pháp và cơ chế triệt tiêu xung lực giật" },
      { label: "D", text: "Thuyết minh và hướng dẫn sử dụng." },
    ],
    correct: "C",
    explanation: "Sản phẩm của nghiên cứu khoa học là tri thức mới, trong trường hợp này là nguyên tắc và giải pháp kỹ thuật (cơ chế triệt tiêu xung lực)."
  },
  {
    id: 15,
    number: 15,
    question: "Các công đoạn nào cần thực hiện khi chứng minh giả thuyết:",
    options: [
      { label: "A", text: "Tất cả các công đoạn" },
      { label: "B", text: "Chứng minh luận cứ" },
      { label: "C", text: "Sử dụng luận cứ để chứng minh giả thuyết" },
      { label: "D", text: "Tìm luận cứ" },
    ],
    correct: "A",
    explanation: "Quá trình chứng minh bao gồm: Tìm luận cứ -> Chứng minh luận cứ là đúng -> Dùng luận cứ để chứng minh giả thuyết."
  },
  {
    id: 16,
    number: 16,
    question: "Sự khác nhau cơ bản giữa tri thức tiên nghiệm và tri thức khoa học:",
    options: [
      { label: "A", text: "Tri thức tiên nghiệm là tri thức của người dân, tri thức khoa học là tri thức của các nhà khoa học." },
      { label: "B", text: "Các phương án khác đều đúng." },
      { label: "C", text: "Tri thức tiên nghiệm là sự tích lũy tri thức thông qua kinh nghiệm các sự kiện đơn lẻ, tri thức khoa học giá tri thức được khái quát hóa thông qua nghiên cứu có chủ đích." },
      { label: "D", text: "Tri thức tiên nghiệm là tri thức giản đơn, tri thức khoa học là tri thức trừu tượng." },
    ],
    correct: "C",
    explanation: "TL trang 14: Tri thức tiên nghiệm mang tính rời rạc, thiếu cơ sở... Tri thức khoa học là sự tổng kết, khái quát hóa, quy luật hóa thông qua nghiên cứu có chủ đích."
  },
  {
    id: 17,
    number: 17,
    question: "Khái niệm nào sau đây là đầy đủ và được sử dụng nhiều nhất trong thực tiễn:",
    options: [
      { label: "A", text: "Khoa học là hệ thống tri thức về mọi quy luật của vật chất và sự vận động của vật chất, những quy luật của tự nhiên, xã hội, tư duy." },
      { label: "B", text: "Khoa học là hệ thống tri thức về bản chất của thế giới khách quan, về các quy luật vận động của thế giới tự nhiên, xã hội và tư duy." },
      { label: "C", text: "Khoa học là một lĩnh vực hoạt động xã hội nghề nghiệp đặc thù." },
      { label: "D", text: "Khoa học là sản phẩm trí tuệ của người nghiên cứu." },
    ],
    correct: "B",
    explanation: "TL Trang 14: Về bản chất, khoa học là sự hiểu biết của loài người... cũng như các quy luật của tự nhiên, xã hội và tư duy."
  },
  {
    id: 18,
    number: 18,
    question: "Thu thập thông tin phi thực nghiệm là:",
    options: [
      { label: "A", text: "Phỏng vấn/ hội nghị" },
      { label: "B", text: "Tất cả các phương pháp" },
      { label: "C", text: "Quan sát" },
      { label: "D", text: "Điều tra chọn mẫu" },
    ],
    correct: "B",
    explanation: "TL: PP chuyên gia (phỏng vấn), PP quan sát, PP trắc nghiệm (điều tra) là PP phi thực nghiệm."
  },
  {
    id: 19,
    number: 19,
    question: "Phán đoán là gì?",
    options: [
      { label: "A", text: "Là một dự đoán trực giác về tương lai." },
      { label: "B", text: "Là sự suy diễn logic các vấn đề." },
      { label: "C", text: "Là một hình thức cơ bản của tư duy lôgic, liên kết nối liền các khái niệm để khẳng định một khái niệm này là có hay không là một cái niệm khác hoặc để khẳng định hay phủ định một thuộc tính hay một tính chất nào đó của sự vật hay một lớp sự vật hiện tượng." },
      { label: "D", text: "Là một mệnh đề trừu tượng về bản chất của sự vật, hiện tượng." },
    ],
    correct: "C",
    explanation: "TL trang 84: Phán đoán là một hình thức tư duy logic, liên kết các khái niệm để khẳng định hoặc phủ định thuộc tính của sự vật."
  },
  {
    id: 20,
    number: 20,
    question: "Nghiên cứu cơ bản thuộc cách phân loại nào sau đây:",
    options: [
      { label: "A", text: "Phân loại theo chức năng nghiên cứu." },
      { label: "B", text: "Phân loại theo yêu cầu của người đặt hàng." },
      { label: "C", text: "Phân loại theo tính chất của sản phẩm nghiên cứu." },
      { label: "D", text: "Phân loại theo sở thích của người nghiên cứu." },
    ],
    correct: "C",
    explanation: "TL trang 46: Phân loại theo tính chất sản phẩm nghiên cứu có 3 loại: NC cơ bản; NC ứng dụng; NC triển khai."
  },
  {
    id: 21,
    number: 21,
    question: "Loại khoa học nào sau đây không thuộc cách phân loại khoa học theo phương pháp hình thành khoa học?",
    options: [
      { label: "A", text: "Khoa học sức khỏe" },
      { label: "B", text: "Khoa học tiền nghiệm" },
      { label: "C", text: "Khoa học hậu nghiệm" },
      { label: "D", text: "Khoa học tích hợp" },
    ],
    correct: "A",
    explanation: "TL trang 15: Theo cách hình thành khoa học có 4 loại: Tiên nghiệm, Hậu nghiệm, Phân lập, Tích hợp. (Khoa học sức khỏe không nằm trong danh sách này)."
  },
  {
    id: 22,
    number: 22,
    question: "Trong bài học đã liệt kê mấy phương pháp thu thập thông tin",
    options: [
      { label: "A", text: "3" },
      { label: "B", text: "5" },
      { label: "C", text: "6" },
      { label: "D", text: "4" },
    ],
    correct: "B",
    explanation: "Thường bao gồm 5 nhóm phương pháp chính: Nghiên cứu tài liệu, Quan sát, Phỏng vấn, Trắc nghiệm (Điều tra), Thực nghiệm."
  },
  {
    id: 23,
    number: 23,
    question: "Nhận định nào sau đây là đúng về luận cứ",
    options: [
      { label: "A", text: "Luận cứ là quan điểm chưa được chứng minh về một vấn đề" },
      { label: "B", text: "Luận cứ chỉ là các căn cứ để phát hiện vấn đề khoa học" },
      { label: "C", text: "Luận cứ chỉ gồm những lý luận khoa học" },
      { label: "D", text: "Luận cứ là phán đoán đã được chứng minh được sử dụng làm bằng chứng để chứng minh giả thuyết" },
    ],
    correct: "D",
    explanation: "Luận cứ (Arguments) là những bằng chứng chân thực, đã được chứng minh, dùng để làm cơ sở chứng minh cho luận đề (giả thuyết)."
  },
  {
    id: 24,
    number: 24,
    question: "Khái niệm nào sau đây là khái niệm đúng về khoa học?",
    options: [
      { label: "A", text: "Khoa học là “hệ thống tri thức về mọi quy luật của vật chất và sự vận động của vật chất những quy luật của tự nhiên, xã hội, tư duy”." },
      { label: "B", text: "Khoa học là hệ thống tri thức về bản chất của thế giới khách quan, về các quy luật vận động của thế giới tự nhiên, xã hội và tư duy." },
      { label: "C", text: "Tất cả các khái niệm đều đúng" },
      { label: "D", text: "Khoa học là một lĩnh vực hoạt động xã hội nghề nghiệp đặc thù." },
    ],
    correct: "C",
    explanation: "Khoa học vừa được hiểu là hệ thống tri thức (A, B) vừa là một hoạt động xã hội (D). Luật KH&CN 2013 định nghĩa thiên về B."
  },
  {
    id: 25,
    number: 25,
    question: "Theo quy định của luật KH&CN, nhiệm vụ KH&CN được tổ chức theo hình thức nào:",
    options: [
      { label: "A", text: "Tất cả các phương án đều đúng" },
      { label: "B", text: "Đề án" },
      { label: "C", text: "Chương trình" },
      { label: "D", text: "Đề tài nghiên cứu khoa học, dự án khoa học và công nghệ" },
    ],
    correct: "A",
    explanation: "Điều 25: Nhiệm vụ KH&CN tổ chức dưới hình thức chương trình, đề tài, dự án, nhiệm vụ nghiên cứu... và các hình thức khác."
  },
  {
    id: 26,
    number: 26,
    question: "Phán đoán sử dụng trong nghiên cứu khoa học để:",
    options: [
      { label: "A", text: "Khẳng định hoặc phủ định mối quan hệ bên trong sự vật, hiện tượng" },
      { label: "B", text: "Khẳng định hoặc phủ định nguyên nhân của các hiện tượng quan sát được" },
      { label: "C", text: "Trong tất cả các trường hợp" },
      { label: "D", text: "Khẳng định hoặc phủ định bản chất của sự vật, hiện tượng" },
    ],
    correct: "C",
    explanation: "TL trang 84: Phán đoán dùng để khẳng định hay phủ định một thuộc tính hay tính chất (bao gồm bản chất, nguyên nhân, mối quan hệ)."
  },
  {
    id: 27,
    number: 27,
    question: "Theo UNESCO, hoạt động khoa học và công nghệ bao gồm:",
    options: [
      { label: "A", text: "Nghiên cứu cơ bản; Nghiên cứu ứng dụng; Phát triển chuyển giao tri thức (bao gồm CGCN); Quy trình công nghệ; Dịch vụ khoa học và công nghệ." },
      { label: "B", text: "Phát huy sáng kiến; Phát triển chuyển giao tri thức (bao gồm CGCN); Phát triển công nghệ trong sản xuất; Dịch vụ khoa học và công nghệ." },
      { label: "C", text: "Nghiên cứu cơ bản; Nghiên cứu ứng dụng; Phát triển chuyển giao tri thức (bao gồm CGCN); Phát triển sản phẩm mới; Dịch vụ khoa học và công nghệ." },
      { label: "D", text: "Nghiên cứu cơ bản; Nghiên cứu ứng dụng; Phát triển chuyển giao tri thức (bao gồm CGCN); Phát triển công nghệ trong sản xuất; Dịch vụ khoa học và công nghệ." },
    ],
    correct: "A",
    explanation: "Phân loại hoạt động KH&CN (STA) thường bao gồm Nghiên cứu (R&D), Giáo dục đào tạo (STET), và Dịch vụ (STS). Trong ngữ cảnh câu hỏi này, đáp án thường được chọn là danh sách đầy đủ nhất các hoạt động liên quan."
  },
  {
    id: 28,
    number: 28,
    question: "Khái niệm về mỗi sự vật hiện tượng bao gồm những thành phần nào?",
    options: [
      { label: "A", text: "Phần định nghĩa và phần diễn giải" },
      { label: "B", text: "Ngoại diên" },
      { label: "C", text: "Nội hàm" },
      { label: "D", text: "Nội hàm và ngoại diên" },
    ],
    correct: "D",
    explanation: "Khái niệm bao gồm hai thuộc tính logic là nội hàm và ngoại diên."
  },
  {
    id: 29,
    number: 29,
    question: "Suy luận là gì?",
    options: [
      { label: "A", text: "Là sự lập luận của người nghiên cứu về vấn đề nghiên cứu" },
      { label: "B", text: "Là kết quả của các phép chứng minh logic" },
      { label: "C", text: "Là sự suy diễn từ hiện tượng quan sát được về bản chất của sự vật, hiện tượng." },
      { label: "D", text: "Là một hình thức tư duy trong đó xuất phát từ một hay vài phán đoán đã có (tiền đề), người ta rút ra một phán đoán mới (kết luận)." },
    ],
    correct: "D",
    explanation: "TL trang 85: Suy luận là một hình thức tư duy logic đi từ một hay một số khái niệm hay tiền đề đã biết để đưa ra một phán đoán mới."
  },
  {
    id: 30,
    number: 30,
    question: "Nhận định nào sau đây là đúng về nghiên cứu khoa học",
    options: [
      { label: "A", text: "Nghiên cứu khoa học chỉ là hoạt động của các viện nghiên cứu và trường đại học." },
      { label: "B", text: "Nghiên cứu khoa học chỉ là tiến hành thiết kế và chế tạo ra các thiết bị" },
      { label: "C", text: "Nghiên cứu khoa học chỉ là việc thực hiện các đề tài nghiên cứu" },
      { label: "D", text: "Nghiên cứu khoa học là một hoạt động xã hội nhằm vào việc tìm kiếm những điều chưa biết" },
    ],
    correct: "D",
    explanation: "Nghiên cứu khoa học là quá trình tìm kiếm, khám phá kiến thức mới (những điều chưa biết), là một hoạt động xã hội rộng lớn không giới hạn ở một đơn vị cụ thể."
  },
  {
    id: 31,
    number: 31,
    question: "Các thành phần đầy đủ của công nghệ bao gồm:",
    options: [
      { label: "A", text: "Quy trình, bí quyết, kỹ năng công nghệ" },
      { label: "B", text: "Phần kỹ thuật, phần con người, phần thông tin và phần tổ chức" },
      { label: "C", text: "Phần mềm, phần cứng" },
      { label: "D", text: "Máy chủ, máy trạm và các thiết bị mạng" },
    ],
    correct: "B",
    explanation: "Theo Atlas công nghệ, công nghệ gồm 4 thành phần: Technoware (Kỹ thuật), Humanware (Con người), Infoware (Thông tin), Orgaware (Tổ chức)."
  },
  {
    id: 32,
    number: 32,
    question: "Trong bài học đã liệt kê mấy phương pháp tiếp cận vấn đề",
    options: [
      { label: "A", text: "7" },
      { label: "B", text: "9" },
      { label: "C", text: "8" },
      { label: "D", text: "6" },
    ],
    correct: "D",
    explanation: "Các phương pháp tiếp cận thường gặp: Hệ thống, Lịch sử, Logic, Thực tiễn, Toàn diện, Phát triển (khoảng 6 phương pháp)."
  },
  {
    id: 33,
    number: 33,
    question: "Các công đoạn nào trong NCKH cần thu thập, phân tích và xử lý thông tin",
    options: [
      { label: "A", text: "Xác nhận lý do nghiên cứu" },
      { label: "B", text: "Tất cả các giai đoạn" },
      { label: "C", text: "Chứng minh giả thuyết" },
      { label: "D", text: "Xác định mục tiêu nghiên cứu" },
    ],
    correct: "B",
    explanation: "Thông tin cần thiết cho mọi giai đoạn NCKH: từ việc xác định vấn đề, lập giả thuyết, chứng minh đến kết luận."
  },
  {
    id: 34,
    number: 34,
    question: "Nghiên cứu cơ bản thuộc cách phân loại nào sau đây:",
    options: [
      { label: "A", text: "Phân loại theo tính chất của sản phẩm nghiên cứu" },
      { label: "B", text: "Phân loại theo chức năng nghiên cứu" },
      { label: "C", text: "Phân loại theo sở thích của người nghiên cứu" },
      { label: "D", text: "Phân loại theo yêu cầu của người đặt hàng" },
    ],
    correct: "A",
    explanation: "TL trang 46: Phân loại theo tính chất sản phẩm nghiên cứu (Cơ bản, Ứng dụng, Triển khai)."
  },
  {
    id: 35,
    number: 35,
    question: "Luận điểm khoa học là gì?",
    options: [
      { label: "A", text: "Là những lý luận khoa học" },
      { label: "B", text: "Là quan điểm về một vấn đề" },
      { label: "C", text: "Là một phán đoán về bản chất sự vật, hiện tượng; là kết quả của những suy luận từ nghiên cứu lý thuyết và quan sát thực nghiệm." },
      { label: "D", text: "Là các phán đoán đã được chứng minh" },
    ],
    correct: "C",
    explanation: "Luận điểm khoa học là các phán đoán khẳng định về bản chất của đối tượng nghiên cứu, được rút ra từ quá trình nghiên cứu."
  },
  {
    id: 36,
    number: 36,
    question: "Khi định nghĩa một khái niệm cần chỉ rõ bộ phận nào:",
    options: [
      { label: "A", text: "Nội hàm và ngoại diên" },
      { label: "B", text: "Tất cả các đáp án" },
      { label: "C", text: "Nội hàm" },
      { label: "D", text: "Ngoại diên" },
    ],
    correct: "A",
    explanation: "Một định nghĩa đầy đủ thường xác định nội hàm (bản chất) và giới hạn ngoại diên (phạm vi)."
  },
  {
    id: 37,
    number: 37,
    question: "Nguồn hình thành vấn đề nghiên cứu xuất phát từ đâu?",
    options: [
      { label: "A", text: "Tham khảo các tài liệu hoặc tham gia các hội thảo chuyên ngành" },
      { label: "B", text: "Tất cả các nguồn đề cập" },
      { label: "C", text: "Lắng nghe ý kiến tranh luận hoặc phàn nàn từ những người không có chuyên môn" },
      { label: "D", text: "Cấp trên giao nhiệm vụ hoặc thực tế phát sinh cần giải quyết" },
    ],
    correct: "B",
    explanation: "Vấn đề nghiên cứu có thể đến từ bất kỳ nguồn nào: tài liệu, thực tiễn, tranh luận, hoặc nhiệm vụ được giao."
  },
  {
    id: 38,
    number: 38,
    question: "Tiêu chí nào để đồng chí lựa chọn nhiệm vụ nghiên cứu?",
    options: [
      { label: "A", text: "Thực sự có ý nghĩa khoa học và thực tiễn" },
      { label: "B", text: "Thực sự cần thiết và có đủ nguồn lực để đáp ứng" },
      { label: "C", text: "Phù hợp với năng lực của bản thân" },
      { label: "D", text: "Tất cả các tiêu chí" },
    ],
    correct: "D",
    explanation: "Khi chọn đề tài cần đảm bảo tính cấp thiết, tính khả thi (nguồn lực, năng lực) và ý nghĩa khoa học."
  }
];