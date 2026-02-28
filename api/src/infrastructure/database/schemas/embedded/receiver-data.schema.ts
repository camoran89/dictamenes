import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IdentityDocumentSchema } from './identity-document.schema';
import { AddressSchema } from './address.schema';

/**
 * Schema para datos del receptor embebido
 */
@Schema({ _id: false })
export class ReceiverDataSchema {
  @Prop({ required: true })
  name: string;

  @Prop({ type: IdentityDocumentSchema, required: true })
  document: IdentityDocumentSchema;

  @Prop({ required: true })
  position: string;

  @Prop({ type: AddressSchema, required: true })
  address: AddressSchema;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true })
  email: string;

  @Prop()
  license?: string;
}

export const ReceiverDataSchemaDefinition = SchemaFactory.createForClass(ReceiverDataSchema);
