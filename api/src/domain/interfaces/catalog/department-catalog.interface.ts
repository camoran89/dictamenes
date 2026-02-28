/**
 * Interfaz para departamentos de Colombia en BD
 */
export interface IDepartmentCatalog {
  readonly code: string;
  readonly name: string;
  readonly isActive: boolean;
}
