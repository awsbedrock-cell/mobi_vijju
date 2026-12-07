import type { EntitySpec } from '../lib/validation';
import { catalogCopy as copy } from '../strings/catalog';

export const variantStatuses = ['Active', 'Low Stock', 'Out of Stock'] as const;

export const variantSpec = {
  variant: { label: copy.variantName, required: true, type: 'string' },
  sku: { label: copy.sku, required: true, type: 'string' },
  price: { label: copy.price, required: true, type: 'number', min: 0 },
  quantity: { label: copy.quantity, required: true, type: 'number', min: 0 },
  stock: { label: copy.stock, required: true, type: 'number', min: 0 },
  status: { label: copy.status, required: true, enum: variantStatuses },
} satisfies EntitySpec;

export type Variant = {
  id: number;
  variant: string;
  sku: string;
  price: number;
  quantity: number;
  stock: number;
  status: (typeof variantStatuses)[number];
};

export const variants: readonly Variant[] = [
  { id: 1, variant: "Black / Small", sku: "TSH-BLK-S", price: 29.99, quantity: 150, stock: 120, status: "Active" },
  { id: 2, variant: "Black / Medium", sku: "TSH-BLK-M", price: 29.99, quantity: 200, stock: 180, status: "Active" },
  { id: 3, variant: "Black / Large", sku: "TSH-BLK-L", price: 29.99, quantity: 180, stock: 95, status: "Active" },
  { id: 4, variant: "White / Small", sku: "TSH-WHT-S", price: 29.99, quantity: 100, stock: 45, status: "Low Stock" },
  { id: 5, variant: "White / Medium", sku: "TSH-WHT-M", price: 29.99, quantity: 150, stock: 120, status: "Active" },
  { id: 6, variant: "White / Large", sku: "TSH-WHT-L", price: 29.99, quantity: 120, stock: 30, status: "Low Stock" },
  { id: 7, variant: "Red / Small", sku: "TSH-RED-S", price: 32.99, quantity: 80, stock: 0, status: "Out of Stock" },
  { id: 8, variant: "Red / Medium", sku: "TSH-RED-M", price: 32.99, quantity: 90, stock: 65, status: "Active" },
  { id: 9, variant: "Red / Large", sku: "TSH-RED-L", price: 32.99, quantity: 70, stock: 20, status: "Low Stock" },
  { id: 10, variant: "Blue / Small", sku: "TSH-BLU-S", price: 32.99, quantity: 110, stock: 100, status: "Active" },
  { id: 11, variant: "Blue / Medium", sku: "TSH-BLU-M", price: 32.99, quantity: 130, stock: 110, status: "Active" },
  { id: 12, variant: "Blue / Large", sku: "TSH-BLU-L", price: 32.99, quantity: 95, stock: 5, status: "Low Stock" },
  { id: 13, variant: "Gray / Small", sku: "TSH-GRY-S", price: 34.99, quantity: 60, stock: 55, status: "Active" },
  { id: 14, variant: "Gray / Medium", sku: "TSH-GRY-M", price: 34.99, quantity: 85, stock: 70, status: "Active" },
  { id: 15, variant: "Gray / Large", sku: "TSH-GRY-L", price: 34.99, quantity: 75, stock: 15, status: "Low Stock" },
  { id: 16, variant: "Navy / Small", sku: "TSH-NVY-S", price: 33.99, quantity: 90, stock: 80, status: "Active" },
  { id: 17, variant: "Navy / Medium", sku: "TSH-NVY-M", price: 33.99, quantity: 115, stock: 95, status: "Active" },
  { id: 18, variant: "Navy / Large", sku: "TSH-NVY-L", price: 33.99, quantity: 105, stock: 25, status: "Low Stock" },
  { id: 19, variant: "Green / Small", sku: "TSH-GRN-S", price: 31.99, quantity: 70, stock: 0, status: "Out of Stock" },
  { id: 20, variant: "Green / Medium", sku: "TSH-GRN-M", price: 31.99, quantity: 100, stock: 88, status: "Active" },
  { id: 21, variant: "Green / Large", sku: "TSH-GRN-L", price: 31.99, quantity: 80, stock: 10, status: "Low Stock" },
  { id: 22, variant: "Yellow / Small", sku: "TSH-YEL-S", price: 30.99, quantity: 50, stock: 40, status: "Active" },
  { id: 23, variant: "Yellow / Medium", sku: "TSH-YEL-M", price: 30.99, quantity: 65, stock: 50, status: "Active" },
  { id: 24, variant: "Purple / Medium", sku: "TSH-PUR-M", price: 35.99, quantity: 40, stock: 0, status: "Out of Stock" },
  { id: 25, variant: "Orange / Large", sku: "TSH-ORG-L", price: 33.99, quantity: 55, stock: 12, status: "Low Stock" },
  { id: 26, variant: "Orange / Small", sku: "TSH-ORG-S", price: 33.99, quantity: 45, stock: 0, status: "Out of Stock" },
];
