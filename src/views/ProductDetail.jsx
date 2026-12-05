import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CarritoContext } from '../context/CarritoContext';

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [hasError, setHasError] = useState(false);
    const [agregado, setAgregado] = useState(false);

    const { agregarAlCarrito } = useContext(CarritoContext);

    useEffect(() => {
        const traerDetalle = async () => {
            try {
                const docRef = doc(db, 'productos', id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProduct({ id: docSnap.id, ...docSnap.data() });
                } else {
                    setHasError(true);
                }
            } catch (err) {
                console.error(err);
                setHasError(true);
            }
        };

        traerDetalle();
    }, [id]);

    const handleAgregar = () => {
        agregarAlCarrito(product, 1);
        setAgregado(true);
        setTimeout(() => setAgregado(false), 1500);
    };

    if (hasError) return <h3 style={{ color: 'red', textAlign: 'center', marginTop: '40px' }}>El producto solicitado no existe.</h3>;
    if (!product) return <h3 style={{ color: 'white', textAlign: 'center', marginTop: '40px' }}>Cargando detalles técnicos...</h3>;

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', border: '1px solid #333', backgroundColor: '#151515', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
            <span style={{ backgroundColor: '#222', color: '#00ffcc', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold' }}>
                {product.categoria}
            </span>
            <h2 style={{ color: '#00ffcc', margin: '15px 0' }}>{product.nombre}</h2>
            <img src={product.imagen} alt={product.nombre} style={{ width: '220px', borderRadius: '5px', marginBottom: '15px' }} />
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
