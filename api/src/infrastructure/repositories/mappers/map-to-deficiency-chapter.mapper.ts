import { DeficiencyChapter } from '../../../domain/enums/deficiency-chapter.enum';

/**
 * Mapea number a DeficiencyChapter enum
 */
export function mapToDeficiencyChapter(value: number): DeficiencyChapter {
  return value as unknown as DeficiencyChapter;
}
