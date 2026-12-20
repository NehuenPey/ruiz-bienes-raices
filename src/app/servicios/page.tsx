import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Handshake,
  ClipboardCheck,
  ChartNoAxesCombined,
  Building2,
  KeyRound,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
export const metadata: Metadata = {
  title: "Servicios | Ruiz Bienes Raíces",
  description:
    "Compra, venta, alquiler, tasaciones y asesoramiento inmobiliario en Rosario.",
};
const services = [
  {
    title: "Compra y venta",
    text: "Acompañamiento durante todo el proceso de compra o comercialización de una propiedad.",
    icon: Handshake,
  },
  {
    title: "Tasaciones",
    text: "Orientación profesional para conocer el valor de mercado y definir una estrategia.",
    icon: ClipboardCheck,
  },
  {
    title: "Alquileres",
    text: "Asesoramiento para propietarios e interesados en alquilar.",
    icon: KeyRound,
  },
  {
    title: "Inversiones y desarrollos",
    text: "Análisis de oportunidades inmobiliarias, terrenos y proyectos.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Emprendimientos y loteos",
    text: "Alternativas para quienes buscan desarrollar o invertir.",
    icon: Building2,
  },
];
export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">NUESTROS SERVICIOS</span>
            <h1>
              Experiencia para cada
              <br />
              <em>decisión inmobiliaria.</em>
            </h1>
            <p>
              Un servicio integral para acompañar tus proyectos y cuidar tu
              patrimonio.
            </p>
          </div>
        </section>
        <section className="container section">
          <div className="service-page-grid">
            {services.map(({ title, text, icon: Icon }, i) => (
              <article className="service-page-card" key={title}>
                <span>0{i + 1}</span>
                <Icon size={28} />
                <h2>{title}</h2>
                <p>{text}</p>
                <Link href="/contacto">
                  Consultar <ArrowUpRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>
        <section className="owner-cta">
          <div className="container owner-cta-inner">
            <div>
              <span className="eyebrow">¿TENÉS UNA PROPIEDAD?</span>
              <h2>
                Conversemos sobre
                <br />
                tu próximo paso.
              </h2>
            </div>
            <Link
              className="button button-dark"
              href="/contacto?motivo=tasacion"
            >
              Solicitar tasación <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
