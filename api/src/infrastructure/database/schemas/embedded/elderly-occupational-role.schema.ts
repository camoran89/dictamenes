import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para rol ocupacional de adultos mayores embebido
 */
@Schema({ _id: false })
export class ElderlyOccupationalRoleSchema {
  @Prop({ required: true })
  roleClass: string;

  @Prop({ required: true })
  roleCategory: string;

  @Prop({ required: true })
  maxPercentage: number;

  @Prop({ required: true })
  assignedValue: number;
}

export const ElderlyOccupationalRoleSchemaDefinition = SchemaFactory.createForClass(ElderlyOccupationalRoleSchema);
