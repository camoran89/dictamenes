import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para resultados del dictamen embebido
 */
@Schema({ _id: false })
export class DictamenResultsSchema {
  @Prop({ required: true })
  weightedDeficiency: number;

  @Prop({ required: true })
  occupationalRolesValue: number;

  @Prop({ required: true })
  otherOccupationalAreasValue: number;

  @Prop({ required: true })
  totalLaborCapacityLoss: number;

  @Prop({ required: true })
  qualificationOrigin: string;

  @Prop({ required: true })
  structuringDate: Date;

  @Prop({ required: true })
  isInvalid: boolean;
}

export const DictamenResultsSchemaDefinition = SchemaFactory.createForClass(DictamenResultsSchema);
