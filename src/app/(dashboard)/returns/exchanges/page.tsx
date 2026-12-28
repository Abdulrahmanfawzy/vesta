import { Suspense } from "react";
import { getExchanges } from "@/features/exchanges/api/getExchanges";
import ExchangeStatusFilter from "@/features/exchanges/components/ExchangeStatusFilter";
import ExchangesTable from "@/features/exchanges/components/ExchangesTable";

type SearchParams = Promise<{ status?: string }>;

export default function ExchangesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="py-20 text-center">Loading exchange requests…</p>}>
      <Exchanges searchParams={searchParams} />
    </Suspense>
  );
}

async function Exchanges({ searchParams }: { searchParams: SearchParams }) {
  const { status } = await searchParams;
  const all = await getExchanges();
  // Filtered here because the API's filter parameter is not confirmed yet
  const rows = status ? all.filter((e) => e.status === status) : all;

  return (
    <div className="max-w-[1258px]">
      <ExchangeStatusFilter value={status} />
      <div className="mt-16 min-h-[528px] overflow-hidden rounded-[18px] border border-[#c5c6cd] shadow-[0_4px_4px_rgba(0,0,0,0.2)]">
        <ExchangesTable rows={rows} />
      </div>
    </div>
  );
}
