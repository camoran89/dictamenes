import type { jsPDF } from 'jspdf';
import { IPdfContent } from './pdf-content.type';
import { renderParagraph } from './render-paragraph';
import { renderTable } from './render-table';
import { renderList } from './render-list';
import { renderKeyValue } from './render-key-value';

/**
 * Renderiza contenido específico en el PDF
 */
export function renderContent(
  doc: jsPDF,
  content: IPdfContent,
  margin: number,
  y: number,
  width: number,
  addNewPage: () => number,
  checkNewPage: (height: number) => boolean
): number {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);

  switch (content.type) {
    case 'paragraph':
      return renderParagraph(doc, content, margin, y, width, addNewPage, checkNewPage);
    case 'table':
      return renderTable(doc, content, margin, y, width, addNewPage, checkNewPage);
    case 'list':
      return renderList(doc, content, margin, y, width, addNewPage, checkNewPage);
    case 'keyValue':
      return renderKeyValue(doc, content, margin, y, width, addNewPage, checkNewPage);
    default:
      return y;
  }
}
