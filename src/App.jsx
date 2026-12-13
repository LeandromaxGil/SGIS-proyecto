// Importación de React, las rutas y todos los componentes
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './Inicio';
import FormularioInspeccion from './FormularioInspeccion';
import ListaNormas from './ListaNormas';
import ListaElementos from './ListaElementos';
import HistorialInspecciones from './HistorialInspecciones';
import Informes from './Informes';
import Footer from './Footer';

/**
 * Componente principal App
 * Función: Gestionar toda la navegación entre las páginas del sistema
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/inspeccion" element={<FormularioInspeccion />} />
        <Route path="/normas" element={<ListaNormas />} />
        <Route path="/elementos" element={<ListaElementos />} />
        <Route path="/historial" element={<HistorialInspecciones />} />
        <Route path="/informes" element={<Informes />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
