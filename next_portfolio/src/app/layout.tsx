import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://shashank17singh.github.io"),
  title: "Shashank Singh | Applied AI & Software Engineering",
  description: "Final-year B.Tech CSE (AI) student at the University of Lucknow. Explore applied AI, backend and real-time software projects.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Shashank Singh | Applied AI & Software Engineering",
    description: "Applied AI, backend engineering and real-time software projects. Explore demos and source code.",
    url: "https://shashank17singh.github.io",
    siteName: "Shashank Singh Portfolio",
    images: [
      {
        url: "/work/truthlens.png",
        width: 2880,
        height: 1800,
        alt: "TruthLens multimodal AI forensics dashboard",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shashank Singh | Applied AI & Software Engineering",
    description: "Applied AI, backend engineering and real-time software projects. Explore demos and source code.",
    images: ["/work/truthlens.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

// Runs before paint so a saved choice never flashes the other theme.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" href="/fonts/epilogue-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/epilogue-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to content</a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
