import { Document } from 'mongoose';
import { AfpCatalogSchema } from './afp-catalog.schema';

export type AfpCatalogDocument = AfpCatalogSchema & Document;
