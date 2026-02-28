import { OccupationalRoleClass } from '../enums/occupational-role-class.enum';

/**
 * Interfaz para rol ocupacional de adultos
 */
export interface IAdultOccupationalRole {
  readonly laborRole: number;
  readonly economicSelfSufficiency: number;
  readonly chronologicalAge: number;
  readonly totalOccupationalRoles: number;
}
