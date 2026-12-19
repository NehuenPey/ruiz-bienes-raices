import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/properties/PropertyCard";
import PropertySearch from "@/components/properties/PropertySearch";
import { properties } from "@/data/properties";

export const metadata: Metadata = { title: "Propiedades | Ruiz Bienes Raíces", description: "Encontrá casas, departamentos, terrenos y oportunidades inmobiliarias en Rosario y alrededores." };

type SearchParams = Promise<{ operacion?: string; tipo?: string; ubicacion?: string }>;

export default async function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = (params.ubicacion ?? "").trim().toLocaleLowerCase("es-AR");
  const filtered = properties.filter((p) =>
    (!params.operacion || p.operation.toLocaleLowerCase("es-AR") === params.operacion.toLocaleLowerCase("es-AR")) &&
    (!params.tipo || p.type.toLocaleLowerCase("es-AR") === params.tipo.toLocaleLowerCase("es-AR")) &&
    (!query || `${p.location} ${p.address}`.toLocaleLowerCase("es-AR").includes(query))
  );
  return <><Navbar/><main className="page-main"><section className="page-hero"><div className="container"><span className="eyebrow">NUESTRA CARTERA</span><h1>Propiedades para<br/><em>tu próximo proyecto.</em></h1><p>Explorá las oportunidades disponibles y encontrá la opción que mejor se adapte a vos.</p></div></section><section className="container catalog-section"><div className="catalog-toolbar"><div><span className="eyebrow">BUSCADOR INMOBILIARIO</span><h2>Encontrá tu propiedad</h2></div><span className="result-count">{filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}</span></div><PropertySearch compact/><div className="catalog-results">{filtered.length ? <div className="property-grid">{filtered.map(p=><PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><SearchX size={30}/><h3>No encontramos propiedades con esos filtros.</h3><p>Probá modificar la búsqueda o consultanos para que podamos ayudarte.</p><Link className="button button-dark" href="/propiedades">Ver todas las propiedades</Link></div>}</div><p className="catalog-disclaimer">La información y disponibilidad de las publicaciones debe confirmarse con Ruiz Bienes Raíces.</p></section></main><Footer/></>;
}
