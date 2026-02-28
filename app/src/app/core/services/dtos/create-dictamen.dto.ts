import { IApplicantDto } from './applicant.dto';
import { IPatientDto } from './patient.dto';
import { IAffiliationDataDto } from './affiliation-data.dto';
import { IAnamnesisDto } from './anamnesis.dto';
import { IPhysicalExamDto } from './physical-exam.dto';
import { IDiagnosisDto } from './diagnosis.dto';
import { IDeficiencyDto } from './deficiency.dto';
import { IRoleOccupationalDto } from './role-occupational.dto';
import { ISummaryDto } from './summary.dto';

/**
 * DTO para crear un dictamen
 */
export interface ICreateDictamenDto {
  dictamenType: string;
  qualificationReason: string;
  receptionDate?: string;
  evaluationDate?: string;
  applicant?: IApplicantDto;
  patient?: IPatientDto;
  affiliationData?: IAffiliationDataDto;
  anamnesis?: IAnamnesisDto;
  physicalExam?: IPhysicalExamDto;
  diagnoses?: IDiagnosisDto[];
  deficiencies?: IDeficiencyDto[];
  roleOccupational?: IRoleOccupationalDto;
  summary?: ISummaryDto;
}
