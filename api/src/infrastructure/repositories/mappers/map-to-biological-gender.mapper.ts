import { BiologicalGender } from '../../../domain/enums/biological-gender.enum';

/**
 * Mapea string a BiologicalGender enum
 */
export function mapToBiologicalGender(value: string): BiologicalGender {
  return value as BiologicalGender;
}
