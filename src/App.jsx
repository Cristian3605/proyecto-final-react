import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Ejercicio1 from './components/Ejercicio1';
import Ejercicio2 from './components/Ejercicio2';
import Ejercicio3 from './components/Ejercicio3';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            Proyecto React + Firebase
          </NavLink>
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/">
              Ejercicio 1 (Productos)
            </NavLink>
            <NavLink className="nav-link" to="/ejercicio2">
              Ejercicio 2 (Formulario)
            </NavLink>
            <NavLink className="nav-link" to="/ejercicio3">
              Ejercicio 3 (Auth y Archivos)
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="pb-5">
        <Routes>
          <Route path="/" element={<Ejercicio1 />} />
          <Route path="/ejercicio2" element={<Ejercicio2 />} />
          <Route path="/ejercicio3" element={<Ejercicio3 />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;