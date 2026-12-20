import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Handshake, ShieldCheck, Target } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
export const metadata: Metadata = {
  title: "Nosotros | Ruiz Bienes Raíces",
  description:
    "Conocé Ruiz Bienes Raíces y nuestro trabajo en Rosario y la región.",
};
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">QUIÉNES SOMOS</span>
            <h1>
              Las decisiones importantes
              <br />
              <em>merecen confianza.</em>
            </h1>
            <p>Incrementando su patrimonio.</p>
          </div>
        </section>
        <section className="container section about-page-grid">
          <div className="about-visual-placeholder">
            <span>RUIZ BIENES RAÍCES</span>
            <strong>ESPACIO PARA FOTOGRAFÍA DEL EQUIPO</strong>
            <small>Rosario · Santa Fe</small>
          </div>
          <div className="about-copy">
            <span className="eyebrow">NUESTRA MIRADA</span>
            <h2>Un acompañamiento cercano, profesional y transparente.</h2>
            <p>
              En Ruiz Bienes Raíces entendemos que una operación inmobiliaria es
              mucho más que una propiedad: es una decisión personal, familiar o
              patrimonial.
            </p>
            <p>
              Trabajamos para brindar asesoramiento y acompañamiento durante
              todo el proceso, con conocimiento del mercado de Rosario y
              localidades de la región.
            </p>
            <p>
              La información institucional, trayectoria y matrícula profesional
              se presenta para que cada cliente pueda conocer con quién está
              trabajando.
            </p>
          </div>
        </section>
        <section className="category-band">
          <div className="container values-grid">
            <article>
              <Handshake />
              <h3>Compromiso</h3>
              <p>Atención personalizada en cada etapa.</p>
            </article>
            <article>
              <ShieldCheck />
              <h3>Confianza</h3>
              <p>Información clara para tomar decisiones.</p>
            </article>
            <article>
              <Target />
              <h3>Conocimiento</h3>
              <p>Mirada local sobre el mercado inmobiliario.</p>
            </article>
          </div>
        </section>
        <section className="owner-cta">
          <div className="container owner-cta-inner">
            <div>
              <span className="eyebrow">HABLEMOS</span>
              <h2>
                Tu próximo proyecto
                <br />
                puede empezar hoy.
              </h2>
            </div>
            <Link className="button button-dark" href="/contacto">
              Contactar <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
