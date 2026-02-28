import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de tipos de documento
 */
export interface IDocumentType extends ICatalogItem {
  abbreviation: string;
}
