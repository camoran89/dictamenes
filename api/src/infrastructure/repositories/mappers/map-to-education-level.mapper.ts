import { EducationLevel } from '../../../domain/enums/education-level.enum';

/**
 * Mapea string a EducationLevel enum
 */
export function mapToEducationLevel(value: string): EducationLevel {
  return value as EducationLevel;
}
