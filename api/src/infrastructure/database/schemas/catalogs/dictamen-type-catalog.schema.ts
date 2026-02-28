import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de tipos de dictamen
 */
@Schema({ collection: 'catalog_dictamen_types', timestamps: true })
export class DictamenTypeCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  minAge: number;

  @Prop({ required: true })
  maxAge: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const DictamenTypeCatalogSchemaDefinition = SchemaFactory.createForClass(
  DictamenTypeCatalogSchema,
);