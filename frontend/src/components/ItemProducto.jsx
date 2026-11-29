import React from 'react';

const ItemProducto = ({ producto }) => {
    return (
        <article style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#111', border: '1px solid #222', borderRadius: '15px' }}>
            
            {/* Imagen real traída de la API */}
            <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
                <img 
                    src={producto.imagen} 
                    alt={`Foto de ${producto.nombre}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
            </div>

            <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'white', fontFamily: 'var(--fuente-titulo)' }}>
                    {producto.nombre}
                </h3>
                
                {/* Descripción traída de la API */}
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>
                    {producto.descripcion}
                </p>

                {/* Botones Simple/Doble/Triple (Visuales) */}
                {producto.categoria === 'Hamburguesas' && (
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <button style={{ backgroundColor: 'var(--naranja-fuego)', color: 'black', border: 'none', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem' }}>Simple</button>
                        <button style={{ backgroundColor: '#222', color: '#888', border: '1px solid #333', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem' }}>Doble</button>
                        <button style={{ backgroundColor: '#222', color: '#888', border: '1px solid #333', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem' }}>Triple</button>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--amarillo)', fontSize: '1.8rem' }}>
                        ${producto.precio}
                    </span>
                    <button className="btn-agregar" style={{ padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', border: 'none' }}>
                        AGREGAR
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ItemProducto;