import { Model } from 'mongoose';
import { DictamenStatusCatalogSchema } from '../../schemas/catalogs/dictamen-status-catalog.schema';
import { DICTAMEN_STATUS_SEED_DATA } from '../data/dictamen-status-seed.data';

/**
 * Runner para sembrar estados de dictamen
 */
export async function seedDictamenStatuses(
  model: Model<DictamenStatusCatalogSchema>,
): Promise<void> {
  for (const item of DICTAMEN_STATUS_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
