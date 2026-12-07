import { CatalogEditor } from '../components/catalog/CatalogEditor';
import { defaultWarrantyImage, warranties, warrantySpec, warrantyStatuses, warrantyTypes, type Warranty } from '../data/warranty';
import { catalogCopy as copy } from '../strings/catalog';

function newWarranty(id: number): Warranty {
  return {
    id,
    product: '',
    sku: '',
    customer: '',
    warrantyType: warrantyTypes[0],
    purchaseDate: '',
    warrantyStart: '',
    warrantyEnd: '',
    status: warrantyStatuses[0],
    image: defaultWarrantyImage,
  };
}

export function Warranties() {
  return (
    <CatalogEditor title={copy.warranties} addLabel={copy.addWarranty} fields={warrantySpec} initialRows={warranties} newRow={newWarranty}
      extraFilter={{ field: 'warrantyType', allLabel: copy.allWarrantyTypes }}
      format={(field, value, row) => field === 'product' ? (
        <span className="flex items-center gap-2">
          <img className="size-8 object-contain" src={String(row.image)} alt="" />{value}
        </span>
      ) : value} />
  );
}
