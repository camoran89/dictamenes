import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de ciudades
 */
export interface ICity extends ICatalogItem {
  departmentCode: string;
  externalId?: number;
}
