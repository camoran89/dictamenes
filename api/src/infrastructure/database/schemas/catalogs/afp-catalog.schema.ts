import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de AFP (Administradora de Fondos de Pensiones)
 */
@Schema({ collection: 'catalog_afp', timestamps: true })
export class AfpCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  nit: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  type: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const AfpCatalogSchemaDefinition = SchemaFactory.createForClass(AfpCatalogSchema);