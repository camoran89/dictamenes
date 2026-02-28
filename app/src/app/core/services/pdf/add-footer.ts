import type { jsPDF } from 'jspdf';

/**
 * Agrega el pie de página del dictamen
 */
export function addFooter(
  doc: jsPDF,
  pageWidth: number,
  pageHeight: number,
  margin: number,
  footerHeight: number,
  pageNum: number,
  totalPages: number
): void {
  const footerY = pageHeight - footerHeight + 5;

  doc.setDrawColor(0);
  doc.line(margin, footerY - 3, pageWidth - margin, footerY - 3);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(
    'Decreto 1507 de 2014 - Manual Único para la Calificación de la Pérdida de Capacidad Laboral',
    margin,
    footerY
  );
  doc.text(`Página ${pageNum} de ${totalPages}`, pageWidth - margin - 25, footerY);
}
