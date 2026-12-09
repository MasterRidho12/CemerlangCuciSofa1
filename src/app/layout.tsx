import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/data/business";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title:
    "Dimooy Sablon — Jasa Konveksi & Sablon Kaos Murah Berkualitas di Bekasi",
  description:
    "Jasa konveksi dan sablon kaos custom, seragam PDH/kerja, jaket varsity, hoodie, seragam senam & jersey di Tambun Selatan, Bekasi. Rating 5,0 dari 42 ulasan Google Maps.",
  keywords: [
    "konveksi sablon bekasi",
    "sablon kaos tambun selatan",
    "Dimooy Sablon",
    "bikin PDH bekasi",
    "konveksi seragam bekasi murah",
    "jaket varsity custom bekasi",
    "seragam senam bekasi",
  ],
  openGraph: {
    title: "Dimooy Sablon — Konveksi & Sablon Kaos Berkualitas di Bekasi",
    description:
      "Rating 5,0 (42 ulasan Google Maps). Melayani sablon kaos komunitas, seragam PDH, jaket varsity, hoodie & jersey langsung dari workshop Tambun Selatan, Bekasi.",
    type: "website",
    locale: "id_ID",
    siteName: BUSINESS.brandName,
    images: [
      {
        url: "/images/hero-sablon.jpg",
        width: 1376,
        height: 768,
        alt: "Workshop sablon kaos custom Dimooy Sablon Tambun Selatan Bekasi",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.fullName,
  alternateName: BUSINESS.brandName,
  description:
    "Jasa konveksi dan sablon kaos custom, seragam PDH, jaket varsity, hoodie, seragam senam, dan jersey di Tambun Selatan, Bekasi.",
  telephone: "+6285770090104",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Kp. Bulu No.70, Setiamekar",
    addressLocality: "Tambun Selatan",
    addressRegion: "Jawa Barat",
    postalCode: "17510",
    addressCountry: "ID",
  },
  areaServed: ["Bekasi", "Tambun Selatan", "Jabodetabek", "Indonesia"],
  hasMap: BUSINESS.mapsUrl,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "42",
    bestRating: "5",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${bricolage.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF8F3] text-[#101114] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
