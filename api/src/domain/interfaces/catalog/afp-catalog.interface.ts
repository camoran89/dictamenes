/**
 * Interfaz para AFP (Administradora de Fondos de Pensiones) en BD
 */
export interface IAfpCatalog {
  readonly code: string;
  readonly nit: string;
  readonly name: string;
  readonly type: string;
  readonly isActive: boolean;
}
