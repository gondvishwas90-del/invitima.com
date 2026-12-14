import type { Metadata } from "next";
import {
  Cinzel_Decorative,
  Great_Vibes,
  Cormorant_Garamond,
  Inter,
} from "next/font/google";
import { Agentation } from "agentation";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-cinzel-decorative",
});

const greatVibes = Great_Vibes({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-great-vibes",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Rahul & Priya — The Royal Wedding",
  description:
    "Together with their families, Rahul & Priya request the honour of your presence to celebrate their wedding on 28 January 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${greatVibes.variable} ${cormorant.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#fbf7f0] text-[#3a2e38] font-sans selection:bg-[#d4a94b]/30 selection:text-[#8c2c4e]">
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
