import { OccupationalRoleClass } from '../../../domain/enums/occupational-role-class.enum';

/**
 * Mapea string a OccupationalRoleClass enum
 */
export function mapToOccupationalRoleClass(value: string): OccupationalRoleClass {
  return value as OccupationalRoleClass;
}
