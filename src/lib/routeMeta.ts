import { ARTICLES, CATEGORIES, SHOP_THE_LOOK_ROOMS } from "@/data/contentData";
import { TRUST_DOCS } from "@/data/trustData";

export interface RouteMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  ogType: string;
  schema?: object[];
}

const SITE_URL = "https://urban-edge-designs.com";
// Phase 1 CTR overrides (GSC-driven, 29 Dec 2026): single source for prerender + client.
// Titles <=60 chars, metas <=155 chars, keyword first, truthful numbers only.
export const SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Urban Edge Design: Small Flat Layouts, Storage & Clearances",
    description: "Small-space interior guides for UK flats and studios: exact measurements, layout plans, storage ideas and furniture sizes that actually fit."
  },
  "/category/small-apartments": {
    title: "Small Apartment Ideas: Layouts, Storage & Space-Saving Tips",
    description: "Small apartment design ideas that work: zoning, storage walls, drop-leaf tables and clearances for studios and one-bed flats, with exact sizes."
  },
  "/ideas/small-balcony-ideas": {
    title: "Small Balcony Ideas: 6 Renter-Friendly Layouts, No Drilling",
    description: "6 small balcony ideas by depth (90/120/150cm): renter-friendly, no-drill layouts, railing tables, privacy screens and seating that fits."
  },
  "/ideas/small-bedroom-layout-ideas-for-box-rooms": {
    title: "Box Room Ideas UK: Layouts for 2x2m, 2.4m & 2.7m Rooms",
    description: "Box room layouts by exact size: 2x2m, 2.4x2.4m and 2.7x3m plans with bed sizes, walkway maths, bulkhead tips and wardrobe clearances."
  },
  "/ideas/small-living-room-ideas": {
    title: "Small Living Room Ideas: Layouts for 10m\u00b2 & Narrow Rooms",
    description: "Small living room ideas with exact sizes: sofa depth, 75cm walkways, rug sizes and layouts that make a 10m\u00b2 room feel bigger."
  },
  "/ideas/small-home-office-ideas": {
    title: "Small Desk Setup Ideas: 45cm vs 60cm Desk Depth Guide",
    description: "Modern desk setup for a small apartment: right desk depth, alcove layouts, cable hiding and chairs that tuck away. Sizes for 80-110cm nooks."
  },
  "/ideas/studio-apartment-layout-ideas": {
    title: "Studio Apartment Layout Ideas: 5 Floor Plans With Sizes",
    description: "5 studio apartment layouts with exact clearances: where the bed, sofa, desk and dining table go, and how to zone one room without walls."
  },
  "/ideas/small-living-room-layout-ideas": {
    title: "Small Living Room Layout Ideas: 4 Floor Plans With Sizes",
    description: "4 small living room layouts compared: floating, corner L-shape, parallel and diagonal, with walkway and TV clearances for each room shape."
  },
  "/ideas/small-space-dimensions-guide": {
    title: "Small-Space Dimensions Guide: 50+ Furniture Clearances",
    description: "50+ small-space clearances in one table: walkways, sofa gaps, bed space, desk depth and dining push-back, from published standards."
  },
  "/ideas/no-drill-storage-ideas-for-renters": {
    title: "No-Drill Storage Ideas for Renters: Deposit-Safe UK Guide",
    description: "No-drill storage ideas for renters: deposit-risk table by room, exact cm to measure first, and hallway, bathroom and kitchen fixes with no drilling."
  }
};

export function getSeoOverride(path: string) {
  const cleanPath = path.replace(/\/$/, "") || "/";
  return SEO_OVERRIDES[cleanPath];
}

const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

