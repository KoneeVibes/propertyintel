// "use client";

// import { Button } from "@/components/ui/Button";
// import { useCaseTracking } from "@/hooks/useCaseTracking";
// import { Loader2, Search } from "lucide-react";
// import { useState } from "react";
// import { TrackLoading } from "./TrackLoading";
// import { Clock } from "lucide-react";

// export function TrackSearch() {
//   const [trackingId, setTrackingId] = useState<string>();
//   const { data, isLoading, isSuccess } = useCaseTracking(trackingId, { poll: false });

//   const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const raw = new FormData(e.currentTarget).get("trackingId");
//     const id = String(raw).trim().toUpperCase();
//     if (id) setTrackingId(id);
//   };
//   return (
//     <div className="px-6 py-9 lg:px-16 lg:py-19">
//       <div>
//         <p className="text-[11px] font-extrabold text-[#464646] uppercase">
//           Track an existing search
//         </p>

//         <div className="border border-b border-[#D8DFD4] my-4" />

//         <h3 className="text-h3 text-black font-bold">
//           Provide Search tracking ID
//         </h3>

//         <p className="text-[18px] text-[#5A5A5A] mt-4 max-w-150">
//           Enter a property address or survey number. We check it against known
//           litigation and disputes on record
//         </p>
//       </div>

//       {isSuccess ? <div>
//           <div>
//         <h3 className="text-h3 text-black font-bold">Property Details</h3>

//         <p className="text-meta text-[#5B6A62]">Search opened.</p>
//       </div>
//        <div className="bg-tint rounded-xl w-full py-8 px-6 my-4 flex items-center gap-2">
//         <Clock className="size-6 text-primary" />
//         <div>
//           <h3 className="text-h3 text-surface font-semibold">{data.propertyAddress}</h3>
//           <p className="text-small text-[#5A5A5A]">{data.trackingId}</p>
//         </div>
//        </div>
//       </div> :

//       <form onSubmit={onSubmit} className="flex flex-col gap-20 mt-10">
//         <div className="flex flex-col gap-2">
//           <label htmlFor="" className="text-black text-small">
//             Tracking ID
//           </label>
//           <div className="flex items-center gap-2 border border-[#E8E8E8] bg-bg rounded-xl px-5">
//             <Search size={16} />
//             <input
//               name="trackingId"
//               placeholder="e.g. PI-BRUG5W2M"
//               className="w-full bg-transparent py-4 text-sm outline-none"
//             />
//           </div>
//         </div>
//         {isLoading ? (
//           <TrackLoading />
//         ) : (
//           <Button type="submit" className="py-6" disabled={isLoading}>
//             {isLoading ? (
//               <Loader2 className="animate-spin h-4 w-4" />
//             ) : (
//               "Search Tracking ID"
//             )}
//           </Button>
//         )}
//       </form>
//       }
//     </div>
//   );
// }






"use client";

import { Button } from "@/components/ui/Button";
import { useCaseTracking } from "@/hooks/useCaseTracking";
import { Clock, Search } from "lucide-react";
import { useState } from "react";
import { TrackLoading } from "./TrackLoading";
import { TrackResult } from "./TrackResult";

export function TrackSearch() {
  const [trackingId, setTrackingId] = useState<string>();

  const { data, isLoading, isSuccess, isError, refetch } = useCaseTracking(
    trackingId,
    { poll: false },
  );

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = new FormData(e.currentTarget).get("trackingId");
    const id = String(raw ?? "").trim().toUpperCase();
    if (!id) return;

    if (id === trackingId) refetch(); 
    else setTrackingId(id);
  };

  return (
    <div className="px-6 py-9 lg:px-16 lg:py-19">
      <div>
        <p className="text-[11px] font-extrabold text-[#464646] uppercase">
          Track an existing search
        </p>
        <div className="border border-b border-[#D8DFD4] my-4" />

      
            <h3 className="text-h3 text-black font-bold">
              Provide Search tracking ID
            </h3>
            <p className="mt-4 max-w-180 text-base text-[#5A5A5A] sm:text-[18px] mb-5">
              Enter a valid tracking ID. We check it against known registered inquiries on record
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
            <div className="flex items-center gap-2 rounded-xl border border-[#E8E8E8] bg-bg px-5">
              <Search size={16} className="shrink-0" />
              <input
                id="trackingId"
                name="trackingId"
                placeholder="e.g. PI-BRUG5W2M"
                autoComplete="off"
                className="w-full bg-transparent py-4 text-sm outline-none"
              />
            </div>
          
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