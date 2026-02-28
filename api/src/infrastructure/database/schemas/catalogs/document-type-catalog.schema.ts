import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de tipos de documento
 */
@Schema({ collection: 'catalog_document_types', timestamps: true })
export class DocumentTypeCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  abbreviation: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const DocumentTypeCatalogSchemaDefinition = SchemaFactory.createForClass(
  DocumentTypeCatalogSchema,
);