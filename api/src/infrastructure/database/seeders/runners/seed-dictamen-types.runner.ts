import { Model } from 'mongoose';
import { DictamenTypeCatalogSchema } from '../../schemas/catalogs/dictamen-type-catalog.schema';
import { DICTAMEN_TYPE_SEED_DATA } from '../data/dictamen-type-seed.data';

/**
 * Runner para sembrar tipos de dictamen
 */
export async function seedDictamenTypes(
  model: Model<DictamenTypeCatalogSchema>,
): Promise<void> {
  for (const item of DICTAMEN_TYPE_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
