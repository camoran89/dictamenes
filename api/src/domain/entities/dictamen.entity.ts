import { DictamenProps } from './dictamen-props.interface';
import { DictamenType } from '../enums/dictamen-type.enum';
import { DictamenStatus } from '../enums/dictamen-status.enum';
import { DictamenStage } from '../enums/dictamen-stage.enum';
import { QualificationReason } from '../enums/qualification-reason.enum';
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
import { AGE_LIMITS } from '../constants/age-limits.const';
import { INVALIDITY_THRESHOLD } from '../constants/invalidity-threshold.const';

/**
 * Entidad principal del Dictamen Médico
 */
export class Dictamen {
  private _id?: DictamenId;
  private _dictamenNumber: DictamenNumber;
  private _dictamenType: DictamenType;
  private _status: DictamenStatus;
  private _currentStage: DictamenStage;
  private _createdAt: Date;
  private _updatedAt: Date;
  private _receptionDate?: Date;
  private _evaluationDate?: Date;
  private _qualificationReason: QualificationReason;
  private _applicantName: string;
  private _receiverData: IReceiverData;
  private _patientData: IPatientData;
  private _affiliationData: IAffiliationData;
  private _clinicalSummary: string;
  private _pathologies: IPathology[];
  private _specialistConcepts: ISpecialistConcept[];
  private _paraclinicalResults: IParaclinicalResult[];
  private _deficiencies: IDeficiency[];
  private _adultOccupationalRole?: IAdultOccupationalRole;
  private _childOccupationalRole?: IChildOccupationalRole;
  private _elderlyOccupationalRole?: IElderlyOccupationalRole;
  private _otherOccupationalAreas?: IOtherOccupationalAreaValue[];
  private _results?: IDictamenResults;
  private _receiverSignature?: ISignature;
  private _doctorSignature?: ISignature;

  private constructor(props: DictamenProps) {
    this._id = props.id;
    this._dictamenNumber = props.dictamenNumber;
    this._dictamenType = props.dictamenType;
    this._status = props.status;
    this._currentStage = props.currentStage;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
    this._receptionDate = props.receptionDate;
    this._evaluationDate = props.evaluationDate;
    this._qualificationReason = props.qualificationReason;
    this._applicantName = props.applicantName;
    this._receiverData = props.receiverData;
    this._patientData = props.patientData;
    this._affiliationData = props.affiliationData;
    this._clinicalSummary = props.clinicalSummary;
    this._pathologies = props.pathologies;
    this._specialistConcepts = props.specialistConcepts;
    this._paraclinicalResults = props.paraclinicalResults;
    this._deficiencies = props.deficiencies;
    this._adultOccupationalRole = props.adultOccupationalRole;
    this._childOccupationalRole = props.childOccupationalRole;
    this._elderlyOccupationalRole = props.elderlyOccupationalRole;
    this._otherOccupationalAreas = props.otherOccupationalAreas;
    this._results = props.results;
    this._receiverSignature = props.receiverSignature;
    this._doctorSignature = props.doctorSignature;
  }

  public static create(props: DictamenProps): Dictamen {
    const dictamenType = Dictamen.determineDictamenType(props.patientData.age);
    return new Dictamen({
      ...props,
      dictamenType,
    });
  }

  public static determineDictamenType(age: number): DictamenType {
    if (age <= AGE_LIMITS.CHILDREN_MAX) {
      return DictamenType.CHILDREN;
    }
    if (age >= AGE_LIMITS.ADULT_MIN && age <= AGE_LIMITS.ADULT_MAX) {
      return DictamenType.ADULT;
    }
    return DictamenType.ELDERLY;
  }

  // Getters
  public get id(): DictamenId | undefined {
    return this._id;
  }

  public get dictamenNumber(): DictamenNumber {
    return this._dictamenNumber;
  }

  public get dictamenType(): DictamenType {
    return this._dictamenType;
  }

  public get status(): DictamenStatus {
    return this._status;
  }

  public get currentStage(): DictamenStage {
    return this._currentStage;
  }

  public get createdAt(): Date {
    return this._createdAt;
  }

  public get updatedAt(): Date {
    return this._updatedAt;
  }

  public get receptionDate(): Date | undefined {
    return this._receptionDate;
  }

  public get evaluationDate(): Date | undefined {
    return this._evaluationDate;
  }

  public get qualificationReason(): QualificationReason {
    return this._qualificationReason;
  }

  public get applicantName(): string {
    return this._applicantName;
  }

  public get receiverData(): IReceiverData {
    return this._receiverData;
  }

  public get patientData(): IPatientData {
    return this._patientData;
  }

  public get affiliationData(): IAffiliationData {
    return this._affiliationData;
  }

  public get clinicalSummary(): string {
    return this._clinicalSummary;
  }

  public get pathologies(): IPathology[] {
    return this._pathologies;
  }

  public get specialistConcepts(): ISpecialistConcept[] {
    return this._specialistConcepts;
  }

  public get paraclinicalResults(): IParaclinicalResult[] {
    return this._paraclinicalResults;
  }

  public get deficiencies(): IDeficiency[] {
    return this._deficiencies;
  }

  public get adultOccupationalRole(): IAdultOccupationalRole | undefined {
    return this._adultOccupationalRole;
  }

  public get childOccupationalRole(): IChildOccupationalRole | undefined {
    return this._childOccupationalRole;
  }

  public get elderlyOccupationalRole(): IElderlyOccupationalRole | undefined {
    return this._elderlyOccupationalRole;
  }

  public get otherOccupationalAreas(): IOtherOccupationalAreaValue[] | undefined {
    return this._otherOccupationalAreas;
  }

  public get results(): IDictamenResults | undefined {
    return this._results;
  }

  public get receiverSignature(): ISignature | undefined {
    return this._receiverSignature;
  }

  public get doctorSignature(): ISignature | undefined {
    return this._doctorSignature;
  }

  public isInvalid(): boolean {
    if (!this._results) {
      return false;
    }
    return this._results.totalLaborCapacityLoss >= INVALIDITY_THRESHOLD;
  }

  public toProps(): DictamenProps {
    return {
      id: this._id,
      dictamenNumber: this._dictamenNumber,
      dictamenType: this._dictamenType,
      status: this._status,
      currentStage: this._currentStage,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      receptionDate: this._receptionDate,
      evaluationDate: this._evaluationDate,
      qualificationReason: this._qualificationReason,
      applicantName: this._applicantName,
      receiverData: this._receiverData,
      patientData: this._patientData,
      affiliationData: this._affiliationData,
      clinicalSummary: this._clinicalSummary,
      pathologies: this._pathologies,
      specialistConcepts: this._specialistConcepts,
      paraclinicalResults: this._paraclinicalResults,
      deficiencies: this._deficiencies,
      adultOccupationalRole: this._adultOccupationalRole,
      childOccupationalRole: this._childOccupationalRole,
      elderlyOccupationalRole: this._elderlyOccupationalRole,
      otherOccupationalAreas: this._otherOccupationalAreas,
      results: this._results,
      receiverSignature: this._receiverSignature,
      doctorSignature: this._doctorSignature,
    };
  }
}
