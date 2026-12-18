import { useState } from 'react';

function Sumadora() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

  const sumar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    if (!isNaN(n1) && !isNaN(n2)) {
      setResultado(n1 + n2);
    } else {
      setResultado('Ingrese números válidos');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Sumadora</h2>
      <input type="number" placeholder="Número 1"
             value={num1} onChange={e => setNum1(e.target.value)} />
      <input type="number" placeholder="Número 2"
             value={num2} onChange={e => setNum2(e.target.value)}
             style={{ marginLeft: '10px' }} />
      <button onClick={sumar} style={{ marginLeft: '10px' }}>Sumar</button>
      {resultado !== null && <h3>Resultado: {resultado}</h3>}
    </div>
  );
}

export default Sumadora;