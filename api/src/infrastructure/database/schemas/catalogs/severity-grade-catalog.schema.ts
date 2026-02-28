import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de grados de severidad
 */
@Schema({ collection: 'catalog_severity_grades', timestamps: true })
export class SeverityGradeCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  order: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const SeverityGradeCatalogSchemaDefinition = SchemaFactory.createForClass(SeverityGradeCatalogSchema);