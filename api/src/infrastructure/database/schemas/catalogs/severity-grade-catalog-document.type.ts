import { Document } from 'mongoose';
import { SeverityGradeCatalogSchema } from './severity-grade-catalog.schema';

export type SeverityGradeCatalogDocument = SeverityGradeCatalogSchema & Document;
