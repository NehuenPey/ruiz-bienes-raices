import Link from "next/link";
import { ArrowRight, ShieldCheck, Handshake, MapPin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <div className="container">
            <span className="section-label">QUIÉNES SOMOS</span>
            <h1>Relaciones de confianza, decisiones seguras.</h1>
            <p>Un acompañamiento inmobiliario cercano, profesional y comprometido con cada operación.</p>
          </div>
        </section>
        <section className="section about-page-section">
          <div className="container about-page-grid">
            <div>
              <span className="section-label">RUIZ BIENES RAÍCES</span>
              <h2 className="section-title">Conocemos el valor de cada decisión.</h2>
              <p>Ruiz Bienes Raíces es una inmobiliaria de Rosario que acompaña a personas, familias e inversores en operaciones de compra, venta y tasación.</p>
              <p>La firma está a cargo de Leonardo Sebastián Ruiz, Corredor Inmobiliario matriculado en la provincia de Santa Fe (Matrícula 0965).</p>
              <Link href="/contacto" className="primary-button">Hablemos de tu proyecto <ArrowRight size={17} /></Link>
            </div>
            <div className="about-values">
              <article><ShieldCheck size={25} /><h3>Respaldo profesional</h3><p>Asesoramiento con criterio y responsabilidad durante cada etapa.</p></article>
              <article><Handshake size={25} /><h3>Trato cercano</h3><p>Atención directa y acompañamiento adaptado a cada necesidad.</p></article>
              <article><MapPin size={25} /><h3>Conocimiento regional</h3><p>Rosario y localidades de la región.</p></article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
