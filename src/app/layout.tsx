import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

const title =
  "Restaurante Santo Antônio | Frango com Polenta em Batistini, São Bernardo do Campo";
const description =
  "Frango a passarinho, polenta crocante e massas caseiras em Batistini, São Bernardo do Campo. Peça delivery ou reserve pelo WhatsApp (11) 96579-1066.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/assets/comida_1.webp",
        width: 680,
        height: 465,
        alt: "Parmegiana com queijo derretido do Restaurante Santo Antônio",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
