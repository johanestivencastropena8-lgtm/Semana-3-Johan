import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchYogaClasses } from '../utils/api';
import { YogaClass } from '../types';

export const ItemList: React.FC = () => {
  // Qué: Consumimos el custom hook.
  // Para: Manejar el ciclo de vida de la petición de clases.
  const { data: classes, loading, error } = useFetch<YogaClass[]>(fetchYogaClasses);

  if (loading) return <div className="status-msg">🧘 Cargando el catálogo de paz...</div>;
  if (error) return <div className="status-msg error">❌ Error: {error}</div>;

  return (
    <section className="item-list card">
      <h2>Próximas Sesiones</h2>
      <div className="list-grid">
        {classes?.map((clase) => (
          <div key={clase.id} className="item-card">
            <h4>{clase.title}</h4>
            <p><strong>Instructor:</strong> {clase.instructor}</p>
            <span className={`level-tag ${clase.level.toLowerCase()}`}>{clase.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
};