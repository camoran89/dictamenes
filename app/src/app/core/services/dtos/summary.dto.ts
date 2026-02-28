/**
 * Interfaz para resumen del dictamen
 */
export interface ISummaryDto {
  totalDeficiencyPercentage: number;
  roleOccupationalPercentage: number;
  totalPclPercentage: number;
  structuringDate: string;
  observations?: string;
  recommendations?: string;
}
