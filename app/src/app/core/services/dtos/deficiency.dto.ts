/**
 * Interfaz para deficiencia
 */
export interface IDeficiencyDto {
  chapterCode: string;
  categoryCode?: string;
  description: string;
  severityGradeCode: string;
  percentage: number;
  combinedPercentage?: number;
}
