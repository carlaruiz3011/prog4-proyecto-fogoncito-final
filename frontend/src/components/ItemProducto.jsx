import React from 'react';

const ItemProducto = ({ producto, alEliminar }) => { // Le saqué el alEditar para que quede como e-commerce
    return (
        <article style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#111', border: '1px solid #222' }}>
            
            {/* Imagen del producto (puse un emoji de hamburguesa para que se vea bien ya que no tenemos las fotos reales) */}
            <div style={{ backgroundColor: '#1a1a1a', padding: '40px', textAlign: 'center', fontSize: '4rem' }}>
                🍔
            </div>

            <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'white' }}>{producto.nombre}</h3>
                
                {/* Simulamos los ingredientes como en tu Figma */}
                <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '20px', flexGrow: 1 }}>
                    Pan de manteca · Carne · Cheddar · Salsas especiales
                </p>

                {/* Botones de Simple / Doble / Triple */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <button style={{ backgroundColor: 'var(--naranja-fuego)', color: 'black', border: 'none', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem' }}>Simple</button>
                    <button style={{ backgroundColor: '#222', color: '#888', border: '1px solid #333', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem' }}>Doble</button>
                    <button style={{ backgroundColor: '#222', color: '#888', border: '1px solid #333', padding: '5px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem' }}>Triple</button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--amarillo)', fontSize: '2rem' }}>
                        ${producto.precio}
                    </span>
                    <button className="btn-agregar" style={{ padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold' }}>
                        AGREGAR
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ItemProducto;