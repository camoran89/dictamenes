import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de departamentos
 */
export interface IDepartment extends ICatalogItem {
  externalId?: number;
}
