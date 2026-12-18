import Link from "next/link";
import { ArrowRight, Home, ClipboardCheck, FileSearch, Handshake } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const services = [
  { title: "Compra de propiedades", description: "Búsqueda, selección, evaluación y acompañamiento durante la negociación.", icon: Home },
  { title: "Venta de inmuebles", description: "Estrategia de comercialización y alternativas de servicio según tus objetivos.", icon: Handshake },
  { title: "Tasaciones", description: "Análisis del inmueble y del mercado para estimar un valor de referencia fundamentado.", icon: ClipboardCheck },
  { title: "Asesoramiento y títulos", description: "Orientación y revisión de documentación para avanzar con mayor seguridad.", icon: FileSearch },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <div className="container">
            <span className="section-label">QUÉ HACEMOS</span>
            <h1>Soluciones para cada etapa inmobiliaria.</h1>
            <p>Asesoramiento profesional para comprar, vender y tomar decisiones con información.</p>
          </div>
        </section>
        <section className="section services-section">
          <div className="container">
            <div className="services-grid">
              {services.map(({ title, description, icon: Icon }) => (
                <article className="service-card" key={title}>
                  <div className="service-icon"><Icon size={25} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link href="/contacto">Consultar <ArrowRight size={16} /></Link>
                </article>
              ))}
            </div>
            <p className="listing-disclaimer">El alcance, modalidad y honorarios de cada servicio se conversan previamente con la inmobiliaria.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
