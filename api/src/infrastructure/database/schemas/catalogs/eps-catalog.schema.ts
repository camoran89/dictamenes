import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de EPS (Entidad Promotora de Salud)
 */
@Schema({ collection: 'catalog_eps', timestamps: true })
export class EpsCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  nit: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  regime: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const EpsCatalogSchemaDefinition = SchemaFactory.createForClass(EpsCatalogSchema);