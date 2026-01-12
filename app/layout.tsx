import { Outfit } from "next/font/google"; 
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  title: "Pokedex",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${outfit.className} bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}