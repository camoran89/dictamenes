import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para valor de otras áreas ocupacionales embebido
 */
@Schema({ _id: false })
export class OtherOccupationalAreaValueSchema {
  @Prop({ required: true })
  area: string;

  @Prop({ type: [Number], required: true })
  values: number[];

  @Prop({ required: true })
  total: number;
}

export const OtherOccupationalAreaValueSchemaDefinition = SchemaFactory.createForClass(OtherOccupationalAreaValueSchema);
