import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import ProductCard from '../components/ProductCard';

function ProductCatalog() {
    const [productList, setProductList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');
    const [busqueda, setBusqueda] = useState('');

    const [paginaActual, setPaginaActual] = useState(1);
    const productosPorPagina = 6;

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

    useEffect(() => {
        setPaginaActual(1);
    }, [categoriaSeleccionada, busqueda]);

    const productosFiltrados = productList.filter((item) => {
        const coincideCategoria =
            categoriaSeleccionada === 'Todos' ||
            item.categoria?.toLowerCase() === categoriaSeleccionada.toLowerCase();

        const coincideBusqueda = item.nombre
            ?.toLowerCase()
            .includes(busqueda.toLowerCase());

        return coincideCategoria && coincideBusqueda;
    });

    const indiceUltimo = paginaActual * productosPorPagina;
    const indicePrimero = indiceUltimo - productosPorPagina;
    const productosPaginados = productosFiltrados.slice(indicePrimero, indiceUltimo);
    const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

    if (isLoading) {
        return <h2 style={{ color: 'white', textAlign: 'center', marginTop: '40px' }}>Buscando productos en existencia...</h2>;
    }

    if (error) {
        return <h2 style={{ color: '#e63946', textAlign: 'center', marginTop: '40px' }}>{error}</h2>;
    }

    return (
        <div style={{ padding: '15px 10px', maxWidth: '1200px', margin: '0 auto', boxSizing: 'border-box' }}>
            {/* Título adaptable con clamp(mínimo, ideal, máximo) */}
            <h1 style={{ 
                color: 'white', 
                textAlign: 'center', 
                marginBottom: '20px',
                fontSize: 'clamp(1.5rem, 5vw, 2.4rem)' 
            }}>
                Catálogo de Hardware
            </h1>

            {/* Barra de búsqueda adaptable */}
            <div style={{ maxWidth: '500px', width: '100%', margin: '0 auto 20px auto' }}>
                <input
                    type="text"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="🔍 Buscar producto..."
                    style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '25px',
                        border: '1px solid #00ffcc',
                        backgroundColor: '#151515',
                        color: 'white',
                        fontSize: 'clamp(14px, 3.5vw, 16px)',
                        outline: 'none',
                        boxSizing: 'border-box'
                    }}
                />
            </div>

            {/* Botones de categoría compactos y fluidos */}
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '30px' }}>
                {categorias.map((cat) => {
                    const activa = categoriaSeleccionada === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setCategoriaSeleccionada(cat)}
                            style={{
                                padding: '6px 12px',
                                borderRadius: '20px',
                                border: '1px solid #00ffcc',
                                backgroundColor: activa ? '#00ffcc' : '#151515',
                                color: activa ? '#151515' : '#00ffcc',
                                fontSize: 'clamp(12px, 3vw, 14px)',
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

            {/* Grilla de productos paginados */}
            {productosPaginados.length === 0 ? (
                <p style={{ color: '#ccc', textAlign: 'center', fontSize: '16px' }}>
                    No se encontraron productos que coincidan con tu búsqueda.
                </p>
            ) : (
                <>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {productosPaginados.map((item) => (
                            <ProductCard
                                key={item.id}
                                id={item.id}
                                nombre={item.nombre}
                                precio={item.precio}
                                imagen={item.imagen}
                            />
                        ))}
                    </div>

                    {/* Controles del Paginador */}
                    {totalPaginas > 1 && (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '35px', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => setPaginaActual((prev) => Math.max(prev - 1, 1))}
                                disabled={paginaActual === 1}
                                style={{
                                    padding: '7px 12px',
                                    borderRadius: '6px',
                                    border: '1px solid #444',
                                    backgroundColor: paginaActual === 1 ? '#222' : '#151515',
                                    color: paginaActual === 1 ? '#666' : 'white',
                                    fontSize: '14px',
                                    cursor: paginaActual === 1 ? 'not-allowed' : 'pointer'
                                }}
                            >
                                ← Anterior
                            </button>

                            {Array.from({ length: totalPaginas }, (_, index) => {
                                const numeroPagina = index + 1;
                                const esActual = paginaActual === numeroPagina;
                                return (
                                    <button
                                        key={numeroPagina}
                                        onClick={() => setPaginaActual(numeroPagina)}
                                        style={{
                                            padding: '7px 12px',
                                            borderRadius: '6px',
                                            border: '1px solid #00ffcc',
                                            backgroundColor: esActual ? '#00ffcc' : '#151515',
                                            color: esActual ? '#151515' : '#00ffcc',
                                            fontSize: '14px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {numeroPagina}
                                    </button>
                                );
                            })}

                            <button
                                onClick={() => setPaginaActual((prev) => Math.min(prev + 1, totalPaginas))}
                                disabled={paginaActual === totalPaginas}
                                style={{
                                    padding: '7px 12px',
                                    borderRadius: '6px',
                                    border: '1px solid #444',
                                    backgroundColor: paginaActual === totalPaginas ? '#222' : '#151515',
                                    color: paginaActual === totalPaginas ? '#666' : 'white',
                                    fontSize: '14px',
                                    cursor: paginaActual === totalPaginas ? 'not-allowed' : 'pointer'
                                }}
                            >
                                Siguiente →
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default ProductCatalog;

