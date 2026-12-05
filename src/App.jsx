import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CarritoProvider } from './context/CarritoContext';
import MainLayout from './views/MainLayout';
import ProductCatalog from './views/ProductCatalog';
import ProductDetail from './views/ProductDetail';
import Carrito from './views/Carrito';
import Login from './views/Login';
import AdminProductos from './views/AdminProductos';
import RutaProtegida from './components/RutaProtegida';

function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<h1 style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Inicio - Mundo Gamer</h1>} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/productos" element={<ProductCatalog />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/admin" 
              element={
                <RutaProtegida>
                  <AdminProductos />
                </RutaProtegida>
              } 
            />
          </Route>
        </Routes>
      </CarritoProvider>
    </AuthProvider>
  );
}

export default App;

