import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { OtherOccupationalAreaItemCatalogSchema } from './other-occupational-area-item-catalog.schema';

/**
 * Schema para catálogo de otras áreas ocupacionales (Tablas 6-10)
 */
@Schema({ collection: 'catalog_other_occupational_areas', timestamps: true })
export class OtherOccupationalAreaCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  tableNumber: number;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: [OtherOccupationalAreaItemCatalogSchema], default: [] })
  items: OtherOccupationalAreaItemCatalogSchema[];

  @Prop({ default: true })
  isActive: boolean;
}

export const OtherOccupationalAreaCatalogSchemaDefinition = SchemaFactory.createForClass(OtherOccupationalAreaCatalogSchema);