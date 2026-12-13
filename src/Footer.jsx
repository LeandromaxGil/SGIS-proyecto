// Importación de React
import React from 'react';

/**
 * Componente Footer
 * Función: Pie de página que aparece en todas las pantallas del sistema
 */
function Footer() {
  return (
    <footer style={estilos.pie}>
      <p>SGIS — Sistema de Gestión de Inspecciones de Seguridad | ADSO | 2026</p>
    </footer>
  );
}

const estilos = {
  pie: {
    backgroundColor: '#2c3e50',
    color: 'white',
    textAlign: 'center',
    padding: '15px',
    marginTop: '30px'
  }
};

export default Footer;
