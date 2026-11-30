import React, { useState } from 'react';

const PantallaPago = ({ carrito, metodoEnvio, volverAlPedido }) => {
    const [metodoPago, setMetodoPago] = useState('transferencia');

    // Cálculo del total para mostrarlo en el resumen
    const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const costoEnvio = metodoEnvio === 'delivery' ? 1500 : 0;
    const total = subtotal + costoEnvio;

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            
            {/* Header del checkout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
                <button onClick={volverAlPedido} style={{ backgroundColor: '#222', color: 'white', border: '1px solid #333', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}>
                    ← Volver
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.5rem' }}>🔥</span>
                    <h2 style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--naranja-fuego)', margin: 0 }}>FOGONCITO</h2>
                </div>
            </div>

            <h1 style={{ fontFamily: 'var(--fuente-titulo)', fontSize: '3rem', marginBottom: '5px' }}>Método de pago</h1>
            <p style={{ color: '#888', marginBottom: '40px' }}>Pedido de [Tu Nombre]</p>

            {/* Si el método de envío es Delivery, mostramos la dirección */}
            {metodoEnvio === 'delivery' && (
                <div style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--naranja-fuego)', fontSize: '1.8rem', marginBottom: '20px' }}>🛵 Dirección de entrega</h3>
                    <input 
                        type="text" 
                        placeholder="Ej: Av. Corrientes 1234, CABA" 
                        style={{ width: '100%', padding: '15px', borderRadius: '10px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }} 
                    />
                </div>
            )}

            {/* Métodos de pago */}
            <h3 style={{ fontFamily: 'var(--fuente-titulo)', color: 'var(--naranja-fuego)', fontSize: '1.8rem', marginBottom: '20px' }}>¿Cómo querés pagar?</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '40px' }}>
                
                {/* Tarjeta */}
                <div 
                    onClick={() => setMetodoPago('tarjeta')} 
                    style={{ 
                        padding: '20px', borderRadius: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px',
                        backgroundColor: metodoPago === 'tarjeta' ? 'rgba(249, 115, 22, 0.1)' : '#1a1a1a', 
                        border: metodoPago === 'tarjeta' ? '2px solid var(--naranja-fuego)' : '2px solid #222' 
                    }}>
                    <span style={{ fontSize: '1.5rem' }}>💳</span>
                    <h4 style={{ margin: 0, fontSize: '1.2rem' }}>Tarjeta de crédito/débito</h4>
                </div>

                {/* Transferencia */}
                <div 
                    onClick={() => setMetodoPago('transferencia')} 
                    style={{ 
                        padding: '20px', borderRadius: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px',
                        backgroundColor: metodoPago === 'transferencia' ? 'rgba(249, 115, 22, 0.1)' : '#1a1a1a', 
                        border: metodoPago === 'transferencia' ? '2px solid var(--naranja-fuego)' : '2px solid #222' 
                    }}>
                    <span style={{ fontSize: '1.5rem' }}>🏛️</span>
                    <h4 style={{ margin: 0, fontSize: '1.2rem' }}>Transferencia bancaria</h4>
                    {metodoPago === 'transferencia' && <span style={{ marginLeft: 'auto', color: 'var(--naranja-fuego)' }}>✓</span>}
                </div>

                {/* Si elige Transferencia, mostramos los datos bancarios */}
                {metodoPago === 'transferencia' && (
                    <div style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: '15px', border: '1px solid #222', marginTop: '10px' }}>
                        <p style={{ color: 'var(--amarillo)', fontWeight: 'bold', marginBottom: '15px' }}>Datos para transferir:</p>
                        <p style={{ color: '#888', marginBottom: '5px' }}>CBU: <span style={{ color: 'white' }}>0000003100123456789012</span></p>
                        <p style={{ color: '#888', marginBottom: '5px' }}>Alias: <span style={{ color: 'white' }}>fogoncito.hamburguer</span></p>
                        <p style={{ color: '#888' }}>Titular: <span style={{ color: 'white' }}>Fogoncito SRL</span></p>
                    </div>
                )}
            </div>

            {/* Resumen de pago */}
            <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '15px', border: '1px solid #222' }}>
                <p style={{ color: 'white', fontWeight: 'bold', marginBottom: '20px', fontSize: '1.2rem' }}>Resumen</p>
                
                {carrito.map((item, index) => (
                    <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#888' }}>
                        <span>{item.cantidad}× {item.nombre} ({item.opcion})</span>
                        <span>${(item.precio * item.cantidad).toLocaleString('es-AR')}</span>
                    </div>
                ))}

                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #333', paddingTop: '20px', marginTop: '20px', fontFamily: 'var(--fuente-titulo)', fontSize: '1.8rem', color: 'var(--amarillo)' }}>
                    <span>TOTAL</span>
                    <span>${total.toLocaleString('es-AR')}</span>
                </div>
            </div>

            <button style={{ width: '100%', background: 'linear-gradient(90deg, #ef4444 0%, #f97316 100%)', color: 'black', border: 'none', padding: '20px', borderRadius: '15px', fontSize: '1.2rem', fontWeight: 'bold', marginTop: '30px', cursor: 'pointer', fontFamily: 'var(--fuente-titulo)', letterSpacing: '1px' }}>
                FINALIZAR PAGO
            </button>

        </div>
    );
};

export default PantallaPago;