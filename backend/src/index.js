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
    { 
        id: "1", 
        nombre: "2 Cheese Fogon Simple", 
        precio: 17500, 
        categoria: "Promociones", 
        descripcion: "2 hamburguesas Cheese Fogon simple con papas incluidas",
        imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "2", 
        nombre: "2 Cheese Fogon Doble", 
        precio: 22500, 
        categoria: "Promociones", 
        descripcion: "2 hamburguesas Cheese Fogon doble con papas incluidas",
        imagen: "https://images.unsplash.com/photo-1594212699903-ec8a3ec50c3f?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "3", 
        nombre: "2 House Burguer Simple", 
        precio: 18000, 
        categoria: "Promociones", 
        descripcion: "2 House Burguer simple + papas incluidas",
        imagen: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "4", 
        nombre: "Hamburguesa Clásica", 
        precio: 8500, 
        categoria: "Hamburguesas", 
        descripcion: "Medallón de carne, lechuga, tomate y queso cheddar.",
        imagen: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "5", 
        nombre: "Coca Cola 500ml", 
        precio: 2500, 
        categoria: "Bebidas", 
        descripcion: "Gaseosa línea Coca-Cola.",
        imagen: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "6", 
        nombre: "La Picante Fogonera", 
        precio: 9500, 
        categoria: "Hamburguesas", 
        descripcion: "Medallón de carne, queso cheddar, jalapeños, salsa picante y cebolla crispy.",
        imagen: "https://images.unsplash.com/photo-1594212699903-ec8a3ec50c3f?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "7", 
        nombre: "Fogon Bacon Burger", 
        precio: 10500, 
        categoria: "Hamburguesas", 
        descripcion: "Doble medallón, doble cheddar, mucha panceta crocante y salsa barbacoa.",
        imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: "8", 
        nombre: "Veggie Fogon", 
        precio: 8800, 
        categoria: "Hamburguesas", 
        descripcion: "Medallón de garbanzo y espinaca, queso vegano, tomate y rúcula.",
        imagen: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=500&q=80" 
    },
    {
        id: "9",
        nombre: "Coca-Cola 1.5l",
        precio: 6500,
        categoria: "Bebidas",
        descripcion: "Gaseosa línea Coca-Cola.",
        imagen: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=500&q=80"
    },
    { 
        id: "10",
        nombre: "Lata de cerveza",
        precio: 3500,
        categoria: "Bebidas",
        descripcion: "Cerveza línea Corona.",
        imagen: "https://images.unsplash.com/photo-1554866529-6a79758b9377?auto=format&fit=crop&w=500&q=80"
    },
    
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