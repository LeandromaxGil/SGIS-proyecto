// Importación de React y del componente de navegación
import React from 'react';
import Navbar from './Navbar';

/**
 * Componente ListaElementos
 * Función: Muestra el catálogo de elementos de seguridad
 */
function ListaElementos() {
  return (
    <div>
      <Navbar />
      <main style={estilos.contenedor}>
        <h2>Elementos a Adquirir</h2>
        <ul style={estilos.lista}>
          <li>Extintores PQS, CO₂, Agua, Tipo K</li>
          <li>Recargas y mantenimiento de extintores</li>
          <li>Señalización de rutas de evacuación</li>
          <li>Luces de emergencia</li>
          <li>Sistemas de detección de incendios</li>
        </ul>
      </main>
    </div>
  );
}

const estilos = {
  contenedor: {
    width: '70%',
    margin: '20px auto'
  },
  lista: {
    fontSize: '18px',
    lineHeight: '1.8'
  }
};

export default ListaElementos;
