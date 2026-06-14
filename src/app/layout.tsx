import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteName = "ReciclaRecife - Descarte Inteligente";
const siteDescription =
  "Descubra como e onde descartar seus resíduos corretamente em Recife. Contribua para um futuro mais sustentável.";

export const metadata: Metadata = {
  metadataBase: new URL("https://reciclarecife.vercel.app"),
  title: siteName,
  description: siteDescription,
  openGraph: {
    title: siteName,
    description: siteDescription,
    siteName: "ReciclaRecife",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
