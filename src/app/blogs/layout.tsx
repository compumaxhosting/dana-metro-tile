import type { Metadata, Viewport } from "next";
import PageScrollReveal from "@/components/layout/PageScrollReveal";

// 1. Viewport Configuration (Theme Color)
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Tile, Stone & Masonry Blog | Wayne, Passaic, Bergen, Morris & Essex County NJ",
  description:
    "Explore tile, stone and masonry tips, trends and project guidance from Metro Group Construction Tiles & Stones NJ serving Wayne, Passaic, Bergen, Morris and Essex County, NJ.",
  keywords: [
    "tile and stone blog Wayne NJ",
    "tile and stone blog Passaic County NJ",
    "tile and stone blog Bergen County NJ",
    "tile and stone blog Morris County NJ",
    "tile and stone blog Essex County NJ",
    "tile contractors Wayne NJ",
    "tile contractors Passaic County NJ",
    "tile contractors Bergen County NJ",
    "tile contractors Morris County NJ",
    "tile contractors Essex County NJ",
    "stone contractors Wayne NJ",
    "stone contractors Passaic County NJ",
    "stone contractors Bergen County NJ",
    "stone contractors Morris County NJ",
    "stone contractors Essex County NJ",
    "masonry contractors Wayne NJ",
    "masonry contractors Passaic County NJ",
    "masonry contractors Bergen County NJ",
    "masonry contractors Morris County NJ",
    "masonry contractors Essex County NJ",
    "tile installation NJ",
    "stone installation NJ",
    "masonry services NJ",
    "tile remodeling NJ",
    "stone remodeling NJ",
    "Metro Group Construction Tiles & Stones NJ blog",
  ],
  authors: [{ name: "Metro Group Construction Tiles & Stones NJ" }],
  other: {
    "service-area": "Wayne, NJ, Passaic County, NJ, Bergen County, NJ, Morris County, NJ, Essex County, NJ",
  },
  alternates: {
    canonical: "https://www.metrogroupconstruction.com/blogs",
  },
  robots: {
    index: true,
    follow: true,
  },
  referrer: "strict-origin-when-cross-origin",
  openGraph: {
    type: "website",
    title: "Tile, Stone & Masonry Blog | Wayne, Passaic, Bergen, Morris & Essex County NJ",
    description:
      "Discover expert tile, stone and masonry insights, trends and project guidance from Metro Group Construction Tiles & Stones NJ across Wayne, Passaic, Bergen, Morris and Essex County, NJ.",
    url: "https://www.metrogroupconstruction.com/blogs",
    siteName: "Metro Group Construction Tiles & Stones NJ",
    images: [
      {
        url: "https://www.metrogroupconstruction.com/images/e1.webp",
        alt: "Tile, stone and masonry insights from Metro Group Construction Tiles & Stones NJ serving Wayne, Passaic, Bergen, Morris and Essex County, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tile, Stone & Masonry Blog | Wayne, Passaic, Bergen, Morris & Essex County NJ",
    description:
      "Explore expert tile, stone and masonry tips, trends and project guidance from Metro Group Construction Tiles & Stones NJ serving Wayne, Passaic, Bergen, Morris and Essex County, NJ.",
    images: [
      "https://www.metrogroupconstruction.com/images/e1.webp",
    ],
  },
};

// 3. Layout Component with JSON-LD Injection
export default function BlogIndexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Your JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.metrogroupconstruction.com/blogs#collectionpage",
        "url": "https://www.metrogroupconstruction.com/blogs",
        "name": "Tile, Stone & Masonry Blog | Wayne, Passaic, Bergen, Morris & Essex County NJ",
        "description": "Explore tile, stone and masonry tips, trends and project guidance from Metro Group Construction Tiles & Stones NJ serving Wayne, Passaic, Bergen, Morris and Essex County, NJ.",
        "isPartOf": {
          "@id": "https://www.metrogroupconstruction.com/#website"
        },
        "about": {
          "@id": "https://www.metrogroupconstruction.com/#business"
        },
        "publisher": {
          "@id": "https://www.metrogroupconstruction.com/#business"
        },
        "breadcrumb": {
          "@id": "https://www.metrogroupconstruction.com/blogs#breadcrumb"
        }
      },
      {
        "@type": "Blog",
        "@id": "https://www.metrogroupconstruction.com/blogs#blog",
        "url": "https://www.metrogroupconstruction.com/blogs",
        "name": "Metro Group Construction Tiles & Stones NJ Blog",
        "description": "Expert insights, ideas and guidance about tile, stone and masonry installation, repair and remodeling throughout Northern New Jersey.",
        "publisher": {
          "@id": "https://www.metrogroupconstruction.com/#business"
        },
        "inLanguage": "en-US",
        "about": [
          "Tile Installation",
          "Tile Repair",
          "Tile Remodeling",
          "Stone Installation",
          "Stone Repair",
          "Stone Remodeling",
          "Masonry Installation",
          "Masonry Repair",
          "Masonry Remodeling"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.metrogroupconstruction.com/#business",
        "name": "Metro Group Construction Tiles & Stones NJ",
        "url": "https://www.metrogroupconstruction.com/",
        "description": "Metro Group Construction Tiles & Stones NJ provides professional tile, stone and masonry services for residential and commercial projects throughout Northern New Jersey.",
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
        "knowsAbout": [
          "Tile Installation",
          "Tile Repair",
          "Tile Remodeling",
          "Stone Installation",
          "Stone Repair",
          "Stone Remodeling",
          "Masonry Installation",
          "Masonry Repair",
          "Masonry Remodeling"
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://www.metrogroupconstruction.com/blogs#topics",
        "name": "Metro Group Construction Tiles & Stones NJ Blog Topics",
        "description": "Tile, stone and masonry topics for homeowners, designers and property owners in Northern New Jersey.",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Tile Installation"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Tile Repair & Remodeling"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Stone Installation"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Stone Repair & Remodeling"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Masonry Installation & Repair"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Tile & Stone Design Trends"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.metrogroupconstruction.com/blogs#service-area",
        "name": "Tile, Stone & Masonry Services",
        "provider": {
          "@id": "https://www.metrogroupconstruction.com/#business"
        },
        "areaServed": [
          "Wayne, NJ",
          "Passaic County, NJ",
          "Bergen County, NJ",
          "Morris County, NJ",
          "Essex County, NJ"
        ],
        "serviceType": [
          "Tile Installation",
          "Tile Repair",
          "Tile Remodeling",
          "Stone Installation",
          "Stone Repair",
          "Stone Remodeling",
          "Masonry Services"
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.metrogroupconstruction.com/blogs#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.metrogroupconstruction.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blogs",
            "item": "https://www.metrogroupconstruction.com/blogs"
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.metrogroupconstruction.com/#website",
        "url": "https://www.metrogroupconstruction.com/",
        "name": "Metro Group Construction Tiles & Stones NJ",
        "publisher": {
          "@id": "https://www.metrogroupconstruction.com/#business"
        },
        "inLanguage": "en-US"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageScrollReveal>{children}</PageScrollReveal>
    </>
  );
}