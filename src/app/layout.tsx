import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DP Zamora",
  description: "Comercio inteligente regional para productos importados bajo demanda en Zamora, Michoacán.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full bg-stone-50 text-stone-950">{children}</body>
    </html>
  );
}
