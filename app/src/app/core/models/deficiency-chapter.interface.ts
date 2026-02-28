import { ICatalogItem } from './catalog-item.interface';

/**
 * Catálogo de capítulos de deficiencia
 */
export interface IDeficiencyChapter extends ICatalogItem {
  chapterNumber: number;
  description: string;
}
