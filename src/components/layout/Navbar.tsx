
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Propiedades", href: "/propiedades" },
  { label: "Servicios", href: "/servicios" },
  { label: "Nosotros", href: "/nosotros" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand" aria-label="Ruiz Bienes Raíces - Inicio">
          <span className="brand-name">RUIZ<span>.</span></span>
          <span className="brand-subtitle">BIENES RAÍCES</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contacto" className="navbar-contact">
          Contactanos
        </Link>

        <details className="mobile-menu">
          <summary aria-label="Abrir menú">
            <Menu className="menu-open" size={24} />
            <X className="menu-close" size={24} />
          </summary>

          <nav aria-label="Navegación móvil">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/contacto">Contactanos</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
