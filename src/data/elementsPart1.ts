import type { ChemicalElement } from '../types/science';

export const ELEMENTS_PART_1: ChemicalElement[] = [
  {
    number: 1, symbol: 'H', nameVi: 'Hydro', nameEn: 'Hydrogen', atomicMass: '1.008',
    category: 'nonmetal', period: 1, group: 1, xpos: 1, ypos: 1, phase: 'Khí',
    shells: [1], electronConfig: '1s¹', electronegativity: 2.20,
    meltK: 13.99, boilK: 20.271, density: '0.08988 g/L', discovered: 'Henry Cavendish (1766)',
    summary: 'Nguyên tố nhẹ nhất và phổ biến nhất trong vũ trụ, chiếm khoảng 75% khối lượng vật chất thông thường. Hydro là nhiên liệu cho phản ứng tổng hợp hạt nhân trong các ngôi sao.',
    applications: ['Nhiên liệu tên lửa (LH₂)', 'Sản xuất amoniac (NH₃)', 'Pin nhiên liệu hydro', 'Hydro hóa dầu thực vật'],
    compounds: ['H₂O', 'NH₃', 'HCl', 'CH₄'],
    keyFact: 'Mặt Trời đốt cháy khoảng 600 triệu tấn hydro thành heli mỗi giây.'
  },
  {
    number: 2, symbol: 'He', nameVi: 'Heli', nameEn: 'Helium', atomicMass: '4.0026',
    category: 'noble-gas', period: 1, group: 18, xpos: 18, ypos: 1, phase: 'Khí',
    shells: [2], electronConfig: '1s²', electronegativity: null,
    meltK: 0.95, boilK: 4.222, density: '0.1786 g/L', discovered: 'Pierre Janssen & Norman Lockyer (1868)',
    summary: 'Khí hiếm đầu tiên, hoàn toàn trơ về mặt hóa học ở điều kiện thường nhờ lớp vỏ 1s² bão hòa. Được phát hiện lần đầu trên Mặt Trời trước khi tìm thấy trên Trái Đất.',
    applications: ['Làm lạnh nam châm siêu dẫn MRI', 'Bơm khinh khí cầu', 'Môi trường trơ hàn hồ quang', 'Hỗn hợp khí lặn sâu'],
    compounds: ['Không tạo hợp chất bền ở điều kiện thường'],
    keyFact: 'Heli là nguyên tố duy nhất không hóa rắn dưới áp suất khí quyển ngay cả ở gần 0 K.'
  },
  {
    number: 3, symbol: 'Li', nameVi: 'Liti', nameEn: 'Lithium', atomicMass: '6.94',
    category: 'alkali-metal', period: 2, group: 1, xpos: 1, ypos: 2, phase: 'Rắn',
    shells: [2, 1], electronConfig: '[He] 2s¹', electronegativity: 0.98,
    meltK: 453.65, boilK: 1603, density: '0.534 g/cm³', discovered: 'Johan August Arfwedson (1817)',
    summary: 'Kim loại nhẹ nhất trong bảng tuần hoàn, có thể nổi trên mặt nước và phản ứng mạnh với nước tạo khí hydro. Nền tảng của công nghệ lưu trữ năng lượng hiện đại.',
    applications: ['Pin Lithium-ion cho xe điện & thiết bị', 'Hợp kim hàng không siêu nhẹ', 'Thuốc điều trị rối loạn lưỡng cực', 'Gốm thủy tinh chịu nhiệt'],
    compounds: ['Li₂CO₃', 'LiPF₆', 'LiOH'],
    keyFact: 'Liti nhẹ đến mức có thể nổi trên dầu hỏa và nước (nhưng sẽ phản ứng ngay với nước).'
  },
  {
    number: 4, symbol: 'Be', nameVi: 'Beri', nameEn: 'Beryllium', atomicMass: '9.0122',
    category: 'alkaline-earth', period: 2, group: 2, xpos: 2, ypos: 2, phase: 'Rắn',
    shells: [2, 2], electronConfig: '[He] 2s²', electronegativity: 1.57,
    meltK: 1560, boilK: 2742, density: '1.85 g/cm³', discovered: 'Louis Nicolas Vauquelin (1798)',
    summary: 'Kim loại kiềm thổ cứng, nhẹ, có điểm nóng chảy cao và trong suốt với tia X. Bụi beri rất độc nhưng hợp kim của nó cực kỳ quý giá trong hàng không vũ trụ.',
    applications: ['Cửa sổ ống tia X', 'Gương kính viễn vọng James Webb', 'Hợp kim đồng-beri không phát tia lửa', 'Lò phản ứng hạt nhân'],
    compounds: ['BeO', 'BeCl₂', 'Be₃Al₂Si₆O₁₈ (Ngọc lục bảo)'],
    keyFact: '18 tấm gương chính của kính thiên văn James Webb được làm từ Beri mạ vàng.'
  },
  {
    number: 5, symbol: 'B', nameVi: 'Bo', nameEn: 'Boron', atomicMass: '10.81',
    category: 'metalloid', period: 2, group: 13, xpos: 13, ypos: 2, phase: 'Rắn',
    shells: [2, 3], electronConfig: '[He] 2s² 2p¹', electronegativity: 2.04,
    meltK: 2349, boilK: 4200, density: '2.34 g/cm³', discovered: 'Joseph Louis Gay-Lussac & Humphry Davy (1808)',
    summary: 'Á kim thiếu electron, có xu hướng tạo liên kết cộng hóa trị đặc biệt. Bo giúp tăng độ cứng và khả năng chịu sốc nhiệt vượt trội cho thủy tinh và gốm.',
    applications: ['Thủy tinh borosilicate (Pyrex)', 'Nam châm siêu mạnh NdFeB', 'Thanh điều khiển lò phản ứng hạt nhân', 'Sợi gia cường hàng không'],
    compounds: ['H₃BO₃', 'Na₂B₄O₇ (Hàn the)', 'BN', 'B₄C'],
    keyFact: 'Bo nitrua (BN) dạng lập phương có độ cứng chỉ đứng sau kim cương.'
  },
  {
    number: 6, symbol: 'C', nameVi: 'Cacbon', nameEn: 'Carbon', atomicMass: '12.011',
    category: 'nonmetal', period: 2, group: 14, xpos: 14, ypos: 2, phase: 'Rắn',
    shells: [2, 4], electronConfig: '[He] 2s² 2p²', electronegativity: 2.55,
    meltK: 3823, boilK: 4098, density: '2.267 g/cm³', discovered: 'Thời tiền sử',
    summary: 'Xương sống của mọi sự sống hữu cơ trên Trái Đất nhờ khả năng tạo 4 liên kết cộng hóa trị bền vững và mạch cacbon vô tận. Tồn tại ở nhiều dạng thù hình từ than chì mềm đến kim cương cứng nhất.',
    applications: ['Hóa học hữu cơ & vật liệu polymer', 'Sợi cacbon & graphene', 'Luyện thép & lọc hấp phụ', 'Định tuổi đồng vị C-14'],
    compounds: ['CO₂', 'CH₄', 'C₆H₁₂O₆', 'SiC'],
    keyFact: 'Cacbon tạo ra số lượng hợp chất nhiều hơn tất cả các nguyên tố khác cộng lại.'
  },
  {
    number: 7, symbol: 'N', nameVi: 'Nitơ', nameEn: 'Nitrogen', atomicMass: '14.007',
    category: 'nonmetal', period: 2, group: 15, xpos: 15, ypos: 2, phase: 'Khí',
    shells: [2, 5], electronConfig: '[He] 2s² 2p³', electronegativity: 3.04,
    meltK: 63.15, boilK: 77.355, density: '1.251 g/L', discovered: 'Daniel Rutherford (1772)',
    summary: 'Chiếm 78% thể tích khí quyển Trái Đất dưới dạng phân tử N₂ có liên kết ba cực bền. Là thành phần thiết yếu của axit amin, protein và ADN.',
    applications: ['Sản xuất phân bón (quy trình Haber-Bosch)', 'Nitơ lỏng làm lạnh sâu (-196°C)', 'Khí bảo quản thực phẩm & điện tử', 'Thuốc nổ & nhiên liệu đẩy'],
    compounds: ['NH₃', 'HNO₃', 'N₂O', 'NO₂'],
    keyFact: 'Liên kết ba N≡N trong khí nitơ mạnh đến mức cần tia sét hoặc vi khuẩn cố định đạm để bẻ gãy tự nhiên.'
  },
  {
    number: 8, symbol: 'O', nameVi: 'Oxy', nameEn: 'Oxygen', atomicMass: '15.999',
    category: 'nonmetal', period: 2, group: 16, xpos: 16, ypos: 2, phase: 'Khí',
    shells: [2, 6], electronConfig: '[He] 2s² 2p⁴', electronegativity: 3.44,
    meltK: 54.36, boilK: 90.188, density: '1.429 g/L', discovered: 'Carl Wilhelm Scheele & Joseph Priestley (1774)',
    summary: 'Nguyên tố phổ biến nhất trong vỏ Trái Đất (~46% khối lượng) và chiếm 21% khí quyển. Duy trì sự hô hấp hiếu khí và quá trình đốt cháy.',
    applications: ['Y tế & hỗ trợ hô hấp', 'Luyện thép (thổi oxy)', 'Chất oxy hóa tên lửa (LOX)', 'Tầng ozon (O₃) chắn tia UV'],
    compounds: ['H₂O', 'CO₂', 'SiO₂', 'O₃'],
    keyFact: 'Oxy lỏng có màu xanh lam nhạt và mang tính thuận từ (bị nam châm hút).'
  },
  {
    number: 9, symbol: 'F', nameVi: 'Flo', nameEn: 'Fluorine', atomicMass: '18.998',
    category: 'halogen', period: 2, group: 17, xpos: 17, ypos: 2, phase: 'Khí',
    shells: [2, 7], electronConfig: '[He] 2s² 2p⁵', electronegativity: 3.98,
    meltK: 53.48, boilK: 85.03, density: '1.696 g/L', discovered: 'Henri Moissan (1886)',
    summary: 'Phi kim có độ âm điện lớn nhất và hoạt động hóa học mạnh nhất trong bảng tuần hoàn. Phản ứng với hầu hết mọi nguyên tố, kể cả một số khí hiếm.',
    applications: ['Nhựa chống dính PTFE (Teflon)', 'Kem đánh răng chống sâu răng (NaF)', 'Làm giàu urani (UF₆)', 'Chất làm lạnh thế hệ mới'],
    compounds: ['HF', 'NaF', 'PTFE', 'SF₆'],
    keyFact: 'Flo phản ứng mạnh đến mức có thể đốt cháy cả thủy tinh, nước và amiăng.'
  },
  {
    number: 10, symbol: 'Ne', nameVi: 'Neon', nameEn: 'Neon', atomicMass: '20.180',
    category: 'noble-gas', period: 2, group: 18, xpos: 18, ypos: 2, phase: 'Khí',
    shells: [2, 8], electronConfig: '[He] 2s² 2p⁶', electronegativity: null,
    meltK: 24.56, boilK: 27.104, density: '0.9002 g/L', discovered: 'William Ramsay & Morris Travers (1898)',
    summary: 'Khí hiếm phát sáng màu đỏ cam rực rỡ khi có dòng điện cao áp chạy qua. Là nguyên tố phổ biến thứ 5 trong vũ trụ nhưng khá hiếm trong khí quyển Trái Đất.',
    applications: ['Đèn ống neon quảng cáo', 'Laser Heli-Neon (He-Ne)', 'Thiết bị chống sét cao áp', 'Môi trường làm lạnh cryogenic'],
    compounds: ['Chưa ghi nhận hợp chất trung hòa bền'],
    keyFact: 'Tên "Neon" xuất phát từ tiếng Hy Lạp "neos" có nghĩa là "mới".'
  },
  {
    number: 11, symbol: 'Na', nameVi: 'Natri', nameEn: 'Sodium', atomicMass: '22.990',
    category: 'alkali-metal', period: 3, group: 1, xpos: 1, ypos: 3, phase: 'Rắn',
    shells: [2, 8, 1], electronConfig: '[Ne] 3s¹', electronegativity: 0.93,
    meltK: 370.94, boilK: 1156.09, density: '0.968 g/cm³', discovered: 'Humphry Davy (1807)',
    summary: 'Kim loại kiềm mềm có thể cắt bằng dao, phản ứng mãnh liệt với nước tạo NaOH và khí hydro. Ion Na⁺ đóng vai trò sống còn trong dẫn truyền xung thần kinh.',
    applications: ['Muối ăn (NaCl) & hóa chất công nghiệp', 'Đèn hơi natri ánh sáng vàng', 'Chất truyền nhiệt lò phản ứng nhanh', 'Xà phòng & thủy tinh'],
    compounds: ['NaCl', 'NaOH', 'Na₂CO₃', 'NaHCO₃'],
    keyFact: 'Ký hiệu Na bắt nguồn từ "Natrium" trong tiếng Latin.'
  },
  {
    number: 12, symbol: 'Mg', nameVi: 'Magie', nameEn: 'Magnesium', atomicMass: '24.305',
    category: 'alkaline-earth', period: 3, group: 2, xpos: 2, ypos: 3, phase: 'Rắn',
    shells: [2, 8, 2], electronConfig: '[Ne] 3s²', electronegativity: 1.31,
    meltK: 923, boilK: 1363, density: '1.738 g/cm³', discovered: 'Joseph Black (1755)',
    summary: 'Kim loại kết cấu nhẹ, cháy với ngọn lửa trắng chói lòa không thể dập bằng nước hay CO₂. Là nguyên tử trung tâm của phân tử diệp lục (chlorophyll) giúp thực vật quang hợp.',
    applications: ['Hợp kim nhôm-magie cho ô tô & laptop', 'Pháo sáng & pháo hoa', 'Chất khử sản xuất titan', 'Bổ sung khoáng chất y tế'],
    compounds: ['MgO', 'MgSO₄', 'Mg(OH)₂', 'MgCl₂'],
    keyFact: 'Mỗi phân tử diệp lục tạo màu xanh cho lá cây đều chứa một ion Mg²⁺ ở chính giữa.'
  },
  {
    number: 13, symbol: 'Al', nameVi: 'Nhôm', nameEn: 'Aluminium', atomicMass: '26.982',
    category: 'post-transition', period: 3, group: 13, xpos: 13, ypos: 3, phase: 'Rắn',
    shells: [2, 8, 3], electronConfig: '[Ne] 3s² 3p¹', electronegativity: 1.61,
    meltK: 933.47, boilK: 2743, density: '2.70 g/cm³', discovered: 'Hans Christian Ørsted (1825)',
    summary: 'Kim loại phổ biến nhất trong vỏ Trái Đất (~8.2%). Nhẹ, dẫn điện tốt và tự bảo vệ khỏi ăn mòn nhờ lớp màng oxit Al₂O₃ siêu mỏng bền chắc.',
    applications: ['Vỏ máy bay & tàu vũ trụ', 'Dây tải điện cao thế', 'Lon nước ngọt & bao bì', 'Khung cửa & tản nhiệt'],
    compounds: ['Al₂O₃', 'AlCl₃', 'KAl(SO₄)₂ (Phèn chua)'],
    keyFact: 'Vào thế kỷ 19, nhôm từng đắt giá hơn cả vàng vì quá khó tách khỏi quặng bauxite.'
  },
  {
    number: 14, symbol: 'Si', nameVi: 'Silic', nameEn: 'Silicon', atomicMass: '28.085',
    category: 'metalloid', period: 3, group: 14, xpos: 14, ypos: 3, phase: 'Rắn',
    shells: [2, 8, 4], electronConfig: '[Ne] 3s² 3p²', electronegativity: 1.90,
    meltK: 1687, boilK: 3538, density: '2.329 g/cm³', discovered: 'Jöns Jacob Berzelius (1823)',
    summary: 'Nguyên tố phổ biến thứ hai trong vỏ Trái Đất (sau oxy), cấu tạo nên cát và thạch anh. Ở dạng tinh thể siêu tinh khiết, silic là nền tảng của toàn bộ ngành bán dẫn và kỷ nguyên số.',
    applications: ['Vi mạch bán dẫn & CPU', 'Pin năng lượng mặt trời', 'Thủy tinh & xi măng', 'Polyme silicone'],
    compounds: ['SiO₂', 'SiC', 'Na₂SiO₃'],
    keyFact: 'Wafer silic dùng cho chip máy tính phải đạt độ tinh khiết 99.9999999% (9 số 9).'
  },
  {
    number: 15, symbol: 'P', nameVi: 'Photpho', nameEn: 'Phosphorus', atomicMass: '30.974',
    category: 'nonmetal', period: 3, group: 15, xpos: 15, ypos: 3, phase: 'Rắn',
    shells: [2, 8, 5], electronConfig: '[Ne] 3s² 3p³', electronegativity: 2.19,
    meltK: 317.3, boilK: 553.7, density: '1.823 g/cm³', discovered: 'Hennig Brand (1669)',
    summary: 'Tồn tại ở nhiều dạng thù hình như photpho trắng (tự bốc cháy trong không khí) và photpho đỏ (bền hơn, dùng làm vỏ bao diêm). Thành phần không thể thiếu của ATP, ADN và xương.',
    applications: ['Phân bón lân (NPK)', 'Vỏ bao diêm an toàn', 'Chất bán dẫn pha tạp', 'Phụ gia thực phẩm & tẩy rửa'],
    compounds: ['H₃PO₄', 'Ca₃(PO₄)₂', 'P₂O₅', 'ATP'],
    keyFact: 'Photpho là nguyên tố đầu tiên được phát hiện trong thời hiện đại bằng cách chưng cất nước tiểu.'
  },
  {
    number: 16, symbol: 'S', nameVi: 'Lưu huỳnh', nameEn: 'Sulfur', atomicMass: '32.06',
    category: 'nonmetal', period: 3, group: 16, xpos: 16, ypos: 3, phase: 'Rắn',
    shells: [2, 8, 6], electronConfig: '[Ne] 3s² 3p⁴', electronegativity: 2.58,
    meltK: 388.36, boilK: 717.8, density: '2.07 g/cm³', discovered: 'Thời cổ đại',
    summary: 'Phi kim màu vàng chanh, thường xuất hiện quanh miệng núi lửa và suối nước nóng. Axit sunfuric (H₂SO₄) sản xuất từ lưu huỳnh là hóa chất công nghiệp quan trọng bậc nhất thế giới.',
    applications: ['Sản xuất axit sunfuric H₂SO₄', 'Lưu hóa cao su làm lốp xe', 'Thuốc súng đen & diêm', 'Thuốc trừ nấm nông nghiệp'],
    compounds: ['H₂SO₄', 'SO₂', 'H₂S', 'CS₂'],
    keyFact: 'Lưu huỳnh tinh khiết không mùi; mùi trứng thối đặc trưng là của khí H₂S.'
  },
  {
    number: 17, symbol: 'Cl', nameVi: 'Clo', nameEn: 'Chlorine', atomicMass: '35.45',
    category: 'halogen', period: 3, group: 17, xpos: 17, ypos: 3, phase: 'Khí',
    shells: [2, 8, 7], electronConfig: '[Ne] 3s² 3p⁵', electronegativity: 3.16,
    meltK: 171.6, boilK: 239.11, density: '3.2 g/L', discovered: 'Carl Wilhelm Scheele (1774)',
    summary: 'Chất khí màu vàng lục có mùi hắc và tính oxy hóa mạnh. Đóng vai trò thiết yếu trong khử trùng nước sạch và tổng hợp nhựa PVC.',
    applications: ['Khử trùng nước sinh hoạt & hồ bơi', 'Sản xuất nhựa PVC', 'Chất tẩy trắng giấy & vải', 'Dung môi hữu cơ & dược phẩm'],
    compounds: ['NaCl', 'HCl', 'NaClO', 'PVC'],
    keyFact: 'Việc clo hóa nước máy đầu thế kỷ 20 đã giúp giảm mạnh các dịch bệnh truyền nhiễm qua đường nước.'
  },
  {
    number: 18, symbol: 'Ar', nameVi: 'Argon', nameEn: 'Argon', atomicMass: '39.948',
    category: 'noble-gas', period: 3, group: 18, xpos: 18, ypos: 3, phase: 'Khí',
    shells: [2, 8, 8], electronConfig: '[Ne] 3s² 3p⁶', electronegativity: null,
    meltK: 83.81, boilK: 87.302, density: '1.784 g/L', discovered: 'Lord Rayleigh & William Ramsay (1894)',
    summary: 'Khí hiếm phổ biến nhất trong khí quyển Trái Đất (chiếm 0.93%, đứng thứ 3 sau nitơ và oxy). Tạo môi trường trơ lý tưởng để ngăn kim loại nóng chảy bị oxy hóa.',
    applications: ['Khí bảo vệ hàn TIG/MIG', 'Bơm kính hộp cách nhiệt', 'Bóng đèn sợi đốt', 'Bảo quản tài liệu cổ'],
    compounds: ['HArF (chỉ bền ở nhiệt độ cực thấp)'],
    keyFact: 'Hầu hết Argon trên Trái Đất sinh ra từ sự phân rã phóng xạ của Kali-40 trong vỏ Trái Đất.'
  },
  {
    number: 19, symbol: 'K', nameVi: 'Kali', nameEn: 'Potassium', atomicMass: '39.098',
    category: 'alkali-metal', period: 4, group: 1, xpos: 1, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 8, 1], electronConfig: '[Ar] 4s¹', electronegativity: 0.82,
    meltK: 336.7, boilK: 1032, density: '0.862 g/cm³', discovered: 'Humphry Davy (1807)',
    summary: 'Kim loại kiềm mềm, phản ứng dữ dội với nước và cháy với ngọn lửa màu tím hoa cà. Ion K⁺ là chất điện giải nội bào quan trọng nhất của cơ thể sống.',
    applications: ['Phân bón kali (KCl, K₂SO₄)', 'Chế tạo xà phòng lỏng (KOH)', 'Chất oxy hóa trong pháo hoa', 'Định tuổi đồng vị K-Ar'],
    compounds: ['KCl', 'KOH', 'KNO₃', 'KMnO₄'],
    keyFact: 'Chuối chứa một lượng nhỏ đồng vị phóng xạ tự nhiên K-40, hoàn toàn vô hại nhưng đo được bằng máy đếm.'
  },
  {
    number: 20, symbol: 'Ca', nameVi: 'Canxi', nameEn: 'Calcium', atomicMass: '40.078',
    category: 'alkaline-earth', period: 4, group: 2, xpos: 2, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 8, 2], electronConfig: '[Ar] 4s²', electronegativity: 1.00,
    meltK: 1115, boilK: 1757, density: '1.55 g/cm³', discovered: 'Humphry Davy (1808)',
    summary: 'Kim loại phổ biến thứ 5 trong vỏ Trái Đất. Là thành phần cấu tạo chính của xương, răng, vỏ sò, đá vôi và xi măng.',
    applications: ['Sản xuất xi măng & vữa xây dựng', 'Chất khử trong luyện kim', 'Bổ sung dinh dưỡng cho xương', 'Sản xuất thạch cao'],
    compounds: ['CaCO₃', 'CaO', 'Ca(OH)₂', 'CaSO₄'],
    keyFact: 'Cơ thể người trưởng thành chứa khoảng 1 kg Canxi, 99% nằm ở xương và răng.'
  },
  {
    number: 21, symbol: 'Sc', nameVi: 'Scandi', nameEn: 'Scandium', atomicMass: '44.956',
    category: 'transition-metal', period: 4, group: 3, xpos: 3, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 9, 2], electronConfig: '[Ar] 3d¹ 4s²', electronegativity: 1.36,
    meltK: 1814, boilK: 3109, density: '2.985 g/cm³', discovered: 'Lars Fredrik Nilson (1879)',
    summary: 'Kim loại chuyển tiếp nhẹ, màu trắng bạc. Chỉ cần pha một lượng rất nhỏ Scandi vào nhôm sẽ tăng đáng kể độ bền và khả năng chịu nhiệt.',
    applications: ['Hợp kim nhôm-scandi cho máy bay', 'Khung xe đạp đua cao cấp', 'Đèn halide kim loại công suất cao'],
    compounds: ['Sc₂O₃', 'ScCl₃'],
    keyFact: 'Mendeleev đã dự đoán chính xác sự tồn tại của Scandi với tên gọi "Eka-bo" trước khi nó được tìm ra 10 năm.'
  },
  {
    number: 22, symbol: 'Ti', nameVi: 'Titan', nameEn: 'Titanium', atomicMass: '47.867',
    category: 'transition-metal', period: 4, group: 4, xpos: 4, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 10, 2], electronConfig: '[Ar] 3d² 4s²', electronegativity: 1.54,
    meltK: 1941, boilK: 3560, density: '4.506 g/cm³', discovered: 'William Gregor (1791)',
    summary: 'Kim loại có tỷ lệ bền/khối lượng cao nhất, nhẹ hơn thép 45% nhưng bền tương đương và chống ăn mòn tuyệt vời cả trong nước biển lẫn cơ thể người.',
    applications: ['Khung máy bay phản lực & tàu vũ trụ', 'Khớp nhân tạo & trụ Implant nha khoa', 'Sắc tố trắng TiO₂ trong sơn & kem chống nắng', 'Vỏ đồng hồ & điện thoại cao cấp'],
    compounds: ['TiO₂', 'TiCl₄', 'TiN'],
    keyFact: 'Cơ thể người không đào thải Titan, giúp xương có thể mọc bám trực tiếp vào trụ Titan (tích hợp xương).'
  },
  {
    number: 23, symbol: 'V', nameVi: 'Vanadi', nameEn: 'Vanadium', atomicMass: '50.942',
    category: 'transition-metal', period: 4, group: 5, xpos: 5, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 11, 2], electronConfig: '[Ar] 3d³ 4s²', electronegativity: 1.63,
    meltK: 2183, boilK: 3680, density: '6.11 g/cm³', discovered: 'Andrés Manuel del Río (1801)',
    summary: 'Kim loại chuyển tiếp có nhiều trạng thái oxy hóa tạo nên các dung dịch đổi màu rực rỡ (tím, xanh lục, xanh lam, vàng). Chủ yếu dùng để gia cường thép.',
    applications: ['Thép hợp kim dụng cụ & trục khuỷu', 'Pin dòng chảy oxy hóa-khử Vanadi (VRFB)', 'Xúc tác V₂O₅ sản xuất axit sunfuric'],
    compounds: ['V₂O₅', 'VO₂', 'VCl₃'],
    keyFact: 'Thép Vanadi giúp Henry Ford chế tạo khung xe Model T nhẹ và bền gấp nhiều lần thép thường.'
  },
  {
    number: 24, symbol: 'Cr', nameVi: 'Crom', nameEn: 'Chromium', atomicMass: '51.996',
    category: 'transition-metal', period: 4, group: 6, xpos: 6, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 13, 1], electronConfig: '[Ar] 3d⁵ 4s¹', electronegativity: 1.66,
    meltK: 2180, boilK: 2944, density: '7.19 g/cm³', discovered: 'Louis Nicolas Vauquelin (1797)',
    summary: 'Kim loại cực kỳ cứng, sáng bóng như gương và chống ăn mòn xuất sắc. Là thành phần bắt buộc để tạo ra thép không gỉ (Inox).',
    applications: ['Thép không gỉ (chứa >10.5% Cr)', 'Mạ crom chống gỉ & trang trí', 'Tạo màu đỏ cho hồng ngọc (Ruby)', 'Băng từ tính (CrO₂)'],
    compounds: ['Cr₂O₃', 'K₂Cr₂O₇', 'CrO₃'],
    keyFact: 'Cấu hình electron của Crom là [Ar] 3d⁵ 4s¹ (bán bão hòa phân lớp d) để đạt trạng thái năng lượng bền hơn.'
  },
  {
    number: 25, symbol: 'Mn', nameVi: 'Mangan', nameEn: 'Manganese', atomicMass: '54.938',
    category: 'transition-metal', period: 4, group: 7, xpos: 7, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 13, 2], electronConfig: '[Ar] 3d⁵ 4s²', electronegativity: 1.55,
    meltK: 1519, boilK: 2334, density: '7.21 g/cm³', discovered: 'Carl Wilhelm Scheele & Johan Gottlieb Gahn (1774)',
    summary: 'Kim loại thiết yếu trong luyện kim giúp khử oxy, khử lưu huỳnh và tăng độ dai va đập cho thép. Đóng vai trò quan trọng trong enzyme quang hợp phân tách nước.',
    applications: ['Sản xuất thép đường ray & máy nghiền đá', 'Pin kiềm khô (MnO₂)', 'Pin xe điện NMC / LMO', 'Hợp kim nhôm chống ăn mòn'],
    compounds: ['MnO₂', 'KMnO₄', 'MnSO₄'],
    keyFact: 'Không có Mangan, hầu như không thể sản xuất thép thương mại chất lượng cao.'
  },
  {
    number: 26, symbol: 'Fe', nameVi: 'Sắt', nameEn: 'Iron', atomicMass: '55.845',
    category: 'transition-metal', period: 4, group: 8, xpos: 8, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 14, 2], electronConfig: '[Ar] 3d⁶ 4s²', electronegativity: 1.83,
    meltK: 1811, boilK: 3134, density: '7.874 g/cm³', discovered: 'Thời cổ đại',
    summary: 'Kim loại quan trọng nhất của nền văn minh nhân loại và là thành phần chính tạo nên lõi Trái Đất cùng từ trường bảo vệ hành tinh. Trong sinh học, Fe²⁺ trong hemoglobin giúp vận chuyển oxy.',
    applications: ['Thép xây dựng, cầu cống, máy móc', 'Nam châm & lõi biến thế', 'Xúc tác tổng hợp amoniac', 'Vận chuyển oxy trong máu'],
    compounds: ['Fe₂O₃', 'Fe₃O₄', 'FeSO₄', 'FeCl₃'],
    keyFact: 'Hạt nhân Fe-56 có năng lượng liên kết trên mỗi nucleon thuộc nhóm cao nhất, đánh dấu điểm cuối của phản ứng tổng hợp hạt nhân trong các ngôi sao lớn.'
  },
  {
    number: 27, symbol: 'Co', nameVi: 'Coban', nameEn: 'Cobalt', atomicMass: '58.933',
    category: 'transition-metal', period: 4, group: 9, xpos: 9, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 15, 2], electronConfig: '[Ar] 3d⁷ 4s²', electronegativity: 1.88,
    meltK: 1768, boilK: 3200, density: '8.90 g/cm³', discovered: 'Georg Brandt (1735)',
    summary: 'Kim loại sắt từ cứng, chịu nhiệt độ cao. Nổi tiếng với sắc tố xanh coban cổ điển cho gốm sứ và vai trò ổn định điện cực dương trong pin Lithium-ion.',
    applications: ['Cực dương pin Li-ion (NMC, LCO)', 'Siêu hợp kim tua-bin phản lực', 'Sắc tố xanh coban', 'Vitamin B12 & đồng vị Co-60 xạ trị'],
    compounds: ['CoCl₂', 'CoO', 'LiCoO₂'],
    keyFact: 'Coban là nguyên tử trung tâm duy nhất chứa kim loại của Vitamin B12 (cobalamin).'
  },
  {
    number: 28, symbol: 'Ni', nameVi: 'Niken', nameEn: 'Nickel', atomicMass: '58.693',
    category: 'transition-metal', period: 4, group: 10, xpos: 10, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 16, 2], electronConfig: '[Ar] 3d⁸ 4s²', electronegativity: 1.91,
    meltK: 1728, boilK: 3003, density: '8.908 g/cm³', discovered: 'Axel Fredrik Cronstedt (1751)',
    summary: 'Kim loại màu trắng bạc ánh vàng nhẹ, chống oxy hóa tốt và có từ tính. Cùng với sắt tạo nên lõi trong của Trái Đất và nhiều thiên thạch sắt.',
    applications: ['Thép không gỉ & hợp kim Inconel', 'Pin xe điện mật độ năng lượng cao', 'Mạ niken chống ăn mòn', 'Xúc tác hydro hóa dầu'],
    compounds: ['NiO', 'NiSO₄', 'Ni(CO)₄'],
    keyFact: 'Lõi trong của Trái Đất cấu tạo chủ yếu từ hợp kim Sắt–Niken ở nhiệt độ tương đương bề mặt Mặt Trời.'
  },
  {
    number: 29, symbol: 'Cu', nameVi: 'Đồng', nameEn: 'Copper', atomicMass: '63.546',
    category: 'transition-metal', period: 4, group: 11, xpos: 11, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 18, 1], electronConfig: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.90,
    meltK: 1357.77, boilK: 2835, density: '8.96 g/cm³', discovered: 'Thời tiền sử',
    summary: 'Một trong hai kim loại có màu tự nhiên (đỏ cam, cùng với vàng). Dẫn điện và dẫn nhiệt chỉ đứng sau bạc, đóng vai trò mạch máu cho toàn bộ hạ tầng điện toàn cầu.',
    applications: ['Dây dẫn điện & cuộn dây động cơ', 'Ống dẫn nhiệt & tản nhiệt', 'Hợp kim đồng thau (Cu-Zn) & đồng thanh (Cu-Sn)', 'Bề mặt kháng khuẩn'],
    compounds: ['CuSO₄', 'CuO', 'Cu₂O'],
    keyFact: 'Tượng Nữ thần Tự do được phủ khoảng 80 tấn đồng, lớp màu xanh lục bảo bên ngoài là lớp gỉ đồng cacbonat tự nhiên bảo vệ lõi.'
  },
  {
    number: 30, symbol: 'Zn', nameVi: 'Kẽm', nameEn: 'Zinc', atomicMass: '65.38',
    category: 'transition-metal', period: 4, group: 12, xpos: 12, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 18, 2], electronConfig: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65,
    meltK: 692.68, boilK: 1180, density: '7.14 g/cm³', discovered: 'Thời cổ đại (luyện kim ở Ấn Độ)',
    summary: 'Kim loại màu trắng xanh, rất hiệu quả trong việc bảo vệ thép khỏi gỉ sét bằng phương pháp mạ kẽm hy sinh. Là vi chất thiết yếu cho hơn 300 enzyme trong cơ thể.',
    applications: ['Mạ kẽm chống gỉ cho thép xây dựng', 'Đồng thau (Brass)', 'Pin kẽm-cacbon & pin kiềm', 'Kem chống nắng (ZnO) & vi chất dinh dưỡng'],
    compounds: ['ZnO', 'ZnSO₄', 'ZnCl₂'],
    keyFact: 'Lớp mạ kẽm bảo vệ thép ngay cả khi bị trầy xước nhờ cơ chế điện hóa hy sinh (anot hy sinh).'
  },
  {
    number: 31, symbol: 'Ga', nameVi: 'Gali', nameEn: 'Gallium', atomicMass: '69.723',
    category: 'post-transition', period: 4, group: 13, xpos: 13, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 18, 3], electronConfig: '[Ar] 3d¹⁰ 4s² 4p¹', electronegativity: 1.81,
    meltK: 302.91, boilK: 2673, density: '5.91 g/cm³', discovered: 'Lecoq de Boisbaudran (1875)',
    summary: 'Kim loại có điểm nóng chảy cực thấp (29.76°C), có thể tan chảy ngay trên lòng bàn tay người. Hợp chất GaAs và GaN là trụ cột của đèn LED và bán dẫn cao tần.',
    applications: ['Đèn LED xanh & trắng (GaN)', 'Sạc nhanh GaN & chip cao tần 5G', 'Pin mặt trời vệ tinh (GaAs)', 'Nhiệt kế không độc thay thủy ngân'],
    compounds: ['GaAs', 'GaN', 'Ga₂O₃'],
    keyFact: 'Giống như nước, Gali giãn nở thể tích khoảng 3.1% khi đông đặc.'
  },
  {
    number: 32, symbol: 'Ge', nameVi: 'Gemani', nameEn: 'Germanium', atomicMass: '72.630',
    category: 'metalloid', period: 4, group: 14, xpos: 14, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 18, 4], electronConfig: '[Ar] 3d¹⁰ 4s² 4p²', electronegativity: 2.01,
    meltK: 1211.4, boilK: 3106, density: '5.323 g/cm³', discovered: 'Clemens Winkler (1886)',
    summary: 'Á kim bán dẫn màu trắng xám. Transistor đầu tiên trên thế giới năm 1947 được chế tạo từ Gemani trước khi Silic chiếm ưu thế.',
    applications: ['Cáp quang truyền dữ liệu', 'Thấu kính camera hồng ngoại & nhìn đêm', 'Pin mặt trời hiệu suất cao', 'Chất xúc tác trùng hợp PET'],
    compounds: ['GeO₂', 'GeCl₄', 'SiGe'],
    keyFact: 'Thủy tinh chứa GeO₂ có chiết suất cao giúp ánh sáng phản xạ toàn phần bên trong sợi cáp quang.'
  },
  {
    number: 33, symbol: 'As', nameVi: 'Asen', nameEn: 'Arsenic', atomicMass: '74.922',
    category: 'metalloid', period: 4, group: 15, xpos: 15, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 18, 5], electronConfig: '[Ar] 3d¹⁰ 4s² 4p³', electronegativity: 2.18,
    meltK: 1090, boilK: 887, density: '5.727 g/cm³', discovered: 'Albertus Magnus (~1250)',
    summary: 'Á kim nổi tiếng vì độc tính của các hợp chất oxit (thạch tín), nhưng ở dạng tinh thể hợp chất với Gali (GaAs) lại là vật liệu bán dẫn tốc độ siêu cao.',
    applications: ['Bán dẫn GaAs cho radar & điện thoại', 'Chất pha tạp bán dẫn loại n', 'Hợp kim chì trong ắc quy', 'Thuốc điều trị một số bệnh bạch cầu (As₂O₃)'],
    compounds: ['As₂O₃', 'GaAs', 'AsH₃'],
    keyFact: 'Ở áp suất khí quyển, Asen không nóng chảy mà thăng hoa trực tiếp từ rắn sang khí ở 615°C.'
  },
  {
    number: 34, symbol: 'Se', nameVi: 'Selen', nameEn: 'Selenium', atomicMass: '78.971',
    category: 'nonmetal', period: 4, group: 16, xpos: 16, ypos: 4, phase: 'Rắn',
    shells: [2, 8, 18, 6], electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁴', electronegativity: 2.55,
    meltK: 494, boilK: 958, density: '4.81 g/cm³', discovered: 'Jöns Jacob Berzelius (1817)',
    summary: 'Phi kim có tính quang dẫn đặc biệt: độ dẫn điện tăng mạnh khi có ánh sáng chiếu vào. Là vi chất chống oxy hóa quan trọng cho tuyến giáp.',
    applications: ['Máy photocopy & cảm biến quang', 'Pin mặt trời màng mỏng CIGS', 'Khử màu xanh cho thủy tinh', 'Dầu gội trị gàu (SeS₂)'],
    compounds: ['SeO₂', 'H₂Se', 'SeS₂'],
    keyFact: 'Tên "Selenium" được đặt theo nữ thần Mặt Trăng Selene trong thần thoại Hy Lạp.'
  },
  {
    number: 35, symbol: 'Br', nameVi: 'Brom', nameEn: 'Bromine', atomicMass: '79.904',
    category: 'halogen', period: 4, group: 17, xpos: 17, ypos: 4, phase: 'Lỏng',
    shells: [2, 8, 18, 7], electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁵', electronegativity: 2.96,
    meltK: 265.8, boilK: 332.0, density: '3.1028 g/cm³', discovered: 'Antoine Jérôme Balard (1826)',
    summary: 'Phi kim duy nhất tồn tại ở trạng thái lỏng ở nhiệt độ phòng. Là chất lỏng màu nâu đỏ đậm, dễ bay hơi và có mùi hắc.',
    applications: ['Chất chống cháy trong nhựa & điện tử', 'Dung dịch khoan dầu khí mật độ cao', 'Tổng hợp dược phẩm & thuốc nhuộm', 'Nhiếp ảnh phim bạc bromide (AgBr)'],
    compounds: ['HBr', 'NaBr', 'AgBr', 'KBr'],
    keyFact: 'Trong toàn bộ bảng tuần hoàn ở 25°C, chỉ có Brom (phi kim) và Thủy ngân (kim loại) là chất lỏng.'
  },
  {
    number: 36, symbol: 'Kr', nameVi: 'Krypton', nameEn: 'Krypton', atomicMass: '83.798',
    category: 'noble-gas', period: 4, group: 18, xpos: 18, ypos: 4, phase: 'Khí',
    shells: [2, 8, 18, 8], electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁶', electronegativity: 3.00,
    meltK: 115.78, boilK: 119.93, density: '3.749 g/L', discovered: 'William Ramsay & Morris Travers (1898)',
    summary: 'Khí hiếm nặng, phát sáng trắng rực rỡ trong đèn phóng điện cao tốc. Có thể tạo hợp chất với Flo như KrF₂ ở điều kiện đặc biệt.',
    applications: ['Đèn flash chụp ảnh tốc độ cao', 'Động cơ đẩy ion cho vệ tinh Starlink', 'Kính cách nhiệt hiệu suất cao', 'Laser excimer KrF'],
    compounds: ['KrF₂'],
    keyFact: 'Từ 1960 đến 1983, định nghĩa chính thức của 1 mét dựa trên bước sóng ánh sáng phát ra từ đồng vị Kr-86.'
  },
  {
    number: 37, symbol: 'Rb', nameVi: 'Rubidi', nameEn: 'Rubidium', atomicMass: '85.468',
    category: 'alkali-metal', period: 5, group: 1, xpos: 1, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 8, 1], electronConfig: '[Kr] 5s¹', electronegativity: 0.82,
    meltK: 312.45, boilK: 961, density: '1.532 g/cm³', discovered: 'Robert Bunsen & Gustav Kirchhoff (1861)',
    summary: 'Kim loại kiềm rất mềm và phản ứng dữ dội, tự bốc cháy trong không khí và phát nổ nhẹ khi chạm nước. Có điểm nóng chảy chỉ 39.3°C.',
    applications: ['Đồng hồ nguyên tử Rubidi trong GPS & viễn thông', 'Tế bào quang điện', 'Nghiên cứu ngưng tụ Bose-Einstein', 'Pháo hoa màu tím'],
    compounds: ['RbCl', 'Rb₂CO₃'],
    keyFact: 'Đồng hồ nguyên tử Rubidi nhỏ gọn hơn đồng hồ Xesi nên thường được lắp đặt trên vệ tinh định vị.'
  },
  {
    number: 38, symbol: 'Sr', nameVi: 'Stronti', nameEn: 'Strontium', atomicMass: '87.62',
    category: 'alkaline-earth', period: 5, group: 2, xpos: 2, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 8, 2], electronConfig: '[Kr] 5s²', electronegativity: 0.95,
    meltK: 1050, boilK: 1650, density: '2.64 g/cm³', discovered: 'Adair Crawford (1790)',
    summary: 'Kim loại kiềm thổ mềm hơn canxi, tạo ngọn lửa màu đỏ thắm rực rỡ khi đốt cháy. Có tính chất hóa học gần giống canxi.',
    applications: ['Pháo hoa & pháo hiệu màu đỏ thắm', 'Kính màn hình CRT chắn tia X (trước đây)', 'Nam châm ferrite gốm', 'Đồng hồ mạng quang học siêu chính xác'],
    compounds: ['Sr(NO₃)₂', 'SrCO₃', 'SrTiO₃'],
    keyFact: 'Đồng hồ nguyên tử quang học dùng Stronti chính xác đến mức chỉ sai lệch 1 giây sau hơn 15 tỷ năm.'
  },
  {
    number: 39, symbol: 'Y', nameVi: 'Ytri', nameEn: 'Yttrium', atomicMass: '88.906',
    category: 'transition-metal', period: 5, group: 3, xpos: 3, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 9, 2], electronConfig: '[Kr] 4d¹ 5s²', electronegativity: 1.22,
    meltK: 1799, boilK: 3203, density: '4.472 g/cm³', discovered: 'Johan Gadolin (1794)',
    summary: 'Kim loại chuyển tiếp thường được xếp chung nhóm đất hiếm. Là thành phần cốt lõi trong tinh thể laser YAG và vật liệu siêu dẫn nhiệt độ cao YBCO.',
    applications: ['Laser Nd:YAG trong y tế & cắt kim loại', 'Vật liệu siêu dẫn YBCO (-180°C)', 'Phốt pho đèn LED trắng', 'Gốm zirconia ổn định (YSZ) làm răng sứ'],
    compounds: ['Y₂O₃', 'YBa₂Cu₃O₇ (YBCO)', 'Y₃Al₅O₁₂ (YAG)'],
    keyFact: 'Thị trấn nhỏ Ytterby ở Thụy Điển là nguồn gốc tên gọi của tận 4 nguyên tố: Ytri, Ytterbi, Terbi và Erbi.'
  },
  {
    number: 40, symbol: 'Zr', nameVi: 'Ziconi', nameEn: 'Zirconium', atomicMass: '91.224',
    category: 'transition-metal', period: 5, group: 4, xpos: 4, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 10, 2], electronConfig: '[Kr] 4d² 5s²', electronegativity: 1.33,
    meltK: 2128, boilK: 4650, density: '6.52 g/cm³', discovered: 'Martin Heinrich Klaproth (1789)',
    summary: 'Kim loại màu trắng xám có khả năng chống ăn mòn axit và kiềm cực tốt, đồng thời hầu như không hấp thụ neutron nhiệt.',
    applications: ['Vỏ thanh nhiên liệu lò phản ứng hạt nhân', 'Răng sứ Zirconia & dao gốm', 'Đá Cubic Zirconia (giả kim cương)', 'Vật liệu chịu lửa lò luyện kim'],
    compounds: ['ZrO₂', 'ZrSiO₄ (Zircon)'],
    keyFact: 'Các tinh thể Zircon cổ nhất được tìm thấy tại Úc có niên đại lên tới 4.4 tỷ năm — gần bằng tuổi Trái Đất.'
  },
  {
    number: 41, symbol: 'Nb', nameVi: 'Niobi', nameEn: 'Niobium', atomicMass: '92.906',
    category: 'transition-metal', period: 5, group: 5, xpos: 5, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 12, 1], electronConfig: '[Kr] 4d⁴ 5s¹', electronegativity: 1.6,
    meltK: 2750, boilK: 5017, density: '8.57 g/cm³', discovered: 'Charles Hatchett (1801)',
    summary: 'Kim loại chuyển tiếp dẻo, chịu nhiệt cao và trở thành chất siêu dẫn ở nhiệt độ thấp. Chỉ cần 0.1% Niobi đã tăng đáng kể độ bền cho thép.',
    applications: ['Nam châm siêu dẫn máy MRI & máy gia tốc LHC', 'Thép hợp kim đường ống dẫn dầu & cầu', 'Động cơ tên lửa đẩy Apollo', 'Trang sức không gây dị ứng'],
    compounds: ['Nb₂O₅', 'NbTi', 'Nb₃Sn'],
    keyFact: 'Hơn 1.200 tấn hợp kim Niobi-Titan siêu dẫn được sử dụng trong máy gia tốc hạt lớn LHC tại CERN.'
  },
  {
    number: 42, symbol: 'Mo', nameVi: 'Molipden', nameEn: 'Molybdenum', atomicMass: '95.95',
    category: 'transition-metal', period: 5, group: 6, xpos: 6, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 13, 1], electronConfig: '[Kr] 4d⁵ 5s¹', electronegativity: 2.16,
    meltK: 2896, boilK: 4912, density: '10.28 g/cm³', discovered: 'Carl Wilhelm Scheele (1778)',
    summary: 'Kim loại có điểm nóng chảy đứng thứ 6 trong các nguyên tố, giữ được độ cứng vững ở nhiệt độ cực cao. Là vi chất không thể thiếu trong enzyme cố định đạm.',
    applications: ['Thép hợp kim siêu bền & chịu nhiệt', 'Chất bôi trơn rắn MoS₂ chịu áp suất cao', 'Chất xúc tác lọc dầu khử lưu huỳnh', 'Vật liệu bán dẫn 2D MoS₂'],
    compounds: ['MoS₂', 'MoO₃', 'Na₂MoO₄'],
    keyFact: 'Vi khuẩn cố định đạm ở rễ cây họ Đậu cần Molipden để biến khí N₂ trong không khí thành phân đạm.'
  },
  {
    number: 43, symbol: 'Tc', nameVi: 'Tecneti', nameEn: 'Technetium', atomicMass: '(98)',
    category: 'transition-metal', period: 5, group: 7, xpos: 7, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 13, 2], electronConfig: '[Kr] 4d⁵ 5s²', electronegativity: 1.9,
    meltK: 2430, boilK: 4538, density: '11 g/cm³', discovered: 'Carlo Perrier & Emilio Segrè (1937)',
    summary: 'Nguyên tố nhẹ nhất không có bất kỳ đồng vị bền nào; mọi đồng vị của nó đều phóng xạ. Là nguyên tố nhân tạo đầu tiên được con người tổng hợp.',
    applications: ['Chẩn đoán hình ảnh y học hạt nhân (Tc-99m)', 'Chất ức chế ăn mòn thép (ion pertechnetate)'],
    compounds: ['TcO₄⁻', 'Tc₂O₇'],
    keyFact: 'Đồng vị Tc-99m với chu kỳ bán rã 6 giờ được sử dụng trong hơn 30 triệu ca chụp xạ hình y khoa mỗi năm.'
  },
  {
    number: 44, symbol: 'Ru', nameVi: 'Ruteni', nameEn: 'Ruthenium', atomicMass: '101.07',
    category: 'transition-metal', period: 5, group: 8, xpos: 8, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 15, 1], electronConfig: '[Kr] 4d⁷ 5s¹', electronegativity: 2.2,
    meltK: 2607, boilK: 4423, density: '12.45 g/cm³', discovered: 'Karl Ernst Claus (1844)',
    summary: 'Kim loại nhóm bạch kim hiếm, cứng và chống ăn mòn cực cao. Giúp tăng độ cứng cho bạch kim và paladi, đồng thời là chất xúc tác hóa học xuất sắc.',
    applications: ['Lớp phủ đĩa cứng tăng mật độ lưu trữ', 'Xúc tác tổng hợp hữu cơ (xúc tác Grubbs)', 'Điện trở chip chính xác', 'Hợp kim đầu ngòi bút máy cao cấp'],
    compounds: ['RuO₄', 'RuCl₃'],
    keyFact: 'Chất xúc tác chứa Ruteni của Robert Grubbs đã giành giải Nobel Hóa học năm 2005.'
  },
  {
    number: 45, symbol: 'Rh', nameVi: 'Rodi', nameEn: 'Rhodium', atomicMass: '102.91',
    category: 'transition-metal', period: 5, group: 9, xpos: 9, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 16, 1], electronConfig: '[Kr] 4d⁸ 5s¹', electronegativity: 2.28,
    meltK: 2237, boilK: 3968, density: '12.41 g/cm³', discovered: 'William Hyde Wollaston (1803)',
    summary: 'Một trong những kim loại quý hiếm và đắt đỏ nhất thế giới, có độ phản chiếu ánh sáng cao và hoàn toàn không bị xỉn màu.',
    applications: ['Bộ chuyển đổi xúc tác khí thải ô tô (khử NOx)', 'Mạ trang sức vàng trắng', 'Gương phản xạ quang học chính xác', 'Xúc tác công nghiệp hóa chất'],
    compounds: ['RhCl₃', 'Rh₂O₃'],
    keyFact: 'Có những giai đoạn giá Rodi cao gấp 5–10 lần giá vàng do nguồn cung cực kỳ hạn chế.'
  },
  {
    number: 46, symbol: 'Pd', nameVi: 'Paladi', nameEn: 'Palladium', atomicMass: '106.42',
    category: 'transition-metal', period: 5, group: 10, xpos: 10, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18], electronConfig: '[Kr] 4d¹⁰', electronegativity: 2.20,
    meltK: 1828.05, boilK: 3236, density: '12.023 g/cm³', discovered: 'William Hyde Wollaston (1803)',
    summary: 'Kim loại nhóm bạch kim có khả năng đặc biệt là hấp thụ khí hydro gấp 900 lần thể tích của chính nó ở nhiệt độ phòng.',
    applications: ['Bộ chuyển đổi xúc tác ô tô', 'Tụ điện gốm nhiều lớp (MLCC)', 'Màng lọc tinh chế khí hydro', 'Trang sức vàng trắng & nha khoa'],
    compounds: ['PdCl₂', 'PdO'],
    keyFact: 'Paladi là nguyên tố duy nhất ở chu kỳ 5 có lớp vỏ ngoài 4d¹⁰ đầy đủ mà không có electron nào ở lớp 5s.'
  },
  {
    number: 47, symbol: 'Ag', nameVi: 'Bạc', nameEn: 'Silver', atomicMass: '107.87',
    category: 'transition-metal', period: 5, group: 11, xpos: 11, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 1], electronConfig: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93,
    meltK: 1234.93, boilK: 2435, density: '10.49 g/cm³', discovered: 'Thời tiền sử',
    summary: 'Kim loại dẫn điện, dẫn nhiệt và phản xạ ánh sáng tốt nhất trong tất cả các nguyên tố. Có đặc tính kháng khuẩn tự nhiên mạnh mẽ.',
    applications: ['Tiếp điểm điện & mạch in pin mặt trời', 'Trang sức, tiền xu & gương quang học', 'Vật liệu kháng khuẩn y tế (nano bạc)', 'Nhiếp ảnh truyền thống'],
    compounds: ['AgNO₃', 'AgCl', 'AgBr', 'Ag₂S'],
    keyFact: 'Vết xỉn đen trên đồ bạc là bạc sunfua (Ag₂S) hình thành khi bạc phản ứng với vết khí H₂S trong không khí.'
  },
  {
    number: 48, symbol: 'Cd', nameVi: 'Cadimi', nameEn: 'Cadmium', atomicMass: '112.41',
    category: 'transition-metal', period: 5, group: 12, xpos: 12, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 2], electronConfig: '[Kr] 4d¹⁰ 5s²', electronegativity: 1.69,
    meltK: 594.22, boilK: 1040, density: '8.65 g/cm³', discovered: 'Karl Samuel Leberecht Hermann & Friedrich Stromeyer (1817)',
    summary: 'Kim loại mềm màu trắng xanh, độc hại nhưng có khả năng hấp thụ neutron rất tốt và tạo các chấm lượng tử phát quang sắc nét.',
    applications: ['Pin sạc Ni-Cd (đang dần thay thế)', 'Pin mặt trời CdTe', 'Chấm lượng tử màn hình QLED (CdSe)', 'Thanh điều khiển lò phản ứng hạt nhân'],
    compounds: ['CdS', 'CdSe', 'CdTe', 'CdO'],
    keyFact: 'Sắc tố vàng Cadimi (CdS) từng được danh họa Vincent van Gogh sử dụng nhiều trong các bức tranh nổi tiếng.'
  },
  {
    number: 49, symbol: 'In', nameVi: 'Indi', nameEn: 'Indium', atomicMass: '114.82',
    category: 'post-transition', period: 5, group: 13, xpos: 13, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 3], electronConfig: '[Kr] 4d¹⁰ 5s² 5p¹', electronegativity: 1.78,
    meltK: 429.75, boilK: 2345, density: '7.31 g/cm³', discovered: 'Ferdinand Reich & Hieronymous Theodor Richter (1863)',
    summary: 'Kim loại cực kỳ mềm (có thể cắn hoặc vạch bằng móng tay), phát ra tiếng "kêu cót két" đặc trưng khi uốn cong. Oxit ITO của nó vừa trong suốt vừa dẫn điện.',
    applications: ['Màn hình cảm ứng điện thoại & TV (ITO)', 'Chất hàn nhiệt độ thấp không chì', 'Đèn LED xanh lam & tím (InGaN)', 'Lớp phủ gương chống mờ'],
    compounds: ['ITO (In₂O₃·SnO₂)', 'InGaN', 'InP'],
    keyFact: 'Hầu như mọi màn hình cảm ứng điện thoại thông minh đều có một lớp màng mỏng Indium Tin Oxide (ITO).'
  },
  {
    number: 50, symbol: 'Sn', nameVi: 'Thiếc', nameEn: 'Tin', atomicMass: '118.71',
    category: 'post-transition', period: 5, group: 14, xpos: 14, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 4], electronConfig: '[Kr] 4d¹⁰ 5s² 5p²', electronegativity: 1.96,
    meltK: 505.08, boilK: 2875, density: '7.365 g/cm³', discovered: 'Thời cổ đại',
    summary: 'Kim loại dẻo màu trắng bạc, chống ăn mòn tốt và không độc. Việc pha thiếc vào đồng đã khai sinh ra Thời đại Đồ đồng trong lịch sử nhân loại.',
    applications: ['Thiếc hàn mạch điện tử (không chì)', 'Tráng hộp đựng thực phẩm (sắt tây)', 'Hợp kim đồng thanh (Bronze)', 'Sản xuất kính nổi (float glass)'],
    compounds: ['SnO₂', 'SnCl₂', 'SnF₂'],
    keyFact: 'Dưới 13°C, thiếc trắng kim loại có thể tự biến đổi chậm thành dạng bột xám giòn gọi là "bệnh dịch thiếc".'
  },
  {
    number: 51, symbol: 'Sb', nameVi: 'Antimon', nameEn: 'Antimony', atomicMass: '121.76',
    category: 'metalloid', period: 5, group: 15, xpos: 15, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 5], electronConfig: '[Kr] 4d¹⁰ 5s² 5p³', electronegativity: 2.05,
    meltK: 903.78, boilK: 1908, density: '6.697 g/cm³', discovered: 'Thời cổ đại',
    summary: 'Á kim sáng bóng nhưng giòn. Khi kết hợp với chì sẽ làm tăng độ cứng vượt trội, còn oxit của nó là chất chống cháy công nghiệp phổ biến.',
    applications: ['Chất chống cháy Sb₂O₃ cho nhựa & vải', 'Bản cực ắc quy chì-axit', 'Chất pha tạp bán dẫn', 'Hợp kim chữ in & ổ trục'],
    compounds: ['Sb₂O₃', 'Sb₂S₃', 'InSb'],
    keyFact: 'Ký hiệu Sb bắt nguồn từ "Stibium" — tên khoáng vật cổ đại từng được phụ nữ Ai Cập dùng làm phấn kẻ mắt.'
  },
  {
    number: 52, symbol: 'Te', nameVi: 'Telu', nameEn: 'Tellurium', atomicMass: '127.60',
    category: 'metalloid', period: 5, group: 16, xpos: 16, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 6], electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁴', electronegativity: 2.1,
    meltK: 722.66, boilK: 1261, density: '6.24 g/cm³', discovered: 'Franz-Joseph Müller von Reichenstein (1782)',
    summary: 'Á kim hiếm có ánh kim bạc, tính bán dẫn tốt. Được đặt tên theo hành tinh Trái Đất (Tellus) nhưng lại cực kỳ hiếm trong vỏ Trái Đất.',
    applications: ['Tấm pin mặt trời màng mỏng CdTe', 'Vật liệu nhiệt điện (Bi₂Te₃)', 'Đĩa quang ghi lại được (CD-RW/DVD-RW)', 'Cải thiện tính gia công của thép & đồng'],
    compounds: ['CdTe', 'Bi₂Te₃', 'TeO₂'],
    keyFact: 'Tiếp xúc với Telu có thể khiến hơi thở của người có mùi tỏi đặc trưng kéo dài nhiều tuần.'
  },
  {
    number: 53, symbol: 'I', nameVi: 'Iot', nameEn: 'Iodine', atomicMass: '126.90',
    category: 'halogen', period: 5, group: 17, xpos: 17, ypos: 5, phase: 'Rắn',
    shells: [2, 8, 18, 18, 7], electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁵', electronegativity: 2.66,
    meltK: 386.85, boilK: 457.4, density: '4.933 g/cm³', discovered: 'Bernard Courtois (1811)',
    summary: 'Halogen nặng nhất ổn định, là chất rắn tinh thể màu tím đen có ánh kim, dễ thăng hoa thành hơi màu tím tuyệt đẹp. Thiết yếu cho hormone tuyến giáp.',
    applications: ['Muối iot phòng bệnh bướu cổ', 'Dung dịch sát trùng Povidone-Iodine', 'Lớp phân cực màn hình LCD', 'Xúc tác sản xuất axit axetic'],
    compounds: ['KI', 'NaI', 'I₂', 'AgI'],
    keyFact: 'Iot tạo phức màu xanh tím đậm đặc trưng khi tiếp xúc với tinh bột — phản ứng nhận biết kinh điển.'
  },
  {
    number: 54, symbol: 'Xe', nameVi: 'Xenon', nameEn: 'Xenon', atomicMass: '131.29',
    category: 'noble-gas', period: 5, group: 18, xpos: 18, ypos: 5, phase: 'Khí',
    shells: [2, 8, 18, 18, 8], electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁶', electronegativity: 2.60,
    meltK: 161.4, boilK: 165.05, density: '5.894 g/L', discovered: 'William Ramsay & Morris Travers (1898)',
    summary: 'Khí hiếm nặng phát ra ánh sáng xanh trắng cực mạnh khi phóng điện. Là khí hiếm đầu tiên được chứng minh có thể tạo hợp chất hóa học bền (XePtF₆ năm 1962).',
    applications: ['Động cơ đẩy ion tàu vũ trụ (NASA Dawn)', 'Đèn pha ô tô & đèn chiếu rạp phim', 'Thuốc gây mê y tế', 'Máy dò vật chất tối lỏng'],
    compounds: ['XeF₂', 'XeF₄', 'XeF₆', 'XeO₃'],
    keyFact: 'Thí nghiệm tạo hợp chất Xenon năm 1962 của Neil Bartlett đã viết lại sách giáo khoa hóa học về tính "trơ" của khí hiếm.'
  },
  {
    number: 55, symbol: 'Cs', nameVi: 'Xesi', nameEn: 'Cesium', atomicMass: '132.91',
    category: 'alkali-metal', period: 6, group: 1, xpos: 1, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 18, 8, 1], electronConfig: '[Xe] 6s¹', electronegativity: 0.79,
    meltK: 301.7, boilK: 944, density: '1.93 g/cm³', discovered: 'Robert Bunsen & Gustav Kirchhoff (1860)',
    summary: 'Kim loại kiềm có độ âm điện thấp nhất và hoạt động hóa học mạnh nhất trong các nguyên tố bền. Màu vàng nhạt và tan chảy ở 28.5°C.',
    applications: ['Đồng hồ nguyên tử Xesi chuẩn thời gian quốc tế', 'Dung dịch khoan dầu khí (CsCOOH)', 'Tế bào quang điện hồng ngoại', 'Động cơ đẩy ion'],
    compounds: ['CsCl', 'CsOH', 'Cs₂CO₃'],
    keyFact: '1 giây trong hệ đo lường quốc tế SI được định nghĩa bằng chính xác 9.192.631.770 chu kỳ bức xạ của nguyên tử Cs-133.'
  },
  {
    number: 56, symbol: 'Ba', nameVi: 'Bari', nameEn: 'Barium', atomicMass: '137.33',
    category: 'alkaline-earth', period: 6, group: 2, xpos: 2, ypos: 6, phase: 'Rắn',
    shells: [2, 8, 18, 18, 8, 2], electronConfig: '[Xe] 6s²', electronegativity: 0.89,
    meltK: 1000, boilK: 2118, density: '3.51 g/cm³', discovered: 'Carl Wilhelm Scheele (1772)',
    summary: 'Kim loại kiềm thổ nặng, dễ bị oxy hóa trong không khí. Trong khi các muối tan của Bari rất độc, Bari sunfat (BaSO₄) hoàn toàn không tan và rất an toàn để chụp X-quang.',
    applications: ['Thuốc cản quang chụp X-quang tiêu hóa (BaSO₄)', 'Pháo hoa màu xanh lục', 'Dung dịch khoan dầu khí nặng', 'Vật liệu siêu dẫn & gốm BaTiO₃'],
    compounds: ['BaSO₄', 'BaCO₃', 'BaTiO₃'],
    keyFact: 'Bari titanat (BaTiO₃) là vật liệu áp điện và tụ điện gốm quan trọng bậc nhất trong điện tử.'
  },
  {
    number: 57, symbol: 'La', nameVi: 'Lantan', nameEn: 'Lanthanum', atomicMass: '138.91',
    category: 'lanthanide', period: 6, group: 3, xpos: 3, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 18, 9, 2], electronConfig: '[Xe] 5d¹ 6s²', electronegativity: 1.1,
    meltK: 1193, boilK: 3737, density: '6.162 g/cm³', discovered: 'Carl Gustaf Mosander (1839)',
    summary: 'Nguyên tố mở đầu cho họ Lantan (đất hiếm). Giúp tăng chiết suất cho thủy tinh quang học và là thành phần chính trong pin xe hybrid NiMH.',
    applications: ['Thấu kính máy ảnh & kính thiên văn cao cấp', 'Cực âm pin xe hybrid (Toyota Prius)', 'Xúc tác cracking dầu mỏ', 'Đá lửa bật lửa (hợp kim mischmetal)'],
    compounds: ['La₂O₃', 'LaCl₃', 'LaNi₅'],
    keyFact: 'Mỗi chiếc xe hybrid sử dụng pin NiMH có thể chứa tới 10–15 kg Lantan.'
  },
  {
    number: 58, symbol: 'Ce', nameVi: 'Xeri', nameEn: 'Cerium', atomicMass: '140.12',
    category: 'lanthanide', period: 6, group: null, xpos: 4, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 19, 9, 2], electronConfig: '[Xe] 4f¹ 5d¹ 6s²', electronegativity: 1.12,
    meltK: 1068, boilK: 3716, density: '6.770 g/cm³', discovered: 'Martin Heinrich Klaproth & Jöns Jacob Berzelius (1803)',
    summary: 'Nguyên tố đất hiếm phổ biến nhất, thậm chí phổ biến hơn cả đồng trong vỏ Trái Đất. Dễ phát tia lửa khi cọ xát nên được dùng làm đá lửa.',
    applications: ['Bột đánh bóng thủy tinh & màn hình (CeO₂)', 'Đá lửa bật lửa (ferrocerium)', 'Bộ chuyển đổi xúc tác ô tô', 'Chất phụ gia kính chắn tia UV'],
    compounds: ['CeO₂', 'CeCl₃', 'Ce(NO₃)₃'],
    keyFact: 'Tên Xeri được đặt theo tiểu hành tinh Ceres, mới được phát hiện 2 năm trước khi nguyên tố này ra đời.'
  },
  {
    number: 59, symbol: 'Pr', nameVi: 'Praseodimi', nameEn: 'Praseodymium', atomicMass: '140.91',
    category: 'lanthanide', period: 6, group: null, xpos: 5, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 21, 8, 2], electronConfig: '[Xe] 4f³ 6s²', electronegativity: 1.13,
    meltK: 1208, boilK: 3403, density: '6.77 g/cm³', discovered: 'Carl Auer von Welsbach (1885)',
    summary: 'Kim loại đất hiếm tạo ra các muối màu xanh lục tươi và thủy tinh màu vàng lục lọc tia cực tím cực tốt.',
    applications: ['Kính bảo hộ thợ hàn & thợ thổi thủy tinh', 'Nam châm vĩnh cửu hợp kim Pr-Nd', 'Hợp kim magie động cơ máy bay', 'Sắc tố gốm sứ màu vàng'],
    compounds: ['Pr₆O₁₁', 'PrCl₃'],
    keyFact: 'Tên gọi có nghĩa là "cặp song sinh xanh lục" vì nó được tách ra từ hỗn hợp didymium cùng với Neodimi.'
  },
  {
    number: 60, symbol: 'Nd', nameVi: 'Neodimi', nameEn: 'Neodymium', atomicMass: '144.24',
    category: 'lanthanide', period: 6, group: null, xpos: 6, ypos: 9, phase: 'Rắn',
    shells: [2, 8, 18, 22, 8, 2], electronConfig: '[Xe] 4f⁴ 6s²', electronegativity: 1.14,
    meltK: 1297, boilK: 3347, density: '7.01 g/cm³', discovered: 'Carl Auer von Welsbach (1885)',
    summary: 'Kim loại đất hiếm nổi tiếng nhất nhờ hợp chất Nd₂Fe₁₄B — loại nam châm vĩnh cửu mạnh nhất mà con người từng chế tạo.',
    applications: ['Nam châm siêu mạnh cho động cơ xe điện & tua-bin gió', 'Loa, tai nghe & ổ cứng HDD', 'Tinh thể laser Nd:YAG', 'Kính lọc ánh sáng vàng'],
    compounds: ['Nd₂Fe₁₄B', 'Nd₂O₃'],
    keyFact: 'Một viên nam châm Neodimi nhỏ bằng đồng xu có thể nâng được vật nặng hơn 10 kg.'
  }
];
