import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de niveles educativos
 */
export interface IEducationLevel extends ICatalogItem {
  order: number;
}
