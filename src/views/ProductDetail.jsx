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

    // Traemos tanto la función como la lista actual del carrito
    const { carrito, agregarAlCarrito } = useContext(CarritoContext);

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

    if (hasError) return <h3 style={{ color: 'red', textAlign: 'center', marginTop: '40px' }}>El producto solicitado no existe.</h3>;
    if (!product) return <h3 style={{ color: 'white', textAlign: 'center', marginTop: '40px' }}>Cargando detalles técnicos...</h3>;

    // Verificamos cuántas unidades de este producto ya hay en el carrito
    const itemEnCarrito = carrito.find((item) => item.id === product.id);
    const cantidadEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
    const sinStockDisponible = product.stock <= 0 || cantidadEnCarrito >= product.stock;

    const handleAgregar = () => {
        if (sinStockDisponible) return;
        agregarAlCarrito(product, 1);
        setAgregado(true);
        setTimeout(() => setAgregado(false), 1200);
    };

    // Definimos el texto del botón según el estado del stock
    let textoBoton = 'Agregar al carrito';
    if (product.stock <= 0) {
        textoBoton = 'Sin stock disponible';
    } else if (cantidadEnCarrito >= product.stock) {
        textoBoton = 'Límite de stock alcanzado';
    } else if (agregado) {
        textoBoton = '¡Agregado al carrito!';
    }

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', border: '1px solid #333', backgroundColor: '#151515', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
            <span style={{ backgroundColor: '#222', color: '#00ffcc', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold' }}>
                {product.categoria}
            </span>
            <h2 style={{ color: '#00ffcc', margin: '15px 0' }}>{product.nombre}</h2>
            <img src={product.imagen} alt={product.nombre} style={{ width: '220px', borderRadius: '5px', marginBottom: '15px' }} />
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff9900' }}>Precio: ${product.precio}</p>
            <p style={{ color: 'gray', marginTop: '10px', marginBottom: '20px' }}>
                Unidades disponibles en stock: {product.stock}
                {cantidadEnCarrito > 0 && ` (Ya tenés ${cantidadEnCarrito} en el carrito)`}
            </p>

            <button 
                onClick={handleAgregar}
                disabled={sinStockDisponible}
                style={{ 
                    backgroundColor: sinStockDisponible ? '#555' : (agregado ? '#28a745' : '#00ffcc'), 
                    color: sinStockDisponible ? '#aaa' : '#151515', 
                    fontWeight: 'bold',
                    border: 'none', 
                    padding: '12px 24px', 
                    borderRadius: '6px', 
                    cursor: sinStockDisponible ? 'not-allowed' : 'pointer',
                    fontSize: '16px',
                    transition: '0.2s'
                }}
            >
                {textoBoton}
            </button>
        </div>
    );
}

export default ProductDetail;
