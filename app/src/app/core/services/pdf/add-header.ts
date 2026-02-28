import type { jsPDF } from 'jspdf';
import { IPdfConfig } from './pdf-config.interface';

/**
 * Agrega el encabezado del dictamen a una página
 */
export function addHeader(
  doc: jsPDF,
  config: IPdfConfig,
  pageWidth: number,
  margin: number,
  headerHeight: number,
  pageNum: number,
  totalPages: number
): void {
  doc.setFillColor(240, 240, 240);
  doc.rect(0, 0, pageWidth, headerHeight, 'F');

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(
    config.institutionName || 'JUNTA REGIONAL DE CALIFICACIÓN DE INVALIDEZ',
    margin,
    10
  );

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`NIT: ${config.institutionNit || ''}`, margin, 15);

  doc.setFontSize(9);
  doc.text(`Dictamen No. ${config.dictamenNumber}`, pageWidth - margin - 40, 10);
  doc.text(`Tipo: ${config.dictamenType}`, pageWidth - margin - 40, 15);

  doc.setDrawColor(0);
  doc.line(margin, headerHeight - 2, pageWidth - margin, headerHeight - 2);
}
