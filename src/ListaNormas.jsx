// Importación de React y del componente de navegación
import React from 'react';
import Navbar from './Navbar';

/**
 * Componente ListaNormas
 * Función: Muestra el listado de normativas de seguridad contra incendios
 */
function ListaNormas() {
  return (
    <div>
      <Navbar />
      <main style={estilos.contenedor}>
        <h2>Normas a Cumplir</h2>
        <ul style={estilos.lista}>
          <li><strong>NFPA 10 / NTC 2885:</strong> Extintores portátiles</li>
          <li><strong>NTC‑ISO 3864 / 7010:</strong> Señalización y rutas de evacuación</li>
          <li><strong>NFPA 70 / NTC 2050 / RETIE:</strong> Instalaciones eléctricas</li>
          <li><strong>NFPA 101 / NTC 1700:</strong> Luces de emergencia</li>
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

export default ListaNormas;
