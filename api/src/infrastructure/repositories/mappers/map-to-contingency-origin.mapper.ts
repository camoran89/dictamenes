import { ContingencyOrigin } from '../../../domain/enums/contingency-origin.enum';

/**
 * Mapea string a ContingencyOrigin enum
 */
export function mapToContingencyOrigin(value: string): ContingencyOrigin {
  return value as ContingencyOrigin;
}
