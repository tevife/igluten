import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Glúten Zero Safe - Segurança para Celíacos no Delivery",
    template: "%s | Glúten Zero Safe",
  },
  description:
    "Descubra restaurantes seguros para celíacos no iFood. Analisamos cardápios, reviews e usamos IA para calcular o nível de segurança.",
  keywords: [
    "celíaco",
    "glúten",
    "sem glúten",
    "doença celíaca",
    "restaurante seguro",
    "iFood",
    "delivery",
    "contaminação cruzada",
  ],
  authors: [{ name: "Glúten Zero Safe" }],
  creator: "Glúten Zero Safe",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Glúten Zero Safe",
    title: "Glúten Zero Safe - Segurança para Celíacos no Delivery",
    description:
      "Descubra restaurantes seguros para celíacos no iFood. Analisamos cardápios, reviews e usamos IA para calcular o nível de segurança.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glúten Zero Safe",
    description: "Segurança para celíacos no delivery",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
