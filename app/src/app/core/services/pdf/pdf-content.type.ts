import { IPdfParagraph } from './pdf-paragraph.interface';
import { IPdfTable } from './pdf-table.interface';
import { IPdfList } from './pdf-list.interface';
import { IPdfKeyValue } from './pdf-key-value.interface';

/**
 * Tipo unión para contenido del PDF
 */
export type IPdfContent = IPdfParagraph | IPdfTable | IPdfList | IPdfKeyValue;
