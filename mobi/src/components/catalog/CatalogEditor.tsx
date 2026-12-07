import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { validateRecord, type EntitySpec } from '../../lib/validation';
import { catalogCopy as copy } from '../../strings/catalog';
import { Table } from '../ui/Table';

type Row = { id: number; status: string } & Record<string, string | number>;

type Props = {
  title: string;
  addLabel: string;
  initialRows: readonly Row[];
  fields: EntitySpec;
  readOnlyFields?: readonly string[];
  extraFilter?: { field: string; allLabel: string };
  newRow: (id: number) => Row;
  format?: (field: string, value: string | number, row: Row) => ReactNode;
};

const pageSize = 10;
const fieldClass = 'rounded-md border border-mobi-border bg-mobi-surface px-3 py-2';
const buttonClass = 'rounded-md px-3 py-2 font-medium text-primary hover:underline disabled:opacity-50';
const primaryClass = 'rounded-md bg-primary px-3 py-2 font-medium text-white hover:bg-primary-hover';

export function CatalogEditor({ title, addLabel, initialRows, fields, readOnlyFields = [], extraFilter, newRow, format }: Props) {
  const formId = useId();
  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [extraValue, setExtraValue] = useState('');
  const [draft, setDraft] = useState<Row | null>(null);
  const [deletion, setDeletion] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<{ field: string; descending: boolean } | null>(null);
  const [page, setPage] = useState(1);
  const fieldEntries = Object.entries(fields);
  const query = search.trim().toLocaleLowerCase();
  const filtered = rows.filter(row => (!status || row.status === status) &&
    (!extraFilter || !extraValue || row[extraFilter.field] === extraValue) &&
    fieldEntries.some(([key]) => String(row[key]).toLocaleLowerCase().includes(query)));

  if (sort) {
    filtered.sort((first, second) => {
      const a = first[sort.field];
      const b = second[sort.field];
      const result = typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b));
      return sort.descending ? -result : result;
    });
  }

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const activePage = Math.min(page, pages);
  const visible = filtered.slice((activePage - 1) * pageSize, activePage * pageSize);
  const deleting = rows.find(row => row.id === deletion);

  function edit(row: Row) {
    setDeletion(null);
    setErrors({});
    setDraft(row);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const issues = validateRecord(draft, fields);
    setErrors(issues);
    if (Object.keys(issues).length) return;
    const row = { ...draft };
    for (const [key, spec] of fieldEntries) {
      row[key] = spec.type === 'number' ? Number(row[key]) : String(row[key]).trim();
    }
    setRows(current => current.some(item => item.id === row.id)
      ? current.map(item => item.id === row.id ? row : item)
      : [...current, row]);
    setDraft(null);
  }

  const columns = fieldEntries.map(([field, spec]) => (
    <button className="hover:underline" type="button" onClick={() => {
      setSort({ field, descending: sort?.field === field && !sort.descending });
      setPage(1);
    }}>
      {spec.label ?? field}{sort?.field === field && <span aria-hidden>{sort.descending ? ' ↓' : ' ↑'}</span>}
    </button>
  ));

  return (
    <main className="space-y-5 rounded-lg bg-mobi-surface p-4 text-mobi-text">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">{title}</h1>
        <button className={primaryClass} type="button" onClick={() => edit(newRow(Math.max(0, ...rows.map(row => row.id)) + 1))}>
          {addLabel}
        </button>
      </header>
      <div className="flex flex-wrap gap-3">
        <input aria-label={copy.search} className={fieldClass} placeholder={copy.search} type="search" value={search}
          onChange={event => { setSearch(event.target.value); setPage(1); }} />
        <select aria-label={copy.status} className={fieldClass} value={status}
          onChange={event => { setStatus(event.target.value); setPage(1); }}>
          <option value="">{copy.allStatuses}</option>
          {fields.status.enum?.map(option => <option key={option}>{option}</option>)}
        </select>
        {extraFilter && (
          <select aria-label={fields[extraFilter.field].label} className={fieldClass} value={extraValue}
            onChange={event => { setExtraValue(event.target.value); setPage(1); }}>
            <option value="">{extraFilter.allLabel}</option>
            {fields[extraFilter.field].enum?.map(option => <option key={option}>{option}</option>)}
          </select>
        )}
      </div>
      {draft && (
        <form onSubmit={save} className="space-y-3 rounded-lg border border-mobi-border p-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {fieldEntries.filter(([field]) => !readOnlyFields.includes(field)).map(([field, spec]) => (
              <div className="grid gap-1" key={field}>
                <label htmlFor={formId + field}>{spec.label ?? field}</label>
                {spec.enum ? (
                  <select id={formId + field} className={fieldClass} value={draft[field]}
                    onChange={event => setDraft({ ...draft, [field]: event.target.value })}>
                    {spec.enum.map(option => <option key={option}>{option}</option>)}
                  </select>
                ) : (
                  <input id={formId + field} className={fieldClass}
                    type={spec.type === 'number' || spec.type === 'date' ? spec.type : 'text'} value={draft[field]}
                    min={spec.type === 'number' ? spec.min : undefined} step={field === 'price' ? '0.01' : undefined}
                    required={spec.required} onChange={event => setDraft({ ...draft, [field]: event.target.value })} />
                )}
                {errors[field] && <span role="alert">{errors[field]}</span>}
              </div>
            ))}
          </div>
          <button className={primaryClass}>{copy.save}</button>
          <button className={buttonClass} type="button" onClick={() => setDraft(null)}>{copy.cancel}</button>
        </form>
      )}
      {deleting && (
        <section className="rounded-lg border border-mobi-border p-4" aria-label={copy.remove}>
          <p>{deleting[fieldEntries[0][0]]}</p>
          <button className={primaryClass} type="button" onClick={() => {
            setRows(current => current.filter(row => row.id !== deletion));
            setDeletion(null);
            setPage(activePage);
          }}>{copy.remove}</button>
          <button className={buttonClass} type="button" onClick={() => setDeletion(null)}>{copy.cancel}</button>
        </section>
      )}
      <Table columns={[...columns, copy.actions]}>
        {visible.map(row => (
          <tr key={row.id}>
            {fieldEntries.map(([key]) => <td key={key}>{format ? format(key, row[key], row) : row[key]}</td>)}
            <td>
              <button className={buttonClass} type="button" onClick={() => edit(row)}>{copy.edit}</button>
              <button className={buttonClass} type="button" onClick={() => { setDraft(null); setDeletion(row.id); }}>{copy.remove}</button>
            </td>
          </tr>
        ))}
        {!visible.length && <tr><td colSpan={columns.length + 1}>{copy.empty}</td></tr>}
      </Table>
      <div className="flex items-center gap-3">
        <button className={buttonClass} type="button" disabled={activePage === 1} onClick={() => setPage(activePage - 1)}>{copy.previous}</button>
        <span>{copy.page(activePage, pages)}</span>
        <button className={buttonClass} type="button" disabled={activePage === pages} onClick={() => setPage(activePage + 1)}>{copy.next}</button>
      </div>
    </main>
  );
}
