import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = { page: number; lastPage: number; hrefFor: (page: number) => string };

// Example: 1 … 4 5 6 … 25
function getPages(page: number, lastPage: number) {
  const pages = [...new Set([1, page - 1, page, page + 1, lastPage, ...(page < 3 ? [2, 3] : [])])]
    .filter((p) => p >= 1 && p <= lastPage)
    .sort((a, b) => a - b);
  return pages.flatMap((p, i) => (i > 0 && p - pages[i - 1] > 1 ? ["…" + p, p] : [p]));
}

export default function TablePagination({ page, lastPage, hrefFor }: Props) {
  const item = "grid h-6.25 min-w-5.75 place-items-center rounded-sm text-base font-medium hover:bg-neutral-100";

  return (
    <nav aria-label="Pagination" className="flex items-center gap-1 text-base">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} aria-label="Previous page" className={item}>
          <ChevronLeft className="size-5 rtl:rotate-180" />
        </Link>
      ) : (
        <span aria-hidden className={`${item} opacity-40`}>
          <ChevronLeft className="size-5 rtl:rotate-180" />
        </span>
      )}
      {getPages(page, lastPage).map((p) =>
        typeof p === "string" ? (
          <span key={p}>…</span>
        ) : (
          <Link key={p} href={hrefFor(p)} aria-current={p === page ? "page" : undefined}
            className={`${item} ${p === page ? "font-bold" : ""}`}>
            {p}
          </Link>
        ),
      )}
      {page < lastPage && (
        <Link href={hrefFor(page + 1)} aria-label="Next page" className={item}>
          <ChevronRight className="size-5 rtl:rotate-180" />
        </Link>
      )}
    </nav>
  );
}
