import { OccupationalRoleClass } from '../enums/occupational-role-class.enum';

/**
 * Interfaz para rol ocupacional de adultos mayores (tiempo libre y esparcimiento)
 */
export interface IElderlyOccupationalRole {
  readonly roleClass: OccupationalRoleClass;
  readonly roleCategory: string;
  readonly maxPercentage: number;
  readonly assignedValue: number;
}
