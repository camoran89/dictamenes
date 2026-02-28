import { Model } from 'mongoose';
import { QualificationReasonCatalogSchema } from '../../schemas/catalogs/qualification-reason-catalog.schema';
import { QUALIFICATION_REASON_SEED_DATA } from '../data/qualification-reason-seed.data';

/**
 * Runner para sembrar razones de calificación
 */
export async function seedQualificationReasons(
  model: Model<QualificationReasonCatalogSchema>,
): Promise<void> {
  for (const item of QUALIFICATION_REASON_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
