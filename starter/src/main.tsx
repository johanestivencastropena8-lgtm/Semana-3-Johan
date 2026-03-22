import React from 'react';
import ReactDOM from 'react-dom/client';
// Agregamos la extensión .tsx para ayudar a TypeScript si la configuración es estricta
import App from './App.tsx'; 
// Si el archivo index.css está en la raíz de 'starter' (fuera de 'src'), usa '../index.css'
// Si está dentro de 'src', usa './index.css'
// @ts-ignore
import './index.css'; 

/**
 * Qué: Punto de entrada de la aplicación Vite + React.
 * Para: Renderizar el componente raíz en el elemento 'root' del DOM.
 * Impacto: Habilita el StrictMode para capturar errores de efectos secundarios en desarrollo.
 */
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error("No se encontró el elemento raíz. Asegúrate de que index.html tenga un <div id='root'></div>");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);