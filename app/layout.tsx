import type { Metadata, Viewport } from "next";
import { Barlow, Inter_Tight } from "next/font/google";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/reveal";
import { site } from "@/lib/site";
import "./globals.css";

const display = Inter_Tight({ subsets: ["latin"], weight: ["800"], variable: "--font-inter-tight" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: "/", siteName: site.name, title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0E0E0E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <MotionProvider>{children}</MotionProvider>
        <noscript><style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style></noscript>
        <Toaster theme="dark" position="bottom-center" toastOptions={{ style: { background: "#171717", border: "1px solid #242424", color: "#fff" } }} />
      </body>
    </html>
  );
}
