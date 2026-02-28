/**
 * Interfaz para ARL (Administradora de Riesgos Laborales) en BD
 */
export interface IArlCatalog {
  readonly code: string;
  readonly nit: string;
  readonly name: string;
  readonly isActive: boolean;
}
