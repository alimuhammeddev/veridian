import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Veridian — Environmental Consultancy & Sustainability Strategy",
    template: "%s — Veridian",
  },
  description: site.description,
  applicationName: "Veridian",
  keywords: [
    "environmental consultancy",
    "sustainability strategy",
    "environmental impact assessment",
    "climate risk",
    "ESG consulting",
    "environmental compliance",
    "renewable energy advisory",
  ],
  openGraph: {
    type: "website",
    siteName: "Veridian",
    locale: "en_GB",
    url: "/",
    title: "Veridian — Environmental Consultancy & Sustainability Strategy",
    description: site.description,
    images: [{ url: site.ogImage, width: 2400, height: 1600, alt: "Mist rolling over a forested valley" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veridian — Environmental Consultancy",
    description: site.description,
    images: [site.ogImage],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#102820",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" id="top" className={`${newsreader.variable} ${manrope.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-100 rounded-full bg-ivory px-5 py-3 text-sm font-semibold text-evergreen focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
