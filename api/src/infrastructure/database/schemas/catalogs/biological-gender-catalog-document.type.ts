import { Document } from 'mongoose';
import { BiologicalGenderCatalogSchema } from './biological-gender-catalog.schema';

export type BiologicalGenderCatalogDocument = BiologicalGenderCatalogSchema & Document;
