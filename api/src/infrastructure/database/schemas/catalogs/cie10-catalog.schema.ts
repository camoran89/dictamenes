import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de códigos CIE-10
 */
@Schema({ collection: 'catalog_cie10', timestamps: true })
export class Cie10CatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  chapterCode: string;

  @Prop({ required: true })
  chapterName: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const Cie10CatalogSchemaDefinition = SchemaFactory.createForClass(Cie10CatalogSchema);