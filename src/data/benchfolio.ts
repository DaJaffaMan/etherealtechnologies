import type { ServiceDomainId } from "./services";

export interface BenchfolioHighlight {
  readonly label: string;
  readonly value: string;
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
  readonly statusBadge: string;
  readonly websiteUrl: string;
  readonly llmsUrl: string;
  readonly headline: string;
  readonly summary: string;
  readonly highlights: readonly BenchfolioHighlight[];
  readonly stack: readonly string[];
  readonly caseStudy: BenchfolioCaseStudy;
}

export const BENCHFOLIO: BenchfolioData = {
  name: "Benchfolio",
  eyebrow: "Also Built by the Studio · Self-Serve SaaS",
  statusBadge: "Live SaaS · UK Data Residency (europe-west2)",
  websiteUrl: "https://benchfolio.studio/",
  llmsUrl: "https://benchfolio.studio/llms.txt",
  headline: "Benchfolio — Zero-login client portals & tamper-evident scope approvals",
  summary:
    "A self-serve SaaS platform for UK bespoke workshops that replaces buried WhatsApp threads with private build dossiers. Engineered on serverless Firebase App Hosting and Cloud Run with strict zero-client-SDK SSR boundaries, AES-256-GCM magic links, and SHA-256 change-order audit trails — proving lean, low-ops B2B SaaS delivery.",
  highlights: [
    { label: "SSR Boundary", value: "Zero Client SDK" },
    { label: "Audit Integrity", value: "SHA-256 Signed" },
    { label: "Data Residency", value: "UK europe-west2" },
  ],
  stack: [
    "Next.js App Router",
    "TypeScript",
    "Firebase App Hosting",
    "Cloud Run",
    "Firestore Rules",
    "Stripe UK",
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
