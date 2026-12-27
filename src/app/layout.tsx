import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { getSettings, getCertifications } from "@/lib/content";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import PageViewTracker from "@/components/PageViewTracker";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.sineng-juvenal.me";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = getSettings();
    const title = settings.siteTitle;
    const description = settings.siteDescription;

    return {
      title: {
        default: title,
        template: `%s | ${title}`,
      },
      description,
      icons: {
        icon: [
          { url: "/favicon.ico", sizes: "48x48" },
          { url: "/icon.svg", type: "image/svg+xml" },
          { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [
          { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
        ],
      },
      keywords: [
        "Juvenal",
        "SINENG KENGNI",
        "SKJUV",
        "Juvenal SINENG KENGNI",
        "Systems Architect",
        "Cybersecurity",
        "Cybersécurité",
        "Rust",
        "Next.js",
        "Django",
        "TypeScript",
        "Model Context Protocol",
        "Modulis",
        "Papyrus",
        "Yaoundé",
        "Cameroun",
      ],
      authors: [{ name: "SINENG KENGNI Juvenal", url: SITE_URL }],
      creator: "SINENG KENGNI Juvenal",
      publisher: "SINENG KENGNI Juvenal",
      metadataBase: new URL(SITE_URL),
      alternates: {
        canonical: "/",
      },
      openGraph: {
        type: "website",
        locale: "fr_FR",
        url: SITE_URL,
        title,
        description,
        siteName: title,
        images: [
          {
            url: "/og-image.png",
            width: 1200,
            height: 630,
            alt: `Portfolio de ${settings.heroTitle}`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["/og-image.png"],
        creator: "@SKJUV",
      },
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
    };
  } catch {
    return {
      title: "SINENG KENGNI Juvenal — Systems & Security Architect",
      description:
        "Portfolio de SINENG KENGNI Juvenal (SKJUV) — Architecte Logiciel, Systèmes Rust/Django/Next.js & Sécurité Applicative.",
    };
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const certifications = getCertifications();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "SINENG KENGNI Juvenal",
    alternateName: ["Juvenal SINENG KENGNI", "SKJUV", "Juvenal Sineng"],
    url: SITE_URL,
    jobTitle: "Systems & Security-First Software Architect",
    description:
      "Conception de systèmes distribués, plateformes SaaS, moteurs Rust, agents IA locaux (MCP) et architectures applicatives sécurisées par conception.",
    sameAs: [
      "https://github.com/SKJUV",
      "https://www.linkedin.com/in/juvenal-sineng-kengni",
      "https://www.credly.com/users/juvenal-sineng",
    ],
    knowsAbout: [
      "Application Security",
      "Cybersecurity",
      "Rust Systems Programming",
      "Next.js & TypeScript",
      "Python & Django",
      "Model Context Protocol (MCP)",
      "Distributed Systems",
      "Mobile Money FinTech",
      "Docker & Linux Hardening",
      "OWASP Top 10",
    ],
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      credentialCategory: "Certificate",
      recognizedBy: {
        "@type": "Organization",
        name: cert.platform,
      },
      ...(cert.verificationUrl ? { url: cert.verificationUrl } : {}),
    })),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SINENG KENGNI Juvenal — Portfolio",
    url: SITE_URL,
    description:
      "Portfolio technique de SINENG KENGNI Juvenal (SKJUV) — Systems & Security-First Software Architect",
    author: {
      "@type": "Person",
      name: "SINENG KENGNI Juvenal",
    },
  };

  return (
    <html
      lang="fr"
      className="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <PageViewTracker />
      </body>
    </html>
  );
}
