import { ALL_ELEMENTS } from './elements';

export interface DictionaryEntry {
  word: string;
  ipa?: string;
  pos?: string; // n, v, adj, phrase
  vi: string;
  example?: string;
}

const CORE_SCIENCE_TERMS: DictionaryEntry[] = [
  // Atomic & Quantum
  { word: 'atom', ipa: '/ˈætəm/', pos: 'n', vi: 'nguyên tử', example: 'An atom consists of a nucleus and electrons.' },
  { word: 'atomic', ipa: '/əˈtɒmɪk/', pos: 'adj', vi: 'thuộc về nguyên tử' },
  { word: 'atomic number', ipa: '/əˈtɒmɪk ˈnʌmbər/', pos: 'n', vi: 'số hiệu nguyên tử (số proton Z)' },
  { word: 'atomic mass', ipa: '/əˈtɒmɪk mæs/', pos: 'n', vi: 'nguyên tử khối' },
  { word: 'nucleus', ipa: '/ˈnjuːkliəs/', pos: 'n', vi: 'hạt nhân (nguyên tử hoặc tế bào)' },
  { word: 'proton', ipa: '/ˈprəʊtɒn/', pos: 'n', vi: 'hạt proton (mang điện tích dương +1)' },
  { word: 'neutron', ipa: '/ˈnjuːtrɒn/', pos: 'n', vi: 'hạt neutron (không mang điện)' },
  { word: 'electron', ipa: '/ɪˈlektrɒn/', pos: 'n', vi: 'hạt electron (mang điện tích âm -1)' },
  { word: 'valence', ipa: '/ˈveɪləns/', pos: 'n/adj', vi: 'hóa trị (electron lớp ngoài cùng)' },
  { word: 'orbital', ipa: '/ˈɔːrbɪtl/', pos: 'n', vi: 'obitan (vùng không gian xác suất tìm thấy electron)' },
  { word: 'shell', ipa: '/ʃel/', pos: 'n', vi: 'lớp vỏ electron' },
  { word: 'quantum', ipa: '/ˈkwɒntəm/', pos: 'n/adj', vi: 'lượng tử' },
  { word: 'photon', ipa: '/ˈfəʊtɒn/', pos: 'n', vi: 'hạt ánh sáng (lượng tử ánh sáng)' },
  { word: 'quark', ipa: '/kwɔːrk/', pos: 'n', vi: 'hạt quark (hạt cơ bản cấu tạo nên proton, neutron)' },
  { word: 'spin', ipa: '/spɪn/', pos: 'n', vi: 'mômen động lượng nội tại (tự quay lượng tử)' },
  { word: 'ion', ipa: '/ˈaɪən/', pos: 'n', vi: 'ion (nguyên tử hoặc phân tử mang điện tích)' },
  { word: 'isotope', ipa: '/ˈaɪsətəʊp/', pos: 'n', vi: 'đồng vị (cùng số proton, khác số neutron)' },
  { word: 'antimatter', ipa: '/ˈæntimætər/', pos: 'n', vi: 'phản vật chất' },
  { word: 'antihydrogen', ipa: '/ˌæntiˈhaɪdrədʒən/', pos: 'n', vi: 'phản hydro (gồm phản proton và positron)' },
  { word: 'positron', ipa: '/ˈpɒzɪtrɒn/', pos: 'n', vi: 'phản hạt của electron (điện tích dương)' },

  // Chemistry & Bonding
  { word: 'element', ipa: '/ˈelɪmənt/', pos: 'n', vi: 'nguyên tố hóa học' },
  { word: 'periodic table', ipa: '/ˌpɪəriˈɒdɪk ˈteɪbl/', pos: 'n', vi: 'bảng tuần hoàn các nguyên tố' },
  { word: 'compound', ipa: '/ˈkɒmpaʊnd/', pos: 'n', vi: 'hợp chất hóa học' },
  { word: 'molecule', ipa: '/ˈmɒlɪkjuːl/', pos: 'n', vi: 'phân tử' },
  { word: 'molecular', ipa: '/məˈlekjələr/', pos: 'adj', vi: 'thuộc về phân tử' },
  { word: 'chemical bond', ipa: '/ˈkemɪkl bɒnd/', pos: 'n', vi: 'liên kết hóa học' },
  { word: 'covalent bond', ipa: '/kəʊˈveɪlənt bɒnd/', pos: 'n', vi: 'liên kết cộng hóa trị (góp chung electron)' },
  { word: 'ionic bond', ipa: '/aɪˈɒnɪk bɒnd/', pos: 'n', vi: 'liên kết ion (cho-nhận electron)' },
  { word: 'hydrogen bond', ipa: '/ˈhaɪdrədʒən bɒnd/', pos: 'n', vi: 'liên kết hydro (lực hút tĩnh điện yếu giữa H với F, O, N)' },
  { word: 'electronegativity', ipa: '/ɪˌlektrəʊˌneɡəˈtɪvəti/', pos: 'n', vi: 'độ âm điện (khả năng hút electron)' },
  { word: 'electrostatic', ipa: '/ɪˌlektrəʊˈstætɪk/', pos: 'adj', vi: 'tĩnh điện' },
  { word: 'polarity', ipa: '/pəʊˈlærəti/', pos: 'n', vi: 'tính phân cực' },
  { word: 'catalyst', ipa: '/ˈkætəlɪst/', pos: 'n', vi: 'chất xúc tác' },
  { word: 'oxidation', ipa: '/ˌɒksɪˈdeɪʃn/', pos: 'n', vi: 'sự oxy hóa (mất electron)' },
  { word: 'reduction', ipa: '/rɪˈdʌkʃn/', pos: 'n', vi: 'sự khử (nhận electron)' },
  { word: 'acid', ipa: '/ˈæsɪd/', pos: 'n', vi: 'axit (chất cho proton H⁺)' },
  { word: 'base', ipa: '/beɪs/', pos: 'n', vi: 'bazơ (chất nhận proton H⁺)' },
  { word: 'alkali metal', ipa: '/ˈælkəlaɪ ˈmetl/', pos: 'n', vi: 'kim loại kiềm (nhóm IA)' },
  { word: 'noble gas', ipa: '/ˈnəʊbl ɡæs/', pos: 'n', vi: 'khí hiếm (nhóm VIIIA)' },
  { word: 'halogen', ipa: '/ˈhælədʒən/', pos: 'n', vi: 'halogen (phi kim nhóm VIIA)' },
  { word: 'metalloid', ipa: '/ˈmetəlɔɪd/', pos: 'n', vi: 'á kim (bán kim)' },
  { word: 'nonmetal', ipa: '/ˌnɒnˈmetl/', pos: 'n', vi: 'phi kim' },
  { word: 'lanthanide', ipa: '/ˈlænθənaɪd/', pos: 'n', vi: 'nguyên tố họ Lantan (đất hiếm)' },
  { word: 'actinide', ipa: '/ˈæktɪnaɪd/', pos: 'n', vi: 'nguyên tố họ Actini (phóng xạ)' },
  { word: 'allotrope', ipa: '/ˈælətrəʊp/', pos: 'n', vi: 'dạng thù hình (VD: kim cương và than chì đều là Cacbon)' },
  { word: 'polymer', ipa: '/ˈpɒlɪmər/', pos: 'n', vi: 'polime (chuỗi phân tử dài)' },
  { word: 'solution', ipa: '/səˈluːʃn/', pos: 'n', vi: 'dung dịch' },
  { word: 'electrolysis', ipa: '/ɪˌlekˈtrɒlɪsɪs/', pos: 'n', vi: 'sự điện phân' },

  // Physical Properties & States
  { word: 'phase', ipa: '/feɪz/', pos: 'n', vi: 'trạng thái vật chất / pha (rắn, lỏng, khí)' },
  { word: 'melting point', ipa: '/ˈmeltɪŋ pɔɪnt/', pos: 'n', vi: 'nhiệt độ nóng chảy' },
  { word: 'boiling point', ipa: '/ˈbɔɪlɪŋ pɔɪnt/', pos: 'n', vi: 'nhiệt độ sôi' },
  { word: 'density', ipa: '/ˈdensəti/', pos: 'n', vi: 'khối lượng riêng / mật độ' },
  { word: 'pressure', ipa: '/ˈpreʃər/', pos: 'n', vi: 'áp suất' },
  { word: 'surface tension', ipa: '/ˈsɜːrfɪs ˈtenʃn/', pos: 'n', vi: 'sức căng bề mặt' },
  { word: 'lattice', ipa: '/ˈlætɪs/', pos: 'n', vi: 'mạng tinh thể' },
  { word: 'crystal', ipa: '/ˈkrɪstl/', pos: 'n', vi: 'tinh thể' },
  { word: 'sublimation', ipa: '/ˌsʌblɪˈmeɪʃn/', pos: 'n', vi: 'sự thăng hoa (rắn chuyển thẳng sang khí)' },
  { word: 'semiconductor', ipa: '/ˌsemikənˈdʌktər/', pos: 'n', vi: 'chất bán dẫn' },
  { word: 'superconductor', ipa: '/ˌsuːpərkənˈdʌktər/', pos: 'n', vi: 'chất siêu dẫn (điện trở bằng 0)' },
  { word: 'metallic hydrogen', ipa: '/məˈtælɪk ˈhaɪdrədʒən/', pos: 'n', vi: 'hydro kim loại (trạng thái dẫn điện dưới áp suất cực cao)' },

  // Physics, Nuclear & Spectroscopy
  { word: 'spectrum', ipa: '/ˈspektrəm/', pos: 'n', vi: 'quang phổ' },
  { word: 'spectroscopy', ipa: '/spekˈtrɒskəpi/', pos: 'n', vi: 'quang phổ học (phân tích ánh sáng để biết thành phần chất)' },
  { word: 'wavelength', ipa: '/ˈweɪvleŋθ/', pos: 'n', vi: 'bước sóng (ký hiệu λ)' },
  { word: 'frequency', ipa: '/ˈfriːkwənsi/', pos: 'n', vi: 'tần số (ký hiệu f)' },
  { word: 'emission', ipa: '/ɪˈmɪʃn/', pos: 'n', vi: 'sự phát xạ' },
  { word: 'absorption', ipa: '/əbˈzɔːrpʃn/', pos: 'n', vi: 'sự hấp thụ' },
  { word: 'fusion', ipa: '/ˈfjuːʒn/', pos: 'n', vi: 'phản ứng nhiệt hạch (tổng hợp hạt nhân)' },
  { word: 'nuclear fusion', ipa: '/ˈnjuːkliər ˈfjuːʒn/', pos: 'n', vi: 'phản ứng tổng hợp hạt nhân' },
  { word: 'fission', ipa: '/ˈfɪʃn/', pos: 'n', vi: 'phản ứng phân hạch (tách hạt nhân nặng)' },
  { word: 'half-life', ipa: '/ˈhæf laɪf/', pos: 'n', vi: 'chu kỳ bán rã' },
  { word: 'radioactive', ipa: '/ˌreɪdiəʊˈæktɪv/', pos: 'adj', vi: 'có tính phóng xạ' },
  { word: 'radiation', ipa: '/ˌreɪdiˈeɪʃn/', pos: 'n', vi: 'bức xạ' },
  { word: 'gravity', ipa: '/ˈɡrævəti/', pos: 'n', vi: 'trọng lực / lực hấp dẫn' },
  { word: 'magnetic field', ipa: '/mæɡˈnetɪk fiːld/', pos: 'n', vi: 'từ trường' },
  { word: 'infrared', ipa: '/ˌɪnfrəˈred/', pos: 'n/adj', vi: 'hồng ngoại' },
  { word: 'ultraviolet', ipa: '/ˌʌltrəˈvaɪələt/', pos: 'n/adj', vi: 'tia cực tím (tử ngoại, UV)' },

  // Astronomy & Biology
  { word: 'nebula', ipa: '/ˈnebjələ/', pos: 'n', vi: 'tinh vân (đám mây khí và bụi khổng lồ trong vũ trụ)' },
  { word: 'supernova', ipa: '/ˌsuːpərˈnəʊvə/', pos: 'n', vi: 'siêu tân tinh (vụ nổ kết thúc đời một ngôi sao lớn)' },
  { word: 'recombination', ipa: '/ˌriːkɒmbɪˈneɪʃn/', pos: 'n', vi: 'sự tái kết hợp (electron gắn vào hạt nhân sau Big Bang)' },
  { word: 'nucleosynthesis', ipa: '/ˌnjuːkliəʊˈsɪnθəsɪs/', pos: 'n', vi: 'quá trình tổng hợp hạt nhân (tạo ra nguyên tố mới)' },
  { word: 'exoplanet', ipa: '/ˈeksəʊplænɪt/', pos: 'n', vi: 'ngoại hành tinh (hành tinh ngoài Hệ Mặt Trời)' },
  { word: 'biosignature', ipa: '/ˌbaɪəʊˈsɪɡnətʃər/', pos: 'n', vi: 'dấu hiệu sinh học' },
  { word: 'atmosphere', ipa: '/ˈætməsfɪər/', pos: 'n', vi: 'khí quyển' },
  { word: 'escape velocity', ipa: '/ɪˈskeɪp vəˈlɒsəti/', pos: 'n', vi: 'vận tốc thoát ly' },
  { word: 'protein', ipa: '/ˈprəʊtiːn/', pos: 'n', vi: 'chất đạm / chuỗi axit amin' },
  { word: 'enzyme', ipa: '/ˈenzaɪm/', pos: 'n', vi: 'chất xúc tác sinh học' },
  { word: 'helix', ipa: '/ˈhiːlɪks/', pos: 'n', vi: 'cấu trúc xoắn (như xoắn kép ADN)' },

  // Isotopes & Specific Terms
  { word: 'protium', ipa: '/ˈprəʊtiəm/', pos: 'n', vi: 'Proti (đồng vị ¹H không có neutron)' },
  { word: 'deuterium', ipa: '/djuːˈtɪəriəm/', pos: 'n', vi: 'Đơteri (đồng vị ²H nặng gấp đôi)' },
  { word: 'tritium', ipa: '/ˈtrɪtiəm/', pos: 'n', vi: 'Triti (đồng vị ³H phóng xạ)' },
  { word: 'heavy water', ipa: '/ˈhevi ˈwɔːtər/', pos: 'n', vi: 'nước nặng (D₂O)' },
  { word: 'inflammable air', ipa: '/ɪnˈflæməbl er/', pos: 'n', vi: 'không khí dễ cháy (tên gọi cổ của Hydro)' },
  { word: 'active recall', ipa: '/ˈæktɪv rɪˈkɔːl/', pos: 'n', vi: 'gợi nhớ chủ động' },
  { word: 'ignition', ipa: '/ɪɡˈnɪʃn/', pos: 'n', vi: 'sự đánh lửa / kích hoạt phản ứng' },
  { word: 'dynamo', ipa: '/ˈdaɪnəməʊ/', pos: 'n', vi: 'cơ chế phát điện từ trường (bên trong lõi hành tinh)' },
  { word: 'paradox', ipa: '/ˈpærədɒks/', pos: 'n', vi: 'nghịch lý' },
  { word: 'anomaly', ipa: '/əˈnɒməli/', pos: 'n', vi: 'sự dị thường (trái với quy luật thông thường)' },
  { word: 'phenomenon', ipa: '/fəˈnɒmɪnən/', pos: 'n', vi: 'hiện tượng' },
  { word: 'hypothesis', ipa: '/haɪˈpɒθəsɪs/', pos: 'n', vi: 'giả thuyết khoa học' },
  { word: 'experiment', ipa: '/ɪkˈsperɪmənt/', pos: 'n', vi: 'thí nghiệm' },
  { word: 'discovery', ipa: '/dɪˈskʌvəri/', pos: 'n', vi: 'sự khám phá / phát hiện' },
  { word: 'theory', ipa: '/ˈθɪəri/', pos: 'n', vi: 'học thuyết / lý thuyết' },

  // Common Academic & Reading Words
  { word: 'chemical', ipa: '/ˈkemɪkl/', pos: 'adj', vi: 'thuộc về hóa học' },
  { word: 'neutral', ipa: '/ˈnjuːtrəl/', pos: 'adj', vi: 'trung hòa (điện tích bằng 0)' },
  { word: 'contain', ipa: '/kənˈteɪn/', pos: 'v', vi: 'chứa đựng, bao gồm' },
  { word: 'arrange', ipa: '/əˈreɪndʒ/', pos: 'v', vi: 'sắp xếp, bố trí' },
  { word: 'arranged', ipa: '/əˈreɪndʒd/', pos: 'adj/v', vi: 'được sắp xếp' },
  { word: 'govern', ipa: '/ˈɡʌvərn/', pos: 'v', vi: 'chi phối, quyết định, điều khiển' },
  { word: 'governing', ipa: '/ˈɡʌvərnɪŋ/', pos: 'v-ing', vi: 'đang chi phối, quyết định' },
  { word: 'behavior', ipa: '/bɪˈheɪvjər/', pos: 'n', vi: 'hành vi, tính chất hoạt động' },
  { word: 'property', ipa: '/ˈprɒpəti/', pos: 'n', vi: 'tính chất, đặc tính' },
  { word: 'structure', ipa: '/ˈstrʌktʃər/', pos: 'n', vi: 'cấu trúc' },
  { word: 'symbol', ipa: '/ˈsɪmbl/', pos: 'n', vi: 'ký hiệu' },
  { word: 'reaction', ipa: '/riˈækʃn/', pos: 'n', vi: 'phản ứng' },
  { word: 'energy', ipa: '/ˈenərdʒi/', pos: 'n', vi: 'năng lượng' },
  { word: 'mass', ipa: '/mæs/', pos: 'n', vi: 'khối lượng' },
  { word: 'liquid', ipa: '/ˈlɪkwɪd/', pos: 'n/adj', vi: 'chất lỏng / ở thể lỏng' },
  { word: 'solid', ipa: '/ˈsɒlɪd/', pos: 'n/adj', vi: 'chất rắn / ở thể rắn' },
  { word: 'gas', ipa: '/ɡæs/', pos: 'n', vi: 'chất khí' },
  { word: 'universe', ipa: '/ˈjuːnɪvɜːrs/', pos: 'n', vi: 'vũ trụ' },
  { word: 'cosmos', ipa: '/ˈkɒzmɒs/', pos: 'n', vi: 'vũ trụ (có trật tự)' },
  { word: 'matter', ipa: '/ˈmætər/', pos: 'n', vi: 'vật chất' },
  { word: 'nature', ipa: '/ˈneɪtʃər/', pos: 'n', vi: 'tự nhiên, bản chất' },
  { word: 'explore', ipa: '/ɪkˈsplɔːr/', pos: 'v', vi: 'khám phá, tìm hiểu' },
  { word: 'translate', ipa: '/trænzˈleɪt/', pos: 'v', vi: 'dịch' },
  { word: 'stable', ipa: '/ˈsteɪbl/', pos: 'adj', vi: 'bền vững, ổn định' },
  { word: 'reactive', ipa: '/riˈæktɪv/', pos: 'adj', vi: 'dễ phản ứng, hoạt động mạnh' },
  { word: 'conduct', ipa: '/kənˈdʌkt/', pos: 'v', vi: 'dẫn (điện, nhiệt)' },
  { word: 'absorb', ipa: '/əbˈzɔːrb/', pos: 'v', vi: 'hấp thụ' },
  { word: 'emit', ipa: '/ɪˈmɪt/', pos: 'v', vi: 'phát ra, bức xạ' },
  { word: 'temperature', ipa: '/ˈtemprətʃər/', pos: 'n', vi: 'nhiệt độ' },
  { word: 'attract', ipa: '/əˈtrækt/', pos: 'v', vi: 'hút (lực hút)' },
  { word: 'repel', ipa: '/rɪˈpel/', pos: 'v', vi: 'đẩy (lực đẩy)' }
];

