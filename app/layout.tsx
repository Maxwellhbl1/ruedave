import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RuedaVe",
  description: "Alquiler de vehículos en Caracas, Venezuela",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
