/**
 * Shared, server-safe OS + prize-copy logic (no "use client" directive, so
 * both Server Components and Client Components may import it).
 *
 * Only Android visitors see the exact third-party prize names. iOS visitors
 * get platform-neutral wording ("Google Play $10" -> "Gift Card $10", no
 * crypto-rail detail) per App Store Review Guideline 2.3.10, and desktop/web
 * visitors get the neutral gift-card name (with rail detail intact).
 * Gating happens in data — never by regexing display strings at render.
 */

export type Os = "iOS" | "Android" | "Mac" | "Windows" | "Other";

/** Pure UA-string parser used by the server (request headers) and client. */
export function detectOsFromUA(ua: string, platform = "", maxTouchPoints = 0): Os {
  if (/iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && maxTouchPoints > 1))
    return "iOS";
  if (/android/i.test(ua)) return "Android";
  if (/Win/i.test(ua)) return "Windows";
  if (/Mac/i.test(ua)) return "Mac";
  return "Other";
}

const IOS_PRIZE_SWAPS: Record<string, string> = {
  "Google Play $10": "Gift Card $10",
};

function prizeListForOs(prizes: string[], os: Os): string[] {
  return prizes.map((p) => {
    // iOS: neutral name, no crypto-rail detail (Guideline 2.3.10).
    if (os === "iOS") return (IOS_PRIZE_SWAPS[p] ?? p).replace(/\s*\(ETH on Base\)/g, "");
    // Desktop/web ("Other" included): neutral gift-card name, rail detail kept.
    if (os !== "Android") return IOS_PRIZE_SWAPS[p] ?? p;
    // Android: exact third-party prize names.
    return p;
  });
}

export const WEEKLY_PRIZES = [
  "$20 (ETH on Base)",
  "$10 (ETH on Base)",
  "$5 (ETH on Base)",
  "Google Play $10",
  "Starbucks $5",
];

export const GRAND_PRIZES = [
  "$1,500 (ETH on Base)",
  "$400 (ETH on Base)",
  "$200 (ETH on Base)",
  "$10 (ETH on Base)",
  "Google Play $10",
  "$5 (ETH on Base)",
  "Starbucks $5",
];

export function weeklyPrizesForOs(os: Os): string[] {
  return prizeListForOs(WEEKLY_PRIZES, os);
}

export function grandPrizesForOs(os: Os): string[] {
  return prizeListForOs(GRAND_PRIZES, os);
}

/**
 * Normalizes third-party draw titles arriving as live external data (Google
 * Sheet rows), where per-platform data gating isn't possible. iOS-only.
 */
export function normalizeDrawTitleForIos(title: string): string {
  return title
    .replace(/Google Play Gift Card/g, "Gift Card")
    .replace(/Google Play/g, "Gift Card");
}
