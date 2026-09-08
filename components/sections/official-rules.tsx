import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/sections/section-heading";
import { PointIcon } from "@/components/icons";

/**
 * Official Rules for the Season 1 lottery, required by App Store Review
 * Guideline 5.3.2 (Legal — Gaming, Gambling, and Lotteries). Rendered as an
 * expandable "Official Rules" accordion so the full rules are included and
 * accessible without turning the page into a text wall. The Apple
 * non-involvement statement lives both here and as a visible footer line.
 */
const RULES: { title: string; paras: string[] }[] = [
  {
    title: "Eligibility",
    paras: [
      "This promotion is open to individuals aged 18 or the age of majority in their jurisdiction of residence, whichever is higher.",
      "No purchase, deposit, or payment of any kind is required to enter or to win. A purchase will not increase your chances of winning.",
      "This promotion is void where prohibited or restricted by law and is only available where Herond Browser is available.",
      "Employees of Herond and members of their immediate households are not eligible.",
    ],
  },
  {
    title: "How to Enter & Earn Tickets",
    paras: [
      "Download and install Herond Browser, then open Herond Point.",
      "Check in once per day to earn one (1) Lottery Ticket. Daily check-ins accumulate across the season.",
      "Check in on at least 5 of 7 days within a calendar week to earn one (1) Bonus Ticket.",
      "Optional boost: create a Herond Keyless Wallet for +5% total tickets; complete at least one (1) transaction for +10% total tickets; meet both conditions for +15% total tickets. The wallet bonus is applied after the Season 1 ticket snapshot.",
      "Tickets are promotional entries only. They are not purchasable, transferable, refundable, or redeemable for cash.",
    ],
  },
  {
    title: "Entry Period & Draws",
    paras: [
      "Season 1 runs for one season-long period. Each week there is a Weekly Draw using only that week's eligible tickets, and one Season 1 Grand Draw is held at the end of the season.",
      "Tickets are never consumed by a Weekly Draw — every ticket earned during the season also counts toward the Season 1 Grand Draw.",
      "Draw dates and times are published on this page. The schedule is subject to change at Herond's discretion.",
    ],
  },
  {
    title: "Prizes",
    paras: [
      "Weekly Pool: up to $400 awarded across 30 winners each week.",
      "Grand Draw Pool: up to $8,000 awarded across 500+ winners at the end of Season 1.",
      "Prizes are awarded as crypto prizes (paid on the Base network) and gift-card prizes. Cryptocurrency values may fluctuate; the value of a prize at the time of award governs. Crypto prize delivery is available only where lawful and only outside the iOS app; iOS winners receive a cash-equivalent or gift-card prize of equal value.",
      "Gift-card prizes are fulfilled with a gift card valid on the winner's platform, of equal value to the listed prize. Herond may substitute any prize with a prize of equal or greater value.",
      "The complete prize breakdown for each pool is shown in the Rewards section of this page.",
    ],
  },
  {
    title: "Winner Selection",
    paras: [
      "Winners are selected by a random draw from all eligible tickets for that draw. Each ticket counts as one (1) entry.",
      "Odds of winning depend on the number of eligible tickets in the draw and are not fixed.",
      "Results are recorded and published in the public winners board on this page.",
    ],
  },
  {
    title: "Winner Notification & Prize Delivery",
    paras: [
      "Winners are published in the winners board on this page and notified through the Herond account associated with the entry.",
      "Crypto prizes (awarded outside the iOS app) are transferred to the winner's Herond wallet; iOS winners receive an equivalent non-crypto prize. Gift-card prizes are delivered to the email address registered to the winner's account.",
      "If a winner cannot be reached or does not satisfy eligibility, the prize may be forfeited and an alternate winner selected.",
    ],
  },
  {
    title: "Taxes & General Conditions",
    paras: [
      "Winners are solely responsible for any applicable taxes, fees, or duties on prizes.",
      "Entries that violate these rules, are fraudulent, or exploit multiple accounts may be disqualified.",
      "Herond reserves the right to modify, suspend, or terminate this promotion at any time. These rules are governed by applicable law.",
    ],
  },
];

/** The required App Store disclaimer for a contest/sweepstakes (Guideline 5.3.2). */
const APPLE_DISCLAIMER =
  "This contest is sponsored by Herond. This contest is not sponsored, endorsed, or administered by Apple. Apple is not affiliated with this contest in any way and is not responsible for the contest, its prizes, or the distribution of prizes.";

export function OfficialRules() {
  return (
    <section id="official-rules" className="py-[clamp(72px,10vw,128px)]">
      <div className="mx-auto w-full max-w-[1080px] px-6">
        <SectionHeading
          eyebrow="Official Rules"
          title="Season 1 Lottery"
          sub="No purchase necessary to enter or win. A purchase will not increase your chances of winning."
        />

        <div className="grid grid-cols-1 gap-2">
          {RULES.map((rule, i) => (
            <Accordion key={rule.title} className="rounded-xl border border-border bg-card">
              <AccordionItem value={String(i)} className="border-b-0">
                <AccordionTrigger className="px-4 py-3.5 text-[14px] font-medium hover:no-underline">
                  <span className="flex items-center gap-2">
                    <PointIcon className="size-4 flex-none text-primary" />
                    {rule.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-3.5">
                  {rule.paras.map((p, pi) => (
                    <p
                      key={pi}
                      className="mb-1.5 text-pretty text-[13px] leading-relaxed text-muted-foreground last:mb-0"
                    >
                      {p}
                    </p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}

          {/* Apple non-involvement statement — required for the promotion. */}
          <Accordion className="rounded-xl border border-[rgba(51,115,246,0.28)] bg-[rgba(51,115,246,0.08)]">
            <AccordionItem value="apple" className="border-b-0">
              <AccordionTrigger className="px-4 py-3.5 text-[14px] font-medium hover:no-underline">
                <span className="flex items-center gap-2">
                  <PointIcon className="size-4 flex-none text-[#3373f6]" />
                  Apple&apos;s Involvement
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-3.5">
                <p className="text-pretty text-[13px] leading-relaxed text-muted-foreground">
                  {APPLE_DISCLAIMER}
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
