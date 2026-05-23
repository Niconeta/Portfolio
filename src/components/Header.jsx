import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h2>Nicolás Moya</h2>
        </div>

        <nav className="header-nav" aria-label="Redes sociales">
          <div className="social-links">
            <a
              href="https://github.com/Niconeta"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nicolásmoya7991"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <FaLinkedinIn aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;