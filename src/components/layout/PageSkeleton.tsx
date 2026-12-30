import { Skeleton } from "@/components/ui/skeleton";

// Loading placeholder shared by the three Returns tabs
export default function PageSkeleton({ stats = 0, filters = 4 }: { stats?: number; filters?: number }) {
  return (
    <div role="status" aria-label="Loading" className="max-w-[1254px] space-y-6">
      {stats > 0 && (
        <div className="flex flex-wrap gap-4">
          {Array.from({ length: stats }, (_, i) => (
            <Skeleton key={i} className="h-[94px] w-[230px] max-sm:w-full" />
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-4">
        {Array.from({ length: filters }, (_, i) => (
          <Skeleton key={i} className="h-10 w-24 md:w-[158px]" />
        ))}
      </div>
      <div className="space-y-4 rounded-[18px] border border-black/15 p-4">
        <Skeleton className="h-16 w-full" />
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-14 w-full" />
        ))}
      </div>
    </div>
  );
}
