import type { ServiceDomainId } from "./services";

export interface BenchfolioHighlight {
  readonly label: string;
  readonly value: string;
}

export interface BenchfolioPageHighlight {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

export interface BenchfolioExternalLink {
  readonly href: string;
  readonly label: string;
}

export interface BenchfolioPillar {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly metric: string;
  readonly description: string;
  readonly link?: BenchfolioExternalLink;
}

export type BenchfolioNodeId =
  | "nextjs"
  | "magic-links"
  | "admin-sdk"
  | "firestore"
  | "audit-crypto"
  | "hosting";

export interface BenchfolioBlueprintNode {
  readonly id: BenchfolioNodeId;
  readonly step: string;
  readonly label: string;
  readonly layer: string;
  readonly role: string;
  readonly summary: string;
  readonly decisions: readonly string[];
  readonly technologies: readonly string[];
}

export interface BenchfolioArchitectureLayer {
  readonly index: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly stack: readonly string[];
}

export interface BenchfolioCaseStudy {
  readonly id: string;
  readonly sector: string;
  readonly role: string;
  readonly period: string;
  readonly headline: string;
  readonly metrics: readonly BenchfolioHighlight[];
  readonly challenge: string;
  readonly solution: string;
  readonly impact: string;
  readonly domains: readonly ServiceDomainId[];
  readonly stack: readonly string[];
}

export interface BenchfolioData {
  readonly name: string;
  readonly eyebrow: string;
  readonly tagline: string;
  readonly statusBadge: string;
  readonly iconPath: string;
  readonly websiteUrl: string;
  readonly toolsUrl: string;
  readonly workshopsUrl: string;
  readonly walnutDemoUrl: string;
  readonly llmsUrl: string;
  readonly headline: string;
  readonly lead: string;
  readonly summary: string;
  readonly highlights: readonly BenchfolioHighlight[];
  readonly pageHighlights: readonly BenchfolioPageHighlight[];
  readonly stack: readonly string[];
  readonly pillars: readonly BenchfolioPillar[];
  readonly architectureNodes: readonly BenchfolioBlueprintNode[];
  readonly architectureLayers: readonly BenchfolioArchitectureLayer[];
  readonly whyItMattersTitle: string;
  readonly whyItMattersBody: string;
  readonly whyItMattersPoints: readonly string[];
  readonly caseStudy: BenchfolioCaseStudy;
}

export const BENCHFOLIO: BenchfolioData = {
  name: "Benchfolio",
  eyebrow: "Also Built by the Studio · Self-Serve SaaS",
  tagline: "Studio Product · Built & Operated by Ethereal Technologies",
  statusBadge: "Live SaaS · UK Data Residency (europe-west2)",
  iconPath: "/benchfolio-icon.svg",
  websiteUrl: "https://benchfolio.studio/",
  toolsUrl: "https://benchfolio.studio/tools",
  workshopsUrl: "https://benchfolio.studio/workshops",
  walnutDemoUrl: "https://benchfolio.studio/demo/walnut-table",
  llmsUrl: "https://benchfolio.studio/llms.txt",
  headline: "Benchfolio - Zero-login client portals & tamper-evident scope approvals",
  lead: "Benchfolio is a live self-serve serverless SaaS for UK bespoke workshops across joinery, furniture making, jewellery, luthiers, and heritage restoration. Conceived, architected, and operated in-house by Ethereal Technologies Ltd, it combines public Workshop Showrooms, zero-login Client Folios, 1-tap SHA-256 variation order approvals, 0% commission BYO payments, and UK data residency in London (europe-west2).",
  summary:
    "A self-serve SaaS platform for UK bespoke workshops that replaces buried WhatsApp threads with private build dossiers. Engineered on serverless Firebase App Hosting and Cloud Run with strict zero-client-SDK SSR boundaries, AES-256-GCM magic links, and SHA-256 change-order audit trails, proving lean, low-ops B2B SaaS delivery.",
  highlights: [
    { label: "SSR Boundary", value: "Zero Client SDK" },
    { label: "Audit Integrity", value: "SHA-256 Signed" },
    { label: "Data Residency", value: "UK europe-west2" },
  ],
  pageHighlights: [
    {
      label: "SSR Boundary",
      value: "Zero Client SDK",
      detail:
        "Strict Next.js App Router SSR reading Cloud Firestore and Storage solely through Firebase Admin SDK.",
    },
    {
      label: "Audit Integrity",
      value: "SHA-256 Signed",
      detail:
        "Cryptographically logged variation orders, VAT-aware GBP quotes, and printable A4 handover dossiers.",
    },
    {
      label: "Client Access",
      value: "Zero-Login Folios",
      detail:
        "AES-256-GCM magic links with optional scrypt 4-digit PIN locks and signed HttpOnly cookies.",
    },
    {
      label: "Data Residency",
      value: "UK europe-west2",
      detail:
        "London Cloud Firestore and Storage residency with automated self-serve UK GDPR export and erasure.",
    },
  ],
  stack: [
    "Next.js App Router",
    "TypeScript",
    "Firebase App Hosting",
    "Cloud Run",
    "Firestore Rules",
    "Stripe UK",
  ],
  pillars: [
    {
      id: "client-folios",
      tag: "ZERO-LOGIN UX",
      title: "Private Client Folios with Zero Account Friction",
      metric: "Zero Client SDK",
      description:
        "Commissioning clients open private build dossiers straight from a link on phone or desktop with no login or password reset, protected by AES-256-GCM magic links, optional scrypt 4-digit PIN locks, and crawler-safe metadata.",
      link: {
        href: "https://benchfolio.studio/demo/walnut-table",
        label: "Inspect the Walnut Dining Table Demo",
      },
    },
    {
      id: "audit-trail",
      tag: "AUDIT INTEGRITY",
      title: "1-Tap SHA-256 Variation Orders & Handover Dossiers",
      metric: "1-Tap SHA-256",
      description:
        "Replaces buried WhatsApp approvals with cryptographically hashed variation records that lock before and after GBP totals, UK VAT breakdown, and revised completion dates alongside dual email receipts and A4 print handover folios.",
      link: {
        href: "https://benchfolio.studio/tools",
        label: "Explore Free UK Workshop Tools",
      },
    },
    {
      id: "showrooms",
      tag: "WORKSHOP SHOWROOMS",
      title: "Public Showrooms & 0% Commission BYO Payments",
      metric: "0% Payment Cut",
      description:
        "Independent UK makers publish curated Materials Libraries, anonymised completed commissions, and a photo Enquiry Inbox, while bringing their own Faster Payments, BACS, or Stripe UK links so Benchfolio takes zero cut on jobs.",
      link: {
        href: "https://benchfolio.studio/workshops",
        label: "Browse the UK Workshop Directory",
      },
    },
    {
      id: "uk-gdpr",
      tag: "UK COMPLIANCE",
      title: "London-Pinned Storage & Self-Serve UK GDPR",
      metric: "London europe-west2",
      description:
        "Cloud Firestore and Firebase Storage are pinned to europe-west2 (London, UK) with App Hosting SSR compute in europe-west4 (Netherlands). Private client and brief links run zero third-party tracking, paired with self-serve GDPR JSON export and erasure.",
    },
  ],
  architectureNodes: [
    {
      id: "nextjs",
      step: "01",
      label: "Next.js App Router",
      layer: "SSR LAYER",
      role: "Zero-Client-SDK Server Rendering",
      summary:
        "Server-rendered React and TypeScript routes deliver Workshop Showrooms, free UK craft calculators, and private Client Folios without shipping Firebase credentials or database SDKs to the browser.",
      decisions: [
        "No client-side Firestore SDK imported in public or private folio bundles",
        "British English (en-GB), metric (mm) defaults, and UK VAT-aware GBP quote templates",
        "Automated Playwright end-to-end and accessibility checks validating key commissioning flows",
      ],
      technologies: ["Next.js App Router", "TypeScript", "SSR", "Playwright"],
    },
    {
      id: "magic-links",
      step: "02",
      label: "Magic Links & PINs",
      layer: "ACCESS SECURITY",
      role: "AES-256-GCM & scrypt Session Guards",
      summary:
        "Enables frictionless zero-login client access while preventing link-preview crawlers, enumeration attacks, or unauthorised viewing of high-value commissions and surprise gifts.",
      decisions: [
        "AES-256-GCM encrypted magic link tokens scoped strictly to an individual commission",
        "Optional 4-digit PIN lock hashed with scrypt and unlocked via signed HttpOnly cookies",
        "Crawler-safe Open Graph responses that never leak PIN-protected build titles",
      ],
      technologies: ["AES-256-GCM", "scrypt", "HttpOnly Cookies", "Zero-Login"],
    },
    {
      id: "admin-sdk",
      step: "03",
      label: "Firebase Admin SDK",
      layer: "DATA BOUNDARY",
      role: "Server-Only Data Access Layer",
      summary:
        "All public, client-folio, and privileged studio reads and mutations pass through typed Next.js Route Handlers and Server Components backed by Firebase Admin SDK, centralising validation, authorisation, and audit record creation in one audited boundary.",
      decisions: [
        "Strict separation between authenticated maker sessions and token-gated client actions",
        "Server-side enforcement of plan limits across Workshop Free, Maker, and Studio tiers",
        "Transactional writes keeping quote totals, variation statuses, and receipt dispatch aligned",
      ],
      technologies: ["Firebase Admin SDK", "Route Handlers", "Strict Typing", "Zod"],
    },
    {
      id: "firestore",
      step: "04",
      label: "Firestore (europe-west2)",
      layer: "UK STORAGE",
      role: "London-Pinned Data & Strict Rules",
      summary:
        "Workshop profiles, Materials Libraries, commissions, and uploaded progress photos are stored exclusively in europe-west2 (London, UK) with default-deny client security rules.",
      decisions: [
        "Pinned Cloud Firestore and Firebase Storage residency in London (europe-west2)",
        "Lockdown Firestore security rules denying direct untrusted client reads and writes",
        "Self-serve UK GDPR full JSON export and cascading account erasure workflows",
      ],
      technologies: ["Cloud Firestore", "Firebase Storage", "Firestore Rules", "europe-west2"],
    },
    {
      id: "audit-crypto",
      step: "05",
      label: "SHA-256 Variation Log",
      layer: "AUDIT ENGINE",
      role: "Tamper-Evident Scope Approvals & A4 Print",
      summary:
        "Every quote acceptance and mid-build scope change computes a deterministic SHA-256 digest over the before/after GBP figures, VAT breakdown, schedule delta, and approval timestamp.",
      decisions: [
        "Immutable SHA-256 verification hash stored with each approved variation order",
        "Dual email receipts confirming exact GBP net, 20% VAT, and revised delivery dates",
        "Print-optimised A4 handover dossiers combining care guides, materials, and build history",
      ],
      technologies: ["SHA-256", "VAT-Aware GBP", "Dual Receipts", "A4 Print CSS"],
    },
    {
      id: "hosting",
      step: "06",
      label: "Firebase App Hosting",
      layer: "SERVERLESS OPS",
      role: "Cloud Run Compute & Stripe UK Billing",
      summary:
        "Managed serverless deployments run Next.js SSR containers on Cloud Run in europe-west4 (Netherlands, closest EU region supported by Firebase App Hosting) alongside Stripe UK subscription billing.",
      decisions: [
        "Low-ops scale-to-zero Cloud Run compute keeping fixed platform costs minimal",
        "Stripe UK billing webhooks handling Workshop Free, Maker, and Studio subscriptions",
        "0% payment cut on client job invoices via BYO Faster Payments, BACS, or Stripe links",
      ],
      technologies: ["Firebase App Hosting", "Cloud Run", "europe-west4", "Stripe UK"],
    },
  ],
  architectureLayers: [
    {
      index: "01",
      tag: "ZERO-LOGIN SSR & SECURITY",
      title: "Next.js App Router + Magic Links",
      description:
        "Server-rendered pages keep database credentials strictly off the client, pairing AES-256-GCM magic links with optional scrypt PIN locks and signed HttpOnly cookies.",
      stack: ["Next.js App Router", "TypeScript", "AES-256-GCM", "scrypt"],
    },
    {
      index: "02",
      tag: "DATA BOUNDARY & AUDIT",
      title: "Admin SDK + SHA-256 Approvals",
      description:
        "All commission reads and variation order approvals execute server-side via Firebase Admin SDK, producing immutable SHA-256 hashes, UK VAT-aware records, and A4 handover dossiers.",
      stack: ["Firebase Admin SDK", "SHA-256", "VAT-Aware GBP", "A4 Handover"],
    },
    {
      index: "03",
      tag: "RESIDENCY & SERVERLESS OPS",
      title: "London Firestore + Cloud Run",
      description:
        "Data pinned to europe-west2 (London, UK) with strict default-deny rules, automated GDPR export/erasure, Stripe UK subscriptions, and Firebase App Hosting on Cloud Run.",
      stack: ["Firestore Rules", "europe-west2", "Firebase App Hosting", "Stripe UK"],
    },
  ],
  whyItMattersTitle: "Why building a lean B2B SaaS sharpens our client architecture",
  whyItMattersBody:
    "Shipping and operating Benchfolio proves Ethereal Technologies can design low-ops serverless systems that stay secure, compliant, and cost-efficient without a dedicated platform team. Every boundary, cryptographic check, and GDPR workflow mirrors the standards we apply to client engagements.",
  whyItMattersPoints: [
    "Strict zero-client-SDK SSR boundaries and default-deny rules preventing credential or data leaks",
    "Practical UK GDPR compliance: London-pinned storage, zero private-link tracking, and self-serve erasure",
    "Lean serverless unit economics with automated Playwright and accessibility regression gates",
  ],
  caseStudy: {
    id: "benchfolio",
    sector: "Self-Serve B2B SaaS",
    role: "Principal Architect & Builder",
    period: "2026 – Present",
    headline: "Zero-Login SSR Portals & Tamper-Evident Scope Approvals",
    metrics: [
      { value: "Zero Client SDK", label: "Strict SSR Admin-only boundary" },
      { value: "SHA-256", label: "Signed change-order audit records" },
      { value: "europe-west2", label: "UK Firestore & Storage residency" },
    ],
    challenge:
      "Let commissioning clients inspect private build progress and sign scope variations with zero account creation, without exposing Firestore credentials or leaking PIN-locked titles to link crawlers.",
    solution:
      "Built on Next.js App Router SSR (Cloud Run) with Firebase Admin SDK isolation, AES-256-GCM magic links, scrypt PIN verification with signed HttpOnly cookies, and automated Playwright + accessibility checks.",
    impact:
      "Low-ops serverless SaaS with self-serve GDPR JSON export/erasure, zero-commission BYO payments, and tamper-evident A4 handover dossiers ready to scale without ongoing ops overhead.",
    domains: ["cloud", "fullstack"],
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Firebase App Hosting",
      "Cloud Run",
      "Firestore Rules",
      "Stripe UK",
    ],
  },
};
