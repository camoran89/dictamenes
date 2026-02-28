import { ICatalogBase } from './catalog-base.interface';

/**
 * Interface para catálogo de niveles educativos
 */
export interface IEducationLevelCatalog extends ICatalogBase {
  /**
   * Código del nivel educativo
   */
  code: string;

  /**
   * Nombre del nivel educativo
   */
  name: string;

  /**
   * Orden de aparición (de menor a mayor nivel)
   */
  order: number;
}
