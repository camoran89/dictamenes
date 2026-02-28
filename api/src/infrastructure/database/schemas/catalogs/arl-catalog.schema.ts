import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de ARL (Administradora de Riesgos Laborales)
 */
@Schema({ collection: 'catalog_arl', timestamps: true })
export class ArlCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  nit: string;

  @Prop({ required: true })
  name: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const ArlCatalogSchemaDefinition = SchemaFactory.createForClass(ArlCatalogSchema);