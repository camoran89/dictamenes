import { Document } from 'mongoose';
import { SystemConfigCatalogSchema } from './system-config-catalog.schema';

export type SystemConfigCatalogDocument = SystemConfigCatalogSchema & Document;
