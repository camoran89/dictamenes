import { Document } from 'mongoose';
import { CityCatalogSchema } from './city-catalog.schema';

export type CityCatalogDocument = CityCatalogSchema & Document;
