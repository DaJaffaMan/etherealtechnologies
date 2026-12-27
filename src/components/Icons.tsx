import type { Component } from "solid-js";
import type { JSX } from "@solidjs/web";

export interface IconProps {
  readonly class?: JSX.ClassValue;
}

export const EtherealMark: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-9 h-9"}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ethereal-crown-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" class="brand-crown-start" />
        <stop offset="100%" class="brand-crown-end" />
      </linearGradient>
      <linearGradient id="ethereal-facet-grad" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" class="brand-facet-start" />
        <stop offset="100%" class="brand-facet-end" />
      </linearGradient>
    </defs>
    <path d="M 32 8 L 51 19 L 32 30 L 13 19 Z" fill="url(#ethereal-crown-grad)" />
    <path d="M 11 22.5 L 29.5 33.2 V 41.5 L 11 30.8 Z" fill="url(#ethereal-facet-grad)" />
    <path d="M 11 36.2 L 29.5 46.9 V 55.2 L 11 44.5 Z" fill="url(#ethereal-facet-grad)" />
    <path d="M 34.5 33.2 L 53 22.5 V 44.5 L 34.5 55.2 Z" fill="var(--text-primary)" />
  </svg>
);

export const BenchfolioMark: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-9 h-9"}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="14" fill="#141210" />
    <path
      d="M 18 7.5 H 46 L 56.5 18 V 46 L 46 56.5 H 18 L 7.5 46 V 18 Z"
      fill="none"
      stroke="#B8863B"
      stroke-width="4.2"
      stroke-linejoin="miter"
    />
    <path
      d="M 17.5 16.5 H 31.9 C 37.9 16.5 40.6 19.4 40.6 23.8 C 40.6 27.6 38.1 29.9 33.9 30.8 C 39.2 31.5 42.4 34.4 42.4 39.2 C 42.4 44.4 38.6 47.5 32.2 47.5 H 17.5 V 44.6 L 19.6 44.3 C 20.7 44.2 21.1 43.7 21.1 42.7 V 21.3 C 21.1 20.3 20.7 19.8 19.6 19.7 L 17.5 19.4 Z M 27.3 19.9 H 30.4 C 33.1 19.9 34.5 21.4 34.5 23.9 C 34.5 26.7 33.0 28.6 29.9 28.6 H 27.3 Z M 27.3 32.8 H 30.6 C 34.4 32.8 36.1 35.0 36.1 38.5 C 36.1 42.1 34.3 44.1 30.6 44.1 H 27.3 Z"
      fill="#F9F7F2"
      fill-rule="evenodd"
    />
    <path d="M 45.8 14.6 L 49.6 18.4 L 45.8 22.2 L 42.0 18.4 Z" fill="#B8863B" />
  </svg>
);

export const MenuIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

export const SunIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

export const MoonIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

export const ArrowRightIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const ExternalLinkIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-3.5 h-3.5"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

export const CheckIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const CopyIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

export const ChevronDownIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const MailIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const PhoneIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const MapPinIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const AwardIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

export const GithubIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

export const LinkedinIcon: Component<IconProps> = (props) => (
  <svg
    class={props.class ?? "w-4 h-4"}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);
