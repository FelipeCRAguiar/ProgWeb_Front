
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/contexts/AuthContext";
import Footer from "@/components/Footer";
import { fetchFooterInfoFromApi } from "@/services/FooterService";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Amigos do bem",
  description:
    "Site para adoções, visitas, doações e gestão do abrigo Amigos do bem.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const footerInfo = await fetchFooterInfoFromApi();

  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-background font-sans text-text antialiased">
        <AuthProvider>
          <Navbar />
          {children}
          <Footer info={footerInfo} />
        </AuthProvider>
      </body>
    </html>
  );
}
