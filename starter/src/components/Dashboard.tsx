import React from 'react';
import { ItemList } from './ItemList';
import { StatsCard } from './StatsCard';
import { RealTimeIndicator } from './RealTimeIndicator';

export const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h1>ZenFlow Studio Dashboard 🧘‍♂️</h1>
        <p>Monitoreo de bienestar y asistencia en tiempo real</p>
      </header>

      <main className="dashboard-grid">
        <div className="top-row">
          <StatsCard />
          <RealTimeIndicator />
        </div>
        
        <div className="bottom-row">
          <ItemList />
        </div>
      </main>

      <footer className="dashboard-footer">
        <p>Sistema de Gestión v3.0 - Semana 3 TypeScript</p>
      </footer>
    </div>
  );
};