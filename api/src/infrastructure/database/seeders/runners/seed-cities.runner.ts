import { Model } from 'mongoose';
import { CityCatalogSchema } from '../../schemas/catalogs/city-catalog.schema';
import { CITY_SEED_DATA } from '../data/city-seed.data';

/**
 * Ejecuta el seeding de ciudades
 */
export async function seedCities(
  model: Model<CityCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(CITY_SEED_DATA);
    console.log('✓ Cities seeded successfully');
  } else {
    console.log('→ Cities already exist, skipping...');
  }
}
