import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CarritoContext } from '../context/CarritoContext';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [hoverHome, setHoverHome] = useState(false);
  const [hoverProducts, setHoverProducts] = useState(false);
  const [hoverCart, setHoverCart] = useState(false);
  const [hoverAdmin, setHoverAdmin] = useState(false);
  const [hoverLogin, setHoverLogin] = useState(false);

  const { carrito } = useContext(CarritoContext);
  const { usuario, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Suma total de unidades en el carrito
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const cerrarMenu = () => setMenuAbierto(false);

  const handleLogout = async () => {
    cerrarMenu();
    await logout();
    navigate('/');
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '17px',
    transition: 'color 0.2s ease',
    whiteSpace: 'nowrap'
  };

  return (
    <>
      {/* Botón hamburguesa visible solo en pantallas chicas */}
      <button 
        className="menu-hamburguesa" 
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label="Abrir menú"
      >
        {menuAbierto ? '✕' : '☰'}
      </button>

      <nav style={{ width: menuAbierto ? '100%' : 'auto' }}>
        <ul className={`navbar-lista ${menuAbierto ? 'abierto' : ''}`}>
          <li>
            <Link 
              to="/" 
              onClick={cerrarMenu}
              style={{ ...linkStyle, color: hoverHome ? '#00ffcc' : 'white' }}
              onMouseEnter={() => setHoverHome(true)}
              onMouseLeave={() => setHoverHome(false)}
            >
              Inicio
            </Link>
          </li>

          <li>
            <Link 
              to="/productos" 
              onClick={cerrarMenu}
              style={{ ...linkStyle, color: hoverProducts ? '#00ffcc' : 'white' }}
              onMouseEnter={() => setHoverProducts(true)}
              onMouseLeave={() => setHoverProducts(false)}
            >
              Productos
            </Link>
          </li>

          <li>
            <Link 
              to="/carrito" 
              onClick={cerrarMenu}
              style={{ ...linkStyle, color: hoverCart ? '#00ffcc' : 'white' }}
              onMouseEnter={() => setHoverCart(true)}
              onMouseLeave={() => setHoverCart(false)}
            >
              🛒 Carrito {totalUnidades > 0 && `(${totalUnidades})`}
            </Link>
          </li>

          {usuario ? (
            <>
              <li>
                <Link 
                  to="/admin" 
                  onClick={cerrarMenu}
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
                    fontWeight: 'bold',
                    whiteSpace: 'nowrap'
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
                onClick={cerrarMenu}
                style={{ 
                  ...linkStyle, 
                  color: hoverLogin ? '#151515' : '#00ffcc',
                  backgroundColor: hoverLogin ? '#00ffcc' : 'transparent',
                  border: '1px solid #00ffcc',
                  padding: '6px 14px',
                  borderRadius: '5px',
                  fontWeight: 'bold',
                  display: 'inline-block'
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
    </>
  );
}

export default Navbar;


