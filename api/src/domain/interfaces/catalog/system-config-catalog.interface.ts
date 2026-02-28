/**
 * Interfaz para parámetros de configuración del sistema en BD
 */
export interface ISystemConfigCatalog {
  readonly key: string;
  readonly value: string | number | boolean;
  readonly description: string;
  readonly category: string;
  readonly isEditable: boolean;
  readonly isActive: boolean;
}
