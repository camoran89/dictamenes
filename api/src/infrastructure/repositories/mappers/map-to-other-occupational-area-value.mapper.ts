import { IOtherOccupationalAreaValue } from '../../../domain/interfaces/other-occupational-area-value.interface';
import { OtherOccupationalAreaValueSchema } from '../../database/schemas/embedded/other-occupational-area-value.schema';
import { mapToOtherOccupationalArea } from './map-to-other-occupational-area.mapper';

/**
 * Mapea OtherOccupationalAreaValueSchema a IOtherOccupationalAreaValue
 */
export function mapToOtherOccupationalAreaValue(doc: OtherOccupationalAreaValueSchema): IOtherOccupationalAreaValue {
  return {
    area: mapToOtherOccupationalArea(doc.area),
    values: doc.values,
    total: doc.total,
  };
}
