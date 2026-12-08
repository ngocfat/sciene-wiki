import type { ChemicalElement } from '../types/science';

export const ELEMENTS_PART_2: ChemicalElement[] = [
  {
    number: 61, symbol: 'Pm', nameVi: 'Prometi', nameEn: 'Promethium', atomicMass: '(145)',
    category: 'lanthanide', period: 6, group: null, xpos: 7, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 23, 8, 2], electronConfig: '[Xe] 4f⁵ 6s²', electronegativity: 1.13,
    meltK: 1315, boilK: 3273, density: '7.26 g/cm³', discovered: 'Jacob A. Marinsky, Lawrence E. Glendenin & Charles D. Coryell (1945)',
    summary: 'Nguyên tố đất hiếm duy nhất không có đồng vị bền, tất cả các đồng vị đều phóng xạ. Phát ra ánh sáng xanh lục nhạt khi kết hợp với chất lân quang.',
    applications: ['Pin hạt nhân siêu nhỏ cho thiết bị vũ trụ & máy tạo nhịp tim', 'Đồng hồ phát sáng tự nhiên', 'Máy đo độ dày màng mỏng công nghiệp'],
    compounds: ['Pm₂O₃', 'PmCl₃'],
    keyFact: 'Được đặt tên theo thần Prometheus trong thần thoại Hy Lạp — người đã đánh cắp lửa cho nhân loại.'
  },
  {
    number: 62, symbol: 'Sm', nameVi: 'Samari', nameEn: 'Samarium', atomicMass: '150.36',
    category: 'lanthanide', period: 6, group: null, xpos: 8, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 24, 8, 2], electronConfig: '[Xe] 4f⁶ 6s²', electronegativity: 1.17,
    meltK: 1345, boilK: 2173, density: '7.52 g/cm³', discovered: 'Lecoq de Boisbaudran (1879)',
    summary: 'Kim loại đất hiếm tạo ra nam châm Samari-Coban (SmCo₅) có khả năng giữ từ tính ở nhiệt độ rất cao (trên 700°C) mà nam châm Neodimi bị mất từ.',
    applications: ['Nam châm SmCo chịu nhiệt độ cao trong hàng không', 'Thanh hấp thụ neutron lò phản ứng hạt nhân', 'Điều trị ung thư xương (Sm-153)', 'Pickup đàn guitar điện cao cấp'],
    compounds: ['SmCo₅', 'Sm₂O₃'],
    keyFact: 'Samari là nguyên tố đầu tiên được đặt tên theo tên một người thật (kỹ sư mỏ Vasili Samarsky-Bykhovets).'
  },
  {
    number: 63, symbol: 'Eu', nameVi: 'Europi', nameEn: 'Europium', atomicMass: '151.96',
    category: 'lanthanide', period: 6, group: null, xpos: 9, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 25, 8, 2], electronConfig: '[Xe] 4f⁷ 6s²', electronegativity: 1.2,
    meltK: 1099, boilK: 1802, density: '5.264 g/cm³', discovered: 'Eugène-Anatole Demarçay (1901)',
    summary: 'Nguyên tố đất hiếm hoạt động hóa học mạnh nhất, dễ bị oxy hóa ngay trong không khí. Nổi tiếng với khả năng phát quang màu đỏ và xanh lam cực kỳ sắc nét.',
    applications: ['Mực huỳnh quang chống làm giả tiền Euro', 'Phốt pho đỏ & xanh trong đèn LED, màn hình', 'Thanh điều khiển lò phản ứng hạt nhân'],
    compounds: ['Eu₂O₃', 'EuCl₂'],
    keyFact: 'Tờ tiền giấy Euro sử dụng phức chất Europi phát sáng màu đỏ, xanh lục và xanh lam dưới đèn tia cực tím.'
  },
  {
    number: 64, symbol: 'Gd', nameVi: 'Gadolini', nameEn: 'Gadolinium', atomicMass: '157.25',
    category: 'lanthanide', period: 6, group: null, xpos: 10, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 25, 9, 2], electronConfig: '[Xe] 4f⁷ 5d¹ 6s²', electronegativity: 1.20,
    meltK: 1585, boilK: 3273, density: '7.90 g/cm³', discovered: 'Jean Charles Galissard de Marignac (1880)',
    summary: 'Có tới 7 electron độc thân ở phân lớp 4f, tạo ra tính thuận từ cực mạnh và tiết diện hấp thụ neutron cao nhất trong tất cả các nguyên tố ổn định.',
    applications: ['Thuốc tương phản từ chụp MRI y khoa', 'Lò phản ứng hạt nhân (hấp thụ neutron)', 'Làm lạnh từ tính (hiệu ứng từ nhiệt)'],
    compounds: ['Gd₂O₃', 'Phức chất Gd-DTPA'],
    keyFact: 'Gadolini có nhiệt độ Curie là 20°C: nó có tính sắt từ khi trời lạnh và chuyển sang thuận từ khi trời ấm.'
  },
  {
    number: 65, symbol: 'Tb', nameVi: 'Terbi', nameEn: 'Terbium', atomicMass: '158.93',
    category: 'lanthanide', period: 6, group: null, xpos: 11, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 27, 8, 2], electronConfig: '[Xe] 4f⁹ 6s²', electronegativity: 1.2,
    meltK: 1629, boilK: 3396, density: '8.23 g/cm³', discovered: 'Carl Gustaf Mosander (1843)',
    summary: 'Kim loại đất hiếm mềm, phát ra ánh sáng huỳnh quang màu xanh lục rực rỡ dưới tia UV. Hợp kim Terfenol-D của nó thay đổi hình dạng mạnh mẽ trong từ trường.',
    applications: ['Phốt pho xanh lục trong màn hình & đèn huỳnh quang', 'Hợp kim từ giảo Terfenol-D (loa sonar & cảm biến)', 'Cải thiện nam châm NdFeB ở nhiệt độ cao'],
    compounds: ['Tb₄O₇', 'TbF₃'],
    keyFact: 'Terbi là một trong bốn nguyên tố được đặt tên theo làng Ytterby của Thụy Điển.'
  },
  {
    number: 66, symbol: 'Dy', nameVi: 'Dysprosi', nameEn: 'Dysprosium', atomicMass: '162.50',
    category: 'lanthanide', period: 6, group: null, xpos: 12, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 28, 8, 2], electronConfig: '[Xe] 4f¹⁰ 6s²', electronegativity: 1.22,
    meltK: 1680, boilK: 2840, density: '8.540 g/cm³', discovered: 'Lecoq de Boisbaudran (1886)',
    summary: 'Sở hữu cường độ từ tính thuộc nhóm mạnh nhất trong các nguyên tố. Cực kỳ quan trọng để giữ cho nam châm động cơ xe điện không bị mất từ khi nóng lên.',
    applications: ['Phụ gia nam châm động cơ xe điện & tua-bin gió', 'Thanh điều khiển lò phản ứng hạt nhân', 'Lưu trữ dữ liệu từ quang'],
    compounds: ['Dy₂O₃', 'DyI₃'],
    keyFact: 'Tên "Dysprosium" nghĩa là "khó tiếp cận" trong tiếng Hy Lạp vì quá trình tách chiết nó vô cùng gian nan.'
  },
  {
    number: 67, symbol: 'Ho', nameVi: 'Holmi', nameEn: 'Holmium', atomicMass: '164.93',
    category: 'lanthanide', period: 6, group: null, xpos: 13, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 29, 8, 2], electronConfig: '[Xe] 4f¹¹ 6s²', electronegativity: 1.23,
    meltK: 1734, boilK: 2873, density: '8.79 g/cm³', discovered: 'Marc Delafontaine & Jacques-Louis Soret (1878)',
    summary: 'Có mômen từ nguyên tử cao nhất trong tất cả các nguyên tố tự nhiên. Được dùng để tập trung từ trường cực mạnh và chế tạo laser phẫu thuật.',
    applications: ['Laser Ho:YAG trong phẫu thuật tán sỏi & mắt', 'Đầu cực nam châm siêu dẫn hội tụ từ trường', 'Tạo màu vàng hoặc đỏ cho thủy tinh & zirconia'],
    compounds: ['Ho₂O₃', 'HoCl₃'],
    keyFact: 'Holmi được dùng làm chất chuẩn bước sóng để hiệu chỉnh máy quang phổ quang học.'
  },
  {
    number: 68, symbol: 'Er', nameVi: 'Erbi', nameEn: 'Erbium', atomicMass: '167.26',
    category: 'lanthanide', period: 6, group: null, xpos: 14, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 30, 8, 2], electronConfig: '[Xe] 4f¹² 6s²', electronegativity: 1.24,
    meltK: 1802, boilK: 3141, density: '9.066 g/cm³', discovered: 'Carl Gustaf Mosander (1843)',
    summary: 'Kim loại đất hiếm có ion màu hồng đặc trưng. Là trái tim của bộ khuếch đại quang EDFA giúp tín hiệu Internet đi xuyên đại dương qua cáp quang.',
    applications: ['Bộ khuếch đại sợi quang EDFA cho mạng Internet toàn cầu', 'Laser nha khoa & da liễu Er:YAG', 'Thủy tinh màu hồng'],
    compounds: ['Er₂O₃', 'ErCl₃'],
    keyFact: 'Nhờ sợi quang pha tạp Erbi (EDFA), tín hiệu ánh sáng không cần chuyển đổi thành điện để khuếch đại dưới đáy biển.'
  },
  {
    number: 69, symbol: 'Tm', nameVi: 'Tuli', nameEn: 'Thulium', atomicMass: '168.93',
    category: 'lanthanide', period: 6, group: null, xpos: 15, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 31, 8, 2], electronConfig: '[Xe] 4f¹³ 6s²', electronegativity: 1.25,
    meltK: 1818, boilK: 2223, density: '9.32 g/cm³', discovered: 'Per Teodor Cleve (1879)',
    summary: 'Nguyên tố hiếm thứ hai trong nhóm đất hiếm (chỉ sau Prometi phóng xạ). Dùng trong các nguồn phát tia X di động và laser phẫu thuật.',
    applications: ['Máy chụp X-quang di động (Tm-170)', 'Laser sợi quang phẫu thuật', 'Vật liệu gốm siêu dẫn nhiệt độ cao'],
    compounds: ['Tm₂O₃'],
    keyFact: 'Tên Tuli xuất phát từ "Thule" — vùng đất cực Bắc huyền thoại trong địa lý cổ đại (Scandinavia).'
  },
  {
    number: 70, symbol: 'Yb', nameVi: 'Ytterbi', nameEn: 'Ytterbium', atomicMass: '173.05',
    category: 'lanthanide', period: 6, group: null, xpos: 16, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 32, 8, 2], electronConfig: '[Xe] 4f¹⁴ 6s²', electronegativity: 1.1,
    meltK: 1097, boilK: 1469, density: '6.90 g/cm³', discovered: 'Jean Charles Galissard de Marignac (1878)',
    summary: 'Nguyên tố đất hiếm có lớp vỏ 4f¹⁴ bão hòa hoàn toàn. Điện trở suất của nó tăng mạnh dưới áp suất cao nên được dùng làm cảm biến sóng xung kích.',
    applications: ['Laser sợi quang công suất cao cắt kim loại', 'Đồng hồ nguyên tử quang học Ytterbi', 'Cảm biến đo ứng suất động đất & vụ nổ'],
    compounds: ['Yb₂O₃', 'YbCl₃'],
    keyFact: 'Đồng hồ nguyên tử Ytterbi tại NIST giữ thời gian chính xác tới 18 chữ số thập phân.'
  },
  {
    number: 71, symbol: 'Lu', nameVi: 'Luteti', nameEn: 'Lutetium', atomicMass: '174.97',
    category: 'lanthanide', period: 6, group: null, xpos: 17, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 32, 9, 2], electronConfig: '[Xe] 4f¹⁴ 5d¹ 6s²', electronegativity: 1.27,
    meltK: 1925, boilK: 3675, density: '9.841 g/cm³', discovered: 'Georges Urbain & Carl Auer von Welsbach (1907)',
    summary: 'Nguyên tố cuối cùng và nặng nhất, cứng nhất trong họ Lantan. Cực kỳ đắt đỏ và khan hiếm.',
    applications: ['Tinh thể nhấp nháy máy chụp PET y khoa (LSO)', 'Định tuổi thiên thạch (hệ đồng vị Lu-Hf)', 'Xúc tác lọc dầu'],
    compounds: ['Lu₂O₃', 'Lu₂SiO₅'],
    keyFact: 'Tên Luteti đặt theo "Lutetia" — tên gọi cổ của thành phố Paris thời La Mã.'
  },
  {
    number: 72, symbol: 'Hf', nameVi: 'Hafni', nameEn: 'Hafnium', atomicMass: '178.49',
    category: 'transition-metal', period: 6, group: 4, xpos: 4, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 10, 2], electronConfig: '[Xe] 4f¹⁴ 5d² 6s²', electronegativity: 1.3,
    meltK: 2506, boilK: 4876, density: '13.31 g/cm³', discovered: 'Dirk Coster & George de Hevesy (1923)',
    summary: 'Kim loại chuyển tiếp có tính chất hóa học gần như y hệt Ziconi, nhưng ngược lại với Ziconi, Hafni hấp thụ neutron cực mạnh.',
    applications: ['Lớp điện môi high-k (HfO₂) trong CPU hiện đại', 'Thanh điều khiển lò phản ứng tàu ngầm hạt nhân', 'Đầu cắt plasma & vòi phun tên lửa'],
    compounds: ['HfO₂', 'HfC'],
    keyFact: 'Hafnium cacbua (HfC) và Ta₄HfC₅ nằm trong nhóm vật liệu có điểm nóng chảy cao nhất từng được biết (>3900°C).'
  },
  {
    number: 73, symbol: 'Ta', nameVi: 'Tantan', nameEn: 'Tantalum', atomicMass: '180.95',
    category: 'transition-metal', period: 6, group: 5, xpos: 5, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 11, 2], electronConfig: '[Xe] 4f¹⁴ 5d³ 6s²', electronegativity: 1.5,
    meltK: 3290, boilK: 5731, density: '16.69 g/cm³', discovered: 'Anders Gustaf Ekeberg (1802)',
    summary: 'Kim loại chuyển tiếp siêu nặng, trơ hoàn toàn trước hầu hết mọi axit ở nhiệt độ dưới 150°C (kể cả nước cường toan) và tương thích sinh học tuyệt đối.',
    applications: ['Tụ điện Tantalum siêu nhỏ trong điện thoại & laptop', 'Cấy ghép y tế & chỉ khâu phẫu thuật', 'Thiết bị hóa chất chống ăn mòn axit', 'Siêu hợp kim tua-bin'],
    compounds: ['Ta₂O₅', 'TaC'],
    keyFact: 'Tên Tantan xuất phát từ nhân vật Tantalus trong thần thoại Hy Lạp vì nó "không chịu hòa tan" trong axit.'
  },
  {
    number: 74, symbol: 'W', nameVi: 'Vonfram', nameEn: 'Tungsten', atomicMass: '183.84',
    category: 'transition-metal', period: 6, group: 6, xpos: 6, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 12, 2], electronConfig: '[Xe] 4f¹⁴ 5d⁴ 6s²', electronegativity: 2.36,
    meltK: 3695, boilK: 6203, density: '19.25 g/cm³', discovered: 'Juan José & Fausto Elhuyar (1783)',
    summary: 'Kim loại có điểm nóng chảy cao nhất trong tất cả các nguyên tố kim loại (3422°C). Cực kỳ nặng (tỷ trọng gần bằng vàng) và siêu cứng khi tạo hợp chất cacbua.',
    applications: ['Mũi khoan & dao cắt siêu cứng (WC)', 'Dây tóc bóng đèn & điện cực hàn TIG', 'Tấm chắn bức xạ & đối trọng hàng không', 'Vỏ giáp & lõi xuyên giáp'],
    compounds: ['WC', 'WO₃', 'WS₂'],
    keyFact: 'Ký hiệu W lấy từ "Wolfram" — tên khoáng vật wolframite, còn tiếng Anh gọi là Tungsten ("đá nặng" trong tiếng Thụy Điển).'
  },
  {
    number: 75, symbol: 'Re', nameVi: 'Reni', nameEn: 'Rhenium', atomicMass: '186.21',
    category: 'transition-metal', period: 6, group: 7, xpos: 7, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 13, 2], electronConfig: '[Xe] 4f¹⁴ 5d⁵ 6s²', electronegativity: 1.9,
    meltK: 3459, boilK: 5869, density: '21.02 g/cm³', discovered: 'Walter Noddack, Ida Tacke & Otto Berg (1925)',
    summary: 'Một trong những nguyên tố ổn định hiếm nhất trong vỏ Trái Đất, có điểm nóng chảy cao thứ 2 trong các kim loại (chỉ sau Vonfram).',
    applications: ['Siêu hợp kim cánh tua-bin động cơ phản lực', 'Xúc tác Platinum-Rhenium lọc xăng không chì', 'Dây cặp nhiệt điện đo nhiệt độ cực cao'],
    compounds: ['Re₂O₇', 'ReS₂'],
    keyFact: 'Reni là nguyên tố ổn định cuối cùng được phát hiện trong tự nhiên (năm 1925).'
  },
  {
    number: 76, symbol: 'Os', nameVi: 'Osmi', nameEn: 'Osmium', atomicMass: '190.23',
    category: 'transition-metal', period: 6, group: 8, xpos: 8, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 14, 2], electronConfig: '[Xe] 4f¹⁴ 5d⁶ 6s²', electronegativity: 2.2,
    meltK: 3306, boilK: 5285, density: '22.59 g/cm³', discovered: 'Smithson Tennant (1803)',
    summary: 'Nguyên tố có khối lượng riêng (tỷ trọng) lớn nhất trong tự nhiên: 22.59 g/cm³ — nặng gấp đôi chì và hơn cả Iridi.',
    applications: ['Đầu ngòi bút máy & trục quay đồng hồ siêu bền', 'Tiếp điểm điện chịu mài mòn cao', 'Chất nhuộm mẫu sinh học hiển vi điện tử (OsO₄)'],
    compounds: ['OsO₄', 'OsCl₃'],
    keyFact: 'Một lít Osmi nặng tới 22.59 kg — nặng hơn cả một bao xi măng cỡ nhỏ.'
  },
  {
    number: 77, symbol: 'Ir', nameVi: 'Iridi', nameEn: 'Iridium', atomicMass: '192.22',
    category: 'transition-metal', period: 6, group: 9, xpos: 9, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 15, 2], electronConfig: '[Xe] 4f¹⁴ 5d⁷ 6s²', electronegativity: 2.20,
    meltK: 2719, boilK: 4403, density: '22.56 g/cm³', discovered: 'Smithson Tennant (1803)',
    summary: 'Kim loại chống ăn mòn tốt nhất từng được biết đến — không bị hòa tan bởi bất kỳ axit nào kể cả nước cường toan. Rất hiếm trên vỏ Trái Đất nhưng phổ biến trong thiên thạch.',
    applications: ['Bugi động cơ đánh lửa siêu bền', 'Chén nung tinh thể đơn sapphire cho đèn LED', 'Đầu điện cực & tiếp điểm hàng không'],
    compounds: ['IrCl₃', 'IrO₂'],
    keyFact: 'Lớp đất sét giàu Iridi trên toàn cầu (giới hạn K-Pg) là bằng chứng then chốt chứng minh tiểu hành tinh đã va chạm Trái Đất và hủy diệt khủng long 66 triệu năm trước.'
  },
  {
    number: 78, symbol: 'Pt', nameVi: 'Bạch kim', nameEn: 'Platinum', atomicMass: '195.08',
    category: 'transition-metal', period: 6, group: 10, xpos: 10, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 17, 1], electronConfig: '[Xe] 4f¹⁴ 5d⁹ 6s¹', electronegativity: 2.28,
    meltK: 2041.4, boilK: 4098, density: '21.45 g/cm³', discovered: 'Antonio de Ulloa (1735)',
    summary: 'Kim loại quý màu trắng bạc, cực nặng, dẻo và trơ về mặt hóa học. Là chất xúc tác công nghiệp không thể thay thế trong hóa học và năng lượng sạch.',
    applications: ['Bộ chuyển đổi xúc tác khí thải ô tô', 'Điện cực pin nhiên liệu hydro', 'Thuốc hóa trị ung thư (Cisplatin)', 'Trang sức cao cấp'],
    compounds: ['PtCl₂', 'H₂PtCl₆', 'Cisplatin'],
    keyFact: 'Hợp chất Cisplatin chứa Bạch kim là một trong những loại thuốc hóa trị ung thư hiệu quả nhất từng được phát minh.'
  },
  {
    number: 79, symbol: 'Au', nameVi: 'Vàng', nameEn: 'Gold', atomicMass: '196.97',
    category: 'transition-metal', period: 6, group: 11, xpos: 11, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 1], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54,
    meltK: 1337.33, boilK: 3243, density: '19.30 g/cm³', discovered: 'Thời tiền sử',
    summary: 'Kim loại quý màu vàng rực rỡ nhờ hiệu ứng tương đối tính lên các electron. Dẻo nhất trong mọi kim loại và hoàn toàn không bị oxy hóa trong không khí hay nước.',
    applications: ['Chân tiếp xúc vi mạch & đầu nối chống ăn mòn', 'Dự trữ tài chính & trang sức', 'Lớp phủ phản xạ nhiệt trên kính mũ phi hành gia', 'Hạt nano vàng trong y sinh'],
    compounds: ['HAuCl₄ (trong nước cường toan)', 'AuCl₃'],
    keyFact: '1 gram vàng có thể dát mỏng thành lá rộng 1 m² hoặc kéo thành sợi dài hơn 2 km mà không đứt.'
  },
  {
    number: 80, symbol: 'Hg', nameVi: 'Thủy ngân', nameEn: 'Mercury', atomicMass: '200.59',
    category: 'transition-metal', period: 6, group: 12, xpos: 12, ypos: 6, phase: 'Lỏng',
    shells: [2, 8, 18, 32, 18, 2], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', electronegativity: 2.00,
    meltK: 234.32, boilK: 629.88, density: '13.534 g/cm³', discovered: 'Thời cổ đại',
    summary: 'Kim loại duy nhất tồn tại ở thể lỏng ở nhiệt độ phòng. Có sức căng bề mặt lớn, dễ tạo hợp kim (hỗn hống) với hầu hết các kim loại khác trừ sắt.',
    applications: ['Đèn huỳnh quang & đèn hơi thủy ngân', 'Áp kế & nhiệt kế (đang giảm dần)', 'Khai thác vàng quy mô nhỏ (hỗn hống)', 'Rơ-le thủy ngân'],
    compounds: ['HgS (Chu sa)', 'HgCl₂', 'HgO'],
    keyFact: 'Ký hiệu Hg bắt nguồn từ "Hydrargyrum" trong tiếng Hy Lạp, nghĩa là "bạc lỏng".'
  },
  {
    number: 81, symbol: 'Tl', nameVi: 'Tali', nameEn: 'Thallium', atomicMass: '204.38',
    category: 'post-transition', period: 6, group: 13, xpos: 13, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 3], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', electronegativity: 1.62,
    meltK: 577, boilK: 1746, density: '11.85 g/cm³', discovered: 'William Crookes (1861)',
    summary: 'Kim loại mềm màu xám, rất độc vì ion Tl⁺ có bán kính gần giống ion K⁺ nên dễ xâm nhập vào tế bào. Phát quang phổ vạch màu xanh lục tươi.',
    applications: ['Cảm biến hồng ngoại & tinh thể nhấp nháy (NaI:Tl)', 'Chụp xạ hình tim mạch (Tl-201)', 'Thủy tinh quang học chiết suất cao'],
    compounds: ['Tl₂SO₄', 'TlBr'],
    keyFact: 'Tên Tali đặt theo tiếng Hy Lạp "thallos" (chồi non xanh) vì vạch quang phổ màu xanh lá rực rỡ khi phát hiện ra nó.'
  },
  {
    number: 82, symbol: 'Pb', nameVi: 'Chì', nameEn: 'Lead', atomicMass: '207.2',
    category: 'post-transition', period: 6, group: 14, xpos: 14, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 4], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', electronegativity: 1.87,
    meltK: 600.61, boilK: 2022, density: '11.34 g/cm³', discovered: 'Thời cổ đại',
    summary: 'Kim loại nặng, mềm, dễ uốn và hấp thụ bức xạ ion hóa cực tốt. Là sản phẩm cuối cùng ổn định của nhiều chuỗi phân rã phóng xạ tự nhiên (như Urani và Thori).',
    applications: ['Ắc quy chì-axit khởi động ô tô', 'Tấm chắn tia X & bức xạ hạt nhân', 'Pin mặt trời Perovskite thế hệ mới', 'Vỏ bọc cáp ngầm & đối trọng'],
    compounds: ['PbO₂', 'PbSO₄', 'PbS (Galena)'],
    keyFact: 'Ký hiệu Pb xuất phát từ "Plumbum" (tiếng Latin), cũng là nguồn gốc của từ "plumber" (thợ ống nước) trong tiếng Anh.'
  },
  {
    number: 83, symbol: 'Bi', nameVi: 'Bitmut', nameEn: 'Bismuth', atomicMass: '208.98',
    category: 'post-transition', period: 6, group: 15, xpos: 15, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 5], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', electronegativity: 2.02,
    meltK: 544.7, boilK: 1837, density: '9.78 g/cm³', discovered: 'Claude François Geoffroy (1753)',
    summary: 'Kim loại nặng hiếm hoi gần như không độc hại, nổi tiếng với các tinh thể bậc thang óng ánh bảy sắc cầu vồng. Có tính nghịch từ mạnh nhất trong các kim loại.',
    applications: ['Thuốc đau dạ dày Pepto-Bismol', 'Hợp kim nóng chảy thấp cho đầu phun chữa cháy', 'Thay thế chì trong đạn & vật liệu hàn an toàn', 'Sắc tố óng ánh mỹ phẩm'],
    compounds: ['Bi₂O₃', 'Bi(NO₃)₃', 'Bismuth subsalicylate'],
    keyFact: 'Chu kỳ bán rã của Bitmut-209 dài tới 1.9×10¹⁹ năm — gấp hơn 1 tỷ lần tuổi hiện tại của vũ trụ!'
  },
  {
    number: 84, symbol: 'Po', nameVi: 'Poloni', nameEn: 'Polonium', atomicMass: '(209)',
    category: 'post-transition', period: 6, group: 16, xpos: 16, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 6], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', electronegativity: 2.0,
    meltK: 527, boilK: 1235, density: '9.196 g/cm³', discovered: 'Marie & Pierre Curie (1898)',
    summary: 'Nguyên tố phóng xạ cực mạnh phát tia alpha, tỏa nhiệt lớn đến mức một mẫu nhỏ có thể tự phát sáng màu xanh lam trong không khí.',
    applications: ['Nguồn nhiệt đồng vị cho tàu thám hiểm Mặt Trăng Lunokhod', 'Chổi khử tĩnh điện công nghiệp', 'Nguồn phát neutron (khi trộn với Beri)'],
    compounds: ['PoO₂', 'PoCl₄'],
    keyFact: 'Marie Curie đặt tên nguyên tố này theo quê hương Ba Lan (Poland) của bà.'
  },
  {
    number: 85, symbol: 'At', nameVi: 'Astatin', nameEn: 'Astatine', atomicMass: '(210)',
    category: 'halogen', period: 6, group: 17, xpos: 17, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 7], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', electronegativity: 2.2,
    meltK: 575, boilK: 610, density: '~6.4 g/cm³', discovered: 'Dale R. Corson, Kenneth Ross MacKenzie & Emilio Segrè (1940)',
    summary: 'Nguyên tố tự nhiên hiếm nhất trên Trái Đất — toàn bộ lớp vỏ Trái Đất tại một thời điểm chỉ chứa chưa tới 1 gram Astatin. Có chu kỳ bán rã rất ngắn (tối đa 8.1 giờ).',
    applications: ['Nghiên cứu liệu pháp miễn dịch phóng xạ alpha nhắm trúng đích (At-211)'],
    compounds: ['HAt', 'AtI'],
    keyFact: 'Astatin tự phân rã nhanh đến mức nếu gom đủ lượng nhìn thấy được bằng mắt thường, nhiệt phóng xạ sẽ làm nó tự bốc hơi ngay lập tức.'
  },
  {
    number: 86, symbol: 'Rn', nameVi: 'Radon', nameEn: 'Radon', atomicMass: '(222)',
    category: 'noble-gas', period: 6, group: 18, xpos: 18, ypos: 6, phase: 'Khí',
    shells: [2, 8, 18, 32, 18, 8], electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', electronegativity: 2.2,
    meltK: 202, boilK: 211.5, density: '9.73 g/L', discovered: 'Friedrich Ernst Dorn (1900)',
    summary: 'Khí hiếm phóng xạ không màu, không mùi, sinh ra tự nhiên từ sự phân rã của Radi và Urani trong đất đá. Có thể tích tụ trong tầng hầm nhà ở.',
    applications: ['Đánh dấu địa chất & dự báo động đất', 'Nghiên cứu thủy văn học'],
    compounds: ['RnF₂'],
    keyFact: 'Radon là chất khí nặng nhất trong nhóm khí hiếm và là nguyên nhân gây ung thư phổi đứng thứ hai sau khói thuốc lá.'
  },
  {
    number: 87, symbol: 'Fr', nameVi: 'Franxi', nameEn: 'Francium', atomicMass: '(223)',
    category: 'alkali-metal', period: 7, group: 1, xpos: 1, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 8, 1], electronConfig: '[Rn] 7s¹', electronegativity: 0.7,
    meltK: 300, boilK: 950, density: '~2.48 g/cm³', discovered: 'Marguerite Perey (1939)',
    summary: 'Kim loại kiềm cực kỳ bất ổn định và phóng xạ mạnh, có chu kỳ bán rã dài nhất chỉ 22 phút (Fr-223). Chưa từng thu thập được khối lượng đủ lớn để nhìn thấy.',
    applications: ['Nghiên cứu cấu trúc nguyên tử & vật lý lượng tử cơ bản'],
    compounds: ['Chưa tổng hợp được hợp chất vĩ mô'],
    keyFact: 'Marguerite Perey phát hiện ra Franxi và trở thành người phụ nữ đầu tiên được bầu vào Viện Hàn lâm Khoa học Pháp.'
  },
  {
    number: 88, symbol: 'Ra', nameVi: 'Radi', nameEn: 'Radium', atomicMass: '(226)',
    category: 'alkaline-earth', period: 7, group: 2, xpos: 2, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 8, 2], electronConfig: '[Rn] 7s²', electronegativity: 0.9,
    meltK: 973, boilK: 2010, density: '5.5 g/cm³', discovered: 'Marie & Pierre Curie (1898)',
    summary: 'Kim loại kiềm thổ phóng xạ phát ánh sáng xanh lam mờ trong bóng tối. Từng được dùng rộng rãi trong sơn mặt đồng hồ dạ quang đầu thế kỷ 20 trước khi nhận ra độc tính phóng xạ.',
    applications: ['Điều trị ung thư xương di căn (Ra-223)', 'Nguồn tạo khí Radon nghiên cứu'],
    compounds: ['RaCl₂', 'RaBr₂'],
    keyFact: 'Để tách được chỉ 0.1 gram muối Radi clorua tinh khiết, vợ chồng Curie đã phải xử lý thủ công hàng tấn quặng pitchblende.'
  },
  {
    number: 89, symbol: 'Ac', nameVi: 'Actini', nameEn: 'Actinium', atomicMass: '(227)',
    category: 'actinide', period: 7, group: 3, xpos: 3, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 9, 2], electronConfig: '[Rn] 6d¹ 7s²', electronegativity: 1.1,
    meltK: 1500, boilK: 3500, density: '10 g/cm³', discovered: 'André-Louis Debierne (1899)',
    summary: 'Nguyên tố mở đầu cho họ Actini phóng xạ. Phát ra ánh sáng xanh lam nhạt trong bóng tối do bức xạ alpha ion hóa không khí xung quanh.',
    applications: ['Xạ trị nhắm trúng đích ung thư (Ac-225)', 'Nguồn phát neutron'],
    compounds: ['Ac₂O₃', 'AcCl₃'],
    keyFact: 'Actini-225 đang là một trong những đồng vị phóng xạ tiềm năng nhất thế giới để tiêu diệt tế bào ung thư mà ít làm hại mô lành.'
  },
  {
    number: 90, symbol: 'Th', nameVi: 'Thori', nameEn: 'Thorium', atomicMass: '232.04',
    category: 'actinide', period: 7, group: null, xpos: 4, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 18, 10, 2], electronConfig: '[Rn] 6d² 7s²', electronegativity: 1.3,
    meltK: 2023, boilK: 5061, density: '11.72 g/cm³', discovered: 'Jöns Jacob Berzelius (1828)',
    summary: 'Kim loại phóng xạ yếu có chu kỳ bán rã tới 14 tỷ năm, phổ biến gấp 3–4 lần Urani trong vỏ Trái Đất. Được xem là nhiên liệu hạt nhân thế hệ mới an toàn hơn.',
    applications: ['Lò phản ứng hạt nhân muối nóng chảy Thori (MSR)', 'Măng-xông đèn măng-xông (trước đây)', 'Điện cực hàn TIG Vonfram-Thori', 'Thủy tinh quang học đặc biệt'],
    compounds: ['ThO₂', 'ThF₄'],
    keyFact: 'Thori được đặt tên theo thần sấm Thor trong thần thoại Bắc Âu.'
  },
  {
    number: 91, symbol: 'Pa', nameVi: 'Protactini', nameEn: 'Protactinium', atomicMass: '231.04',
    category: 'actinide', period: 7, group: null, xpos: 5, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 20, 9, 2], electronConfig: '[Rn] 5f² 6d¹ 7s²', electronegativity: 1.5,
    meltK: 1841, boilK: 4300, density: '15.37 g/cm³', discovered: 'Kasimir Fajans & Oswald Helmuth Göhring (1913)',
    summary: 'Kim loại Actini cực hiếm, phóng xạ mạnh và rất độc, xuất hiện như sản phẩm trung gian trong chuỗi phân rã của Urani-235.',
    applications: ['Định tuổi trầm tích biển sâu (tỷ lệ Pa-231/Th-230)', 'Nghiên cứu khoa học hạt nhân'],
    compounds: ['Pa₂O₅', 'PaCl₅'],
    keyFact: 'Protactini hầu như không có ứng dụng thương mại do cực kỳ khan hiếm và phóng xạ nguy hiểm.'
  },
  {
    number: 92, symbol: 'U', nameVi: 'Urani', nameEn: 'Uranium', atomicMass: '238.03',
    category: 'actinide', period: 7, group: null, xpos: 6, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 21, 9, 2], electronConfig: '[Rn] 5f³ 6d¹ 7s²', electronegativity: 1.38,
    meltK: 1405.3, boilK: 4404, density: '19.1 g/cm³', discovered: 'Martin Heinrich Klaproth (1789)',
    summary: 'Nguyên tố nặng nhất tồn tại với lượng đáng kể trong tự nhiên. Đồng vị U-235 có khả năng phân hạch dây chuyền, giải phóng năng lượng khổng lồ cho điện hạt nhân.',
    applications: ['Nhiên liệu nhà máy điện hạt nhân (U-235)', 'Định tuổi đá cổ & Trái Đất (U-Pb)', 'Urani nghèo (DU) làm đối trọng & giáp xe tăng', 'Tạo màu xanh huỳnh quang cho thủy tinh cổ'],
    compounds: ['UO₂', 'UF₆', 'U₃O₈'],
    keyFact: '1 kg Urani-235 khi phân hạch hoàn toàn giải phóng năng lượng tương đương đốt cháy khoảng 2.700 tấn than đá.'
  },
  {
    number: 93, symbol: 'Np', nameVi: 'Neptuni', nameEn: 'Neptunium', atomicMass: '(237)',
    category: 'actinide', period: 7, group: null, xpos: 7, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 22, 9, 2], electronConfig: '[Rn] 5f⁴ 6d¹ 7s²', electronegativity: 1.36,
    meltK: 912, boilK: 4447, density: '20.45 g/cm³', discovered: 'Edwin McMillan & Philip H. Abelson (1940)',
    summary: 'Nguyên tố siêu Urani đầu tiên được tổng hợp nhân tạo. Sinh ra như sản phẩm phụ trong các lò phản ứng hạt nhân.',
    applications: ['Tiền chất sản xuất Plutoni-238 cho tàu vũ trụ', 'Máy dò neutron năng lượng cao'],
    compounds: ['NpO₂', 'NpF₆'],
    keyFact: 'Tiếp nối Urani (đặt theo Sao Thiên Vương - Uranus), Neptuni được đặt theo hành tinh tiếp theo là Sao Hải Vương (Neptune).'
  },
  {
    number: 94, symbol: 'Pu', nameVi: 'Plutoni', nameEn: 'Plutonium', atomicMass: '(244)',
    category: 'actinide', period: 7, group: null, xpos: 8, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 24, 8, 2], electronConfig: '[Rn] 5f⁶ 7s²', electronegativity: 1.28,
    meltK: 912.5, boilK: 3505, density: '19.816 g/cm³', discovered: 'Glenn T. Seaborg & cộng sự (1940)',
    summary: 'Nguyên tố siêu Urani phức tạp nhất về mặt vật lý chất rắn (có tới 6 dạng thù hình). Pu-238 là nguồn năng lượng không thể thiếu cho các tàu thám hiểm không gian sâu.',
    applications: ['Pin đồng vị phóng xạ RTG trên tàu Voyager, Curiosity, Perseverance', 'Nhiên liệu hạt nhân MOX', 'Vũ khí hạt nhân (Pu-239)'],
    compounds: ['PuO₂', 'PuF₄'],
    keyFact: 'Tàu Voyager 1 vẫn đang gửi tín hiệu về Trái Đất từ không gian liên sao nhờ cục pin Plutoni-238 hoạt động suốt gần 50 năm.'
  },
  {
    number: 95, symbol: 'Am', nameVi: 'Americi', nameEn: 'Americium', atomicMass: '(243)',
    category: 'actinide', period: 7, group: null, xpos: 9, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 25, 8, 2], electronConfig: '[Rn] 5f⁷ 7s²', electronegativity: 1.13,
    meltK: 1449, boilK: 2880, density: '12 g/cm³', discovered: 'Glenn T. Seaborg & cộng sự (1944)',
    summary: 'Nguyên tố nhân tạo duy nhất xuất hiện phổ biến trong các hộ gia đình thông qua cảm biến báo khói ion hóa.',
    applications: ['Đầu báo khói ion hóa gia đình (Am-241)', 'Nguồn tia gamma kiểm tra mối hàn công nghiệp', 'Pin vũ trụ thay thế Pu-238 (ESA)'],
    compounds: ['AmO₂', 'AmCl₃'],
    keyFact: 'Một đầu báo khói chứa khoảng 0.29 microgram Americi-241, đủ để ion hóa không khí phát hiện hạt khói siêu nhỏ.'
  },
  {
    number: 96, symbol: 'Cm', nameVi: 'Curi', nameEn: 'Curium', atomicMass: '(247)',
    category: 'actinide', period: 7, group: null, xpos: 10, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 25, 9, 2], electronConfig: '[Rn] 5f⁷ 6d¹ 7s²', electronegativity: 1.28,
    meltK: 1613, boilK: 3383, density: '13.51 g/cm³', discovered: 'Glenn T. Seaborg, Ralph A. James & Albert Ghiorso (1944)',
    summary: 'Kim loại phóng xạ mạnh phát sáng màu đỏ tím trong bóng tối. Là nguồn tia alpha lý tưởng cho các thiết bị phân tích địa chất trên sao Hỏa.',
    applications: ['Máy quang phổ tia X hạt alpha (APXS) trên robot sao Hỏa', 'Nguồn nhiệt đồng vị năng lượng cao'],
    compounds: ['Cm₂O₃', 'CmO₂'],
    keyFact: 'Được đặt tên để vinh danh hai nhà khoa học tiên phong về phóng xạ: Marie và Pierre Curie.'
  },
  {
    number: 97, symbol: 'Bk', nameVi: 'Berkeli', nameEn: 'Berkelium', atomicMass: '(247)',
    category: 'actinide', period: 7, group: null, xpos: 11, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 27, 8, 2], electronConfig: '[Rn] 5f⁹ 7s²', electronegativity: 1.3,
    meltK: 1259, boilK: 2900, density: '14.78 g/cm³', discovered: 'Stanley G. Thompson, Albert Ghiorso & Glenn T. Seaborg (1949)',
    summary: 'Nguyên tố siêu Urani được tổng hợp tại Đại học California, Berkeley. Chỉ được sản xuất với lượng miligram để phục vụ nghiên cứu.',
    applications: ['Bia bắn tổng hợp nguyên tố siêu nặng như Tennessine (Z=117)', 'Nghiên cứu hóa học họ Actini'],
    compounds: ['BkO₂', 'BkCl₃'],
    keyFact: 'Chỉ cần 22 mg Berkeli-249 mất 2 năm sản xuất tại Mỹ mới đủ làm bia bắn tạo ra những nguyên tử Tennessine đầu tiên.'
  },
  {
    number: 98, symbol: 'Cf', nameVi: 'Californi', nameEn: 'Californium', atomicMass: '(251)',
    category: 'actinide', period: 7, group: null, xpos: 12, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 28, 8, 2], electronConfig: '[Rn] 5f¹⁰ 7s²', electronegativity: 1.3,
    meltK: 1173, boilK: 1743, density: '15.1 g/cm³', discovered: 'Stanley G. Thompson, Kenneth Street Jr., Albert Ghiorso & Glenn T. Seaborg (1950)',
    summary: 'Đồng vị Cf-252 là nguồn phát neutron tự phát cực mạnh: 1 microgram Cf-252 phát ra tới 2.3 triệu neutron mỗi giây.',
    applications: ['Khởi động lò phản ứng hạt nhân', 'Phân tích kích hoạt neutron dò tìm vàng, bạc, dầu mỏ', 'Máy quét an ninh phát hiện chất nổ'],
    compounds: ['Cf₂O₃', 'CfCl₃'],
    keyFact: 'Californi-252 là một trong những vật liệu đắt đỏ nhất thế giới, giá lên tới hàng chục triệu USD mỗi gram.'
  },
  {
    number: 99, symbol: 'Es', nameVi: 'Einsteini', nameEn: 'Einsteinium', atomicMass: '(252)',
    category: 'actinide', period: 7, group: null, xpos: 13, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 29, 8, 2], electronConfig: '[Rn] 5f¹¹ 7s²', electronegativity: 1.3,
    meltK: 1133, boilK: 1269, density: '8.84 g/cm³', discovered: 'Albert Ghiorso & cộng sự (1952)',
    summary: 'Được phát hiện lần đầu trong tro bụi của vụ thử bom nhiệt hạch Ivy Mike năm 1952 ở Thái Bình Dương.',
    applications: ['Nghiên cứu tổng hợp các nguyên tố siêu nặng (Mendelevi)', 'Khảo sát hóa học phức chất f-block'],
    compounds: ['Es₂O₃', 'EsCl₃'],
    keyFact: 'Được đặt tên theo nhà vật lý vĩ đại Albert Einstein.'
  },
  {
    number: 100, symbol: 'Fm', nameVi: 'Fermi', nameEn: 'Fermium', atomicMass: '(257)',
    category: 'actinide', period: 7, group: null, xpos: 14, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 30, 8, 2], electronConfig: '[Rn] 5f¹² 7s²', electronegativity: 1.3,
    meltK: 1800, boilK: null, density: '~9.7 g/cm³', discovered: 'Albert Ghiorso & cộng sự (1952)',
    summary: 'Nguyên tố nặng nhất có thể tạo ra bằng cách bắn phá neutron vào các nguyên tố nhẹ hơn. Không thể sản xuất ở lượng vĩ mô.',
    applications: ['Nghiên cứu vật lý hạt nhân cơ bản'],
    compounds: ['Chưa cô lập được hợp chất rắn'],
    keyFact: 'Được đặt tên theo Enrico Fermi — người xây dựng lò phản ứng hạt nhân đầu tiên trên thế giới.'
  },
  {
    number: 101, symbol: 'Md', nameVi: 'Mendelevi', nameEn: 'Mendelevium', atomicMass: '(258)',
    category: 'actinide', period: 7, group: null, xpos: 15, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 31, 8, 2], electronConfig: '[Rn] 5f¹³ 7s²', electronegativity: 1.3,
    meltK: 1100, boilK: null, density: '~10.3 g/cm³', discovered: 'Albert Ghiorso, Bernard G. Harvey, Gregory R. Choppin, Stanley G. Thompson & Glenn T. Seaborg (1955)',
    summary: 'Nguyên tố đầu tiên được tổng hợp từng nguyên tử một bằng máy gia tốc hạt, chỉ tạo được 17 nguyên tử trong thí nghiệm đầu tiên.',
    applications: ['Nghiên cứu hóa học từng nguyên tử đơn lẻ'],
    compounds: ['Ion Md²⁺, Md³⁺ trong dung dịch'],
    keyFact: 'Đặt tên để tôn vinh Dmitri Mendeleev — cha đẻ của Bảng tuần hoàn các nguyên tố hóa học.'
  },
  {
    number: 102, symbol: 'No', nameVi: 'Nobeli', nameEn: 'Nobelium', atomicMass: '(259)',
    category: 'actinide', period: 7, group: null, xpos: 16, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 8, 2], electronConfig: '[Rn] 5f¹⁴ 7s²', electronegativity: 1.3,
    meltK: 1100, boilK: null, density: '~9.9 g/cm³', discovered: 'Viện Liên hợp Nghiên cứu Hạt nhân Dubna (1966)',
    summary: 'Nguyên tố Actini áp chót, có cấu hình lớp 5f¹⁴ bão hòa nên trạng thái oxy hóa +2 lại bền hơn +3 trong dung dịch nước.',
    applications: ['Nghiên cứu vật lý hạt nhân & hóa học phóng xạ'],
    compounds: ['Ion No²⁺ trong dung dịch'],
    keyFact: 'Đặt tên theo Alfred Nobel — nhà phát minh thuốc nổ và người sáng lập giải Nobel.'
  },
  {
    number: 103, symbol: 'Lr', nameVi: 'Lawrenci', nameEn: 'Lawrencium', atomicMass: '(266)',
    category: 'actinide', period: 7, group: 3, xpos: 17, ypos: 10, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 8, 3], electronConfig: '[Rn] 5f¹⁴ 7s² 7p¹', electronegativity: 1.3,
    meltK: 1900, boilK: null, density: '~15.6 g/cm³', discovered: 'Albert Ghiorso, Torbjørn Sikkeland, Almon E. Larsh & Robert M. Latimer (1961)',
    summary: 'Nguyên tố cuối cùng của họ Actini. Do hiệu ứng tương đối tính mạnh, electron ngoài cùng của nó nằm ở phân lớp 7p¹ thay vì 6d¹.',
    applications: ['Nghiên cứu hiệu ứng tương đối tính trong nguyên tử siêu nặng'],
    compounds: ['Ion Lr³⁺'],
    keyFact: 'Đặt tên theo Ernest Lawrence — nhà vật lý phát minh ra máy gia tốc Cyclotron.'
  },
  {
    number: 104, symbol: 'Rf', nameVi: 'Rutherfordi', nameEn: 'Rutherfordium', atomicMass: '(267)',
    category: 'transition-metal', period: 7, group: 4, xpos: 4, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 10, 2], electronConfig: '[Rn] 5f¹⁴ 6d² 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~23 g/cm³', discovered: 'Dubna (1964) & Berkeley (1969)',
    summary: 'Nguyên tố siêu nặng đầu tiên sau họ Actini (transactinide). Đồng vị bền nhất Rf-267 có chu kỳ bán rã khoảng 1.3 giờ.',
    applications: ['Nghiên cứu hóa học nhóm 4 ở cấp độ đơn nguyên tử'],
    compounds: ['RfCl₄'],
    keyFact: 'Đặt tên theo Ernest Rutherford — người khám phá ra hạt nhân nguyên tử.'
  },
  {
    number: 105, symbol: 'Db', nameVi: 'Dubni', nameEn: 'Dubnium', atomicMass: '(268)',
    category: 'transition-metal', period: 7, group: 5, xpos: 5, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 11, 2], electronConfig: '[Rn] 5f¹⁴ 6d³ 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~29 g/cm³', discovered: 'Dubna & Berkeley (1968–1970)',
    summary: 'Nguyên tố nhóm 5 chu kỳ 7, đồng vị Db-268 có chu kỳ bán rã khoảng 28 giờ.',
    applications: ['Nghiên cứu hạt nhân & hóa học phóng xạ'],
    compounds: ['DbCl₅'],
    keyFact: 'Đặt tên theo thành phố Dubna (Nga) — trung tâm nghiên cứu hạt nhân hàng đầu thế giới.'
  },
  {
    number: 106, symbol: 'Sg', nameVi: 'Seaborgi', nameEn: 'Seaborgium', atomicMass: '(269)',
    category: 'transition-metal', period: 7, group: 6, xpos: 6, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 12, 2], electronConfig: '[Rn] 5f¹⁴ 6d⁴ 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~35 g/cm³', discovered: 'Albert Ghiorso & cộng sự (1974)',
    summary: 'Nguyên tố siêu nặng thuộc nhóm 6, có tính chất hóa học tương đồng với Molipden và Vonfram, tạo được hợp chất bay hơi Sg(CO)₆.',
    applications: ['Nghiên cứu hóa học tương đối tính'],
    compounds: ['Sg(CO)₆', 'SgO₂Cl₂'],
    keyFact: 'Glenn T. Seaborg là người duy nhất còn sống khi có một nguyên tố hóa học được chính thức đặt theo tên mình.'
  },
  {
    number: 107, symbol: 'Bh', nameVi: 'Bohri', nameEn: 'Bohrium', atomicMass: '(270)',
    category: 'transition-metal', period: 7, group: 7, xpos: 7, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 13, 2], electronConfig: '[Rn] 5f¹⁴ 6d⁵ 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~37 g/cm³', discovered: 'GSI Darmstadt (1981)',
    summary: 'Nguyên tố tổng hợp thuộc nhóm 7, cực kỳ phóng xạ với chu kỳ bán rã chỉ vài chục giây.',
    applications: ['Nghiên cứu vật lý hạt nhân'],
    compounds: ['BhO₃Cl'],
    keyFact: 'Đặt tên theo Niels Bohr — người đặt nền móng cho mô hình lượng tử nguyên tử.'
  },
  {
    number: 108, symbol: 'Hs', nameVi: 'Hassi', nameEn: 'Hassium', atomicMass: '(277)',
    category: 'transition-metal', period: 7, group: 8, xpos: 8, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 14, 2], electronConfig: '[Rn] 5f¹⁴ 6d⁶ 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~40 g/cm³', discovered: 'GSI Darmstadt (1984)',
    summary: 'Nguyên tố nhóm 8 siêu nặng, được dự đoán có mật độ cực cao và đã tổng hợp được oxit bay hơi HsO₄ giống OsO₄.',
    applications: ['Nghiên cứu cấu trúc vỏ hạt nhân'],
    compounds: ['HsO₄'],
    keyFact: 'Đặt tên theo bang Hesse của Đức, nơi đặt viện nghiên cứu ion nặng GSI.'
  },
  {
    number: 109, symbol: 'Mt', nameVi: 'Meitneri', nameEn: 'Meitnerium', atomicMass: '(278)',
    category: 'transition-metal', period: 7, group: 9, xpos: 9, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 15, 2], electronConfig: '[Rn] 5f¹⁴ 6d⁷ 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~37 g/cm³', discovered: 'GSI Darmstadt (1982)',
    summary: 'Nguyên tố nhân tạo có thời gian sống cực ngắn (chỉ vài giây), nằm ở nhóm 9 cùng với Coban, Rodi và Iridi.',
    applications: ['Nghiên cứu khoa học cơ bản'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo Lise Meitner — nhà nữ vật lý người Áo đồng khám phá ra hiện tượng phân hạch hạt nhân.'
  },
  {
    number: 110, symbol: 'Ds', nameVi: 'Darmstadti', nameEn: 'Darmstadtium', atomicMass: '(281)',
    category: 'transition-metal', period: 7, group: 10, xpos: 10, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 17, 1], electronConfig: '[Rn] 5f¹⁴ 6d⁹ 7s¹', electronegativity: null,
    meltK: null, boilK: null, density: '~34.8 g/cm³', discovered: 'GSI Darmstadt (1994)',
    summary: 'Nguyên tố siêu nặng thuộc nhóm 10 (nhóm Bạch kim), phân rã alpha trong vòng vài giây.',
    applications: ['Nghiên cứu vật lý hạt nhân'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo thành phố Darmstadt, nơi có phòng thí nghiệm tổng hợp thành công 6 nguyên tố siêu nặng.'
  },
  {
    number: 111, symbol: 'Rg', nameVi: 'Roentgeni', nameEn: 'Roentgenium', atomicMass: '(282)',
    category: 'transition-metal', period: 7, group: 11, xpos: 11, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 1], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s¹', electronegativity: null,
    meltK: null, boilK: null, density: '~28.7 g/cm³', discovered: 'GSI Darmstadt (1994)',
    summary: 'Nguyên tố nhóm 11 (cùng cột với Đồng, Bạc, Vàng), nhưng hiệu ứng tương đối tính dự đoán nó có màu bạc thay vì màu vàng.',
    applications: ['Nghiên cứu vật lý hạt nhân'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo Wilhelm Conrad Röntgen — người phát hiện ra tia X và nhận giải Nobel Vật lý đầu tiên.'
  },
  {
    number: 112, symbol: 'Cn', nameVi: 'Copernici', nameEn: 'Copernicium', atomicMass: '(285)',
    category: 'transition-metal', period: 7, group: 12, xpos: 12, ypos: 7, phase: 'Lỏng',
    shells: [2, 8, 18, 32, 32, 18, 2], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s²', electronegativity: null,
    meltK: null, boilK: null, density: '~14 g/cm³', discovered: 'GSI Darmstadt (1996)',
    summary: 'Nguyên tố nhóm 12 nặng nhất. Các thí nghiệm hấp phụ trên bề mặt vàng cho thấy Copernici rất dễ bay hơi, gần như có tính chất của khí hiếm ở nhiệt độ phòng.',
    applications: ['Nghiên cứu hóa học tương đối tính'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo nhà thiên văn học Nicolaus Copernicus — người đề xuất thuyết Nhật tâm.'
  },
  {
    number: 113, symbol: 'Nh', nameVi: 'Nihoni', nameEn: 'Nihonium', atomicMass: '(286)',
    category: 'post-transition', period: 7, group: 13, xpos: 13, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 3], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', electronegativity: null,
    meltK: null, boilK: null, density: '~16 g/cm³', discovered: 'RIKEN Nhật Bản (2004)',
    summary: 'Nguyên tố đầu tiên trong lịch sử được phát hiện và đặt tên bởi một quốc gia châu Á (Nhật Bản - "Nihon").',
    applications: ['Nghiên cứu vật lý hạt nhân'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Nhóm nghiên cứu của Kosuke Morita tại RIKEN đã bắn hàng tỷ tỷ hạt kẽm vào bia bitmut trong suốt 9 năm để tạo ra 3 nguyên tử Nihoni.'
  },
  {
    number: 114, symbol: 'Fl', nameVi: 'Flerovi', nameEn: 'Flerovium', atomicMass: '(289)',
    category: 'post-transition', period: 7, group: 14, xpos: 14, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 4], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', electronegativity: null,
    meltK: null, boilK: null, density: '~14 g/cm³', discovered: 'Dubna & Livermore (1998)',
    summary: 'Nguyên tố siêu nặng nằm gần "đảo ổn định" hạt nhân được dự đoán về mặt lý thuyết. Có tính chất bay hơi rất mạnh.',
    applications: ['Nghiên cứu đảo ổn định hạt nhân'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo nhà vật lý hạt nhân Georgy Flerov.'
  },
  {
    number: 115, symbol: 'Mc', nameVi: 'Moscovi', nameEn: 'Moscovium', atomicMass: '(290)',
    category: 'post-transition', period: 7, group: 15, xpos: 15, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 5], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', electronegativity: null,
    meltK: null, boilK: null, density: '~13.5 g/cm³', discovered: 'Dubna & Livermore (2003)',
    summary: 'Nguyên tố siêu nặng thuộc nhóm 15, phân rã nhanh thành Nihoni chỉ trong phần trăm giây.',
    applications: ['Nghiên cứu vật lý hạt nhân'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo vùng Moscow (Nga).'
  },
  {
    number: 116, symbol: 'Lv', nameVi: 'Livermori', nameEn: 'Livermorium', atomicMass: '(293)',
    category: 'post-transition', period: 7, group: 16, xpos: 16, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 6], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', electronegativity: null,
    meltK: null, boilK: null, density: '~12.9 g/cm³', discovered: 'Dubna & Livermore (2000)',
    summary: 'Nguyên tố siêu nặng thuộc nhóm 16 (nhóm Oxy/Lưu huỳnh), thời gian sống chỉ vài chục mili-giây.',
    applications: ['Nghiên cứu vật lý hạt nhân'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo Phòng thí nghiệm Quốc gia Lawrence Livermore (California, Mỹ).'
  },
  {
    number: 117, symbol: 'Ts', nameVi: 'Tennessine', nameEn: 'Tennessine', atomicMass: '(294)',
    category: 'halogen', period: 7, group: 17, xpos: 17, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 7], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', electronegativity: null,
    meltK: null, boilK: null, density: '~7.2 g/cm³', discovered: 'Dubna, Oak Ridge & Livermore (2010)',
    summary: 'Nguyên tố nặng thứ hai từng được tổng hợp. Tuy nằm ở cột Halogen nhưng hiệu ứng tương đối tính khiến nó được dự đoán mang nhiều tính kim loại hơn là phi kim.',
    applications: ['Nghiên cứu giới hạn của Bảng tuần hoàn'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo bang Tennessee (Mỹ), nơi sản xuất vật liệu bia Berkeli-249 quý hiếm.'
  },
  {
    number: 118, symbol: 'Og', nameVi: 'Oganesson', nameEn: 'Oganesson', atomicMass: '(294)',
    category: 'noble-gas', period: 7, group: 18, xpos: 18, ypos: 7, phase: 'Rắn',
    shells: [2, 8, 18, 32, 32, 18, 8], electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', electronegativity: null,
    meltK: null, boilK: null, density: '~5 g/cm³', discovered: 'Dubna & Livermore (2002)',
    summary: 'Nguyên tố nặng nhất trong Bảng tuần hoàn hiện đại, khép lại chu kỳ 7. Khác với các khí hiếm phía trên, Oganesson được dự đoán là chất rắn bán dẫn và có khả năng phản ứng hóa học.',
    applications: ['Nghiên cứu giới hạn khối lượng nguyên tử & hiệu ứng tương đối tính'],
    compounds: ['Chưa quan sát được hợp chất'],
    keyFact: 'Đặt tên theo nhà vật lý hạt nhân Yuri Oganessian — người còn sống thứ hai trong lịch sử có nguyên tố mang tên mình.'
  }
];
