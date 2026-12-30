import PrivacyLink from '../PrivacyLink';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./Footer.css";


export default function Footer() {
  return (
    <footer className="footer footer--visible">
      <div className="footer__inner">
        <a className="brand brand--footer" href="/" aria-label="Nostra Cura home">
          <img className="brand__nccg" src="/images/nccg-logo-header-440.webp" alt="NCCG — Nostra Cura Consulting Group" width={440} height={147} />
        </a>
        <nav className="footer__legal" aria-label="Legal"><PrivacyLink /></nav>
        <div className="social" role="img" aria-label="LinkedIn, Instagram, Facebook">
          <FaLinkedinIn /><FaInstagram /><FaFacebookF />
        </div>
      </div>
    </footer>
  );
}