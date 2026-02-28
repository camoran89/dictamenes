import { Model } from 'mongoose';
import { OccupationalRoleClassCatalogSchema } from '../../schemas/catalogs/occupational-role-class-catalog.schema';
import { OCCUPATIONAL_ROLE_CLASS_SEED_DATA } from '../data/occupational-role-class-seed.data';

/**
 * Ejecuta el seeding de clases de rol ocupacional
 */
export async function seedOccupationalRoleClasses(
  model: Model<OccupationalRoleClassCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(OCCUPATIONAL_ROLE_CLASS_SEED_DATA);
    console.log('✓ Occupational role classes seeded successfully');
  } else {
    console.log('→ Occupational role classes already exist, skipping...');
  }
}
