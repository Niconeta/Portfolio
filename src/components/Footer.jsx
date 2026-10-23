import '../styles/Footer.css';
import CONTACT from '../config/contact';

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Contacto</h3>
          <p>
            Email:{' '}
            <a href={`https://mail.google.com/mail/?view=cm&to=${CONTACT.email}`} target="_blank" rel="noreferrer">
              {CONTACT.email}
            </a>
          </p>
          <p>
            Teléfono:{' '}
            <a href={CONTACT.waLink} target="_blank" rel="noreferrer">
              {CONTACT.phoneDisplay}
            </a>
          </p>
          <p>Tucumán, Argentina</p>
        </div>

        <div className="footer-section">
          <h3>Sobre este sitio</h3>
          <p>© 2026 Nicolás Moya. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
