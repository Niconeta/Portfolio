import Estudios from './Estudios';
import Tecnologias from './Tecnologias';
import Certificados from './Certificados';
import '../styles/Main.css';
import { useEffect, useState } from 'react';

function ProjectPreview({ proyecto }) {
  const [imageState, setImageState] = useState('idle');

  useEffect(() => {
    if (!proyecto.previewImage) {
      setImageState('missing');
      return undefined;
    }

    let active = true;
    const image = new Image();

    setImageState('loading');
    image.src = proyecto.previewImage;

    image.onload = () => {
      if (active) setImageState('loaded');
    };

    image.onerror = () => {
      if (active) setImageState('missing');
    };

    return () => {
      active = false;
    };
  }, [proyecto.previewImage]);

  return (
    <div className={`proyecto-preview proyecto-preview--${proyecto.previewTone}`} aria-hidden="true">
      <div className="preview-bar">
        <span />
        <span />
        <span />
      </div>

      <div className={`preview-shell ${imageState === 'loaded' ? 'preview-shell--image' : ''}`}>
        {imageState === 'loaded' ? (
          <img
            src={proyecto.previewImage}
            alt={`Captura de ${proyecto.nombre}`}
            className="project-preview-image"
            loading="lazy"
          />
        ) : (
          <div className="preview-fallback">
            <div className="preview-hero">
              <div className="preview-hero-copy">
                <span className="preview-label">vista previa congelada</span>
                <strong>{proyecto.previewTitle}</strong>
                <p>{proyecto.previewSummary}</p>
              </div>

              <div className="preview-hero-visual">
                <div className="preview-skeleton preview-skeleton--title" />
                <div className="preview-skeleton preview-skeleton--line" />
                <div className="preview-skeleton preview-skeleton--line short" />
                <div className="preview-mini-grid">
                  <div className="preview-mini-card" />
                  <div className="preview-mini-card accent" />
                </div>
              </div>
            </div>

            <div className="preview-grid">
              <div className="preview-panel preview-panel--main">
                <span className="preview-panel-title">Contenido principal</span>
                <div className="preview-post">
                  <div className="preview-avatar" />
                  <div className="preview-copy-stack">
                    <div className="preview-skeleton preview-skeleton--line" />
                    <div className="preview-skeleton preview-skeleton--line short" />
                  </div>
                </div>
              </div>

              <div className="preview-panel preview-panel--side">
                <span className="preview-panel-title">Bloques clave</span>
                <div className="preview-stat">
                  <strong>UI</strong>
                  <span>responsive</span>
                </div>
                <div className="preview-stat">
                  <strong>Stack</strong>
                  <span>{proyecto.stack[0]}</span>
                </div>
              </div>
            </div>
          </div>
        )}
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
              Técnico Universitario en Programación con perfil full stack. Formación complementaria en Comunicación Social. Especializado en desarrollo de interfaces y aplicaciones web con React, Vite y Next.js, con foco en estructura, rendimiento y experiencia de usuario.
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
            <img src="/perfil.jpg" alt="Nicolás Moya" className="hero-profile-pic" />
            <div className="hero-panel-body hero-panel-box">
              <p className="hero-panel-kicker">Perfil profesional</p>
              <p className="hero-panel-text">
                Enfocado en desarrollo full stack, interfaces claras y productos web listos para crecer en producción.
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
            Perfil orientado al desarrollo full stack, con foco en soluciones web claras, mantenibles y listas para entornos profesionales.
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
                <strong>Interfaces y aplicaciones web</strong>
              </div>
            </div>
          </article>

          <div className="stack-grid">
            <article className="stack-card">
              <h3>Stack principal</h3>
              <p>Interfaz, componentes, accesibilidad y estructura visual.</p>
              <div className="stack-list">
                <span className="stack-tag">React</span>
                <span className="stack-tag">Vite</span>
                <span className="stack-tag">Next.js</span>
                <span className="stack-tag">CSS</span>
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