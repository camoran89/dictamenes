import { Document } from 'mongoose';
import { ArlCatalogSchema } from './arl-catalog.schema';

export type ArlCatalogDocument = ArlCatalogSchema & Document;
