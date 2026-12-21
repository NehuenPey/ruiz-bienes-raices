import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ruiz Bienes Raíces | Rosario y alrededores", template: "%s | Ruiz Bienes Raíces" },
  description: "Encontrá propiedades, oportunidades de inversión y asesoramiento inmobiliario en Rosario, Funes, Roldán y alrededores. Incrementando su patrimonio.",
  applicationName: "Ruiz Bienes Raíces",
  category: "real estate",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Ruiz Bienes Raíces",
    title: "Ruiz Bienes Raíces | Rosario y alrededores",
    description: "Propiedades, tasaciones y asesoramiento inmobiliario en Rosario y la región.",
  },
  twitter: { card: "summary_large_image", title: "Ruiz Bienes Raíces", description: "Propiedades y asesoramiento inmobiliario en Rosario y la región." },
};

export const viewport: Viewport = { themeColor: "#172b45", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero/hero-principal.webp"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
