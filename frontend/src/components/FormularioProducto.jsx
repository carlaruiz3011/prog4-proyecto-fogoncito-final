import React, { useState, useEffect } from 'react';

const FormularioProducto = ({ alGuardar, productoAEditar, cancelarEdicion }) => {
    // Estado local para los campos del formulario
    const [formData, setFormData] = useState({
        nombre: '',
        precio: '',
        categoria: 'Hamburguesas'
    });
    const [error, setError] = useState('');

    // Si hay un producto a editar, cargamos sus datos en el form
    useEffect(() => {
        if (productoAEditar) {
            setFormData(productoAEditar);
        } else {
            setFormData({ nombre: '', precio: '', categoria: 'Hamburguesas' });
        }
    }, [productoAEditar]);

    // Manejador del cambio en los inputs
    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Manejador del submit
    const manejarSubmit = (e) => {
        e.preventDefault();
        
        // Validación (Punto 9: mantiene mensajes)
        if (!formData.nombre.trim() || !formData.precio) {
            setError('Todos los campos son obligatorios.');
            return;
        }
        
        setError('');
        alGuardar({
            ...formData,
            precio: Number(formData.precio)
        });
        
        // Limpiar form si no estamos editando
        if (!productoAEditar) {
            setFormData({ nombre: '', precio: '', categoria: 'Hamburguesas' });
        }
    };

    return (
        <section className="checkout-container" style={{ marginTop: '20px' }}>
            <h2 className="titulo-pagina" style={{ fontSize: '2rem' }}>
                {productoAEditar ? 'Editar Producto' : 'Agregar Producto'}
            </h2>
            
            {error && <div className="mensaje-error" style={{ display: 'block' }}>{error}</div>}

            <form onSubmit={manejarSubmit}>
                <div className="campo">
                    <label htmlFor="nombre">Nombre del producto *</label>
                    <input 
                        type="text" 
                        id="nombre" 
                        name="nombre" 
                        value={formData.nombre} 
                        onChange={manejarCambio} 
                    />
                </div>

                <div className="campo">
                    <label htmlFor="precio">Precio *</label>
                    <input 
                        type="number" 
                        id="precio" 
                        name="precio" 
                        value={formData.precio} 
                        onChange={manejarCambio} 
                    />
                </div>

                <div className="campo">
                    <label htmlFor="categoria">Categoría *</label>
                    <select id="categoria" name="categoria" value={formData.categoria} onChange={manejarCambio}>
                        <option value="Hamburguesas">Hamburguesas</option>
                        <option value="Promociones">Promociones</option>
                        <option value="Bebidas">Bebidas</option>
                    </select>
                </div>

                <button type="submit" className="btn-agregar" style={{ width: '100%' }}>
                    {productoAEditar ? 'Actualizar Producto' : 'Guardar Producto'}
                </button>
                
                {productoAEditar && (
                    <button type="button" className="btn-filtro" onClick={cancelarEdicion} style={{ width: '100%', marginTop: '10px' }}>
                        Cancelar Edición
                    </button>
                )}
            </form>
        </section>
    );
};

export default FormularioProducto;