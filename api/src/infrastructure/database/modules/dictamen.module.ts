import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DictamenSchema, DictamenSchemaDefinition } from '../schemas/dictamen.schema';
import { DictamenRepository } from '../../repositories/dictamen.repository';
import {
  DICTAMEN_REPOSITORY_TOKEN,
  CREATE_DICTAMEN_USE_CASE_TOKEN,
  GET_DICTAMEN_BY_ID_USE_CASE_TOKEN,
  GET_ALL_DICTAMENES_USE_CASE_TOKEN,
  UPDATE_DICTAMEN_USE_CASE_TOKEN,
  DELETE_DICTAMEN_USE_CASE_TOKEN,
} from '../../../application/constants/injection-tokens.const';
import { CreateDictamenUseCase } from '../../../application/use-cases/dictamen/implementations/create-dictamen.use-case';
import { GetDictamenByIdUseCase } from '../../../application/use-cases/dictamen/implementations/get-dictamen-by-id.use-case';
import { GetAllDictamenesUseCase } from '../../../application/use-cases/dictamen/implementations/get-all-dictamenes.use-case';
import { UpdateDictamenUseCase } from '../../../application/use-cases/dictamen/implementations/update-dictamen.use-case';
import { DeleteDictamenUseCase } from '../../../application/use-cases/dictamen/implementations/delete-dictamen.use-case';

/**
 * Módulo para el dominio de Dictamen
 */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DictamenSchema.name, schema: DictamenSchemaDefinition },
    ]),
  ],
  providers: [
    {
      provide: DICTAMEN_REPOSITORY_TOKEN,
      useClass: DictamenRepository,
    },
    {
      provide: CREATE_DICTAMEN_USE_CASE_TOKEN,
      useClass: CreateDictamenUseCase,
    },
    {
      provide: GET_DICTAMEN_BY_ID_USE_CASE_TOKEN,
      useClass: GetDictamenByIdUseCase,
    },
    {
      provide: GET_ALL_DICTAMENES_USE_CASE_TOKEN,
      useClass: GetAllDictamenesUseCase,
    },
    {
      provide: UPDATE_DICTAMEN_USE_CASE_TOKEN,
      useClass: UpdateDictamenUseCase,
    },
    {
      provide: DELETE_DICTAMEN_USE_CASE_TOKEN,
      useClass: DeleteDictamenUseCase,
    },
  ],
  exports: [
    DICTAMEN_REPOSITORY_TOKEN,
    CREATE_DICTAMEN_USE_CASE_TOKEN,
    GET_DICTAMEN_BY_ID_USE_CASE_TOKEN,
    GET_ALL_DICTAMENES_USE_CASE_TOKEN,
    UPDATE_DICTAMEN_USE_CASE_TOKEN,
    DELETE_DICTAMEN_USE_CASE_TOKEN,
  ],
})
export class DictamenModule {}
