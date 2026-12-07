import type { ReactNode } from 'react';

export function Table({ columns, children }: { columns: readonly ReactNode[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-mobi-border bg-mobi-surface">
      <table className="w-full border-collapse whitespace-nowrap text-left text-sm">
        <thead className="border-b border-mobi-border bg-mobi-muted">
          <tr>{columns.map((column, index) => <th key={index} scope="col" className="px-4 py-3">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-mobi-border [&_td]:px-4 [&_td]:py-3">{children}</tbody>
      </table>
    </div>
  );
}
