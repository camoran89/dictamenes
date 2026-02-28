import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de tipos de dictamen
 */
export interface IDictamenType extends ICatalogItem {
  description?: string;
  minAge: number;
  maxAge: number;
}
