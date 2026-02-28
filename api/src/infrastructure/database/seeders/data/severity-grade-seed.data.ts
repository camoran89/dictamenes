/**
 * Datos semilla para grados de severidad según Decreto 1507 de 2014
 */
export const SEVERITY_GRADE_SEED_DATA = [
  { code: 'NONE', name: 'Sin deficiencia', description: 'No presenta deficiencia', order: 0, isActive: true },
  { code: 'MINIMAL', name: 'Deficiencia Mínima', description: 'Deficiencia del 1% al 4%', order: 1, isActive: true },
  { code: 'MILD', name: 'Deficiencia Leve', description: 'Deficiencia del 5% al 14%', order: 2, isActive: true },
  { code: 'MODERATE', name: 'Deficiencia Moderada', description: 'Deficiencia del 15% al 24%', order: 3, isActive: true },
  { code: 'SEVERE', name: 'Deficiencia Severa', description: 'Deficiencia del 25% al 49%', order: 4, isActive: true },
  { code: 'VERY_SEVERE', name: 'Deficiencia Muy Severa', description: 'Deficiencia del 50% o más', order: 5, isActive: true },
];
