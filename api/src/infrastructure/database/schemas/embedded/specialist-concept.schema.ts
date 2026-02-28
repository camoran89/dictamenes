import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para concepto de especialista embebido
 */
@Schema({ _id: false })
export class SpecialistConceptSchema {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  entityOrResponsible: string;

  @Prop({ required: true })
  concept: string;
}

export const SpecialistConceptSchemaDefinition = SchemaFactory.createForClass(SpecialistConceptSchema);
