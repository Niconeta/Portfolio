import { FaAngular, FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJava, FaJs, FaNodeJs, FaReact } from 'react-icons/fa';
import { SiDotnet, SiExpress, SiMariadb, SiNextdotjs, SiRender, SiSocketdotio, SiTypescript, SiVercel, SiVite } from 'react-icons/si';
import '../styles/Tecnologias.css';

function Tecnologias() {
  const categorias = [
    {
      id: 1,
      nombre: 'Frontend principal',
      descripcion: 'Construcción de interfaces modernas, accesibles y responsivas.',
      tecnologias: [
        { nombre: 'HTML', icono: <FaHtml5 /> },
        { nombre: 'CSS', icono: <FaCss3Alt /> },
        { nombre: 'JavaScript', icono: <FaJs /> },
        { nombre: 'React', icono: <FaReact /> },
        { nombre: 'TypeScript', icono: <SiTypescript /> },
        { nombre: 'Next.js', icono: <SiNextdotjs /> },
        { nombre: 'Angular', icono: <FaAngular /> },
      ],
    },
    {
      id: 2,
      nombre: 'Backend',
      descripcion: 'Lógica de servidor, APIs, persistencia y experiencias en tiempo real.',
      tecnologias: [
        { nombre: 'Node.js', icono: <FaNodeJs /> },
        { nombre: 'Express', icono: <SiExpress /> },
        { nombre: 'WebSockets', icono: <SiSocketdotio /> },
        { nombre: 'MariaDB / MySQL', icono: <SiMariadb /> },
        { nombre: 'APIs REST', icono: <FaNodeJs /> },
        { nombre: 'Java', icono: <FaJava /> },
        { nombre: '.NET', icono: <SiDotnet /> },
      ],
    },
    {
      id: 3,
      nombre: 'Producción y despliegue',
      descripcion: 'Publicación, mantenimiento y optimización de proyectos en producción.',
      tecnologias: [
        { nombre: 'Vercel', icono: <SiVercel /> },
        { nombre: 'Render', icono: <SiRender /> },
        { nombre: 'Vite', icono: <SiVite /> },
        { nombre: 'Responsive', icono: <FaCss3Alt /> },
        { nombre: 'Optimización', icono: <FaReact /> },
        { nombre: 'Mantenimiento', icono: <FaGitAlt /> },
      ],
    },
    {
      id: 4,
      nombre: 'Flujo de trabajo',
      descripcion: 'Orden, control de versiones y foco en calidad de implementación.',
      tecnologias: [
        { nombre: 'Git', icono: <FaGitAlt /> },
        { nombre: 'GitHub', icono: <FaGithub /> },
        { nombre: 'Componentes', icono: <FaReact /> },
        { nombre: 'Accesibilidad', icono: <FaCss3Alt /> },
        { nombre: 'Maquetación', icono: <FaHtml5 /> },
        { nombre: 'Escalabilidad', icono: <FaNodeJs /> },
      ],
    },
  ];

  return (
    <div className="tecnologias-container">
      <div className="section-heading">
        <span className="section-kicker">&gt; Arsenal tecnológico</span>
        <h2 className="section-title">Tecnologías y herramientas</h2>
        <p className="section-lead">
          Stack organizado por capas para mostrar alcance técnico, criterio de producción y foco en calidad.
        </p>
      </div>

      <div className="tecnologias-grid">
        {categorias.map((categoria) => (
          <article key={categoria.id} className="tech-card">
            <div className="tech-header">
              <span className="tech-category-label">0{categoria.id}</span>
              <div>
                <h3 className="tech-category-title">{categoria.nombre}</h3>
                <p className="tech-category-desc">{categoria.descripcion}</p>
              </div>
            </div>

            <div className="tech-list">
              {categoria.tecnologias.map((tech) => (
                <div key={tech.nombre} className="tech-pill" tabIndex={0} data-tech={tech.nombre}>
                  <span className="tech-icon">{tech.icono}</span>
                  <span className="tech-nombre">{tech.nombre}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Tecnologias;
