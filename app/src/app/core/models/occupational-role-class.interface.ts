import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de clases de rol ocupacional
 */
export interface IOccupationalRoleClass extends ICatalogItem {
  order: number;
  percentageValue: number;
}
