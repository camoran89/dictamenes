/**
 * Interfaz para EPS (Entidad Promotora de Salud) en BD
 */
export interface IEpsCatalog {
  readonly code: string;
  readonly nit: string;
  readonly name: string;
  readonly regime: string;
  readonly isActive: boolean;
}
