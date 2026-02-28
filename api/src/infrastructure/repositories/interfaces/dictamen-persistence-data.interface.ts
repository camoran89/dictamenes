/**
 * Interfaz que representa los datos del dictamen para persistencia
 */
export interface DictamenPersistenceData {
  dictamenNumber: string;
  dictamenType: string;
  status: string;
  currentStage: string;
  receptionDate?: Date;
  evaluationDate?: Date;
  qualificationReason: string;
  applicantName: string;
  receiverData: unknown;
  patientData: unknown;
  affiliationData: unknown;
  clinicalSummary: string;
  pathologies: unknown[];
  specialistConcepts: unknown[];
  paraclinicalResults: unknown[];
  deficiencies: unknown[];
  adultOccupationalRole?: unknown;
  childOccupationalRole?: unknown;
  elderlyOccupationalRole?: unknown;
  otherOccupationalAreas?: unknown[];
  results?: unknown;
  receiverSignature?: unknown;
  doctorSignature?: unknown;
}
