import { useRef, useState, useEffect } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";
import "./Footer.css";

/** `social={false}` hides the icon row until real profile links exist. */
export default function Footer({ social = true }: { social?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      className={`footer ${visible ? "footer--visible" : ""}`}
    >
      {/* светящаяся линия */}
      <div className="footer__topline" aria-hidden="true" />

      <div className="footer__inner">
        {/* БРЕНД */}
        <a className="brand brand--footer" href="/" aria-label="Nostra Cura home">
<img className="brand__nccg" src="/images/nccg-logo-header-440.webp" alt="NCCG — Nostra Cura Consulting Group" width={440} height={147} />
        </a>

        {/* СОЦСЕТИ */}
        {social && <nav className="social" aria-label="Social links">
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
        </nav>}
      </div>
      <nav className="footer__legal" aria-label="Legal"><a href="/privacy/">Privacy Policy</a></nav>
    </footer>
  );
}