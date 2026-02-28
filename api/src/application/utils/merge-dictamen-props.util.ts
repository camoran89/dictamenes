import { Dictamen } from '../../domain/entities/dictamen.entity';
import { DictamenProps } from '../../domain/entities/dictamen-props.interface';
import { filterUndefinedValues } from './filter-undefined-values.util';

/**
 * Combina las propiedades existentes de un dictamen con nuevos valores
 * @param existing - Dictamen existente
 * @param input - Valores a actualizar
 * @returns Nuevo Dictamen con valores actualizados
 */
export function mergeDictamenProps(
  existing: Dictamen,
  input: Record<string, unknown>,
): Dictamen {
  const props = existing.toProps();
  const updatedProps = {
    ...props,
    ...filterUndefinedValues(input),
    updatedAt: new Date(),
  };
  return Dictamen.create(updatedProps as DictamenProps);
}

