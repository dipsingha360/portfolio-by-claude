import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/v2/SiteFooter";
import { SiteNav } from "@/components/v2/SiteNav";
import { ContactProvider } from "@/components/ContactModal";
import { Reveal } from "@/components/v2/Reveal";
import { site } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Runs before the first paint so the saved theme applies
// without a flash. Dark is the default.
const preferences = `try{var d=document.documentElement;var t=localStorage.getItem("theme");d.dataset.theme=t==="light"?"light":"dark";}catch(e){}`;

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

// Tells search engines who the site belongs to.
function structuredData() {
  const url = getSiteUrl().toString();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name: site.name,
        jobTitle: "Lead Product Designer",
        worksFor: { "@type": "Organization", name: "LiiLab" },
        url,
        sameAs: site.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: site.name,
        url,
        publisher: { "@id": `${url}#person` },
      },
    ],
  };
}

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
          }}
        />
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
        <Reveal />
      </body>
    </html>
  );
}
