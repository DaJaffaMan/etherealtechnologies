import { For, Show, type Component } from "solid-js";
import { BENCHFOLIO } from "../data/benchfolio";
import { BENCHFOLIO_FAQS } from "../data/faqs";
import { buildBenchfolioGraph, SITE } from "../data/site";
import { BenchfolioArchitectureBlueprint } from "../components/BenchfolioArchitectureBlueprint";
import { BenchfolioPreviewCard } from "../components/BenchfolioPreviewCard";
import { FaqSection } from "../components/FaqSection";
import { ArrowRightIcon, CheckIcon, ExternalLinkIcon } from "../components/Icons";
import { SeoHead } from "../components/SeoHead";

const HIGHLIGHT_DOT_CLASSES = [
  "status-dot-sky",
  "status-dot-emerald",
  "status-dot-amber",
  "status-dot-emerald",
] as const;

const PILLAR_PILL_CLASSES = [
  "glass-pill-sky",
  "glass-pill-emerald",
  "glass-pill-amber",
  "glass-pill-emerald",
] as const;

export const BenchfolioPage: Component = () => {
  return (
    <div class="page-enter">
      <SeoHead
        title={`Benchfolio - Studio Product & Architecture | ${SITE.name}`}
        description="Explore Benchfolio, a self-serve serverless SaaS for UK bespoke workshops delivering Workshop Showrooms, zero-login Client Folios, and SHA-256 scope approvals, built and operated in-house by Ethereal Technologies."
        path="/benchfolio"
        ogImageAlt="Benchfolio - Zero-login Client Folios and Workshop Showrooms built by Ethereal Technologies Ltd"
        jsonLd={buildBenchfolioGraph(BENCHFOLIO_FAQS)}
      />

      {/* Hero */}
      <section class="hero-backdrop pt-12 pb-12 px-5">
        <div class="max-w-5xl mx-auto">
          <div class="flex items-center gap-3 mb-4">
            <img
              src={BENCHFOLIO.iconPath}
              alt="Benchfolio logo"
              width="48"
              height="48"
              decoding="async"
              class="w-12 h-12 rounded-2xl object-cover border border-[var(--border-accent-strong)] shadow-[0_0_20px_-4px_var(--shadow-cta)]"
            />
            <div>
              <p class="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)] m-0">
                {BENCHFOLIO.tagline}
              </p>
              <div class="mt-1.5 flex flex-wrap gap-2">
                <span class="glass-pill glass-pill-emerald !py-0.5 !px-2.5 !text-[11px] font-mono">
                  <span class="status-dot-emerald" aria-hidden="true" />
                  <span>Live SaaS</span>
                </span>
                <span class="glass-pill glass-pill-sky !py-0.5 !px-2.5 !text-[11px]">
                  <span class="status-dot-sky" aria-hidden="true" />
                  <span>Zero-Login SSR</span>
                </span>
                <span class="glass-pill glass-pill-amber !py-0.5 !px-2.5 !text-[11px]">
                  <span class="status-dot-amber" aria-hidden="true" />
                  <span>UK europe-west2</span>
                </span>
              </div>
            </div>
          </div>

          <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12]">
            Benchfolio - Built &amp; operated in-house
          </h1>

          <p class="mt-4 text-base sm:text-lg max-w-2xl leading-relaxed text-[var(--text-secondary)]">
            {BENCHFOLIO.lead}
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              href={BENCHFOLIO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
            >
              <span>Benchfolio</span>
              <ExternalLinkIcon class="w-4 h-4 shrink-0" />
            </a>
            <a
              href={BENCHFOLIO.walnutDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-glass inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
            >
              <span>Try Walnut Table Folio Demo</span>
              <ExternalLinkIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0" />
            </a>
            <a
              href={BENCHFOLIO.toolsUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-glass inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
            >
              <span>Explore UK Workshop Tools</span>
              <ExternalLinkIcon class="w-4 h-4 text-[var(--accent-secondary-text)] shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* Platform Snapshot */}
      <section class="py-8 px-5 reveal-on-scroll">
        <div class="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <For each={BENCHFOLIO.pageHighlights}>
            {(item, idx) => (
              <div class="studio-card studio-card-interactive rounded-2xl p-5">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-xs font-mono text-[var(--accent-text)] uppercase">
                    {item.label}
                  </div>
                  <span
                    class={HIGHLIGHT_DOT_CLASSES[idx() % HIGHLIGHT_DOT_CLASSES.length]}
                    aria-hidden="true"
                  />
                </div>
                <div class="text-lg font-bold mt-1.5 text-[var(--text-primary)]">{item.value}</div>
                <p class="text-xs mt-2 leading-relaxed text-[var(--text-secondary)] m-0">
                  {item.detail}
                </p>
              </div>
            )}
          </For>
        </div>
      </section>

      {/* Live Client Experience Preview */}
      <section class="py-10 px-5 reveal-on-scroll">
        <div class="max-w-5xl mx-auto">
          <div class="mb-6">
            <p class="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)] m-0">
              Live Client Experience
            </p>
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mt-1 text-[var(--text-primary)]">
              From public Showroom enquiry to A4 handover dossier
            </h2>
          </div>

          <div class="studio-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-5">
              <BenchfolioPreviewCard />
            </div>

            <div class="lg:col-span-7 space-y-4">
              <p class="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] m-0">
                Bespoke makers lose hours chasing buried WhatsApp threads, confirming timber
                finishes, and defending late scope changes. Benchfolio replaces fragmented messages
                with a structured, heritage-styled client journey built specifically for UK craft
                workshops.
              </p>

              <ul class="space-y-2.5 list-none p-0 m-0">
                <li class="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                  <CheckIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                  <span>
                    Public Workshop Showrooms with Materials Libraries, completed anonymised builds,
                    and a photo Enquiry Inbox.
                  </span>
                </li>
                <li class="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                  <CheckIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                  <span>
                    Zero-login Client Folios featuring milestone progress, before/after photos, and
                    optional 4-digit scrypt PIN protection.
                  </span>
                </li>
                <li class="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                  <CheckIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                  <span>
                    Printable A4 handover dossiers preserving care guides, dimensions in mm, and
                    SHA-256 verified approval history.
                  </span>
                </li>
              </ul>

              <div class="pt-2 flex flex-wrap gap-3">
                <a
                  href={BENCHFOLIO.walnutDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-primary inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
                >
                  <span>Open Walnut Table Demo</span>
                  <ExternalLinkIcon class="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={BENCHFOLIO.workshopsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-glass inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
                >
                  <span>UK Workshop Directory</span>
                  <ExternalLinkIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product & Security Mechanics */}
      <section class="py-10 px-5 reveal-on-scroll">
        <div class="max-w-5xl mx-auto">
          <div class="mb-6">
            <p class="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)] m-0">
              Security &amp; Product Mechanics
            </p>
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mt-1 text-[var(--text-primary)]">
              Engineered for client privacy, audit integrity, and UK compliance
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <For each={BENCHFOLIO.pillars}>
              {(pillar, idx) => (
                <article class="studio-card studio-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-xs font-mono text-[var(--accent-text)]">{pillar.tag}</span>
                      <span
                        class={[
                          "glass-pill !py-0.5 !px-2.5 !text-[11px] font-mono",
                          PILLAR_PILL_CLASSES[idx() % PILLAR_PILL_CLASSES.length],
                        ]}
                      >
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 class="text-base sm:text-lg font-bold mt-2 text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p class="text-xs sm:text-sm mt-2 leading-relaxed text-[var(--text-secondary)] m-0">
                      {pillar.description}
                    </p>
                  </div>
                  <Show when={pillar.link}>
                    {(link) => (
                      <div class="mt-4 pt-3 border-t border-[var(--border-hairline)]">
                        <a
                          href={link().href}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1.5 min-h-11 py-2 text-sm font-semibold text-[var(--accent-text)] hover:underline no-underline"
                        >
                          <span>{link().label}</span>
                          <ExternalLinkIcon class="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    )}
                  </Show>
                </article>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* Interactive Technical Architecture Blueprint & Summary Layers */}
      <section class="py-10 px-5 reveal-on-scroll">
        <div class="max-w-5xl mx-auto space-y-6">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold uppercase tracking-widest text-[var(--accent-text)] m-0">
                System Architecture
              </p>
              <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mt-1 text-[var(--text-primary)]">
                Zero-client-SDK serverless stack
              </h2>
            </div>
            <a
              href={BENCHFOLIO.workshopsUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-glass inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-full text-sm font-semibold no-underline"
            >
              <span>Browse UK Workshop Directory</span>
              <ExternalLinkIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0" />
            </a>
          </div>

          <BenchfolioArchitectureBlueprint />

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <For each={BENCHFOLIO.architectureLayers}>
              {(layer) => (
                <article class="studio-card rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <div class="text-xs font-mono text-[var(--accent-text)]">
                      {layer.index} / {layer.tag}
                    </div>
                    <h3 class="text-base font-bold mt-2 text-[var(--text-primary)]">
                      {layer.title}
                    </h3>
                    <p class="text-xs sm:text-sm mt-2 leading-relaxed text-[var(--text-secondary)]">
                      {layer.description}
                    </p>
                  </div>
                  <div class="mt-4 pt-3 border-t border-[var(--border-hairline)] flex flex-wrap gap-1.5">
                    <For each={layer.stack}>
                      {(tech) => (
                        <span class="px-2 py-0.5 rounded text-[11px] font-mono studio-surface-subtle text-[var(--text-secondary)]">
                          {tech}
                        </span>
                      )}
                    </For>
                  </div>
                </article>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* Benchfolio Product & Architecture FAQs */}
      <FaqSection
        eyebrow="Benchfolio FAQ"
        heading="Questions about Benchfolio & its architecture"
        items={BENCHFOLIO_FAQS}
        containerClass="max-w-5xl"
      />

      {/* Why it matters for consultancy clients */}
      <section class="py-8 px-5 pb-16 reveal-on-scroll">
        <div class="max-w-5xl mx-auto studio-card-accent rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <h2 class="text-xl sm:text-2xl font-bold text-[var(--text-primary)] m-0">
              {BENCHFOLIO.whyItMattersTitle}
            </h2>
            <p class="text-sm sm:text-base mt-3 leading-relaxed text-[var(--text-secondary)]">
              {BENCHFOLIO.whyItMattersBody}
            </p>
          </div>

          <ul class="space-y-2.5 list-none p-0 m-0">
            <For each={BENCHFOLIO.whyItMattersPoints}>
              {(point) => (
                <li class="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                  <CheckIcon class="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              )}
            </For>
          </ul>

          <div class="pt-2 flex flex-wrap gap-3">
            <a
              href="/contact"
              class="btn-primary inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
            >
              <span>Engage Us on Your Platform</span>
              <ArrowRightIcon class="w-4 h-4" />
            </a>
            <a
              href="/work"
              class="btn-glass inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold no-underline"
            >
              <span>Explore Client Case Studies</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
