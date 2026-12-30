import { afterEach, describe, expect, it } from "vitest";
import { flush } from "solid-js";
import { render } from "@solidjs/web";
import { memoryHistory } from "@solidjs/router";
import { SiteLayout } from "../components/SiteLayout";
import { AGORA } from "../data/agora";
import { BENCHFOLIO } from "../data/benchfolio";
import { AGORA_FAQS, BENCHFOLIO_FAQS, HOME_FAQS } from "../data/faqs";
import { ENGAGEMENT_MODELS, SERVICE_PILLARS } from "../data/services";
import {
  buildAboutGraph,
  buildAgoraGraph,
  buildBenchfolioGraph,
  buildContactGraph,
  buildHomeGraph,
  buildWorkGraph,
  SCHEMA_IDS,
  SITE,
} from "../data/site";
import { createAppRouter } from "../router";
import { CASE_STUDIES, TRACK_RECORD } from "../data/work";

describe("Ethereal Technologies pages & routing", () => {
  let dispose: (() => void) | undefined;

  afterEach(() => {
    dispose?.();
    dispose = undefined;
    document.body.innerHTML = "";
  });

  function mountRoute(initialPath: string): HTMLElement {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const Router = createAppRouter(memoryHistory(initialPath));
    dispose = render(
      () => <Router>{(props) => <SiteLayout>{props.children}</SiteLayout>}</Router>,
      host
    );
    flush();
    return host;
  }

  it("renders HomePage with availability, engagement models, Agora screens, and active Home nav", () => {
    const host = mountRoute("/");

    expect(host.querySelector("h1")?.textContent).toContain("We architect resilient systems");
    expect(host.textContent).toContain("Available for select Q1/Q2 engagements");
    expect(host.textContent).toContain("Architecture & Modernisation Audit");
    expect(host.textContent).toContain("Embedded Principal Delivery");
    expect(host.textContent).toContain("Zero-to-One Product & Platform Build");

    const auditCta = host.querySelector(
      'a[href="/contact?engagement=Legacy%20System%20Modernisation"]'
    );
    expect(auditCta).not.toBeNull();

    expect(host.querySelector('img[src="/agora-icon.webp"]')).not.toBeNull();
    expect(host.querySelector('img[src="/profile.webp"]')).not.toBeNull();
    expect(host.querySelector('img[src="/agora-screens/light/cleaner-profile.webp"]')).not.toBeNull();
    expect(host.querySelector('img[src="/agora-screens/dark/cleaner-profile.webp"]')).not.toBeNull();

    // Secondary Benchfolio studio product card
    expect(host.textContent).toContain(BENCHFOLIO.eyebrow);
    expect(host.textContent).toContain("Zero Client SDK");
    expect(host.textContent).toContain("SHA-256 Signed");
    expect(host.textContent).toContain("UK europe-west2");
    expect(host.querySelector('a[href="/benchfolio"]')).not.toBeNull();
    expect(host.querySelector(`a[href="${BENCHFOLIO.websiteUrl}"]`)).not.toBeNull();

    // Home FAQs & footer corporate metadata
    const faqSummaries = Array.from(host.querySelectorAll("details.faq-item > summary"));
    expect(faqSummaries.length).toBe(HOME_FAQS.length);
    expect(host.textContent).toContain(HOME_FAQS[0]!.question);
    expect(host.textContent).toContain("Agora & Benchfolio");
    expect(host.textContent).toContain("ring-fenced sprint capacity");
    expect(host.querySelector("footer")?.textContent).toContain(SITE.companyNumber);
    expect(host.querySelector("footer")?.textContent).toContain(SITE.vatNumber);
    expect(host.querySelector("footer")?.textContent).toContain("Benchfolio");

    const homeNav = host.querySelector('nav[aria-label="Primary"] a[href="/"]');
    expect(homeNav?.getAttribute("aria-current")).toBe("page");
  });

  it("renders AgoraPage with 3 theme-aware app screens, trust pillars, and interactive blueprint", () => {
    const host = mountRoute("/agora");

    expect(host.querySelector("h1")?.textContent).toContain("Agora - Built & operated in-house");
    const links = Array.from(host.querySelectorAll("a"));
    const websiteLink = links.find((a) => a.getAttribute("href") === AGORA.websiteUrl);
    const playLink = links.find((a) => a.getAttribute("href") === AGORA.playStoreUrl);
    expect(websiteLink).toBeDefined();
    expect(playLink).toBeDefined();

    expect(host.querySelector('img[src="/agora-icon.webp"]')).not.toBeNull();

    // 3 light+dark mobile screens
    expect(host.querySelector('img[src="/agora-screens/dark/cleaner-profile.webp"]')).not.toBeNull();
    expect(host.querySelector('img[src="/agora-screens/dark/live-tracker.webp"]')).not.toBeNull();
    expect(host.querySelector('img[src="/agora-screens/dark/payout-settings.webp"]')).not.toBeNull();

    // Agora FAQs
    const faqSummaries = Array.from(host.querySelectorAll("details.faq-item > summary"));
    expect(faqSummaries.length).toBe(AGORA_FAQS.length);
    expect(host.textContent).toContain(AGORA_FAQS[0]!.question);

    // Trust pillars
    expect(host.textContent).toContain("Protected with Stripe & 48h Spotless Guarantee");
    expect(host.textContent).toContain("48h Spotless Guarantee & Photo Proof");
    expect(host.textContent).toContain("£0 Per-Lead Fees · Flat 10% Commission");
    expect(host.textContent).toContain("Encrypted Time-Windowed Lockbox Access");

    // Interactive architecture blueprint node selection
    const neo4jBtn = Array.from(
      host.querySelectorAll<HTMLButtonElement>(
        '[aria-label="Agora system architecture components"] button'
      )
    ).find((btn) => btn.textContent?.includes("Neo4j Graph"));
    expect(neo4jBtn).toBeDefined();
    expect(neo4jBtn?.getAttribute("aria-pressed")).toBe("false");

    neo4jBtn?.click();
    flush();

    expect(neo4jBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(host.textContent).toContain("Connected Marketplace Graph DB");
    expect(host.textContent).toContain("Fast Cypher traversal");
  });

  it("renders BenchfolioPage with logo, contextual links, FAQs, active nav, and interactive blueprint", () => {
    const host = mountRoute("/benchfolio");

    expect(host.querySelector("h1")?.textContent).toContain(
      "Benchfolio - Built & operated in-house"
    );
    expect(host.querySelector('img[src="/benchfolio-icon.svg"]')).not.toBeNull();

    const benchfolioNav = host.querySelector('nav[aria-label="Primary"] a[href="/benchfolio"]');
    expect(benchfolioNav?.getAttribute("aria-current")).toBe("page");

    const links = Array.from(host.querySelectorAll("a"));
    expect(links.some((a) => a.getAttribute("href") === BENCHFOLIO.websiteUrl)).toBe(true);
    expect(links.some((a) => a.getAttribute("href") === BENCHFOLIO.toolsUrl)).toBe(true);
    expect(links.some((a) => a.getAttribute("href") === BENCHFOLIO.workshopsUrl)).toBe(true);
    expect(links.some((a) => a.getAttribute("href") === BENCHFOLIO.walnutDemoUrl)).toBe(true);

    const faqSummaries = Array.from(host.querySelectorAll("details.faq-item > summary"));
    expect(faqSummaries.length).toBe(BENCHFOLIO_FAQS.length);
    expect(host.textContent).toContain(BENCHFOLIO_FAQS[0]!.question);

    const cryptoBtn = Array.from(
      host.querySelectorAll<HTMLButtonElement>(
        '[aria-label="Benchfolio system architecture components"] button'
      )
    ).find((btn) => btn.textContent?.includes("SHA-256 Variation Log"));
    expect(cryptoBtn).toBeDefined();
    expect(cryptoBtn?.getAttribute("aria-pressed")).toBe("false");

    cryptoBtn?.click();
    flush();

    expect(cryptoBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(host.textContent).toContain("Tamper-Evident Scope Approvals & A4 Print");
    expect(host.textContent).toContain("deterministic SHA-256 digest");
  });

  it("renders WorkPage with quantified metrics, reactive filtering, and track record disclosure", () => {
    const host = mountRoute("/work");

    expect(host.querySelector("h1")?.textContent).toContain("Selected Client Engagements");
    expect(host.querySelectorAll("[data-client-case-studies] article").length).toBe(5);
    expect(host.querySelector('[data-studio-build="benchfolio"]')).not.toBeNull();
    expect(host.textContent).toContain("5 Months");
    expect(host.textContent).toContain("Days → Hours");
    expect(host.textContent).toContain("18 Months");
    expect(host.textContent).toContain("Zero Client SDK");
    expect(host.textContent).toContain("SHA-256");
    expect(host.textContent).toContain("europe-west2");
    expect(host.querySelector('a[href="/benchfolio"]')).not.toBeNull();

    const cloudFilterBtn = Array.from(host.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Cloud & IaC")
    );
    expect(cloudFilterBtn).toBeDefined();
    cloudFilterBtn?.click();
    flush();

    expect(cloudFilterBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelectorAll("[data-client-case-studies] article").length).toBe(3);
    expect(host.querySelector('[data-studio-build="benchfolio"]')).not.toBeNull();

    const leadershipFilterBtn = Array.from(host.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Leadership")
    );
    expect(leadershipFilterBtn).toBeDefined();
    leadershipFilterBtn?.click();
    flush();

    expect(leadershipFilterBtn?.getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelector('[data-studio-build="benchfolio"]')).toBeNull();

    const disclosureBtn = host.querySelector<HTMLButtonElement>(
      'button[aria-controls="track-record-panel"]'
    );
    const panel = host.querySelector<HTMLElement>("#track-record-panel");
    expect(disclosureBtn?.getAttribute("aria-expanded")).toBe("false");
    expect(panel?.hasAttribute("hidden")).toBe(true);

    disclosureBtn?.click();
    flush();

    expect(disclosureBtn?.getAttribute("aria-expanded")).toBe("true");
    expect(panel?.hasAttribute("hidden")).toBe(false);
    expect(panel?.textContent).toContain("Nominet");
    expect(panel?.textContent).toContain("Northrop Grumman");
    expect(disclosureBtn?.textContent).toContain(`${TRACK_RECORD.length} Engagements`);
  });

  it("pre-selects Engagement Type on /contact from the ?engagement query parameter", () => {
    const host = mountRoute("/contact?engagement=Legacy+System+Modernisation");

    const select = host.querySelector<HTMLSelectElement>("#engagement-type");
    expect(select?.value).toBe("Legacy System Modernisation");
    expect(host.textContent).toContain("Available for select Q1/Q2 engagements");
  });

  it("renders AboutPage with Jack Jefferies profile, WebP avatar, UK company details, and certifications", () => {
    const host = mountRoute("/about");

    expect(host.querySelector("h1")?.textContent).toContain("principal-level software engineering");
    expect(host.querySelector('img[src="/profile.webp"]')).not.toBeNull();
    expect(host.textContent).toContain("Jack Jefferies");
    expect(host.textContent).toContain(SITE.companyNumber);
    expect(host.textContent).toContain(SITE.vatNumber);
    expect(host.textContent).toContain("AWS Solutions Architect Associate");
    expect(host.textContent).toContain("Google Cloud Certified Developer");
    expect(host.textContent).toContain("Benchfolio");
    expect(host.querySelector('main a[href="/benchfolio"]')).not.toBeNull();
    expect(host.querySelector(`a[href="${BENCHFOLIO.websiteUrl}"]`)).not.toBeNull();
  });

  it("renders NotFoundPage for unmatched routes", () => {
    const host = mountRoute("/non-existent-route");

    expect(host.querySelector("h1")?.textContent).toContain("Page not found");
    expect(host.textContent).toContain("HTTP 404");
  });

  it("builds @id-linked JSON-LD @graph schemas across all 6 routes", () => {
    const home = buildHomeGraph(HOME_FAQS);
    expect(home["@graph"]).toHaveLength(4);
    const homeOrg = home["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.organization);
    expect(homeOrg?.vatID).toBe("GB291330321");
    expect(homeOrg?.sameAs).toContain(SITE.companiesHouseUrl);
    expect(Array.isArray(homeOrg?.subOrganization)).toBe(true);
    expect(homeOrg?.subOrganization).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "Organization",
          "@id": SCHEMA_IDS.agoraOrg,
          name: "Agora Cleaning",
          url: "https://agora.cleaning/",
          parentOrganization: { "@id": SCHEMA_IDS.organization },
        }),
        expect.objectContaining({
          "@type": "Organization",
          "@id": SCHEMA_IDS.benchfolioOrg,
          name: "Benchfolio",
          url: "https://benchfolio.studio/",
          parentOrganization: { "@id": SCHEMA_IDS.organization },
        }),
      ])
    );
    expect(Array.isArray(homeOrg?.brand)).toBe(true);
    expect(homeOrg?.brand).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "Brand",
          name: "Agora",
          url: "https://agora.cleaning/",
          logo: `${SITE.baseUrl}/agora-icon.webp`,
        }),
        expect.objectContaining({
          "@type": "Brand",
          name: "Benchfolio",
          url: "https://benchfolio.studio/",
          logo: `${SITE.baseUrl}/benchfolio-icon.svg`,
        }),
      ])
    );
    expect(Array.isArray(homeOrg?.owns)).toBe(true);
    expect(homeOrg?.owns).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@id": SCHEMA_IDS.agora,
          url: "https://agora.cleaning/",
          creator: { "@id": SCHEMA_IDS.organization },
        }),
        expect.objectContaining({
          "@type": "SoftwareApplication",
          "@id": SCHEMA_IDS.benchfolio,
          name: "Benchfolio",
          applicationCategory: "BusinessApplication",
          url: "https://benchfolio.studio/",
          creator: { "@id": SCHEMA_IDS.organization },
        }),
      ])
    );
    expect(JSON.stringify(homeOrg?.subjectOf)).toContain(`${SITE.baseUrl}/llms.txt`);
    expect(JSON.stringify(homeOrg?.subjectOf)).toContain(`${SITE.baseUrl}/llms-full.txt`);
    expect(JSON.stringify(home)).toContain("11274880");
    const homeFaq = home["@graph"]?.find((n) => n["@type"] === "FAQPage");
    expect(homeFaq?.mainEntity).toHaveLength(HOME_FAQS.length);

    const agora = buildAgoraGraph(AGORA_FAQS);
    expect(agora["@graph"]).toHaveLength(6);
    expect(JSON.stringify(agora)).not.toContain("benchfolio.studio");
    const agoraParentOrg = agora["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.organization);
    expect(agoraParentOrg?.subOrganization).toEqual({ "@id": SCHEMA_IDS.agoraOrg });
    const agoraOrg = agora["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.agoraOrg);
    expect(agoraOrg).toMatchObject({
      "@type": "Organization",
      "@id": "https://agora.cleaning/#organization",
      name: "Agora Cleaning",
      url: "https://agora.cleaning/",
      parentOrganization: { "@id": SCHEMA_IDS.organization },
    });
    const agoraWebsite = agora["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.agoraWebsite);
    expect(agoraWebsite).toMatchObject({
      "@type": "WebSite",
      "@id": "https://agora.cleaning/#website",
      name: "Agora",
      url: "https://agora.cleaning/",
      publisher: { "@id": SCHEMA_IDS.agoraOrg },
    });
    const agoraApp = agora["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.agora);
    expect(agoraApp?.name).toBe("Agora Cleaning Platform");
    expect(agoraApp?.url).toBe("https://agora.cleaning/");
    expect(agoraApp?.creator).toEqual({ "@id": SCHEMA_IDS.organization });
    expect(agoraApp?.provider).toEqual({ "@id": SCHEMA_IDS.agoraOrg });
    expect(agoraApp?.isPartOf).toEqual({ "@id": SCHEMA_IDS.agoraWebsite });
    const agoraFaq = agora["@graph"]?.find((n) => n["@type"] === "FAQPage");
    expect(agoraFaq?.mainEntity).toHaveLength(AGORA_FAQS.length);

    const benchfolio = buildBenchfolioGraph(BENCHFOLIO_FAQS);
    expect(benchfolio["@graph"]).toHaveLength(6);
    expect(JSON.stringify(benchfolio)).not.toContain("agora.cleaning");
    const benchfolioParentOrg = benchfolio["@graph"]?.find(
      (n) => n["@id"] === SCHEMA_IDS.organization
    );
    expect(benchfolioParentOrg?.subOrganization).toEqual({ "@id": SCHEMA_IDS.benchfolioOrg });
    expect(benchfolioParentOrg?.owns).toEqual({ "@id": SCHEMA_IDS.benchfolio });
    const benchfolioBreadcrumb = benchfolio["@graph"]?.find(
      (n) => n["@type"] === "BreadcrumbList"
    );
    expect(benchfolioBreadcrumb?.itemListElement).toHaveLength(2);
    const benchfolioOrg = benchfolio["@graph"]?.find(
      (n) => n["@id"] === SCHEMA_IDS.benchfolioOrg
    );
    expect(benchfolioOrg).toMatchObject({
      "@type": "Organization",
      "@id": "https://benchfolio.studio/#organization",
      name: "Benchfolio",
      url: "https://benchfolio.studio/",
      parentOrganization: { "@id": SCHEMA_IDS.organization },
    });
    const benchfolioWebsite = benchfolio["@graph"]?.find(
      (n) => n["@id"] === SCHEMA_IDS.benchfolioWebsite
    );
    expect(benchfolioWebsite).toMatchObject({
      "@type": "WebSite",
      "@id": "https://benchfolio.studio/#website",
      name: "Benchfolio",
      url: "https://benchfolio.studio/",
      publisher: { "@id": SCHEMA_IDS.benchfolioOrg },
    });
    const benchfolioApp = benchfolio["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.benchfolio);
    expect(benchfolioApp).toMatchObject({
      "@type": "SoftwareApplication",
      "@id": "https://benchfolio.studio/#software",
      name: "Benchfolio",
      url: "https://benchfolio.studio/",
      image: `${SITE.baseUrl}/benchfolio-icon.svg`,
      creator: { "@id": SCHEMA_IDS.organization },
      publisher: { "@id": SCHEMA_IDS.organization },
      provider: { "@id": SCHEMA_IDS.benchfolioOrg },
      isPartOf: { "@id": SCHEMA_IDS.benchfolioWebsite },
    });
    const benchfolioFaq = benchfolio["@graph"]?.find((n) => n["@type"] === "FAQPage");
    expect(benchfolioFaq?.mainEntity).toHaveLength(BENCHFOLIO_FAQS.length);

    const work = buildWorkGraph();
    expect(work["@graph"]).toHaveLength(2);
    expect(JSON.stringify(work)).toContain("Costain Group PLC");

    const about = buildAboutGraph();
    expect(about["@graph"]).toHaveLength(3);
    const person = about["@graph"]?.find((n) => n["@id"] === SCHEMA_IDS.founder);
    expect(person?.worksFor).toEqual({ "@id": SCHEMA_IDS.organization });
    expect(person?.image).toBe(`${SITE.baseUrl}/profile.webp`);

    const contact = buildContactGraph();
    expect(contact["@graph"]).toHaveLength(2);
    expect(JSON.stringify(contact)).toContain(SITE.email);
  });

  it("enforces canonical trailing-slash Agora URLs, natural anchor text, and tap targets across routes", () => {
    const expectedAgoraLinks: ReadonlyArray<readonly [string, string]> = [
      ["https://agora.cleaning/", "Agora Cleaning"],
      ["https://search.agora.cleaning/", "Find Independent Local Cleaners"],
      ["https://agora.cleaning/how-it-works/", "How Agora Works"],
      [
        "https://agora.cleaning/guides/how-much-does-a-cleaner-cost-uk/",
        "UK Cleaner Cost Guide",
      ],
      ["https://agora.cleaning/become-a-cleaner/", "Become an Independent Cleaner"],
      ["https://agora.cleaning/ask-ai/", "Book via ChatGPT, Claude & Gemini (Ask AI & MCP)"],
    ];

    const agoraHost = mountRoute("/agora");
    for (const [href, anchorText] of expectedAgoraLinks) {
      const matching = Array.from(agoraHost.querySelectorAll("a")).filter(
        (a) => a.getAttribute("href") === href
      );
      expect(matching.length).toBeGreaterThanOrEqual(1);
      expect(matching.some((a) => a.textContent?.trim() === anchorText)).toBe(true);
    }
    dispose?.();
    dispose = undefined;
    document.body.innerHTML = "";

    const trailingSlashAgoraPattern =
      /^https:\/\/(?:[a-z0-9-]+\.)?agora\.cleaning(?:\/[^?#]*\/|\/)(?:[?#].*)?$/;
    const disallowedAnchorTexts = new Set([
      "agora.cleaning",
      "visit agora.cleaning",
      "visit homepage",
      "website",
      "docs",
      "docs ↗",
    ]);

    for (const routePath of ["/", "/agora", "/work", "/about", "/contact"]) {
      const routeHost = document.createElement("div");
      document.body.appendChild(routeHost);
      const Router = createAppRouter(memoryHistory(routePath));
      const unmountRoute = render(
        () => <Router>{(props) => <SiteLayout>{props.children}</SiteLayout>}</Router>,
        routeHost
      );
      flush();

      const agoraAnchors = Array.from(routeHost.querySelectorAll('a[href*="agora.cleaning"]'));
      expect(agoraAnchors.length).toBeGreaterThanOrEqual(1);

      for (const anchor of agoraAnchors) {
        const href = anchor.getAttribute("href") ?? "";
        const rel = anchor.getAttribute("rel") ?? "";
        const text = anchor.textContent?.trim() ?? "";

        expect(href).toMatch(trailingSlashAgoraPattern);
        expect(href).not.toContain("www.agora.cleaning");
        expect(href).not.toContain("/signup/");
        expect(rel).toContain("noopener");
        expect(rel).toContain("noreferrer");
        expect(rel).not.toMatch(/\b(nofollow|ugc|sponsored)\b/i);
        expect(disallowedAnchorTexts.has(text.toLowerCase())).toBe(false);
        expect(anchor.className).toContain("min-h-11");
      }

      unmountRoute();
      document.body.innerHTML = "";
    }
  });

  it("syncs aria-expanded on the mobile Menu button with #site-menu popover toggle events", () => {
    const host = mountRoute("/");
    const menuBtn = host.querySelector<HTMLButtonElement>("button.menu-button");
    const menuEl = host.querySelector<HTMLUListElement>("#site-menu");

    expect(menuBtn).not.toBeNull();
    expect(menuEl).not.toBeNull();
    expect(menuBtn?.getAttribute("aria-expanded")).toBe("false");

    const openEvent = new Event("toggle");
    Object.defineProperty(openEvent, "newState", { value: "open" });
    menuEl?.dispatchEvent(openEvent);
    flush();

    expect(menuBtn?.getAttribute("aria-expanded")).toBe("true");

    const closeEvent = new Event("toggle");
    Object.defineProperty(closeEvent, "newState", { value: "closed" });
    menuEl?.dispatchEvent(closeEvent);
    flush();

    expect(menuBtn?.getAttribute("aria-expanded")).toBe("false");
  });

  it("contains zero stale legal or unlaunched Agora copy in DOM, data, FAQs, or JSON-LD", () => {
    const agoraHost = mountRoute("/agora");
    const corpus = [
      agoraHost.textContent ?? "",
      JSON.stringify(AGORA),
      JSON.stringify(AGORA_FAQS),
      JSON.stringify(buildAgoraGraph(AGORA_FAQS)),
    ].join("\n");

    expect(corpus).not.toMatch(/\bescrow\b/i);
    expect(corpus).not.toMatch(/\bour cleaners\b/i);
    expect(corpus).not.toMatch(/\bagenc(y|ies)\b/i);
    expect(corpus).not.toMatch(/£500|100% of the booking fee/i);
    expect(corpus).not.toMatch(/commercial cleaning|multi-cleaner|certified cleaning report/i);
  });

  it("keeps Agora and Benchfolio strictly separated on their dedicated product pages", () => {
    const agoraHost = mountRoute("/agora");
    expect(agoraHost.querySelectorAll('a[href*="benchfolio.studio"]').length).toBe(0);
    expect(agoraHost.querySelectorAll('main a[href="/benchfolio"]').length).toBe(0);
    expect(agoraHost.querySelectorAll('footer a[href="/benchfolio"]').length).toBe(0);
    dispose?.();
    dispose = undefined;
    document.body.innerHTML = "";

    const benchfolioHost = mountRoute("/benchfolio");
    expect(benchfolioHost.querySelectorAll('a[href*="agora.cleaning"]').length).toBe(0);
    expect(benchfolioHost.querySelectorAll('main a[href="/agora"]').length).toBe(0);
    expect(benchfolioHost.querySelectorAll('footer a[href="/agora"]').length).toBe(0);
  });

  it("enforces canonical Benchfolio URLs, rel hygiene, and natural anchor text across routes", () => {
    const allowedBenchfolioUrls = new Set([
      "https://benchfolio.studio/",
      "https://benchfolio.studio/tools",
      "https://benchfolio.studio/workshops",
      "https://benchfolio.studio/demo/walnut-table",
    ]);
    const disallowedAnchorTexts = new Set([
      "benchfolio.studio",
      "https://benchfolio.studio",
      "https://benchfolio.studio/",
      "visit benchfolio.studio",
      "website",
      "click here",
    ]);

    for (const routePath of ["/", "/benchfolio", "/work", "/about", "/contact"]) {
      const routeHost = document.createElement("div");
      document.body.appendChild(routeHost);
      const Router = createAppRouter(memoryHistory(routePath));
      const unmountRoute = render(
        () => <Router>{(props) => <SiteLayout>{props.children}</SiteLayout>}</Router>,
        routeHost
      );
      flush();

      const anchors = Array.from(routeHost.querySelectorAll('a[href*="benchfolio.studio"]'));
      expect(anchors.length).toBeGreaterThanOrEqual(1);

      for (const anchor of anchors) {
        const href = anchor.getAttribute("href") ?? "";
        const rel = anchor.getAttribute("rel") ?? "";
        const text = anchor.textContent?.trim() ?? "";

        expect(allowedBenchfolioUrls.has(href)).toBe(true);
        expect(href).not.toContain("www.benchfolio.studio");
        expect(rel).toContain("noopener");
        expect(rel).toContain("noreferrer");
        expect(rel).not.toMatch(/\b(nofollow|ugc|sponsored)\b/i);
        expect(disallowedAnchorTexts.has(text.toLowerCase())).toBe(false);
        expect(anchor.className).toContain("min-h-11");
      }

      unmountRoute();
      document.body.innerHTML = "";
    }
  });

  it("contains zero em-dashes across rendered routes, data exports, and JSON-LD graphs", () => {
    const dataCorpus = JSON.stringify({
      SITE,
      AGORA,
      BENCHFOLIO,
      HOME_FAQS,
      AGORA_FAQS,
      BENCHFOLIO_FAQS,
      SERVICE_PILLARS,
      ENGAGEMENT_MODELS,
      CASE_STUDIES,
      TRACK_RECORD,
      homeGraph: buildHomeGraph(HOME_FAQS),
      agoraGraph: buildAgoraGraph(AGORA_FAQS),
      benchfolioGraph: buildBenchfolioGraph(BENCHFOLIO_FAQS),
      workGraph: buildWorkGraph(),
      aboutGraph: buildAboutGraph(),
      contactGraph: buildContactGraph(),
    });
    expect(dataCorpus).not.toContain("\u2014");

    for (const routePath of ["/", "/agora", "/benchfolio", "/work", "/about", "/contact"]) {
      const routeHost = document.createElement("div");
      document.body.appendChild(routeHost);
      const Router = createAppRouter(memoryHistory(routePath));
      const unmountRoute = render(
        () => <Router>{(props) => <SiteLayout>{props.children}</SiteLayout>}</Router>,
        routeHost
      );
      flush();

      expect(routeHost.innerHTML).not.toContain("\u2014");
      expect(routeHost.innerHTML).not.toMatch(/&mdash;|&#8212;/i);

      unmountRoute();
      document.body.innerHTML = "";
    }
  });
});
