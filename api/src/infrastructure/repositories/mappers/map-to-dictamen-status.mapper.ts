import { DictamenStatus } from '../../../domain/enums/dictamen-status.enum';

/**
 * Mapea string a DictamenStatus enum
 */
export function mapToDictamenStatus(value: string): DictamenStatus {
  return value as DictamenStatus;
}
