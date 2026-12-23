import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Box, Flex } from "@chakra-ui/react";
import AnalyticsScripts from "@/components/AnalyticsScripts";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://expoinox.com.br"),
  title: {
    default: "Expo Inox 2027 | Uma grande feira de negócios no Vale do Aço",
    template: "%s | Expo Inox 2027",
  },
  description:
    "Participe da Expo Inox 2027. De 19 a 21 de agosto na Praça 1º de Maio, Timóteo - MG. Uma grande feira de negócios no Vale do Aço, com expositores, agenda de negócios, entrada gratuita e shows nacionais.",
  keywords: [
    "Expo Inox",
    "Expo Inox 2027",
    "feira de negócios",
    "Timóteo",
    "Vale do Aço",
    "indústria",
    "comércio",
    "serviços",
    "eventos corporativos",
  ],
  icons: {
    icon: [
      { rel: "icon", url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { rel: "shortcut icon", url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Expo Inox 2027",
    title: "Expo Inox 2027 | Uma grande feira de negócios no Vale do Aço",
    description:
      "Expo Inox 2027, de 19 a 21 de agosto na Praça 1º de Maio em Timóteo - MG. Encontre expositores, agenda de negócios, entrada gratuita e shows nacionais em um único evento.",
    images: [
      {
        url: "/feirastands.png",
        width: 1600,
        height: 900,
        alt: "Vista geral dos stands da Expo Inox 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expo Inox 2027 | Uma grande feira de negócios no Vale do Aço",
    description:
      "Participe da Expo Inox 2027, uma grande feira de negócios no Vale do Aço.",
    images: ["/feirastands.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  // Espaço reservado para códigos de verificação (Google, Meta, etc.)
  // verification: {
  //   google: "GOOGLE_SITE_VERIFICATION_CODE",
  //   other: { "facebook-domain-verification": "META_VERIFICATION_CODE" },
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Providers>
          <Flex direction="column" minH="100vh">
            <Header />
            <Box flex="1">{children}</Box>
            <Footer />
          </Flex>
        </Providers>
        {/* Scripts de analytics e pixels (Google Analytics, Meta Pixel, etc.) */}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
