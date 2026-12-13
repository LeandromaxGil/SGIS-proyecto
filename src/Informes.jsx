// Importación de React y del componente de navegación
import React from 'react';
import Navbar from './Navbar';

/**
 * Componente Informes
 * Función: Muestra los hallazgos y observaciones de cada inspección
 */
function Informes() {
  return (
    <div>
      <Navbar />
      <main style={estilos.contenedor}>
        <h2>Informes y Hallazgos</h2>
        <p>En esta sección se visualizan los hallazgos encontrados durante cada inspección de seguridad, incluyendo observaciones, normativas incumplidas y fotografías de evidencia.</p>
      </main>
    </div>
  );
}

const estilos = {
  contenedor: {
    width: '70%',
    margin: '20px auto'
  }
};

export default Informes;
