import Header from '../components/Header';
import Main from '../components/Main';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

// Mi información académica
const dataEstudios = [
  { 
    id: 1, 
    titulo: "Estudios Primarios", 
    institucion: "Escuela Primaria Bartolomé Mitre", 
    anio: "2002 - 2008",
    descripcion: ""
  },
  { 
    id: 2, 
    titulo: "Estudios Secundarios", 
    institucion: "Instituto Gral José de San Martín F-49", 
    anio: "2009 - 2014",
    descripcion: ""
  },
  { 
    id: 3, 
    titulo: "Técnicatura Superior en Comunicación Social", 
    institucion: "Instituto San Miguel", 
    anio: "2016 - 2019",
    descripcion: "Estudios Finalizados. Título obtenido en 2019."
  },
  { 
    id: 4, 
    titulo: "Tecnicatura Universitaria en Programación", 
    institucion: "Universidad Tecnológica Nacional - Facultad Regional Tucumán", 
    anio: "2024 - 2026",
    descripcion: "Estudios finalizados. Título pendiente de gestión administrativa."
  },
];

// Certificados que tengo
const dataCertificados = [
  {
    id: 2,
    nombre: "Inglés Express - Nivel 1, 2, 3 y 4",
    emisor: "INSTITUTO CULTURAL ARGENTINO DE LENGUAS VIVAS",
    fecha: "2020 - 2022",
    nivelIdioma: 75,
    nivelTexto: "Avanzado",
    url: "#"
  },
];

const dataProyectos = [
  {
    id: 1,
    nombre: 'Mundo Anime OK',
    tipo: 'React + Vite',
    descripcion: 'Portal informativo con enfoque en contenido, navegación clara y una experiencia ágil orientada al consumo diario.',
    stack: ['React', 'Vite', 'UI responsive'],
    url: 'https://mundoanimeok.com.ar/',
    previewImage: '/previews/MundoAnime.png',
    previewTitle: 'Portal de noticias y contenido',
    previewSummary: 'Inicio con jerarquía de lectura, bloques destacados y estética editorial para consumo rápido.',
    previewTone: 'anime',
  },
  {
    id: 2,
    nombre: 'Estudio Camaleón',
    tipo: 'React + Vite + Next',
    descripcion: 'Sitio corporativo construido para presentar servicios con una estética cuidada, jerarquía visual y mejor conversión.',
    stack: ['React', 'Vite', 'Next.js'],
    url: 'https://www.estudiocamaleontuc.com/',
    previewImage: '/previews/EstudioCamaleon.png',
    previewTitle: 'Sitio corporativo y de servicios',
    previewSummary: 'Landing sobria con foco en presentación de marca, contacto y comunicación clara de servicios.',
    previewTone: 'studio',
  },
];

function Home() {
  // Esta es la página principal que contiene todo el portfolio
  return (
    <div className="portfolio-wrapper">
      <Header />
      
      {/* Le paso todos mis datos al componente Main */}
      <Main 
        nombre="Nicolás"
        apellido="Moya"
        dataEstudios={dataEstudios} 
        dataCertificados={dataCertificados}
        dataProyectos={dataProyectos}
      />
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
export default Home;