import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para patología embebida
 */
@Schema({ _id: false })
export class PathologySchema {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  code: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  isCie10: boolean;
}

export const PathologySchemaDefinition = SchemaFactory.createForClass(PathologySchema);
