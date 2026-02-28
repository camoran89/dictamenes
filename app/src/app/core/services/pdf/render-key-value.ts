import type { jsPDF } from 'jspdf';
import { IPdfKeyValue } from './pdf-key-value.interface';

/**
 * Renderiza pares clave-valor en el PDF
 */
export function renderKeyValue(
  doc: jsPDF,
  content: IPdfKeyValue,
  margin: number,
  y: number,
  width: number,
  addNewPage: () => number,
  checkNewPage: (height: number) => boolean
): number {
  const columns = content.columns || 2;
  const colWidth = width / columns;
  const lineHeight = 6;
  let currentCol = 0;
  let rowY = y;

  for (const pair of content.pairs) {
    if (currentCol === 0 && checkNewPage(lineHeight)) {
      y = addNewPage();
      rowY = y;
    }

    const x = margin + currentCol * colWidth;

    doc.setFont('helvetica', 'bold');
    doc.text(`${pair.key}:`, x, rowY);

    doc.setFont('helvetica', 'normal');
    const keyWidth = doc.getTextWidth(`${pair.key}: `);
    doc.text(pair.value || '-', x + keyWidth, rowY);

    currentCol++;
    if (currentCol >= columns) {
      currentCol = 0;
      rowY += lineHeight;
      y = rowY;
    }
  }

  if (currentCol !== 0) {
    y = rowY + lineHeight;
  }

  return y + 2;
}
