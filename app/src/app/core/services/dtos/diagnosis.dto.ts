/**
 * Interfaz para diagnóstico
 */
export interface IDiagnosisDto {
  code: string;
  description: string;
  type: string;
  contingencyOrigin: string;
  structuringDate?: string;
}
