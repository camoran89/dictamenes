import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de capítulos de deficiencia
 */
@Schema({ collection: 'catalog_deficiency_chapters', timestamps: true })
export class DeficiencyChapterCatalogSchema {
  @Prop({ required: true, unique: true })
  code: number;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const DeficiencyChapterCatalogSchemaDefinition = SchemaFactory.createForClass(DeficiencyChapterCatalogSchema);