// Build bidirectional lookup maps (EN -> entry, VI -> entry)
const EN_MAP = new Map<string, DictionaryEntry>();
const VI_MAP = new Map<string, DictionaryEntry>();

for (const entry of CORE_SCIENCE_TERMS) {
  EN_MAP.set(entry.word.toLowerCase(), entry);
  // Extract core Vietnamese phrase before parentheses for clean reverse lookup
  const viClean = entry.vi.split('(')[0].trim().toLowerCase();
  if (viClean && !VI_MAP.has(viClean)) {
    VI_MAP.set(viClean, entry);
  }
}

for (const el of ALL_ELEMENTS) {
  const keyEn = el.nameEn.toLowerCase();
  const keyVi = el.nameVi.toLowerCase();
  const entry: DictionaryEntry = {
    word: el.nameEn,
    pos: `Nguyên tố Z=${el.number}`,
    vi: `${el.nameVi} (${el.symbol})`,
    example: el.keyFact
  };
  if (!EN_MAP.has(keyEn)) {
    EN_MAP.set(keyEn, entry);
  }
  if (!VI_MAP.has(keyVi)) {
    VI_MAP.set(keyVi, entry);
  }
}

export function lookupScienceTerm(raw: string): DictionaryEntry | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^[^a-zA-ZÀ-ỹ0-9]+|[^a-zA-ZÀ-ỹ0-9-]+$/gi, '');
  if (!cleaned || cleaned.length < 2) return null;

  // Check English dictionary first
  const directEn = EN_MAP.get(cleaned);
  if (directEn) return directEn;

  if (cleaned.endsWith('s') && EN_MAP.has(cleaned.slice(0, -1))) {
    return EN_MAP.get(cleaned.slice(0, -1))!;
  }
  if (cleaned.endsWith('es') && EN_MAP.has(cleaned.slice(0, -2))) {
    return EN_MAP.get(cleaned.slice(0, -2))!;
  }
  if (cleaned.endsWith('ed') && EN_MAP.has(cleaned.slice(0, -2))) {
    return EN_MAP.get(cleaned.slice(0, -2))!;
  }

  // Check Vietnamese reverse dictionary
  const directVi = VI_MAP.get(cleaned);
  if (directVi) return directVi;

  return null;
}

