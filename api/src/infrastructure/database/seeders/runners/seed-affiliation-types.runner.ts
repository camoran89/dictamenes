import { Model } from 'mongoose';
import { AffiliationTypeCatalogSchema } from '../../schemas/catalogs/affiliation-type-catalog.schema';
import { AFFILIATION_TYPE_SEED_DATA } from '../data/affiliation-type-seed.data';

/**
 * Runner para sembrar tipos de afiliación
 */
export async function seedAffiliationTypes(
  model: Model<AffiliationTypeCatalogSchema>,
): Promise<void> {
  for (const item of AFFILIATION_TYPE_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
