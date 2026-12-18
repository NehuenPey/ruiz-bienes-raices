
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  House,
  MapPin,
  KeyRound,
  Handshake,
  ClipboardCheck,
  Search,
  BedDouble,
  Bath,
  Ruler,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { properties } from "@/data/properties";

const categories = [
  {
    title: "Casas",
    description: "Encontrá tu próximo hogar.",
    icon: House,
  },
  {
    title: "Departamentos",
    description: "Espacios para vivir o invertir.",
    icon: Building2,
  },
  {
    title: "Terrenos",
    description: "El lugar para tu próximo proyecto.",
    icon: MapPin,
  },
  {
    title: "Locales y oficinas",
    description: "Oportunidades comerciales.",
    icon: KeyRound,
  },
];

const services = [
  {
    title: "Compra y venta",
    description:
      "Te acompañamos durante todo el proceso para que puedas tomar decisiones con seguridad.",
    icon: Handshake,
  },
  {
    title: "Tasaciones",
    description:
      "Valoraciones inmobiliarias con criterio profesional y conocimiento del mercado.",
    icon: ClipboardCheck,
  },
  {
    title: "Asesoramiento",
    description:
      "Atención personalizada para encontrar oportunidades acordes a tus objetivos.",
    icon: KeyRound,
  },
];