export const MATCHABLE_EN_TERMS: string[] = Array.from(EN_MAP.keys()).sort(
  (a, b) => b.length - a.length
);

export const MATCHABLE_VI_TERMS: string[] = Array.from(VI_MAP.keys())
  .filter((k) => k.length >= 3)
  .sort((a, b) => b.length - a.length);

// Backwards-compatible alias
export const MATCHABLE_TERMS = MATCHABLE_EN_TERMS;

export function speakEnglish(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}

const TRANSLATION_CACHE = new Map<string, string>();

export async function translateInApp(
  text: string,
  sourceLang: 'en' | 'vi',
  targetLang: 'en' | 'vi'
): Promise<string | null> {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const cacheKey = `${sourceLang}:${targetLang}:${trimmed.toLowerCase()}`;
  const cached = TRANSLATION_CACHE.get(cacheKey);
  if (cached) return cached;

  // Primary: Google Translate public client endpoint (CORS-enabled)
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
      trimmed
    )}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = (await res.json()) as unknown;
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = (data[0] as unknown[])
          .map((chunk) => (Array.isArray(chunk) ? String(chunk[0] ?? '') : ''))
          .join('')
          .trim();
        if (translated) {
          TRANSLATION_CACHE.set(cacheKey, translated);
          return translated;
        }
      }
    }
  } catch {
    // Fallback to MyMemory below
  }

  // Fallback: MyMemory free translation API
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      trimmed
    )}&langpair=${sourceLang}|${targetLang}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = (await res.json()) as {
        responseData?: { translatedText?: string };
      };
      const translated = data?.responseData?.translatedText?.trim();
      if (translated) {
        TRANSLATION_CACHE.set(cacheKey, translated);
        return translated;
      }
    }
  } catch {
    // Ignore network errors
  }

  return null;
}
