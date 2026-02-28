import { Model } from 'mongoose';
import { MaritalStatusCatalogSchema } from '../../schemas/catalogs/marital-status-catalog.schema';
import { MARITAL_STATUS_SEED_DATA } from '../data/marital-status-seed.data';

/**
 * Runner para sembrar estados civiles
 */
export async function seedMaritalStatuses(
  model: Model<MaritalStatusCatalogSchema>,
): Promise<void> {
  for (const item of MARITAL_STATUS_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
