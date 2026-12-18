import { Link } from 'react-router-dom';

function Menu() {
  return (
    <nav style={{
      background: '#2c3e50', padding: '10px',
      display: 'flex', justifyContent: 'space-around'
    }}>
      <Link to="/" style={{ color: 'white' }}>Inicio</Link>
      <Link to="/sumadora" style={{ color: 'white' }}>Sumadora</Link>
      <Link to="/traductor" style={{ color: 'white' }}>Traductor</Link>
      <Link to="/tabla" style={{ color: 'white' }}>Tabla Multiplicar</Link>
      <Link to="/experiencia" style={{ color: 'white' }}>Experiencia</Link>
    </nav>
  );
}

export default Menu;