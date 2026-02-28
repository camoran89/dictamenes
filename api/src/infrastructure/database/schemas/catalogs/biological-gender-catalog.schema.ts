import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de géneros biológicos
 */
@Schema({ collection: 'catalog_biological_genders', timestamps: true })
export class BiologicalGenderCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  abbreviation: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const BiologicalGenderCatalogSchemaDefinition = SchemaFactory.createForClass(
  BiologicalGenderCatalogSchema,
);