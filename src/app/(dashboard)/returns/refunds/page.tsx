import { Suspense } from "react";
import TablePagination from "@/components/layout/TablePagination";
import { getRefunds } from "@/features/refunds/api/getRefunds";
import RefundFiltersBar from "@/features/refunds/components/RefundFiltersBar";
import RefundStats from "@/features/refunds/components/RefundStats";
import RefundsTable from "@/features/refunds/components/RefundsTable";
import type { RefundFilters } from "@/features/refunds/types";

type SearchParams = Promise<RefundFilters & { page?: string }>;

export default function RefundsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="py-20 text-center">Loading refunds…</p>}>
      <Refunds searchParams={searchParams} />
    </Suspense>
  );
}

async function Refunds({ searchParams }: { searchParams: SearchParams }) {
  const { page: rawPage, ...filters } = await searchParams;
  const page = Math.max(1, Math.floor(Number(rawPage)) || 1);
  const result = await getRefunds(filters, page);

  const hrefFor = (p: number) => `/returns/refunds?${new URLSearchParams({ ...filters, page: String(p) })}`;

  return (
    <div className="-mt-1.5 max-w-[1254px]">
      <RefundStats counts={result.counts} />
      <RefundFiltersBar filters={filters} />

      <div className="mt-6 overflow-hidden rounded-[18px] border border-black/15">
        <RefundsTable rows={result.rows} />
        <div className="flex flex-wrap items-center justify-between gap-3 pl-9 pr-9.75 py-6">
          <p className="text-xl font-medium">Showing {result.from} to {result.to} of {result.total} results</p>
          <TablePagination page={page} lastPage={result.lastPage} hrefFor={hrefFor} />
        </div>
      </div>
    </div>
  );
}
