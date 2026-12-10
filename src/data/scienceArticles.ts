import type { ScienceDiscipline } from '../types/science';

export interface ScienceArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    content: string;
  };
  bullets?: string[];
}

export interface ScienceArticle {
  id: string;
  discipline?: ScienceDiscipline;
  eyebrow: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  relatedElements: number[];
  diagramType?: 'hydrogen-bond' | 'entropy';
  sections: ScienceArticleSection[];
  references: string[];
}

export const SCIENCE_ARTICLES: Record<string, ScienceArticle> = {
  'hydrogen-bond': {
    id: 'hydrogen-bond',
    eyebrow: 'CHUYÊN ĐỀ HÓA LÝ · SINH HỌC PHÂN TỬ',
    title: 'Liên kết Hydro: Sợi chỉ vô hình dệt nên đại dương, băng nổi và ADN',
    subtitle:
      'Một lực hút yếu hơn liên kết cộng hóa trị tới 20 lần — nhưng nếu nó biến mất trong 1 giây, nước trên Trái Đất sẽ sôi ở -80°C và mọi sợi ADN trong cơ thể bạn sẽ tách rời ngay lập tức.',
    readTimeMinutes: 6,
    relatedElements: [1, 8, 7, 9],
    diagramType: 'hydrogen-bond',
    sections: [
      {
        id: 'anomaly-boiling',
        heading: 'Cú "bẻ cong quy luật" của nước: Tại sao nước không sôi ở -80°C?',
        paragraphs: [
          'Trong Bảng tuần hoàn, Oxy (O), Lưu huỳnh (S), Selen (Se) và Telu (Te) cùng nằm ở Nhóm 16. Thông thường, phân tử càng nhẹ thì nhiệt độ sôi càng thấp vì lực hút giữa các phân tử yếu hơn. Thực tế hoàn toàn khớp với quy luật này: H₂Te sôi ở -2°C, H₂Se sôi ở -41°C, và H₂S sôi ở -60°C.',
          'Nếu ngoại suy đường thẳng đó cho phân tử nhẹ nhất nhóm là nước (H₂O), lẽ ra nước phải sôi ở khoảng -80°C đến -90°C! Nghĩa là ở nhiệt độ phòng trên Trái Đất, nước chỉ có thể tồn tại dưới dạng khí — sẽ không có mưa, không có đại dương và không có sự sống.',
          'Thế nhưng thực tế nước lại sôi ở tận +100°C — cao hơn dự đoán gần 180 độ. Thủ phạm duy nhất đứng sau cú "bẻ cong quy luật" ngoạn mục này chính là Liên kết Hydro.'
        ],
        callout: {
          label: 'SO SÁNH NHIỆT ĐỘ SÔI NHÓM 16',
          content: 'H₂Te (-2°C)  →  H₂Se (-41°C)  →  H₂S (-60°C)  →  H₂O (+100°C! Nhảy vọt +180°C)'
        }
      },
      {
        id: 'physics-behind',
        heading: 'Bản chất vật lý: Tại sao chỉ có Flo, Oxy và Nitơ làm tốt điều này?',
        paragraphs: [
          'Liên kết Hydro không phải là liên kết hóa học "cứng" bên trong phân tử, mà là lực hút tĩnh điện đặc biệt giữa các phân tử với nhau. Khi nguyên tử Hydro (độ âm điện 2,20) liên kết với một nguyên tử cực kỳ "tham electron" như Flo (3,98), Oxy (3,44) hoặc Nitơ (3,04), cặp electron dùng chung bị kéo lệch mạnh về phía F, O hoặc N.',
          'Vì Hydro chỉ có duy nhất 1 electron và không có lớp vỏ bên trong che chắn, hạt nhân proton của nó gần như bị "lộ trần" ra ngoài với điện tích dương cục bộ (δ⁺) rất đậm đặc. Đầu dương trần trụi này lập tức hút mạnh vào cặp electron tự do mang điện tích âm (δ⁻) của nguyên tử F, O, N ở phân tử lân cận.',
          'Năng lượng của liên kết Hydro chỉ khoảng 10–40 kJ/mol — yếu hơn khoảng 10–20 lần so với liên kết cộng hóa trị O–H (~460 kJ/mol). Nhưng chính vùng năng lượng "vàng" (Goldilocks zone) này lại làm nên phép màu: đủ mạnh để gắn kết vật chất, nhưng đủ yếu để dễ dàng tháo ra và nối lại liên tục ở nhiệt độ phòng.'
        ]
      },
      {
        id: 'floating-ice',
        heading: 'Nghịch lý băng nổi và chiếc áo giáp bảo vệ sự sống mùa đông',
        paragraphs: [
          'Hầu hết mọi chất lỏng khi đông đặc đều co lại, đặc hơn và chìm xuống đáy. Nước thì ngược lại: nước đạt khối lượng riêng lớn nhất ở 4°C, và khi hạ xuống 0°C để đóng băng, thể tích của nó lại giãn nở thêm khoảng 9%.',
          'Trong nước lỏng, các phân tử chuyển động hỗn loạn, liên kết Hydro đứt và nối lại hàng nghìn tỷ lần mỗi giây, cho phép các phân tử chen chúc sát nhau. Nhưng khi đóng băng ở 0°C, mỗi phân tử H₂O bị "khóa cứng" vào đúng 4 phân tử xung quanh qua 4 liên kết Hydro, tạo thành mạng tinh thể lục giác có rất nhiều khoảng trống rỗng ở giữa.',
          'Kết quả là nước đá nhẹ hơn nước lỏng và nổi lên trên mặt hồ, tạo thành lớp cách nhiệt giữ cho nước bên dưới vẫn ở 4°C để cá và sinh vật thủy sinh sống sót qua mùa đông. Nếu băng chìm xuống đáy, các đại dương cổ đại đã đóng băng từ đáy lên bề mặt hàng tỷ năm trước.'
        ]
      },
      {
        id: 'dna-zipper',
        heading: 'Chiếc "khóa kéo" của ADN và nghệ thuật gấp cuộn Protein',
        paragraphs: [
          'Hai mạch xoắn kép của phân tử ADN không được gắn với nhau bằng liên kết cộng hóa trị bền chặt, mà bằng hàng tỷ liên kết Hydro giữa các cặp bazơ nitơ: A–T nối nhau bằng 2 liên kết Hydro, còn G–C nối nhau bằng 3 liên kết Hydro.',
          'Tại sao tự nhiên lại chọn liên kết "yếu" cho vật liệu di truyền quan trọng nhất? Bởi vì mỗi khi tế bào phân chia hoặc đọc mã gen, enzyme Helicase cần tách hai mạch ADN ra giống như kéo một chiếc khóa áo khoác. Nếu hai mạch dính nhau bằng liên kết cộng hóa trị, tế bào sẽ tốn năng lượng khổng lồ và dễ làm đứt gãy gen. Nhờ liên kết Hydro, tổng hàng tỷ liên kết giữ cả chuỗi ADN cực bền, nhưng enzyme vẫn có thể mở từng nấc một cách nhẹ nhàng.'
        ],
        bullets: [
          'Cặp A = T (Adenine – Thymine): 2 liên kết Hydro — dễ mở hơn nên thường tập trung ở các điểm khởi đầu sao chép gen.',
          'Cặp G ≡ C (Guanine – Cytosine): 3 liên kết Hydro — bền nhiệt hơn, giúp vi khuẩn sống trong suối nước nóng chịu được nhiệt độ cao.',
          'Gấp cuộn Protein: Các chuỗi axit amin tự cuộn thành xoắn alpha (α-helix) và phiến beta (β-sheet) chính nhờ mạng lưới liên kết Hydro nội phân tử.'
        ]
      },
      {
        id: 'everyday-superpowers',
        heading: 'Từ giọt sương, cây cổ thụ 100 mét đến áo giáp chống đạn Kevlar',
        paragraphs: [
          'Liên kết Hydro hiện diện trong những hiện tượng quen thuộc đến mức ta ít khi để ý — lẫn trong những vật liệu kỹ thuật tối tân nhất của con người:'
        ],
        bullets: [
          'Sức căng bề mặt: Các phân tử nước trên bề mặt kéo chặt lấy nhau tạo thành lớp "màng đàn hồi" vô hình, giúp nhện nước bước đi trên mặt hồ mà không chìm.',
          'Cây gỗ đỏ cao hơn 100 mét hút nước lên ngọn: Liên kết Hydro nối các phân tử nước thành chuỗi liên tục không đứt gãy bên trong mạch gỗ, kéo nước ngược trọng lực từ rễ lên tán lá.',
          'Áo giáp chống đạn Kevlar: Sợi Kevlar bền gấp 5 lần thép cùng trọng lượng một phần lớn nhờ các chuỗi polymer nằm song song và khóa chặt vào nhau bằng hàng tỷ liên kết Hydro dày đặc.'
        ]
      }
    ],
    references: [
      'Linus Pauling (1939) — The Nature of the Chemical Bond (khái niệm chuẩn hóa về Liên kết Hydro).',
      'Watson & Crick (1953) — Molecular Structure of Nucleic Acids (Nature) — vai trò liên kết Hydro trong cấu trúc xoắn kép ADN.',
      'IUPAC (2011) — Definition of the Hydrogen Bond (Pure and Applied Chemistry).'
    ]
  },
  entropy: {
    id: 'entropy',
    discipline: 'physics',
    eyebrow: 'VẬT LÝ LÝ THUYẾT · CHUYÊN LUẬN TOÀN TẬP',
    title: 'Entropy: Định luật khắc nghiệt nhất, Mũi tên Thời gian và Số phận của Vũ trụ',
    subtitle:
      'Nếu bạn phải xóa sạch mọi định luật vật lý và chỉ được giữ lại đúng một định luật để hiểu vì sao ta già đi, vì sao ngôi sao tỏa sáng, vì sao máy tính nóng lên và vì sao vũ trụ có một kết thúc — định luật đó chính là Entropy.',
    readTimeMinutes: 16,
    relatedElements: [1, 2, 6, 26],
    diagramType: 'entropy',
    sections: [
      {
        id: 'myth-of-disorder',
        heading: '1. Cú hiểu lầm lớn nhất: Entropy KHÔNG phải là "sự bừa bộn"',
        paragraphs: [
          'Hầu như ai học vật lý phổ thông cũng từng nghe câu: "Entropy là thước đo sự hỗn loạn, giống như căn phòng càng ngày càng bừa bộn nếu bạn không dọn." Câu ví dụ đó nghe rất thuận tai — nhưng về mặt vật lý, nó là một cái bẫy tư duy khiến người ta hiểu sai bản chất của cả Định luật II Nhiệt động lực học.',
          'Hãy thử một thí nghiệm ngay trên bàn của bạn: rót một dòng sữa trắng vào cốc cà phê đen. Lúc mới rót, sữa cuộn thành những dải xoáy tuyệt đẹp, phức tạp và đầy "hỗn loạn" thị giác. Mười phút sau, cốc cà phê trở thành một màu nâu sữa phẳng lặng, đồng nhất và trông "ngăn nắp" hơn hẳn. Vậy trạng thái nào có Entropy cao hơn?',
          'Câu trả lời là cốc cà phê nâu phẳng lặng lúc sau! Thực tế, một tảng băng trôi trong nước có cấu trúc tinh thể rõ ràng có Entropy thấp hơn nước lỏng, và nước lỏng có Entropy thấp hơn hơi nước. Bản chất sâu xa của Entropy không phải là "bừa bộn theo mắt người nhìn", mà là MỨC ĐỘ PHÂN TÁN CỦA NĂNG LƯỢNG và SỐ CÁCH SẮP XẾP VI MÔ (Microstates) tạo nên cùng một trạng thái quan sát được.'
        ],
        callout: {
          label: 'ĐỊNH NGHĨA BẢN CHẤT',
          content: 'Entropy không đo "sự xấu xí hay bừa bộn" — Entropy đo số lượng cách sắp xếp ẩn bên dưới (W) ứng với cùng một trạng thái vĩ mô, và đo mức độ năng lượng đã lan tỏa ra không còn tập trung nữa.'
        }
      },
      {
        id: 'steam-engine-origin',
        heading: '2. Khai sinh từ bụi than: Động cơ hơi nước và công thức dS ≥ δQ / T',
        paragraphs: [
          'Thật trớ trêu, khái niệm triết học sâu sắc nhất của vũ trụ học lại ra đời từ một bài toán kỹ thuật rất trần tục đầu thế kỷ 19: Làm sao để động cơ hơi nước đốt ít than hơn nhưng kéo được nhiều toa tàu hơn?',
          'Năm 1824, kỹ sư trẻ người Pháp Sadi Carnot chứng minh một giới hạn không thể phá vỡ: không có cỗ máy nhiệt nào chuyển hóa được 100% nhiệt lượng thành công cơ học. Muốn sinh công, nhiệt bắt buộc phải chảy từ nguồn nóng (T_h) sang nguồn lạnh (T_c), và một phần năng lượng luôn bị "thuế vũ trụ" giữ lại dưới dạng nhiệt thải vô ích. Hiệu suất tối đa chỉ phụ thuộc vào chênh lệch nhiệt độ: η = 1 - T_c / T_h.',
          'Đến năm 1865, nhà vật lý Đức Rudolf Clausius tổng quát hóa phát hiện này bằng một đại lượng hoàn toàn mới: ông ghép từ tiếng Hy Lạp "en-" (bên trong) và "trope" (sự biến đổi) thành "Entropie" — hàm ý phần năng lượng đã biến đổi thành dạng không thể thu hồi để sinh công được nữa. Ông viết hai câu kết bất hủ cho lịch sử vật lý: "Năng lượng của vũ trụ là hằng số. Entropy của vũ trụ luôn tiến tới cực đại."'
        ],
        callout: {
          label: 'ĐỊNH LUẬT II NHIỆT ĐỘNG LỰC HỌC (CLAUSIUS, 1865)',
          content: 'ΔS = ∫ δQ_rev / T   |   Với mọi hệ cô lập: ΔS_vũ_trụ ≥ 0'
        }
      },
      {
        id: 'boltzmann-gravestone',
        heading: '3. Phương trình khắc trên bia mộ Boltzmann: S = k_B · ln(W)',
        paragraphs: [
          'Nếu Clausius nhìn Entropy từ bên ngoài (nhiệt độ, áp suất), thì nhà vật lý Áo Ludwig Boltzmann đã thực hiện cú nhảy thiên tài khi nhìn thẳng vào hàng tỷ tỷ nguyên tử đang va chạm hỗn loạn bên trong. Ông đặt câu hỏi: "Tại sao nhiệt luôn chảy từ cốc trà nóng sang không khí lạnh, mà không bao giờ tự chảy ngược lại?"',
          'Câu trả lời của Boltzmann hoàn toàn đến từ TOÁN XÁC SUẤT. Hãy tưởng tượng một chiếc hộp chia hai ngăn chứa 40 phân tử khí (như mô phỏng tương tác ngay phía trên). Nếu tất cả 40 phân tử dồn sang ngăn trái, chỉ có DUY NHẤT 1 cách sắp xếp (W = 1). Nhưng nếu 20 phân tử ở trái và 20 phân tử ở phải, số cách chọn 20 phân tử bất kỳ trong 40 phân tử là C(40, 20) = 137.846.528.820 (hơn 137 tỷ cách!).',
          'Với một căn phòng thực tế chứa 10²⁷ phân tử không khí, số cách sắp xếp để không khí rải đều khắp phòng lớn hơn số cách để không khí tự dồn vào một góc tới mức bộ não người không thể tưởng tượng nổi. Vì mỗi vi trạng thái đều có xác suất xuất hiện ngang nhau khi các hạt va chạm ngẫu nhiên, hệ đơn giản là trôi về trạng thái có NHIỀU CÁCH SẮP XẾP NHẤT. Nhiệt không "muốn" lan tỏa — nó lan tỏa chỉ vì có quá nhiều cách để lan tỏa hơn là co cụm!',
          'Công thức S = k_B · ln(W) — nối thế giới vĩ mô (S) với số đếm vi mô (W) qua hằng số Boltzmann k_B = 1,38 × 10⁻²³ J/K — đẹp đến mức người ta đã khắc chính nó lên bia mộ của ông tại Vienna.'
        ],
        callout: {
          label: 'CÔNG THỨC THỐNG KÊ BOLTZMANN',
          content: 'S = k_B · ln(W)   (k_B = 1.380649 × 10⁻²³ J/K  |  W: số vi trạng thái tương thích)'
        }
      },
      {
        id: 'arrow-of-time',
        heading: '4. Mũi tên Thời gian & Bí ẩn lớn nhất mang tên "Giả thuyết Quá khứ"',
        paragraphs: [
          'Hãy dừng lại và suy ngẫm điều kỳ lạ sau: toàn bộ các phương trình cơ bản nhất của vật lý — Định luật Newton (F = ma), Phương trình Maxwell về điện từ, Thuyết Tương đối của Einstein, hay Phương trình sóng Schrödinger trong cơ học lượng tử — đều HOÀN TOÀN ĐỐI XỨNG THEO THỜI GIAN. Nếu bạn thay t bằng -t (tua ngược cuốn phim), mọi quỹ đạo hành tinh hay va chạm giữa hai nguyên tử vẫn hoàn toàn hợp lệ về mặt vật lý!',
          'Vậy tại sao trong đời thực, một quả trứng rơi vỡ không bao giờ tự ghép vỏ bay ngược lên bàn? Tại sao ta chỉ nhớ được hôm qua chứ không "nhớ" được ngày mai? Bởi vì chỉ có DUY NHẤT Định luật II (ΔS ≥ 0) mang tính bất đối xứng theo thời gian. Chiều tăng của Entropy chính là "Mũi tên Thời gian" (The Arrow of Time) phân biệt quá khứ với tương lai.',
          'Nhưng điều đó lại đẩy vật lý vào một câu hỏi sâu thẳm hơn nữa: Nếu Entropy luôn tăng về tương lai, nghĩa là càng lùi về quá khứ thì Entropy càng thấp. Vậy TẠI SAO lúc Vũ trụ mới sinh ra trong Vụ Nổ Lớn (Big Bang) cách đây 13,8 tỷ năm, nó lại ở trong một trạng thái Entropy cực kỳ thấp một cách khó tin như vậy? Nhà vật lý Roger Penrose tính toán rằng xác suất để vũ trụ ngẫu nhiên khởi đầu gọn gàng như Big Bang là nhỏ hơn 1 phần 10^(10^123). Bí ẩn này được gọi là "Giả thuyết Quá khứ" (The Past Hypothesis) — và đến tận thế kỷ 21, nó vẫn là một trong những câu hỏi mở lớn nhất của khoa học.'
        ]
      },
      {
        id: 'maxwells-demon',
        heading: '5. Ác quỷ của Maxwell & Nguyên lý Landauer: Thông tin là Vật lý!',
        paragraphs: [
          'Năm 1867, James Clerk Maxwell đưa ra một thí nghiệm tư tưởng tưởng chừng đánh sập Định luật II: Hãy đặt một sinh vật siêu nhỏ ("Ác quỷ Maxwell") canh một cánh cửa không ma sát giữa hai ngăn khí có cùng nhiệt độ. Mỗi khi thấy phân tử bay nhanh tiến tới, con quỷ mở cửa cho nó sang phải; phân tử bay chậm thì giữ lại bên trái. Sau một lúc, ngăn phải nóng lên, ngăn trái lạnh đi — Entropy giảm xuống mà không cần tốn công!',
          'Suốt gần 100 năm, các nhà vật lý tìm mọi cách để "giết" con quỷ này. Ban đầu người ta nghĩ con quỷ phải tốn năng lượng để chiếu đèn nhìn các phân tử (Leo Szilard, Léon Brillouin). Nhưng năm 1961, nhà vật lý của IBM là Rolf Landauer (và sau đó là Charles Bennett năm 1982) mới tìm ra lời giải chấn động thực sự: con quỷ có thể đo đạc hầu như không tốn năng lượng, NHƯNG nó phải GHI NHỚ tốc độ từng phân tử vào bộ não (bộ nhớ hữu hạn) của nó.',
          'Khi bộ nhớ đầy, để tiếp tục làm việc, con quỷ BẮT BUỘC phải XÓA dữ liệu cũ. Theo Nguyên lý Landauer, việc xóa 1 bit thông tin (đưa trạng thái 0 hoặc 1 bất kỳ về cùng 1 trạng thái 0) làm giảm số trạng thái của bộ nhớ xuống một nửa — do đó bắt buộc phải thải ra môi trường một lượng nhiệt tối thiểu Q ≥ k_B · T · ln(2), làm tăng Entropy môi trường ĐÚNG BẰNG hoặc lớn hơn lượng Entropy mà con quỷ đã cắt giảm! Định luật II được cứu — và nhân loại phát hiện ra một chân lý mới: Thông tin không phải khái niệm trừu tượng, THÔNG TIN LÀ VẬT LÝ.'
        ],
        callout: {
          label: 'GIỚI HẠN LANDAUER (1961)',
          content: 'E_xóa_1_bit ≥ k_B · T · ln(2) ≈ 2.85 × 10⁻²¹ Joule (ở 300 K) — Giới hạn vật lý tuyệt đối cho mọi máy tính!'
        }
      },
      {
        id: 'shannon-information',
        heading: '6. Cầu nối Shannon: Khi Nhiệt động lực học gặp Khoa học Máy tính',
        paragraphs: [
          'Năm 1948, khi Claude Shannon đặt nền móng cho Lý thuyết Thông tin tại Phòng thí nghiệm Bell để nén dữ liệu và truyền tín hiệu điện thoại, ông tìm ra công thức đo lượng thông tin bất ngờ trung bình của một nguồn tin: H = -∑ p_i · log₂(p_i).',
          'Khi Shannon phân vân không biết đặt tên đại lượng H là gì, nhà toán học vĩ đại John von Neumann đã khuyên ông: "Hãy gọi nó là Entropy, vì hai lý do: thứ nhất, hàm toán học của anh đã có sẵn tên đó trong cơ học thống kê; thứ hai — và quan trọng hơn — chẳng ai thực sự hiểu Entropy là gì đâu, nên trong mọi cuộc tranh luận anh sẽ luôn thắng thế!"',
          'Hóa ra đó không phải sự trùng hợp ngẫu nhiên. Entropy nhiệt động lực học thực chất chính là Entropy thông tin Shannon: nó đo lượng thông tin bạn CÒN THIẾU về vị trí và vận tốc chính xác của từng phân tử khi bạn chỉ biết các thông số tổng quan như nhiệt độ và áp suất. Nén file ZIP, mã hóa dữ liệu, huấn luyện trí tuệ nhân tạo (Cross-Entropy Loss) và động cơ tên lửa đều đang vận hành trên cùng một bản chất toán học!'
        ]
      },
      {
        id: 'schrodinger-life',
        heading: '7. Sự sống có vi phạm Định luật II không? — Câu trả lời của Schrödinger',
        paragraphs: [
          'Nhiều người từng thắc mắc: Nếu vũ trụ luôn tiến về phía tan rã và phân tán, thì tại sao trên Trái Đất lại hình thành nên những cấu trúc tinh vi, có trật tự đáng kinh ngạc như tế bào, rừng rậm và bộ não con người? Phải chăng sự sống đang đi ngược lại Định luật II?',
          'Năm 1944, cha đẻ của cơ học lượng tử Erwin Schrödinger xuất bản cuốn sách kinh điển "What is Life?" (Sự sống là gì?) và chỉ ra câu trả lời tuyệt đẹp: Định luật II chỉ áp dụng cho HỆ CÔ LẬP, còn sinh vật sống và Trái Đất là HỆ MỞ.',
          'Trái Đất không "ăn năng lượng" từ Mặt Trời (vì lượng năng lượng Trái Đất bức xạ ra không gian gần như bằng đúng lượng nhận từ Mặt Trời!). Thứ thực sự nuôi dưỡng sự sống là DÒNG ENTROPY THẤP: Mặt Trời gửi tới Trái Đất các photon ánh sáng nhìn thấy có năng lượng cao, tập trung (Entropy thấp); thực vật và sinh vật sử dụng chúng để xây dựng ADN và cơ thể, rồi thải ngược ra vũ trụ lạnh lẽo khoảng 20 photon hồng ngoại năng lượng thấp cho mỗi 1 photon Mặt Trời nhận vào (Entropy tăng gấp 20 lần!).',
          'Nói cách khác, cơ thể bạn giữ được trật tự bên trong bằng cách đóng vai trò như một cỗ máy "xuất khẩu Entropy" ra môi trường. Sinh vật sống không chống lại Định luật II — chúng thực chất là con đường giúp vũ trụ TĂNG ENTROPY NHANH HƠN!'
        ],
        bullets: [
          '1 photon ánh sáng Mặt Trời (~5800 K) đi vào Trái Đất → mang Entropy rất thấp.',
          '~20 photon hồng ngoại (~290 K) bức xạ từ Trái Đất ra không gian → mang Entropy cao gấp ~20 lần.',
          'Nhờ "khoản chênh lệch Entropy" đó mà mưa rơi, gió thổi, cây quang hợp và ý thức con người tồn tại.'
        ]
      },
      {
        id: 'black-hole-entropy',
        heading: '8. Entropy của Hố đen & Nguyên lý Toàn ảnh (Bekenstein – Hawking)',
        paragraphs: [
          'Thập niên 1970, vật lý đối mặt với một khủng hoảng mới: Nếu bạn ném một cốc trà nóng (chứa rất nhiều Entropy) vào một Hố đen, cốc trà biến mất hoàn toàn sau Chân trời Sự kiện — vậy Entropy của vũ trụ có vừa bị giảm đi và vi phạm Định luật II không?',
          'Nghiên cứu sinh trẻ Jacob Bekenstein (1972) mạnh dạn đề xuất rằng chính Hố đen phải có Entropy, và Stephen Hawking (1974) đã chứng minh điều đó bằng cơ học lượng tử khi phát hiện Hố đen không hoàn toàn đen mà phát ra "Bức xạ Hawking" có nhiệt độ.',
          'Cú sốc lớn nhất nằm ở công thức Bekenstein–Hawking: Thông thường, Entropy của một căn phòng tỉ lệ với THỂ TÍCH (m³) của nó. Nhưng Entropy của Hố đen lại tỉ lệ với DIỆN TÍCH BỀ MẶT (m²) của Chân trời Sự kiện — tính bằng đơn vị diện tích Planck siêu nhỏ (l_P² ≈ 10⁻⁷⁰ m²)! Một Hố đen siêu khối lượng ở tâm Dải Ngân Hà (Sagittarius A*) chứa lượng Entropy lớn hơn tất cả các ngôi sao trong thiên hà cộng lại hàng tỷ lần.',
          'Việc toàn bộ thông tin của một vùng không gian 3 chiều lại có thể mã hóa trọn vẹn trên bề mặt 2 chiều bao quanh nó đã khai sinh ra "Nguyên lý Toàn ảnh" (Holographic Principle) — một trong những manh mối sâu sắc nhất hướng tới Lý thuyết Hấp dẫn Lượng tử.'
        ],
        callout: {
          label: 'CÔNG THỨC ENTROPY HỐ ĐEN BEKENSTEIN–HAWKING',
          content: 'S_BH = (k_B · c³ · A) / (4 · G · ħ)   — Gộp cả 4 hằng số vĩ đại: Nhiệt động (k_B), Tương đối (c), Hấp dẫn (G), Lượng tử (ħ)!'
        }
      },
      {
        id: 'heat-death',
        heading: '9. Kịch bản cuối cùng: Cái chết Nhiệt của Vũ trụ (Heat Death)',
        paragraphs: [
          'Nếu ΔS ≥ 0 không bao giờ dừng lại, tương lai xa xôi của Vũ trụ sẽ đi về đâu? Các nhà vũ trụ học chia tương lai thành những kỷ nguyên dài đến chóng mặt:',
          '• Kỷ nguyên Sao (hiện tại đến ~10¹⁴ năm): Khí Hydro cạn dần, các ngôi sao cuối cùng (sao lùn đỏ) tắt lịm. Bầu trời đêm trở nên tối đen hoàn toàn.',
          '• Kỷ nguyên Suy biến (10¹⁴ đến 10⁴⁰ năm): Vũ trụ chỉ còn lại tàn tích nguội lạnh: sao lùn trắng, sao neutron và Hố đen. Nếu proton phân rã, mọi vật chất thông thường dần tan biến thành bức xạ.',
          '• Kỷ nguyên Hố đen (10⁴⁰ đến 10¹⁰⁰ năm): Ngay cả những Hố đen siêu khối lượng cũng từ từ bốc hơi qua Bức xạ Hawking trong hàng googol (10¹⁰⁰) năm.',
          '• Kỷ nguyên Tối (Heat Death): Cuối cùng, vũ trụ chỉ còn là một biển photon cực loãng và lạnh gần 0 tuyệt đối, ở trạng thái cân bằng nhiệt hoàn hảo. Khi Entropy chạm trần cực đại, không còn chênh lệch nhiệt độ, không còn bất kỳ quá trình vật lý hay sinh học nào có thể xảy ra nữa — và Mũi tên Thời gian chính thức biến mất.'
        ]
      },
      {
        id: 'complexity-bloom',
        heading: '10. Lời kết: Chúng ta là những bông hoa nở trên sườn dốc của Entropy',
        paragraphs: [
          'Thoạt nghe, Entropy mang vẻ bi quan: mọi thứ rồi sẽ tàn phai, mọi ngôi sao rồi sẽ tắt. Nhưng nhà vật lý Sean Carroll đã chỉ ra một bức tranh hoàn toàn ngược lại — và đó là ý tưởng đẹp nhất về vị trí của con người trong vũ trụ.',
          'Hãy quay lại cốc cà phê sữa ở Chương 1. Lúc mới rót (Entropy cực thấp): sữa ở trên, cà phê ở dưới — rất ĐƠN GIẢN. Khi đã hòa tan hết (Entropy cực đại): một màu nâu đồng nhất — cũng rất ĐƠN GIẢN. Khoảnh khắc đẹp nhất, phức tạp nhất với hàng nghìn dải xoáy tinh xảo chỉ xuất hiện ở GIAI ĐOẠN TRUNG GIAN khi sữa đang tan vào cà phê!',
          'Vũ trụ cũng hệt như vậy. Độ phức tạp (Complexity) — từ thiên hà xoắn ốc, hành tinh xanh, đại dương, ADN, âm nhạc đến ý thức suy ngẫm về chính vũ trụ — KHÔNG tồn tại ở trạng thái Entropy = 0, cũng KHÔNG tồn tại ở trạng thái Cái chết Nhiệt. Nó chỉ nở rộ trên chính sườn dốc nơi Entropy đang tăng lên. Ta không sống "bất chấp" Entropy — ta tồn tại NHỜ CÓ dòng chảy của Entropy.'
        ]
      }
    ],
    references: [
      'Rudolf Clausius (1865) — Über verschiedene für die Anwendung bequeme Formen der Hauptgleichungen der mechanischen Wärmetheorie.',
      'Ludwig Boltzmann (1877) — Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung.',
      'Erwin Schrödinger (1944) — What is Life? The Physical Aspect of the Living Cell (Cambridge University Press).',
      'Claude E. Shannon (1948) — A Mathematical Theory of Communication (Bell System Technical Journal).',
      'Rolf Landauer (1961) — Irreversibility and Heat Generation in the Computing Process (IBM Journal of Research and Development).',
      'Jacob D. Bekenstein (1973) & Stephen W. Hawking (1974) — Black Holes and Entropy / Black Hole Explosions (Physical Review D / Nature).',
      'Sean Carroll (2010) — From Eternity to Here: The Quest for the Ultimate Theory of Time.'
    ]
  }
};
