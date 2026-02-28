import { QualificationReason } from '../../../domain/enums/qualification-reason.enum';

/**
 * Mapea string a QualificationReason enum
 */
export function mapToQualificationReason(value: string): QualificationReason {
  return value as QualificationReason;
}
