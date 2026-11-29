import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';

const app = express();
const PUERTO = 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // Vital para leer los datos de los formularios (req.body)

// Base de datos en memoria (Array)
let productos = [
    { id: "1", nombre: "Hamburguesa Clásica", precio: 3500, categoria: "Hamburguesas" },
    { id: "2", nombre: "Coca Cola 500ml", precio: 1500, categoria: "Bebidas" }
];

// --- ENDPOINTS DE LA API ---

// 1. GET - Obtener todos
app.get('/api/productos', (req, res) => {
    res.status(200).json(productos);
});

// 2. GET - Obtener uno por ID
app.get('/api/productos/:id', (req, res) => {
    const producto = productos.find(p => p.id === req.params.id);
    if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(producto);
});

// 3. POST - Crear (Validación incluida)
app.post('/api/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body ?? {};
    
    if (!nombre || !precio || !categoria) {
        // Código 400: Bad Request (Faltan datos)
        return res.status(400).json({ error: 'Faltan datos obligatorios (nombre, precio o categoría)' });
    }
    
    const nuevoProducto = {
        id: randomUUID(), // Genera un ID único
        nombre,
        precio: Number(precio),
        categoria
    };
    
    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto); // 201: Created
});

// 4. PUT - Modificar
app.put('/api/productos/:id', (req, res) => {
    const index = productos.findIndex(p => p.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Producto no encontrado para modificar' });
    }

    const { nombre, precio, categoria } = req.body ?? {};
    if (!nombre || !precio || !categoria) {
        return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    productos[index] = {
        ...productos[index],
        nombre,
        precio: Number(precio),
        categoria
    };

    res.status(200).json(productos[index]);
});

// 5. DELETE - Eliminar
app.delete('/api/productos/:id', (req, res) => {
    const index = productos.findIndex(p => p.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: 'Producto no encontrado para eliminar' });
    }
    
    productos = productos.filter(p => p.id !== req.params.id);
    res.status(204).send(); // 204: No Content (Eliminado con éxito)
});

// Iniciar servidor
app.listen(PUERTO, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PUERTO}`);
});