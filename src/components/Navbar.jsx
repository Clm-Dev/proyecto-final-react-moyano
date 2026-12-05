import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CarritoContext } from '../context/CarritoContext';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const [hoverHome, setHoverHome] = useState(false);
  const [hoverProducts, setHoverProducts] = useState(false);
  const [hoverCart, setHoverCart] = useState(false);
  const [hoverAdmin, setHoverAdmin] = useState(false);
  const [hoverLogin, setHoverLogin] = useState(false);

  const { cantidadTotal } = useContext(CarritoContext);
  const { usuario, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    transition: 'color 0.2s ease'
  };

  return (
    <nav style={{ display: 'flex', alignItems: 'center' }}>
      <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }}>
        
        {/* ENLACE: INICIO */}
        <li>
          <Link 
            to="/" 
            style={{ ...linkStyle, color: hoverHome ? '#00ffcc' : 'white' }}
            onMouseEnter={() => setHoverHome(true)}
            onMouseLeave={() => setHoverHome(false)}
          >
            Inicio
          </Link>
        </li>

        {/* ENLACE: PRODUCTOS */}
        <li>
          <Link 
            to="/productos" 
            style={{ ...linkStyle, color: hoverProducts ? '#00ffcc' : 'white' }}
            onMouseEnter={() => setHoverProducts(true)}
            onMouseLeave={() => setHoverProducts(false)}
          >
            Productos
          </Link>
        </li>

        {/* ENLACE: CARRITO CON CONTADOR */}
        <li>
          <Link 
            to="/carrito" 
            style={{ ...linkStyle, color: hoverCart ? '#00ffcc' : 'white' }}
            onMouseEnter={() => setHoverCart(true)}
            onMouseLeave={() => setHoverCart(false)}
          >
            🛒 Carrito {cantidadTotal > 0 && `(${cantidadTotal})`}
          </Link>
        </li>

        {/* OPCIONES DINÁMICAS SEGÚN SESIÓN */}
        {usuario ? (
          <>
            <li>
              <Link 
                to="/admin" 
                style={{ ...linkStyle, color: hoverAdmin ? '#00ffcc' : '#ff9900', fontWeight: 'bold' }}
                onMouseEnter={() => setHoverAdmin(true)}
                onMouseLeave={() => setHoverAdmin(false)}
              >
                ⚙️ Administrar
              </Link>
            </li>
            <li>
              <button 
                onClick={handleLogout}
                style={{
                  backgroundColor: '#e63946',
                  color: 'white',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: 'bold'
                }}
              >
                Salir
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link 
              to="/login" 
              style={{ 
                ...linkStyle, 
                color: hoverLogin ? '#151515' : '#00ffcc',
                backgroundColor: hoverLogin ? '#00ffcc' : 'transparent',
                border: '1px solid #00ffcc',
                padding: '6px 14px',
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
              onMouseEnter={() => setHoverLogin(true)}
              onMouseLeave={() => setHoverLogin(false)}
            >
              Ingresar
            </Link>
          </li>
        )}

      </ul>
    </nav>
  );
}

export default Navbar;
