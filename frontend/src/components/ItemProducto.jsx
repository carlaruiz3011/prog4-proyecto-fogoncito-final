import React, { useState } from 'react';

const ItemProducto = ({ producto, alAgregar }) => {
    const [opcion, setOpcion] = useState('Simple');

    const calcularPrecio = () => {
        let extra = 0;
        if (opcion === 'Doble') extra = 2000;
        if (opcion === 'Triple') extra = 4000;
        return producto.precio + extra;
    };

    const precioFinal = calcularPrecio();

    return (
        <article style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#111', border: '1px solid #222', borderRadius: '15px' }}>
            <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
                <img src={producto.imagen} alt={`Foto de ${producto.nombre}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'white', fontFamily: 'var(--fuente-titulo)' }}>{producto.nombre}</h3>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>{producto.descripcion}</p>

                {(producto.categoria === 'Hamburguesas' || producto.categoria === 'Promociones') && (
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        {['Simple', 'Doble', 'Triple'].map(op => (
                            <button 
                                key={op}
                                onClick={() => setOpcion(op)}
                                style={{ 
                                    backgroundColor: opcion === op ? 'var(--naranja-fuego)' : '#222', 
                                    color: opcion === op ? 'black' : '#888', 
                                    border: 'none', 
                                    padding: '5px 15px', 
                                    borderRadius: '20px', 
                                    fontWeight: 'bold', 
                                    fontSize: '0.8rem',
                                    cursor: 'pointer'
                                }}>
                                {op}
                            </button>
                        ))}
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--amarillo)', fontSize: '1.8rem' }}>
                        ${precioFinal.toLocaleString('es-AR')}
                    </span>
                    <button 
                        className="btn-agregar" 
                        onClick={() => alAgregar(producto, opcion, precioFinal)}
                        style={{ padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
                        AGREGAR
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ItemProducto;