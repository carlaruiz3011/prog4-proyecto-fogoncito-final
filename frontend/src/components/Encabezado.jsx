import React from 'react';

const Encabezado = () => {
    return (
        <header>
            <div className="logo">
                <span className="logo-icon" aria-hidden="true">🔥</span>
                <h1>FOGONCITO ADMIN</h1>
            </div>
            <nav>
                <ul>
                    <li><a href="#" className="nav-link" aria-current="page">Productos</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Encabezado;