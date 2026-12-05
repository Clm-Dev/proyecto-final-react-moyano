import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const [esRegistro, setEsRegistro] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login, registrar } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    try {
      if (esRegistro) {
        await registrar(email, password);
      } else {
        await login(email, password);
      }
      navigate('/admin');
    } catch (err) {
      console.error("Error de Firebase:", err.code, err.message);
      if (err.code === 'auth/email-already-in-use') {
        setError('Ese correo ya está registrado.');
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('Correo o contraseña incorrectos.');
      } else if (err.code === 'auth/operation-not-allowed') {
        setError('Falta habilitar Correo/Contraseña en Firebase Console.');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña es muy débil (probá con una más larga).');
      } else {
        setError(`Error: ${err.code}`);
      }
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '25px', backgroundColor: '#151515', border: '1px solid #333', borderRadius: '10px', color: 'white' }}>
      <h2 style={{ textAlign: 'center', color: '#00ffcc', marginBottom: '20px' }}>
        {esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}
      </h2>

      {error && (
        <p style={{ backgroundColor: '#e63946', color: 'white', padding: '10px', borderRadius: '5px', textAlign: 'center', fontSize: '14px' }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Correo electrónico:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="ejemplo@mundogamer.com"
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#222', color: 'white', boxSizing: 'border-box' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Mínimo 6 caracteres"
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#222', color: 'white', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          style={{ backgroundColor: '#00ffcc', color: '#151515', fontWeight: 'bold', padding: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', marginTop: '10px' }}
        >
          {esRegistro ? 'Registrarme' : 'Ingresar'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#ccc' }}>
        {esRegistro ? '¿Ya tenés cuenta?' : '¿No tenés cuenta?'}{' '}
        <button
          type="button"
          onClick={() => { setEsRegistro(!esRegistro); setError(''); }}
          style={{ background: 'none', border: 'none', color: '#ff9900', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
        >
          {esRegistro ? 'Iniciá sesión' : 'Registrate acá'}
        </button>
      </p>
    </div>
  );
}

export default Login;

