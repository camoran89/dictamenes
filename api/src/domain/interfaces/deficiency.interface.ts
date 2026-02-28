import { DeficiencyChapter } from '../enums/deficiency-chapter.enum';
import { SeverityGrade } from '../enums/severity-grade.enum';

/**
 * Interfaz para calificación de deficiencia
 */
export interface IDeficiency {
  readonly id: string;
  readonly chapter: DeficiencyChapter;
  readonly section: string;
  readonly subsection?: string;
  readonly table: string;
  readonly classValue: number;
  readonly severityGrade: SeverityGrade;
  readonly totalDeficiency: number;
  readonly weightedDeficiency: number;
}
