import { useState, type FormEvent } from 'react';
import { Table } from '../components/ui/Table';
import { brand } from '../config/brand';
import { categories, categoryStatuses, isCategory, validateCategory, type Category } from '../data/category';
import { readStored, writeStored } from '../lib/persist';
import { categoryCopy as copy } from '../strings/categories';

const storageKey = 'mobi:categories';
const columns = [copy.name, copy.code, copy.products, copy.status, copy.created, copy.action];
const fieldClass = 'rounded-md border border-mobi-border bg-mobi-surface px-3 py-2';
const actionClass = 'rounded-md px-3 py-2 font-medium text-primary hover:underline';
const primaryClass = 'rounded-md bg-primary px-3 py-2 font-medium text-white hover:bg-primary-hover';

function initialRows() {
  const stored = readStored(storageKey);
  return Array.isArray(stored) && stored.every(isCategory) ? stored : [...categories];
}

export function Categories() {
  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState<Category | null>(null);
  const [deletion, setDeletion] = useState<Category | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [saved, setSaved] = useState(true);
  const query = search.trim().toLowerCase();
  const visible = rows.filter(row =>
    (!status || row.status === status) &&
    (row.category.toLowerCase().includes(query) || row.code.toLowerCase().includes(query)),
  );

  function updateRows(next: Category[]) {
    setSaved(writeStored(storageKey, next));
    setRows(next);
  }

  function edit(category: Category | null) {
    setErrors([]);
    setDeletion(null);
    setDraft(category ?? {
      id: Math.max(0, ...rows.map(row => row.id)) + 1,
      category: '',
      code: '',
      products: 0,
      status: categoryStatuses[0],
      created: new Date().toISOString().slice(0, 10),
    });
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const row = { ...draft, category: draft.category.trim(), code: draft.code.trim() };
    const issues = validateCategory(row);
    setErrors(issues);
    if (issues.length) return;
    updateRows(rows.some(item => item.id === row.id)
      ? rows.map(item => item.id === row.id ? row : item)
      : [...rows, row]);
    setDraft(null);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-5 rounded-lg bg-mobi-surface px-4 py-8 text-mobi-text">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <a className="inline-flex items-center gap-2 text-sm text-primary hover:underline" href="./index.html">
            <img src={brand.logo} alt={brand.name} className="h-5 w-auto" />{copy.dashboard}
          </a>
          <h1 className="mt-3 text-3xl font-semibold">{copy.heading}</h1>
        </div>
        <button type="button" className={primaryClass} onClick={() => edit(null)}>{copy.add}</button>
      </header>
      <div className="flex flex-wrap gap-3">
        <input className={fieldClass} type="search" aria-label={copy.search} placeholder={copy.search}
          value={search} onChange={event => setSearch(event.target.value)} />
        <select className={fieldClass} aria-label={copy.status} value={status} onChange={event => setStatus(event.target.value)}>
          <option value="">{copy.allStatuses}</option>
          {categoryStatuses.map(value => <option key={value}>{value}</option>)}
        </select>
      </div>
      {!saved && <p role="status">{copy.persistError}</p>}
      {draft && (
        <form className="space-y-3 rounded-lg border border-mobi-border bg-mobi-surface p-4" onSubmit={save}>
          <div className="grid gap-3 sm:grid-cols-4">
            <label className="grid gap-1">{copy.name}
              <input className={fieldClass} required value={draft.category} onChange={event => setDraft({ ...draft, category: event.target.value })} />
            </label>
            <label className="grid gap-1">{copy.code}
              <input className={fieldClass} required value={draft.code} onChange={event => setDraft({ ...draft, code: event.target.value })} />
            </label>
            <label className="grid gap-1">{copy.products}
              <input className={fieldClass} type="number" min={0} value={draft.products}
                onChange={event => setDraft({ ...draft, products: Number(event.target.value) })} />
            </label>
            <label className="grid gap-1">{copy.status}
              <select className={fieldClass} value={draft.status} onChange={event => {
                const next = categoryStatuses.find(value => value === event.target.value);
                if (next) setDraft({ ...draft, status: next });
              }}>
                {categoryStatuses.map(value => <option key={value}>{value}</option>)}
              </select>
            </label>
          </div>
          {errors.length > 0 && <ul role="alert">{errors.map(error => <li key={error}>{error}</li>)}</ul>}
          <button className={primaryClass}>{copy.save}</button>
          <button className={actionClass} type="button" onClick={() => setDraft(null)}>{copy.cancel}</button>
        </form>
      )}
      {deletion && (
        <section className="rounded-lg border border-mobi-border bg-mobi-surface p-4" aria-label={copy.remove}>
          <p>{deletion.category}</p>
          <button type="button" className={primaryClass} onClick={() => {
            updateRows(rows.filter(row => row.id !== deletion.id));
            setDeletion(null);
          }}>{copy.remove}</button>
          <button type="button" className={actionClass} onClick={() => setDeletion(null)}>{copy.cancel}</button>
        </section>
      )}
      <Table columns={columns}>
        {visible.map(row => (
          <tr key={row.id}>
            <td>{row.category}</td><td>{row.code}</td><td>{row.products}</td><td>{row.status}</td><td>{row.created}</td>
            <td>
              <button className={actionClass} type="button" onClick={() => edit(row)}>{copy.edit}</button>
              <button className={actionClass} type="button" onClick={() => {
                setDraft(null);
                setDeletion(row);
              }}>{copy.remove}</button>
            </td>
          </tr>
        ))}
        {!visible.length && <tr><td colSpan={columns.length}>{copy.empty}</td></tr>}
      </Table>
    </main>
  );
}
