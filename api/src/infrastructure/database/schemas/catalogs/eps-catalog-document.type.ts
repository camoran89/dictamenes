import { Document } from 'mongoose';
import { EpsCatalogSchema } from './eps-catalog.schema';

export type EpsCatalogDocument = EpsCatalogSchema & Document;
