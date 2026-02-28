import { DictamenDocument } from '../../database/schemas';
import { Dictamen } from '../../../domain/entities/dictamen.entity';
import { mapToDictamenType } from './map-to-dictamen-type.mapper';
import { mapToDictamenStatus } from './map-to-dictamen-status.mapper';
import { mapToDictamenStage } from './map-to-dictamen-stage.mapper';
import { mapToQualificationReason } from './map-to-qualification-reason.mapper';
import { mapToReceiverData } from './map-to-receiver-data.mapper';
import { mapToPatientData } from './map-to-patient-data.mapper';
import { mapToDeficiency } from './map-to-deficiency.mapper';
import { mapToChildOccupationalRole } from './map-to-child-occupational-role.mapper';
import { mapToElderlyOccupationalRole } from './map-to-elderly-occupational-role.mapper';
import { mapToOtherOccupationalAreaValue } from './map-to-other-occupational-area-value.mapper';
import { mapToDictamenResults } from './map-to-dictamen-results.mapper';
import { mapToSignature } from './map-to-signature.mapper';

/**
 * Mapea un documento MongoDB a entidad Dictamen
 * @param doc - Documento de MongoDB
 * @returns Entidad Dictamen
 */
export function mapDocumentToDictamen(doc: DictamenDocument): Dictamen {
  const mongoDoc = doc as DictamenDocument & { createdAt: Date; updatedAt: Date };
  
  return Dictamen.create({
    id: doc._id.toString(),
    dictamenNumber: doc.dictamenNumber,
    dictamenType: mapToDictamenType(doc.dictamenType),
    status: mapToDictamenStatus(doc.status),
    currentStage: mapToDictamenStage(doc.currentStage),
    createdAt: mongoDoc.createdAt,
    updatedAt: mongoDoc.updatedAt,
    receptionDate: doc.receptionDate,
    evaluationDate: doc.evaluationDate,
    qualificationReason: mapToQualificationReason(doc.qualificationReason),
    applicantName: doc.applicantName,
    receiverData: mapToReceiverData(doc.receiverData),
    patientData: mapToPatientData(doc.patientData),
    affiliationData: doc.affiliationData,
    clinicalSummary: doc.clinicalSummary,
    pathologies: doc.pathologies || [],
    specialistConcepts: doc.specialistConcepts || [],
    paraclinicalResults: doc.paraclinicalResults || [],
    deficiencies: (doc.deficiencies || []).map(mapToDeficiency),
    adultOccupationalRole: doc.adultOccupationalRole,
    childOccupationalRole: doc.childOccupationalRole ? mapToChildOccupationalRole(doc.childOccupationalRole) : undefined,
    elderlyOccupationalRole: doc.elderlyOccupationalRole ? mapToElderlyOccupationalRole(doc.elderlyOccupationalRole) : undefined,
    otherOccupationalAreas: doc.otherOccupationalAreas ? doc.otherOccupationalAreas.map(mapToOtherOccupationalAreaValue) : undefined,
    results: doc.results ? mapToDictamenResults(doc.results) : undefined,
    receiverSignature: doc.receiverSignature ? mapToSignature(doc.receiverSignature) : undefined,
    doctorSignature: doc.doctorSignature ? mapToSignature(doc.doctorSignature) : undefined,
  });
}

