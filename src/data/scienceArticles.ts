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
  eyebrow: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  relatedElements: number[]; // Atomic numbers (e.g. [1, 8, 7, 9])
  diagramType?: 'hydrogen-bond';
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
  }
};
