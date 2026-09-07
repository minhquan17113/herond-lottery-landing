"use client";

import { XIcon } from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/**
 * Privacy Policy shown as an in-page modal rather than a separate site, so the
 * landing page stays a single page. Triggered from the footer like a link;
 * the dialog opens without navigating away.
 */
const SECTIONS: { title: string; paras: string[] }[] = [
  {
    title: "Information we collect",
    paras: [
      "To run the Season 1 lottery, we collect the information needed to administer it: your Herond account and your check-in activity and tickets earned, your email address (to deliver gift-card prizes and notify winners), and your crypto wallet address (to deliver crypto prizes).",
    ],
  },
  {
    title: "How we use it",
    paras: [
      "We use this information to operate the promotion, run each draw, publish results, deliver prizes, and send notices about the promotion. We do not use it for any other purpose.",
    ],
  },
  {
    title: "Sharing",
    paras: [
      "We do not sell your personal information. We may share it with service providers that help us operate the promotion (for example, email delivery) and with blockchain networks as required to transfer crypto prizes.",
    ],
  },
  {
    title: "Retention",
    paras: [
      "We keep this information for as long as needed to administer the promotion and to meet legal, tax, and accounting requirements.",
    ],
  },
  {
    title: "Your rights",
    paras: [
      "You can request access to, correction of, or deletion of your personal information by contacting us. Where required by law, you may also have additional privacy rights.",
    ],
  },
  {
    title: "Contact",
    paras: [
      "If you have questions about this notice or your personal information, please contact us through the Herond website.",
    ],
  },
];

export function PrivacyPolicyModal({
  triggerClassName,
}: {
  /** Override the trigger styling (defaults to footer-link styling). */
  triggerClassName?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger
        className={
          triggerClassName ??
          "whitespace-nowrap text-white/30 no-underline transition-colors hover:text-muted-foreground"
        }
      >
        Privacy Policy
      </DialogTrigger>
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup>
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <DialogTitle>Privacy Policy</DialogTitle>
              <DialogDescription>
                This notice explains how the Season 1 lottery handles your information.
              </DialogDescription>
            </div>
            <DialogClose aria-label="Close privacy policy">
              <XIcon className="size-4" />
            </DialogClose>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h3 className="mb-1 text-[13.5px] font-semibold text-foreground">{s.title}</h3>
                {s.paras.map((p, i) => (
                  <p
                    key={i}
                    className="text-pretty text-[13px] leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
