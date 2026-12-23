export function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-[#E4E4E4] ${className}`} />;
}