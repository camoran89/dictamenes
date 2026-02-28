import { Document } from 'mongoose';
import { AffiliationTypeCatalogSchema } from './affiliation-type-catalog.schema';

export type AffiliationTypeCatalogDocument = AffiliationTypeCatalogSchema & Document;
