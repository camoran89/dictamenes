import { Document } from 'mongoose';
import { DocumentTypeCatalogSchema } from './document-type-catalog.schema';

export type DocumentTypeCatalogDocument = DocumentTypeCatalogSchema & Document;
