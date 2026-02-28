import { OccupationalRoleClass } from '../../../domain/enums/occupational-role-class.enum';

/**
 * DTO para rol ocupacional de niños (juego-estudio)
 */
export class ChildOccupationalRoleDto {
  roleClass: OccupationalRoleClass;
  roleCategory: string;
  maxPercentage: number;
  assignedValue: number;
}
