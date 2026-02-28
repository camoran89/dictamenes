/**
 * Interfaz para datos del solicitante
 */
export interface IApplicantDto {
  name: string;
  documentType: string;
  documentNumber: string;
  address?: string;
  phone?: string;
  email?: string;
  relationship?: string;
}
