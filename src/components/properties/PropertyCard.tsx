import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Bath, MapPin, Ruler } from "lucide-react";
import type { Property } from "@/types/property";

function priceLabel(price: number | null, currency: "USD" | "ARS") {
  if (price === null) return "Consultar precio";
  return `${currency} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

export default function PropertyCard({ property }: { property: Property }) {
  const coverImage = property.images[0];

  return (
    <article className="property-card">
      <Link
        href={`/propiedades/${property.slug}`}
        className="property-media"
        aria-label={`Ver ${property.title}`}
      >
        {coverImage ? (
          <Image
            className="property-photo"
            src={coverImage}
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
      </Link>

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
  );
}
