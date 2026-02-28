import { OccupationalRoleClass } from '../../../domain/enums/occupational-role-class.enum';

/**
 * DTO para rol ocupacional de adultos mayores
 */
export class ElderlyOccupationalRoleDto {
  roleClass: OccupationalRoleClass;
  roleCategory: string;
  maxPercentage: number;
  assignedValue: number;
}
