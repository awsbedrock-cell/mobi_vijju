import { HashRouter, NavLink, Navigate, Route, Routes } from 'react-router';
import { Categories } from './pages/Categories';
import { Units } from './pages/Units';
import { Variants } from './pages/Variants';
import { Warranties } from './pages/Warranties';
import { catalogCopy as copy } from './strings/catalog';

const catalogRoutes = [
  { path: '/categories', label: copy.categories, component: Categories },
  { path: '/units', label: copy.units, component: Units },
  { path: '/variants', label: copy.variants, component: Variants },
  { path: '/warranties', label: copy.warranties, component: Warranties },
];

export function App() {
  return (
    <HashRouter>
      <div className="mx-auto max-w-6xl px-4 py-4">
        <nav aria-label={copy.navigation} className="flex flex-wrap gap-2 border-b border-mobi-border bg-mobi-surface p-2">
          {catalogRoutes.map(({ path, label }) => (
            <NavLink key={path} to={path} className="rounded-md px-3 py-2 text-mobi-text hover:underline aria-[current=page]:bg-mobi-muted">
              {label}
            </NavLink>
          ))}
        </nav>
        <Routes>
          {catalogRoutes.map(({ path, component: Screen }) => <Route key={path} path={path} element={<Screen />} />)}
          <Route path="*" element={<Navigate replace to="/categories" />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
