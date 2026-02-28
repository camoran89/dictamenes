import { Model } from 'mongoose';
import { OtherOccupationalAreaCatalogSchema } from '../../schemas/catalogs/other-occupational-area-catalog.schema';
import { OTHER_OCCUPATIONAL_AREA_SEED_DATA } from '../data/other-occupational-area-seed.data';

/**
 * Ejecuta el seeding de otras áreas ocupacionales
 */
export async function seedOtherOccupationalAreas(
  model: Model<OtherOccupationalAreaCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(OTHER_OCCUPATIONAL_AREA_SEED_DATA);
    console.log('✓ Other occupational areas seeded successfully');
  } else {
    console.log('→ Other occupational areas already exist, skipping...');
  }
}
