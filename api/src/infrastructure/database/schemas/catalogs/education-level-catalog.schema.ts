import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de niveles educativos
 */
@Schema({ collection: 'catalog_education_levels', timestamps: true })
export class EducationLevelCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  order: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const EducationLevelCatalogSchemaDefinition = SchemaFactory.createForClass(
  EducationLevelCatalogSchema,
);