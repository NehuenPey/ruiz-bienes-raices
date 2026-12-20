"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BedDouble,
  Bath,
  MapPin,
  Ruler,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import type { Property } from "@/types/property";

function priceLabel(price: number | null, currency: "USD" | "ARS") {
  if (price === null) return "Consultar precio";
  return `${currency} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

export default function PropertyCard({ property }: { property: Property }) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const images = property.images;
  const hasMultipleImages = images.length > 1;

  const closeGallery = () => setIsGalleryOpen(false);

  const showPreviousImage = () => {
    setActiveImage((current) => (current - 1 + images.length) % images.length);
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  useEffect(() => {
    if (!isGalleryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsGalleryOpen(false);
      if (event.key === "ArrowLeft" && hasMultipleImages) {
        setActiveImage((current) => (current - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight" && hasMultipleImages) {
        setActiveImage((current) => (current + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isGalleryOpen, hasMultipleImages, images.length]);

  const openGallery = () => {
    setActiveImage(0);
    setIsGalleryOpen(true);
  };

  return (
    <>
      <article className="property-card">
        <button
          type="button"
          className="property-media property-media-button"
          onClick={openGallery}
          aria-label={`Ver fotografías de ${property.title}`}
        >
          {images[0] ? (
            <Image
              className="property-photo"
              src={images[0]}
              alt={property.title}
              width={800}
              height={600}
              sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw"
            />
          ) : (
            <div className="image-placeholder property-placeholder">
              <span>FOTOGRAFÍA DE LA PROPIEDAD</span>
              <small>{property.type.toUpperCase()}</small>
            </div>
          )}

          <span className="operation-pill">
            {property.operation === "Venta" ? "EN VENTA" : "EN ALQUILER"}
          </span>

          {property.status === "reservada" && (
            <span className="status-pill">Reservada</span>
          )}

          <span className="media-arrow">
            <ArrowUpRight size={19} />
          </span>
          <span className="media-gallery-hint">Ver fotos</span>
        </button>

        <div className="property-card-body">
          <div className="property-card-meta">
            <span>{property.type}</span>
            <span>{property.address}</span>
          </div>

          <h3>
            <Link href={`/propiedades/${property.slug}`}>{property.title}</Link>
          </h3>

          <p className="property-location">
            <MapPin size={14} />
            {property.location}
          </p>

          <div className="property-specs">
            {property.bedrooms !== undefined && (
              <span>
                <BedDouble size={15} />
                {property.bedrooms} dorm.
              </span>
            )}
            {property.bathrooms !== undefined && (
              <span>
                <Bath size={15} />
                {property.bathrooms} baños
              </span>
            )}
            {property.area !== undefined && (
              <span>
                <Ruler size={15} />
                {property.area} m²
              </span>
            )}
          </div>

          <div className="property-card-bottom">
            <strong>{priceLabel(property.price, property.currency)}</strong>
            <Link href={`/propiedades/${property.slug}`}>
              Ver propiedad <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      {isGalleryOpen && (
        <div
          className="property-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeGallery();
          }}
        >
          <section
            className="property-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Galería de imágenes: ${property.title}`}
          >
            <button
              type="button"
              className="property-modal-close"
              onClick={closeGallery}
              aria-label="Cerrar galería"
            >
              <X size={22} />
            </button>

            <div className="property-modal-heading">
              <span>{property.operation === "Venta" ? "EN VENTA" : "EN ALQUILER"}</span>
              <h2>{property.title}</h2>
              <p><MapPin size={15} /> {property.location}</p>
            </div>

            <div className="property-modal-gallery">
              {images.length > 0 ? (
                <Image
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={`${property.title} - imagen ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 900px"
                  className="property-modal-image"
                />
              ) : (
                <div className="image-placeholder property-modal-placeholder">
                  <span>FOTOGRAFÍA NO DISPONIBLE</span>
                </div>
              )}

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    className="property-modal-arrow property-modal-previous"
                    onClick={showPreviousImage}
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft size={25} />
                  </button>
                  <button
                    type="button"
                    className="property-modal-arrow property-modal-next"
                    onClick={showNextImage}
                    aria-label="Imagen siguiente"
                  >
                    <ChevronRight size={25} />
                  </button>
                </>
              )}

              {images.length > 0 && (
                <span className="property-modal-counter">
                  {activeImage + 1} / {images.length}
                </span>
              )}
            </div>

            {hasMultipleImages && (
              <div className="property-modal-thumbnails" aria-label="Elegir fotografía">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={`property-modal-thumbnail ${index === activeImage ? "is-active" : ""}`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ver imagen ${index + 1}`}
                    aria-pressed={index === activeImage}
                  >
                    <Image src={image} alt="" fill sizes="90px" />
                  </button>
                ))}
              </div>
            )}

            <div className="property-modal-footer">
              <span>{priceLabel(property.price, property.currency)}</span>
              <Link
                className="button button-dark"
                href={`/propiedades/${property.slug}`}
                onClick={closeGallery}
              >
                Ver más detalles de la propiedad <ArrowUpRight size={17} />
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
