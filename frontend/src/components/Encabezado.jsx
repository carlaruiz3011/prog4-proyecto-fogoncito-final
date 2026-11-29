import React from 'react';

const Encabezado = () => {
    return (
        <header style={{ borderBottom: 'none' }}>
            <div className="logo">
                <span className="logo-icon">🔥</span>
                <h1 style={{ background: 'linear-gradient(to right, #ef4444, #facc15)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    FOGONCITO
                </h1>
            </div>
            <nav>
                <a href="#" className="btn-header" style={{ borderRadius: '20px', padding: '10px 20px', color: 'white', border: '1px solid #333' }}>
                    🛒 Mi pedido
                </a>
            </nav>
        </header>
    );
};

export default Encabezado;