import { Model } from 'mongoose';
import { DeficiencyChapterCatalogSchema } from '../../schemas/catalogs/deficiency-chapter-catalog.schema';
import { DEFICIENCY_CHAPTER_SEED_DATA } from '../data/deficiency-chapter-seed.data';

/**
 * Ejecuta el seeding de capítulos de deficiencia
 */
export async function seedDeficiencyChapters(
  model: Model<DeficiencyChapterCatalogSchema>,
): Promise<void> {
  const count = await model.countDocuments();
  if (count === 0) {
    await model.insertMany(DEFICIENCY_CHAPTER_SEED_DATA);
    console.log('✓ Deficiency chapters seeded successfully');
  } else {
    console.log('→ Deficiency chapters already exist, skipping...');
  }
}
