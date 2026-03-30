import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BottomNav } from "@/components/layout/BottomNav";

export const metadata: Metadata = {
  title: "Nevera Fácil — ¿Qué puedes comer hoy?",
  description:
    "Marca lo que tienes en tu nevera y te decimos qué puedes cocinar. Recetas rápidas, baratas y saludables.",
  keywords: ["recetas", "nevera", "cocina fácil", "Colombia", "ingredientes"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#FAFAF8" />
      </head>
      <body className="antialiased">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
