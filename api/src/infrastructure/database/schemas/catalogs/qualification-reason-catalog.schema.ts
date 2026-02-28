import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de razones de calificación
 */
@Schema({ collection: 'catalog_qualification_reasons', timestamps: true })
export class QualificationReasonCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const QualificationReasonCatalogSchemaDefinition = SchemaFactory.createForClass(
  QualificationReasonCatalogSchema,
);