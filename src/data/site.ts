import type { FaqItem } from "./faqs";
import { ENGAGEMENT_MODELS } from "./services";
import { CASE_STUDIES, CERTIFICATIONS } from "./work";

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly shortMark: string;
  readonly legalName: string;
  readonly companyNumber: string;
  readonly vatNumber: string;
  readonly tagline: string;
  readonly description: string;
  readonly baseUrl: string;
  readonly location: string;
  readonly region: string;
  readonly areaServed: readonly string[];
  readonly founder: string;
  readonly email: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly companiesHouseUrl: string;
  readonly ogImage: string;
  readonly ogImageAlt: string;
  readonly copyrightYear: number;
}

export const SITE: SiteConfig = {
  name: "Ethereal Technologies",
  shortMark: "ET",
  legalName: "Ethereal Technologies Ltd",
  companyNumber: "11274880",
  vatNumber: "GB291330321",
  tagline: "Principal-Led Software Consultancy & Product Studio",
  description:
    "Principal-led UK software consultancy specialising in cloud architecture, legacy modernisation, and full-stack product delivery, and the studio behind Agora and Benchfolio.",
  baseUrl: "https://www.etherealtechnologies.co.uk",
  location: "Bristol, UK",
  region: "Bristol, UK · Remote UK & International",
  areaServed: ["United Kingdom", "Europe", "Remote International"],
  founder: "Jack Jefferies",
  email: "jack@etherealtechnologies.co.uk",
  phoneDisplay: "+44 7506 479 737",
  phoneHref: "tel:+447506479737",
  githubUrl: "https://github.com/DaJaffaMan",
  linkedinUrl: "https://www.linkedin.com/in/jack-jefferies",
  companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/company/11274880",
  ogImage: "https://www.etherealtechnologies.co.uk/og-preview.jpg?v=5",
  ogImageAlt:
    "Ethereal Technologies - Principal-Led Software Consultancy & Product Studio in Bristol, UK, creators of Agora",
  copyrightYear: 2026,
};

export const SCHEMA_IDS = {
  organization: `${SITE.baseUrl}/#organization`,
  website: `${SITE.baseUrl}/#website`,
  founder: `${SITE.baseUrl}/#founder`,
  agora: "https://agora.cleaning/#software",
  agoraOrg: "https://agora.cleaning/#organization",
  agoraWebsite: "https://agora.cleaning/#website",
  benchfolio: "https://benchfolio.studio/#software",
  benchfolioOrg: "https://benchfolio.studio/#organization",
  benchfolioWebsite: "https://benchfolio.studio/#website",
} as const;

export interface AvailabilityInfo {
  readonly status: string;
  readonly detail: string;
}

