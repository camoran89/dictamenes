/**
 * Interfaz para clase de rol ocupacional en BD
 */
export interface IOccupationalRoleClassCatalog {
  readonly code: string;
  readonly name: string;
  readonly description: string;
  readonly maxPercentage: number;
  readonly applicableTo: string[];
  readonly order: number;
  readonly isActive: boolean;
}
