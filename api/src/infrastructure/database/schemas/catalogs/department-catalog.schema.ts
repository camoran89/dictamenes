import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de departamentos de Colombia
 */
@Schema({ collection: 'catalog_departments', timestamps: true })
export class DepartmentCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const DepartmentCatalogSchemaDefinition = SchemaFactory.createForClass(DepartmentCatalogSchema);