export const AVAILABILITY: AvailabilityInfo = {
  status: "Available for select Q1/Q2 engagements",
  detail: "Architecture audits, embedded principal delivery & zero-to-one platform builds",
};

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Agora", href: "/agora" },
  { label: "Benchfolio", href: "/benchfolio" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export const CLIENT_ORGS: readonly string[] = [
  "Costain",
  "Octopus Energy",
  "Sero",
  "Superdry",
  "BJSS",
  "Homelink",
  "Nominet",
];

export interface JsonLdDocument {
  readonly "@context": "https://schema.org";
  readonly "@graph"?: readonly Record<string, unknown>[];
  readonly [key: string]: unknown;
}

export interface BreadcrumbEntry {
  readonly name: string;
  readonly path: string;
}

function canonicalFor(path: string): string {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${SITE.baseUrl}${clean}`;
}

export function buildBreadcrumbNode(items: readonly BreadcrumbEntry[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: canonicalFor(entry.path),
    })),
  };
}

export function buildFaqNode(pagePath: string, faqs: readonly FaqItem[]): Record<string, unknown> {
  const pageUrl = canonicalFor(pagePath);
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHomeGraph(faqs: readonly FaqItem[]): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SCHEMA_IDS.website,
        url: `${SITE.baseUrl}/`,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-GB",
        publisher: { "@id": SCHEMA_IDS.organization },
      },
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": SCHEMA_IDS.organization,
        name: SITE.name,
        legalName: SITE.legalName,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "UK Companies House",
          value: SITE.companyNumber,
        },
        vatID: SITE.vatNumber,
        url: `${SITE.baseUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.baseUrl}/logo.svg?v=3`,
        },
        image: SITE.ogImage,
        email: SITE.email,
        telephone: SITE.phoneDisplay,
        description: SITE.description,
        areaServed: [...SITE.areaServed],
        founder: { "@id": SCHEMA_IDS.founder },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bristol",
          addressCountry: "GB",
        },
        sameAs: [SITE.githubUrl, SITE.linkedinUrl, SITE.companiesHouseUrl],
        subOrganization: [
          {
            "@type": "Organization",
            "@id": SCHEMA_IDS.agoraOrg,
            name: "Agora Cleaning",
            url: "https://agora.cleaning/",
            parentOrganization: { "@id": SCHEMA_IDS.organization },
          },
          {
            "@type": "Organization",
            "@id": SCHEMA_IDS.benchfolioOrg,
            name: "Benchfolio",
            url: "https://benchfolio.studio/",
            parentOrganization: { "@id": SCHEMA_IDS.organization },
          },
        ],
        brand: [
          {
            "@type": "Brand",
            name: "Agora",
            url: "https://agora.cleaning/",
            logo: `${SITE.baseUrl}/agora-icon.webp`,
          },
          {
            "@type": "Brand",
            name: "Benchfolio",
            url: "https://benchfolio.studio/",
            logo: `${SITE.baseUrl}/benchfolio-icon.svg`,
          },
        ],
        owns: [
          {
            "@type": "SoftwareApplication",
            "@id": SCHEMA_IDS.agora,
            name: "Agora Cleaning Platform",
            url: "https://agora.cleaning/",
            creator: { "@id": SCHEMA_IDS.organization },
          },
          {
            "@type": "SoftwareApplication",
            "@id": SCHEMA_IDS.benchfolio,
            name: "Benchfolio",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://benchfolio.studio/",
            description:
              "Self-serve serverless SaaS providing zero-login client build portals, workshop showrooms, and SHA-256 scope-change approvals for UK bespoke workshops with UK data residency (europe-west2).",
            creator: { "@id": SCHEMA_IDS.organization },
          },
        ],
        subjectOf: [
          {
            "@type": "DigitalDocument",
            name: "Ethereal Technologies AI & LLM Overview (llms.txt)",
            url: `${SITE.baseUrl}/llms.txt`,
            encodingFormat: "text/markdown",
          },
          {
            "@type": "DigitalDocument",
            name: "Ethereal Technologies Complete Engineering Reference (llms-full.txt)",
            url: `${SITE.baseUrl}/llms-full.txt`,
            encodingFormat: "text/markdown",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software Consultancy & Product Delivery Services",
          itemListElement: ENGAGEMENT_MODELS.map((model) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: model.title,
              description: model.summary,
              serviceType: model.engagementParam,
              provider: { "@id": SCHEMA_IDS.organization },
              areaServed: [...SITE.areaServed],
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": SCHEMA_IDS.founder,
        name: SITE.founder,
        jobTitle: "Founder & Principal Software Consultant",
        url: `${SITE.baseUrl}/about`,
        worksFor: { "@id": SCHEMA_IDS.organization },
      },
      buildFaqNode("/", faqs),
    ],
  };
}

export function buildAgoraGraph(faqs: readonly FaqItem[]): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Agora", path: "/agora" },
      ]),
      {
        "@type": "Organization",
        "@id": SCHEMA_IDS.organization,
        name: SITE.name,
        legalName: SITE.legalName,
        url: `${SITE.baseUrl}/`,
        subOrganization: { "@id": SCHEMA_IDS.agoraOrg },
        owns: { "@id": SCHEMA_IDS.agora },
      },
      {
        "@type": "Organization",
        "@id": SCHEMA_IDS.agoraOrg,
        name: "Agora Cleaning",
        url: "https://agora.cleaning/",
        parentOrganization: { "@id": SCHEMA_IDS.organization },
      },
      {
        "@type": "WebSite",
        "@id": SCHEMA_IDS.agoraWebsite,
        name: "Agora",
        url: "https://agora.cleaning/",
        publisher: { "@id": SCHEMA_IDS.agoraOrg },
      },
      {
        "@type": "SoftwareApplication",
        "@id": SCHEMA_IDS.agora,
        name: "Agora Cleaning Platform",
        alternateName: "Agora",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Android, Web",
        url: "https://agora.cleaning/",
        downloadUrl: "https://play.google.com/store/apps/details?id=cleaning.agora&hl=en",
        image: `${SITE.baseUrl}/agora-icon.webp`,
        isPartOf: { "@id": SCHEMA_IDS.agoraWebsite },
        description:
          "A two-sided UK home cleaning marketplace connecting households with independent local cleaners, built and operated in-house by Ethereal Technologies Ltd. Protected with Stripe & 48h Spotless Guarantee, room-by-room photo verification, £0 customer booking fees, and Neo4j matching.",
        featureList: [
          "Protected with Stripe & 48h Spotless Guarantee (payments pre-authorised and held by Stripe Payments (UK) Ltd, FCA FRN: 900461)",
          "48h Spotless Guarantee covering up to 100% of what the customer paid for the clean (£0 customer booking fees)",
          "Timestamped room-by-room before/after photo verification",
          "£0 per-lead fees and flat 10% Agora commission for independent, self-employed cleaners",
          "Encrypted time-windowed lockbox PIN access",
          "Book via ChatGPT, Claude & Gemini (Ask AI & MCP) and Neo4j geospatial matching",
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "GBP",
        },
        creator: { "@id": SCHEMA_IDS.organization },
        publisher: { "@id": SCHEMA_IDS.organization },
        provider: { "@id": SCHEMA_IDS.agoraOrg },
      },
      buildFaqNode("/agora", faqs),
    ],
  };
}

export function buildBenchfolioGraph(faqs: readonly FaqItem[]): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Benchfolio", path: "/benchfolio" },
      ]),
      {
        "@type": "Organization",
        "@id": SCHEMA_IDS.organization,
        name: SITE.name,
        legalName: SITE.legalName,
        url: `${SITE.baseUrl}/`,
        subOrganization: { "@id": SCHEMA_IDS.benchfolioOrg },
        owns: { "@id": SCHEMA_IDS.benchfolio },
      },
      {
        "@type": "Organization",
        "@id": SCHEMA_IDS.benchfolioOrg,
        name: "Benchfolio",
        url: "https://benchfolio.studio/",
        parentOrganization: { "@id": SCHEMA_IDS.organization },
      },
      {
        "@type": "WebSite",
        "@id": SCHEMA_IDS.benchfolioWebsite,
        name: "Benchfolio",
        url: "https://benchfolio.studio/",
        publisher: { "@id": SCHEMA_IDS.benchfolioOrg },
      },
      {
        "@type": "SoftwareApplication",
        "@id": SCHEMA_IDS.benchfolio,
        name: "Benchfolio",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://benchfolio.studio/",
        image: `${SITE.baseUrl}/benchfolio-icon.svg`,
        isPartOf: { "@id": SCHEMA_IDS.benchfolioWebsite },
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        description:
          "Self-serve serverless SaaS built and operated in-house by Ethereal Technologies Ltd for UK bespoke workshops, delivering Workshop Showrooms, zero-login Client Folios, 1-tap SHA-256 scope approvals, 0% payment cut, and London (europe-west2) data residency.",
        featureList: [
          "Public Workshop Showrooms with curated Materials Libraries and photo Enquiry Inbox",
          "Zero-login Client Folios with AES-256-GCM magic links and optional scrypt 4-digit PIN locks",
          "1-tap SHA-256 tamper-evident variation orders and VAT-aware GBP quote acceptance",
          "0% payment cut via BYO UK Faster Payments, BACS, or Stripe UK payment links",
          "Strict zero-client-SDK Next.js App Router SSR boundary with Firebase Admin SDK",
          "UK data residency in europe-west2 (London) with self-serve GDPR JSON export and erasure",
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "GBP",
        },
        creator: { "@id": SCHEMA_IDS.organization },
        publisher: { "@id": SCHEMA_IDS.organization },
        provider: { "@id": SCHEMA_IDS.benchfolioOrg },
      },
      buildFaqNode("/benchfolio", faqs),
    ],
  };
}

export function buildWorkGraph(): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Work & Case Studies", path: "/work" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${SITE.baseUrl}/work#page`,
        url: `${SITE.baseUrl}/work`,
        name: `Selected Work & Case Studies | ${SITE.name}`,
        description:
          "Client engineering case studies across national infrastructure, clean energy, IoT analytics, net-zero PropTech, and global retail.",
        about: { "@id": SCHEMA_IDS.organization },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: CASE_STUDIES.map((study, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: `${study.client} - ${study.headline}`,
              description: study.summary,
              author: { "@id": SCHEMA_IDS.organization },
              keywords: study.stack.join(", "),
            },
          })),
        },
      },
    ],
  };
}

