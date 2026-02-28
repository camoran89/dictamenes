import { OtherOccupationalArea } from '../../../domain/enums/other-occupational-area.enum';

/**
 * Mapea string a OtherOccupationalArea enum
 */
export function mapToOtherOccupationalArea(value: string): OtherOccupationalArea {
  return value as OtherOccupationalArea;
}
