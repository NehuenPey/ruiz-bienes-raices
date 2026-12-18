
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand brand-footer">
              <span className="brand-name">RUIZ<span>.</span></span>
              <span className="brand-subtitle">BIENES RAÍCES</span>
            </Link>

            <p>
              Acompañamos tus decisiones inmobiliarias
              con profesionalismo, confianza y compromiso.
            </p>
          </div>

          <div className="footer-column">
            <h3>Navegación</h3>
            <Link href="/">Inicio</Link>
            <Link href="/propiedades">Propiedades</Link>
            <Link href="/servicios">Servicios</Link>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/contacto">Contacto</Link>
          </div>

          <div className="footer-column">
            <h3>Contacto</h3>
            <p><MapPin size={16} /> Rosario, Santa Fe</p>
            <Link href="/contacto">
              <Phone size={16} /> Consultar
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Ruiz Bienes Raíces.</span>
          <span>Todos los derechos reservados.</span>
          <Link href="#top" aria-label="Volver arriba">
            Volver arriba <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
