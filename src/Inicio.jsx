// Importación de React y del componente de navegación
import React from 'react';
import Navbar from './Navbar';

/**
 * Componente Inicio
 * Función: Pantalla principal de bienvenida al sistema SGIS
 */
function Inicio() {
  return (
    <div>
      <Navbar />
      <main style={estilos.contenedor}>
        <h1>SISTEMA DE GESTIÓN DE INSPECCIONES DE SEGURIDAD — SGIS</h1>
        <p>Bienvenido al sistema para el registro y control de inspecciones de seguridad contra incendios.</p>
      </main>
    </div>
  );
}

const estilos = {
  contenedor: {
    textAlign: 'center',
    padding: '40px'
  }
};

export default Inicio;
