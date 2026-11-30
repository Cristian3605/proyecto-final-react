import React, { Component } from 'react';
import ProductoItem from './ProductoItem';

class Ejercicio1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [
        { id: 1, nombre: 'Teclado Mecánico RGB', precio: 45990 },
        { id: 2, nombre: 'Mouse Gamer Inalámbrico', precio: 32990 },
        { id: 3, nombre: 'Audífonos Over-Ear', precio: 54990 }
      ],
      carrito: []
    };
  }

  agregarAlCarrito = (producto) => {
    this.setState((prevState) => ({
      carrito: [...prevState.carrito, { ...producto, itemId: Date.now() + Math.random() }]
    }));
  };

  eliminarDelCarrito = (itemId) => {
    this.setState((prevState) => ({
      carrito: prevState.carrito.filter((item) => item.itemId !== itemId)
    }));
  };

  vaciarCarrito = () => {
    this.setState({ carrito: [] });
  };

  render() {
    const { productos, carrito } = this.state;
    const total = carrito.reduce((acc, item) => acc + item.precio, 0);

    return (
      <div className="container mt-4">
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Ejercicio 1: Catálogo de Productos y Carrito</h4>
          </div>
          <div className="card-body">
            <h5 className="mb-3">Productos Disponibles</h5>
            <div className="row">
              {productos.map((prod) => (
                <ProductoItem
                  key={prod.id}
                  producto={prod}
                  onAgregar={this.agregarAlCarrito}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Carrito de Compras ({carrito.length})</h5>
            {carrito.length > 0 && (
              <button className="btn btn-outline-light btn-sm" onClick={this.vaciarCarrito}>
                Vaciar Carrito
              </button>
            )}
          </div>
          <div className="card-body">
            {carrito.length === 0 ? (
              <p className="text-muted text-center my-2">El carrito está vacío.</p>
            ) : (
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th className="text-end">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {carrito.map((item) => (
                    <tr key={item.itemId}>
                      <td>{item.nombre}</td>
                      <td>${item.precio.toLocaleString('es-CL')}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => this.eliminarDelCarrito(item.itemId)}
                        >
                          Quitar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="fw-bold">
                    <td>Total a Pagar</td>
                    <td colSpan="2">${total.toLocaleString('es-CL')}</td>
                  </tr>
                </tfoot>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default Ejercicio1;