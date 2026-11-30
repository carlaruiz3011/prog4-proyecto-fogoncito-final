import React from 'react';

const Encabezado = ({ alHacerClicEnPedido }) => {
    return (
        <header style={{ borderBottom: 'none' }}>
            <div className="logo">
                <span className="logo-icon">🔥</span>
                <h1 style={{ background: 'linear-gradient(to right, #ef4444, #facc15)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    FOGONCITO
                </h1>
            </div>
            <nav>
                <button onClick={alHacerClicEnPedido} className="btn-header" style={{ borderRadius: '20px', padding: '10px 20px', color: 'white', border: '1px solid #333', backgroundColor: '#1a1a1a', cursor: 'pointer', fontWeight: 'bold' }}>
                    🛒 Mi pedido
                </button>
            </nav>
        </header>
    );
};

export default Encabezado;