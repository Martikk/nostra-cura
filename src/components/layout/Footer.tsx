import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";
import "./Footer.css";


export default function Footer() {
  return (
    <footer className="footer footer--visible">
      <div className="footer__inner">
        <a className="brand brand--footer" href="/" aria-label="Nostra Cura home">
          <img className="brand__nccg" src="/images/nccg-logo-header-440.webp" alt="NCCG — Nostra Cura Consulting Group" width={440} height={147} />
        </a>
        <nav className="footer__legal" aria-label="Legal"><a href="/privacy/">Privacy Policy</a></nav>
        {/* СОЦСЕТИ */}
        <nav className="social" aria-label="Social links">
          <a
            className="social__link"
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            className="social__link"
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            className="social__link"
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
          >
            <FaXTwitter />
          </a>
          <a
            className="social__link"
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <FaYoutube />
          </a>
          <a
            className="social__link"
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            <FaTiktok />
          </a>
        </nav>
      </div>
    </footer>
  );
}