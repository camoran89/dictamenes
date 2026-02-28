/**
 * Interfaz para resultados de exámenes paraclínicos
 */
export interface IParaclinicalResult {
  readonly id: string;
  readonly date: Date;
  readonly examType: string;
  readonly result: string;
}
