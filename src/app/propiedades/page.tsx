"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SearchX } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/properties/PropertyCard";
import PropertySearch from "@/components/properties/PropertySearch";
import { properties } from "@/data/properties";

function CatalogContent() {
  const params = useSearchParams();
  const operation = params.get("operacion") ?? "";
  const type = params.get("tipo") ?? "";
  const location = (params.get("ubicacion") ?? "").trim().toLocaleLowerCase("es-AR");
  const filtered = properties.filter((p) =>
    (!operation || p.operation.toLocaleLowerCase("es-AR") === operation.toLocaleLowerCase("es-AR")) &&
    (!type || p.type.toLocaleLowerCase("es-AR") === type.toLocaleLowerCase("es-AR")) &&
    (!location || `${p.location} ${p.address}`.toLocaleLowerCase("es-AR").includes(location))
  );
  return <><div className="catalog-toolbar"><div><span className="eyebrow">BUSCADOR INMOBILIARIO</span><h2>Encontrá tu propiedad</h2></div><span className="result-count">{filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}</span></div><PropertySearch compact/><div className="catalog-results">{filtered.length ? <div className="property-grid">{filtered.map(p=><PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><SearchX size={30}/><h3>No encontramos propiedades con esos filtros.</h3><p>Probá modificar la búsqueda o consultanos para que podamos ayudarte.</p><Link className="button button-dark" href="/propiedades">Ver todas las propiedades</Link></div>}</div><p className="catalog-disclaimer">La información y disponibilidad de las publicaciones debe confirmarse con Ruiz Bienes Raíces.</p></>;
}

export default function PropertiesPage() {
  return <><Navbar/><main className="page-main"><section className="page-hero"><div className="container"><span className="eyebrow">NUESTRA CARTERA</span><h1>Propiedades para<br/><em>tu próximo proyecto.</em></h1><p>Explorá las oportunidades disponibles y encontrá la opción que mejor se adapte a vos.</p></div></section><section className="container catalog-section"><Suspense fallback={<div className="empty-state">Cargando propiedades…</div>}><CatalogContent/></Suspense></section></main><Footer/></>;
}
