/**
 * Interfaz para ciudades de Colombia en BD
 */
export interface ICityCatalog {
  readonly code: string;
  readonly name: string;
  readonly departmentCode: string;
  readonly isActive: boolean;
}
