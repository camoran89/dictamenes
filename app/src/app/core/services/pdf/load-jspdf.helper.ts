/**
 * Referencia global al constructor JsPDF cargado dinámicamente
 */
let jsPDFConstructor: typeof import('jspdf').jsPDF | null = null;

/**
 * Carga dinámica de jsPDF
 */
export async function loadJsPdf(): Promise<typeof import('jspdf').jsPDF> {
  if (!jsPDFConstructor) {
    const module = await import('jspdf');
    jsPDFConstructor = module.jsPDF;
  }
  return jsPDFConstructor;
}
