import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CarritoProvider } from './context/CarritoContext'; // 1. Traemos el contexto
import MainLayout from './views/MainLayout';
import ProductCatalog from './views/ProductCatalog';
import ProductDetail from './views/ProductDetail';
import Carrito from './views/Carrito'; // 2. Traemos tu página nueva de Carrito

function App() {
  return (
    <CarritoProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<h1 style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Inicio - Mundo Gamer</h1>} />
          <Route path="/carrito" element={<Carrito />} /> {/* 3. Usamos <Carrito /> en vez del <h1> */}
          <Route path="/productos" element={<ProductCatalog />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </CarritoProvider>
  );
}

export default App;

