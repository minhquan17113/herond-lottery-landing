import Image from "next/image";
import Link from "next/link";
import { FooterAurora } from "@/components/footer-aurora";
import { PrivacyPolicyModal } from "@/components/privacy-policy";

const LINKS = [
  { href: "https://herond.org", label: "herond.org" },
  { href: "#official-rules", label: "Official Rules" },
  { href: "https://herond.org/terms-of-use", label: "Terms" },
  { href: "https://discord.gg/YgZ6vfWrK5", label: "Discord" },
  { href: "https://t.me/herond_browser", label: "Telegram" },
];

export function Footer() {
  return (
    <footer className="relative flex flex-col items-center gap-4 overflow-hidden border-t border-border px-4 pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-7 text-center text-[13px] text-white/30 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-3 sm:px-8 sm:py-[26px] sm:text-left">
      {/* Full-footer cover, not a bottom strip: a fixed-height box leaves a
          hard horizontal seam where the glow cuts off mid-footer (visible on
          narrow phones where the footer stacks tall). The horizon glow still
          sits at the bottom via the shader's own falloff. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <FooterAurora className="absolute inset-0 h-full w-full" />
      </div>
      {/* Heavier wash than the section auroras: the Apple disclaimer sits on
          top of this glow and must stay legible on small bright screens. */}
      <div className="pointer-events-none absolute inset-0 bg-background/70" />
      <div className="relative z-10 flex items-center gap-2.5">
        <Image
          src="/assets/herond-logo.svg"
          alt="Herond"
          height={20}
          width={56}
          className="block h-5 w-auto opacity-80"
        />
        <span>© 2026 Herond Browser</span>
      </div>
      {/* Fixed 2×3 grid on phones so the six links fold into two tidy
          centered rows instead of stranding one link on its own line;
          back to an inline row on sm+. */}
      <div className="relative z-10 grid w-full max-w-[340px] grid-cols-3 justify-items-center gap-x-4 gap-y-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-end sm:gap-x-5">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            target="_blank"
            className="whitespace-nowrap text-white/30 no-underline hover:text-muted-foreground"
          >
            {link.label}
          </Link>
        ))}
        {/* Privacy Policy opens in-page (single-page site) rather than a new site. */}
        <PrivacyPolicyModal />
      </div>
      {/* Apple non-involvement statement — required (Guideline 5.3.2).
          Centered on all sizes and pinned as the footer's last row. */}
      <p className="relative z-10 mt-auto w-full px-2 pt-1 text-center text-[11px] leading-relaxed text-white/40">
        This contest is sponsored by Herond. This contest is not sponsored,
        endorsed, or administered by Apple. Apple is not affiliated with this
        contest in any way and is not responsible for the contest, its prizes,
        or the distribution of prizes.
      </p>
    </footer>
  );
}
