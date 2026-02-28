import { BiologicalGender } from '../../../domain/enums/biological-gender.enum';
import { MaritalStatus } from '../../../domain/enums/marital-status.enum';
import { EducationLevel } from '../../../domain/enums/education-level.enum';
import { AffiliationType } from '../../../domain/enums/affiliation-type.enum';
import { IdentityDocumentDto } from '../common/identity-document.dto';
import { AddressDto } from '../common/address.dto';

/**
 * DTO para datos del paciente
 */
export class PatientDataDto {
  name: string;
  document: IdentityDocumentDto;
  biologicalGender: BiologicalGender;
  maritalStatus?: MaritalStatus;
  birthDate: Date;
  birthCity: string;
  birthDepartment: string;
  birthCountry: string;
  address: AddressDto;
  phone: string;
  email?: string;
  educationLevel?: EducationLevel;
  profession?: string;
  affiliationType: AffiliationType;
}
