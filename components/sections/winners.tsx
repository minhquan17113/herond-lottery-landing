"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Trophy, Crown, Medal } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { GradientText } from "@/components/gradient-text";
import { LinePointIcon } from "@/components/icons";
import { fetchWinners } from "@/lib/winners";
import { useOs } from "@/lib/platform";
import {
  WEEKS_META,
  FALLBACK_WEEKS,
  FALLBACK_FINAL,
  SHEET_URL,
  WeekEntry,
  FinalData,
} from "@/data/season";

const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/** Prize-tier badge — keyed by rank among that panel's distinct draw amounts (highest first). */
const TIER_STYLE: Record<number, { icon: typeof Crown; color: string; bg: string }> = {
  0: { icon: Crown, color: "#ffd60a", bg: "rgba(255,214,10,0.14)" },
  1: { icon: Medal, color: "#d7d9e0", bg: "rgba(215,217,224,0.12)" },
  2: { icon: Medal, color: "#e2984a", bg: "rgba(226,152,74,0.14)" },
};

/** Pulls the dollar amount out of a draw title (e.g. "Weekly Draw: $20 (USDT on BSC)" -> 20). */
function parseDrawAmount(title: string): number {
  const match = /\$(\d+(?:\.\d+)?)/.exec(title);
  return match ? parseFloat(match[1]) : 0;
}

type Target = number | "final";

const NAV_ITEMS: { value: Target; label: string }[] = [
  ...WEEKS_META.map((m) => ({ value: m.week, label: `Week ${m.week}` })),
  { value: "final" as const, label: "Grand Draw" },
];

