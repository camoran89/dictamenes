import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema embebido para items de áreas ocupacionales
 */
@Schema({ _id: false })
export class OtherOccupationalAreaItemCatalogSchema {
  @Prop({ required: true })
  itemCode: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  order: number;
}

export const OtherOccupationalAreaItemCatalogSchemaDefinition = SchemaFactory.createForClass(OtherOccupationalAreaItemCatalogSchema);