import { AffiliationType } from '../../../domain/enums/affiliation-type.enum';

/**
 * Mapea string a AffiliationType enum
 */
export function mapToAffiliationType(value: string): AffiliationType {
  return value as AffiliationType;
}
