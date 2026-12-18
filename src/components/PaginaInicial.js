function PaginaInicial() {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Datos Personales</h1>
      {/* <img src={foto} alt="Foto 2x2" style={{ width: '150px', borderRadius: '8px' }} /> */}
      <p><strong>Nombre:</strong> Tu Nombre</p>
      <p><strong>Apellido:</strong> Tu Apellido</p>
      <p><strong>Correo:</strong> tu.correo@example.com</p>
    </div>
  );
}

export default PaginaInicial;