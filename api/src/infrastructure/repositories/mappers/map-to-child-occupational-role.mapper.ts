import { IChildOccupationalRole } from '../../../domain/interfaces/child-occupational-role.interface';
import { ChildOccupationalRoleSchema } from '../../database/schemas/embedded/child-occupational-role.schema';
import { mapToOccupationalRoleClass } from './map-to-occupational-role-class.mapper';

/**
 * Mapea ChildOccupationalRoleSchema a IChildOccupationalRole
 */
export function mapToChildOccupationalRole(doc: ChildOccupationalRoleSchema): IChildOccupationalRole {
  return {
    roleClass: mapToOccupationalRoleClass(doc.roleClass),
    roleCategory: doc.roleCategory,
    maxPercentage: doc.maxPercentage,
    assignedValue: doc.assignedValue,
  };
}
