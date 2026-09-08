"use client";

import { detectOsFromUA } from "@/lib/os";
import type { Os } from "@/lib/os";

export type { Os };
export {
  detectOsFromUA,
  weeklyPrizesForOs,
  grandPrizesForOs,
  normalizeDrawTitleForIos,
  WEEKLY_PRIZES,
  GRAND_PRIZES,
} from "@/lib/os";

/**
 * UA-based OS detection (no userAgentData) used for platform-aware marketing
 * copy. App Store review (Guideline 2.3.10) flags third-party platform
 * references — "Android" and "Google Play" — that are irrelevant to iOS users,
 * so iOS gets neutral copy, desktop/web gets platform-unnamed copy, and only
 * Android visitors keep the full cross-platform messaging.
 */
export function detectOs(): Os {
  if (typeof navigator === "undefined") return "Other";
  return detectOsFromUA(navigator.userAgent || "", navigator.platform || "", navigator.maxTouchPoints);
}
