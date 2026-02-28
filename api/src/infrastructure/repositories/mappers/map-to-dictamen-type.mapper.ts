import { DictamenType } from '../../../domain/enums/dictamen-type.enum';

/**
 * Mapea string a DictamenType enum
 */
export function mapToDictamenType(value: string): DictamenType {
  return value as DictamenType;
}
