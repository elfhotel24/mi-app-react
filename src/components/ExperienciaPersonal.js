function ExperienciaPersonal() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Experiencia Personal</h2>
      <p>Video explicativo (máximo 5 minutos, con mi rostro en una esquina):</p>
      <iframe
        width="560" height="315"
        src="https://www.youtube.com/embed/TU_ID_DE_VIDEO"
        title="Experiencia personal"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default ExperienciaPersonal;