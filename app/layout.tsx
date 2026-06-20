import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: 'Frobels Residential High School | CBSE School Kamareddy',
  description: 'Top CBSE Residential School in Kamareddy, Telangana. Founded 2002. Admissions open Nursery to Class X. 190+ faculty. Call +91 9490023289',
  openGraph: {
    title: 'Frobels Residential High School | CBSE School Kamareddy',
    description: 'Top CBSE Residential School in Kamareddy, Telangana. Founded 2002. Admissions open Nursery to Class X. 190+ faculty. Call +91 9490023289',
    images: ['https://www.frobelsschool.com/admin/imgs/BANNER.jpg']
  }
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "School",
  "name": "Frobels Residential High School",
  "address": { 
    "@type": "PostalAddress",
    "streetAddress": "K.P. Raja Reddy Estate, Vadloor Road", 
    "addressLocality": "Kamareddy", 
    "addressRegion": "Telangana" 
  },
  "telephone": "+91-9490023289",
  "foundingDate": "2002",
  "url": "https://www.frobelsschool.com"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
