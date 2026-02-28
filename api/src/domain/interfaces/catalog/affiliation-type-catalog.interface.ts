import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de tipos de afiliación
 */
export interface IAffiliationTypeCatalog extends ICatalogBase {
  /**
   * Código del tipo de afiliación
   */
  code: string;

  /**
   * Nombre del tipo de afiliación
   */
  name: string;

  /**
   * Descripción del tipo de afiliación
   */
  description?: string;
}
