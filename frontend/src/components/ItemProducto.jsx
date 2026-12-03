import React, { useState } from 'react';

const ItemProducto = ({ producto, alAgregar }) => {
    const [opcion, setOpcion] = useState('Simple');
    const [agregado, setAgregado] = useState(false); // Estado para el botón "1"

    const calcularPrecio = () => {
        let extra = 0;
        if (opcion === 'Doble') extra = 2000;
        if (opcion === 'Triple') extra = 4000;
        return producto.precio + extra;
    };

    const precioFinal = calcularPrecio();

    const manejarAgregar = () => {
        alAgregar(producto, opcion, precioFinal);
        setAgregado(true);
    };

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
                    
                    {/* Lógica visual del botón AGREGAR / 1 */}
                    {!agregado ? (
                        <button 
                            onClick={manejarAgregar}
                            style={{ padding: '10px 20px', borderRadius: '25px', fontWeight: 'bold', border: 'none', cursor: 'pointer', backgroundColor: 'var(--naranja-fuego)', color: 'black' }}>
                            AGREGAR
                        </button>
                    ) : (
                        <button 
                            onClick={manejarAgregar}
                            style={{ backgroundColor: 'black', color: 'white', border: '1px solid #333', borderRadius: '25px', width: '90px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
                            <span style={{ backgroundColor: '#222', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '0.8rem' }}>1</span>
                            <span style={{ fontSize: '0.9rem' }}>AGREGAR</span>
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
};

export default ItemProducto;