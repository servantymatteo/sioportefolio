import type { Metadata } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const sans = Geist({ subsets: ["latin"], variable: "--font-text" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata: Metadata = {
  title: "Matteo Servanty | Portfolio BTS SIO SISR — Infrastructures & Cybersécurité",
  description:
    "Portfolio IT BTS SIO Option SISR (Solutions d'Infrastructure, Systèmes et Réseaux) : Accueil, BTS SIO, À Propos, Entreprise, Certifications, TCS (E4), Projets d'Infrastructures & Procédures, et Veilles technologiques.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`h-full antialiased ${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
