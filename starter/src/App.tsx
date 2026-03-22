import { Dashboard } from './components/Dashboard';

/**
 * Qué: Componente Raíz de la aplicación.
 * Para: Servir como contenedor principal y manejar posibles Proveedores (Context) en el futuro.
 * Impacto: Mantiene una estructura de componentes limpia y organizada siguiendo el principio de responsabilidad única.
 */
function App() {
  return (
    <div className="app-wrapper">
      {/* Renderizamos el Dashboard que contiene:
          - StatsCard (Fetch inicial)
          - ItemList (Fetch inicial con AbortController)
          - RealTimeIndicator (Polling con setInterval)
      */}
      <Dashboard />
    </div>
  );
}

export default App;