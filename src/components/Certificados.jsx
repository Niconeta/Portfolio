import '../styles/Certificados.css';

function Certificados({ data, showTitle = true }) {
  return (
    <div className="certificados-container">
      {showTitle && <h2 className="section-title">Certificados</h2>}
      <div className="certificados-grid">
        {data.map((cert) => {
          return (
            <div key={cert.id} className="certificado-card certificado-card--combined">
              <div className="card-eyebrow">Credencial académica</div>
              <h3>{cert.nombre}</h3>
              <div className="cert-info-row">
                <div>
                  <span className="cert-label">Institución</span>
                  <p className="cert-emisor">{cert.emisor}</p>
                </div>
                <div>
                  <span className="cert-label">Vigencia</span>
                  <p className="cert-fecha">{cert.fecha}</p>
                </div>
              </div>

              <div className="cert-idioma">
                <div className="cert-idioma-head">
                  <h4>Inglés</h4>
                  <span className="cert-level-pill">{cert.nivelIdioma}%</span>
                </div>
                <div className="nivel-bar">
                  <div className="nivel-fill" style={{ width: `${cert.nivelIdioma}%` }} />
                </div>
                <span className="nivel-text">{cert.nivelTexto}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Certificados;
