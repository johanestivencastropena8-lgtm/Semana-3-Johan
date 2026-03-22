import { YogaClass, YogaStats } from '../types';

/**
 * Qué: Función auxiliar para simular latencia de red.
 * Para: Emular el comportamiento de una API real y probar estados de "Loading".
 * Impacto: Si se recibe una señal de aborto, el delay se cancela inmediatamente 
 * evitando que la ejecución continúe innecesariamente.
 */
const delayWithAbort = (ms: number, signal?: AbortSignal): Promise<void> => {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(resolve, ms);
    
    // Si la señal de aborto existe, escuchamos el evento 'abort'
    signal?.addEventListener('abort', () => {
      clearTimeout(timeout);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
};

/**
 * Qué: Obtiene la lista de clases de yoga.
 * Para: Alimentar el componente ItemList.
 * Impacto: Permite cancelar la petición si el usuario navega fuera del dashboard.
 */
export const fetchYogaClasses = async (signal?: AbortSignal): Promise<YogaClass[]> => {
  await delayWithAbort(1500, signal);
  
  return [
    { id: 1, title: "Hatha Yoga Matutino", instructor: "Elena Sánchez", level: "Principiante", capacity: 15 },
    { id: 2, title: "Vinyasa Flow Intenso", instructor: "Marcos Zen", level: "Intermedio", capacity: 10 },
    { id: 3, title: "Meditación Profunda", instructor: "Elena Sánchez", level: "Avanzado", capacity: 20 },
    { id: 4, title: "Ashtanga Power", instructor: "Roberto Yoga", level: "Avanzado", capacity: 8 }
  ];
};

/**
 * Qué: Obtiene estadísticas generales del estudio.
 * Para: Alimentar el componente StatsCard.
 * Impacto: Proporciona datos de negocio simulando una consulta a base de datos.
 */
export const fetchStudioStats = async (signal?: AbortSignal): Promise<YogaStats> => {
  await delayWithAbort(800, signal);
  
  return { 
    totalClasses: 12, 
    totalStudents: 148, 
    occupancyPercentage: 65 
  };
};

/**
 * Qué: Obtiene la ocupación en tiempo real.
 * Para: Alimentar el componente RealTimeIndicator vía Polling.
 * Impacto: Genera un número aleatorio para simular un sensor de presencia en el estudio.
 */
export const getLiveOccupancy = async (signal?: AbortSignal): Promise<number> => {
  await delayWithAbort(500, signal);
  
  // Genera un número aleatorio entre 5 y 30 para simular dinamismo
  return Math.floor(Math.random() * (30 - 5 + 1)) + 5; 
};