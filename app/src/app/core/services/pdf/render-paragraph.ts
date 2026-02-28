import type { jsPDF } from 'jspdf';
import { IPdfParagraph } from './pdf-paragraph.interface';

/**
 * Renderiza un párrafo en el PDF
 */
export function renderParagraph(
  doc: jsPDF,
  content: IPdfParagraph,
  margin: number,
  y: number,
  width: number,
  addNewPage: () => number,
  checkNewPage: (height: number) => boolean
): number {
  if (content.bold) doc.setFont('helvetica', 'bold');
  if (content.italic) doc.setFont('helvetica', 'italic');

  const lines = doc.splitTextToSize(content.text, width);
  const lineHeight = 5;
  const totalHeight = lines.length * lineHeight;

  if (checkNewPage(totalHeight)) {
    y = addNewPage();
  }

  doc.text(lines, margin, y);
  doc.setFont('helvetica', 'normal');
  return y + totalHeight + 3;
}
