/**
 * Interfaz para el caso de uso de eliminar dictamen
 */
export interface IDeleteDictamenUseCase {
  execute(id: string): Promise<void>;
}
