import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IDictamenRepository } from '../../domain/repositories/dictamen.repository.interface';
import { Dictamen } from '../../domain/entities/dictamen.entity';
import { DictamenId } from '../../domain/types/dictamen-id.type';
import { DictamenSchema, DictamenDocument } from '../database/schemas';
import { mapDocumentToDictamen } from './mappers/map-document-to-dictamen.mapper';
import { mapDictamenToDocument } from './mappers/map-dictamen-to-document.mapper';
import { generateNextDictamenNumber } from './utils/generate-next-dictamen-number.util';

/**
 * Implementación del repositorio de Dictamen para MongoDB
 */
@Injectable()
export class DictamenRepository implements IDictamenRepository {
  constructor(
    @InjectModel(DictamenSchema.name)
    private readonly dictamenModel: Model<DictamenDocument>,
  ) {}

  async save(dictamen: Dictamen): Promise<Dictamen> {
    const data = mapDictamenToDocument(dictamen);
    const createdDoc = new this.dictamenModel(data);
    const savedDoc = await createdDoc.save();
    return mapDocumentToDictamen(savedDoc);
  }

  async findById(id: DictamenId): Promise<Dictamen | null> {
    const doc = await this.dictamenModel.findById(id).exec();
    if (!doc) {
      return null;
    }
    return mapDocumentToDictamen(doc);
  }

  async findByDictamenNumber(dictamenNumber: string): Promise<Dictamen | null> {
    const doc = await this.dictamenModel.findOne({ dictamenNumber }).exec();
    if (!doc) {
      return null;
    }
    return mapDocumentToDictamen(doc);
  }

  async findAll(page: number, limit: number): Promise<Dictamen[]> {
    const skip = (page - 1) * limit;
    const docs = await this.dictamenModel
      .find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
    return docs.map(mapDocumentToDictamen);
  }

  async update(dictamen: Dictamen): Promise<Dictamen> {
    const data = mapDictamenToDocument(dictamen);
    const updatedDoc = await this.dictamenModel
      .findByIdAndUpdate(dictamen.id, data, { new: true })
      .exec();
    if (!updatedDoc) {
      throw new Error(`Dictamen con ID ${dictamen.id} no encontrado`);
    }
    return mapDocumentToDictamen(updatedDoc);
  }

  async delete(id: DictamenId): Promise<void> {
    await this.dictamenModel.findByIdAndDelete(id).exec();
  }

  async count(): Promise<number> {
    return this.dictamenModel.countDocuments().exec();
  }

  async generateNextDictamenNumber(): Promise<string> {
    const lastDoc = await this.dictamenModel
      .findOne()
      .sort({ dictamenNumber: -1 })
      .select('dictamenNumber')
      .exec();
    const lastNumber = lastDoc ? lastDoc.dictamenNumber : null;
    return generateNextDictamenNumber(lastNumber);
  }
}
