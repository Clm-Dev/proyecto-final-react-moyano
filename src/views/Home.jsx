import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [indiceActual, setIndiceActual] = useState(0);

  // Reemplazá estas URLs por los Enlaces Directos de tus imágenes en ImgBB
  const banners = [
    {
      imagen: "https://i.ibb.co/Zz5BZLSc/dao-hi-u-T-Z-o3k5-Qj-A-unsplash.jpg",
      titulo: "Armá el Setup de tus Sueños",
      subtitulo: "Rendimiento extremo con la última generación en hardware."
    },
    {
      imagen: "https://i.ibb.co/MkdVxv29/resul-kaya-xx-L1-Fav-YOh0-unsplash.jpg",
      titulo: "Experiencia Gamer Inmersiva",
      subtitulo: "Monitores de alta tasa de refresco y periféricos de precisión."
    },
    {
      imagen: "https://i.ibb.co/XxC87TSm/branden-skeli-z-Hz-Rr-YV-Ars-unsplash.jpg",
      titulo: "Potencia Sin Límites",
      subtitulo: "Equipos preparados para gaming competitivo y creación de contenido."
    }
  ];

  // Cambio automático cada 4 segundos
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(intervalo);
  }, [banners.length]);

  const anteriorSlide = () => {
    setIndiceActual((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const siguienteSlide = () => {
    setIndiceActual((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const bannerActivo = banners[indiceActual];

  return (
    <div style={{ maxWidth: '1100px', margin: '25px auto', padding: '0 15px', textAlign: 'center', color: 'white' }}>
      <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', marginBottom: '10px', color: '#00ffcc' }}>
        Bienvenido a Mundo Gamer 🎮
      </h1>
      <p style={{ color: '#e0e0e0', fontSize: 'clamp(1rem, 3vw, 1.2rem)', marginBottom: '30px' }}>
        Tu tienda especialista en hardware, periféricos y equipamiento de alto rendimiento.
      </p>

      {/* Contenedor del Carrusel Panorámico */}
      <div style={{ 
        position: 'relative', 
        borderRadius: '14px', 
        overflow: 'hidden',
        border: '2px solid #00ffcc', 
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
        height: 'clamp(260px, 45vw, 430px)',
        backgroundColor: '#151515'
      }}>
        <img 
          src={bannerActivo.imagen} 
          alt={bannerActivo.titulo} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            filter: 'brightness(0.65)',
            transition: '0.4s ease'
          }} 
        />

        {/* Texto superpuesto sobre la imagen */}
        <div style={{
          position: 'absolute',
          bottom: '45px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)'
        }}>
          <h2 style={{ margin: '0 0 8px 0', fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', color: '#00ffcc' }}>
            {bannerActivo.titulo}
          </h2>
          <p style={{ margin: 0, fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)', color: 'white' }}>
            {bannerActivo.subtitulo}
          </p>
        </div>

        {/* Flecha izquierda */}
        <button 
          onClick={anteriorSlide}
          aria-label="Anterior"
          style={{
            position: 'absolute',
            top: '50%',
            left: '15px',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(21, 21, 21, 0.8)',
            color: '#00ffcc',
            border: '1px solid #00ffcc',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          ‹
        </button>

        {/* Flecha derecha */}
        <button 
          onClick={siguienteSlide}
          aria-label="Siguiente"
          style={{
            position: 'absolute',
            top: '50%',
            right: '15px',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(21, 21, 21, 0.8)',
            color: '#00ffcc',
            border: '1px solid #00ffcc',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          ›
        </button>

        {/* Indicadores inferiores (puntitos) */}
        <div style={{ position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
          {banners.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setIndiceActual(idx)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: idx === indiceActual ? '#00ffcc' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </div>

      {/* Botón principal hacia el catálogo */}
      <div style={{ marginTop: '35px' }}>
        <Link 
          to="/productos" 
          style={{ 
            display: 'inline-block',
            backgroundColor: '#00ffcc', 
            color: '#151515', 
            fontWeight: 'bold', 
            fontSize: '18px',
            padding: '14px 30px', 
            borderRadius: '8px', 
            textDecoration: 'none' 
          }}
        >
          Explorar Catálogo Completo 🚀
        </Link>
      </div>
    </div>
  );
}

export default Home;
