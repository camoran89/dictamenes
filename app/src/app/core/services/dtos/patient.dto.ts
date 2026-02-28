/**
 * Interfaz para datos del paciente
 */
export interface IPatientDto {
  firstName: string;
  secondName?: string;
  firstLastName: string;
  secondLastName?: string;
  documentType: string;
  documentNumber: string;
  birthDate: string;
  biologicalGender: string;
  maritalStatus?: string;
  educationLevel?: string;
  occupation?: string;
  address?: string;
  departmentCode?: string;
  cityCode?: string;
  phone?: string;
  email?: string;
}
