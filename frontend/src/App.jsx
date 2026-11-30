import React, { useState, useEffect } from 'react';
import Encabezado from './components/Encabezado';
import Pie from './components/Pie';
import ListaProductos from './components/ListaProductos';
import PantallaPedido from './components/PantallaPedido';
import PantallaPago from './components/PantallaPago'; // <-- NUEVO IMPORT

const API_URL = 'http://localhost:3000/api/productos';

function App() {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [filtroActivo, setFiltroActivo] = useState('Todos');
    const [cargando, setCargando] = useState(true);
    const [errorApi, setErrorApi] = useState(null);

    // ESTADOS DE NAVEGACIÓN
    const [pantallaActual, setPantallaActual] = useState('menu'); // 'menu', 'pedido' o 'pago'
    const [carrito, setCarrito] = useState([]);
    const [metodoEnvioElegido, setMetodoEnvioElegido] = useState('delivery'); // Para pasarlo a la pantalla de pago

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                setCargando(true);
                const respuesta = await fetch(API_URL);
                if (!respuesta.ok) throw new Error('Error al cargar los datos.');
                const datos = await respuesta.json();
                setProductos(datos);
            } catch (err) {
                setErrorApi(err.message);
            } finally {
                setCargando(false);
            }
        };
        cargarProductos();
    }, []);

    const agregarAlCarrito = (producto, opcion, precioFinal) => {
        setCarrito([...carrito, { ...producto, opcion, precio: precioFinal, cantidad: 1 }]);
        setPantallaActual('pedido');
    };

    const productosFiltrados = productos.filter(p => {
        const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
        const coincideCategoria = filtroActivo === 'Todos' || p.categoria === filtroActivo;
        return coincideBusqueda && coincideCategoria;
    });

    // --- RENDERIZADO CONDICIONAL DE PANTALLAS ---

        if (pantallaActual === 'pedido') {
        return <PantallaPedido 
                    carrito={carrito} 
                    volverAlMenu={() => setPantallaActual('menu')} 
                    irAlPago={(metodo, nombre) => {
                        setMetodoEnvioElegido(metodo);
                        setNombreCliente(nombre); // Guardamos el nombre
                        setPantallaActual('pago');
                    }} 
                />;
    }
        const [nombreCliente, setNombreCliente] = useState(''); 

        if (pantallaActual === 'pago') {
        return <PantallaPago 
                    carrito={carrito} 
                    metodoEnvio={metodoEnvioElegido} 
                    volverAlPedido={() => setPantallaActual('pedido')} 
                    nombreCliente={nombreCliente} 
                />;
    }

    // PANTALLA PRINCIPAL (MENÚ)
    return (
        <>
            <Encabezado alHacerClicEnPedido={() => setPantallaActual('pedido')} />
            
            <main>
                {/* HERO */}
                <section style={{ textAlign: 'center', padding: '60px 20px 40px', background: 'radial-gradient(circle at center, #1a1005 0%, #0a0a0a 70%)' }}>
                    <div style={{ fontSize: '1.5rem', letterSpacing: '10px', marginBottom: '10px' }}>🔥 🔥 🔥</div>
                    <h1 style={{ fontFamily: 'var(--fuente-titulo)', fontSize: '5rem', background: 'linear-gradient(to right, #ef4444, #facc15)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '10px', lineHeight: '1' }}>
                        FOGONCITO
                    </h1>
                    <p style={{ fontFamily: 'var(--fuente-titulo)', color: '#ef4444', fontSize: '1.2rem', letterSpacing: '3px', marginBottom: '20px' }}>
                        HAMBURGUESERÍA ARTESANAL
                    </p>
                </section>

                {/* FILTROS */}
                <div className="filtros" style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
                    <button onClick={() => setFiltroActivo('Promociones')} className="btn-filtro" style={{ backgroundColor: filtroActivo === 'Promociones' ? 'var(--naranja-fuego)' : '#1a1a1a', color: filtroActivo === 'Promociones' ? 'black' : '#888', border: 'none', padding: '10px 20px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>
                        🍟 PROMOCIONES
                    </button>
                    <button onClick={() => setFiltroActivo('Hamburguesas')} className="btn-filtro" style={{ backgroundColor: filtroActivo === 'Hamburguesas' ? 'var(--naranja-fuego)' : '#1a1a1a', color: filtroActivo === 'Hamburguesas' ? 'black' : '#888', border: 'none', padding: '10px 20px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>
                        🍔 MENÚ COMPLETO
                    </button>
                    <button onClick={() => setFiltroActivo('Bebidas')} className="btn-filtro" style={{ backgroundColor: filtroActivo === 'Bebidas' ? 'var(--naranja-fuego)' : '#1a1a1a', color: filtroActivo === 'Bebidas' ? 'black' : '#888', border: 'none', padding: '10px 20px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>
                        🥤 BEBIDAS
                    </button>
                    <button onClick={() => setFiltroActivo('Todos')} className="btn-filtro" style={{ backgroundColor: filtroActivo === 'Todos' ? 'var(--naranja-fuego)' : '#1a1a1a', color: filtroActivo === 'Todos' ? 'black' : '#888', border: 'none', padding: '10px 20px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>
                        Ver Todo
                    </button>
                </div>

                <section style={{ padding: '0 40px 60px', maxWidth: '1200px', margin: '0 auto' }}>
                    <div className="campo" style={{ marginBottom: '30px', maxWidth: '400px' }}>
                        <input type="search" placeholder="Buscar producto..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} style={{ padding: '15px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white', width: '100%' }} />
                    </div>

                    {cargando && <p style={{ textAlign: 'center', color: 'var(--amarillo)' }}>Cargando menú...</p>}
                    {errorApi && <p className="mensaje-error" style={{ display: 'block', textAlign: 'center' }}>{errorApi}</p>}

                    {!cargando && !errorApi && (
                        <ListaProductos 
                            productos={productosFiltrados} 
                            alAgregar={agregarAlCarrito} 
                        />
                    )}
                </section>
            </main>
            <Pie />
        </>
    );
}

export default App;