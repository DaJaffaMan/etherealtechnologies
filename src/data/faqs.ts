export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "How do Ethereal Technologies' consultancy engagement models work?",
    answer:
      "Engagements are structured around three clear formats depending on your stage: a 1–2 week fixed-scope Architecture & Modernisation Audit, sprint or quarterly Embedded Principal Delivery alongside your team, or milestone-based Zero-to-One Product & Platform Builds. Commercial terms are scoped directly on inquiry rather than behind agency account tiers.",
  },
  {
    question: "Where is Ethereal Technologies registered and who do you work with?",
    answer:
      "Ethereal Technologies Ltd is a UK-registered B2B software consultancy (UK Company No. 11274880, VAT Reg No. GB291330321) based in Bristol, UK. Founder Jack Jefferies works remotely with engineering teams across the UK and internationally, and communicates in English and Japanese (JLPT N3/N4).",
  },
  {
    question: "What core technologies and cloud stacks do you specialise in?",
    answer:
      "Core production expertise spans TypeScript, SolidJS, React/Next.js, Flutter, NestJS/Fastify, Java 21 Spring Boot, GraphQL federated supergraphs, PostgreSQL (OLTP & OLAP star schemas), Neo4j graph modelling, Stripe Connect, and codified AWS and Google Cloud estates using Terraform and Pulumi.",
  },
  {
    question: "How do your in-house products (Agora & Benchfolio) relate to consultancy work?",
    answer:
      "Building our own products keeps our architectural advice grounded in real production trade-offs across payments, cloud costs, and security. Agora (live two-sided UK cleaning marketplace) showcases Flutter, NestJS, GraphQL, Neo4j, and Stripe Connect, while Benchfolio runs as a lean, self-serve serverless SaaS on Firebase App Hosting and Cloud Run with UK data residency (europe-west2) and automated GDPR workflows. Consultancy engagements are always scheduled first with ring-fenced sprint capacity, so neither product competes with active client delivery hours.",
  },
  {
    question: "Can you rescue an external agency MVP or bridge technical leadership in-house?",
    answer:
      "Yes. At Sero, Jack Jefferies served as Lead Engineer and Interim Team Manager for 18 months to transition an external agency MVP onto an autonomous in-house federated GCP supergraph. Similar audits and handovers have cut developer onboarding from days to hours at Homelink and de-risked undocumented monoliths at Costain and Superdry.",
  },
];

export const AGORA_FAQS: readonly FaqItem[] = [
  {
    question: "What is Agora and who built it?",
    answer:
      "Agora is a two-sided UK home cleaning marketplace connecting homeowners, tenants, and hosts with independent local cleaners via web and Google Play. It is designed, built, and operated in-house by Ethereal Technologies Ltd (Company No. 11274880).",
  },
  {
    question: "How do Stripe payment protection and the 48h Spotless Guarantee work?",
    answer:
      "Every booking is Protected with Stripe & 48h Spotless Guarantee: customer payments are pre-authorised and held by Stripe Payments (UK) Ltd (FCA FRN: 900461) until after the clean is completed with timestamped before/after photo checklists, with £0 customer booking fees. The 48-hour Spotless Guarantee (72 hours for end-of-tenancy bookings) covers up to 100% of what the customer paid for the clean.",
  },
  {
    question: "How do Agora's fees for independent cleaners compare with UK lead directories and intermediaries?",
    answer:
      "Independent, self-employed cleaners pay £0 per-lead bidding fees and £0 directory subscriptions, and customers pay £0 booking fees. Standard bookings carry a transparent flat 10% Agora commission (plus 1.5% + 20p Stripe card processing, with 0% Agora commission promo periods), letting independent local cleaners keep ~88% net take-home and 100% of tips instead of losing 30–45% to traditional intermediary mark-ups.",
  },
  {
    question: "How does Agora protect homeowner property access and lockbox codes?",
    answer:
      "Property key-safe and lockbox PINs are end-to-end encrypted, released 30 minutes before arrival for the active booking window, and protected with client screenshot shielding and GPS check-in workflows.",
  },
  {
    question: "What technology architecture powers Agora in production?",
    answer:
      "Agora runs on a cross-platform Flutter client (Android & web), Firebase Authentication with role-isolated JWT claims, a Fastify-backed NestJS Apollo GraphQL API, a Neo4j graph matching database, Stripe Connect multi-party payment pre-authorisation and UK bank payouts, and repeatable Google Cloud infrastructure managed with Terraform.",
  },
];

export const BENCHFOLIO_FAQS: readonly FaqItem[] = [
  {
    question: "What is Benchfolio and who built it?",
    answer:
      "Benchfolio is a self-serve serverless SaaS platform built for independent UK bespoke workshops across joinery, furniture making, jewellery, luthiers, and heritage restoration. It provides public Workshop Showrooms, Materials Libraries, zero-login Client Folios, and SHA-256 variation approvals, and is engineered and operated in-house by Ethereal Technologies Ltd (Company No. 11274880).",
  },
  {
    question: "How do zero-login Client Folios and PIN locks protect client privacy?",
    answer:
      "Clients open their private build dossier straight from an AES-256-GCM encrypted magic link with no account creation or password needed. No Firebase client SDK is shipped to the browser, optional 4-digit PIN locks use scrypt hashing with signed HttpOnly cookies, and link-preview crawlers never receive PIN-protected build titles.",
  },
  {
    question: "How do SHA-256 scope approvals and the 0% payment cut work?",
    answer:
      "When a client accepts a UK VAT-aware quote or approves a mid-build variation, Benchfolio records a deterministic SHA-256 verification hash locking the before and after GBP totals and completion date alongside dual email receipts. Makers bring their own Faster Payments, BACS, or Stripe UK links, so Benchfolio takes 0% commission on client jobs.",
  },
  {
    question: "Where is Benchfolio data stored and how is UK GDPR handled?",
    answer:
      "Cloud Firestore and Firebase Storage reside in europe-west2 (London, UK), while Firebase App Hosting SSR compute runs in europe-west4 (Netherlands, the closest EU region supported by Firebase App Hosting). Private client and brief links run zero third-party tracking, and workshops can trigger self-serve UK GDPR JSON export or account erasure at any time.",
  },
  {
    question: "What technology architecture powers Benchfolio in production?",
    answer:
      "Benchfolio runs on Next.js App Router SSR with TypeScript, a strict server-only Firebase Admin SDK boundary, lockdown Firestore security rules, Firebase App Hosting on Cloud Run, Stripe UK subscription billing, and automated Playwright end-to-end and accessibility test suites.",
  },
];
