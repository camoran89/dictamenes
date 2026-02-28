import { OccupationalRoleClass } from '../enums/occupational-role-class.enum';

/**
 * Interfaz para rol ocupacional de niños (juego-estudio)
 */
export interface IChildOccupationalRole {
  readonly roleClass: OccupationalRoleClass;
  readonly roleCategory: string;
  readonly maxPercentage: number;
  readonly assignedValue: number;
}
