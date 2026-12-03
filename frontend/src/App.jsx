import React, { useState, useEffect } from 'react';
import Encabezado from './components/Encabezado';
import Pie from './components/Pie';
import ListaProductos from './components/ListaProductos';
import PantallaPedido from './components/PantallaPedido';
import PantallaPago from './components/PantallaPago';

const API_URL = 'http://localhost:3000/api/productos';

function App() {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [filtroActivo, setFiltroActivo] = useState('Todos');
    const [cargando, setCargando] = useState(true);
    const [errorApi, setErrorApi] = useState(null);

    const [pantallaActual, setPantallaActual] = useState('menu'); 
    const [carrito, setCarrito] = useState([]);
    const [metodoEnvioElegido, setMetodoEnvioElegido] = useState('delivery'); 
    const [nombreCliente, setNombreCliente] = useState(''); 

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

    // 1. AGREGA AL CARRITO SIN REDIRIGIR
    const agregarAlCarrito = (producto, opcion, precioFinal) => {
        setCarrito([...carrito, { ...producto, opcion, precio: precioFinal, cantidad: 1 }]);
        // ¡Ojo! Saqué la línea que te mandaba a la pantalla de pedido.
    };

    // 2. CALCULAMOS EL TOTAL Y LA CANTIDAD PARA LA BARRA FLOTANTE
    const cantidadTotalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const totalCarrito = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

    const productosFiltrados = productos.filter(p => {
        const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
        const coincideCategoria = filtroActivo === 'Todos' || p.categoria === filtroActivo;
        return coincideBusqueda && coincideCategoria;
    });

    if (pantallaActual === 'pedido') {
        return (
            <PantallaPedido 
                carrito={carrito} 
                volverAlMenu={() => setPantallaActual('menu')} 
                irAlPago={(metodo, nombre) => {
                    setMetodoEnvioElegido(metodo);
                    setNombreCliente(nombre);
                    setPantallaActual('pago');
                }} 
            />
        );
    }

    if (pantallaActual === 'pago') {
        return (
            <PantallaPago 
                carrito={carrito} 
                metodoEnvio={metodoEnvioElegido} 
                volverAlPedido={() => setPantallaActual('pedido')} 
                nombreCliente={nombreCliente}
            />
        );
    }

    return (
        <>
            {/* Le pasamos la cantidad de items al encabezado */}
            <Encabezado 
                alHacerClicEnPedido={() => setPantallaActual('pedido')} 
                cantidadItems={cantidadTotalItems}
            />
            
            <main style={{ paddingBottom: cantidadTotalItems > 0 ? '100px' : '0' }}>
                <section style={{ textAlign: 'center', padding: '60px 20px 40px', background: 'radial-gradient(circle at center, #1a1005 0%, #0a0a0a 70%)' }}>
                    <div style={{ fontSize: '1.5rem', letterSpacing: '10px', marginBottom: '10px' }}>🔥 🔥 🔥</div>
                    <h1 style={{ fontFamily: 'var(--fuente-titulo)', fontSize: '5rem', background: 'linear-gradient(to right, #ef4444, #facc15)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '10px', lineHeight: '1' }}>
                        FOGONCITO
                    </h1>
                    <p style={{ fontFamily: 'var(--fuente-titulo)', color: '#ef4444', fontSize: '1.2rem', letterSpacing: '3px', marginBottom: '20px' }}>
                        HAMBURGUESERÍA ARTESANAL
                    </p>
                </section>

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

            {/* 3. LA BARRA FLOTANTE (Solo aparece si hay items en el carrito) */}
            {cantidadTotalItems > 0 && (
                <div style={{
                    position: 'fixed',
                    bottom: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '90%',
                    maxWidth: '800px',
                    background: 'linear-gradient(90deg, #ef4444 0%, #f97316 100%)',
                    color: 'black',
                    padding: '15px 25px',
                    borderRadius: '15px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontWeight: 'bold',
                    fontFamily: 'var(--fuente-titulo)',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    boxShadow: '0 10px 25px rgba(249, 115, 22, 0.3)',
                    zIndex: 1000
                }} onClick={() => setPantallaActual('pedido')}>
                    <span>VER PEDIDO ({cantidadTotalItems} {cantidadTotalItems === 1 ? 'item' : 'items'})</span>
                    <span>${totalCarrito.toLocaleString('es-AR')}</span>
                </div>
            )}

            <Pie />
        </>
    );
}

export default App;