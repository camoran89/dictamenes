/**
 * Datos semilla para otras áreas ocupacionales según Decreto 1507 de 2014
 * Tablas 6, 7, 8, 9 y 10 del baremo
 */
export const OTHER_OCCUPATIONAL_AREA_SEED_DATA = [
  {
    code: 'TABLE_6',
    tableNumber: 6,
    name: 'Autosuficiencia Económica',
    description: 'Valoración de la capacidad para generar ingresos y manejar finanzas',
    items: [
      { itemCode: '6.1', description: 'Capacidad para trabajar y generar ingresos', order: 1 },
      { itemCode: '6.2', description: 'Capacidad para manejar dinero', order: 2 },
      { itemCode: '6.3', description: 'Capacidad para usar servicios bancarios', order: 3 },
    ],
    isActive: true,
  },
  {
    code: 'TABLE_7',
    tableNumber: 7,
    name: 'Edad Cronológica',
    description: 'Ponderación de la deficiencia según la edad',
    items: [
      { itemCode: '7.1', description: 'Factor de edad para ponderación', order: 1 },
    ],
    isActive: true,
  },
  {
    code: 'TABLE_8',
    tableNumber: 8,
    name: 'Funcionamiento Biológico',
    description: 'Valoración de funciones biológicas básicas',
    items: [
      { itemCode: '8.1', description: 'Funciones mentales globales', order: 1 },
      { itemCode: '8.2', description: 'Funciones sensoriales', order: 2 },
      { itemCode: '8.3', description: 'Funciones de los sistemas cardiovascular y respiratorio', order: 3 },
      { itemCode: '8.4', description: 'Funciones del sistema digestivo', order: 4 },
      { itemCode: '8.5', description: 'Funciones genitourinarias', order: 5 },
      { itemCode: '8.6', description: 'Funciones neuromusculoesqueléticas', order: 6 },
    ],
    isActive: true,
  },
  {
    code: 'TABLE_9',
    tableNumber: 9,
    name: 'Funcionamiento Psíquico',
    description: 'Valoración de funciones mentales y emocionales',
    items: [
      { itemCode: '9.1', description: 'Funciones intelectuales', order: 1 },
      { itemCode: '9.2', description: 'Funciones de la memoria', order: 2 },
      { itemCode: '9.3', description: 'Funciones emocionales', order: 3 },
      { itemCode: '9.4', description: 'Funciones del pensamiento', order: 4 },
      { itemCode: '9.5', description: 'Funciones de la personalidad', order: 5 },
    ],
    isActive: true,
  },
  {
    code: 'TABLE_10',
    tableNumber: 10,
    name: 'Funcionamiento Social',
    description: 'Valoración de interacción y participación social',
    items: [
      { itemCode: '10.1', description: 'Interacciones interpersonales básicas', order: 1 },
      { itemCode: '10.2', description: 'Interacciones interpersonales complejas', order: 2 },
      { itemCode: '10.3', description: 'Relaciones familiares', order: 3 },
      { itemCode: '10.4', description: 'Relaciones sociales', order: 4 },
    ],
    isActive: true,
  },
];
