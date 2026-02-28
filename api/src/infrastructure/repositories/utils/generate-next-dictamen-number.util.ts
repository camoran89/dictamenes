/**
 * Genera el siguiente número de dictamen basado en el año y secuencia
 * @param lastNumber - Último número de dictamen (puede ser null)
 * @returns Nuevo número de dictamen en formato DICT-YYYY-XXXXX
 */
export function generateNextDictamenNumber(lastNumber: string | null): string {
  const currentYear = new Date().getFullYear();
  const prefix = `DICT-${currentYear}-`;

  if (!lastNumber) {
    return `${prefix}00001`;
  }

  const parts = lastNumber.split('-');
  const year = parseInt(parts[1], 10);
  const sequence = parseInt(parts[2], 10);

  if (year !== currentYear) {
    return `${prefix}00001`;
  }

  const nextSequence = (sequence + 1).toString().padStart(5, '0');
  return `${prefix}${nextSequence}`;
}
