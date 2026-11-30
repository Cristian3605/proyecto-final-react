import React, { useState, useEffect, useRef } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

function Ejercicio2() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [alerta, setAlerta] = useState('');
  const [, forceUpdate] = useState();

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'Debe tener al menos :min caracteres.'
      }
    })
  );

  const cargarRegistros = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'contactos'));
      const lista = querySnapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
      }));
      setRegistros(lista);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarRegistros();
  }, []);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate((prev) => !prev);
      return;
    }

    setCargando(true);
    try {
      await addDoc(collection(db, 'contactos'), {
        nombre: nombre.trim(),
        correo: correo.trim(),
        mensaje: mensaje.trim(),
        fecha: new Date().toLocaleString('es-CL')
      });
      setNombre('');
      setCorreo('');
      setMensaje('');
      validator.current.hideMessages();
      setAlerta('Registro guardado correctamente en Firestore.');
      cargarRegistros();
    } catch (error) {
      setAlerta('Error al guardar en Firestore.');
    }
    setCargando(false);
  };

  const eliminarRegistro = async (id) => {
    await deleteDoc(doc(db, 'contactos', id));
    cargarRegistros();
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-success text-white">
          <h4 className="mb-0">Ejercicio 2: Formulario Validado y Firestore</h4>
        </div>
        <div className="card-body">
          {alerta && <div className="alert alert-info py-2">{alerta}</div>}

          <form onSubmit={manejarEnvio} className="mb-4">
            <div className="mb-3">
              <label className="form-label">Nombre Completo</label>
              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
              <div className="text-danger small">
                {validator.current.message('nombre', nombre, 'required|min:3')}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Correo Electrónico</label>
              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />
              <div className="text-danger small">
                {validator.current.message('correo', correo, 'required|email')}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Mensaje o Comentario</label>
              <textarea
                className="form-control"
                rows="3"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              ></textarea>
              <div className="text-danger small">
                {validator.current.message('mensaje', mensaje, 'required|min:10')}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={cargando}>
              {cargando ? 'Guardando...' : 'Guardar en Firestore'}
            </button>
          </form>

          <h5>Registros Guardados en la Nube ({registros.length})</h5>
          {registros.length === 0 ? (
            <p className="text-muted">Aún no hay registros en Firestore.</p>
          ) : (
            <div className="list-group">
              {registros.map((reg) => (
                <div
                  key={reg.id}
                  className="list-group-item d-flex justify-content-between align-items-start"
                >
                  <div>
                    <h6 className="mb-1">
                      {reg.nombre} <small className="text-muted">({reg.correo})</small>
                    </h6>
                    <p className="mb-1">{reg.mensaje}</p>
                    <small className="text-secondary">{reg.fecha}</small>
                  </div>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => eliminarRegistro(reg.id)}
                  >
                    Borrar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Ejercicio2;