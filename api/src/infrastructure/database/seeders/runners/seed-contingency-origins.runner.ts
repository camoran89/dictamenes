import { Model } from 'mongoose';
import { ContingencyOriginCatalogSchema } from '../../schemas/catalogs/contingency-origin-catalog.schema';
import { CONTINGENCY_ORIGIN_SEED_DATA } from '../data/contingency-origin-seed.data';

/**
 * Runner para sembrar orígenes de contingencia
 */
export async function seedContingencyOrigins(
  model: Model<ContingencyOriginCatalogSchema>,
): Promise<void> {
  for (const item of CONTINGENCY_ORIGIN_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
