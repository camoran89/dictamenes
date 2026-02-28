import { Dictamen } from '../../../domain/entities/dictamen.entity';
import { DictamenPersistenceData } from '../interfaces/dictamen-persistence-data.interface';

/**
 * Mapea una entidad Dictamen a datos de persistencia MongoDB
 * @param dictamen - Entidad Dictamen
 * @returns Datos para persistir en MongoDB
 */
export function mapDictamenToDocument(dictamen: Dictamen): DictamenPersistenceData {
  return {
    dictamenNumber: dictamen.dictamenNumber,
    dictamenType: dictamen.dictamenType,
    status: dictamen.status,
    currentStage: dictamen.currentStage,
    receptionDate: dictamen.receptionDate,
    evaluationDate: dictamen.evaluationDate,
    qualificationReason: dictamen.qualificationReason,
    applicantName: dictamen.applicantName,
    receiverData: dictamen.receiverData,
    patientData: dictamen.patientData,
    affiliationData: dictamen.affiliationData,
    clinicalSummary: dictamen.clinicalSummary,
    pathologies: dictamen.pathologies,
    specialistConcepts: dictamen.specialistConcepts,
    paraclinicalResults: dictamen.paraclinicalResults,
    deficiencies: dictamen.deficiencies,
    adultOccupationalRole: dictamen.adultOccupationalRole,
    childOccupationalRole: dictamen.childOccupationalRole,
    elderlyOccupationalRole: dictamen.elderlyOccupationalRole,
    otherOccupationalAreas: dictamen.otherOccupationalAreas,
    results: dictamen.results,
    receiverSignature: dictamen.receiverSignature,
    doctorSignature: dictamen.doctorSignature,
  };
}
