import { DictamenType } from '../../../domain/enums/dictamen-type.enum';
import { DictamenStatus } from '../../../domain/enums/dictamen-status.enum';
import { DictamenStage } from '../../../domain/enums/dictamen-stage.enum';
import { QualificationReason } from '../../../domain/enums/qualification-reason.enum';
import { ReceiverDataDto } from './receiver-data.dto';
import { PatientDataDto } from './patient-data.dto';
import { AffiliationDataDto } from './affiliation-data.dto';
import { PathologyDto } from './pathology.dto';
import { SpecialistConceptDto } from './specialist-concept.dto';
import { ParaclinicalResultDto } from './paraclinical-result.dto';
import { DeficiencyDto } from './deficiency.dto';
import { AdultOccupationalRoleDto } from './adult-occupational-role.dto';
import { ChildOccupationalRoleDto } from './child-occupational-role.dto';
import { ElderlyOccupationalRoleDto } from './elderly-occupational-role.dto';
import { OtherOccupationalAreaValueDto } from './other-occupational-area-value.dto';
import { DictamenResultsDto } from './dictamen-results.dto';
import { SignatureDto } from './signature.dto';

/**
 * DTO de respuesta para un dictamen
 */
export class DictamenResponseDto {
  id: string;
  dictamenNumber: string;
  dictamenType: DictamenType;
  status: DictamenStatus;
  currentStage: DictamenStage;
  createdAt: Date;
  updatedAt: Date;
  receptionDate?: Date;
  evaluationDate?: Date;
  qualificationReason: QualificationReason;
  applicantName: string;
  receiverData: ReceiverDataDto;
  patientData: PatientDataDto;
  affiliationData: AffiliationDataDto;
  clinicalSummary: string;
  pathologies: PathologyDto[];
  specialistConcepts: SpecialistConceptDto[];
  paraclinicalResults: ParaclinicalResultDto[];
  deficiencies: DeficiencyDto[];
  adultOccupationalRole?: AdultOccupationalRoleDto;
  childOccupationalRole?: ChildOccupationalRoleDto;
  elderlyOccupationalRole?: ElderlyOccupationalRoleDto;
  otherOccupationalAreas?: OtherOccupationalAreaValueDto[];
  results?: DictamenResultsDto;
  receiverSignature?: SignatureDto;
  doctorSignature?: SignatureDto;
}
