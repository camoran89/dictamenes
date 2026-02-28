import type { jsPDF } from 'jspdf';
import { IPdfList } from './pdf-list.interface';

/**
 * Renderiza una lista en el PDF
 */
export function renderList(
  doc: jsPDF,
  content: IPdfList,
  margin: number,
  y: number,
  width: number,
  addNewPage: () => number,
  checkNewPage: (height: number) => boolean
): number {
  const lineHeight = 6;
  const indent = 5;

  content.items.forEach((item, index) => {
    if (checkNewPage(lineHeight)) {
      y = addNewPage();
    }

    const bullet = content.ordered ? `${index + 1}.` : '•';
    doc.text(bullet, margin, y);

    const lines = doc.splitTextToSize(item, width - indent);
    doc.text(lines, margin + indent, y);
    y += lines.length * lineHeight;
  });

  return y + 2;
}
