import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "SankalpEd Career Counselling | Find Your Path",
  description: "Discover the best academic and career paths for Class 10 and Class 12 students in India through research-backed assessment tests.",
  keywords: ["career counselling", "class 10", "class 12", "students", "India", "RIASEC", "aptitude", "personality test"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "SankalpEd Career Counselling",
              "description": "Research-backed career and academic guidance for Class 10 and 12 students in India.",
              "url": "https://sankalped.example.com"
            })
          }}
        />
      </head>
      <body className={inter.className}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {children}
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
