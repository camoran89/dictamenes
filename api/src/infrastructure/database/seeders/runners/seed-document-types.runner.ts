import { Model } from 'mongoose';
import { DocumentTypeCatalogSchema } from '../../schemas/catalogs/document-type-catalog.schema';
import { DOCUMENT_TYPE_SEED_DATA } from '../data/document-type-seed.data';

/**
 * Runner para sembrar tipos de documento
 */
export async function seedDocumentTypes(
  model: Model<DocumentTypeCatalogSchema>,
): Promise<void> {
  for (const item of DOCUMENT_TYPE_SEED_DATA) {
    await model.findOneAndUpdate(
      { code: item.code },
      item,
      { upsert: true, new: true },
    );
  }
}
