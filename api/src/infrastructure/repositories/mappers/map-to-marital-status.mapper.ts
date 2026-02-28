import { MaritalStatus } from '../../../domain/enums/marital-status.enum';

/**
 * Mapea string a MaritalStatus enum
 */
export function mapToMaritalStatus(value: string): MaritalStatus {
  return value as MaritalStatus;
}
