import React from 'react';

const Encabezado = ({ alHacerClicEnPedido, cantidadItems }) => {
    return (
        <header style={{ borderBottom: 'none' }}>
            <div className="logo">
                <span className="logo-icon">🔥</span>
                <h1 style={{ background: 'linear-gradient(to right, #ef4444, #facc15)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    FOGONCITO
                </h1>
            </div>
            <nav>
                <button 
                    onClick={alHacerClicEnPedido} 
                    className="btn-header" 
                    style={{ borderRadius: '20px', padding: '10px 20px', color: 'white', border: '1px solid #333', backgroundColor: 'var(--naranja-fuego)', cursor: 'pointer', fontWeight: 'bold', position: 'relative' }}
                >
                    🛒 Mi pedido
                    
                    {/* LA BOLITA ROJA CON LA CANTIDAD */}
                    {cantidadItems > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            backgroundColor: 'red',
                            color: 'white',
                            borderRadius: '50%',
                            width: '22px',
                            height: '22px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                        }}>
                            {cantidadItems}
                        </span>
                    )}
                </button>
            </nav>
        </header>
    );
};

export default Encabezado;