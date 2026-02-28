/**
 * Interface para resumen de dictamen
 */
export interface IDictamenSummary {
  pcl: number;
  deficiencyTotal: number;
  roleOccupationalTotal: number;
  origin: string;
  conclusions: string;
  observations?: string;
  recommendations?: string;
}
