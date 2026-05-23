import '../styles/Idiomas.css';

function Idiomas({ data, showTitle = true }) {
  return (
    <div className="idiomas-container">
      {showTitle && <h2 className="section-title">Idiomas</h2>}
      <div className="idiomas-grid">
        {data.map((idioma) => (
          <div key={idioma.id} className="idioma-card">
            <div className="card-eyebrow">Competencia lingüística</div>
            <div className="idioma-head">
              <h3>{idioma.nombre}</h3>
              <span className="idioma-percent">{idioma.nivel}%</span>
            </div>
            <div className="nivel-container">
              <div className="nivel-bar">
                <div 
                  className="nivel-fill" 
                  style={{ width: `${idioma.nivel}%` }}
                ></div>
              </div>
              <div className="idioma-footer">
                <span className="nivel-text">{idioma.nivelTexto}</span>
                <span className="idioma-hint">Uso funcional para lectura y comunicación general.</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Idiomas;
