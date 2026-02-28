/**
 * Interface para datos del paciente en un dictamen
 */
export interface IDictamenPatient {
  firstName: string;
  lastName: string;
  documentType: string;
  documentNumber: string;
  birthDate: Date;
  gender: string;
}
