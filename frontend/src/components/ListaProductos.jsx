import React from 'react';
import ItemProducto from './ItemProducto';

const ListaProductos = ({ productos, alEditar, alEliminar }) => {
    // Punto 9: Mensaje de listado vacío
    if (productos.length === 0) {
        return <p style={{ color: 'var(--texto-gris)', fontSize: '1.2rem' }}>No se encontraron productos para mostrar.</p>;
    }

    return (
        <div className="grilla-productos">
            {/* Punto 6: Renderizado con map y key estable */}
            {productos.map((prod) => (
                <ItemProducto 
                    key={prod.id} 
                    producto={prod} 
                    alEditar={alEditar} 
                    alEliminar={alEliminar} 
                />
            ))}
        </div>
    );
};

export default ListaProductos;