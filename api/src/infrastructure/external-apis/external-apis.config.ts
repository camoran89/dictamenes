/**
 * Configuración de APIs externas
 */
export const EXTERNAL_APIS = {
  /**
   * API Colombia - Información general de Colombia
   * Sin autenticación requerida
   * https://api-colombia.com
   */
  API_COLOMBIA: {
    BASE_URL: 'https://api-colombia.com/api/v1',
    ENDPOINTS: {
      DEPARTMENTS: '/Department',
      CITIES: '/City',
      REGIONS: '/Region',
      DEPARTMENT_BY_ID: (id: number) => `/Department/${id}`,
      CITY_BY_ID: (id: number) => `/City/${id}`,
      CITIES_BY_DEPARTMENT: (departmentId: number) => `/Department/${departmentId}/cities`,
    },
  },
} as const;
