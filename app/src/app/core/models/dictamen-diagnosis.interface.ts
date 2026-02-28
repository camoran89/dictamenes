/**
 * Interface para diagnóstico en un dictamen
 */
export interface IDictamenDiagnosis {
  cie10Code: string;
  description: string;
  isPrincipal: boolean;
  originId?: string;
  structuredDate?: Date;
}
