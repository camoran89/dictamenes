import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

/**
 * Esquema de MongoDB para el catálogo de estados de dictamen
 */
@Schema({ collection: 'catalog_dictamen_statuses', timestamps: true })
export class DictamenStatusCatalogSchema extends Document {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  order: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const DictamenStatusCatalogSchemaDefinition = SchemaFactory.createForClass(
  DictamenStatusCatalogSchema,
);