import { BiologicalGender } from '../enums/biological-gender.enum';
import { MaritalStatus } from '../enums/marital-status.enum';
import { EducationLevel } from '../enums/education-level.enum';
import { AffiliationType } from '../enums/affiliation-type.enum';
import { IAddress } from './address.interface';
import { IIdentityDocument } from './identity-document.interface';

/**
 * Interfaz para datos del paciente
 */
export interface IPatientData {
  readonly name: string;
  readonly document: IIdentityDocument;
  readonly biologicalGender: BiologicalGender;
  readonly maritalStatus?: MaritalStatus;
  readonly birthDate: Date;
  readonly age: number;
  readonly birthCity: string;
  readonly birthDepartment: string;
  readonly birthCountry: string;
  readonly address: IAddress;
  readonly phone: string;
  readonly email?: string;
  readonly educationLevel?: EducationLevel;
  readonly profession?: string;
  readonly affiliationType: AffiliationType;
}
