import { ContingencyOrigin } from '../../../domain/enums/contingency-origin.enum';

/**
 * DTO para resultados finales del dictamen
 */
export class DictamenResultsDto {
  weightedDeficiency: number;
  occupationalRolesValue: number;
  otherOccupationalAreasValue: number;
  totalLaborCapacityLoss: number;
  qualificationOrigin: ContingencyOrigin;
  structuringDate: Date;
  isInvalid: boolean;
}
