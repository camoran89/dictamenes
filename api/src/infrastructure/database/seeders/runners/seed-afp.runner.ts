import { Model } from 'mongoose';
import { AfpCatalogSchema } from '../../schemas/catalogs/afp-catalog.schema';
import { AFP_SEED_DATA } from '../data/afp-seed.data';

/**
 * Ejecuta el seeding de AFP
 */
export async function seedAfp(
  model: Model<AfpCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(AFP_SEED_DATA);
    console.log('✓ AFP seeded successfully');
  } else {
    console.log('→ AFP already exist, skipping...');
  }
}
