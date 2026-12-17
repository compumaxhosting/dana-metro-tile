import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import Script from "next/script";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import GoogleAnalyticsButtonTracker from "@/components/GoogleAnalyticsButtonTracker";
import "./globals.css";

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.metrogroupconstruction.com"),
  
  title: {
    default: "Metro Group Construction | Tile, Stone & Masonry in Wayne, NJ",
    template: "%s | Metro Group Construction Tiles & Stones NJ", 
  },
  
  description: "Metro Group Construction provides professional tile installation, stonework and masonry services in Wayne, NJ and surrounding Northern New Jersey counties. Contact us to discuss your project.",
  
  keywords: [
    "tile contractor Wayne NJ",
    "tile installation Wayne NJ",
    "stone contractor Wayne NJ",
    "masonry services Wayne NJ",
    "tile and stone contractor near me",
    "tile installation near me",
    "stone installation near me",
    "masonry contractor near me",
    "best tile contractor in Wayne NJ",
    "who installs tile in Wayne NJ",
    "who installs stone in Wayne NJ",
    "tile contractor Passaic County NJ",
    "tile contractor Bergen County NJ",
    "tile contractor Morris County NJ",
    "tile contractor Essex County NJ",
    "stone contractor Passaic County NJ",
    "stone contractor Bergen County NJ",
    "stone contractor Morris County NJ",
    "stone contractor Essex County NJ",
    "masonry contractor Passaic County NJ",
    "masonry contractor Bergen County NJ",
    "masonry contractor Morris County NJ",
    "masonry contractor Essex County NJ",
    "residential tile installation NJ",
    "commercial tile installation NJ",
    "residential stone installation NJ",
    "commercial stone installation NJ",
    "professional tile and stone installation NJ"
  ],
  
  authors: [{ name: "Metro Group Construction Tiles & Stones NJ" }],
  
  referrer: "strict-origin-when-cross-origin",
  
  robots: {
    index: true,
    follow: true,
  },
  
  alternates: {
    canonical: "/",
  },
  
  icons: {
    icon: "/images/favicon.ico",
  },

  openGraph: {
    type: "website",
    title: "Tile, Stone & Masonry Contractors in Wayne, NJ | Metro Group Construction Tiles & Stones NJ",
    description: "Expert tile, stone and masonry services in Wayne, NJ with quality craftsmanship and professional installation for residential and commercial projects.",
    url: "https://www.metrogroupconstruction.com/",
    siteName: "Metro Group Construction Tiles & Stones NJ",
    images: [
      {
        url: "https://www.metrogroupconstruction.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tile, stone and masonry services in Wayne, New Jersey",
      }
    ],
    locale: "en_US",
  },
  
  twitter: {
    card: "summary_large_image",
    title: "Tile, Stone & Masonry Contractors in Wayne, NJ | Metro Group Construction Tiles & Stones NJ",
    description: "Expert tile, stone and masonry services in Wayne, NJ with quality craftsmanship and professional installation.",
    images: ["https://www.metrogroupconstruction.com/images/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": [
        "LocalBusiness",
        "HomeAndConstructionBusiness"
      ],
      "@id": "https://www.metrogroupconstruction.com/#business",
      "name": "Metro Group Construction Tiles & Stones NJ",
      "url": "https://www.metrogroupconstruction.com/",
      "description": "Expert tile, stone and masonry services in Wayne, NJ, Passaic County, Bergen County, Morris County and Essex County. Quality craftsmanship and professional installation for residential and commercial projects.",
      "image": "https://www.metrogroupconstruction.com/images/og-image.jpg",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.metrogroupconstruction.com/logo.png"
      },
      "telephone": "+1-551-206-7097",
      "priceRange": "$$",
      "areaServed": [
        {
          "@type": "City",
          "name": "Wayne",
          "containedInPlace": {
            "@type": "State",
            "name": "New Jersey"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Passaic County",
          "containedInPlace": {
            "@type": "State",
            "name": "New Jersey"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Bergen County",
          "containedInPlace": {
            "@type": "State",
            "name": "New Jersey"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Morris County",
          "containedInPlace": {
            "@type": "State",
            "name": "New Jersey"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Essex County",
          "containedInPlace": {
            "@type": "State",
            "name": "New Jersey"
          }
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Tile, Stone & Masonry Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Tile Installation",
              "serviceType": "Tile Installation",
              "areaServed": [
                "Wayne, NJ",
                "Passaic County, NJ",
                "Bergen County, NJ",
                "Morris County, NJ",
                "Essex County, NJ"
              ]
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Stone Installation",
              "serviceType": "Stone Installation",
              "areaServed": [
                "Wayne, NJ",
                "Passaic County, NJ",
                "Bergen County, NJ",
                "Morris County, NJ",
                "Essex County, NJ"
              ]
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Masonry Services",
              "serviceType": "Masonry Services",
              "areaServed": [
                "Wayne, NJ",
                "Passaic County, NJ",
                "Bergen County, NJ",
                "Morris County, NJ",
                "Essex County, NJ"
              ]
            }
          }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.metrogroupconstruction.com/#website",
      "url": "https://www.metrogroupconstruction.com/",
      "name": "Metro Group Construction Tiles & Stones NJ",
      "description": "Tile, stone and masonry services in Wayne, NJ and surrounding New Jersey counties.",
      "publisher": {
        "@id": "https://www.metrogroupconstruction.com/#business"
      },
      "inLanguage": "en-US"
    },
    {
      "@type": "WebPage",
      "@id": "https://www.metrogroupconstruction.com/#webpage",
      "url": "https://www.metrogroupconstruction.com/",
      "name": "Tile, Stone & Masonry Contractors in Wayne, NJ | Metro Group Construction Tiles & Stones NJ",
      "description": "Expert tile, stone and masonry services in Wayne, NJ, Passaic County, Bergen County, Morris County and Essex County. Quality craftsmanship and professional installation for residential and commercial projects.",
      "isPartOf": {
        "@id": "https://www.metrogroupconstruction.com/#website"
      },
      "about": {
        "@id": "https://www.metrogroupconstruction.com/#business"
      },
      "inLanguage": "en-US"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Pinterest Domain Verification */}
        <meta name="p:domain_verify" content="89b785854a5da7f0064a09fc3b8137f5" />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-cormorant">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BW33N31ELB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BW33N31ELB');
          `}
        </Script>
        <GoogleAnalyticsButtonTracker />
        <ViewTransition name="route-content" default="auto">
          {children}
        </ViewTransition>
      </body>
    </html>
  );
}