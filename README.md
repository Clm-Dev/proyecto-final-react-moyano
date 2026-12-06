markdown# 

# 🎮 Mundo Gamer - E-commerce de Hardware

Aplicación web interactiva desarrollada en **React** que funciona como tienda en línea de componentes de computación y periféricos. Cuenta con carrito de compras global, autenticación de usuarios, rutas protegidas, búsqueda en tiempo real, paginación y un panel de administración CRUD conectado a **Firebase Firestore**.

## 🌐 Enlaces del Proyecto

* **Aplicación desplegada en producción (Vercel):** [https://vercel.app](https://vercel.app)
* **Repositorio público (GitHub):** [https://github.com](https://github.com)

## 🛠 Tecnologías utilizadas

* **React 18** & **Vite**
* **React Router DOM** (Navegación SPA, rutas dinámicas y rutas protegidas)
* **Context API** (Gestión de estado global para Carrito y Autenticación)
* **Firebase Authentication** (Registro e inicio de sesión con correo y contraseña)
* **Firebase Firestore** (Base de datos en la nube para operaciones CRUD y control de stock en tiempo real)
* **CSS3 Responsivo** (Diseño adaptable a dispositivos móviles con menú hamburguesa)

## 📂 Estructura del proyecto

```text
📁 proyecto-final-react-moyano
 ├── 📁 public
 │    └── 📁 datos
 │         └── 📄 productos.json
 ├── 📁 src
 │    ├── 📁 components
 │    │    ├── ⚛️ Footer.jsx
 │    │    ├── ⚛️ Header.jsx
 │    │    ├── ⚛️ Navbar.jsx
 │    │    ├── ⚛️ ProductCard.jsx
 │    │    └── ⚛️ RutaProtegida.jsx
 │    ├── 📁 context
 │    │    ├── ⚛️ AuthContext.jsx
 │    │    └── ⚛️ CarritoContext.jsx
 │    ├── 📁 firebase
 │    │    └── 📄 config.js
 │    ├── 📁 views
 │    │    ├── ⚛️ AdminProductos.jsx
 │    │    ├── ⚛️ Carrito.jsx
 │    │    ├── ⚛️ Home.jsx
 │    │    ├── ⚛️ Login.jsx
 │    │    ├── ⚛️ MainLayout.jsx
 │    │    ├── ⚛️ ProductCatalog.jsx
 │    │    └── ⚛️ ProductDetail.jsx
 │    ├── ⚛️ App.jsx
 │    ├── # index.css
 │    └── ⚛️ main.jsx
 ├── 📄 package.json
 ├── 📄 README.md
 └── 📄 vercel.json
```

## 📋 Funcionalidades implementadas

* **Portada con Carrusel Interactivo (`/`):** Presentación visual con cambio automático de banners, controles manuales y acceso directo al catálogo.
* **Catálogo dinámico, búsqueda y paginación (`/productos`):** Lectura de productos desde Firebase Firestore con estados de carga y error, barra de búsqueda en tiempo real, filtrado por 5 categorías (*Monitores*, *Microprocesadores*, *Mouse*, *Placa De Video* y *Teclados*) y paginador de resultados.
* **Detalle y control de stock (`/producto/:id`):** Vista individual con validación automática que bloquea el botón de compra al alcanzar el límite de stock disponible.
* **Carrito de compras global (`CarritoContext`):** Permite agregar unidades, eliminar ítems puntuales, vaciar el carrito, visualizar el contador dinámico en el menú y finalizar la compra descontando el stock real en Firestore.
* **Autenticación y Rutas Protegidas (`AuthContext`):** Sistema de registro e inicio de sesión en `/login` que restringe el acceso al panel de administración (`/admin`).
* **Panel CRUD de Productos (`/admin`):** Formulario controlado con validaciones para crear, editar y eliminar productos en Firestore con confirmación previa antes de borrar.

## 🔐 Acceso de prueba (Panel Administrador)

Para ingresar a `/admin` y probar las operaciones CRUD de productos, se puede iniciar sesión con la siguiente cuenta de prueba o registrar una cuenta nueva desde **Ingresar**:

* **Correo electrónico:** `TU_CORREO_DE_ADMIN`
* **Contraseña:** `TU_CONTRASEÑA`

## 🚀 Cómo ejecutar el proyecto localmente

1. Clonar el repositorio:
   
   bash
   git clone https://github.com

2. Ingresar a la carpeta del proyecto e instalar las dependencias:
   
   bash
   cd proyecto-final-react-moyano
   npm install
   
3. Iniciar el servidor de desarrollo:
   
   bash
   npm run dev
   