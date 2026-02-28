/**
 * Interfaz para datos de afiliación al sistema de seguridad social
 */
export interface IAffiliationData {
  readonly pensionFundAdministrator?: string;
  readonly healthInsuranceEntity?: string;
  readonly laborRiskAdministrator?: string;
}