function getRouteMetaBase(path: string): RouteMeta {
  const cleanPath = path.replace(/\/$/, "") || "/";
  const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "/" : cleanPath}`;

  // 1. Homepage
  if (cleanPath === "/") {
    return {
      title: "Urban Edge Design | Small Space Interior Ideas & Apartment Inspiration",
      description: "Discover practical small-space interior ideas, apartment inspiration, clever storage solutions and stylish ways to make compact homes work better.",
      canonicalUrl,
      ogImage: DEFAULT_IMAGE,
      ogType: "website",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Urban Edge Design",
          "url": `${SITE_URL}/`,
          "description": "Small-space interior ideas, apartment inspiration, storage solutions and curated room looks."
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Urban Edge Design",
          "url": `${SITE_URL}/`,
          "logo": DEFAULT_IMAGE
        }
      ]
    };
  }

  // 2. Ideas / Article Page (/ideas/:slug)
  if (cleanPath.startsWith("/ideas/")) {
    const slug = cleanPath.replace("/ideas/", "");
    const article = ARTICLES.find((a) => a.slug === slug);
    if (article) {
      const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.excerpt,
        "image": article.heroImage,
        "datePublished": article.publishDate,
        "dateModified": article.updatedDate,
        "author": {
          "@type": "Person",
          "name": article.author.name
        },
        "publisher": {
          "@type": "Organization",
          "name": "Urban Edge Design",
          "logo": {
            "@type": "ImageObject",
            "url": DEFAULT_IMAGE
          }
        }
      };

      const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": article.category, "item": `${SITE_URL}/category/${article.roomSlug}` },
          { "@type": "ListItem", "position": 3, "name": article.title, "item": canonicalUrl }
        ]
      };

      const faqJsonLd = article.faqs && article.faqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": article.faqs.map((f) => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      } : null;

      const schemas: object[] = [articleJsonLd, breadcrumbJsonLd];
      if (faqJsonLd) schemas.push(faqJsonLd);

      return {
        title: `${article.title} | Urban Edge Design`,
        description: article.excerpt,
        canonicalUrl,
        ogImage: article.heroImage || DEFAULT_IMAGE,
        ogType: "article",
        schema: schemas
      };
    }
  }

  // 3. Category Page (/category/:slug)
  if (cleanPath.startsWith("/category/")) {
    const slug = cleanPath.replace("/category/", "");
    const category = CATEGORIES.find((c) => c.slug === slug);
    if (category) {
      const schemas: object[] = [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
            { "@type": "ListItem", "position": 2, "name": category.name, "item": canonicalUrl }
          ]
        }
      ];
      const catFaqs = (category as { faqs?: { question: string; answer: string }[] }).faqs;
      if (catFaqs && catFaqs.length > 0) {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": catFaqs.map((f) => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": { "@type": "Answer", "text": f.answer }
          }))
        });
      }
      return {
        title: `${category.name} Ideas for Small Spaces | Urban Edge Design`,
        description: category.description,
        canonicalUrl,
        ogImage: category.heroImage || DEFAULT_IMAGE,
        ogType: "website",
        schema: schemas
      };
    }
  }


  // 3b. Furniture Fit Checker tool
  if (cleanPath === "/tools/furniture-fit-checker") {
    const faqs = [
      ["How much walkway should I leave in a small living room?", "90cm is comfortable for a main walkway and 75cm is the practical minimum. Below 60cm most people turn sideways."],
      ["How deep can a sofa be in a 3.4m wide room?", "With a 55cm coffee table, 40cm gaps and a 38cm TV console, a 77cm-deep sofa leaves a 90cm walkway; a 92cm sofa leaves 75cm."],
      ["How much space do I need beside a bed?", "75cm is comfortable, 60cm is the minimum. Hinged wardrobe doors need about 80cm to open fully; sliding doors need none."],
      ["What is the minimum galley kitchen aisle width?", "NKBA guidance is 107cm for one cook and 122cm for two cooks. 91cm is walkway-only width."],
      ["How deep can a shoe cabinet be in a 100cm hallway?", "A 25cm cabinet leaves a 75cm passage. A slim 15-17cm tilt-out cabinet leaves 83-85cm."],
      ["Does the checker work in inches and feet?", "Yes. Switch between cm, metres, inches and feet/inches at the top of the tool."],
    ];
    return {
      title: "Furniture Fit Checker: Will It Fit? (Free, cm & inches)",
      description: "Free furniture fit checker: enter room and sofa, bed or table sizes to see the walkway left, plus the max depth that fits. cm & inches, no sign-up.",
      canonicalUrl, ogImage: DEFAULT_IMAGE, ogType: "website",
      schema: [
        { "@context": "https://schema.org", "@type": "WebApplication", "name": "Furniture Fit & Clearance Checker", "url": canonicalUrl, "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "GBP" } },
        { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Furniture Fit Checker", "item": canonicalUrl },
        ] },
      ],
    };
  }

  // 4. Shop the Look (/shop-the-look and /shop-the-look/:slug)
  if (cleanPath === "/shop-the-look") {
    return {
      title: "Shop the Look | Curated Small Space Furniture | Urban Edge Design",
      description: "Explore curated small-space furniture packages and shoppable room lookbooks for apartments, living rooms, and bedrooms from Urban Edge Design.",
      canonicalUrl,
      ogImage: DEFAULT_IMAGE,
      ogType: "website"
    };
  }

  if (cleanPath.startsWith("/shop-the-look/")) {
    const slug = cleanPath.replace("/shop-the-look/", "");
    const room = SHOP_THE_LOOK_ROOMS.find((r) => r.slug === slug);
    if (room) {
      return {
        title: `${room.title} | Shop the Look | Urban Edge Design`,
        description: room.subtitle,
        canonicalUrl,
        ogImage: room.heroImage || DEFAULT_IMAGE,
        ogType: "website"
      };
    }
  }

  // 5. Trust / Legal Docs (about-us, privacy-policy, etc.)
  const docSlug = cleanPath.replace(/^\//, "");
  if (TRUST_DOCS[docSlug]) {
    const doc = TRUST_DOCS[docSlug];
    return {
      title: `${doc.title} | Urban Edge Design`,
      description: doc.summary,
      canonicalUrl,
      ogImage: DEFAULT_IMAGE,
      ogType: "website"
    };
  }

  // Default fallback
  return {
    title: "Urban Edge Design | Small Space Interior Ideas & Apartment Inspiration",
    description: "Practical small-space interior ideas, apartment inspiration, clever storage solutions, and curated Shop the Look product guides.",
    canonicalUrl,
    ogImage: DEFAULT_IMAGE,
    ogType: "website"
  };
}

export function getRouteMeta(path: string): RouteMeta {
  const base = getRouteMetaBase(path);
  const override = getSeoOverride(path);
  if (!override) return base;
  return { ...base, title: override.title, description: override.description };
}
