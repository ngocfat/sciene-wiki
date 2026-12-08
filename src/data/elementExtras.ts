export interface VeritasiumFact {
  id: string;
  tag: string;
  question: string;
  teaser: string;
  explanation: string;
  scienceTakeaway: string;
}

export interface ResearchMilestone {
  year: string;
  title: string;
  source: string;
  summary: string;
  impact: string;
}

export interface ElementGalleryItem {
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export interface ElementExtras {
  elementNumber: number;
  facts: VeritasiumFact[];
  research: ResearchMilestone[];
  gallery: ElementGalleryItem[];
}

export const ELEMENT_EXTRAS: Record<number, ElementExtras> = {
  1: {
    elementNumber: 1,
    gallery: [
      {
        src: '/images/hydro-nebula.jpg',
        tag: 'THIÊN VĂN · 656.3 NM',
        title: 'Ánh đỏ H-alpha của các tinh vân Hydro',
        caption:
          'Khi các ngôi sao trẻ phát tia cực tím ion hóa mây khí Hydro, electron tái kết hợp và nhảy từ mức n=3 xuống n=2, phát ra ánh sáng đỏ rực H-alpha (656.3 nm) — màu sắc đặc trưng của các vườn ươm sao trong vũ trụ.'
      },
      {
        src: '/images/hydro-jupiter-core.jpg',
        tag: 'VẬT LÝ HÀNH TINH · >200 GPA',
        title: 'Đại dương Hydro kim loại trong lòng Sao Mộc',
        caption:
          'Dưới áp suất gấp hàng triệu lần khí quyển Trái Đất, khí Hydro bị nén thành chất lỏng kim loại dẫn điện khổng lồ, tạo ra từ trường mạnh nhất Hệ Mặt Trời.'
      },
      {
        src: '/images/hydro-rocket-launch.jpg',
        tag: 'HÀNG KHÔNG VŨ TRỤ · LH₂ + LOX',
        title: 'Tên lửa đẩy đốt cháy Hydro lỏng (STS-120)',
        caption:
          'Bình nhiên liệu cam khổng lồ chứa Hydro lỏng (-253°C) và Oxy lỏng. Khi đốt cháy tạo lực đẩy cực lớn và chỉ thải ra hơi nước tinh khiết.'
      }
    ],
    facts: [
      {
        id: 'heavy-water-sinks',
        tag: 'NGHỊCH LÝ VẬT LÝ',
        question: 'Tại sao một viên đá "nước nặng" (D₂O) lại CHÌM trong cốc nước thường?',
        teaser: 'Chúng ta quen thấy nước đá nổi trên mặt nước. Nhưng chỉ cần thay 2 nguyên tử Proti bằng Đơteri, viên đá sẽ chìm thẳng xuống đáy!',
        explanation:
          'Nước đá thường (H₂O) nổi vì mạng tinh thể lục giác rỗng làm khối lượng riêng của nó (~0.917 g/cm³) nhỏ hơn nước lỏng (1.0 g/cm³). Nhưng trong nước nặng (D₂O), mỗi nguyên tử Hydro có thêm 1 neutron, làm phân tử nặng hơn khoảng 11%. Dù nước đá D₂O vẫn có cấu trúc tinh thể rỗng tương tự, khối lượng riêng của nó lên tới ~1.017 g/cm³ — nặng hơn nước lỏng bình thường nên chìm xuống đáy ngay lập tức!',
        scienceTakeaway: 'Đây là thí nghiệm trực quan nhất cho thấy neutron tuy không mang điện nhưng thay đổi mạnh tính chất vật lý của đồng vị nhẹ.'
      },
      {
        id: '13-8-billion-years',
        tag: 'VŨ TRỤ HỌC',
        question: 'Mọi nguyên tử Hydro trong cơ thể bạn đều đã 13,8 tỷ năm tuổi',
        teaser: 'Cacbon hay Sắt trong người bạn ra đời trong các ngôi sao muộn hơn. Riêng Hydro thì cổ xưa bằng chính Vũ trụ.',
        explanation:
          'Các ngôi sao không tạo ra Hydro — chúng chỉ tiêu thụ Hydro để tổng hợp thành Heli và các nguyên tố nặng hơn. Do đó, gần như toàn bộ nguyên tử Hydro có mặt trong phân tử nước (H₂O) và ADN trong cơ thể bạn ngày hôm nay đều là những proton nguyên thủy được sinh ra trực tiếp trong vài phần triệu giây đầu tiên sau Vụ Nổ Lớn (Big Bang).',
        scienceTakeaway: 'Cơ thể bạn chứa khoảng 10% khối lượng (và hơn 60% số nguyên tử) là vật chất nguyên thủy trực tiếp từ Big Bang.'
      },
      {
        id: 'invisible-flame',
        tag: 'QUANG HỌC & AN TOÀN',
        question: 'Tại sao ngọn lửa Hydro cháy cực nóng nhưng gần như VÔ HÌNH ban ngày?',
        teaser: 'Trong các trạm nhiên liệu NASA, kỹ sư từng phải dùng... chổi rơm quét qua không khí để phát hiện đám cháy Hydro!',
        explanation:
          'Màu vàng cam quen thuộc của lửa nến hay lửa củi thực chất là ánh sáng phát ra từ các hạt muội than (Cacbon) bị nung nóng đỏ rực. Khi Hydro tinh khiết cháy (2H₂ + O₂ → 2H₂O), sản phẩm duy nhất là hơi nước — hoàn toàn không có Cacbon! Năng lượng bức xạ chủ yếu nằm ở vùng cực tím (UV) và hồng ngoại mà mắt người không thấy được, nên dưới ánh sáng ban ngày ngọn lửa Hydro gần như trong suốt dù nhiệt độ vượt 2.000 °C.',
        scienceTakeaway: 'Ngày nay các cơ sở tên lửa sử dụng camera hồng ngoại và cảm biến tia cực tím chuyên dụng để phát hiện rò rỉ cháy Hydro.'
      },
      {
        id: 'jeans-escape',
        tag: 'KHÍ QUYỂN HỌC',
        question: 'Tại sao bầu khí quyển Trái Đất không thể giữ nổi khí Hydro tự do?',
        teaser: 'Hydro là nguyên tố phổ biến nhất vũ trụ, nhưng trong không khí bạn đang hít thở chỉ có 0,00005% là khí H₂.',
        explanation:
          'Ở cùng một nhiệt độ, phân tử càng nhẹ thì chuyển động nhiệt càng nhanh (v ∝ 1/√m). Vì phân tử H₂ nhẹ gấp 14 lần Nitơ (N₂), vận tốc trung bình của nó ở tầng khí quyển trên lên tới ~1,9 km/s, và một tỷ lệ đáng kể các phân tử ở đuôi phân bố Maxwell-Boltzmann vượt qua vận tốc thoát ly của Trái Đất (11,2 km/s). Qua hàng tỷ năm, Trái Đất liên tục "rò rỉ" khí Hydro tự do ra ngoài vũ trụ (hiện tượng thoát ly Jeans).',
        scienceTakeaway: 'Hydro chỉ ở lại được trên Trái Đất nhờ bị "khóa chặt" trong các phân tử nặng hơn như nước (H₂O) và hợp chất hữu cơ.'
      },
      {
        id: 'empty-space-atom',
        tag: 'CƠ HỌC LƯỢNG TỬ',
        question: 'Một nguyên tử Hydro thực chất rỗng tới 99,9999999999996% — vậy sao vật chất lại cứng?',
        teaser: 'Nếu phóng to hạt nhân proton bằng một quả bóng tennis đặt giữa sân vận động, electron sẽ ở tận... bên ngoài thành phố.',
        explanation:
          'Bán kính proton chỉ khoảng 0,84 femtomet (10⁻¹⁵ m), trong khi bán kính Bohr của nguyên tử Hydro là 53 picomet (10⁻¹¹ m) — lớn hơn gấp ~63.000 lần. Tuy nhiên, "khoảng không" đó không hề trống rỗng theo nghĩa cổ điển: nó chứa đầy đám mây hàm sóng electron và trường điện từ. Khi bạn chạm tay vào mặt bàn, lực đẩy tĩnh điện giữa các lớp electron và Nguyên lý loại trừ Pauli ngăn các nguyên tử đi xuyên qua nhau.',
        scienceTakeaway: 'Độ rắn chắc của vật chất không đến từ "vỏ cứng" mà từ các lực lượng tử vô hình.'
      },
      {
        id: 'antihydrogen-gravity',
        tag: 'VẬT LÝ HIỆN ĐẠI',
        question: 'Nếu thả một nguyên tử Phản Hydro (Antihydrogen), nó rơi XUỐNG hay bay LÊN?',
        teaser: 'Phản vật chất có điện tích ngược lại với vật chất thường. Suốt gần 1 thế kỷ, giới vật lý tự hỏi liệu nó có "phản trọng lực" không.',
        explanation:
          'Phản Hydro gồm 1 phản proton (điện tích âm) và 1 positron (điện tích dương). Tháng 9/2023, nhóm thí nghiệm ALPHA-g tại CERN đã bẫy hàng nghìn nguyên tử Phản Hydro trong từ trường rồi thả chúng rơi tự do trong ống chân không thẳng đứng. Kết quả đăng trên tạp chí Nature cho thấy Phản Hydro vẫn rơi XUỐNG với gia tốc xấp xỉ 0,75g — phù hợp với Thuyết Tương đối Rộng của Einstein và bác bỏ giả thuyết phản trọng lực.',
        scienceTakeaway: 'Hydro và Phản Hydro là cặp thử nghiệm chính xác nhất để kiểm tra những định luật nền tảng nhất của vũ trụ.'
      }
    ],
    research: [
      {
        year: '1913',
        title: 'Mô hình nguyên tử Bohr & giải mã quang phổ Hydro',
        source: 'Niels Bohr · Philosophical Magazine',
        summary:
          'Lần đầu lượng tử hóa mômen động lượng của electron quanh hạt nhân Hydro, tính ra chính xác từng bước sóng của dãy Balmer và hằng số Rydberg từ các hằng số cơ bản.',
        impact: 'Đặt nền móng cho Cơ học Lượng tử và giải thích vì sao nguyên tử không sụp đổ.'
      },
      {
        year: '1947',
        title: 'Dịch chuyển Lamb (Lamb Shift) trong nguyên tử Hydro',
        source: 'Willis Lamb & Robert Retherford · Physical Review',
        summary:
          'Dùng kỹ thuật vi sóng đo được sự chênh lệch năng lượng siêu nhỏ (1057 MHz) giữa hai trạng thái 2S₁/₂ và 2P₁/₂ của Hydro — điều mà phương trình Dirac kinh điển dự đoán phải bằng nhau tuyệt đối.',
        impact: 'Trực tiếp khai sinh Điện động lực học Lượng tử (QED) — lý thuyết vật lý chính xác nhất lịch sử, mang về Giải Nobel Vật lý 1955.'
      },
      {
        year: '1951',
        title: 'Phát hiện Vạch vô tuyến 21 cm của Hydro liên sao',
        source: 'Harold Ewen & Edward Purcell · Nature',
        summary:
          'Bằng một chiếc ăng-ten hình kèn tự lắp ngoài cửa sổ phòng thí nghiệm Harvard, hai nhà vật lý đã thu được tín hiệu 1420 MHz phát ra từ sự đảo chiều spin của Hydro trung hòa trong không gian.',
        impact: 'Mở ra ngành Thiên văn Vô tuyến hiện đại, lần đầu vẽ được cấu trúc nhánh xoắn ốc của Dải Ngân Hà.'
      },
      {
        year: '2020',
        title: 'Bằng chứng thực nghiệm về Hydro kim loại dưới áp suất 425 GPa',
        source: 'Paul Loubeyre, Florent Occelli & Paul Dumas (CEA Pháp) · Nature',
        summary:
          'Sử dụng đe kim cương hình xuyến kết hợp chùm tia hồng ngoại synchrotron, nhóm nghiên cứu ghi nhận sự đóng khe năng lượng đột ngột của Hydro rắn ở 425 GPa (~4,2 triệu atm) — dấu hiệu chuyển pha sang kim loại.',
        impact: 'Tiến gần hơn tới việc kiểm chứng dự đoán năm 1935 rằng Hydro kim loại có thể là chất siêu dẫn ở nhiệt độ phòng.'
      },
      {
        year: '2022',
        title: 'Đánh lửa Nhiệt hạch (Fusion Ignition) lần đầu tiên trong lịch sử',
        source: 'National Ignition Facility (NIF) · Lawrence Livermore National Lab',
        summary:
          '192 chùm tia laser cực mạnh nén viên nhiên liệu chứa đồng vị Đơteri và Triti của Hydro, tạo ra 3,15 MJ năng lượng nhiệt hạch từ 2,05 MJ năng lượng laser chiếu vào (hệ số Q > 1,5).',
        impact: 'Chứng minh tính khả thi khoa học của năng lượng nhiệt hạch có kiểm soát trong phòng thí nghiệm.'
      },
      {
        year: '2023',
        title: 'Đo trực tiếp tác dụng của trọng lực lên Phản Hydro',
        source: 'Nhóm hợp tác ALPHA · CERN · Nature',
        summary:
          'Quan sát hàng nghìn nguyên tử Phản Hydro rơi tự do trong bẫy từ trường thẳng đứng, xác nhận phản vật chất chịu lực hút hấp dẫn hướng xuống giống vật chất thường.',
        impact: 'Khẳng định Nguyên lý Tương đương Yếu của Einstein áp dụng cho cả phản vật chất.'
      }
    ]
  },
  6: {
    elementNumber: 6,
    gallery: [
      {
        src: '/images/carbon-real-diamond.jpg',
        tag: 'KHOÁNG VẬT THẬT · 10 MOHS',
        title: 'Kim cương tự nhiên (Shaan-e-Kolkata, 121.32 carat)',
        caption:
          'Ảnh chụp viên kim cương tự nhiên trên nền tối. Dù cứng nhất tự nhiên nhờ mạng tứ diện sp³, nó vẫn hoàn toàn là nguyên tử Cacbon tinh khiết.'
      },
      {
        src: '/images/carbon-real-graphite.jpg',
        tag: 'KHOÁNG VẬT THẬT · QUÉBEC, CANADA',
        title: 'Tinh thể Than chì tự nhiên ánh kim',
        caption:
          'Mẫu khoáng vật Than chì nguyên sinh với ánh kim xám đặc trưng — mềm đến mức tách lớp dễ dàng trên giấy nhưng dẫn điện tốt.'
      },
      {
        src: '/images/carbon-diamond-graphite.jpg',
        tag: 'TINH THỂ HỌC · SP³ VS SP²',
        title: 'Kim cương và Than chì: Khác biệt từ góc liên kết',
        caption:
          'Cùng làm từ 100% nguyên tử Cacbon, nhưng mạng tứ diện sp³ biến Kim cương thành tinh thể cứng nhất tự nhiên, còn mạng lớp lục giác sp² khiến Than chì mềm và dẫn điện.'
      },
      {
        src: '/images/carbon-graphene-buckyball.jpg',
        tag: 'VẬT LIỆU NANO · 2D & C₆₀',
        title: 'Graphene đơn lớp và Lồng cầu Fullerene C₆₀',
        caption:
          'Graphene chỉ dày đúng 1 nguyên tử (0.34 nm) nhưng bền hơn thép 200 lần; khi uốn khép kín thành quả cầu 60 nguyên tử, nó tạo ra phân tử Fullerene C₆₀.'
      }
    ],
    facts: [
      {
        id: 'burn-diamond',
        tag: 'NGHỊCH LÝ HÓA HỌC',
        question: 'Kim cương cứng nhất tự nhiên, nhưng bạn có thể ĐỐT CHÁY nó biến mất hoàn toàn không?',
        teaser: 'Người ta nói "kim cương là vĩnh cửu", nhưng về mặt nhiệt động học, kim cương thực chất đang tự biến thành... than chì.',
        explanation:
          'Cứng (khả năng chống trầy xước) không đồng nghĩa với trơ về mặt hóa học. Nếu nung nóng một viên kim cương trong luồng khí oxy tinh khiết lên khoảng 700–850°C, các nguyên tử Cacbon sẽ phản ứng hoàn toàn với oxy (C + O₂ → CO₂) và viên kim cương sẽ cháy rực rồi biến mất không để lại một hạt tro nào! Hơn nữa, ở áp suất thường, than chì mới là dạng bền nhiệt động hơn kim cương — kim cương chỉ không biến thành than chì vì rào cản năng lượng kích hoạt quá lớn.',
        scienceTakeaway: 'Độ cứng cơ học phụ thuộc vào mạng tinh thể sp³, còn phản ứng cháy phụ thuộc vào ái lực hóa học với oxy.'
      },
      {
        id: 'why-not-silicon',
        tag: 'SINH HỌC VŨ TRỤ',
        question: 'Silic phổ biến gấp 150 lần Cacbon trong vỏ Trái Đất — tại sao sự sống lại chọn Cacbon?',
        teaser: 'Silic cũng có hóa trị 4 như Cacbon và nằm ngay bên dưới nó trong Bảng tuần hoàn. Vậy sao không có "sinh vật nền Silic"?',
        explanation:
          'Có 3 lý do chí mạng khiến Silic thất bại: Thứ nhất, liên kết Si–Si yếu hơn nhiều so với C–C và dễ bị nước phá hủy. Thứ hai, Silic khó tạo liên kết đôi/ba bền vững để làm các phân tử sinh học phức tạp. Thứ ba — quan trọng nhất — khi Cacbon hô hấp với Oxy, nó tạo ra khí CO₂ dễ hòa tan và thải ra ngoài; còn khi Silic phản ứng với Oxy, nó tạo ra SiO₂ — chính là CÁT và THẠCH ANH rắn không tan! Một sinh vật nền Silic sẽ thở ra... sỏi đá.',
        scienceTakeaway: 'Khả năng tạo khí CO₂ hòa tan và mạch C–C linh hoạt giúp Cacbon trở thành nguyên tố độc nhất vô nhị cho sự sống.'
      },
      {
        id: 'radioactive-human',
        tag: 'VẬT LÝ HẠT NHÂN',
        question: 'Mỗi giây trôi qua, bên trong cơ thể bạn có hàng nghìn nguyên tử Cacbon đang tự phát phóng xạ',
        teaser: 'Bạn không cần đến gần nhà máy điện hạt nhân — chính bạn cũng là một nguồn phát tia beta yếu.',
        explanation:
          'Khoảng 1 phần nghìn tỷ nguyên tử Cacbon trong cơ thể bạn là đồng vị phóng xạ tự nhiên Carbon-14 (¹⁴C) hấp thụ từ thức ăn và không khí. Trung bình một người nặng 70 kg chứa khoảng 16 kg Cacbon, trong đó lượng ¹⁴C thực hiện khoảng 3.000 đến 4.000 phân rã beta mỗi giây! Lượng bức xạ này hoàn toàn vô hại vì cơ thể tiến hóa cùng nó hàng tỷ năm nay.',
        scienceTakeaway: 'Phóng xạ tự nhiên (¹⁴C và ⁴⁰K) là một phần bình thường của sinh quyển Trái Đất.'
      },
      {
        id: 'graphite-conducts',
        tag: 'VẬT LIỆU HỌC',
        question: 'Tại sao ruột bút chì dẫn điện tốt, còn viên kim cương đắt tiền lại cách điện hoàn toàn?',
        teaser: 'Cả hai đều có 6 electron trên mỗi nguyên tử Cacbon, nhưng số phận của electron thứ 4 lại khác nhau một trời một vực.',
        explanation:
          'Trong kim cương (lai hóa sp³), cả 4 electron hóa trị đều bị "nhốt chặt" trong 4 liên kết cộng hóa trị cục bộ, không còn electron tự do nào để dẫn dòng điện. Ngược lại, trong than chì (lai hóa sp²), mỗi nguyên tử chỉ dùng 3 electron để liên kết trong mặt phẳng lục giác; electron thứ 4 nằm ở orbital p vuông góc, hòa chung thành một "biển electron" tự do trượt dọc theo từng lớp — cho phép dòng điện chạy qua dễ dàng.',
        scienceTakeaway: 'Tính dẫn điện của vật liệu không chỉ phụ thuộc vào nguyên tố mà phụ thuộc vào cách các electron được chia sẻ trong mạng tinh thể.'
      },
      {
        id: 'vantablack-cnt',
        tag: 'QUANG HỌC CỰC HẠN',
        question: 'Vật chất tối nhất con người từng tạo ra (hấp thụ 99,965% ánh sáng) làm từ gì?',
        teaser: 'Khi chiếu tia laser vào nó, chấm sáng biến mất như rơi vào một hố đen mini.',
        explanation:
          'Vantablack là một "khu rừng" gồm hàng tỷ ống nano Cacbon (Carbon Nanotubes) mọc thẳng đứng sát nhau trên bề mặt kim loại. Khi photon ánh sáng chiếu vào, nó bị bẫy giữa các khe ống nano và nảy qua lại liên tục cho đến khi bị hấp thụ hoàn toàn thành nhiệt lượng, chỉ có 0,035% ánh sáng phản xạ ra ngoài — khiến mắt người mất hoàn toàn cảm giác về khối 3D của vật thể.',
        scienceTakeaway: 'Cấu trúc nano hình học của Cacbon cho phép điều khiển ánh sáng ở giới hạn vật lý.'
      },
      {
        id: 'hoyle-fine-tuning',
        tag: 'THIÊN VĂN HỌC',
        question: 'Sự tồn tại của bạn phụ thuộc vào một "trùng hợp lượng tử" ở mức 7,65 MeV',
        teaser: 'Nếu mức năng lượng hạt nhân của Cacbon-12 lệch đi chỉ 4%, cả vũ trụ sẽ gần như không có Cacbon lẫn Oxy.',
        explanation:
          'Quá trình ghép 3 hạt nhân Heli thành 1 hạt nhân Cacbon-12 trong lòng sao chỉ xảy ra hiệu quả nhờ hạt nhân ¹²C tình cờ có một trạng thái kích thích cộng hưởng đúng bằng tổng năng lượng của ⁸Be + ⁴He (7,65 MeV). Đồng thời, hạt nhân Oxy-16 lại KHÔNG có mức cộng hưởng ngay trên ngưỡng đó, nên Cacbon không bị đốt sạch thành Oxy. Nhà thiên văn Fred Hoyle gọi đây là khám phá khiến ông kinh ngạc nhất về sự tinh chỉnh của các hằng số tự nhiên.',
        scienceTakeaway: 'Cacbon tồn tại dồi dào trên Trái Đất là kết quả trực tiếp của cấu trúc mức năng lượng hạt nhân lượng tử.'
      }
    ],
    research: [
      {
        year: '1828',
        title: 'Tổng hợp Urê — Khai sinh Hóa học Hữu cơ',
        source: 'Friedrich Wöhler · Annalen der Physik',
        summary:
          'Lần đầu tiên tổng hợp thành công một hợp chất hữu cơ (Urê) từ chất vô cơ (Amoni xianat) trong phòng thí nghiệm mà không cần đến sinh vật sống.',
        impact: 'Đánh đổ thuyết "Sinh lực" (Vitalism) và mở đường cho toàn bộ ngành hóa học hữu cơ, dược phẩm và polymer.'
      },
      {
        year: '1953',
        title: 'Dự đoán Trạng thái Hoyle của hạt nhân Carbon-12',
        source: 'Fred Hoyle · Astrophysical Journal',
        summary:
          'Từ thực tế vũ trụ có nhiều Cacbon, Fred Hoyle dự đoán trước khi đo đạc rằng hạt nhân ¹²C bắt buộc phải có mức cộng hưởng ở 7,65 MeV — và phòng thí nghiệm Caltech đã tìm thấy đúng như vậy.',
        impact: 'Giải mã hoàn chỉnh cách các ngôi sao tổng hợp các nguyên tố nền tảng của sự sống.'
      },
      {
        year: '1960',
        title: 'Giải Nobel cho Phương pháp Định tuổi Carbon-14',
        source: 'Willard F. Libby · Giải Nobel Hóa học',
        summary:
          'Phát triển kỹ thuật đo lượng đồng vị phóng xạ ¹⁴C còn lại trong mẫu vật hữu cơ để xác định tuổi chính xác lên tới 50.000 năm.',
        impact: 'Cách mạng hóa ngành khảo cổ học, nhân chủng học và cổ khí hậu học toàn cầu.'
      },
      {
        year: '1985',
        title: 'Phát hiện Fullerene C₆₀ (Buckyball)',
        source: 'Harold Kroto, Richard Smalley & Robert Curl · Nature (Nobel 1996)',
        summary:
          'Dùng tia laser bắn bay hơi than chì tạo ra phân tử cầu rỗng gồm đúng 60 nguyên tử Cacbon đối xứng như quả bóng đá.',
        impact: 'Khai mở kỷ nguyên Hóa học Nano và dẫn tới việc phát hiện ống nano Cacbon (CNT).'
      },
      {
        year: '2004',
        title: 'Cô lập thành công Graphene 2D bằng băng dính',
        source: 'Andre Geim & Konstantin Novoselov · Science (Nobel Vật lý 2010)',
        summary:
          'Dùng băng dính văn phòng bóc tách lặp đi lặp lại tinh thể than chì để thu được tấm Graphene dày đúng 1 nguyên tử và đo được tính chất điện tử phi thường của nó.',
        impact: 'Mở ra lĩnh vực vật liệu 2 chiều (2D materials), điện tử siêu tốc và pin thế hệ mới.'
      }
    ]
  },
  41: {
    elementNumber: 41,
    gallery: [
      {
        src: '/images/niobium-crystals.jpg',
        tag: 'MẪU KHOÁNG VẬT · TINH KHIẾT 99.99%',
        title: 'Tinh thể Niobi điện phân & khối lập phương 1 cm³ anodize',
        caption:
          'Tinh thể Niobi màu trắng xám ánh kim bên cạnh khối lập phương 1 cm³ đã được điện phân tạo màu xanh lam bằng màng oxit Nb₂O₅.'
      },
      {
        src: '/images/niobium-anodized.jpg',
        tag: 'GIAO THOA MÀNG MỎNG · ANODIZE',
        title: 'Bảng màu tự nhiên của Niobi ở các mức điện áp khác nhau',
        caption:
          'Không dùng bất kỳ giọt sơn hay phẩm nhuộm nào — màu sắc xuất hiện hoàn toàn do hiện tượng giao thoa ánh sáng trên lớp oxit mỏng.'
      }
    ],
    facts: [
      {
        id: 'nb-lanthanide-contraction',
        tag: 'BÍ ẨN BẢNG TUẦN HOÀN',
        question: 'Tại sao Niobi (Z=41) và Tantan (Z=73) cách nhau tới 32 ô nhưng kích thước gần như Y HỆT nhau?',
        teaser: 'Thông thường đi xuống 1 chu kỳ thì nguyên tử phải to ra rõ rệt. Nhưng riêng cặp Nb – Ta lại làm giới hóa học đau đầu suốt 45 năm.',
        explanation:
          'Nằm giữa Niobi (chu kỳ 5) và Tantan (chu kỳ 6) là 14 nguyên tố họ Lantan (4f). Các electron ở phân lớp 4f che chắn điện tích hạt nhân cực kỳ kém, khiến lực hút của 73 proton kéo lớp vỏ ngoài của Tantan co rút lại mạnh bất thường (hiệu ứng Co Lantan — Lanthanide Contraction). Kết quả là bán kính nguyên tử của Ta (146 pm) gần bằng hệt Nb (146 pm), khiến tính chất hóa học của chúng giống nhau đến mức gần như không thể tách bằng phương pháp cổ điển.',
        scienceTakeaway: 'Hiệu ứng Co Lantan giải thích vì sao các nguyên tố chu kỳ 6 lại đặc, nặng và có kích thước tương đương chu kỳ 5.'
      },
      {
        id: 'nb-structural-color',
        tag: 'QUANG HỌC MÀNG MỎNG',
        question: 'Màu xanh, vàng, tím trên trang sức Niobi đến từ đâu nếu không dùng sơn?',
        teaser: 'Dù bạn cọ rửa hay đeo hàng chục năm, lớp màu trên Niobi không phải sơn phủ — nó hoạt động giống hệt màu cánh bướm Morpho hay váng dầu.',
        explanation:
          'Khi điện phân (anodize) Niobi, một lớp màng oxit Nb₂O₅ trong suốt mọc lên dày thêm ~2,1 nanomet cho mỗi Volt. Một phần ánh sáng phản xạ ngay ở mặt trên lớp oxit, phần khác đi xuyên qua rồi phản xạ ở mặt kim loại bên dưới. Hai sóng ánh sáng lệch pha nhau giao thoa: bước sóng nào cùng pha sẽ được tăng cường rực rỡ, bước sóng nào ngược pha bị triệt tiêu — tạo nên "màu cấu trúc" tinh khiết.',
        scienceTakeaway: 'Chỉ cần thay đổi điện áp nguồn 1 chiều, ta có thể "vẽ" mọi màu cầu vồng ở quy mô nanomet.'
      },
      {
        id: 'nb-spacex-glow',
        tag: 'HÀNG KHÔNG VŨ TRỤ',
        question: 'Tại sao vòi phun động cơ SpaceX Merlin Vacuum luôn đỏ rực suốt khi bay trong vũ trụ?',
        teaser: 'Trong chân không không có không khí để tản nhiệt, vòi phun tên lửa phải chịu nhiệt độ > 1.300 °C liên tục nhiều phút.',
        explanation:
          'Khác với tầng 1 dùng hệ thống ống dẫn nhiên liệu lạnh bao quanh vòi phun, tầng 2 bay trong chân không sử dụng vòi phun bằng hợp kim Niobi C-103 siêu mỏng và nhẹ. Nó được thiết kế để tự tỏa nhiệt bằng bức xạ hồng ngoại và ánh sáng đỏ rực ra ngoài không gian mà vẫn không bị chảy hay biến dạng.',
        scienceTakeaway: 'Hợp kim Niobi C-103 kết hợp được 3 thứ hiếm khi đi cùng nhau: siêu chịu nhiệt, nhẹ hơn Vonfram/Tantan và dễ uốn tạo hình.'
      },
      {
        id: 'nb-microalloy-steel',
        tag: 'KHOA HỌC VẬT LIỆU',
        question: 'Tại sao chỉ cần 0,03% Niobi (bằng hạt cát trong 1 kg thép) lại tăng độ bền thép tới 40%?',
        teaser: 'Trong luyện kim, 0,03% nghe như một sai số đo đạc — nhưng với Niobi, đó là cả một cuộc cách mạng kết cấu.',
        explanation:
          'Khi thép nóng đỏ được cán, các tinh thể sắt có xu hướng kết tụ thành hạt thô lớn (làm thép giòn hơn). Các nguyên tử Niobi kết hợp với vết Cacbon/Nitơ tạo ra hàng tỷ hạt kết tủa Nb(C,N) cỡ vài nanomet nằm ghim tại biên giới hạt, ngăn không cho tinh thể sắt lớn lên. Cấu trúc hạt siêu mịn giúp thép vừa cứng hơn, vừa dẻo dai hơn ở nhiệt độ âm sâu.',
        scienceTakeaway: 'Kỹ thuật vi hợp kim hóa (microalloying) bằng Niobi giúp tiết kiệm hàng triệu tấn thép trên các công trình cầu và tòa nhà chọc trời.'
      }
    ],
    research: [
      {
        year: '1801',
        title: 'Phát hiện "Columbium" trong khoáng vật Bắc Mỹ',
        source: 'Charles Hatchett · Philosophical Transactions',
        summary:
          'Tìm ra oxit của một kim loại mới trong mẫu đá columbite tại Bảo tàng Anh, đặt tên tạm là Columbium.',
        impact: 'Đánh dấu lần đầu tiên một nguyên tố mới được phát hiện từ khoáng vật có nguồn gốc châu Mỹ.'
      },
      {
        year: '1844',
        title: 'Tách biệt Niobium khỏi Tantalum',
        source: 'Heinrich Rose · Annalen der Physik',
        summary:
          'Chứng minh mẫu quặng chứa hai nguyên tố anh em khác nhau và đặt tên nguyên tố mới theo nàng Niobe trong thần thoại Hy Lạp.',
        impact: 'Giải quyết cuộc tranh luận kéo dài hơn 4 thập kỷ trong hóa học vô cơ thế kỷ 19.'
      },
      {
        year: '1950',
        title: 'IUPAC chuẩn hóa tên gọi Niobium (Nb)',
        source: 'IUPAC Amsterdam Conference',
        summary:
          'Chính thức chọn tên Niobium (Nb) làm tên quốc tế duy nhất thay cho Columbium (Cb), đồng thời chọn Wolfram/Tungsten thống nhất danh pháp.',
        impact: 'Thống nhất ký hiệu Nb trên toàn bộ Bảng tuần hoàn hiện đại.'
      },
      {
        year: '2008',
        title: '1.232 nam châm siêu dẫn NbTi vận hành tại CERN LHC',
        source: 'CERN Large Hadron Collider',
        summary:
          'Hơn 1.200 tấn cáp siêu dẫn Niobi–Titan làm lạnh bằng Heli lỏng xuống 1,9 K tạo từ trường 8,3 Tesla dẫn hướng chùm hạt proton gần bằng tốc độ ánh sáng.',
        impact: 'Trực tiếp góp phần phát hiện hạt Higgs (Boson Higgs) năm 2012.'
      }
    ]
  }
};
