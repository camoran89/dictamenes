/**
 * Datos semilla para catálogo de tipos de dictamen
 */
export const DICTAMEN_TYPE_SEED_DATA = [
  {
    code: 'NINOS',
    name: 'Dictamen para Niños',
    description: 'Dictamen para personas de 0 a 17 años (Tablas 7 y 13 del baremo)',
    minAge: 0,
    maxAge: 17,
    isActive: true,
  },
  {
    code: 'ADULTOS',
    name: 'Dictamen para Adultos',
    description: 'Dictamen para personas de 18 a 59 años (Artículolo 7 del baremo)',
    minAge: 18,
    maxAge: 59,
    isActive: true,
  },
  {
    code: 'ADULTOS_MAYORES',
    name: 'Dictamen para Adultos Mayores',
    description: 'Dictamen para personas de 60 años o más (Tablas 8 y 14 del baremo)',
    minAge: 60,
    maxAge: 120,
    isActive: true,
  },
];
