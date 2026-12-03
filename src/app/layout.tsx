import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = getSiteUrl();
const siteDescription =
  "Portfolio of Jericho Christopher Guiang, a Quality Engineer at Cognizant with experience in test automation, API validation, and full-stack AI projects.";

export const metadata: Metadata = {
  title: "Jericho Christopher Guiang | Quality Engineer",
  description: siteDescription,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Jericho Christopher Guiang | Quality Engineer",
    description: siteDescription,
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary",
    title: "Jericho Christopher Guiang | Quality Engineer",
    description: siteDescription,
  },
  ...(siteUrl
    ? {
        alternates: {
          canonical: siteUrl,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-blue-700 focus:ring-2 focus:ring-blue-500 focus:rounded-md"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="page-width min-h-screen">
          {children}
        </main>
        <footer className="site-footer">
          <div className="page-width py-6 text-sm">
            <p>© {new Date().getFullYear()} Jericho Christopher Guiang</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
