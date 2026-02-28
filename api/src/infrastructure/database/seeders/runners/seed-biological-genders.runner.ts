import { Model } from 'mongoose';
import { BiologicalGenderCatalogSchema } from '../../schemas/catalogs/biological-gender-catalog.schema';
import { BIOLOGICAL_GENDER_SEED_DATA } from '../data/biological-gender-seed.data';

/**
 * Runner para sembrar géneros biológicos
 */
export async function seedBiologicalGenders(
  model: Model<BiologicalGenderCatalogSchema>,
): Promise<void> {
  for (const item of BIOLOGICAL_GENDER_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
