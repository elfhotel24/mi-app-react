import { useState } from 'react';
import { numeroALetras } from '../utils/numeroALetras';

function TraductorNumeros() {
  const [numero, setNumero] = useState('');
  const [letras, setLetras] = useState('');

  const traducir = () => {
    const n = parseInt(numero, 10);
    if (isNaN(n) || n < 1 || n > 1000) {
      setLetras('Ingrese un número entero entre 1 y 1000');
    } else {
      setLetras(numeroALetras(n));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Traductor de Números a Letras (1-1000)</h2>
      <input type="number" min="1" max="1000"
             value={numero} onChange={e => setNumero(e.target.value)}
             placeholder="Ingrese un número" />
      <button onClick={traducir} style={{ marginLeft: '10px' }}>Traducir</button>
      <h3 style={{ textTransform: 'capitalize' }}>{letras}</h3>
    </div>
  );
}

export default TraductorNumeros;