/**
 * Interfaz para pares clave-valor en PDF
 */
export interface IPdfKeyValue {
  type: 'keyValue';
  pairs: { key: string; value: string }[];
  columns?: number;
}
