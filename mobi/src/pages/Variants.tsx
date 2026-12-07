import { CatalogEditor } from '../components/catalog/CatalogEditor';
import { variants, variantSpec, variantStatuses, type Variant } from '../data/variant';
import { catalogCopy as copy } from '../strings/catalog';

const priceFormat = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

function newVariant(id: number): Variant {
  return { id, variant: '', sku: '', price: 0, quantity: 0, stock: 0, status: variantStatuses[0] };
}

export function Variants() {
  return <CatalogEditor title={copy.variants} addLabel={copy.addVariant} fields={variantSpec} initialRows={variants} newRow={newVariant}
    format={(field, value) => field === 'price' ? priceFormat.format(Number(value)) : value} />;
}
