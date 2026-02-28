import { IDeficiency } from '../../../domain/interfaces/deficiency.interface';
import { DeficiencySchema } from '../../database/schemas/embedded/deficiency.schema';
import { mapToDeficiencyChapter } from './map-to-deficiency-chapter.mapper';
import { mapToSeverityGrade } from './map-to-severity-grade.mapper';

/**
 * Mapea DeficiencySchema a IDeficiency
 */
export function mapToDeficiency(doc: DeficiencySchema): IDeficiency {
  return {
    id: doc.id,
    chapter: mapToDeficiencyChapter(doc.chapter),
    section: doc.section,
    subsection: doc.subsection,
    table: doc.table,
    classValue: doc.classValue,
    severityGrade: mapToSeverityGrade(doc.severityGrade),
    totalDeficiency: doc.totalDeficiency,
    weightedDeficiency: doc.weightedDeficiency,
  };
}
