import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para rol ocupacional de niños embebido
 */
@Schema({ _id: false })
export class ChildOccupationalRoleSchema {
  @Prop({ required: true })
  roleClass: string;

  @Prop({ required: true })
  roleCategory: string;

  @Prop({ required: true })
  maxPercentage: number;

  @Prop({ required: true })
  assignedValue: number;
}

export const ChildOccupationalRoleSchemaDefinition = SchemaFactory.createForClass(ChildOccupationalRoleSchema);
