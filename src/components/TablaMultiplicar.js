import { useState } from 'react';

function TablaMultiplicar() {
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState([]);

  const generar = () => {
    const n = parseFloat(numero);
    if (isNaN(n)) {
      setTabla(['Ingrese un número válido']);
      return;
    }
    const resultados = [];
    for (let i = 1; i <= 13; i++) {
      resultados.push(`${n} x ${i} = ${n * i}`);
    }
    setTabla(resultados);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Tabla de Multiplicar (hasta el 13)</h2>
      <input type="number" placeholder="Número"
             value={numero} onChange={e => setNumero(e.target.value)} />
      <button onClick={generar} style={{ marginLeft: '10px' }}>Mostrar tabla</button>
      <ul>
        {tabla.map((linea, idx) => <li key={idx}>{linea}</li>)}
      </ul>
    </div>
  );
}

export default TablaMultiplicar;