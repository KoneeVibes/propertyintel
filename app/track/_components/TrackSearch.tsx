"use client";

import { Button } from "@/components/ui/Button";
import { useCaseTracking } from "@/hooks/useCaseTracking";
import { Clock, Search } from "lucide-react";
import { useState } from "react";
import { TrackLoading } from "./TrackLoading";
import { TrackResult } from "./TrackResult";

export function TrackSearch() {
  const [trackingId, setTrackingId] = useState<string>();
  const [inputError, setInputError] = useState<string | null>(null);

  const { data, isLoading, isSuccess, refetch } = useCaseTracking(
    trackingId,
    { poll: false },
  );

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = new FormData(e.currentTarget).get("trackingId");
    const id = String(raw ?? "")
      .trim()
      .toUpperCase();
    if (!id) {
      setInputError("Please enter your tracking ID.");
      return;
    }

    if (id === trackingId) refetch();
    else setTrackingId(id);
  };



  return (
    <div className="px-6 py-9 lg:px-22 lg:py-19">
      <div>
        <p className="text-[11px] font-extrabold text-[#464646] uppercase">
          Track an existing search
        </p>
        <div className="border border-b border-[#D8DFD4] my-4" />

        <h3 className="text-h3 text-black font-bold">
          Provide Search tracking ID
        </h3>
        <p className="mt-4 max-w-180 text-base text-[#5A5A5A] sm:text-[18px] mb-5">
          Enter a valid tracking ID. We check it against known registered
          inquiries on record
        </p>
      </div>

      {isSuccess ? (
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-h3 text-black font-bold">Property Details</h3>
            <p className="text-meta text-[#5B6A62]">Search opened.</p>
          </div>

          <div className="bg-tint flex items-center gap-3 rounded-xl px-6 py-8">
            <Clock className="size-6 shrink-0 text-primary" />
            <div className="min-w-0">
              <h3 className="text-h3 break-words font-semibold text-surface">
                {data.propertyAddress.trim()}
              </h3>
              <p className="text-small text-[#5A5A5A]">{data.trackingId}</p>
            </div>
          </div>

          <TrackResult data={data} />

          <Button
            type="button"
            variant="outline"
            className="w-full py-6 uppercase"
            onClick={() => setTrackingId(undefined)}
          >
            Search another ID
          </Button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <label htmlFor="trackingId" className="text-small text-black">
              Tracking ID
            </label>
            <div
              className={`flex items-center gap-2 rounded-xl border bg-bg px-5 ${inputError ? "border-red-500" : "border-[#E8E8E8]"}`}
            >
              <Search size={16} className="shrink-0" />
              <input
                id="trackingId"
                name="trackingId"
                placeholder="e.g. PI-BRUG5W2M"
                autoComplete="off"
                className="w-full bg-transparent py-4 text-sm outline-none"
                onChange={() => setInputError(null)}
              />
            </div>
            {inputError && (
              <p className="text-small text-red-500">{inputError}</p>
            )}
          </div>

          {isLoading ? (
            <TrackLoading />
          ) : (
            <Button type="submit" className="py-6 mb-14 lg:mb-0 bg-secondary">
              Search Tracking ID
            </Button>
          )}
        </form>
      )}
    </div>
  );
}
