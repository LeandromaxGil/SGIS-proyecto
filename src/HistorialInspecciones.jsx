// Importación de React y del componente de navegación
import React from 'react';
import Navbar from './Navbar';

/**
 * Componente HistorialInspecciones
 * Función: Muestra en tabla todas las inspecciones registradas
 */
function HistorialInspecciones() {
  return (
    <div>
      <Navbar />
      <main style={estilos.contenedor}>
        <h2>Historial de Inspecciones</h2>
        <table style={estilos.tabla}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Área</th>
              <th>Fecha</th>
              <th>Inspector</th>
              <th>Norma</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Producción</td>
              <td>10/12/2026</td>
              <td>Derlinson Gil</td>
              <td>NFPA 10</td>
            </tr>
          </tbody>
        </table>
      </main>
    </div>
  );
}

const estilos = {
  contenedor: {
    width: '80%',
    margin: '20px auto'
  },
  tabla: {
    borderCollapse: 'collapse',
    width: '100%'
  }
};

export default HistorialInspecciones;
