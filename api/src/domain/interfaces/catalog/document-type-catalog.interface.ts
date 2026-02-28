import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de tipos de documento
 */
export interface IDocumentTypeCatalog extends ICatalogBase {
  /**
   * Código del tipo de documento
   */
  code: string;

  /**
   * Nombre completo del tipo de documento
   */
  name: string;

  /**
   * Abreviatura del tipo de documento
   */
  abbreviation: string;
}
