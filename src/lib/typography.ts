import { ResumeData } from '../types/resume';

export const MIN_FONT_SIZE = 11;
export const MAX_FONT_SIZE = 20;
export const DEFAULT_FONT_SIZE = 14;

export const clampFontSize = (value: number): number => {
  if (Number.isNaN(value)) return DEFAULT_FONT_SIZE;
  return Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, value));
};

export const resolveFontSize = (fontSize: ResumeData['fontSize']): number => {
  if (typeof fontSize === 'number') {
    return clampFontSize(fontSize);
  }

  switch (fontSize) {
    case 'small':
      return 12;
    case 'large':
      return 16;
    case 'medium':
    default:
      return DEFAULT_FONT_SIZE;
  }
};
