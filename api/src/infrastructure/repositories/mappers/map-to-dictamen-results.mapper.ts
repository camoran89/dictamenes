import { IDictamenResults } from '../../../domain/interfaces/dictamen-results.interface';
import { DictamenResultsSchema } from '../../database/schemas/embedded/dictamen-results.schema';
import { mapToContingencyOrigin } from './map-to-contingency-origin.mapper';

/**
 * Mapea DictamenResultsSchema a IDictamenResults
 */
export function mapToDictamenResults(doc: DictamenResultsSchema): IDictamenResults {
  return {
    weightedDeficiency: doc.weightedDeficiency,
    occupationalRolesValue: doc.occupationalRolesValue,
    otherOccupationalAreasValue: doc.otherOccupationalAreasValue,
    totalLaborCapacityLoss: doc.totalLaborCapacityLoss,
    qualificationOrigin: mapToContingencyOrigin(doc.qualificationOrigin),
    structuringDate: doc.structuringDate,
    isInvalid: doc.isInvalid,
  };
}
