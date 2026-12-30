import { Show, type Component } from "solid-js";
import { useInRouter, useLocation } from "@solidjs/router";
import { AGORA } from "../data/agora";
import { BENCHFOLIO } from "../data/benchfolio";
import { SITE } from "../data/site";
import { ExternalLinkIcon, GithubIcon, LinkedinIcon } from "./Icons";

export const SiteFooter: Component = () => {
  const inRouter = useInRouter();
  const location = inRouter ? useLocation() : undefined;

  const pathname = () => location?.pathname ?? "/";
  const isAgoraRoute = () => pathname() === "/agora" || pathname().startsWith("/agora/");
  const isBenchfolioRoute = () =>
    pathname() === "/benchfolio" || pathname().startsWith("/benchfolio/");

  return (
    <footer class="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--surface-header)] backdrop-blur-md py-8 px-5 text-xs text-[var(--text-secondary)]">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div class="flex flex-col gap-1">
          <p class="m-0 font-medium text-[var(--text-primary)]">
            © {SITE.copyrightYear} {SITE.legalName} · Company No. {SITE.companyNumber} · VAT{" "}
            {SITE.vatNumber} · {SITE.location}
          </p>
          <p class="m-0">
            Principal-led engineering consultancy &amp; studio behind{" "}
            <Show
              when={!isBenchfolioRoute()}
              fallback={
                <a href="/benchfolio" class="text-[var(--accent-secondary-text)] hover:underline">
                  Benchfolio
                </a>
              }
            >
              <a href="/agora" class="text-[var(--accent-text)] hover:underline">
                Agora
              </a>
            </Show>
            <Show when={!isAgoraRoute() && !isBenchfolioRoute()}>
              {" "}
              and{" "}
              <a href="/benchfolio" class="text-[var(--accent-secondary-text)] hover:underline">
                Benchfolio
              </a>
            </Show>
            .
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-x-1 gap-y-0">
          <a
            href="/work"
            class="inline-flex items-center min-h-11 px-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
          >
            Case Studies
          </a>
          <a
            href="/about"
            class="inline-flex items-center min-h-11 px-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
          >
            About
          </a>
          <a
            href="/contact"
            class="inline-flex items-center min-h-11 px-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
          >
            Contact
          </a>
          <Show when={!isBenchfolioRoute()}>
            <a
              href={AGORA.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 min-h-11 px-2 text-[var(--accent-text)] hover:underline no-underline"
            >
              <span>Agora Cleaning</span>
              <ExternalLinkIcon class="w-3 h-3 shrink-0" />
            </a>
          </Show>
          <Show when={!isAgoraRoute()}>
            <a
              href={BENCHFOLIO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 min-h-11 px-2 text-[var(--accent-secondary-text)] hover:underline no-underline"
            >
              <span>Benchfolio</span>
              <ExternalLinkIcon class="w-3 h-3 shrink-0" />
            </a>
          </Show>
          <span aria-hidden="true" class="opacity-40 px-1">
            ·
          </span>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ethereal Technologies on GitHub"
            class="inline-flex items-center gap-1.5 min-h-11 px-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
          >
            <GithubIcon class="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={SITE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jack Jefferies on LinkedIn"
            class="inline-flex items-center gap-1.5 min-h-11 px-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
          >
            <LinkedinIcon class="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
