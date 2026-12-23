"use client";

import { Button } from "@/components/ui/Button";
import { CaseTracking } from "@/types/tracking";
import { useState } from "react";
import { formatDateTime } from "@/lib/date";
import { TrackProgressModal } from "./TrackProgressModal";

const humanize = (s: string) =>
  s.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());




function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b border-black py-6 first:pt-0 sm:grid-cols-2 sm:gap-4">
      <p className="font-bold text-[#12211C]">{label}</p>
      <p className="break-words text-[#12211C]">{value}</p>
    </div>
  );
}

export function TrackResult({ data }: { data: CaseTracking }) {
    const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <p className="font-bold text-[#050B10] text-small">
        Timeline
      </p>

      <div className="rounded-xl bg-[#F8F8F8] p-5 sm:p-8">
        <Row label="Last Updated" value={formatDateTime(data.updatedAt)} />
        <Row label="Property Status" value={humanize(data.status)} />
        <Row label="Property Address" value={data.propertyAddress.trim()} />

        <div className="my-8 rounded-xl border border-[#dadada] bg-white p-5 text-sm font-semibold sm:p-8 sm:text-base">
          Want to track your case at your own pace? Sign up on the PropertyIntel
          mobile app to access your case and follow its progress.
        </div>

        <Button onClick={() => setOpen(true)} className="w-full py-7 uppercase bg-secondary">Track this request</Button>
      </div>

      {open && <TrackProgressModal history={data.statusHistory} onClose={() => setOpen(false)} />}
    </div>
  );
}