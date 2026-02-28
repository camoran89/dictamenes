import { Model } from 'mongoose';
import { DepartmentCatalogSchema } from '../../schemas/catalogs/department-catalog.schema';
import { DEPARTMENT_SEED_DATA } from '../data/department-seed.data';

/**
 * Ejecuta el seeding de departamentos
 */
export async function seedDepartments(
  model: Model<DepartmentCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(DEPARTMENT_SEED_DATA);
    console.log('✓ Departments seeded successfully');
  } else {
    console.log('→ Departments already exist, skipping...');
  }
}
