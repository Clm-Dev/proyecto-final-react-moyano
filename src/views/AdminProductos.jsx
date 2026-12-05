import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';

function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  // Estados del formulario controlado
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('Monitores');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [imagen, setImagen] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  const categorias = [
    'Monitores',
    'Microprocesadores',
    'Mouse',
    'Placa De Video',
    'Teclados'
  ];

  // 1. LEER productos desde Firestore
  const obtenerProductos = async () => {
    setCargando(true);
    setError('');
    try {
      const querySnapshot = await getDocs(collection(db, 'productos'));
      const lista = querySnapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
      }));
      setProductos(lista);
    } catch (err) {
      console.error(err);
      setError('Error al cargar los productos desde la base de datos.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  // Limpiar formulario
  const limpiarFormulario = () => {
    setNombre('');
    setCategoria('Monitores');
    setPrecio('');
    setStock('');
    setImagen('');
    setEditandoId(null);
  };

  // 2. CREAR o ACTUALIZAR producto
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!nombre.trim() || !precio || !stock || !imagen.trim()) {
      setError('Por favor completá todos los campos.');
      return;
    }

    const datosProducto = {
      nombre: nombre.trim(),
      categoria,
      precio: Number(precio),
      stock: Number(stock),
      imagen: imagen.trim()
    };

    try {
      if (editandoId) {
        // Actualizar existente
        const docRef = doc(db, 'productos', editandoId);
        await updateDoc(docRef, datosProducto);
      } else {
        // Crear nuevo
        await addDoc(collection(db, 'productos'), datosProducto);
      }
      limpiarFormulario();
      obtenerProductos();
    } catch (err) {
      console.error(err);
      setError('No se pudo guardar el producto.');
    }
  };

  // Cargar datos en el formulario para editar
  const handleEditar = (producto) => {
    setEditandoId(producto.id);
    setNombre(producto.nombre);
    setCategoria(producto.categoria || 'Monitores');
    setPrecio(producto.precio);
    setStock(producto.stock);
    setImagen(producto.imagen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 3. ELIMINAR producto con confirmación
  const handleEliminar = async (id, nombreProd) => {
    const confirmar = window.confirm(`¿Estás seguro de que querés eliminar "${nombreProd}"?`);
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, 'productos', id));
      obtenerProductos();
    } catch (err) {
      console.error(err);
      setError('Error al eliminar el producto.');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #444',
    backgroundColor: '#222',
    color: 'white',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', padding: '20px', color: 'white' }}>
      <h1 style={{ textAlign: 'center', color: '#00ffcc', marginBottom: '25px' }}>
        Panel de Administración de Productos
      </h1>

      {error && (
        <p style={{ backgroundColor: '#e63946', padding: '10px', borderRadius: '5px', textAlign: 'center' }}>
          {error}
        </p>
      )}

      {/* FORMULARIO DE CREACIÓN / EDICIÓN */}
      <form
        onSubmit={handleSubmit}
        style={{ backgroundColor: '#151515', padding: '25px', borderRadius: '10px', border: '1px solid #333', marginBottom: '40px' }}
      >
        <h3 style={{ marginTop: 0, color: '#ff9900' }}>
          {editandoId ? 'Editar Producto' : 'Agregar Nuevo Producto'}
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Nombre del producto:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Monitor Gamer 24 pulgadas"
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Categoría:</label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              style={inputStyle}
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Precio ($):</label>
            <input
              type="number"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="Ej: 150000"
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>Stock disponible:</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="Ej: 10"
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Enlace directo de imagen (ImgBB):</label>
          <input
            type="url"
            value={imagen}
            onChange={(e) => setImagen(e.target.value)}
            placeholder="https://ibb.co..."
            style={inputStyle}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            style={{ backgroundColor: '#00ffcc', color: '#151515', fontWeight: 'bold', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            {editandoId ? 'Guardar Cambios' : 'Crear Producto'}
          </button>

          {editandoId && (
            <button
              type="button"
              onClick={limpiarFormulario}
              style={{ backgroundColor: '#555', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
              Cancelar Edición
            </button>
          )}
        </div>
      </form>

      {/* LISTADO DE PRODUCTOS EN FIRESTORE */}
      <h2 style={{ marginBottom: '15px' }}>Productos Cargados ({productos.length})</h2>

      {cargando ? (
        <p style={{ textAlign: 'center' }}>Cargando productos...</p>
      ) : productos.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#ccc' }}>Todavía no cargaste productos en Firebase. ¡Usá el formulario de arriba para crear el primero!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {productos.map((prod) => (
            <div
              key={prod.id}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1a1a1a', padding: '12px 18px', borderRadius: '8px', border: '1px solid #333' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img src={prod.imagen} alt={prod.nombre} style={{ width: '55px', height: '55px', objectFit: 'cover', borderRadius: '5px' }} />
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: '#00ffcc' }}>{prod.nombre}</h4>
                  <p style={{ margin: 0, fontSize: '14px', color: '#ccc' }}>
                    Categoría: <strong>{prod.categoria}</strong> | Precio: <strong>${prod.precio}</strong> | Stock: <strong>{prod.stock}</strong>
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleEditar(prod)}
                  style={{ backgroundColor: '#ff9900', color: '#151515', fontWeight: 'bold', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Editar
                </button>
                <button
                  onClick={() => handleEliminar(prod.id, prod.nombre)}
                  style={{ backgroundColor: '#e63946', color: 'white', fontWeight: 'bold', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminProductos;
