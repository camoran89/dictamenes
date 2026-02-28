/**
 * Datos semilla para catálogo de orígenes de contingencia
 * Basado en la normativa colombiana de seguridad social
 */
export const CONTINGENCY_ORIGIN_SEED_DATA = [
  {
    code: 'ENFERMEDAD_COMUN',
    name: 'Enfermedad Común',
    description: 'Enfermedad de origen no laboral',
    isActive: true,
  },
  {
    code: 'ACCIDENTE_COMUN',
    name: 'Accidente Común',
    description: 'Accidente de origen no laboral',
    isActive: true,
  },
  {
    code: 'ENFERMEDAD_LABORAL',
    name: 'Enfermedad Laboral',
    description: 'Enfermedad contraída como resultado de la exposición a factores de riesgo inherentes a la actividad laboral',
    isActive: true,
  },
  {
    code: 'ACCIDENTE_TRABAJO',
    name: 'Accidente de Trabajo',
    description: 'Suceso repentino que sobreviene por causa o con ocasión del trabajo',
    isActive: true,
  },
  {
    code: 'MIXTO',
    name: 'Mixto',
    description: 'Origen combinado laboral y no laboral',
    isActive: true,
  },
];
