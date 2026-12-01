import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/v2/SiteFooter";
import { SiteNav } from "@/components/v2/SiteNav";
import { ContactProvider } from "@/components/ContactModal";
import { getSiteUrl } from "@/lib/site-url";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Runs before the first paint so the saved theme and motion choice apply
// without a flash. Dark is the default.
const preferences = `try{var d=document.documentElement;var t=localStorage.getItem("theme");d.dataset.theme=t==="light"?"light":"dark";var m=localStorage.getItem("motion");d.dataset.motion=m==="paused"?"paused":"running";}catch(e){}`;

const description =
  "Product designer based in Bangladesh, working worldwide. I turn messy problems into simple and user friendly products.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Dip Singha — Product Designer",
    template: "%s | Dip Singha",
  },
  description,
  applicationName: "Dip Singha",
  // Each page points to its own address unless it sets something else.
  alternates: { canonical: "./" },
  // The share image comes from src/app/opengraph-image.tsx. Pages set only a
  // title and description, so this block applies everywhere.
  openGraph: {
    type: "website",
    siteName: "Dip Singha",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${interTight.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferences }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="text-label sr-only rounded-control bg-action-primary px-4 py-3 text-text-inverse focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <ContactProvider>
          <SiteNav />
          <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
            {children}
          </main>
          <SiteFooter />
        </ContactProvider>
      </body>
    </html>
  );
}
