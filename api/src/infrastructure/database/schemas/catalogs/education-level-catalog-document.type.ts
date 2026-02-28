import { Document } from 'mongoose';
import { EducationLevelCatalogSchema } from './education-level-catalog.schema';

export type EducationLevelCatalogDocument = EducationLevelCatalogSchema & Document;
