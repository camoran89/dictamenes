import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ReceiverDataSchema } from './embedded/receiver-data.schema';
import { PatientDataSchema } from './embedded/patient-data.schema';
import { AffiliationDataSchema } from './embedded/affiliation-data.schema';
import { PathologySchema } from './embedded/pathology.schema';
import { SpecialistConceptSchema } from './embedded/specialist-concept.schema';
import { ParaclinicalResultSchema } from './embedded/paraclinical-result.schema';
import { DeficiencySchema } from './embedded/deficiency.schema';
import { AdultOccupationalRoleSchema } from './embedded/adult-occupational-role.schema';
import { ChildOccupationalRoleSchema } from './embedded/child-occupational-role.schema';
import { ElderlyOccupationalRoleSchema } from './embedded/elderly-occupational-role.schema';
import { OtherOccupationalAreaValueSchema } from './embedded/other-occupational-area-value.schema';
import { DictamenResultsSchema } from './embedded/dictamen-results.schema';
import { SignatureSchema } from './embedded/signature.schema';

/**
 * Schema principal para Dictamen
 */
@Schema({ collection: 'dictamenes', timestamps: true })
export class DictamenSchema {
  @Prop({ required: true, unique: true })
  dictamenNumber: string;

  @Prop({ required: true })
  dictamenType: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  currentStage: string;

  @Prop()
  receptionDate?: Date;

  @Prop()
  evaluationDate?: Date;

  @Prop({ required: true })
  qualificationReason: string;

  @Prop({ required: true })
  applicantName: string;

  @Prop({ type: ReceiverDataSchema, required: true })
  receiverData: ReceiverDataSchema;

  @Prop({ type: PatientDataSchema, required: true })
  patientData: PatientDataSchema;

  @Prop({ type: AffiliationDataSchema, required: true })
  affiliationData: AffiliationDataSchema;

  @Prop({ required: true })
  clinicalSummary: string;

  @Prop({ type: [PathologySchema], default: [] })
  pathologies: PathologySchema[];

  @Prop({ type: [SpecialistConceptSchema], default: [] })
  specialistConcepts: SpecialistConceptSchema[];

  @Prop({ type: [ParaclinicalResultSchema], default: [] })
  paraclinicalResults: ParaclinicalResultSchema[];

  @Prop({ type: [DeficiencySchema], default: [] })
  deficiencies: DeficiencySchema[];

  @Prop({ type: AdultOccupationalRoleSchema })
  adultOccupationalRole?: AdultOccupationalRoleSchema;

  @Prop({ type: ChildOccupationalRoleSchema })
  childOccupationalRole?: ChildOccupationalRoleSchema;

  @Prop({ type: ElderlyOccupationalRoleSchema })
  elderlyOccupationalRole?: ElderlyOccupationalRoleSchema;

  @Prop({ type: [OtherOccupationalAreaValueSchema] })
  otherOccupationalAreas?: OtherOccupationalAreaValueSchema[];

  @Prop({ type: DictamenResultsSchema })
  results?: DictamenResultsSchema;

  @Prop({ type: SignatureSchema })
  receiverSignature?: SignatureSchema;

  @Prop({ type: SignatureSchema })
  doctorSignature?: SignatureSchema;
}

export const DictamenSchemaDefinition = SchemaFactory.createForClass(DictamenSchema);
