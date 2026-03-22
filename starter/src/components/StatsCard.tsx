import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchStudioStats } from '../utils/api';

export const StatsCard: React.FC = () => {
  const { data: stats, loading } = useFetch(fetchStudioStats);

  if (loading) return <div className="stats-loading">Cargando métricas...</div>;

  return (
    <div className="stats-container">
      <div className="stat-box">
        <span className="stat-number">{stats?.totalClasses}</span>
        <span className="stat-label">Sesiones Activas</span>
      </div>
      <div className="stat-box">
        <span className="stat-number">{stats?.totalStudents}</span>
        <span className="stat-label">Miembros Totales</span>
      </div>
      <div className="stat-box">
        <span className="stat-number">{stats?.occupancyPercentage}%</span>
        <span className="stat-label">Ocupación Global</span>
      </div>
    </div>
  );
};