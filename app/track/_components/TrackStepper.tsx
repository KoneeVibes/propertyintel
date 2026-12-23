import { TextSearch } from "lucide-react";

export function TrackStepper() {
  return (
    <div className="bg-[#F8FAFB] h-full lg:h-285 px-6 py-9 lg:px-12 lg:py-18 rounded-xl shadow-sm">
      <div className="text-[20px] text-[#0D333B] font-semibold max-w-48.5">
        Ready to search for
        <span className="text-[20px] text-primary font-semibold">
          {" "}
          legit property?
        </span>
      </div>

      <p className="text-[#989898] mt-3">
        Select your an option below and begin your property search
      </p>

      <div className="mt-8 flex items-center gap-4 py-3 px-4 rounded-xl bg-bg border border-[#E4E4E4]">
        <TextSearch className="text-primary" />
        <p className="text-small">Search Tracking ID</p>
      </div>
    </div>
  );
}
