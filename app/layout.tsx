import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackgroundEffects from "@/components/BackgroundEffects";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "FRAME7 Audiovisual",
    template: "%s | FRAME7 Audiovisual",
  },
  description:
    "Produção de vídeos que conectam marcas, pessoas e resultados. Especialistas em captação aérea e cinematografia corporativa de alto padrão.",
  keywords: [
    "produção audiovisual",
    "vídeo corporativo",
    "captação aérea",
    "drone",
    "cinematografia",
    "FRAME7",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "FRAME7 Audiovisual",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body className="min-h-screen bg-background text-text-main font-sans antialiased">
        <BackgroundEffects />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
