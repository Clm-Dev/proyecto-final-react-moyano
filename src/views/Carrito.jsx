import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CarritoContext } from '../context/CarritoContext';

function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, precioTotal } = useContext(CarritoContext);

  return (
    <div style={{ color: 'white', maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Tu Carrito de Compras</h1>

      {carrito.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ fontSize: '18px', marginBottom: '20px' }}>El carrito está vacío.</p>
          <Link 
            to="/productos" 
            style={{ backgroundColor: '#646cff', color: 'white', padding: '10px 20px', borderRadius: '6px', textDecoration: 'none' }}
          >
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {carrito.map((item) => (
              <li 
                key={item.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  borderBottom: '1px solid #444', 
                  padding: '15px 0' 
                }}
              >
                <div>
                  {/* Si en tu JSON se llama "name" o "titulo", lo ajustamos en el siguiente paso */}
                  <h3 style={{ margin: '0 0 5px 0' }}>{item.nombre || item.name || item.titulo}</h3>
                  <p style={{ margin: 0, color: '#ccc' }}>
                    Cantidad: {item.cantidad} | Precio unitario: ${item.precio || item.price}
                  </p>
                </div>

                <button 
                  onClick={() => eliminarDelCarrito(item.id)}
                  style={{ backgroundColor: '#e63946', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button 
              onClick={vaciarCarrito}
              style={{ backgroundColor: '#555', color: 'white', border: 'none', padding: '10px 16px', borderRadius: '6px', cursor: 'pointer' }}
            >
              Vaciar carrito
            </button>

            <h2>Total: ${precioTotal}</h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default Carrito;
