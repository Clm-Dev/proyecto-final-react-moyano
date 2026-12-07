import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CarritoContext } from '../context/CarritoContext';

function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, precioTotal } = useContext(CarritoContext);
  const [procesando, setProcesando] = useState(false);
  const [compraExitosa, setCompraExitosa] = useState(false);
  const [errorCompra, setErrorCompra] = useState('');

  const handleFinalizarCompra = async () => {
    setProcesando(true);
    setErrorCompra('');

    try {
      for (const item of carrito) {
        const productoRef = doc(db, 'productos', String(item.id));
        const productoSnap = await getDoc(productoRef);

        if (productoSnap.exists()) {
          const stockActual = Number(productoSnap.data().stock) || 0;
          if (stockActual < item.cantidad) {
            setErrorCompra(`No hay stock suficiente para "${item.nombre}". Disponible: ${stockActual}.`);
            setProcesando(false);
            return;
          }

          await updateDoc(productoRef, {
            stock: stockActual - item.cantidad
          });
        }
      }

      vaciarCarrito();
      setCompraExitosa(true);
    } catch (error) {
      console.error("Error al procesar la compra:", error);
      setErrorCompra('Ocurrió un error al procesar la compra. Intentá nuevamente.');
    } finally {
      setProcesando(false);
    }
  };

  return (
    <div style={{ color: 'white', maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      {compraExitosa ? (
        <div style={{ maxWidth: '600px', margin: '30px auto', padding: '30px', backgroundColor: '#151515', border: '1px solid #00ffcc', borderRadius: '10px', textAlign: 'center' }}>
          <h2 style={{ color: '#00ffcc', marginBottom: '15px' }}>¡Compra realizada con éxito! 🎮</h2>
          <p style={{ color: '#ccc', marginBottom: '25px', fontSize: '16px' }}>
            Gracias por tu compra en Mundo Gamer. El stock de los productos se actualizó correctamente.
          </p>
          <Link 
            to="/productos" 
            style={{ backgroundColor: '#00ffcc', color: '#151515', fontWeight: 'bold', padding: '12px 24px', borderRadius: '6px', textDecoration: 'none', display: 'inline-block' }}
          >
            Volver al catálogo
          </Link>
        </div>
      ) : (
        <div>
          <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Tu Carrito de Compras</h1>

          {errorCompra && (
            <p style={{ backgroundColor: '#e63946', color: 'white', padding: '12px', borderRadius: '6px', textAlign: 'center', marginBottom: '20px' }}>
              {errorCompra}
            </p>
          )}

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
                      <h3 style={{ margin: '0 0 5px 0' }}>{item.nombre}</h3>
                      <p style={{ margin: 0, color: '#ccc' }}>
                        Cantidad: {item.cantidad} | Precio unitario: ${item.precio}
                      </p>
                    </div>

                    <button 
                      onClick={() => eliminarDelCarrito(item.id)}
                      disabled={procesando}
                      style={{ backgroundColor: '#e63946', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Eliminar
                    </button>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <button 
                  onClick={vaciarCarrito}
                  disabled={procesando}
                  style={{ backgroundColor: '#555', color: 'white', border: 'none', padding: '10px 16px', borderRadius: '6px', cursor: 'pointer' }}
                >
                  Vaciar carrito
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <h2 style={{ margin: 0 }}>Total: ${precioTotal}</h2>
                  <button 
                    onClick={handleFinalizarCompra}
                    disabled={procesando}
                    style={{ 
                      backgroundColor: '#00ffcc', 
                      color: '#151515', 
                      fontWeight: 'bold', 
                      border: 'none', 
                      padding: '12px 24px', 
                      borderRadius: '6px', 
                      cursor: procesando ? 'not-allowed' : 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    {procesando ? 'Procesando...' : 'Finalizar Compra'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Carrito;


