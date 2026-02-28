/**
 * Calcula el número total de páginas para paginación
 * @param total - Total de registros
 * @param limit - Registros por página
 * @returns Número total de páginas
 */
export function calculateTotalPages(total: number, limit: number): number {
  return Math.ceil(total / limit);
}
