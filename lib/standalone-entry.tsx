import React from "react";
import { createRoot } from "react-dom/client";
import { SmoothScroll } from "@/components/smooth-scroll";
import { HomeContent } from "@/components/home-content";

const container = document.getElementById("root");
if (!container) {
  throw new Error("standalone-entry: #root not found");
}
// No server in the standalone file: start from the iOS-safe copy and let the
// client upgrade to full cross-platform copy for confirmed non-iOS visitors.
createRoot(container).render(
  <>
    <SmoothScroll />
    <HomeContent initialOs="iOS" />
  </>
);
