import { Playfair_Display, Great_Vibes, Lato, Cinzel } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
});

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export const metadata = {
  title: "Undangan Pernikahan",
  description: "Undangan Pernikahan Spesial",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${cinzel.variable} ${greatVibes.variable} ${lato.variable} antialiased bg-[#FDFBF7] text-[#4A3B2A]`}
      >
        {children}
      </body>
    </html>
  );
}
