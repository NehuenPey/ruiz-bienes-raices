import Link from "next/link";
import { ArrowRight, MapPin, BedDouble, Bath, Ruler } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { properties } from "@/data/properties";

function formatPrice(price: number | null, currency: "USD" | "ARS") {
  if (price === null) return "Consultar precio";
  return `${currency} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <div className="container">
            <span className="section-label">RUIZ BIENES RAÍCES · ROSARIO Y ALREDEDORES</span>
            <h1>Encontrá tu próximo lugar.</h1>
            <p>Explorá oportunidades para vivir, invertir o desarrollar tu próximo proyecto.</p>
          </div>
        </section>
        <section className="section properties-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">CARTERA INMOBILIARIA</span>
                <h2 className="section-title">Propiedades en venta</h2>
                <p className="section-description">Una selección de publicaciones de Ruiz Bienes Raíces. Consultá disponibilidad y condiciones.</p>
              </div>
              <span className="results-count">{properties.length} publicaciones</span>
            </div>
            <div className="properties-grid">
              {properties.map((property) => (
                <article className="property-card" key={property.id}>
                  <Link href={`/propiedades/${property.slug}`} className="property-image" aria-label={`Ver ${property.title}`}>
                    <span className="property-operation">{property.operation}</span>
                    <span className="property-image-arrow"><ArrowRight size={18} /></span>
                  </Link>
                  <div className="property-info">
                    <span className="property-type">{property.type}</span>
                    <h3><Link href={`/propiedades/${property.slug}`}>{property.title}</Link></h3>
                    <p className="property-location"><MapPin size={15} />{property.location}</p>
                    <div className="property-features">
                      {property.bedrooms !== undefined && <span><BedDouble size={15} />{property.bedrooms} dorm.</span>}
                      {property.bathrooms !== undefined && <span><Bath size={15} />{property.bathrooms} baños</span>}
                      {property.area !== undefined && <span><Ruler size={15} />{property.area} m²</span>}
                    </div>
                    <div className="property-card-footer">
                      <strong>{formatPrice(property.price, property.currency)}</strong>
                      <Link href={`/propiedades/${property.slug}`} aria-label="Ver detalles"><ArrowRight size={18} /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="listing-disclaimer">Las publicaciones, precios y disponibilidad pueden cambiar. Confirmá los datos con Ruiz Bienes Raíces antes de coordinar una visita.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
