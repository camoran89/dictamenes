import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de grados de severidad
 */
export interface ISeverityGrade extends ICatalogItem {
  order: number;
  minPercentage: number;
  maxPercentage: number;
}
