import React, { useState, useEffect } from 'react';
import { getLiveOccupancy } from '../utils/api';

export const RealTimeIndicator: React.FC = () => {
  const [peopleCount, setPeopleCount] = useState<number>(0);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  useEffect(() => {
    const updateOccupancy = async () => {
      try {
        const count = await getLiveOccupancy();
        setPeopleCount(count);
        setLastUpdate(new Date().toLocaleTimeString());
      } catch (e) {
        console.error("Error en polling", e);
      }
    };

    updateOccupancy(); // Carga inicial
    const intervalId = setInterval(updateOccupancy, 5000); // Polling cada 5 seg

    // Qué: Cleanup function.
    // Para: Detener el intervalo cuando el componente se desmonte.
    // Impacto: Previene fugas de memoria y errores de estado en componentes inexistentes.
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="live-indicator card">
      <div className="live-badge">
        <span className="dot pulse"></span> EN VIVO
      </div>
      <h3>{peopleCount} Personas en el estudio</h3>
      <p className="timestamp">Última actualización: {lastUpdate}</p>
    </div>
  );
};