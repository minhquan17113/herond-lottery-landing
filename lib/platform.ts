"use client";

import { useEffect, useState } from "react";

export type Os = "iOS" | "Android" | "Mac" | "Windows" | "Other";

/**
 * UA-based OS detection (no userAgentData) used for platform-aware marketing
 * copy. App Store review (Guideline 2.3.10) flags third-party platform
 * references — "Android" and "Google Play" — that are irrelevant to iOS users,
 * so those strings are stripped only on iOS while Android and desktop visitors
 * keep the full cross-platform messaging.
 */
export function detectOs(): Os {
  if (typeof navigator === "undefined") return "Other";
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  if (/iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1))
    return "iOS";
  if (/android/i.test(ua)) return "Android";
  if (/Win/i.test(ua)) return "Windows";
  if (/Mac/i.test(ua)) return "Mac";
  return "Other";
}

/**
 * Server-safe platform hook. Returns "Other" until mounted, then the detected
 * OS, so SSR and the first client render agree (no hydration mismatch) and the
 * platform-specific strings settle right after mount.
 */
export function useOs(): Os {
  const [os, setOs] = useState<Os>("Other");
  useEffect(() => {
    setOs(detectOs());
  }, []);
  return os;
}
