import { IElderlyOccupationalRole } from '../../../domain/interfaces/elderly-occupational-role.interface';
import { ElderlyOccupationalRoleSchema } from '../../database/schemas/embedded/elderly-occupational-role.schema';
import { mapToOccupationalRoleClass } from './map-to-occupational-role-class.mapper';

/**
 * Mapea ElderlyOccupationalRoleSchema a IElderlyOccupationalRole
 */
export function mapToElderlyOccupationalRole(doc: ElderlyOccupationalRoleSchema): IElderlyOccupationalRole {
  return {
    roleClass: mapToOccupationalRoleClass(doc.roleClass),
    roleCategory: doc.roleCategory,
    maxPercentage: doc.maxPercentage,
    assignedValue: doc.assignedValue,
  };
}
