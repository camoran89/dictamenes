import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de orígenes de contingencia
 */
@Schema({ collection: 'catalog_contingency_origins', timestamps: true })
export class ContingencyOriginCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const ContingencyOriginCatalogSchemaDefinition = SchemaFactory.createForClass(
  ContingencyOriginCatalogSchema,
);