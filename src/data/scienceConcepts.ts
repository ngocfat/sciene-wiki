import type { ScienceConcept } from '../types/science';

export const SCIENCE_CONCEPTS: ScienceConcept[] = [
  // CHEMISTRY CONCEPTS
  {
    id: 'chem-periodic-trends',
    discipline: 'chemistry',
    eyebrow: 'HÓA HỌC · QUY LUẬT TUẦN HOÀN',
    eyebrowEn: 'CHEMISTRY · PERIODIC TRENDS',
    title: 'Xu hướng biến đổi trong Bảng tuần hoàn',
    titleEn: 'Periodic Trends Across the Table',
    summary:
      'Hiểu quy luật bán kính nguyên tử, năng lượng ion hóa và độ âm điện giúp dự đoán tính chất của 118 nguyên tố mà không cần học vẹt.',
    summaryEn:
      'Understanding atomic radius, ionization energy, and electronegativity lets you predict the behavior of all 118 elements without rote memorization.',
    formula: 'Trong 1 chu kỳ (trái → phải): R giảm, χ tăng, tính phi kim tăng',
    formulaEn: 'Across a period (left → right): Radius decreases, χ increases, nonmetallic character increases',
    keyPoints: [
      'Bán kính nguyên tử giảm dần từ trái sang phải do điện tích hạt nhân tăng hút lớp vỏ electron vào gần hơn.',
      'Từ trên xuống dưới trong 1 nhóm, số lớp electron tăng nên bán kính tăng, tính kim loại tăng.',
      'Độ âm điện (χ) đạt cực đại ở Flo (3.98) và cực tiểu ở Xesi/Franxi (~0.7–0.79).'
    ],
    keyPointsEn: [
      'Atomic radius decreases from left to right because higher nuclear charge pulls electron shells closer.',
      'Moving down a group adds new electron shells, increasing atomic radius and metallic character.',
      'Electronegativity (χ) peaks at Fluorine (3.98) and bottoms out at Cesium/Francium (~0.7–0.79).'
    ],
    deepDive:
      'Bảng tuần hoàn không chỉ là danh sách 118 ô chữ; vị trí (chu kỳ, nhóm) phản ánh trực tiếp cấu hình electron lớp ngoài cùng. Electron hóa trị quyết định cách nguyên tử nhường, nhận hay góp chung electron để đạt cấu hình bền vững của khí hiếm.',
    deepDiveEn:
      'The Periodic Table is not just a grid of 118 boxes; position (period and group) directly reflects outermost electron configuration. Valence electrons dictate how atoms lose, gain, or share electrons to reach noble-gas stability.',
    relatedTerms: ['Cấu hình electron', 'Độ âm điện Pauling', 'Quy tắc Octet'],
    relatedTermsEn: ['Electron configuration', 'Pauling electronegativity', 'Octet rule']
  },
  {
    id: 'chem-chemical-bonds',
    discipline: 'chemistry',
    eyebrow: 'HÓA HỌC · LIÊN KẾT HÓA HỌC',
    eyebrowEn: 'CHEMISTRY · CHEMICAL BONDING',
    title: 'Liên kết Ion, Cộng hóa trị & Kim loại',
    titleEn: 'Ionic, Covalent & Metallic Bonds',
    summary:
      'Cách các nguyên tử gắn kết với nhau để tạo nên phân tử nước, tinh thể muối ăn hay mạng tinh thể thép.',
    summaryEn:
      'How atoms link together to form water molecules, table salt crystals, and steel lattices.',
    formula: 'Δχ ≥ 1.7 → Liên kết Ion  |  Δχ < 1.7 → Cộng hóa trị',
    formulaEn: 'Δχ ≥ 1.7 → Ionic Bond  |  Δχ < 1.7 → Covalent Bond',
    keyPoints: [
      'Liên kết Ion: Chuyển hẳn electron từ kim loại sang phi kim (VD: Na⁺Cl⁻). Tạo tinh thể bền, nóng chảy cao.',
      'Liên kết Cộng hóa trị: Góp chung cặp electron giữa các phi kim (VD: H₂O, CO₂, N≡N).',
      'Liên kết Kim loại: "Biển electron" tự do bao quanh các ion dương kim loại, giải thích tính dẫn điện, dẫn nhiệt và tính dẻo.'
    ],
    keyPointsEn: [
      'Ionic Bond: Complete electron transfer from metal to nonmetal (e.g., Na⁺Cl⁻), forming rigid high-melting crystals.',
      'Covalent Bond: Sharing electron pairs between nonmetals (e.g., H₂O, CO₂, N≡N).',
      'Metallic Bond: A "sea of delocalized electrons" surrounding metal cations, explaining electrical/thermal conductivity and malleability.'
    ],
    deepDive:
      'Mọi phản ứng hóa học về bản chất đều là sự phá vỡ liên kết cũ và hình thành liên kết mới có mức năng lượng thấp hơn (bền hơn). Hiệu độ âm điện (Δχ) giữa hai nguyên tử là thước đo nhanh để dự đoán bản chất liên kết.',
    deepDiveEn:
      'Every chemical reaction is fundamentally the breaking of old bonds and formation of new, lower-energy (more stable) bonds. The electronegativity difference (Δχ) is a fast predictor of bond character.',
    relatedTerms: ['Độ âm điện', 'Liên kết Hydro', 'Lai hóa orbital'],
    relatedTermsEn: ['Electronegativity', 'Hydrogen bond', 'Orbital hybridization']
  },
  {
    id: 'chem-mole-stoichiometry',
    discipline: 'chemistry',
    eyebrow: 'HÓA HỌC · ĐỊNH LƯỢNG',
    eyebrowEn: 'CHEMISTRY · STOICHIOMETRY',
    title: 'Khái niệm Mol & Hằng số Avogadro',
    titleEn: 'The Mole & Avogadro’s Constant',
    summary:
      'Cầu nối giữa thế giới vi mô (nguyên tử, phân tử) và thế giới vĩ mô (gram, lít) trong phòng thí nghiệm.',
    summaryEn:
      'The bridge between the microscopic world (atoms, molecules) and the macroscopic lab scale (grams, liters).',
    formula: 'n = m / M  |  Nₐ = 6.02214076 × 10²³ mol⁻¹',
    formulaEn: 'n = m / M  |  Nₐ = 6.02214076 × 10²³ mol⁻¹',
    keyPoints: [
      '1 mol bất kỳ chất nào đều chứa đúng 6.022 × 10²³ hạt (nguyên tử hoặc phân tử).',
      'Khối lượng mol (M, g/mol) có giá trị số bằng nguyên tử khối / phân tử khối (amu).',
      'Ở điều kiện chuẩn (25°C, 1 bar), 1 mol khí lý tưởng chiếm thể tích ~24.79 lít.'
    ],
    keyPointsEn: [
      '1 mole of any substance contains exactly 6.022 × 10²³ particles (atoms or molecules).',
      'Molar mass (M in g/mol) is numerically equal to atomic or molecular mass (amu).',
      'At standard ambient conditions (25°C, 1 bar), 1 mole of an ideal gas occupies ~24.79 liters.'
    ],
    deepDive:
      'Vì nguyên tử quá nhỏ để cân từng hạt, hóa học sử dụng đơn vị Mol. Ví dụ: 18 gram nước (H₂O) tương ứng đúng 1 mol, chứa khoảng 602 tỷ tỷ tỷ phân tử nước.',
    deepDiveEn:
      'Because individual atoms are far too small to weigh one by one, chemistry uses the mole. For example, 18 grams of water (H₂O) is exactly 1 mole — roughly 6.022 × 10²³ water molecules.',
    relatedTerms: ['Khối lượng mol', 'Bảo toàn khối lượng', 'Phương trình khí lý tưởng'],
    relatedTermsEn: ['Molar mass', 'Conservation of mass', 'Ideal gas law']
  },

  // PHYSICS CONCEPTS
  {
    id: 'phys-entropy',
    discipline: 'physics',
    articleId: 'entropy',
    eyebrow: 'VẬT LÝ · NHIỆT ĐỘNG LỰC HỌC & VŨ TRỤ',
    eyebrowEn: 'PHYSICS · THERMODYNAMICS & COSMOLOGY',
    title: 'Entropy: Mũi tên Thời gian, Thông tin & Số phận Vũ trụ',
    titleEn: 'Entropy: The Arrow of Time, Information & Fate of the Universe',
    summary:
      'Tại sao thời gian chỉ chảy về phía trước, sự sống tồn tại nhờ đâu, và phương trình khắc trên bia mộ Boltzmann nối liền cơ học lượng tử, hố đen và khoa học máy tính ra sao?',
    summaryEn:
      'Why does time flow in only one direction, what truly powers life, and how does Boltzmann’s equation link quantum mechanics, black holes, and computer science?',
    formula: 'S = k_B · ln(W)   |   ΔS_vũ_trụ ≥ 0   |   S_BH = k_B c³ A / (4 G ħ)',
    formulaEn: 'S = k_B · ln(W)   |   ΔS_universe ≥ 0   |   S_BH = k_B c³ A / (4 G ħ)',
    keyPoints: [
      'Entropy không đơn giản là "bừa bộn" — nó đo số lượng vi trạng thái (W) và mức độ phân tán năng lượng của một hệ vật lý.',
      'Định luật II (ΔS ≥ 0) là định luật cơ bản duy nhất mang tính bất đối xứng thời gian, tạo nên Mũi tên Thời gian.',
      'Từ Ác quỷ Maxwell & Nguyên lý Landauer đến Entropy Hố đen Bekenstein–Hawking, Entropy cho thấy Thông tin chính là Vật lý.'
    ],
    keyPointsEn: [
      'Entropy is not merely "messiness" — it measures the number of microscopic arrangements (W) and energy dispersal.',
      'The Second Law (ΔS ≥ 0) is the only fundamental law with a built-in direction, creating the Arrow of Time.',
      'From Maxwell’s Demon and Landauer’s Principle to Bekenstein–Hawking black hole entropy, Entropy reveals that Information is physical.'
    ],
    deepDive:
      'Độ phức tạp của vũ trụ — từ các ngôi sao, đại dương đến ý thức con người — không nở rộ ở Entropy = 0 hay ở Cái chết Nhiệt, mà tồn tại đúng trên sườn dốc nơi Entropy đang tăng lên. Mở chuyên luận đầy đủ 10 chương bên dưới kèm mô phỏng khí Boltzmann trực tiếp.',
    deepDiveEn:
      'Cosmic complexity — from stars and oceans to conscious minds — blooms neither at zero entropy nor at heat death, but right along the slope where entropy rises. Open the full 10-chapter lecture below with an interactive Boltzmann gas simulator.',
    relatedTerms: ['Boltzmann', 'Mũi tên thời gian', 'Ác quỷ Maxwell', 'Nguyên lý Landauer', 'Hố đen'],
    relatedTermsEn: ['Boltzmann', 'Arrow of Time', 'Maxwell’s Demon', 'Landauer’s Principle', 'Black Hole Entropy']
  },
  {
    id: 'phys-quantum-atom',
    discipline: 'physics',
    eyebrow: 'VẬT LÝ · LƯỢNG TỬ',
    eyebrowEn: 'PHYSICS · QUANTUM MECHANICS',
    title: 'Mô hình Bohr & Orbital nguyên tử',
    titleEn: 'Bohr Model & Atomic Orbitals',
    summary:
      'Tại sao electron không rơi vào hạt nhân và tại sao mỗi nguyên tố phát ra vạch quang phổ màu riêng biệt?',
    summaryEn:
      'Why don’t electrons spiral into the nucleus, and why does every element emit its own distinct colored spectral lines?',
    formula: 'Eₙ = -13.6 / n² (eV)  |  ΔE = h·f',
    formulaEn: 'Eₙ = -13.6 / n² (eV)  |  ΔE = h·f',
    keyPoints: [
      'Electron chỉ tồn tại ở những mức năng lượng gián đoạn (lượng tử hóa), không bức xạ năng lượng khi ở trạng thái dừng.',
      'Khi nhảy từ mức cao xuống mức thấp, nguyên tử phát ra photon có năng lượng đúng bằng hiệu hai mức (ΔE = hf).',
      'Cơ học lượng tử hiện đại mô tả electron bằng hàm sóng (orbital s, p, d, f) thay vì quỹ đạo tròn cố định.'
    ],
    keyPointsEn: [
      'Electrons can only occupy discrete (quantized) energy levels without radiating energy while in stationary states.',
      'When dropping from a higher level to a lower one, the atom emits a photon whose energy equals the exact gap (ΔE = hf).',
      'Modern quantum mechanics describes electrons as wavefunctions (s, p, d, f orbitals) rather than fixed circular orbits.'
    ],
    deepDive:
      'Quang phổ phát xạ của mỗi nguyên tố giống như "dấu vân tay" duy nhất. Nhờ phân tích ánh sáng từ các ngôi sao xa xôi, các nhà vật lý thiên văn biết được thành phần hóa học của cả vũ trụ.',
    deepDiveEn:
      'Each element’s emission spectrum acts like a unique optical fingerprint. By splitting starlight across wavelengths, astrophysicists can determine the chemical makeup of distant galaxies.',
    relatedTerms: ['Hiệu ứng quang điện', 'Nguyên lý bất định Heisenberg', 'Quang phổ vạch'],
    relatedTermsEn: ['Photoelectric effect', 'Heisenberg uncertainty', 'Emission spectrum']
  },
  {
    id: 'phys-nuclear-binding',
    discipline: 'physics',
    eyebrow: 'VẬT LÝ · HẠT NHÂN',
    eyebrowEn: 'PHYSICS · NUCLEAR PHYSICS',
    title: 'Năng lượng liên kết hạt nhân & Phân hạch / Nhiệt hạch',
    titleEn: 'Nuclear Binding Energy, Fission & Fusion',
    summary:
      'Cơ chế giải phóng năng lượng khổng lồ bên trong Mặt Trời và các lò phản ứng hạt nhân từ độ hụt khối.',
    summaryEn:
      'How mass defect releases immense energy inside the Sun and nuclear reactors.',
    formula: 'E = Δm · c²',
    formulaEn: 'E = Δm · c²',
    keyPoints: [
      'Tổng khối lượng các proton và neutron tự do luôn lớn hơn khối lượng hạt nhân khi ghép lại (độ hụt khối Δm).',
      'Nhiệt hạch (Fusion): Ghép hạt nhân nhẹ (H → He) giải phóng năng lượng trong lõi sao.',
      'Phân hạch (Fission): Tách hạt nhân rất nặng (U-235) thành các mảnh trung bình bền vững hơn.'
    ],
    keyPointsEn: [
      'The total mass of free protons and neutrons is always slightly greater than the bound nucleus they form (mass defect Δm).',
      'Nuclear Fusion: Merging light nuclei (H → He) powers the cores of stars.',
      'Nuclear Fission: Splitting heavy nuclei (like U-235) into more stable medium-weight fragments.'
    ],
    deepDive:
      'Đỉnh của đường cong năng lượng liên kết nằm ở Sắt-56 (Fe-56) và Niken-62. Các nguyên tố nhẹ hơn sắt có xu hướng nhiệt hạch để bền hơn; các nguyên tố nặng hơn sắt có xu hướng phân hạch.',
    deepDiveEn:
      'The peak of the nuclear binding energy curve sits at Iron-56 and Nickel-62. Elements lighter than iron release energy by fusing; elements heavier than iron release energy by splitting.',
    relatedTerms: ['Chu kỳ bán rã', 'Lực hạt nhân mạnh', 'Sắt-56'],
    relatedTermsEn: ['Half-life', 'Strong nuclear force', 'Iron-56']
  },

  // ASTRONOMY CONCEPTS
  {
    id: 'astro-nucleosynthesis',
    discipline: 'astronomy',
    eyebrow: 'THIÊN VĂN HỌC · NGUỒN GỐC NGUYÊN TỐ',
    eyebrowEn: 'ASTRONOMY · ORIGIN OF ELEMENTS',
    title: 'Tổng hợp hạt nhân trong các ngôi sao',
    titleEn: 'Stellar Nucleosynthesis',
    summary:
      'Mọi nguyên tử Cacbon trong tế bào, Oxy bạn hít thở và Sắt trong máu đều được rèn trong lòng các ngôi sao cổ đại.',
    summaryEn:
      'Every Carbon atom in your cells, Oxygen you breathe, and Iron in your blood was forged inside ancient stars.',
    formula: 'Big Bang (H, He, Li) → Sao (C..Fe) → Siêu tân tinh & Sao Neutron (Au, U)',
    formulaEn: 'Big Bang (H, He, Li) → Stars (C..Fe) → Supernovae & Neutron Stars (Au, U)',
    keyPoints: [
      'Vụ Nổ Lớn (Big Bang) chỉ tạo ra Hydro (~75%), Heli (~25%) và một chút Liti.',
      'Các ngôi sao tổng hợp các nguyên tố từ Cacbon đến Sắt thông qua phản ứng nhiệt hạch theo từng lớp vỏ.',
      'Các nguyên tố nặng hơn Sắt (như Vàng, Bạch kim, Urani) được sinh ra trong vụ nổ Siêu tân tinh và va chạm Sao Neutron (quá trình r-process).'
    ],
    keyPointsEn: [
      'The Big Bang produced only Hydrogen (~75%), Helium (~25%), and a trace of Lithium.',
      'Stars fuse elements from Carbon up to Iron in concentric onion-like burning shells.',
      'Elements heavier than Iron (Gold, Platinum, Uranium) are forged in Supernovae and Neutron Star mergers (r-process).'
    ],
    deepDive:
      'Như nhà thiên văn học Carl Sagan từng nói: "Chúng ta được tạo thành từ bụi sao." Bảng tuần hoàn hóa học thực chất là bản đồ lịch sử tiến hóa vật chất của toàn bộ vũ trụ.',
    deepDiveEn:
      'As astronomer Carl Sagan famously said: "We are made of starstuff." The Periodic Table is literally a map of the cosmic evolution of matter.',
    relatedTerms: ['Siêu tân tinh', 'Va chạm sao Neutron', 'Chu trình CNO'],
    relatedTermsEn: ['Supernova', 'Neutron star merger', 'CNO cycle']
  },
  {
    id: 'astro-exoplanet-biosignatures',
    discipline: 'astronomy',
    eyebrow: 'THIÊN VĂN HỌC · QUANG PHỔ HỌC',
    eyebrowEn: 'ASTRONOMY · SPECTROSCOPY',
    title: 'Quang phổ hấp thụ & Dấu hiệu sự sống ngoài hành tinh',
    titleEn: 'Absorption Spectra & Exoplanet Biosignatures',
    summary:
      'Cách kính viễn vọng James Webb đọc thành phần khí quyển ngoại hành tinh cách hàng trăm năm ánh sáng.',
    summaryEn:
      'How the James Webb Space Telescope reads the atmospheric chemistry of exoplanets hundreds of light-years away.',
    formula: 'I(λ) = I₀(λ) · e^(-σ(λ) · N)',
    formulaEn: 'I(λ) = I₀(λ) · e^(-σ(λ) · N)',
    keyPoints: [
      'Khi ngoại hành tinh đi qua trước ngôi sao mẹ, ánh sáng sao xuyên qua bầu khí quyển của nó.',
      'Mỗi phân tử (H₂O, CO₂, CH₄, O₃) hấp thụ những bước sóng hồng ngoại đặc trưng.',
      'Sự đồng thời xuất hiện của Oxy/Ozon và Metan là dấu hiệu sinh học (biosignature) mạnh mẽ.'
    ],
    keyPointsEn: [
      'As an exoplanet transits in front of its host star, starlight filters through its atmosphere.',
      'Each molecule (H₂O, CO₂, CH₄, O₃) absorbs specific infrared wavelengths.',
      'The simultaneous presence of Oxygen/Ozone and Methane is a compelling biosignature.'
    ],
    deepDive:
      'Quang phổ học là cầu nối kỳ diệu giữa Hóa học và Thiên văn học: chỉ bằng cách tách ánh sáng thành cầu vồng các bước sóng, con người có thể làm "xét nghiệm hóa học" từ khoảng cách hàng nghìn năm ánh sáng.',
    deepDiveEn:
      'Spectroscopy is the bridge between Chemistry and Astronomy: simply by dispersing light into wavelengths, we can perform chemical analysis across thousands of light-years.',
    relatedTerms: ['Kính viễn vọng James Webb', 'Vùng ở được (Habitable Zone)', 'Vạch hấp thụ'],
    relatedTermsEn: ['James Webb Space Telescope', 'Habitable Zone', 'Absorption lines']
  }
];
