import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IdentityDocumentSchema } from './identity-document.schema';

/**
 * Schema para firma embebida
 */
@Schema({ _id: false })
export class SignatureSchema {
  @Prop({ required: true })
  name: string;

  @Prop({ type: IdentityDocumentSchema, required: true })
  document: IdentityDocumentSchema;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  role: string;

  @Prop()
  digitalSignature?: string;
}

export const SignatureSchemaDefinition = SchemaFactory.createForClass(SignatureSchema);
