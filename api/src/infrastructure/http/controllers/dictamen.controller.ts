import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpStatus,
  HttpCode,
  Inject,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import {
  CREATE_DICTAMEN_USE_CASE_TOKEN,
  GET_DICTAMEN_BY_ID_USE_CASE_TOKEN,
  GET_ALL_DICTAMENES_USE_CASE_TOKEN,
  UPDATE_DICTAMEN_USE_CASE_TOKEN,
  DELETE_DICTAMEN_USE_CASE_TOKEN,
} from '../../../application/constants/injection-tokens.const';
import { ICreateDictamenUseCase } from '../../../application/use-cases/dictamen/interfaces/create-dictamen.use-case.interface';
import { IGetDictamenByIdUseCase } from '../../../application/use-cases/dictamen/interfaces/get-dictamen-by-id.use-case.interface';
import { IGetAllDictamenesUseCase } from '../../../application/use-cases/dictamen/interfaces/get-all-dictamenes.use-case.interface';
import { IUpdateDictamenUseCase } from '../../../application/use-cases/dictamen/interfaces/update-dictamen.use-case.interface';
import { IDeleteDictamenUseCase } from '../../../application/use-cases/dictamen/interfaces/delete-dictamen.use-case.interface';
import { CreateDictamenDto } from '../../../application/dtos/dictamen/create-dictamen.dto';
import { UpdateDictamenDto } from '../../../application/dtos/dictamen/update-dictamen.dto';
import { DictamenResponseDto } from '../dtos/dictamen-response.dto';
import { PaginatedDictamenResponseDto } from '../dtos/paginated-dictamen-response.dto';

/**
 * Controlador para gestión de dictámenes
 */
@ApiTags('Dictámenes')
@Controller('dictamenes')
export class DictamenController {
  constructor(
    @Inject(CREATE_DICTAMEN_USE_CASE_TOKEN)
    private readonly createDictamenUseCase: ICreateDictamenUseCase,
    @Inject(GET_DICTAMEN_BY_ID_USE_CASE_TOKEN)
    private readonly getDictamenByIdUseCase: IGetDictamenByIdUseCase,
    @Inject(GET_ALL_DICTAMENES_USE_CASE_TOKEN)
    private readonly getAllDictamenesUseCase: IGetAllDictamenesUseCase,
    @Inject(UPDATE_DICTAMEN_USE_CASE_TOKEN)
    private readonly updateDictamenUseCase: IUpdateDictamenUseCase,
    @Inject(DELETE_DICTAMEN_USE_CASE_TOKEN)
    private readonly deleteDictamenUseCase: IDeleteDictamenUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear un nuevo dictamen' })
  @ApiResponse({ status: 201, description: 'Dictamen creado exitosamente', type: DictamenResponseDto })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() createDictamenDto: CreateDictamenDto): Promise<DictamenResponseDto> {
    const dictamen = await this.createDictamenUseCase.execute(createDictamenDto);
    return DictamenResponseDto.fromEntity(dictamen);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los dictámenes con paginación' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número de página' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Cantidad por página' })
  @ApiQuery({ name: 'status', required: false, type: String, description: 'Filtrar por estado' })
  @ApiResponse({ status: 200, description: 'Lista de dictámenes', type: PaginatedDictamenResponseDto })
  async findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: string,
  ): Promise<PaginatedDictamenResponseDto> {
    const result = await this.getAllDictamenesUseCase.execute(Number(page), Number(limit));
    return PaginatedDictamenResponseDto.fromOutput(result);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un dictamen por ID' })
  @ApiParam({ name: 'id', description: 'ID del dictamen' })
  @ApiResponse({ status: 200, description: 'Dictamen encontrado', type: DictamenResponseDto })
  @ApiResponse({ status: 404, description: 'Dictamen no encontrado' })
  async findOne(@Param('id') id: string): Promise<DictamenResponseDto | null> {
    const dictamen = await this.getDictamenByIdUseCase.execute(id);
    if (!dictamen) {
      return null;
    }
    return DictamenResponseDto.fromEntity(dictamen);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un dictamen' })
  @ApiParam({ name: 'id', description: 'ID del dictamen' })
  @ApiResponse({ status: 200, description: 'Dictamen actualizado', type: DictamenResponseDto })
  @ApiResponse({ status: 404, description: 'Dictamen no encontrado' })
  async update(
    @Param('id') id: string,
    @Body() updateDictamenDto: UpdateDictamenDto,
  ): Promise<DictamenResponseDto> {
    const dictamen = await this.updateDictamenUseCase.execute(id, updateDictamenDto);
    return DictamenResponseDto.fromEntity(dictamen);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un dictamen' })
  @ApiParam({ name: 'id', description: 'ID del dictamen' })
  @ApiResponse({ status: 204, description: 'Dictamen eliminado' })
  @ApiResponse({ status: 404, description: 'Dictamen no encontrado' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.deleteDictamenUseCase.execute(id);
  }
}
