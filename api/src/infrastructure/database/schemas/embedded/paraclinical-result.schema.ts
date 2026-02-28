import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para resultado paraclínico embebido
 */
@Schema({ _id: false })
export class ParaclinicalResultSchema {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  examType: string;

  @Prop({ required: true })
  result: string;
}

export const ParaclinicalResultSchemaDefinition = SchemaFactory.createForClass(ParaclinicalResultSchema);
