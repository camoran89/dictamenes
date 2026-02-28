import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de géneros biológicos
 */
export interface IBiologicalGenderCatalog extends ICatalogBase {
  /**
   * Código del género
   */
  code: string;

  /**
   * Nombre del género
   */
  name: string;

  /**
   * Abreviatura
   */
  abbreviation: string;
}
