import Estudios from './Estudios';
import Tecnologias from './Tecnologias';
import Certificados from './Certificados';
import '../styles/Main.css';

function ProjectPreview({ proyecto }) {
  return (
    <div className={`proyecto-preview proyecto-preview--${proyecto.previewTone}`} aria-hidden="true">
      <div className="preview-bar">
        <span />
        <span />
        <span />
      </div>

      <div className="preview-shell preview-shell--image">
        <img
          src={proyecto.previewImage}
          alt={`Captura de ${proyecto.nombre}`}
          className="project-preview-image"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

// Recibo los datos que me pasa Home como props
function Main({ nombre, apellido, dataEstudios, dataCertificados, dataProyectos }) { 
  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="main-content">
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">Técnico Universitario en Programación</span>
            <h1 className="hero-name">{nombre} {apellido}</h1>
            <p className="hero-description">
              Técnico Universitario en Programación (UTN) y Comunicador Social. Especializado en desarrollo backend y arquitecturas web Full Stack: diseño de APIs RESTful, persistencia de datos (Node.js, Express, MariaDB) e integración con interfaces modernas (React, Tailwind CSS).
            </p>

            <div className="hero-actions">
              <button className="hero-action primary" type="button" onClick={() => scrollToSection('proyectos')}>
                Ver proyectos destacados
              </button>
              <button className="hero-action secondary" type="button" onClick={() => scrollToSection('footer')}>
                Contactar
              </button>
              <a className="hero-action tertiary" href="/cv/NICOLAS%20MOYA%20CV%202026.pdf" download="Nicolas_Moya_CV_2026.pdf">
                Descargar CV
              </a>
            </div>

          </div>

          <aside className="hero-panel">
            <div className="hero-panel-mobile-header">
              <h1 className="hero-panel-mobile-name">{nombre} {apellido}</h1>
            </div>
            <img
              src="/perfil.jpg?v=20261023"
              alt="Nicolás Moya"
              className="hero-profile-pic"
              width="2862"
              height="2906"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-panel-body hero-panel-box">
              <p className="hero-panel-kicker">Perfil profesional</p>
              <p className="hero-panel-text">
                Enfocado en lógica de servidor, diseño de bases de datos relacionales y aplicaciones web completas listas para producción.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section id="perfil" className="section">
        <div className="section-heading">
          <span className="section-kicker">&gt; Sobre mí</span>
          <h2 className="section-title">Perfil técnico</h2>
          <p className="section-lead">
            Perfil orientado al desarrollo full stack, APIs REST, lógica backend y aplicaciones web.
          </p>
        </div>

        <div className="about-grid">
          <article className="about-card">
            <h3>Enfoque profesional</h3>
            <p>
              Desarrollador con formación técnica en programación y base en comunicación. Trabajo en interfaces y aplicaciones web con criterio funcional, orden visual y atención al detalle técnico.
            </p>
            <div className="about-summary" aria-label="Resumen profesional">
              <div className="about-summary-item">
                <span className="about-summary-label">Rol</span>
                <strong>Técnico Universitario en Programación</strong>
              </div>
              <div className="about-summary-item">
                <span className="about-summary-label">Especialidad</span>
                <strong>Desarrollo full stack</strong>
              </div>
              <div className="about-summary-item">
                <span className="about-summary-label">Aporte</span>
                <strong>APIs REST, lógica backend y aplicaciones web</strong>
              </div>
            </div>
          </article>

          <div className="stack-grid">
            <article className="stack-card">
              <h3>Stack principal</h3>
              <p>Lógica de negocio, APIs REST, bases de datos relacionales y frontend reactivo.</p>
              <div className="stack-list">
                <span className="stack-tag">Node.js</span>
                <span className="stack-tag">Express</span>
                <span className="stack-tag">MariaDB / SQL</span>
                <span className="stack-tag">React</span>
              </div>
            </article>

            <article className="stack-card">
              <h3>Producción y despliegue</h3>
              <p>Webs publicadas, maquetación, optimización visual y mantenimiento.</p>
              <div className="stack-list">
                <span className="stack-tag">Producción</span>
                <span className="stack-tag">Responsive</span>
                <span className="stack-tag">UI/UX</span>
                <span className="stack-tag">Contenido</span>
              </div>
            </article>

            <article className="stack-card stack-card--wide">
              <h3>Cómo trabajo</h3>
              <p>
                Priorizo claridad visual, orden de componentes y decisiones técnicas simples de mantener.
                Busco entregar interfaces sólidas, con foco en rendimiento, escalabilidad y experiencia real de uso.
              </p>
              <div className="stack-list">
                <span className="stack-tag">Análisis</span>
                <span className="stack-tag">Iteración</span>
                <span className="stack-tag">Calidad</span>
                <span className="stack-tag">Entrega</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="proyectos" className="section">
        <div className="section-heading">
          <span className="section-kicker">&gt; Proyectos destacados</span>
          <h2 className="section-title">Trabajos seleccionados</h2>
          <p className="section-lead">
            Dos sitios reales que muestran criterio de diseño, estructura y capacidad de llevar una idea a producción.
          </p>
        </div>

        <div className="proyectos-grid">
          {dataProyectos.map((proyecto) => (
            <article key={proyecto.id} className="proyecto-card">
              <ProjectPreview proyecto={proyecto} />

              <div className="proyecto-body">
                <div className="proyecto-meta">{proyecto.tipo}</div>
                <h3>{proyecto.nombre}</h3>
                <p>{proyecto.descripcion}</p>
                <div className="proyecto-stack">
                  {proyecto.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <a href={proyecto.url} target="_blank" rel="noreferrer" className="proyecto-link">
                  Visitar sitio
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="estudios" className="section">
        <Estudios data={dataEstudios} /> 
      </section>

      <section id="tecnologias" className="section">
        <Tecnologias />
      </section>

      <section id="certificados" className="section">
        <div className="section-heading">
          <span className="section-kicker">&gt; Formación complementaria</span>
          <h2 className="section-title">Certificados</h2>
          <p className="section-lead">
            Una credencial principal presentada con jerarquía clara y un nivel de inglés integrado en la misma pieza.
          </p>
        </div>

        <Certificados data={dataCertificados} showTitle={false} />
      </section>
      
    </main>
  );
}
export default Main;