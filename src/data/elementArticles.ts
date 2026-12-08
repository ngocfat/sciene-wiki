export interface ElementWikiChapter {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlight?: {
    label: string;
    content: string;
  };
  bullets?: string[];
  deepLink?: {
    articleId: string;
    label: string;
    teaser: string;
  };
}

export interface ElementDeepArticle {
  elementNumber: number;
  subtitle: string;
  chapters: ElementWikiChapter[];
}

export const ELEMENT_DEEP_ARTICLES: Record<number, ElementDeepArticle> = {
  1: {
    elementNumber: 1,
    subtitle: 'Nguyên tố đầu tiên của Vũ trụ — từ Vụ Nổ Lớn, cơ học lượng tử đến nền tảng của nước và sự sống.',
    chapters: [
      {
        id: 'etymology-history',
        eyebrow: '01 · TÊN GỌI & LỊCH SỬ',
        title: 'Từ "không khí dễ cháy" đến chất sinh ra nước',
        paragraphs: [
          'Từ thế kỷ 16, nhà giả kim Paracelsus đã thấy có một loại khí lạ sủi bọt khi thả sắt vào axit sunfuric, nhưng phải đến năm 1766, nhà khoa học người Anh Henry Cavendish mới lần đầu cô lập và chứng minh đây là một chất khí riêng biệt. Ông gọi nó là "không khí dễ cháy" (inflammable air) và nhận ra khi đốt cháy hoàn toàn trong không khí, nó chỉ tạo ra những giọt nước tinh khiết.',
          'Năm 1783, nhà hóa học Pháp Antoine Lavoisier lặp lại thí nghiệm của Cavendish, bác bỏ hoàn toàn thuyết Phlogiston cổ đại và chính thức đặt tên nguyên tố này là Hydrogène — ghép từ tiếng Hy Lạp "hydro" (nước) và "genes" (sinh ra), nghĩa đen là "chất sinh ra nước".'
        ],
        highlight: {
          label: 'PHƯƠNG TRÌNH LỊCH SỬ (1783)',
          content: '2H₂ + O₂ → 2H₂O + năng lượng (chứng minh nước không phải "nguyên tố cơ bản" mà là một hợp chất)'
        }
      },
      {
        id: 'cosmic-origin',
        eyebrow: '02 · SỰ HÌNH THÀNH TRONG VŨ TRỤ',
        title: 'Di sản trực tiếp từ Vụ Nổ Lớn (Big Bang)',
        paragraphs: [
          'Khác với Cacbon, Oxy hay Vàng phải chờ hàng trăm triệu năm để được rèn trong lòng các ngôi sao, Hydro ra đời gần như ngay lập tức khi Vũ trụ khai sinh cách đây 13,8 tỷ năm. Chỉ khoảng 1 phần triệu giây sau Big Bang, các hạt quark đã kết hợp tạo thành proton — chính là hạt nhân của nguyên tử Hydro.',
          'Khoảng 380.000 năm sau đó (kỷ nguyên Tái kết hợp), khi vũ trụ nguội xuống khoảng 3.000 K, các electron tự do bắt đầu bị proton bắt giữ để tạo nên những nguyên tử Hydro trung hòa đầu tiên. Sự kiện này giúp ánh sáng lần đầu truyền đi tự do trong không gian, tạo nên Bức xạ nền vi sóng vũ trụ (CMB) mà kính thiên văn ngày nay vẫn đo được.',
          'Ngày nay, Hydro vẫn chiếm khoảng 75% khối lượng và gần 90% tổng số nguyên tử vật chất thông thường trong vũ trụ. Mọi ngôi sao — bao gồm Mặt Trời — đều ra đời từ sự sụp đổ hấp dẫn của các đám mây khí Hydro khổng lồ.'
        ]
      },
      {
        id: 'isotopes',
        eyebrow: '03 · BA ĐỒNG VỊ ĐẶC BIỆT',
        title: 'Proti, Đơteri và Triti — 3 gương mặt của Hydro',
        paragraphs: [
          'Hydro là nguyên tố duy nhất trong Bảng tuần hoàn mà các đồng vị có tên gọi và ký hiệu riêng biệt. Lý do là vì khi thêm 1 hoặc 2 neutron vào hạt nhân chỉ có 1 proton, khối lượng nguyên tử tăng gấp đôi và gấp ba — làm thay đổi rõ rệt cả tính chất vật lý lẫn tốc độ phản ứng hóa học.'
        ],
        bullets: [
          'Proti (¹H — 99,98%): 1 proton, 0 neutron. Là nguyên tử bền vững duy nhất trong tự nhiên không cần bất kỳ neutron nào trong hạt nhân.',
          'Đơteri (²H hay D — 0,015%): 1 proton, 1 neutron. Kết hợp với oxy tạo thành "nước nặng" (D₂O) nặng hơn nước thường 11%, dùng làm chất làm chậm neutron trong lò phản ứng hạt nhân.',
          'Triti (³H hay T — cực hiếm): 1 proton, 2 neutron. Có tính phóng xạ beta với chu kỳ bán rã 12,32 năm; được dùng trong ống phát sáng tự nhiên của đồng hồ quân sự và là nhiên liệu then chốt cho phản ứng nhiệt hạch.'
        ]
      },
      {
        id: 'weird-chemistry',
        eyebrow: '04 · HÓA HỌC KỲ LẠ',
        title: 'Kẻ "vô gia cư" trong Bảng tuần hoàn & Liên kết Hydro',
        paragraphs: [
          'Trong Bảng tuần hoàn, Hydro thường được xếp ở đầu Nhóm 1 (cùng kim loại kiềm Li, Na, K) vì có 1 electron lớp ngoài cùng (1s¹). Tuy nhiên, Hydro lại là một phi kim khí, và nó cũng có thể nhận thêm 1 electron để đạt lớp vỏ bền 1s² giống khí hiếm Heli — hệt như nhóm Halogen (F, Cl) ở Nhóm 17.',
          'Khi mất electron duy nhất, Hydro trở thành ion H⁺ — thực chất là một hạt proton trần trụi. Nồng độ ion H⁺ trong dung dịch chính là thước đo độ axit/bazơ (thang pH).',
          'Kỳ diệu nhất là "Liên kết Hydro" (lực hút tĩnh điện giữa nguyên tử H mang điện tích dương nhẹ với O, N hoặc F). Chính liên kết này giữ hai mạch xoắn kép ADN gắn với nhau, giúp protein cuộn gập đúng hình dạng, và làm cho nước đá nhẹ hơn nước lỏng (nổi lên mặt hồ, bảo vệ sinh vật dưới đáy vào mùa đông). Nếu không có liên kết Hydro, nước sẽ sôi ở -80°C và Trái Đất sẽ không có đại dương lỏng.'
        ],
        deepLink: {
          articleId: 'hydrogen-bond',
          label: 'Tìm hiểu chi tiết về Liên kết Hydro',
          teaser: 'Đọc bài chuyên đề đầy đủ kèm sơ đồ tương tác: cú nhảy vọt +180°C của nước, bí mật băng nổi, khóa kéo ADN và áo giáp chống đạn Kevlar.'
        }
      },
      {
        id: 'quantum-spectroscopy',
        eyebrow: '05 · LƯỢNG TỬ & THIÊN VĂN VÔ TUYẾN',
        title: 'Chìa khóa mở ra Cơ học Lượng tử và Vạch 21 cm',
        paragraphs: [
          'Vì chỉ có đúng 1 proton và 1 electron, Hydro là nguyên tử duy nhất mà con người có thể giải chính xác tuyệt đối phương trình sóng Schrödinger. Khi kích thích khí Hydro bằng điện, nó không phát sáng liên tục mà phát ra 4 vạch màu sắc nét (dãy Balmer: đỏ H-α 656 nm, xanh lam, chàm, tím). Việc giải thích 4 vạch này đã buộc Niels Bohr xây dựng mô hình nguyên tử lượng tử năm 1913.',
          'Trong thiên văn học, nguyên tử Hydro trung hòa còn phát ra một tín hiệu vô tuyến đặc biệt có bước sóng đúng 21 cm (tần số 1420 MHz) khi chiều tự quay (spin) của electron đảo ngược so với proton. Sóng 21 cm đi xuyên qua được mọi đám mây bụi dày đặc, giúp các nhà thiên văn vẽ nên bản đồ các nhánh xoắn ốc của Dải Ngân Hà — và cũng là tần số được chọn để khắc trên tấm bảng vàng Pioneer gửi ra ngoài Hệ Mặt Trời.'
        ],
        highlight: {
          label: 'VẠCH PHÁT XẠ NỔI TIẾNG',
          content: 'H-alpha (656.3 nm, đỏ rực — màu của các tinh vân)  |  Vạch 21 cm (1420.4 MHz — bản đồ Ngân Hà)'
        }
      },
      {
        id: 'metallic-hydrogen',
        eyebrow: '06 · TRẠNG THÁI CỰC HẠN',
        title: 'Hydro kim loại trong lòng Sao Mộc và Sao Thổ',
        paragraphs: [
          'Ở nhiệt độ và áp suất thông thường trên Trái Đất, Hydro là một chất khí cách điện. Nhưng vào năm 1935, hai nhà vật lý Eugene Wigner và Hillard Huntington dự đoán rằng nếu bị nén dưới áp suất khổng lồ (hàng triệu lần áp suất khí quyển), các phân tử H₂ sẽ bị ép vỡ, electron tách ra di chuyển tự do và biến Hydro thành một kim loại dẫn điện.',
          'Điều kiện cực hạn đó tồn tại tự nhiên ngay trong Hệ Mặt Trời: sâu bên dưới bầu khí quyển của Sao Mộc và Sao Thổ tồn tại những đại dương Hydro kim loại lỏng khổng lồ. Chuyển động đối lưu của lớp Hydro kim loại dẫn điện này kết hợp với tốc độ tự quay cực nhanh chính là cỗ máy dynamo tạo ra từ trường mạnh nhất Hệ Mặt Trời của Sao Mộc.'
        ]
      },
      {
        id: 'energy-future',
        eyebrow: '07 · NĂNG LƯỢNG & TƯƠNG LAI',
        title: 'Tên lửa, Hydro xanh và giấc mơ Nhiệt hạch',
        paragraphs: [
          'Tính theo khối lượng, Hydro chứa mật độ năng lượng hóa học cao gấp gần 3 lần xăng dầu, nên Hydro lỏng (LH₂) kết hợp Oxy lỏng (LOX) là nhiên liệu đẩy hiệu suất hàng đầu cho tàu vũ trụ (từ tên lửa Saturn V đưa người lên Mặt Trăng đến tên lửa SLS ngày nay).',
          'Trong chuyển dịch năng lượng sạch, người ta phân loại Hydro theo "màu sắc" nguồn sản xuất: Hydro xám (tách từ khí tự nhiên, phát thải CO₂), Hydro xanh lam (tách từ khí tự nhiên nhưng thu giữ CO₂) và Hydro xanh lá (điện phân nước bằng điện mặt trời/gió — khi cháy hoặc chạy pin nhiên liệu chỉ thải ra hơi nước sạch).',
          'Ở tầm nhìn xa hơn, phản ứng nhiệt hạch giữa Đơteri và Triti (D + T → ⁴He + n + 17,6 MeV) trong các lò Tokamak như ITER đang hướng tới việc tái tạo nguồn năng lượng vô tận của Mặt Trời ngay trên Trái Đất.'
        ]
      },
      {
        id: 'safety-history',
        eyebrow: '08 · AN TOÀN & LỊCH SỬ HÀNG KHÔNG',
        title: 'Thảm họa Hindenburg (1937) và đặc tính cháy của Hydro',
        paragraphs: [
          'Hydro nhẹ gấp 14 lần không khí, giúp nó từng được dùng để bơm cho các khinh khí cầu chở khách xuyên Đại Tây Dương đầu thế kỷ 20. Tuy nhiên, Hydro có dải nồng độ dễ cháy cực rộng (từ 4% đến 75% trong không khí), rất dễ rò rỉ qua các khe hở siêu nhỏ và cháy với ngọn lửa gần như trong suốt dưới ánh nắng ban ngày.',
          'Ngày 6/5/1937, khinh khí cầu khổng lồ LZ 129 Hindenburg chứa 200.000 m³ khí Hydro bốc cháy dữ dội chỉ trong 34 giây khi đang hạ cánh tại New Jersey (Mỹ). Sự kiện này đã khép lại kỷ nguyên khinh khí cầu bơm Hydro và thúc đẩy ngành hàng không chuyển hẳn sang sử dụng khí Heli không cháy.'
        ]
      }
    ]
  },
  6: {
    elementNumber: 6,
    subtitle: 'Kiến trúc sư của sự sống và vật liệu cực hạn — từ than chì, kim cương, Graphene đến mọi phân tử ADN.',
    chapters: [
      {
        id: 'carbon-history',
        eyebrow: '01 · TÊN GỌI & LỊCH SỬ',
        title: 'Từ than củi cổ đại đến cuộc cách mạng Hóa học Hữu cơ',
        paragraphs: [
          'Cacbon (Carbon) bắt nguồn từ chữ Latin "carbo" nghĩa là than củi. Con người đã biết đến Cacbon dưới dạng bồ hóng, than đá và kim cương từ hàng nghìn năm trước khi biết chúng thực chất là cùng một nguyên tố. Năm 1772, Antoine Lavoisier chứng minh được một sự thật gây chấn động thời đó: khi đốt cháy hoàn toàn một viên kim cương đắt giá bằng thấu kính hội tụ, nó chỉ tạo ra khí CO₂ — hệt như khi đốt than củi.',
          'Suốt đầu thế kỷ 19, giới hóa học tin vào thuyết "Sinh lực" (Vitalism): cho rằng các hợp chất Cacbon trong cơ thể sống chỉ có thể được tạo ra bởi sinh vật sống. Năm 1828, nhà hóa học Đức Friedrich Wöhler tình cờ tổng hợp thành công Urê (một chất hữu cơ) từ muối vô cơ Amoni xianat, chính thức khai sinh ngành Hóa học Hữu cơ hiện đại.'
        ],
        highlight: {
          label: 'THÍ NGHIỆM PHÁ BỎ THUYẾT SINH LỰC (1828)',
          content: 'NH₄OCN (vô cơ)  —[đun nóng]→  (NH₂)₂CO (Urê — hữu cơ)'
        }
      },
      {
        id: 'valence-four',
        eyebrow: '02 · BÍ MẬT HÓA TRỊ 4',
        title: 'Tại sao sự sống chọn Cacbon làm xương sống?',
        paragraphs: [
          'Với cấu hình 1s² 2s² 2p², Cacbon có 4 electron lớp ngoài cùng. Nó không dễ mất hết 4 electron cũng không dễ cướp 4 electron, nên giải pháp tối ưu là góp chung để tạo 4 liên kết cộng hóa trị bền vững.',
          'Điều kỳ diệu là liên kết C–C có năng lượng (~348 kJ/mol) gần bằng năng lượng liên kết C–O và C–N, đủ bền để tạo thành mạch thẳng, mạch nhánh, mạch vòng dài hàng triệu nguyên tử, nhưng cũng đủ linh hoạt để tế bào bẻ gãy và tái cấu trúc ở nhiệt độ phòng. Cacbon cũng dễ dàng tạo liên kết đôi (C=C) và liên kết ba (C≡C) — điều mà nguyên tố họ hàng bên dưới là Silic làm rất kém.',
          'Kết quả là trong hơn 100 triệu hợp chất hóa học từng được con người ghi nhận, có tới hơn 90% là hợp chất của Cacbon.'
        ]
      },
      {
        id: 'carbon-allotropes',
        eyebrow: '03 · THẾ GIỚI THÙ HÌNH (ALLOTROPES)',
        title: 'Cùng 1 nguyên tử: từ ruột bút chì đến Kim cương và Graphene',
        paragraphs: [
          'Cacbon là bậc thầy biến hóa về cấu trúc tinh thể. Chỉ bằng cách thay đổi góc liên kết giữa các nguyên tử C với nhau, nó tạo ra những vật liệu trái ngược hoàn toàn về độ cứng, màu sắc và khả năng dẫn điện:'
        ],
        bullets: [
          'Kim cương (lai hóa sp³): Mỗi nguyên tử C liên kết với 4 hàng xóm tạo mạng tứ diện 3D cứng nhắc — vật liệu tự nhiên cứng nhất (10/10 Mohs), trong suốt và cách điện.',
          'Than chì (lai hóa sp²): Các nguyên tử C xếp thành từng lớp lục giác phẳng 2D trượt lên nhau dễ dàng (dùng làm ruột bút chì), dẫn điện tốt nhờ electron tự do giữa các lớp.',
          'Graphene (2004): Đúng 1 lớp đơn nguyên tử tách ra từ than chì — dày 0,34 nm, bền kéo gấp ~200 lần thép và dẫn điện, dẫn nhiệt siêu hạng.',
          'Fullerene C₆₀ (Buckyball) & Ống nano Cacbon (CNT): Các tấm lục giác cuộn thành hình cầu giống quả bóng đá hoặc ống siêu nhỏ ứng dụng trong y sinh và vật liệu hàng không.'
        ]
      },
      {
        id: 'triple-alpha-stars',
        eyebrow: '04 · NGUỒN GỐC TRONG LÒNG SAO',
        title: 'Phép màu "Trạng thái Hoyle" tạo nên Cacbon trong vũ trụ',
        paragraphs: [
          'Sau Vụ Nổ Lớn (Big Bang), vũ trụ hầu như chỉ có Hydro và Heli — không hề có nguyên tử Cacbon nào. Để tạo ra Cacbon (6 proton), 3 hạt nhân Heli (⁴He) phải va chạm gần như đồng thời bên trong lõi các ngôi sao khổng lồ đỏ ở nhiệt độ trên 100 triệu Kelvin (quá trình Triple-Alpha).',
          'Năm 1953, nhà vật lý thiên văn Fred Hoyle nhận ra xác suất 3 hạt nhân Heli gặp nhau cùng lúc quá thấp để giải thích lượng Cacbon dồi dào trong vũ trụ — trừ khi hạt nhân ¹²C có một mức năng lượng cộng hưởng chính xác ở 7,65 MeV. Thực nghiệm sau đó đã tìm thấy đúng mức năng lượng đó ("Trạng thái Hoyle"). Mọi nguyên tử Cacbon trong cơ thể bạn đều được rèn từ phép màu lượng tử này trong lòng các ngôi sao đã tắt.'
        ],
        highlight: {
          label: 'PHẢN ỨNG TRIPLE-ALPHA TRONG LÕI SAO',
          content: '⁴He + ⁴He ⇌ ⁸Be (tồn tại 10⁻¹⁶ giây)  |  ⁸Be + ⁴He → ¹²C* (7.65 MeV) → ¹²C + γ'
        }
      },
      {
        id: 'radiocarbon-clock',
        eyebrow: '05 · ĐỒNG HỒ PHÓNG XẠ C-14',
        title: 'Đo tuổi hóa thạch và xác ướp bằng Carbon-14',
        paragraphs: [
          'Trong tự nhiên, 98,9% Cacbon là đồng vị bền ¹²C và 1,1% là ¹³C. Nhưng trên tầng cao khí quyển, tia vũ trụ bắn phá hạt nhân Nitơ-14 tạo ra một lượng nhỏ đồng vị phóng xạ ¹⁴C (chu kỳ bán rã 5.730 năm). Thực vật hấp thụ CO₂ chứa ¹⁴C qua quang hợp, và động vật ăn thực vật nên mọi sinh vật sống đều có tỷ lệ ¹⁴C/¹²C ổn định như nhau.',
          'Khi sinh vật chết đi, nó ngừng hấp thụ Cacbon mới và lượng ¹⁴C bắt đầu phân rã dần thành Nitơ-14. Bằng cách đo tỷ lệ ¹⁴C còn lại trong gỗ cổ, xương hay vải lanh, các nhà khảo cổ có thể xác định chính xác niên đại của mẫu vật lên tới khoảng 50.000 năm tuổi.'
        ]
      },
      {
        id: 'carbon-cycle',
        eyebrow: '06 · CHU TRÌNH CACBON & KHÍ HẬU',
        title: 'Con dao hai lưỡi của khí CO₂ trên Trái Đất',
        paragraphs: [
          'Cacbon luân chuyển không ngừng giữa khí quyển (CO₂), đại dương (ion bicarbonat), vỏ Trái Đất (đá vôi CaCO₃, than đá, dầu mỏ) và sinh quyển. Nhờ hiệu ứng nhà kính tự nhiên của CO₂, nhiệt độ trung bình Trái Đất được giữ ở mức +15°C thay vì đóng băng ở -18°C.',
          'Tuy nhiên, việc đốt nhiên liệu hóa thạch giải phóng lượng Cacbon bị chôn vùi hàng trăm triệu năm chỉ trong vài thế kỷ đang làm nồng độ CO₂ khí quyển vượt mốc 420 ppm, gây biến đổi khí hậu và axit hóa đại dương.'
        ]
      },
      {
        id: 'future-materials',
        eyebrow: '07 · VẬT LIỆU TƯƠNG LAI',
        title: 'Sợi Cacbon, Vantablack và Kỷ nguyên Graphene',
        paragraphs: [
          'Nhờ liên kết C–C siêu bền và khối lượng nguyên tử nhẹ, vật liệu từ Cacbon đang thống trị công nghệ cao: sợi cacbon giúp thân máy bay Boeing 787 và xe đua Công thức 1 nhẹ hơn nhưng cứng vững hơn kim loại; pin Lithium-ion dùng cực âm than chì để lưu giữ ion Liti; còn ống nano cacbon (CNT) tạo ra lớp phủ Vantablack đen nhất thế giới hấp thụ tới 99,965% ánh sáng để bọc bên trong kính thiên văn vũ trụ.'
        ]
      }
    ]
  },
  41: {
    elementNumber: 41,
    subtitle: 'Kim loại chuyển tiếp của nam châm siêu dẫn LHC, vòi phun tên lửa rực đỏ và thép siêu bền.',
    chapters: [
      {
        id: 'nb-mythology-history',
        eyebrow: '01 · TÊN GỌI & THẦN THOẠI',
        title: 'Cuộc tranh cãi 45 năm giữa Columbium và Niobi',
        paragraphs: [
          'Năm 1801, nhà hóa học Anh Charles Hatchett phát hiện một nguyên tố mới trong mẫu khoáng vật gửi từ bang Connecticut (Mỹ) và đặt tên là Columbium (ký hiệu Cb) — theo tên thi ca của nước Mỹ (Columbia). Nhưng vì nó luôn nằm lẫn với nguyên tố Tantan (Ta) và có tính chất gần như giống hệt, suốt nhiều thập kỷ nhiều nhà khoa học tin rằng chúng chỉ là một.',
          'Phải đến năm 1844, nhà hóa học Đức Heinrich Rose mới chứng minh được mẫu khoáng vật chứa hai nguyên tố riêng biệt và đặt tên nguyên tố nhẹ hơn là Niobium — theo tên nàng Niobe, con gái của vua Tantalus trong thần thoại Hy Lạp. Mãi tới năm 1950, IUPAC mới chính thức thống nhất tên quốc tế là Niobium (Nb), dù giới luyện kim tại Mỹ đôi khi vẫn quen gọi là Columbium.'
        ]
      },
      {
        id: 'nb-superconductor',
        eyebrow: '02 · SIÊU DẪN NHIỆT ĐỘ THẤP',
        title: 'Trái tim của máy chụp MRI và Máy gia tốc hạt lớn LHC',
        paragraphs: [
          'Ở áp suất thường, Niobi nguyên chất có nhiệt độ chuyển pha siêu dẫn là 9,25 K (-263,9 °C) — cao nhất trong tất cả các nguyên tố kim loại đơn chất. Khi làm lạnh bằng Heli lỏng, điện trở của nó giảm về đúng bằng 0, cho phép dòng điện khổng lồ chạy mãi mãi mà không tỏa nhiệt.',
          'Kết hợp với Titan (NbTi) hoặc Thiếc (Nb₃Sn), hợp kim Niobi trở thành vật liệu chế tạo nam châm siêu dẫn tiêu chuẩn của nhân loại: từ hàng nghìn máy chụp cộng hưởng từ (MRI) trong bệnh viện đến hơn 1.200 tấn nam châm bẻ lái chùm tia proton tại Máy gia tốc hạt lớn LHC (CERN).'
        ],
        highlight: {
          label: 'HỢP KIM SIÊU DẪN KINH ĐIỂN',
          content: 'NbTi (Tc ≈ 9.8 K — dẻo, dễ kéo dây cho máy MRI & LHC)  |  Nb₃Sn (Tc ≈ 18.3 K — từ trường siêu mạnh > 20 Tesla)'
        }
      },
      {
        id: 'nb-hsla-steel',
        eyebrow: '03 · PHÉP MÀU LUYỆN KIM (HSLA)',
        title: 'Chỉ 0,03% Niobi biến thép thường thành siêu thép',
        paragraphs: [
          'Gần 90% sản lượng Niobi toàn cầu được dùng trong ngành thép (thép hợp kim thấp độ bền cao — HSLA). Chỉ cần pha thêm 0,02% đến 0,05% Niobi (chưa tới nửa gram cho mỗi kg thép!), các hạt cacbit Niobi siêu nhỏ ngăn không cho tinh thể thép phình to khi cán nóng.',
          'Kết quả là cấu trúc hạt siêu mịn giúp thép tăng độ bền thêm 30–50% và chống nứt gãy ở nhiệt độ đóng băng. Nhờ đó, cầu dây văng thanh mảnh hơn, xe ô tô nhẹ đi đáng kể và đường ống dẫn khí Bắc Cực chịu được áp suất cực lớn.'
        ]
      },
      {
        id: 'nb-anodizing',
        eyebrow: '04 · QUANG HỌC GIAO THOA',
        title: 'Màu sắc rực rỡ không cần một giọt sơn',
        paragraphs: [
          'Niobi hoàn toàn trơ với mô người nên rất được ưa chuộng làm trang sức cao cấp và cấy ghép y tế. Đặc biệt, khi nhúng vào dung dịch điện phân và cấp điện áp 10–110 V (quá trình Anodize), bề mặt Niobi tự mọc ra một lớp màng oxit Nb₂O₅ trong suốt dày vài chục nanomet.',
          'Tùy theo độ dày màng oxit (tỉ lệ thuận với điện áp), sóng ánh sáng phản xạ từ mặt trên và mặt dưới màng oxit giao thoa với nhau — tạo ra đủ sắc vàng, xanh dương, tím, xanh ngọc bền vĩnh cửu mà không hề dùng thuốc nhuộm.'
        ]
      },
      {
        id: 'nb-aerospace',
        eyebrow: '05 · TÊN LỬA VŨ TRỤ',
        title: 'Vòi phun đỏ rực trên tàu Apollo và SpaceX Falcon 9',
        paragraphs: [
          'Hợp kim C-103 (gồm 89% Niobi, 10% Hafni và 1% Titan) giữ được độ bền cơ học xuất sắc ở nhiệt độ trên 1.300 °C — khi kim loại đã phát sáng đỏ rực trong chân không vũ trụ.',
          'Nhờ đặc tính chịu sốc nhiệt cực tốt và dễ gia công hơn Vonfram, hợp kim Niobi được chọn làm vòi phun động cơ hạ cánh Mặt Trăng Apollo LM và vòi phun làm mát bằng bức xạ của động cơ Merlin Vacuum trên tầng 2 tên lửa Falcon 9 của SpaceX.'
        ]
      }
    ]
  }
};
