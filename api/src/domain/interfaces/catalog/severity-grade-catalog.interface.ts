/**
 * Interfaz para grado de severidad en BD
 */
export interface ISeverityGradeCatalog {
  readonly code: string;
  readonly name: string;
  readonly description: string;
  readonly order: number;
  readonly isActive: boolean;
}
