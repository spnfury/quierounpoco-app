import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "QuieroUnPoco — Radar de Chollos Inteligente",
  description:
    "Tu asistente de precios que busca en Amazon, AliExpress y más. Recibe alertas cuando el precio de tu producto soñado baja. Ahorra tiempo y dinero.",
  keywords: [
    "chollos",
    "ofertas",
    "precios",
    "alertas",
    "amazon",
    "aliexpress",
    "comparador de precios",
  ],
  openGraph: {
    title: "QuieroUnPoco — Radar de Chollos Inteligente",
    description:
      "Busca en múltiples tiendas, configura alertas y encuentra los mejores precios automáticamente.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body>
        {/* Animated background blobs */}
        <div className="bg-blob bg-blob--purple" aria-hidden="true" />
        <div className="bg-blob bg-blob--blue" aria-hidden="true" />
        <div className="bg-blob bg-blob--cyan" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
