import { Bar } from "@/components/ui/Bar";

export function TimelineSkeleton({ rows = 2 }: { rows: number }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <Bar className="h-3 w-1/3" />
          <Bar className="h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
