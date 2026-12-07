import type { EntitySpec } from '../lib/validation';
import { catalogCopy as copy } from '../strings/catalog';
import { categoryStatuses } from './category';

export const unitSpec = {
  name: { label: copy.unitName, required: true, type: 'string' },
  code: { label: copy.code, required: true, type: 'string' },
  type: { label: copy.unitType, required: true, type: 'string' },
  products: { label: copy.products, type: 'number', min: 0 },
  created: { label: copy.created, type: 'date' },
  status: { label: copy.status, required: true, enum: categoryStatuses },
} satisfies EntitySpec;

export type Unit = {
  id: number;
  name: string;
  code: string;
  type: string;
  products: number;
  created: string;
  status: (typeof categoryStatuses)[number];
};

export const units: readonly Unit[] = [
  { id: 1, name: "Kilogram", code: "KG", type: "Weight", products: 145, created: "2024-01-10", status: "Active" },
  { id: 2, name: "Gram", code: "G", type: "Weight", products: 89, created: "2024-02-15", status: "Inactive" },
  { id: 3, name: "Piece", code: "PCS", type: "Count", products: 512, created: "2024-03-20", status: "Active" },
  { id: 4, name: "Liter", code: "L", type: "Volume", products: 67, created: "2024-04-05", status: "Active" },
  { id: 5, name: "Milliliter", code: "ML", type: "Volume", products: 123, created: "2024-05-12", status: "Active" },
  { id: 6, name: "Meter", code: "M", type: "Length", products: 45, created: "2024-06-18", status: "Active" },
  { id: 7, name: "Box", code: "BOX", type: "Count", products: 234, created: "2024-07-22", status: "Active" },
  { id: 8, name: "Dozen", code: "DOZ", type: "Count", products: 98, created: "2024-08-30", status: "Inactive" },
  { id: 9, name: "Pack", code: "PACK", type: "Count", products: 176, created: "2024-09-14", status: "Active" },
  { id: 10, name: "Centimeter", code: "CM", type: "Length", products: 56, created: "2024-10-01", status: "Active" },
  { id: 11, name: "Ton", code: "TON", type: "Weight", products: 34, created: "2024-11-15", status: "Active" },
  { id: 12, name: "Bag", code: "BAG", type: "Count", products: 201, created: "2024-12-01", status: "Active" },
];
