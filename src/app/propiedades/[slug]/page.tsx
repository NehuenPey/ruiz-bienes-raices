import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

import {
  ArrowLeft,
  BedDouble,
  Bath,
  MapPin,
  Ruler,
  MessageCircle,
  Check,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { properties } from "@/data/properties";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  return {
    title: property ? property.title : "Propiedad",
    description: property?.description,
  };
}

async function PropertyDetailContent({ params }: Props) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) notFound();

  const message = encodeURIComponent(
    `Hola, quisiera recibir información sobre: ${property.title} - ${property.address}, ${property.location}.`,
  );

  const price =
    property.price === null
      ? "Consultar precio"
      : `${property.currency} ${new Intl.NumberFormat("es-AR").format(property.price)}`;

  const photos = property.images.slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="page-main">
        <section className="container detail-section">
          <Link className="back-link" href="/propiedades">
            <ArrowLeft size={16} /> Volver a propiedades
          </Link>

          <div className="detail-heading">
            <div>
              <span className="eyebrow">
                {property.operation === "Venta" ? "EN VENTA" : "EN ALQUILER"} ·{" "}
                {property.type.toUpperCase()}
              </span>

              <h1>{property.title}</h1>

              <p>
                <MapPin size={16} />
                {property.address}, {property.location}
              </p>
            </div>

            <strong>{price}</strong>
          </div>

          <div className="detail-gallery">
            <div className="detail-main-image">
              {photos[0] ? (
                <Image
                  src={photos[0]}
                  alt={property.title}
                  width={1200}
                  height={800}
                  priority
                />
              ) : (
                <div className="image-placeholder">
                  <span>FOTOGRAFÍA PRINCIPAL</span>
                </div>
              )}
            </div>

            <div className="detail-side-images">
              <div>
                {photos[1] ? (
                  <Image
                    src={photos[1]}
                    alt={`${property.title} - imagen 2`}
                    width={800}
                    height={600}
                  />
                ) : (
                  <div className="image-placeholder">
                    <span>FOTOGRAFÍA 02</span>
                  </div>
                )}
              </div>

              <div>
                {photos[2] ? (
                  <Image
                    src={photos[2]}
                    alt={`${property.title} - imagen 3`}
                    width={800}
                    height={600}
                  />
                ) : (
                  <div className="image-placeholder">
                    <span>FOTOGRAFÍA 03</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="detail-content">
            <article>
              <span className="eyebrow">DESCRIPCIÓN</span>
              <h2>Conocé esta propiedad</h2>
              <p>{property.description}</p>

              <div className="detail-specs">
                {property.bedrooms !== undefined && (
                  <span>
                    <BedDouble />
                    {property.bedrooms} dormitorios
                  </span>
                )}

                {property.bathrooms !== undefined && (
                  <span>
                    <Bath />
                    {property.bathrooms} baños
                  </span>
                )}

                {property.area !== undefined && (
                  <span>
                    <Ruler />
                    {property.area} m²
                  </span>
                )}
              </div>

              {property.features.length > 0 && (
                <>
                  <h3>Características</h3>

                  <ul className="feature-list">
                    {property.features.map((feature) => (
                      <li key={feature}>
                        <Check size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </article>

            <aside className="detail-contact">
              <span className="eyebrow">¿TE INTERESA?</span>
              <h2>Coordinemos una consulta.</h2>

              <p>
                Escribinos para conocer más detalles, confirmar disponibilidad o
                coordinar una visita.
              </p>

              <a
                className="button button-dark button-full"
                href={`https://wa.me/5493416214039?text=${message}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> Consultar por WhatsApp
              </a>

              <Link className="text-link" href="/contacto">
                Otras formas de contacto
              </Link>
            </aside>
          </div>

          <p className="catalog-disclaimer">
            La información, características, precio y disponibilidad deben
            confirmarse con la inmobiliaria.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default function PropertyDetail({ params }: Props) {
  return (
    <Suspense
      fallback={
        <>
          <Navbar />
          <main className="page-main">
            <section className="container detail-section">
              <div className="empty-state">Cargando propiedad…</div>
            </section>
          </main>
          <Footer />
        </>
      }
    >
      <PropertyDetailContent params={params} />
    </Suspense>
  );
}
