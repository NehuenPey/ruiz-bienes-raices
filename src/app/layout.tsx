
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruiz Bienes Raíces | Rosario y alrededores",
  description:
    "Encontrá propiedades, oportunidades de inversión y asesoramiento inmobiliario en Rosario, Funes, Roldán y alrededores.",
  applicationName: "Ruiz Bienes Raíces",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
