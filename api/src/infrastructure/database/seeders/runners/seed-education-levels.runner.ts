import { Model } from 'mongoose';
import { EducationLevelCatalogSchema } from '../../schemas/catalogs/education-level-catalog.schema';
import { EDUCATION_LEVEL_SEED_DATA } from '../data/education-level-seed.data';

/**
 * Runner para sembrar niveles educativos
 */
export async function seedEducationLevels(
  model: Model<EducationLevelCatalogSchema>,
): Promise<void> {
  for (const item of EDUCATION_LEVEL_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
