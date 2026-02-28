/**
 * Datos semilla para catálogo de tipos de afiliación al sistema de seguridad social
 */
export const AFFILIATION_TYPE_SEED_DATA = [
  {
    code: 'CONTRIBUTIVO',
    name: 'Régimen Contributivo',
    description: 'Personas con capacidad de pago (trabajadores, independientes, pensionados)',
    isActive: true,
  },
  {
    code: 'SUBSIDIADO',
    name: 'Régimen Subsidiado',
    description: 'Personas sin capacidad de pago, identificadas mediante encuesta SISBEN',
    isActive: true,
  },
  {
    code: 'ESPECIAL',
    name: 'Régimen Especial',
    description: 'Fuerzas Militares, Policía Nacional, Ecopetrol, Magisterio, universidades públicas',
    isActive: true,
  },
  {
    code: 'EXCEPCION',
    name: 'Régimen de Excepción',
    description: 'Personas que por ley están exceptuadas del Sistema General de Seguridad Social',
    isActive: true,
  },
  {
    code: 'VINCULADO',
    name: 'Vinculado',
    description: 'Personas sin afiliación al sistema que reciben atención en instituciones públicas',
    isActive: true,
  },
  {
    code: 'COTIZANTE',
    name: 'Cotizante',
    description: 'Persona que realiza aportes al sistema de seguridad social',
    isActive: true,
  },
  {
    code: 'BENEFICIARIO',
    name: 'Beneficiario',
    description: 'Persona que depende del cotizante (cónyuge, hijos, padres)',
    isActive: true,
  },
  {
    code: 'PENSIONADO',
    name: 'Pensionado',
    description: 'Persona que recibe pensión de vejez, invalidez o sobrevivientes',
    isActive: true,
  },
];
