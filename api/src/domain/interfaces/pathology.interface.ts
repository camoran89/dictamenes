/**
 * Interfaz para patologías o secuelas a calificar
 */
export interface IPathology {
  readonly id: string;
  readonly code: string;
  readonly description: string;
  readonly isCie10: boolean;
}
