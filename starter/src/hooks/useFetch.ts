import { useState, useEffect, useCallback } from 'react';

/**
 * Qué: Custom Hook genérico para peticiones HTTP.
 * Para: Reutilizar la lógica de carga, error y cancelación en cualquier componente.
 * Impacto: Centraliza el manejo de efectos secundarios y evita estados inconsistentes al desmontar componentes.
 */
export const useFetch = <T>(fetchFn: (signal: AbortSignal) => Promise<T>) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Usamos useCallback para que la función de recarga sea estable
  const fetchData = useCallback(async (signal: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn(signal);
      setData(result);
    } catch (err: any) {
      // Importante: No marcar error si la petición fue cancelada intencionalmente
      if (err.name !== 'AbortError') {
        setError(err.message || 'Ocurrió un error al obtener los datos');
      }
    } finally {
      setLoading(false);
    }
  }, [fetchFn]);

  useEffect(() => {
    // 1. Crear el controlador para permitir la cancelación
    const controller = new AbortController();

    // 2. Ejecutar la petición
    fetchData(controller.signal);

    // 3. Cleanup: Se ejecuta al desmontar el componente
    // Para: Evitar que una petición lenta actualice el estado de un componente que ya no existe.
    return () => {
      controller.abort();
    };
  }, [fetchData]);

  // Retornamos data, estados y una función para re-intentar manualmente
  return { data, loading, error, refetch: () => fetchData(new AbortController().signal) };
};