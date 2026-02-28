import { SeverityGrade } from '../../../domain/enums/severity-grade.enum';

/**
 * Mapea string a SeverityGrade enum
 */
export function mapToSeverityGrade(value: string): SeverityGrade {
  return value as SeverityGrade;
}
