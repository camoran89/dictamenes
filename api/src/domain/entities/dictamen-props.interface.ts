import { DictamenType } from '../enums/dictamen-type.enum';
import { DictamenStatus } from '../enums/dictamen-status.enum';
import { DictamenStage } from '../enums/dictamen-stage.enum';
import { QualificationReason } from '../enums/qualification-reason.enum';
import { ContingencyOrigin } from '../enums/contingency-origin.enum';
import { IReceiverData } from '../interfaces/receiver-data.interface';
import { IPatientData } from '../interfaces/patient-data.interface';
import { IAffiliationData } from '../interfaces/affiliation-data.interface';
import { IPathology } from '../interfaces/pathology.interface';
import { ISpecialistConcept } from '../interfaces/specialist-concept.interface';
import { IParaclinicalResult } from '../interfaces/paraclinical-result.interface';
import { IDeficiency } from '../interfaces/deficiency.interface';
import { IAdultOccupationalRole } from '../interfaces/adult-occupational-role.interface';
import { IChildOccupationalRole } from '../interfaces/child-occupational-role.interface';
import { IElderlyOccupationalRole } from '../interfaces/elderly-occupational-role.interface';
import { IOtherOccupationalAreaValue } from '../interfaces/other-occupational-area-value.interface';
import { IDictamenResults } from '../interfaces/dictamen-results.interface';
import { ISignature } from '../interfaces/signature.interface';
import { DictamenId } from '../types/dictamen-id.type';
import { DictamenNumber } from '../types/dictamen-number.type';

/**
 * Propiedades de la entidad Dictamen
 */
export interface DictamenProps {
  id?: DictamenId;
  dictamenNumber: DictamenNumber;
  dictamenType: DictamenType;
  status: DictamenStatus;
  currentStage: DictamenStage;
  createdAt: Date;
  updatedAt: Date;
  receptionDate?: Date;
  evaluationDate?: Date;
  qualificationReason: QualificationReason;
  applicantName: string;
  receiverData: IReceiverData;
  patientData: IPatientData;
  affiliationData: IAffiliationData;
  clinicalSummary: string;
  pathologies: IPathology[];
  specialistConcepts: ISpecialistConcept[];
  paraclinicalResults: IParaclinicalResult[];
  deficiencies: IDeficiency[];
  adultOccupationalRole?: IAdultOccupationalRole;
  childOccupationalRole?: IChildOccupationalRole;
  elderlyOccupationalRole?: IElderlyOccupationalRole;
  otherOccupationalAreas?: IOtherOccupationalAreaValue[];
  results?: IDictamenResults;
  receiverSignature?: ISignature;
  doctorSignature?: ISignature;
}
