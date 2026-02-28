import { OtherOccupationalArea } from '../enums/other-occupational-area.enum';

/**
 * Interfaz para valoración de otras áreas ocupacionales (adultos)
 */
export interface IOtherOccupationalAreaValue {
  readonly area: OtherOccupationalArea;
  readonly values: number[];
  readonly total: number;
}
