import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Le Z | Burgers Braisé Orléans",
  icons: {
    icon: "/images/logo-lez.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#050505' }}>
        {children}
      </body>
    </html>
  );
}
