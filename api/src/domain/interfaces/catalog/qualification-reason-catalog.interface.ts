import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de razones de calificación
 */
export interface IQualificationReasonCatalog extends ICatalogBase {
  /**
   * Código de la razón
   */
  code: string;

  /**
   * Nombre de la razón de calificación
   */
  name: string;

  /**
   * Descripción detallada
   */
  description?: string;
}
