import { OtherOccupationalArea } from '../../../domain/enums/other-occupational-area.enum';

/**
 * DTO para valoración de otras áreas ocupacionales
 */
export class OtherOccupationalAreaValueDto {
  area: OtherOccupationalArea;
  values: number[];
  total: number;
}
