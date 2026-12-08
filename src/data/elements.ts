import type { ChemicalElement, ElementCategory } from '../types/science';
import { ELEMENTS_PART_1 } from './elementsPart1';
import { ELEMENTS_PART_2 } from './elementsPart2';

export const ALL_ELEMENTS: ChemicalElement[] = [...ELEMENTS_PART_1, ...ELEMENTS_PART_2];

export const ELEMENT_CATEGORY_META: Record<
  ElementCategory,
  { label: string; shortCode: string; description: string }
> = {
  'alkali-metal': {
    label: 'Kim loại kiềm',
    shortCode: 'IA',
    description: 'Nhóm 1 (trừ H): Rất mềm, 1 electron hóa trị, phản ứng mãnh liệt với nước.'
  },
  'alkaline-earth': {
    label: 'Kim loại kiềm thổ',
    shortCode: 'IIA',
    description: 'Nhóm 2: 2 electron hóa trị, dẫn điện tốt, tạo bazơ kiềm khi tác dụng nước.'
  },
  'transition-metal': {
    label: 'Kim loại chuyển tiếp',
    shortCode: 'd-Block',
    description: 'Nhóm 3–12: Độ cứng và điểm nóng chảy cao, nhiều số oxy hóa, thường làm xúc tác.'
  },
  'post-transition': {
    label: 'Kim loại sau chuyển tiếp',
    shortCode: 'p-Met',
    description: 'Mềm hơn kim loại chuyển tiếp, điểm nóng chảy thấp hơn, nằm gần ranh giới á kim.'
  },
  metalloid: {
    label: 'Á kim',
    shortCode: 'Semi',
    description: 'Tính chất trung gian giữa kim loại và phi kim; nhiều nguyên tố là chất bán dẫn.'
  },
  nonmetal: {
    label: 'Phi kim',
    shortCode: 'Non-M',
    description: 'Độ âm điện cao, dễ nhận hoặc góp chung electron tạo liên kết cộng hóa trị.'
  },
  halogen: {
    label: 'Halogen',
    shortCode: 'VIIA',
    description: 'Nhóm 17: 7 electron lớp ngoài cùng, hoạt động hóa học rất mạnh, tạo muối với kim loại.'
  },
  'noble-gas': {
    label: 'Khí hiếm',
    shortCode: 'VIIIA',
    description: 'Nhóm 18: Lớp vỏ ngoài bão hòa (octet), cực kỳ bền vững và trơ về mặt hóa học.'
  },
  lanthanide: {
    label: 'Họ Lantan',
    shortCode: '4f',
    description: '15 nguyên tố đất hiếm chu kỳ 6 (Z=57–71): Từ tính mạnh, phát quang quang học.'
  },
  actinide: {
    label: 'Họ Actini',
    shortCode: '5f',
    description: '15 nguyên tố phóng xạ chu kỳ 7 (Z=89–103): Hạt nhân nặng, ứng dụng năng lượng hạt nhân.'
  }
};

export function kelvinToCelsius(k: number | null): string {
  if (k === null) return '—';
  const c = k - 273.15;
  return `${c.toFixed(1)} °C (${k} K)`;
}
