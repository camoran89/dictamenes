import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de estados de dictamen
 */
export interface IDictamenStatus extends ICatalogItem {
  description?: string;
  order: number;
}
