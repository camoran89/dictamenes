import { ContingencyOrigin } from '../enums/contingency-origin.enum';

/**
 * Interfaz para resultados finales del dictamen
 */
export interface IDictamenResults {
  readonly weightedDeficiency: number;
  readonly occupationalRolesValue: number;
  readonly otherOccupationalAreasValue: number;
  readonly totalLaborCapacityLoss: number;
  readonly qualificationOrigin: ContingencyOrigin;
  readonly structuringDate: Date;
  readonly isInvalid: boolean;
}
