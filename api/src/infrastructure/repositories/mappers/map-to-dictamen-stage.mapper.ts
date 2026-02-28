import { DictamenStage } from '../../../domain/enums/dictamen-stage.enum';

/**
 * Mapea string a DictamenStage enum
 */
export function mapToDictamenStage(value: string): DictamenStage {
  return value as DictamenStage;
}