function formatPrice(price: number | null, currency: "USD" | "ARS") {
  if (price === null) return "Consultar precio";

  return `${currency} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

export default function Home() {
  const featuredProperties = properties
    .filter((property) => property.featured)
    .slice(0, 6);

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-background" />

          <div className="container hero-content">
            <span className="hero-eyebrow">
              INMOBILIARIA · ROSARIO Y ALREDEDORES
            </span>

            <h1>
              Encontrá el lugar
              <br />
              que estás buscando.
            </h1>

            <p>
              Te acompañamos en cada paso para encontrar tu próximo hogar
              o una nueva oportunidad de inversión.
            </p>

            <Link href="/propiedades" className="hero-button">
              Explorar propiedades
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-bottom">
            <div className="container">
              <span>Experiencia · Confianza · Compromiso</span>
              <span>ROSARIO, SANTA FE</span>
            </div>
          </div>
        </section>

        {/* PROPERTY SEARCH */}
        <section className="search-section">
          <div className="container">
            <form className="search-panel" action="/propiedades">
              <div className="search-heading">
                <span className="section-label">BUSCADOR INMOBILIARIO</span>
                <h2>¿Qué estás buscando?</h2>
              </div>

              <div className="search-fields">
                <label>
                  Operación
                  <select name="operacion" defaultValue="venta">
                    <option value="venta">Comprar</option>
                    <option value="alquiler">Alquilar</option>
                  </select>
                </label>

                <label>
                  Tipo de propiedad
                  <select name="tipo" defaultValue="">
                    <option value="">Todos los tipos</option>
                    <option value="casa">Casas</option>
                    <option value="departamento">Departamentos</option>
                    <option value="terreno">Terrenos</option>
                    <option value="local">Locales</option>
                  </select>
                </label>

                <label>
                  Ubicación
                  <select name="ubicacion" defaultValue="">
                    <option value="">Todas las localidades</option>
                    <option value="rosario">Rosario</option>
                    <option value="funes">Funes</option>
                    <option value="roldan">Roldán</option>
                    <option value="alvear">Alvear</option>
                  </select>
                </label>

                <button type="submit" className="search-button">
                  <Search size={18} />
                  Buscar
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* FEATURED PROPERTIES */}
        <section className="section properties-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">OPORTUNIDADES</span>
                <h2 className="section-title">
                  Propiedades destacadas
                </h2>
                <p className="section-description">
                  Explorá nuestra selección de propiedades en Rosario
                  y alrededores.
                </p>
              </div>

              <Link href="/propiedades" className="text-link">
                Ver todas las propiedades
                <ArrowUpRight size={17} />
              </Link>
            </div>

            {featuredProperties.length > 0 ? (
              <div className="properties-grid">
                {featuredProperties.map((property) => {
                  const image = property.images?.[0];

                  return (
                    <article className="property-card" key={property.id}>
                      <Link
                        href={`/propiedades/${property.slug}`}
                        className="property-image"
                        aria-label={`Ver ${property.title}`}
                        style={
                          image
                            ? { backgroundImage: `url("${image}")` }
                            : undefined
                        }
                      >
                        <span className="property-operation">
                          {property.operation}
                        </span>

                        {property.status !== "consultar" && (
                          <span className="property-status">
                            {property.status === "reservada"
                              ? "Reservada"
                              : "Vendida"}
                          </span>
                        )}

                        <span className="property-image-arrow">
                          <ArrowUpRight size={19} />
                        </span>
                      </Link>

                      <div className="property-info">
                        <span className="property-type">
                          {property.type}
                        </span>

                        <h3>
                          <Link href={`/propiedades/${property.slug}`}>
                            {property.title}
                          </Link>
                        </h3>

                        <p className="property-location">
                          <MapPin size={15} />
                          {property.location}
                        </p>

                        <div className="property-features">
                          {property.bedrooms !== undefined && (
                            <span>
                              <BedDouble size={16} />
                              {property.bedrooms} dorm.
                            </span>
                          )}

                          {property.bathrooms !== undefined && (
                            <span>
                              <Bath size={16} />
                              {property.bathrooms} baños
                            </span>
                          )}

                          {property.area !== undefined && (
                            <span>
                              <Ruler size={16} />
                              {property.area} m²
                            </span>
                          )}
                        </div>

                        <div className="property-card-footer">
                          <strong>
                            {formatPrice(property.price, property.currency)}
                          </strong>

                          <Link
                            href={`/propiedades/${property.slug}`}
                            aria-label={`Ver detalles de ${property.title}`}
                          >
                            <ArrowRight size={18} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="empty-properties">
                Próximamente vas a encontrar nuestras propiedades destacadas.
              </p>
            )}
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="section categories-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">EXPLORÁ</span>
                <h2 className="section-title">
                  Encontrá tu próximo espacio.
                </h2>
              </div>
            </div>

            <div className="categories-grid">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <Link
                    href="/propiedades"
                    className="category-card"
                    key={category.title}
                  >
                    <div className="category-icon">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <div>
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </div>

                    <ArrowUpRight size={19} className="category-arrow" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section">
          <div className="container about-grid">
            <div className="about-image">
              <div className="about-image-label">
                <span>RUIZ BIENES RAÍCES</span>
                <strong>Tu próximo paso comienza acá.</strong>
              </div>
            </div>

            <div className="about-content">
              <span className="section-label">QUIÉNES SOMOS</span>

              <h2 className="section-title">
                Más que propiedades,
                <br />
                relaciones de confianza.
              </h2>

              <p>
                En Ruiz Bienes Raíces entendemos que cada operación
                inmobiliaria representa una decisión importante.
              </p>

              <p>
                Por eso brindamos asesoramiento personalizado y te
                acompañamos en cada etapa, con una mirada profesional
                del mercado inmobiliario.
              </p>

              <Link href="/nosotros" className="primary-button">
                Conocé más sobre nosotros
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">NUESTROS SERVICIOS</span>
                <h2 className="section-title">
                  Te acompañamos en cada decisión.
                </h2>
              </div>

              <Link href="/servicios" className="text-link">
                Conocer servicios
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-icon">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <Link href="/servicios">
                      Conocer más
                      <ArrowRight size={16} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container cta-inner">
            <div>
              <span className="section-label">HABLEMOS</span>
              <h2>
                ¿Tenés un proyecto
                <br />
                inmobiliario?
              </h2>
              <p>
                Estamos para ayudarte a dar el próximo paso.
              </p>
            </div>

            <Link href="/contacto" className="cta-button">
              Contactanos
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
