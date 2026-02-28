import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de estados civiles
 */
@Schema({ collection: 'catalog_marital_statuses', timestamps: true })
export class MaritalStatusCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const MaritalStatusCatalogSchemaDefinition = SchemaFactory.createForClass(
  MaritalStatusCatalogSchema,
);