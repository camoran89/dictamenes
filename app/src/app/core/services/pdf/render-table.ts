import type { jsPDF } from 'jspdf';
import { IPdfTable } from './pdf-table.interface';

/**
 * Renderiza una tabla en el PDF
 */
export function renderTable(
  doc: jsPDF,
  content: IPdfTable,
  margin: number,
  y: number,
  width: number,
  addNewPage: () => number,
  checkNewPage: (height: number) => boolean
): number {
  const cellPadding = 2;
  const rowHeight = 7;
  const colCount = content.headers.length;
  const colWidth = width / colCount;

  // Estima altura total de la tabla
  const estimatedHeight = (content.rows.length + 1) * rowHeight;

  // Si la tabla es muy grande, intenta no cortarla
  if (estimatedHeight < 100 && checkNewPage(estimatedHeight)) {
    y = addNewPage();
  }

  // Encabezados
  doc.setFont('helvetica', 'bold');
  doc.setFillColor(220, 220, 220);
  doc.rect(margin, y - 5, width, rowHeight, 'F');

  content.headers.forEach((header, i) => {
    doc.text(header, margin + i * colWidth + cellPadding, y);
  });
  y += rowHeight;

  // Filas
  doc.setFont('helvetica', 'normal');
  for (const row of content.rows) {
    if (checkNewPage(rowHeight)) {
      y = addNewPage();
      // Re-dibujar encabezados en nueva página
      doc.setFont('helvetica', 'bold');
      doc.setFillColor(220, 220, 220);
      doc.rect(margin, y - 5, width, rowHeight, 'F');
      content.headers.forEach((header, i) => {
        doc.text(header, margin + i * colWidth + cellPadding, y);
      });
      y += rowHeight;
      doc.setFont('helvetica', 'normal');
    }

    doc.setDrawColor(200);
    doc.line(margin, y - 5, margin + width, y - 5);

    row.forEach((cell, i) => {
      const cellText = doc.splitTextToSize(cell || '', colWidth - cellPadding * 2);
      doc.text(cellText[0] || '', margin + i * colWidth + cellPadding, y);
    });
    y += rowHeight;
  }

  // Borde inferior de tabla
  doc.line(margin, y - 5, margin + width, y - 5);

  return y + 3;
}
