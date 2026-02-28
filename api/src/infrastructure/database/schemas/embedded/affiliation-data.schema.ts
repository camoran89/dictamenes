import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Schema para datos de afiliación embebido
 */
@Schema({ _id: false })
export class AffiliationDataSchema {
  @Prop()
  pensionFundAdministrator?: string;

  @Prop()
  healthInsuranceEntity?: string;

  @Prop()
  laborRiskAdministrator?: string;
}

export const AffiliationDataSchemaDefinition = SchemaFactory.createForClass(AffiliationDataSchema);
