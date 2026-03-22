/**
 * Qué: Interfaces y Tipos globales del dominio Yoga.
 * Para: Garantizar la integridad de los datos en toda la aplicación.
 * Impacto: Evita errores de propiedades inexistentes y proporciona autocompletado exacto.
 */

// Qué: Definición de una clase de yoga individual.
// Para: Tipar la lista principal y las respuestas de la API.
export interface YogaClass {
  id: number;
  title: string;
  instructor: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  capacity: number;
}

// Qué: Estructura de las estadísticas del estudio.
// Para: Tipar el componente StatsCard y la función fetchStudioStats.
export interface YogaStats {
  totalClasses: number;
  totalStudents: number;
  occupancyPercentage: number;
}

// Qué: Estructura para datos que cambian frecuentemente.
// Para: Gestionar el estado del RealTimeIndicator (Polling).
export interface RealTimeData {
  value: number;
  lastUpdated: string;
}

/**
 * Nota: Si en el futuro decides agregar filtros o búsquedas, 
 * podrías agregar aquí un type como:
 * export type FilterType = 'all' | 'open' | 'full';
 */