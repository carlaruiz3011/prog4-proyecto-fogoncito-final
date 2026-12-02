import React from 'react';
import ItemProducto from './ItemProducto';

const ListaProductos = ({ productos, alAgregar }) => {
    if (productos.length === 0) {
        return <p style={{ color: 'var(--texto-gris)', fontSize: '1.2rem' }}>No se encontraron productos para mostrar.</p>;
    }

    return (
        <div className="grilla-productos">
            {productos.map((prod) => (
                <ItemProducto 
                    key={prod.id} 
                    producto={prod} 
                    alAgregar={alAgregar}
                />
            ))}
        </div>
    );
};

export default ListaProductos;
