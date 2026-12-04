import { Loader2 } from "lucide-react";
import { TimelineSkeleton } from "./TimelineSkeleton";

export function TrackLoading() {
  return (
    <div className="flex flex-col items-center justify-center">
      <Loader2 className="size-14 animate-spin text-primary mb-3" />
      <p className="text-primary font-bold mb-2">
        Searching litigation records...
      </p>

      <div className="bg-tint rounded-xl w-full py-18 px-6 mb-4" />

      <TimelineSkeleton rows={5} />
    </div>
  );
}
