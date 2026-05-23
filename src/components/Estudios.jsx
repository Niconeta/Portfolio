import '../styles/Estudios.css';

function Estudios({ data }) {
  return (
    <section className="estudios-container" aria-labelledby="formacion-heading">
      <h2 id="formacion-heading" className="section-title">Formación Académica</h2>

      <div className="estudios-grid" role="list">
        {data.map((estudio) => (
          <article key={estudio.id} className="estudio-card" role="listitem" aria-label={estudio.titulo}>
            <header className="estudio-card-header">
              <h3 className="estudio-title">{estudio.titulo}</h3>
              <div className="estudio-meta">
                <span className="institucion">{estudio.institucion}</span>
                <time className="anio" dateTime={estudio.anio}>{estudio.anio}</time>
              </div>
            </header>

            {estudio.descripcion ? (
              <div className="estudio-body">
                <p className="descripcion">{estudio.descripcion}</p>
              </div>
            ) : (
              <div className="estudio-body estudio-placeholder">
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Estudios;
