import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de EPS
 */
export interface IEps extends ICatalogItem {
  nit: string;
  type: string;
}
