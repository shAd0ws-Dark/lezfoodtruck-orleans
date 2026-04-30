import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Le Z | Burgers Braisé Orléans",
  description: "Le vrai burger braisé. Pas un fast-food. Une expérience. Commandez les meilleurs burgers braisés d'Orléans — livraison ou à emporter.",
  keywords: ["burger", "Orléans", "braisé", "livraison", "street food", "Le Z", "burger premium"],
  authors: [{ name: "Le Z Burgers Braisé" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔥</text></svg>",
  },
  openGraph: {
    title: "Le Z | Burgers Braisé Orléans",
    description: "Le vrai burger braisé. Pas un fast-food. Une expérience.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} antialiased bg-[#050505] text-[#F5F5F5] overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
