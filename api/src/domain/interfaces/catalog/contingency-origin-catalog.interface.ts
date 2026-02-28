import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de orígenes de contingencia
 */
export interface IContingencyOriginCatalog extends ICatalogBase {
  /**
   * Código del origen
   */
  code: string;

  /**
   * Nombre del origen de contingencia
   */
  name: string;

  /**
   * Descripción del origen
   */
  description?: string;
}
