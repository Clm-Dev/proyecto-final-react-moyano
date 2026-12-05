import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import ProductCard from '../components/ProductCard';

function ProductCatalog() {
    const [productList, setProductList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

    const categorias = [
        'Todos',
        'Monitores',
        'Microprocesadores',
        'Mouse',
        'Placa De Video',
        'Teclados'
    ];

    useEffect(() => {
        const traerProductos = async () => {
            setIsLoading(true);
            setError('');
            try {
                const querySnapshot = await getDocs(collection(db, 'productos'));
                const lista = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setProductList(lista);
            } catch (err) {
                console.error("Error al leer Firestore:", err);
                setError("Ocurrió un error al cargar el catálogo de productos.");
            } finally {
                setIsLoading(false);
            }
        };

        traerProductos();
    }, []);

    const productosFiltrados = categoriaSeleccionada === 'Todos'
        ? productList
        : productList.filter(
            (item) => item.categoria?.toLowerCase() === categoriaSeleccionada.toLowerCase()
        );

    if (isLoading) {
        return <h2 style={{ color: 'white', textAlign: 'center', marginTop: '40px' }}>Buscando productos en existencia...</h2>;
    }

    if (error) {
        return <h2 style={{ color: '#e63946', textAlign: 'center', marginTop: '40px' }}>{error}</h2>;
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '20px' }}>Catálogo de Hardware</h1>

            {/* Barra de filtros por categoría */}
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '35px' }}>
                {categorias.map((cat) => {
                    const activa = categoriaSeleccionada === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setCategoriaSeleccionada(cat)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '20px',
                                border: '1px solid #00ffcc',
                                backgroundColor: activa ? '#00ffcc' : '#151515',
                                color: activa ? '#151515' : '#00ffcc',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {/* Grilla de productos filtrados */}
            {productosFiltrados.length === 0 ? (
                <p style={{ color: '#ccc', textAlign: 'center', fontSize: '18px' }}>
                    No hay productos disponibles en la categoría "{categoriaSeleccionada}" por el momento.
                </p>
            ) : (
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {productosFiltrados.map((item) => (
                        <ProductCard
                            key={item.id}
                            id={item.id}
                            nombre={item.nombre}
                            precio={item.precio}
                            imagen={item.imagen}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductCatalog;

