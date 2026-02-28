import { IOtherOccupationalAreaItem } from './other-occupational-area-item.interface';

/**
 * Interfaz para otras áreas ocupacionales en BD (Tablas 6-10 adultos)
 */
export interface IOtherOccupationalAreaCatalog {
  readonly code: string;
  readonly tableNumber: number;
  readonly name: string;
  readonly description: string;
  readonly items: IOtherOccupationalAreaItem[];
  readonly isActive: boolean;
}
