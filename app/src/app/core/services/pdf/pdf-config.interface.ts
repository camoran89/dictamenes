/**
 * Configuración del documento PDF
 */
export interface IPdfConfig {
  title: string;
  dictamenNumber?: string;
  dictamenType?: string;
  subtitle?: string;
  date?: Date;
  headerLogo?: string;
  institutionName?: string;
  institutionNit?: string;
}
