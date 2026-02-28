import { Model } from 'mongoose';
import { ArlCatalogSchema } from '../../schemas/catalogs/arl-catalog.schema';
import { ARL_SEED_DATA } from '../data/arl-seed.data';

/**
 * Ejecuta el seeding de ARL
 */
export async function seedArl(
  model: Model<ArlCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(ARL_SEED_DATA);
    console.log('✓ ARL seeded successfully');
  } else {
    console.log('→ ARL already exist, skipping...');
  }
}
