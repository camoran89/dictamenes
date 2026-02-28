import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IdentityDocumentSchema } from './identity-document.schema';
import { AddressSchema } from './address.schema';

/**
 * Schema para datos del paciente embebido
 */
@Schema({ _id: false })
export class PatientDataSchema {
  @Prop({ required: true })
  name: string;

  @Prop({ type: IdentityDocumentSchema, required: true })
  document: IdentityDocumentSchema;

  @Prop({ required: true })
  biologicalGender: string;

  @Prop()
  maritalStatus?: string;

  @Prop({ required: true })
  birthDate: Date;

  @Prop({ required: true })
  age: number;

  @Prop({ required: true })
  birthCity: string;

  @Prop({ required: true })
  birthDepartment: string;

  @Prop({ required: true })
  birthCountry: string;

  @Prop({ type: AddressSchema, required: true })
  address: AddressSchema;

  @Prop({ required: true })
  phone: string;

  @Prop()
  email?: string;

  @Prop()
  educationLevel?: string;

  @Prop()
  profession?: string;

  @Prop({ required: true })
  affiliationType: string;
}

export const PatientDataSchemaDefinition = SchemaFactory.createForClass(PatientDataSchema);
