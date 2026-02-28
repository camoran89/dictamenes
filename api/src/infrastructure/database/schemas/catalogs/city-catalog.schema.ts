import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de ciudades de Colombia
 */
@Schema({ collection: 'catalog_cities', timestamps: true })
export class CityCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  departmentCode: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const CityCatalogSchemaDefinition = SchemaFactory.createForClass(CityCatalogSchema);