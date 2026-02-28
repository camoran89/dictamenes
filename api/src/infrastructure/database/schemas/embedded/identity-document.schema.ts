import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Schema para documento de identidad embebido
 */
@Schema({ _id: false })
export class IdentityDocumentSchema {
  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  number: string;
}

export const IdentityDocumentSchemaDefinition = SchemaFactory.createForClass(IdentityDocumentSchema);
