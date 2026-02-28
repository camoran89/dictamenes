import { IDictamenPatient } from './dictamen-patient.interface';
import { IDictamenDiagnosis } from './dictamen-diagnosis.interface';
import { IDictamenSummary } from './dictamen-summary.interface';

/**
 * Interface para Dictamen
 */
export interface IDictamen {
  id: string;
  dictamenNumber: string;
  dictamenType: string;
  status: string;
  currentStage: string;
  receptionDate?: Date;
  evaluationDate?: Date;
  qualificationReason: string;
  applicantName: string;
  patient?: IDictamenPatient;
  diagnoses?: IDictamenDiagnosis[];
  summary?: IDictamenSummary;
  createdAt: Date;
  updatedAt: Date;
}