export function Winners() {
  const [weeksData, setWeeksData] = useState<WeekEntry[]>(FALLBACK_WEEKS);
  const [finalData, setFinalData] = useState<FinalData>(FALLBACK_FINAL);
  const [active, setActive] = useState<Target>(1);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const isIos = useOs() === "iOS";

  // iOS visitors get Apple-platforms-only copy: Android store names render
  // neutrally ("Google Play Gift Card" -> "Gift Card") and crypto-rail detail
  // (e.g. "(ETH on Base)") collapses to the dollar amount. Everywhere else
  // the exact sheet label (and the legal names in the Official Rules) apply.
  // Applied per draw title at render time.
  const normalizeDrawTitle = (title: string) => {
    let t = title.replace(/\s*[—–]\s*/g, ": ");
    if (isIos)
      t = t
        .replace(/Google Play Gift Card/g, "Gift Card")
        .replace(/Google Play/g, "Gift Card")
        .replace(/\s*\((ETH|USDT|USDC)[^)]*\)/gi, "");
    return t;
  };

  useEffect(() => {
    fetchWinners(SHEET_URL).then((data) => {
      if (!data) return;
      if (data.weeks?.length) setWeeksData(data.weeks);
      if (data.final?.drawn) setFinalData(data.final);
    });
  }, []);

  /** Tracks scroll position so the edge arrows only render where there's actually more to see. */
  const updateScrollEdges = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollEdges();
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => updateScrollEdges();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(updateScrollEdges);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  const scrollByPage = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const selectTarget = (value: Target, button: HTMLButtonElement) => {
    setActive(value);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    button.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const byWeek = useMemo(() => {
    const map = new Map<number, WeekEntry>();
    weeksData.forEach((w) => map.set(w.week, w));
    return map;
  }, [weeksData]);

  const panel = useMemo(() => {
    if (active === "final") {
      const isDrawn = !!(finalData.drawn && finalData.draws.length);
      return {
        title: "Season 1 Grand Draw Winners",
        dateLabel: "End of Season 1",
        isDrawn,
        draws: isDrawn ? finalData.draws : [],
        badgeText: isDrawn
          ? `${finalData.draws.length} draw${finalData.draws.length > 1 ? "s" : ""}`
          : "Coming Soon",
        badgeBg: "rgba(255,195,0,0.12)",
        badgeColor: "#ffd60a",
        cardBorder: "1px solid rgba(255,214,10,0.24)",
        cardShadow: "none",
        lockedTitle: "Coming Soon",
        lockedSub: "Winners announced at the end of Season 1",
      };
    }

    const meta = WEEKS_META.find((m) => m.week === active) ?? WEEKS_META[0];
    const entry = byWeek.get(active);
    const isDrawn = !!(entry && entry.draws.length);
    return {
      title: `Week ${active} Winners`,
      dateLabel: `Sunday, ${ordinal(meta.day)} ${meta.month} ${meta.year}`,
      isDrawn,
      draws: isDrawn ? entry!.draws : [],
      badgeText: isDrawn
        ? `${entry!.draws.length} draw${entry!.draws.length > 1 ? "s" : ""}`
        : "Coming Soon",
      badgeBg: isDrawn ? "rgba(40,201,104,0.12)" : "rgba(116,116,128,0.18)",
      badgeColor: isDrawn ? "#28c968" : "rgba(235,235,245,0.6)",
      cardBorder: "1px solid var(--border)",
      cardShadow: "none",
      lockedTitle: `Week ${active}: Coming Soon`,
      lockedSub: `Winners announced on ${ordinal(meta.day)} ${meta.month} ${meta.year}`,
    };
  }, [active, byWeek, finalData]);

  /** Rank each draw by its prize amount (highest first) so the badge reflects prize prestige, not list position. */
  const tierByDrawIndex = useMemo(() => {
    const amounts = Array.from(new Set(panel.draws.map((d) => parseDrawAmount(d.title)))).sort(
      (a, b) => b - a
    );
    return panel.draws.map((d) => amounts.indexOf(parseDrawAmount(d.title)));
  }, [panel.draws]);

  return (
    <section id="winners" className="py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto w-full min-w-0 max-w-[1080px] px-6">
        <SectionHeading
          title={
            <span className="inline-flex flex-wrap items-center gap-3">
              <span className="inline-flex size-9 flex-none items-center justify-center rounded-xl bg-[rgba(255,214,10,0.12)] ring-1 ring-inset ring-[rgba(255,214,10,0.28)]">
                <Trophy className="size-[18px] text-[#ffd60a]" />
              </span>
              <GradientText className="rounded-lg bg-background px-1">Winners</GradientText>
              <span>Hall of Fame</span>
            </span>
          }
          sub="Every draw is public. Check your ticket against the list below, or watch the Grand Draw pool build all season."
        />

        {/* A single-row scroll strip, never wraps — stays exactly this tall whether
            there are 4 weeks or 40. Edge arrows appear only when there's more to
            scroll to in that direction; the active tab centers itself on select. */}
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll to earlier weeks"
            onClick={() => scrollByPage(-1)}
            className={`flex size-9 flex-none items-center justify-center rounded-full border border-border bg-[#161617] text-white/70 transition-opacity hover:border-white/15 hover:text-foreground ${
              canScrollPrev ? "" : "pointer-events-none opacity-0"
            }`}
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="relative min-w-0 flex-1">
            <div
              ref={scrollerRef}
              className="no-scrollbar flex min-w-0 gap-1.5 overflow-x-auto scroll-smooth rounded-full border border-border bg-[#161617] p-1.5"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={(e) => selectTarget(item.value, e.currentTarget)}
                  aria-pressed={active === item.value}
                  className={`flex-none whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                    active === item.value
                      ? "bg-[#2c2c2e] font-semibold text-foreground shadow-sm"
                      : "text-foreground/55 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {/* Edge fades hint at overflow even before the arrows are noticed. */}
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 w-8 rounded-l-full bg-gradient-to-r from-[#161617] to-transparent transition-opacity ${canScrollPrev ? "opacity-100" : "opacity-0"}`}
            />
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 w-8 rounded-r-full bg-gradient-to-l from-[#161617] to-transparent transition-opacity ${canScrollNext ? "opacity-100" : "opacity-0"}`}
            />
          </div>

          <button
            type="button"
            aria-label="Scroll to later weeks"
            onClick={() => scrollByPage(1)}
            className={`flex size-9 flex-none items-center justify-center rounded-full border border-border bg-[#161617] text-white/70 transition-opacity hover:border-white/15 hover:text-foreground ${
              canScrollNext ? "" : "pointer-events-none opacity-0"
            }`}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <Reveal>
          <div className="mt-5">
            <div
              className="overflow-hidden rounded-2xl bg-card"
              style={{ border: panel.cardBorder, boxShadow: panel.cardShadow }}
            >
              <div className="flex items-center justify-between border-b border-border px-[22px] py-4">
                <div className="flex items-center gap-2.5">
                  <Trophy className="size-4 flex-none text-[#ffd60a]" />
                  <div>
                    <h3 className="text-[15px] font-bold leading-tight">{panel.title}</h3>
                    <p className="text-[11.5px] leading-tight text-white/35">{panel.dateLabel}</p>
                  </div>
                </div>
                <span
                  className="whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{ background: panel.badgeBg, color: panel.badgeColor }}
                >
                  {panel.badgeText}
                </span>
              </div>
              <div className="hp-scroll max-h-[640px] overflow-y-auto px-[22px] pt-1.5 pb-[18px]">
                {panel.isDrawn ? (
                  panel.draws.map((draw, i) => {
                    const tier = TIER_STYLE[tierByDrawIndex[i]];
                    const TierIcon = tier?.icon;
                    return (
                      <div key={i} className="border-b border-white/[0.06] py-4 last:border-b-0">
                        {/* Sheet-authored titles use an em-dash separator; normalize
                            to a colon so typography stays consistent site-wide. */}
                        <div className="flex items-center gap-2">
                          {tier && (
                            <span
                              className="flex size-5 flex-none items-center justify-center rounded-md"
                              style={{ background: tier.bg, color: tier.color }}
                            >
                              <TierIcon className="size-3" />
                            </span>
                          )}
                          <span className="text-[13px] font-bold text-foreground">
                            {normalizeDrawTitle(draw.title)}
                          </span>
                        </div>
                        <div className="my-0.5 mb-3 text-[11px] text-white/30">{draw.time}</div>
                        <div className="grid grid-cols-1 gap-x-4.5 gap-y-2 sm:grid-cols-2">
                          {draw.winners.map((name, wi) => (
                            <div key={wi} className="flex items-center gap-2.5">
                              <span className="flex h-[25px] w-[25px] flex-none items-center justify-center rounded-lg bg-primary/[0.12] font-mono text-[10.5px] font-bold text-primary">
                                {String(wi + 1).padStart(2, "0")}
                              </span>
                              <span className="font-mono text-[12.5px] text-muted-foreground">
                                {name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="flex items-center gap-3.5 py-4.5">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-[10px] bg-[#2d2d2e]">
                      <LinePointIcon className="size-5 text-white/30" />
                    </div>
                    <div>
                      <h4 className="mb-0.5 text-[14.5px] font-bold">{panel.lockedTitle}</h4>
                      <p className="text-[12.5px] text-white/30">{panel.lockedSub}</p>
                    </div>
                  </div>
                )}
              </div>
              {panel.isDrawn && (
                <div className="border-t border-border px-[22px] py-4 text-center text-[13px] font-medium text-muted-foreground">
                  Are you next?{" "}
                  <a href="#how" className="font-semibold text-primary hover:underline">
                    Get your ticket
                  </a>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
