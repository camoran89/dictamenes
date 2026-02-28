/**
 * Interfaz para lista en PDF
 */
export interface IPdfList {
  type: 'list';
  items: string[];
  ordered?: boolean;
}
