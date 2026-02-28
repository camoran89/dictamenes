/**
 * Interfaz para tabla en PDF
 */
export interface IPdfTable {
  type: 'table';
  headers: string[];
  rows: string[][];
  widths?: string[];
}
