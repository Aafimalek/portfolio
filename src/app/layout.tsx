import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from '@vercel/analytics/next';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/data/site";

// One typeface for the whole site, the one the About text has always used.
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Aafi Malek",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Aafi Malek",
  keywords: [
    "Aafi Malek",
    "Aafi Khan Malek",
    "Aafikhan Malek",
    "AI Engineer",
    "ML Engineer",
    "AI/ML Engineer India",
    "LLM agents",
    "Multi-agent systems",
    "LangGraph",
    "Model Context Protocol",
    "RAG",
    "GraphRAG",
    "Voice AI",
    "FastAPI",
    "Reinforcement learning",
    "Gemma 3 270M",
    "Wordle reinforcement learning",
    "OpenEnv",
    "Unsloth",
    "Open source contributor",
    "Lean 4",
    "Formal verification",
    "aiXiv",
    "Zenodo preprints",
    "Erdős problems",
    "Euler's 36 officers",
    "Ahmedabad",
    "Gujarat",
    "India",
    "L.D. College Of Engineering",
    "Next.js",
    "Python",
  ],
  authors: [{ name: "Aafi Malek", url: SITE_URL }],
  creator: "Aafi Malek",
  publisher: "Aafi Malek",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Aafi Malek",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: "Aafi",
    lastName: "Malek",
    username: "Aafimalek",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Aafi Malek, AI & ML Engineer, above a painted Japanese lake landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-banner.jpg"],
    creator: "@aafimalek2032",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sora.variable} font-sans antialiased`}
      >
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}[data-mark]::before,[data-mark]::after{clip-path:none!important;--sweep:400deg!important}[data-mark="highlight"]{color:#2a1a02;-webkit-text-fill-color:#2a1a02}`}</style>
        </noscript>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
