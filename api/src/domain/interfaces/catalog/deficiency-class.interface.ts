import { IDeficiencyGrade } from './deficiency-grade.interface';

/**
 * Interfaz para clase de deficiencia en BD
 */
export interface IDeficiencyClass {
  readonly classNumber: number;
  readonly minPercentage: number;
  readonly maxPercentage: number;
  readonly description: string;
  readonly grades: IDeficiencyGrade[];
}
