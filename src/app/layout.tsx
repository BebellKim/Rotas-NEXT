import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "rotas",
  description: "Criando um projeto com rotas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
