/**
 * Datos semilla para clases de rol ocupacional según Decreto 1507 de 2014
 */
export const OCCUPATIONAL_ROLE_CLASS_SEED_DATA = [
  { 
    code: 'A', 
    name: 'Clase A', 
    description: 'Independencia total para el desarrollo del rol ocupacional', 
    maxPercentage: 0, 
    applicableTo: ['ADULT', 'CHILDREN', 'ELDERLY'],
    order: 1, 
    isActive: true 
  },
  { 
    code: 'B', 
    name: 'Clase B', 
    description: 'Requiere más tiempo para las actividades del rol ocupacional', 
    maxPercentage: 10, 
    applicableTo: ['ADULT', 'CHILDREN', 'ELDERLY'],
    order: 2, 
    isActive: true 
  },
  { 
    code: 'C', 
    name: 'Clase C', 
    description: 'Requiere ayudas técnicas para el desarrollo del rol ocupacional', 
    maxPercentage: 20, 
    applicableTo: ['ADULT', 'CHILDREN', 'ELDERLY'],
    order: 3, 
    isActive: true 
  },
  { 
    code: 'D', 
    name: 'Clase D', 
    description: 'Requiere ayuda de otras personas para el rol ocupacional', 
    maxPercentage: 30, 
    applicableTo: ['ADULT', 'CHILDREN', 'ELDERLY'],
    order: 4, 
    isActive: true 
  },
  { 
    code: 'E', 
    name: 'Clase E', 
    description: 'No puede desarrollar el rol ocupacional aún con ayuda', 
    maxPercentage: 50, 
    applicableTo: ['ADULT', 'CHILDREN', 'ELDERLY'],
    order: 5, 
    isActive: true 
  },
];
