import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ id, nombre, precio, imagen }) {
  return (
    <div style={{ border: '1px solid #444', padding: '15px', borderRadius: '8px', width: '240px', backgroundColor: '#222', textAlign: 'center', color: 'white' }}>
      <img src={imagen} alt={nombre} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '4px' }} />
      <h3 style={{ fontSize: '18px', margin: '10px 0', minHeight: '44px' }}>{nombre}</h3>
      <p style={{ color: '#00ffcc', fontWeight: 'bold', fontSize: '20px', margin: '15px 0' }}>Precio: ${precio}</p>

      <Link 
        to={`/producto/${id}`} 
        style={{ 
          color: '#ff9900', 
          textDecoration: 'none', 
          display: 'inline-block', 
          fontWeight: 'bold', 
          marginTop: '10px',
          padding: '8px 16px',
          border: '1px solid #ff9900',
          borderRadius: '4px'
        }}
      >
        Ver detalles
      </Link>
    </div>
  );
}

export default ProductCard;


