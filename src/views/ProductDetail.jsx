import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CarritoContext } from '../context/CarritoContext';

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [hasError, setHasError] = useState(false);
    const [agregado, setAgregado] = useState(false);

    // Traemos la función para agregar desde el contexto
    const { agregarAlCarrito } = useContext(CarritoContext);

    useEffect(() => {
        fetch('/datos/productos.json')
            .then((res) => res.json())
            .then((data) => {
                const found = data.find((p) => p.id === parseInt(id));
                if (found) {
                    setProduct(found);
                } else {
                    setHasError(true);
                }
            })
            .catch(() => setHasError(true));
    }, [id]);

    const handleAgregar = () => {
        agregarAlCarrito(product, 1);
        setAgregado(true);
        setTimeout(() => setAgregado(false), 1500);
    };

    if (hasError) return <h3 style={{ color: 'red', textAlign: 'center' }}>El producto solicitado no existe.</h3>;
    if (!product) return <h3 style={{ color: 'white', textAlign: 'center' }}>Cargando detalles técnicos.</h3>;

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', border: '1px solid #333', backgroundColor: '#151515', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
            <h2 style={{ color: '#00ffcc', marginBottom: '15px' }}>{product.nombre}</h2>
            <img src={product.imagen} alt={product.nombre} style={{ width: '200px', borderRadius: '5px', marginBottom: '15px' }} />
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff9900' }}>Precio: ${product.precio}</p>
            <p style={{ color: 'gray', marginTop: '10px', marginBottom: '20px' }}>Unidades disponibles en stock: {product.stock}</p>

            <button 
                onClick={handleAgregar}
                style={{ 
                    backgroundColor: agregado ? '#28a745' : '#00ffcc', 
                    color: '#151515', 
                    fontWeight: 'bold',
                    border: 'none', 
                    padding: '12px 24px', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontSize: '16px'
                }}
            >
                {agregado ? '¡Agregado al carrito!' : 'Agregar al carrito'}
            </button>
        </div>
    );
}

export default ProductDetail;
