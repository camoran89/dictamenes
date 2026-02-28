import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para rol ocupacional de adultos embebido
 */
@Schema({ _id: false })
export class AdultOccupationalRoleSchema {
  @Prop({ required: true })
  laborRole: number;

  @Prop({ required: true })
  economicSelfSufficiency: number;

  @Prop({ required: true })
  chronologicalAge: number;

  @Prop({ required: true })
  totalOccupationalRoles: number;
}

export const AdultOccupationalRoleSchemaDefinition = SchemaFactory.createForClass(AdultOccupationalRoleSchema);
