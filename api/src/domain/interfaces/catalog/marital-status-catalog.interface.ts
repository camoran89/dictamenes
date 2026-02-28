import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de estados civiles
 */
export interface IMaritalStatusCatalog extends ICatalogBase {
  /**
   * Código del estado civil
   */
  code: string;

  /**
   * Nombre del estado civil
   */
  name: string;
}
