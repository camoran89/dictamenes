import { IPdfContent } from './pdf-content.type';

/**
 * Sección del PDF
 */
export interface IPdfSection {
  title: string;
  content: IPdfContent[];
  pageBreakBefore?: boolean;
  pageBreakAfter?: boolean;
}
