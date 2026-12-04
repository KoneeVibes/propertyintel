"use client";

import { useEffect, useState } from "react";
import { Check, Clock, X } from "lucide-react";
import { CaseTracking } from "@/types/tracking";
import { formatDateTime } from "@/lib/date";

const STATUS_COPY: Record<string, { title: string; message: string; icon: "clock" | "check" }> = {
  submitted: {
    title: "Submitted",
    message: "Request received and waiting for payment to be confirmed",
    icon: "clock",
  },
  "payment-validated": {
    title: "Payment confirmed",
    message: "Payment confirmed and waiting to be picked up by the team",
    icon: "check",
  },
};

const humanize = (s: string) =>
  s.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

type Props = {
  history: CaseTracking["statusHistory"];
  onClose: () => void;
};

export function TrackProgressModal({ history, onClose }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const items = [...history].sort(
    (a, b) => new Date(a.changedAt).getTime() - new Date(b.changedAt).getTime(),
  );

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="track-progress-title">
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full flex-col overflow-y-auto bg-white px-6 py-8 shadow-xl transition-transform duration-300 sm:w-[480px] sm:px-9 ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-12 cursor-pointer place-items-center rounded-full bg-[#E8EEFF] text-[#1C2BD6]"
        >
          <X className="size-5" />
        </button>

        <h2 id="track-progress-title" className="mt-10 text-2xl font-medium text-black">
          Track Progress
        </h2>

        <ol className="mt-10 flex flex-col">
          {items.map((h, i) => {
            const copy = STATUS_COPY[h.status] ?? {
              title: humanize(h.status),
              message: h.note,
              icon: "check" as const,
            };
            const isLast = i === items.length - 1;

            return (
              <li key={h.changedAt + h.status} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full ${
                      copy.icon === "check"
                        ? "bg-[#1C2BD6] text-white"
                        : "bg-[#EEF1FB] text-[#1C2BD6]"
                    }`}
                  >
                    {copy.icon === "check" ? <Check className="size-5" /> : <Clock className="size-5" />}
                  </span>
                  {!isLast && <span className="my-2 w-px flex-1 bg-[#DADADA]" />}
                </div>

                <div className={`min-w-0 ${isLast ? "" : "pb-8"}`}>
                  <p className="text-sm text-[#5A5A5A]">{formatDateTime(h.changedAt)}</p>
                  <p className="mt-1 text-lg font-bold text-[#344054]">{copy.title}</p>
                  <p className="mt-1 break-words text-sm text-[#5A5A5A]">{copy.message}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </aside>
    </div>
  );
}