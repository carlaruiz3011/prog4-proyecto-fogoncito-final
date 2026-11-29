import React, { useState, useEffect } from 'react';
import Encabezado from './components/Encabezado';
import Pie from './components/Pie';
import FormularioProducto from './components/FormularioProducto';
import ListaProductos from './components/ListaProductos';

const API_URL = 'http://localhost:3000/api/productos';

function App() {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [productoAEditar, setProductoAEditar] = useState(null);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });
    
    // Estados de API (Punto 7)
    const [cargando, setCargando] = useState(true);
    const [errorApi, setErrorApi] = useState(null);

    // 1. CARGA INICIAL
    useEffect(() => {
        const cargarProductos = async () => {
            try {
                setCargando(true);
                const respuesta = await fetch(API_URL);
                if (!respuesta.ok) throw new Error('No se pudieron cargar los datos.');
                
                const datos = await respuesta.json();
                setProductos(datos);
                setErrorApi(null);
            } catch (err) {
                setErrorApi(err.message);
            } finally {
                setCargando(false);
            }
        };
        cargarProductos();
    }, []);

    const mostrarMensaje = (texto, tipo = 'exito') => {
        setMensaje({ texto, tipo });
        setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
    };

    // 2. ALTA Y EDICIÓN
    const guardarProducto = async (datosFormulario) => {
        try {
            let respuesta;
            const url = productoAEditar ? `${API_URL}/${productoAEditar.id}` : API_URL;
            const metodo = productoAEditar ? 'PUT' : 'POST';

            respuesta = await fetch(url, {
                method: metodo,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosFormulario)
            });

            if (!respuesta.ok) {
                const errorData = await respuesta.json();
                throw new Error(errorData.error || 'Error al guardar');
            }

            const productoGuardado = await respuesta.json();

            if (productoAEditar) {
                setProductos(productos.map(p => p.id === productoAEditar.id ? productoGuardado : p));
                setProductoAEditar(null);
                mostrarMensaje('Producto actualizado correctamente.');
            } else {
                setProductos([...productos, productoGuardado]);
                mostrarMensaje('Producto agregado con éxito.');
            }
        } catch (err) {
            mostrarMensaje(err.message, 'error');
        }
    };

    // 3. BAJA
    const eliminarProducto = async (id) => {
        if (!window.confirm('¿Seguro que querés eliminar este producto?')) return;

        try {
            const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (!respuesta.ok) throw new Error('No se pudo eliminar');
            
            setProductos(productos.filter(p => p.id !== id));
            mostrarMensaje('Producto eliminado.', 'exito');
        } catch (err) {
            mostrarMensaje(err.message, 'error');
        }
    };

    const productosFiltrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <>
            <Encabezado />
            <main>
                {mensaje.texto && (
                    <div className={mensaje.tipo === 'exito' ? 'mensaje-exito' : 'mensaje-error'} 
                         style={{ display: 'block', margin: '20px auto', maxWidth: '800px', textAlign: 'center' }}>
                        {mensaje.texto}
                    </div>
                )}

                {cargando && <p style={{ textAlign: 'center', color: 'var(--amarillo)' }}>Cargando datos...</p>}
                {errorApi && <p className="mensaje-error" style={{ display: 'block', textAlign: 'center' }}>{errorApi}</p>}

                {!cargando && !errorApi && (
                    <>
                        <FormularioProducto 
                            alGuardar={guardarProducto} 
                            productoAEditar={productoAEditar}
                            cancelarEdicion={() => setProductoAEditar(null)}
                        />
                        <section style={{ padding: '0 40px 60px', maxWidth: '1200px', margin: '0 auto' }}>
                            <h2 className="titulo-pagina" style={{ fontSize: '2rem' }}>Listado de Productos</h2>
                            <div className="campo" style={{ marginBottom: '30px', maxWidth: '400px' }}>
                                <label htmlFor="buscador">Buscar producto:</label>
                                <input 
                                    type="search" 
                                    id="buscador" 
                                    placeholder="Ej: hamburguesa..." 
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                            </div>
                            <ListaProductos 
                                productos={productosFiltrados} 
                                alEditar={setProductoAEditar} 
                                alEliminar={eliminarProducto} 
                            />
                        </section>
                    </>
                )}
            </main>
            <Pie />
        </>
    );
}

export default App;