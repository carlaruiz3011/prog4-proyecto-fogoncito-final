import React from 'react';

const ItemProducto = ({ producto, alEditar, alEliminar }) => {
    return (
        <article>
            <h3>{producto.nombre}</h3>
            <p>Categoría: {producto.categoria}</p>
            <div className="precio-y-boton">
                <span className="precio">${producto.precio}</span>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-agregar" style={{ backgroundColor: '#333' }} onClick={() => alEditar(producto)}>
                        Editar
                    </button>
                    <button className="btn-agregar" style={{ backgroundColor: 'var(--color-error)' }} onClick={() => alEliminar(producto.id)}>
                        Eliminar
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ItemProducto;