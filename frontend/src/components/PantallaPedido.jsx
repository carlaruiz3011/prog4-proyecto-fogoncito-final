import React, { useState } from 'react';

const PantallaPedido = ({ carrito, volverAlMenu, irAlPago }) => {
    const [metodoEnvio, setMetodoEnvio] = useState('delivery');
    
    // Estados para los inputs y errores
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [error, setError] = useState('');

    const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const costoEnvio = metodoEnvio === 'delivery' ? 1500 : 0;
    const total = subtotal + costoEnvio;

    // Función al tocar "CONFIRMAR PEDIDO"
    const manejarConfirmacion = () => {
        if (nombre.trim() === '' || apellido.trim() === '') {
            setError('Por favor, completá tu nombre y apellido para continuar.');
            return; // Frena la ejecución acá
        }
        
        if (carrito.length === 0) {
            setError('Tu carrito está vacío. Agregá productos antes de continuar.');
            return;
        }

        setError(''); // Limpiamos errores
        irAlPago(metodoEnvio, `${nombre} ${apellido}`); // Pasamos el nombre completo al pago
    };

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
                <button onClick={volverAlMenu} style={{ backgroundColor: '#222', color: 'white', border: '1px solid #333', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}>
                    ← Volver
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.5rem' }}>🔥</span>
                    <h2 style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--naranja-fuego)', margin: 0 }}>FOGONCITO</h2>
                </div>
            </div>

            <h1 style={{ fontFamily: 'var(--fuente-titulo)', fontSize: '3rem', marginBottom: '30px' }}>Tu pedido</h1>

            {carrito.length === 0 ? (
                <p style={{ color: '#888', fontSize: '1.2rem', marginBottom: '40px' }}>Tu carrito está vacío.</p>
            ) : (
                carrito.map((item, index) => (
                    <div key={index} style={{ backgroundColor: '#1a1a1a', borderRadius: '15px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', border: '1px solid #222' }}>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{item.nombre}</h3>
                            <p style={{ margin: 0, color: '#888', fontSize: '0.9rem' }}>{item.opcion}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <button style={{ backgroundColor: '#333', color: 'white', border: 'none', width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer' }}>-</button>
                                <span style={{ fontWeight: 'bold' }}>{item.cantidad}</span>
                                <button style={{ backgroundColor: 'var(--naranja-fuego)', color: 'black', border: 'none', width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                            </div>
                            <span style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--amarillo)', fontSize: '1.5rem', minWidth: '100px', textAlign: 'right' }}>
                                ${(item.precio * item.cantidad).toLocaleString('es-AR')}
                            </span>
                        </div>
                    </div>
                ))
            )}

            <h3 style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--naranja-fuego)', fontSize: '1.8rem', marginTop: '40px' }}>¿Quién hace el pedido?</h3>
            
            {/* Mensaje de error si falta llenar algo */}
            {error && <div className="mensaje-error" style={{ display: 'block', marginBottom: '20px' }}>{error}</div>}

            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#888', fontSize: '0.8rem', fontWeight: 'bold' }}>NOMBRE *</label>
                    <input 
                        type="text" 
                        placeholder="Juan" 
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        style={{ padding: '15px', borderRadius: '10px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }} 
                    />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ color: '#888', fontSize: '0.8rem', fontWeight: 'bold' }}>APELLIDO *</label>
                    <input 
                        type="text" 
                        placeholder="García" 
                        value={apellido}
                        onChange={(e) => setApellido(e.target.value)}
                        style={{ padding: '15px', borderRadius: '10px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }} 
                    />
                </div>
            </div>

            <h3 style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--naranja-fuego)', fontSize: '1.8rem', marginBottom: '20px' }}>¿Cómo lo querés?</h3>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                <div onClick={() => setMetodoEnvio('delivery')} style={{ flex: 1, padding: '25px', borderRadius: '15px', cursor: 'pointer', backgroundColor: metodoEnvio === 'delivery' ? 'rgba(249, 115, 22, 0.1)' : '#1a1a1a', border: metodoEnvio === 'delivery' ? '2px solid var(--naranja-fuego)' : '2px solid #222' }}>
                    <span style={{ fontSize: '2rem' }}>🛵</span>
                    <h4 style={{ margin: '10px 0 5px 0', fontSize: '1.2rem' }}>Delivery</h4>
                    <p style={{ margin: 0, color: '#888', fontSize: '0.9rem' }}>Envío: $1.500</p>
                </div>
                <div onClick={() => setMetodoEnvio('retiro')} style={{ flex: 1, padding: '25px', borderRadius: '15px', cursor: 'pointer', backgroundColor: metodoEnvio === 'retiro' ? 'rgba(249, 115, 22, 0.1)' : '#1a1a1a', border: metodoEnvio === 'retiro' ? '2px solid var(--naranja-fuego)' : '2px solid #222' }}>
                    <span style={{ fontSize: '2rem' }}>🏪</span>
                    <h4 style={{ margin: '10px 0 5px 0', fontSize: '1.2rem' }}>Pasa a retirar</h4>
                    <p style={{ margin: 0, color: '#888', fontSize: '0.9rem' }}>Sin costo de envío</p>
                </div>
            </div>

            <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '15px', border: '1px solid #222' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: '#888' }}>
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString('es-AR')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: '#888' }}>
                    <span>Envío</span>
                    <span>${costoEnvio.toLocaleString('es-AR')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #333', paddingTop: '20px', fontFamily: 'var(--fuente-titulo)', fontSize: '1.8rem', color: 'var(--amarillo)' }}>
                    <span>TOTAL</span>
                    <span>${total.toLocaleString('es-AR')}</span>
                </div>
            </div>

            <button 
                onClick={manejarConfirmacion}
                style={{ width: '100%', background: 'linear-gradient(90deg, #ef4444 0%, #f97316 100%)', color: 'black', border: 'none', padding: '20px', borderRadius: '15px', fontSize: '1.2rem', fontWeight: 'bold', marginTop: '30px', cursor: 'pointer', fontFamily: 'var(--fuente-titulo)', letterSpacing: '1px' }}>
                CONFIRMAR PEDIDO
            </button>

        </div>
    );
};

export default PantallaPedido;