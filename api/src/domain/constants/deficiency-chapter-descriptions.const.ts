import { DeficiencyChapter } from '../enums/deficiency-chapter.enum';

/**
 * Descripciones de los capítulos de deficiencia según Decreto 1507
 */
export const DEFICIENCY_CHAPTER_DESCRIPTIONS: Record<DeficiencyChapter, string> = {
  [DeficiencyChapter.CHAPTER_1]: 'Sistema musculoesquelético',
  [DeficiencyChapter.CHAPTER_2]: 'Sistema nervioso central y periférico',
  [DeficiencyChapter.CHAPTER_3]: 'Sistema cardiovascular',
  [DeficiencyChapter.CHAPTER_4]: 'Sistema respiratorio',
  [DeficiencyChapter.CHAPTER_5]: 'Sistema digestivo y hepático',
  [DeficiencyChapter.CHAPTER_6]: 'Sistema urinario y reproductor',
  [DeficiencyChapter.CHAPTER_7]: 'Sistema hematopoyético',
  [DeficiencyChapter.CHAPTER_8]: 'Sistema endocrino',
  [DeficiencyChapter.CHAPTER_9]: 'Piel y anexos',
  [DeficiencyChapter.CHAPTER_10]: 'Neoplasias',
  [DeficiencyChapter.CHAPTER_11]: 'Órganos de los sentidos',
  [DeficiencyChapter.CHAPTER_12]: 'Trastornos mentales y del comportamiento',
  [DeficiencyChapter.CHAPTER_13]: 'Voz y habla',
  [DeficiencyChapter.CHAPTER_14]: 'Deficiencias combinadas',
} as const;
