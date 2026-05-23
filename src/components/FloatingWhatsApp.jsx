import CONTACT from '../config/contact';
import { FaWhatsapp } from 'react-icons/fa6';
import '../styles/Footer.css';

function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={CONTACT.waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chatear por WhatsApp ${CONTACT.phoneDisplay}`}
    >
      <FaWhatsapp className="floating-whatsapp-icon" aria-hidden="true" />
    </a>
  );
}

export default FloatingWhatsApp;
