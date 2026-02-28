import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para configuración del sistema
 */
@Schema({ collection: 'catalog_system_config', timestamps: true })
export class SystemConfigCatalogSchema {
  @Prop({ required: true, unique: true })
  key: string;

  @Prop({ required: true, type: Object })
  value: string | number | boolean;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  category: string;

  @Prop({ default: true })
  isEditable: boolean;

  @Prop({ default: true })
  isActive: boolean;
}

export const SystemConfigCatalogSchemaDefinition = SchemaFactory.createForClass(SystemConfigCatalogSchema);