import { Document } from 'mongoose';
import { MaritalStatusCatalogSchema } from './marital-status-catalog.schema';

export type MaritalStatusCatalogDocument = MaritalStatusCatalogSchema & Document;
