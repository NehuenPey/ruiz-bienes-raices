import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Building2, House, MapPin, Trees,
  Handshake, ClipboardCheck, ChartNoAxesCombined, ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/properties/PropertyCard";
import PropertySearch from "@/components/properties/PropertySearch";
import { properties } from "@/data/properties";

const categories = [
  { title: "Casas", detail: "Espacios para vivir a tu manera.", icon: House, type: "Casa" },
  { title: "Departamentos", detail: "Tu próximo lugar en la ciudad.", icon: Building2, type: "Departamento" },
  { title: "Terrenos", detail: "El punto de partida de un proyecto.", icon: Trees, type: "Terreno" },
  { title: "Locales y oficinas", detail: "Oportunidades para crecer.", icon: ChartNoAxesCombined, type: "Local" },
];

const services = [
  { title: "Compra y venta", description: "Te acompañamos en cada etapa de la operación, con asesoramiento claro y atención personalizada.", icon: Handshake },
  { title: "Tasaciones", description: "Conocé el valor de tu propiedad con una mirada profesional del mercado.", icon: ClipboardCheck },
  { title: "Inversiones y desarrollos", description: "Analizamos oportunidades para ayudarte a tomar decisiones patrimoniales.", icon: ChartNoAxesCombined },
];

export default function Home() {
  const featured = properties.filter((property) => property.featured && property.status !== "vendida").slice(0, 6);

  return <>
    <Navbar />
    <main>
      <section className="hero-home">
        <div className="hero-photo-placeholder" aria-label="Espacio reservado para fotografía principal">
          <div className="hero-photo-grain" />
          <div className="hero-photo-caption"><span>ROSARIO · SANTA FE</span><span>ESPACIO PARA FOTOGRAFÍA PRINCIPAL</span></div>
        </div>
        <div className="container hero-copy">
          <span className="eyebrow"><i /> INMOBILIARIA · ROSARIO Y REGIÓN</span>
          <h1>Tu próximo paso.<br /><em>Un buen lugar para empezar.</em></h1>
          <p>Incrementando su patrimonio. Te acompañamos a encontrar, vender o invertir con confianza.</p>
          <div className="hero-actions">
            <Link className="button button-light" href="/propiedades">Explorar propiedades <ArrowRight size={17}/></Link>
            <Link className="button button-outline-light" href="/contacto?motivo=tasacion">Quiero ofrecer mi propiedad</Link>
          </div>
        </div>
        <div className="hero-index"><span>01</span><span className="hero-index-line"/><span>RUIZ BIENES RAÍCES</span></div>
      </section>

      <section className="search-wrap container" aria-label="Buscador de propiedades">
        <div className="search-intro"><span className="eyebrow">ENCONTRÁ TU LUGAR</span><h2>¿Qué estás buscando?</h2></div>
        <PropertySearch />
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><span className="eyebrow">OPORTUNIDADES SELECCIONADAS</span><h2>Propiedades destacadas<span className="heading-period">.</span></h2><p>Una selección para dar el próximo paso.</p></div>
          <Link className="arrow-link" href="/propiedades">Ver todas las propiedades <ArrowUpRight size={18}/></Link>
        </div>
        {featured.length ? <div className="property-grid">{featured.map((property) => <PropertyCard key={property.id} property={property}/>)}</div> : <div className="empty-state">Estamos preparando nuevas publicaciones. <Link href="/contacto">Consultanos</Link>.</div>}
      </section>

      <section className="category-band">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">EXPLORÁ POR TIPO</span><h2>Encontrá lo que necesitás<span className="heading-period">.</span></h2></div><p>Distintas posibilidades, un mismo acompañamiento.</p></div>
          <div className="category-grid">{categories.map(({title,detail,icon:Icon,type}, index) => <Link className="category-tile" href={`/propiedades?tipo=${encodeURIComponent(type)}`} key={title}><span className="category-count">0{index+1}</span><Icon size={27} strokeWidth={1.45}/><strong>{title}</strong><span>{detail}</span><ArrowUpRight className="category-arrow" size={19}/></Link>)}</div>
        </div>
      </section>

      <section className="section container about-home">
        <div className="about-visual-placeholder"><span>RUIZ BIENES RAÍCES</span><strong>ESPACIO PARA FOTOGRAFÍA INSTITUCIONAL</strong><small>Rosario · Santa Fe</small></div>
        <div className="about-copy"><span className="eyebrow">CONOCÉ RUIZ</span><h2>Las decisiones importantes merecen buenos aliados<span className="heading-period">.</span></h2><p>Entendemos que detrás de cada operación inmobiliaria hay un proyecto, una inversión y una historia. Por eso trabajamos con atención personalizada, compromiso y conocimiento del mercado.</p><p>Somos una inmobiliaria con foco en Rosario y localidades de la región, con servicios de compraventa, tasaciones y asesoramiento.</p><Link className="text-link" href="/nosotros">Conocé más sobre nosotros <ArrowRight size={17}/></Link></div>
      </section>

      <section className="services-band"><div className="container"><div className="section-heading"><div><span className="eyebrow eyebrow-light">QUÉ HACEMOS</span><h2>Un equipo para acompañar<br/>cada decisión.</h2></div><Link className="arrow-link arrow-link-light" href="/servicios">Todos los servicios <ArrowUpRight size={18}/></Link></div><div className="service-grid">{services.map(({title,description,icon:Icon},i)=><article className="service-item" key={title}><span>0{i+1}</span><Icon size={25} strokeWidth={1.4}/><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

      <section className="owner-cta"><div className="container owner-cta-inner"><div><span className="eyebrow">¿TENÉS UNA PROPIEDAD?</span><h2>Tu propiedad merece<br/>una estrategia a su medida.</h2><p>Hablemos sobre una tasación, venta o alquiler.</p></div><Link className="button button-dark" href="/contacto?motivo=tasacion">Solicitar una tasación <ArrowUpRight size={18}/></Link></div></section>
      <section className="trust-strip"><div className="container trust-items"><div><ShieldCheck size={21}/><span>Atención personalizada</span></div><div><MapPin size={21}/><span>Rosario y alrededores</span></div><div><Handshake size={21}/><span>Acompañamiento profesional</span></div></div></section>
    </main>
    <Footer/>
  </>;
}
