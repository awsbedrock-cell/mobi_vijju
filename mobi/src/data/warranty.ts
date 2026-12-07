import type { EntitySpec } from '../lib/validation';
import { catalogCopy as copy } from '../strings/catalog';

export const warrantyTypes = ['Manufacturer', 'Store', 'Extended'] as const;
export const warrantyStatuses = ['Active', 'Expired', 'Pending Claim'] as const;
export const defaultWarrantyImage = 'assets/images/products/img-01.png';

export const warrantySpec = {
  product: { label: copy.product, required: true, type: 'string' },
  sku: { label: copy.sku, required: true, type: 'string' },
  customer: { label: copy.customer, required: true, type: 'string' },
  warrantyType: { label: copy.warrantyType, enum: warrantyTypes },
  purchaseDate: { label: copy.purchaseDate, required: true, type: 'date' },
  warrantyStart: { label: copy.warrantyStart, required: true, type: 'date' },
  warrantyEnd: { label: copy.warrantyEnd, required: true, type: 'date' },
  status: { label: copy.status, enum: warrantyStatuses },
} satisfies EntitySpec;

export type Warranty = {
  id: number;
  product: string;
  sku: string;
  customer: string;
  warrantyType: (typeof warrantyTypes)[number];
  purchaseDate: string;
  warrantyStart: string;
  warrantyEnd: string;
  status: (typeof warrantyStatuses)[number];
  image: string;
};

export const warranties: readonly Warranty[] = [
  { id: 1, product: "Apple iPhone 15", sku: "APL-15", customer: "John Doe", warrantyType: "Manufacturer", purchaseDate: "2025-01-01", status: "Active", warrantyStart: "2025-01-01", warrantyEnd: "2026-01-01", image: "assets/images/products/img-01.png" },
  { id: 2, product: "Samsung Galaxy S24", sku: "SAM-S24", customer: "Jane Smith", warrantyType: "Store", purchaseDate: "2025-02-15", status: "Expired", warrantyStart: "2025-02-15", warrantyEnd: "2025-08-15", image: "assets/images/products/img-02.png" },
  { id: 3, product: "OnePlus 12R 5G (256GB)", sku: "NIK-AMX", customer: "Alice Johnson", warrantyType: "Extended", purchaseDate: "2025-03-20", status: "Pending Claim", warrantyStart: "2025-03-20", warrantyEnd: "2027-03-20", image: "assets/images/products/img-03.png" },
  { id: 4, product: "Nothing Phone (2a) 5G", sku: "SON-PS5", customer: "Bob Brown", warrantyType: "Manufacturer", purchaseDate: "2025-04-10", status: "Active", warrantyStart: "2025-04-10", warrantyEnd: "2026-04-10", image: "assets/images/products/img-04.png" },
  { id: 5, product: "Samsung Galaxy A55 5G", sku: "DEL-X13", customer: "Charlie Davis", warrantyType: "Store", purchaseDate: "2025-05-05", status: "Active", warrantyStart: "2025-05-05", warrantyEnd: "2026-05-05", image: "assets/images/products/img-05.png" },
  { id: 6, product: "Redmi Note 13 Pro+ 5G", sku: "ADI-UB", customer: "Dana Evans", warrantyType: "Extended", purchaseDate: "2025-06-25", status: "Expired", warrantyStart: "2025-06-25", warrantyEnd: "2025-12-25", image: "assets/images/products/img-06.png" },
  { id: 7, product: "LG OLED TV", sku: "LG-OLED", customer: "Evan Fox", warrantyType: "Manufacturer", purchaseDate: "2025-07-30", status: "Pending Claim", warrantyStart: "2025-07-30", warrantyEnd: "2027-07-30", image: "assets/images/products/img-07.png" },
  { id: 8, product: "Canon EOS R5", sku: "CAN-R5", customer: "Fiona Green", warrantyType: "Store", purchaseDate: "2025-08-12", status: "Active", warrantyStart: "2025-08-12", warrantyEnd: "2026-08-12", image: "assets/images/products/img-08.png" },
  { id: 9, product: "Bose QuietComfort 45", sku: "BOS-QC45", customer: "George Harris", warrantyType: "Extended", purchaseDate: "2025-09-18", status: "Active", warrantyStart: "2025-09-18", warrantyEnd: "2027-09-18", image: "assets/images/products/img-09.png" },
  { id: 10, product: "Microsoft Surface Pro", sku: "MS-SP", customer: "Hannah Irving", warrantyType: "Manufacturer", purchaseDate: "2025-10-22", status: "Expired", warrantyStart: "2025-10-22", warrantyEnd: "2026-04-22", image: "assets/images/products/img-10.png" },
  { id: 11, product: "GoPro Hero 12", sku: "GP-H12", customer: "Ian Jackson", warrantyType: "Store", purchaseDate: "2025-11-05", status: "Pending Claim", warrantyStart: "2025-11-05", warrantyEnd: "2026-11-05", image: "assets/images/products/img-11.png" },
  { id: 12, product: "Fitbit Charge 5", sku: "FB-C5", customer: "Jill Kelly", warrantyType: "Extended", purchaseDate: "2025-12-01", status: "Active", warrantyStart: "2025-12-01", warrantyEnd: "2027-12-01", image: "assets/images/products/img-12.png" },
];
