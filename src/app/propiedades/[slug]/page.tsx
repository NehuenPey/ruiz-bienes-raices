import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, BedDouble, Bath, Ruler, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { properties } from "@/data/properties";

function formatPrice(price: number | null, currency: "USD" | "ARS") {
  if (price === null) return "Consultar precio";
  return `${currency} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);
  if (!property) notFound();

  const message = encodeURIComponent(`Hola, quisiera consultar por la propiedad: ${property.title} - ${property.address}`);
  return (
    <>
      <Navbar />
      <main className="section property-detail-section">
        <div className="container">
          <Link href="/propiedades" className="back-link"><ArrowLeft size={16} /> Volver a propiedades</Link>
          <div className="detail-grid">
            <div>
              <div className="detail-image">
                <span className="property-operation">{property.operation}</span>
                <span>Fotografías de la propiedad a incorporar</span>
              </div>
              <div className="detail-description">
                <span className="section-label">DESCRIPCIÓN</span>
                <h2 className="section-title">Sobre esta propiedad</h2>
                <p>{property.description}</p>
                <div className="detail-features">
                  {property.features.map((feature) => <span key={feature}><Check size={15} />{feature}</span>)}
                </div>
              </div>
            </div>
            <aside className="detail-panel">
              <span className="property-type">{property.type} · {property.operation}</span>
              <h1>{property.title}</h1>
              <p className="property-location"><MapPin size={16} />{property.location} · {property.address}</p>
              <strong className="detail-price">{formatPrice(property.price, property.currency)}</strong>
              <div className="detail-stats">
                {property.bedrooms !== undefined && <span><BedDouble size={17} />{property.bedrooms} dormitorios</span>}
                {property.bathrooms !== undefined && <span><Bath size={17} />{property.bathrooms} baños</span>}
                {property.area !== undefined && <span><Ruler size={17} />{property.area} m²</span>}
              </div>
              <p className="detail-note">Consultá por disponibilidad, condiciones y coordinación de visita.</p>
              <a className="primary-button detail-contact" href={`https://wa.me/5493416214039?text=${message}`} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
