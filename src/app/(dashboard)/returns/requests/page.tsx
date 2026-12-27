import { Suspense } from "react";
import TablePagination from "@/components/layout/TablePagination";
import { getReturnRequests } from "@/features/returns/api/getReturnRequests";
import ReturnRequestsTable from "@/features/returns/components/ReturnRequestsTable";
import StatusFilter from "@/features/returns/components/StatusFilter";
import { RETURN_STATUSES } from "@/features/returns/types";

type SearchParams = Promise<{ status?: string; page?: string }>;

export default function ReturnRequestsPage({ searchParams }: { searchParams: SearchParams }) {
  // Next 16 with cacheComponents: dynamic data must be inside Suspense
  return (
    <Suspense fallback={<p className="py-20 text-center">Loading return requests…</p>}>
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
      <div className="-ms-1 me-1.5 mt-6.25 overflow-hidden rounded-lg rounded-b-[18px] border border-black/50 bg-background">
        <ReturnRequestsTable items={result.items} />
        <div className="flex flex-wrap items-center justify-between gap-3 ps-6.75 pe-9.75 pt-4 pb-7.5">
          <p className="text-xl leading-[150%] font-medium tracking-[-0.019em]">
            Showing {result.from} to {result.to} of {result.total} results
          </p>
          <TablePagination page={result.page} lastPage={result.lastPage} hrefFor={hrefFor} />
        </div>
      </div>
    </div>
  );
}
