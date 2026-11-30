import React from 'react';

function ProductoItem({ producto, onAgregar }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{producto.nombre}</h5>
            <p className="card-text text-muted">
              Precio: <strong>${producto.precio.toLocaleString('es-CL')}</strong>
            </p>
          </div>
          <button
            className="btn btn-primary w-100 mt-2"
            onClick={() => onAgregar(producto)}
          >
            Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductoItem;