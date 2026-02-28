import { IPaginatedResponse } from './paginated-response.interface';
import { IDictamen } from './dictamen.interface';

/**
 * Type para respuesta paginada de dictámenes
 */
export type IPaginatedDictamenes = IPaginatedResponse<IDictamen>;
