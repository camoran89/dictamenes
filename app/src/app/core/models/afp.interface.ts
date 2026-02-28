import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de AFP
 */
export interface IAfp extends ICatalogItem {
  nit: string;
  type: string;
}
