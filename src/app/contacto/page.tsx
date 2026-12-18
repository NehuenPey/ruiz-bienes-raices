import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="inner-hero">
          <div className="container">
            <span className="section-label">CONTACTO</span>
            <h1>Tu próximo paso empieza con una charla.</h1>
            <p>Contanos qué estás buscando. Estamos para orientarte.</p>
          </div>
        </section>
        <section className="section contact-page-section">
          <div className="container contact-grid">
            <div>
              <span className="section-label">HABLEMOS</span>
              <h2 className="section-title">¿En qué podemos ayudarte?</h2>
              <p className="section-description">Comunicate directamente con Ruiz Bienes Raíces para consultar por propiedades, tasaciones o servicios inmobiliarios.</p>
              <a className="primary-button contact-whatsapp" href="https://wa.me/5493416214039" target="_blank" rel="noreferrer">Escribir por WhatsApp <ArrowUpRight size={17} /></a>
            </div>
            <div className="contact-details">
              <div><Phone size={21} /><span><small>Teléfono</small><a href="tel:+543416214039">341 621 4039</a></span></div>
              <div><MessageCircle size={21} /><span><small>WhatsApp</small><a href="https://wa.me/5493416214039" target="_blank" rel="noreferrer">Enviar mensaje</a></span></div>
              <div><MapPin size={21} /><span><small>Oficina</small><strong>San Lorenzo 1035, piso 6, oficina 5 · Rosario, Santa Fe</strong></span></div>
              <p className="listing-disclaimer">Las entrevistas presenciales se coordinan previamente por teléfono.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
