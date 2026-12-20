import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
export const metadata: Metadata = {
  title: "Contacto | Ruiz Bienes Raíces",
  description:
    "Contactate con Ruiz Bienes Raíces para consultas, tasaciones y propiedades.",
};
const message = encodeURIComponent(
  "Hola, Ruiz Bienes Raíces. Quisiera recibir información sobre sus servicios inmobiliarios.",
);
export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">CONTACTO</span>
            <h1>
              Hablemos de tu
              <br />
              <em>próximo proyecto.</em>
            </h1>
            <p>Contanos qué necesitás. Estamos para orientarte.</p>
          </div>
        </section>
        <section className="container contact-layout section">
          <div className="contact-details">
            <span className="eyebrow">CANALES DE ATENCIÓN</span>
            <h2>Estamos cerca para ayudarte.</h2>
            <p>
              Elegí el canal que te resulte más cómodo para comunicarte con Ruiz
              Bienes Raíces.
            </p>
            <a
              href="https://wa.me/5493416214039"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              <span>
                <small>WHATSAPP</small>
                <strong>+54 9 341 621-4039</strong>
              </span>
              <ArrowUpRight />
            </a>
            <a href="tel:+543416214039">
              <Phone />
              <span>
                <small>TELÉFONO</small>
                <strong>341 621-4039</strong>
              </span>
              <ArrowUpRight />
            </a>
            <a href="mailto:inmobiliaria@ruizbienesraices.com.ar">
              <Mail />
              <span>
                <small>CORREO ELECTRÓNICO</small>
                <strong>inmobiliaria@ruizbienesraices.com.ar</strong>
              </span>
              <ArrowUpRight />
            </a>
            <div className="contact-note">
              <MapPin size={18} />
              <span>
                Rosario, Santa Fe y localidades de la región.
                <br />
                <small>
                  La dirección de atención presencial se confirmará antes de
                  publicar.
                </small>
              </span>
            </div>
          </div>
          <div className="contact-message">
            <span className="eyebrow">ATENCIÓN DIRECTA</span>
            <h2>¿Preferís escribirnos?</h2>
            <p>
              Podés iniciar una conversación por WhatsApp para consultar por
              propiedades, tasaciones, ventas o alquileres.
            </p>
            <a
              className="button button-dark button-full"
              href={`https://wa.me/5493416214039?text=${message}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Iniciar consulta por WhatsApp
            </a>
            <p className="privacy-note">
              Al continuar, se abrirá WhatsApp. No almacenamos datos en este
              sitio mediante un formulario.
            </p>
            <Link className="text-link" href="/propiedades">
              Ver propiedades disponibles <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
