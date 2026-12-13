// Importación de React, useState y el componente Navbar
import React, { useState } from 'react';
import Navbar from './Navbar';

/**
 * Componente FormularioInspeccion
 * Función: Permite registrar una nueva inspección de seguridad
 */
function FormularioInspeccion() {
  // Declaración de los estados para cada campo del formulario
  const [area, setArea] = useState('');
  const [fecha, setFecha] = useState('');
  const [inspector, setInspector] = useState('');
  const [norma, setNorma] = useState('');
  const [observaciones, setObservaciones] = useState('');

  // Función para manejar el envío del formulario
  const manejarEnvio = (e) => {
    e.preventDefault();
    alert('Inspección registrada correctamente');
  };

  return (
    <div>
      <Navbar />
      <main style={estilos.contenedor}>
        <h2>Nueva Inspección de Seguridad</h2>
        <form onSubmit={manejarEnvio} style={estilos.formulario}>
          <label>Área evaluada:</label>
          <input type="text" value={area} onChange={(e) => setArea(e.target.value)} required />

          <label>Fecha de inspección:</label>
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />

          <label>Inspector responsable:</label>
          <input type="text" value={inspector} onChange={(e) => setInspector(e.target.value)} required />

          <label>Norma aplicada:</label>
          <select value={norma} onChange={(e) => setNorma(e.target.value)}>
            <option value="">Seleccione una norma</option>
            <option value="nfpa10">NFPA 10 / NTC 2885</option>
            <option value="retie">NFPA 70 / NTC 2050 / RETIE</option>
          </select>

          <label>Observaciones:</label>
          <textarea value={observaciones} onChange={(e) => setObservaciones(e.target.value)}></textarea>

          <button type="submit" style={estilos.boton}>Registrar Inspección</button>
        </form>
      </main>
    </div>
  );
}

const estilos = {
  contenedor: {
    width: '70%',
    margin: '20px auto'
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  boton: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '10px',
    border: 'none',
    cursor: 'pointer'
  }
};

export default FormularioInspeccion;
