// Importación de las librerías necesarias para la navegación
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Componente Navbar
 * Función: Barra de navegación global del sistema SGIS
 * Se muestra en todas las páginas para acceder rápidamente a cada módulo
 */
function Navbar() {
  return (
    <nav style={estilos.navegacion}>
      <Link to="/" style={estilos.enlace}>Inicio</Link>
      <Link to="/inspeccion" style={estilos.enlace}>Nueva Inspección</Link>
      <Link to="/normas" style={estilos.enlace}>Normas a Cumplir</Link>
      <Link to="/elementos" style={estilos.enlace}>Elementos a Adquirir</Link>
      <Link to="/informes" style={estilos.enlace}>Informes</Link>
      <Link to="/historial" style={estilos.enlace}>Historial</Link>
    </nav>
  );
}

// Objeto con los estilos del menú de navegación
const estilos = {
  navegacion: {
    backgroundColor: '#2c3e50',
    padding: '15px',
    textAlign: 'center'
  },
  enlace: {
    color: 'white',
    margin: '0 15px',
    textDecoration: 'none',
    fontWeight: 'bold'
  }
};

export default Navbar;
