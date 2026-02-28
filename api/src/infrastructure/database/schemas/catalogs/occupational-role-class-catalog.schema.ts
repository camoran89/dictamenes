import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
/**
 * Schema para catálogo de clases de rol ocupacional
 */
@Schema({ collection: 'catalog_occupational_role_classes', timestamps: true })
export class OccupationalRoleClassCatalogSchema {
  @Prop({ required: true, unique: true })
  code: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  maxPercentage: number;

  @Prop({ type: [String], required: true })
  applicableTo: string[];

  @Prop({ required: true })
  order: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const OccupationalRoleClassCatalogSchemaDefinition = SchemaFactory.createForClass(OccupationalRoleClassCatalogSchema);