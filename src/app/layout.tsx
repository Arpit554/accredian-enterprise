import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Accredian Enterprise | Executive Upskilling & Corporate Training Solutions",
  description: "Transform your workforce with Accredian Enterprise. Specialized corporate training and executive programs in Data Science, AI, Leadership, and Digital Transformation co-designed with IIT, IIM & XLRI alumni faculty.",
  keywords: [
    "Accredian Enterprise",
    "Corporate Training",
    "Executive Education",
    "Data Science Upskilling",
    "AI Leadership Training",
    "Digital Transformation",
    "IIT IIM Mentorship",
    "L&D Solutions"
  ],
  authors: [{ name: "Accredian Enterprise Team" }],
  openGraph: {
    title: "Accredian Enterprise | Upskill Your Workforce",
    description: "Industry-leading corporate education programs in Data Science, AI, and Leadership.",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
    images: [
      {
        url: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-v3.svg",
        width: 1200,
        height: 630,
        alt: "Accredian Enterprise Solutions"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise | Executive Upskilling",
    description: "Tailored corporate education programs for enterprise teams."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen antialiased bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
