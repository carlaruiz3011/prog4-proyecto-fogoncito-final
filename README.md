# Fogoncito - Entrega Final

## Descripción del proyecto
**Fogoncito** es una aplicación web Fullstack para una hamburguesería artesanal. Resuelve el problema de la gestión y visualización de un menú de productos. Permite a un administrador listar, agregar, editar, eliminar y buscar hamburguesas y bebidas. La aplicación cuenta con un frontend desarrollado en React y un backend con Node.js/Express que guarda los datos en memoria, permitiendo que la información persista mientras el servidor esté encendido.

## Integrantes y roles
*   **Maria Luz Valli** - Desarrollo completo del proyecto (Frontend y Backend). 
*   **Carla Ruiz** - Desarrollo de pantallas (HTML, CSS Y JS).
*   **Guadalupe Perez** - Desarrollo de diseño (UX/UI).
## Comandos para instalar y ejecutar

El proyecto está dividido en dos carpetas. Necesitás abrir **dos terminales** distintas.

### 1. Backend (API)
Abrí una terminal y ejecutá:
cd backend
npm install
npm run dev
El servidor correrá en http://localhost:3000.

### 2. Frontend (React)
Abrí una segunda terminal y ejecutá:
cd frontend
npm install
npm run dev
La aplicación se abrirá en http://localhost:5173.

## Lista de Endpoints de la API

| Método | Ruta | Descripción | Códigos de respuesta |
|--------|------|-------------|----------------------|
| GET | /api/productos | Devuelve todos los productos | 200 OK |
| GET | /api/productos/:id | Devuelve un producto por ID | 200 OK / 404 Not Found |
| POST | /api/productos | Crea un producto (valida datos) | 201 Created / 400 Bad Request |
| PUT | /api/productos/:id | Modifica un producto existente | 200 OK / 404 / 400 |
| DELETE | /api/productos/:id | Elimina un producto | 204 No Content / 404 |

## 📸 Capturas del proyecto

### Vistas de la aplicación (Escritorio y Móvil)
![Vista Escritorio](capturas/desktop.png)
![Vista Móvil](capturas/mobile.png)

### Flujo de compra y validaciones
**Carrito con validación:**
![Carrito](capturas/pantalla-pedido.png)

**Método de pago (Transferencia):**
![Pago](capturas/pantalla-pago.png)

**Mensaje de error por campos vacíos:**
![Error de validación](capturas/error-validacion.png)

### Pruebas de la API y validaciones
![Prueba API GET](capturas/prueba-get.png)
![Prueba API POST Error](capturas/prueba-error-400.png)
![Error de conexión Frontend](capturas/error-conexion.png)

## Enlaces de interés
*   **Prototipo en Figma:** https://www.figma.com/make/rL2oorWQy6fACpa2lGnbED/Hamburgueseria-Fogoncito-Website?t=JbWAbaBGyLuM4laX-1
*   **Presentación (Etapa 1):** file:///C:/Users/carla/OneDrive/Documentos/2%C2%B0%20A%C3%B1o/2do%20Cuatrimestre/Programacion%20IV/FOGONCITO.pdf