export function buildAboutGraph(): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
      {
        "@type": "AboutPage",
        "@id": `${SITE.baseUrl}/about#page`,
        url: `${SITE.baseUrl}/about`,
        name: `About & Principal Profile | ${SITE.name}`,
        mainEntity: { "@id": SCHEMA_IDS.founder },
        about: { "@id": SCHEMA_IDS.organization },
      },
      {
        "@type": "Person",
        "@id": SCHEMA_IDS.founder,
        name: SITE.founder,
        jobTitle: "Founder & Principal Software Consultant",
        worksFor: { "@id": SCHEMA_IDS.organization },
        url: `${SITE.baseUrl}/about`,
        image: `${SITE.baseUrl}/profile.webp`,
        email: SITE.email,
        sameAs: [SITE.githubUrl, SITE.linkedinUrl],
        knowsAbout: [
          "Cloud Architecture",
          "AWS",
          "Google Cloud Platform",
          "Terraform",
          "TypeScript",
          "SolidJS",
          "GraphQL",
          "Neo4j",
          "Flutter",
          "Legacy System Modernisation",
        ],
        hasCredential: CERTIFICATIONS.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.name,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
        })),
      },
    ],
  };
}

export function buildContactGraph(): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
      {
        "@type": "ContactPage",
        "@id": `${SITE.baseUrl}/contact#page`,
        url: `${SITE.baseUrl}/contact`,
        name: `Contact & Consultancy Inquiries | ${SITE.name}`,
        description:
          "Start a principal-led consultancy engagement, architecture audit, or product build inquiry with Ethereal Technologies Ltd.",
        mainEntity: {
          "@type": "Organization",
          "@id": SCHEMA_IDS.organization,
          name: SITE.name,
          legalName: SITE.legalName,
          identifier: SITE.companyNumber,
          vatID: SITE.vatNumber,
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "Consultancy Inquiries",
            email: SITE.email,
            telephone: SITE.phoneDisplay,
            areaServed: [...SITE.areaServed],
            availableLanguage: ["English", "Japanese"],
          },
        },
      },
    ],
  };
}
