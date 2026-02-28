import { Model } from 'mongoose';
import { EpsCatalogSchema } from '../../schemas/catalogs/eps-catalog.schema';
import { EPS_SEED_DATA } from '../data/eps-seed.data';

/**
 * Ejecuta el seeding de EPS
 */
export async function seedEps(
  model: Model<EpsCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(EPS_SEED_DATA);
    console.log('✓ EPS seeded successfully');
  } else {
    console.log('→ EPS already exist, skipping...');
  }
}
