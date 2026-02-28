import { HydratedDocument } from 'mongoose';
import { DictamenSchema } from './dictamen.schema';

export type DictamenDocument = HydratedDocument<DictamenSchema>;
