import { Document } from 'mongoose';
import { Cie10CatalogSchema } from './cie10-catalog.schema';

export type Cie10CatalogDocument = Cie10CatalogSchema & Document;
