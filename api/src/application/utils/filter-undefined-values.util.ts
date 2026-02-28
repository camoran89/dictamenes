/**
 * Filtra valores undefined de un objeto
 * @param input - Objeto a filtrar
 * @returns Objeto sin valores undefined
 */
export function filterUndefinedValues<T extends Record<string, unknown>>(input: T): Partial<T> {
  const filtered: Partial<T> = {};
  for (const [key, value] of Object.entries(input)) {
    if (value !== undefined) {
      (filtered as Record<string, unknown>)[key] = value;
    }
  }
  return filtered;
}
