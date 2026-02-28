/**
 * Input para actualizar dictamen
 */
export interface IUpdateDictamenInput {
  status?: string;
  currentStage?: string;
  receptionDate?: Date;
  evaluationDate?: Date;
  qualificationReason?: string;
  applicantName?: string;
  receiverData?: any;
  patientData?: any;
  affiliationData?: any;
  clinicalSummary?: string;
  pathologies?: any[];
  specialistConcepts?: any[];
  paraclinicalResults?: any[];
  deficiencies?: any[];
  adultOccupationalRole?: any;
  childOccupationalRole?: any;
  elderlyOccupationalRole?: any;
  otherOccupationalAreas?: any[];
  results?: any;
  receiverSignature?: any;
  doctorSignature?: any;
}
