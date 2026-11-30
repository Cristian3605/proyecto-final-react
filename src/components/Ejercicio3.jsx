import React, { useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';

function Ejercicio3() {
  const [usuario, setUsuario] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [esRegistro, setEsRegistro] = useState(false);
  const [errorAuth, setErrorAuth] = useState('');

  const [archivoNombre, setArchivoNombre] = useState('');
  const [archivoData, setArchivoData] = useState('');
  const [archivoTipo, setArchivoTipo] = useState('');
  const [archivos, setArchivos] = useState([]);
  const [subiendo, setSubiendo] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      if (user) {
        cargarArchivos();
      }
    });
    return () => unsubscribe();
  }, []);

  const manejarAuth = async (e) => {
    e.preventDefault();
    setErrorAuth('');
    try {
      if (esRegistro) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setEmail('');
      setPassword('');
    } catch (error) {
      setErrorAuth('Verifica tus credenciales o usa una contraseña de al menos 6 caracteres.');
    }
  };

  const cerrarSesion = async () => {
    await signOut(auth);
    setArchivos([]);
  };

  const seleccionarArchivo = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 700000) {
      alert('El archivo debe pesar menos de 700 KB.');
      e.target.value = '';
      return;
    }

    setArchivoNombre(file.name);
    setArchivoTipo(file.type);

    const reader = new FileReader();
    reader.onloadend = () => {
      setArchivoData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const cargarArchivos = async () => {
    const querySnapshot = await getDocs(collection(db, 'archivos'));
    const lista = querySnapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data()
    }));
    setArchivos(lista);
  };

  const subirArchivo = async (e) => {
    e.preventDefault();
    if (!archivoData) return;

    setSubiendo(true);
    try {
      await addDoc(collection(db, 'archivos'), {
        nombre: archivoNombre,
        tipo: archivoTipo,
        contenido: archivoData,
        autor: usuario.email,
        fecha: new Date().toLocaleString('es-CL')
      });
      setArchivoNombre('');
      setArchivoData('');
      setArchivoTipo('');
      e.target.reset();
      cargarArchivos();
    } catch (error) {
      alert('Error al guardar el archivo.');
    }
    setSubiendo(false);
  };

  const eliminarArchivo = async (id) => {
    await deleteDoc(doc(db, 'archivos', id));
    cargarArchivos();
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Ejercicio 3: Autenticación y Gestor de Archivos</h4>
          {usuario && (
            <button className="btn btn-outline-light btn-sm" onClick={cerrarSesion}>
              Cerrar Sesión ({usuario.email})
            </button>
          )}
        </div>

        <div className="card-body">
          {!usuario ? (
            <div className="row justify-content-center">
              <div className="col-md-6">
                <h5 className="mb-3">{esRegistro ? 'Crear Cuenta Nueva' : 'Iniciar Sesión'}</h5>
                {errorAuth && <div className="alert alert-danger py-2">{errorAuth}</div>}

                <form onSubmit={manejarAuth}>
                  <div className="mb-3">
                    <label className="form-label">Correo Electrónico</label>
                    <input
                      type="email"
                      className="form-control"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Contraseña</label>
                    <input
                      type="password"
                      className="form-control"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-100 mb-2">
                    {esRegistro ? 'Registrarse' : 'Entrar'}
                  </button>
                </form>

                <button
                  className="btn btn-link w-100"
                  onClick={() => setEsRegistro(!esRegistro)}
                >
                  {esRegistro
                    ? '¿Ya tienes cuenta? Inicia sesión aquí'
                    : '¿No tienes cuenta? Regístrate aquí'}
                </button>
              </div>
            </div>
          ) : (
            <div>
              <form onSubmit={subirArchivo} className="row g-3 align-items-center mb-4">
                <div className="col-md-8">
                  <input
                    type="file"
                    className="form-control"
                    onChange={seleccionarArchivo}
                    required
                  />
                  <small className="text-muted">Tamaño máximo recomendado: 700 KB (imágenes o documentos).</small>
                </div>
                <div className="col-md-4 d-grid">
                  <button type="submit" className="btn btn-success" disabled={subiendo || !archivoData}>
                    {subiendo ? 'Subiendo...' : 'Subir Archivo'}
                  </button>
                </div>
              </form>

              <h5>Archivos Almacenados ({archivos.length})</h5>
              {archivos.length === 0 ? (
                <p className="text-muted">No hay archivos subidos todavía.</p>
              ) : (
                <div className="row g-3">
                  {archivos.map((item) => (
                    <div key={item.id} className="col-md-4">
                      <div className="card h-100">
                        {item.tipo && item.tipo.startsWith('image/') && (
                          <img
                            src={item.contenido}
                            alt={item.nombre}
                            className="card-img-top"
                            style={{ height: '160px', objectFit: 'cover' }}
                          />
                        )}
                        <div className="card-body">
                          <h6 className="card-title text-truncate">{item.nombre}</h6>
                          <p className="card-text small text-muted mb-1">Subido por: {item.autor}</p>
                          <p className="card-text small text-secondary">{item.fecha}</p>
                        </div>
                        <div className="card-footer d-flex justify-content-between">
                          <a
                            href={item.contenido}
                            download={item.nombre}
                            className="btn btn-primary btn-sm"
                          >
                            Descargar
                          </a>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => eliminarArchivo(item.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Ejercicio3;