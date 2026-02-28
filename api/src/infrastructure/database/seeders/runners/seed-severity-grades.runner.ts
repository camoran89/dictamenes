import { Model } from 'mongoose';
import { SeverityGradeCatalogSchema } from '../../schemas/catalogs/severity-grade-catalog.schema';
import { SEVERITY_GRADE_SEED_DATA } from '../data/severity-grade-seed.data';

/**
 * Ejecuta el seeding de grados de severidad
 */
export async function seedSeverityGrades(
  model: Model<SeverityGradeCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(SEVERITY_GRADE_SEED_DATA);
    console.log('✓ Severity grades seeded successfully');
  } else {
    console.log('→ Severity grades already exist, skipping...');
  }
}
