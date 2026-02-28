import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de tipos de afiliación
 */
@Schema({ collection: 'catalog_affiliation_types', timestamps: true })
export class AffiliationTypeCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const AffiliationTypeCatalogSchemaDefinition = SchemaFactory.createForClass(
  AffiliationTypeCatalogSchema,
);