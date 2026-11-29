import React, { useState } from 'react';

const ItemProducto = ({ producto }) => {
    // Estado para guardar qué opción seleccionó el usuario (por defecto 'Simple')
    const [opcion, setOpcion] = useState('Simple');

    // Calculamos el precio final según la opción
    const calcularPrecio = () => {
        let extra = 0;
        if (opcion === 'Doble') extra = 2000; // Ajustá estos valores si querés
        if (opcion === 'Triple') extra = 4000;
        return producto.precio + extra;
    };

    // Formateador de moneda para que quede lindo (ej: 17500 -> 17.500)
    const precioFormateado = calcularPrecio().toLocaleString('es-AR');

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
                
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1 }}>
                    {producto.descripcion}
                </p>

                {/* Botones Simple/Doble/Triple (Solo se muestran en hamburguesas) */}
                {producto.categoria === 'Hamburguesas' && (
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <button 
                            onClick={() => setOpcion('Simple')}
                            style={{ 
                                backgroundColor: opcion === 'Simple' ? 'var(--naranja-fuego)' : '#222', 
                                color: opcion === 'Simple' ? 'black' : '#888', 
                                border: opcion === 'Simple' ? 'none' : '1px solid #333', 
                                padding: '5px 15px', 
                                borderRadius: '20px', 
                                fontWeight: 'bold', 
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}>
                            Simple
                        </button>
                        <button 
                            onClick={() => setOpcion('Doble')}
                            style={{ 
                                backgroundColor: opcion === 'Doble' ? 'var(--naranja-fuego)' : '#222', 
                                color: opcion === 'Doble' ? 'black' : '#888', 
                                border: opcion === 'Doble' ? 'none' : '1px solid #333', 
                                padding: '5px 15px', 
                                borderRadius: '20px', 
                                fontWeight: 'bold', 
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}>
                            Doble
                        </button>
                        <button 
                            onClick={() => setOpcion('Triple')}
                            style={{ 
                                backgroundColor: opcion === 'Triple' ? 'var(--naranja-fuego)' : '#222', 
                                color: opcion === 'Triple' ? 'black' : '#888', 
                                border: opcion === 'Triple' ? 'none' : '1px solid #333', 
                                padding: '5px 15px', 
                                borderRadius: '20px', 
                                fontWeight: 'bold', 
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}>
                            Triple
                        </button>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--amarillo)', fontSize: '1.8rem' }}>
                        ${precioFormateado}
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