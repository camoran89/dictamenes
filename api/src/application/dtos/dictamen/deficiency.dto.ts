import { DeficiencyChapter } from '../../../domain/enums/deficiency-chapter.enum';
import { SeverityGrade } from '../../../domain/enums/severity-grade.enum';

/**
 * DTO para calificación de deficiencia
 */
export class DeficiencyDto {
  id?: string;
  chapter: DeficiencyChapter;
  section: string;
  subsection?: string;
  table: string;
  classValue: number;
  severityGrade: SeverityGrade;
  totalDeficiency: number;
  weightedDeficiency: number;
}
