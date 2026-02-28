import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para dirección embebida
 */
@Schema({ _id: false })
export class AddressSchema {
  @Prop({ required: true })
  street: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  department: string;

  @Prop({ required: true })
  country: string;

  @Prop()
  postalCode?: string;
}

export const AddressSchemaDefinition = SchemaFactory.createForClass(AddressSchema);
