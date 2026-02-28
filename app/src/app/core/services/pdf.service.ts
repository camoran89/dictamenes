import { Injectable } from '@angular/core';
import {
  IPdfConfig,
  IPdfSection,
  renderContent,
  addHeader,
  addFooter,
  loadJsPdf,
  buildSectionsFromDictamen,
} from './pdf';

/**
 * Servicio para generación de PDF de dictámenes
 * Utiliza jsPDF para la generación en el cliente
 */
@Injectable({
  providedIn: 'root',
})
export class PdfService {
  /**
   * Genera un PDF del dictamen
   */
  async generateDictamenPdf(
    config: IPdfConfig,
    sections: IPdfSection[]
  ): Promise<Blob> {
    const jsPDF = await loadJsPdf();
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'letter',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    const headerHeight = 25;
    const footerHeight = 15;
    let currentY = margin + headerHeight;

    // Función para verificar si necesita nueva página
    const checkNewPage = (heightNeeded: number): boolean => {
      return currentY + heightNeeded > pageHeight - footerHeight - margin;
    };

    // Función para añadir nueva página
    const addNewPage = (): number => {
      doc.addPage();
      currentY = margin + headerHeight;
      return currentY;
    };

    // Procesa cada sección
    for (const section of sections) {
      if (section.pageBreakBefore) {
        addNewPage();
      }

      // Título de sección
      if (checkNewPage(15)) {
        addNewPage();
      }

      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setFillColor(230, 230, 230);
      doc.rect(margin, currentY - 5, contentWidth, 8, 'F');
      doc.text(section.title.toUpperCase(), margin + 2, currentY);
      currentY += 10;

      // Procesa contenido de la sección
      for (const content of section.content) {
        currentY = renderContent(
          doc,
          content,
          margin,
          currentY,
          contentWidth,
          addNewPage,
          checkNewPage
        );
      }

      if (section.pageBreakAfter) {
        addNewPage();
      }

      currentY += 5; // Espacio entre secciones
    }

    // Agrega encabezados y pies de página a todas las páginas
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      addHeader(doc, config, pageWidth, margin, headerHeight, i, totalPages);
      addFooter(doc, pageWidth, pageHeight, margin, footerHeight, i, totalPages);
    }

    return doc.output('blob');
  }

  /**
   * Descarga el PDF generado
   */
  downloadPdf(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  /**
   * Abre el PDF en una nueva pestaña
   */
  openPdfInNewTab(blob: Blob): void {
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  }

  /**
   * Genera y descarga un PDF a partir de un dictamen
   */
  async generateAndDownloadDictamen(dictamen: any, filename: string): Promise<void> {
    const config: IPdfConfig = {
      title: `Dictamen ${dictamen.id || 'Nuevo'}`,
      subtitle: 'Calificación de Pérdida de Capacidad Laboral',
      date: new Date(),
    };

    const sections: IPdfSection[] = buildSectionsFromDictamen(dictamen);
    const blob = await this.generateDictamenPdf(config, sections);
    this.downloadPdf(blob, filename);
  }
}
