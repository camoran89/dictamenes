/**
 * Interfaz para conceptos de especialistas
 */
export interface ISpecialistConcept {
  readonly id: string;
  readonly date: Date;
  readonly entityOrResponsible: string;
  readonly concept: string;
}
