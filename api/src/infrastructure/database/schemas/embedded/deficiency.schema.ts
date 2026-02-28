import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para deficiencia embebida
 */
@Schema({ _id: false })
export class DeficiencySchema {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  chapter: number;

  @Prop({ required: true })
  section: string;

  @Prop()
  subsection?: string;

  @Prop({ required: true })
  table: string;

  @Prop({ required: true })
  classValue: number;

  @Prop({ required: true })
  severityGrade: string;

  @Prop({ required: true })
  totalDeficiency: number;

  @Prop({ required: true })
  weightedDeficiency: number;
}

export const DeficiencySchemaDefinition = SchemaFactory.createForClass(DeficiencySchema);
