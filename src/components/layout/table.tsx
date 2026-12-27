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
};

export default function DataTable<T>({ columns, rows, getRowKey, emptyMessage = "No data found." }: Props<T>) {
  return (
    <Table className="min-w-[1000px] table-fixed text-center text-lg leading-[1.3] text-primary-500">
      <colgroup>
        {columns.map((column) => (
          <col key={column.title} style={{ width: column.width }} />
        ))}
      </colgroup>

      <TableHeader>
        <TableRow className="rounded-lg border-0 shadow-[0_4px_4px_rgba(0,0,0,0.2)] hover:bg-transparent">
          {columns.map((column) => (
            <TableHead
              key={column.title}
              className="h-[83px] bg-table-head px-3 text-center text-xl leading-snug font-semibold whitespace-normal text-primary-500 first:rounded-l-lg first:pl-6 first:text-left last:rounded-r-lg last:pr-7"
            >
              {column.title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody className="before:block before:h-4">
        {rows.length === 0 && (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-40 text-center">{emptyMessage}</TableCell>
          </TableRow>
        )}

        {rows.map((row) => (
          <TableRow key={getRowKey(row)} className="h-[104px] border-0 hover:bg-transparent">
            {columns.map((column) => (
              <TableCell key={column.title} className={column.className}>
                {column.render(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
