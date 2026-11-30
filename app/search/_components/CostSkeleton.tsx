function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-[#E4E4E4] ${className}`} />;
}

export function CostSkeleton() {
  return (
    <div className="rounded-2xl bg-[#F7F7F7] px-8 py-4" aria-busy="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-start justify-between border-b border-[#E6E6E6] py-6">
          <div className="flex flex-col gap-2">
            <Bar className="h-4 w-40" />
            <Bar className="h-3 w-28" />
          </div>
          <Bar className="h-4 w-20" />
        </div>
      ))}

      <div className="flex items-center justify-between border-b border-[#E6E6E6] py-5">
        <Bar className="h-3 w-16" />
        <Bar className="h-4 w-20" />
      </div>

      <div className="flex items-center justify-between py-6">
        <Bar className="h-4 w-20" />
        <Bar className="h-7 w-32" />
      </div>
    </div>
  );
}