import { Document } from 'mongoose';
import { DepartmentCatalogSchema } from './department-catalog.schema';

export type DepartmentCatalogDocument = DepartmentCatalogSchema & Document;
