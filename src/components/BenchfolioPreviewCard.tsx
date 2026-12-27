import type { Component } from "solid-js";

export const BenchfolioPreviewCard: Component = () => {
  return (
    <div class="w-full" aria-hidden="true">
      <div class="rounded-xl overflow-hidden text-xs bg-[#f9f7f2] text-[#141210] border border-[#b8863b]/45 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.42)]">
        <div class="bg-[#141210] text-[#f9f7f2] px-3 py-2 flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5 font-semibold truncate">
            <span class="w-2 h-2 rounded-full shrink-0 bg-[#b8863b]" />
            <span class="truncate">Benchfolio · Folio</span>
          </div>
          <span class="font-mono text-[11px] shrink-0 text-[#d4af6a]">/c/···</span>
        </div>

        <div class="p-3.5 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="font-bold text-sm leading-tight text-[#141210]">Walnut Dining Table</div>
              <div class="text-[11px] mt-0.5 text-[#57534e]">Bespoke Joinery · 2400mm</div>
            </div>
            <span class="px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold shrink-0 bg-[#b8863b]/15 border border-[#b8863b]/45 text-[#7c5418]">
              PIN
            </span>
          </div>

          <div class="rounded-lg p-2.5 bg-white border border-[#e5dfd3]">
            <div class="flex items-center justify-between text-[11px] mb-1.5 text-[#57534e]">
              <span class="font-semibold text-[#141210]">Stage Progress</span>
              <span class="font-mono font-semibold text-[#8c611e]">2 / 3</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="h-1.5 flex-1 rounded-full bg-[#b8863b]" />
              <span class="h-1.5 flex-1 rounded-full bg-[#b8863b]" />
              <span class="h-1.5 flex-1 rounded-full bg-[#e5dfd3]" />
            </div>
            <div class="mt-1.5 flex items-center justify-between text-[11px] text-[#57534e]">
              <span>Timber</span>
              <span class="font-semibold text-[#141210]">Joinery</span>
              <span>Finishing</span>
            </div>
          </div>

          <div class="rounded-lg px-2.5 py-2 flex items-center justify-between gap-2 bg-[#059669]/10 border border-[#059669]/30 text-[#065f46] text-[11px]">
            <span class="font-semibold">✓ SHA-256 Approved</span>
            <span class="font-mono">9f4c···e2</span>
          </div>
        </div>
      </div>
      <div class="mt-2 text-center text-[11px] font-mono text-[var(--text-secondary)]">
        Distinct Heritage Craft UI · Zero-login SSR
      </div>
    </div>
  );
};
