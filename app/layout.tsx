import type { Metadata } from "next";
import { Poppins, Macondo, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header from "../components/Header/Header";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const macondo = Macondo({
  variable: "--font-macondo",
  subsets: ["latin"],
  weight: ["400"],
});
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-script",
});
export const metadata: Metadata = {
  title: "Yummy Hub",
  description: "Yummy Hub is a platform for finding and sharing recipes",
  keywords: ["recipes", "cooking", "food", "recipe sharing", "food blog"],
  authors: [{ name: "Yummy Hub", url: "https://yummyhub.com" }],
  creator: "Tarek Saad",
  publisher: "Tekoo Dev",
  openGraph: {
    title: "Yummy Hub",
    description: "Yummy Hub is a platform for finding and sharing recipes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${macondo.variable} ${dancingScript.variable}`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
