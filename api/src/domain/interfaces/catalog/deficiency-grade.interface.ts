/**
 * Interfaz para grado de deficiencia en BD
 */
export interface IDeficiencyGrade {
  readonly gradeCode: string;
  readonly gradeName: string;
  readonly percentage: number;
}
