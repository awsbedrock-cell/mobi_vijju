import { CatalogEditor } from '../components/catalog/CatalogEditor';
import { categoryStatuses } from '../data/category';
import { units, unitSpec, type Unit } from '../data/unit';
import { catalogCopy as copy } from '../strings/catalog';

function newUnit(id: number): Unit {
  return { id, name: '', code: '', type: '', products: 0, created: new Date().toISOString().slice(0, 10), status: categoryStatuses[0] };
}

export function Units() {
  return <CatalogEditor title={copy.units} addLabel={copy.addUnit} fields={unitSpec} initialRows={units} readOnlyFields={['created']} newRow={newUnit} />;
}
