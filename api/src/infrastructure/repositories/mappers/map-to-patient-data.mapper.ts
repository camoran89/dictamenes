import { IPatientData } from '../../../domain/interfaces/patient-data.interface';
import { PatientDataSchema } from '../../database/schemas/embedded/patient-data.schema';
import { mapToIdentityDocument } from './map-to-identity-document.mapper';
import { mapToBiologicalGender } from './map-to-biological-gender.mapper';
import { mapToMaritalStatus } from './map-to-marital-status.mapper';
import { mapToEducationLevel } from './map-to-education-level.mapper';
import { mapToAffiliationType } from './map-to-affiliation-type.mapper';

/**
 * Mapea PatientDataSchema a IPatientData
 */
export function mapToPatientData(doc: PatientDataSchema): IPatientData {
  return {
    name: doc.name,
    document: mapToIdentityDocument(doc.document),
    biologicalGender: mapToBiologicalGender(doc.biologicalGender),
    maritalStatus: doc.maritalStatus ? mapToMaritalStatus(doc.maritalStatus) : undefined,
    birthDate: doc.birthDate,
    age: doc.age,
    birthCity: doc.birthCity,
    birthDepartment: doc.birthDepartment,
    birthCountry: doc.birthCountry,
    address: doc.address,
    phone: doc.phone,
    email: doc.email,
    educationLevel: doc.educationLevel ? mapToEducationLevel(doc.educationLevel) : undefined,
    profession: doc.profession,
    affiliationType: mapToAffiliationType(doc.affiliationType),
  };
}
