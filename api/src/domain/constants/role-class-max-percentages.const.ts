import { OccupationalRoleClass } from '../enums/occupational-role-class.enum';

/**
 * Porcentajes máximos por clase de rol ocupacional (Tabla 13 y 14)
 */
export const ROLE_CLASS_MAX_PERCENTAGES: Record<OccupationalRoleClass, number> = {
  [OccupationalRoleClass.A]: 0,
  [OccupationalRoleClass.B]: 10,
  [OccupationalRoleClass.C]: 25,
  [OccupationalRoleClass.D]: 35,
  [OccupationalRoleClass.E]: 50,
} as const;
