import type { ReactNode } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export type Column<T> = {
  title: string;
  width: string;
  render: (row: T) => ReactNode;
  className?: string;
};

type Props<T> = {
  columns: Column<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyMessage?: string;
  variant?: "shadow" | "divided";
  dense?: boolean; // smaller text and padding, for tables with many columns
};

export default function DataTable<T>({ columns, rows, getRowKey, emptyMessage = "No data found.", variant = "shadow", dense = false }: Props<T>) {
  const divided = variant === "divided";

  return (
    <>
    {/* Phones: one card per row, with the column title next to each value */}
    <ul className="space-y-3 p-3 text-sm text-primary-500 md:hidden">
      {rows.length === 0 && <li className="py-10 text-center">{emptyMessage}</li>}
      {rows.map((row) => (
        <li key={getRowKey(row)} className="rounded-xl border border-black/15 p-3">
          <dl className="space-y-2">
            {columns.map((column) => (
              <div key={column.title} className="flex items-center justify-between gap-4">
                <dt className="shrink-0 font-semibold">{column.title}</dt>
                <dd className="min-w-0 text-right break-words">{column.render(row)}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>

    <div className="hidden md:block">
    <Table className={`table-fixed text-center leading-[1.3] text-primary-500 ${dense ? "min-w-[1150px] text-sm" : "min-w-[1000px] text-lg"}`}>
      <colgroup>
        {columns.map((column) => (
          <col key={column.title} style={{ width: column.width }} />
        ))}
      </colgroup>

      <TableHeader>
        <TableRow className={`rounded-lg border-0 hover:bg-transparent ${divided ? "" : "shadow-[0_4px_4px_rgba(0,0,0,0.2)]"}`}>
          {columns.map((column) => (
            <TableHead
              key={column.title}
              className={`bg-table-head text-center leading-snug font-semibold whitespace-normal text-primary-500 first:rounded-l-lg first:pl-6 first:text-left last:rounded-r-lg ${dense ? "h-[87px] px-1 text-base last:pr-4" : "h-[83px] px-3 text-xl last:pr-7"}`}
            >
              {column.title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody className={divided ? "" : "before:block before:h-4"}>
        {rows.length === 0 && (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-40 text-center">{emptyMessage}</TableCell>
          </TableRow>
        )}

        {rows.map((row) => (
          <TableRow key={getRowKey(row)} className={`hover:bg-transparent ${divided ? "h-[78px] border-b border-black/10" : dense ? "h-[120px] border-0" : "h-[104px] border-0"}`}>
            {columns.map((column) => (
              <TableCell key={column.title} className={column.className}>
                {column.render(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
    </>
  );
}
