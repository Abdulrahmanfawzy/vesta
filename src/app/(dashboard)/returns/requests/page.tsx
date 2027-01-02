import { Suspense } from "react";
import TablePagination from "@/components/layout/TablePagination";
import { getReturnRequests } from "@/features/returns/api/getReturnRequests";
import ReturnRequestsTable from "@/features/returns/components/ReturnRequestsTable";
import StatusFilter from "@/features/returns/components/StatusFilter";
import { RETURN_STATUSES } from "@/features/returns/types";
import PageSkeleton from "@/components/layout/PageSkeleton";

type SearchParams = Promise<{ status?: string; page?: string }>;

export default function ReturnRequestsPage({ searchParams }: { searchParams: SearchParams }) {
  // Next 16 with cacheComponents: dynamic data must be inside Suspense
  return (
    <Suspense fallback={<PageSkeleton filters={1} />}>
      <ReturnRequests searchParams={searchParams} />
    </Suspense>
  );
}

async function ReturnRequests({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  // Users can type anything in the URL, so validate the values
  const status = RETURN_STATUSES.find((s) => s === params.status);
  const page = Math.max(1, Math.floor(Number(params.page)) || 1);
  const result = await getReturnRequests({ status, page });

  const hrefFor = (p: number) => {
    const query = new URLSearchParams(status ? { status } : {});
    query.set("page", String(p));
    return `/returns/requests?${query}`;
  };

  return (
    <div className="max-w-[1254px]">
      <div className="flex justify-end">
        <StatusFilter value={status} />
      </div>

      {/* The "after" layer draws the border below the table header only */}
      <div className="relative -ml-1 mr-1.5 mt-6.25 overflow-hidden rounded-lg rounded-b-[18px] bg-background after:pointer-events-none max-md:after:hidden after:absolute after:inset-x-0 after:top-[82px] after:bottom-0 after:rounded-b-[18px] after:border-x after:border-b after:border-black/50">
        <ReturnRequestsTable items={result.items} />

        <div className="flex flex-wrap items-center justify-between gap-3 px-4 md:pl-6.75 md:pr-9.75 pt-4 pb-7.5">
          <p className="text-sm leading-[150%] md:text-xl font-medium tracking-[-0.019em]">
            Showing {result.from} to {result.to} of {result.total} results
          </p>
          <TablePagination page={result.page} lastPage={result.lastPage} hrefFor={hrefFor} />
        </div>
      </div>
    </div>
  );
}