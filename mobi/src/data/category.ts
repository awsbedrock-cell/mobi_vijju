import { validateRecord, type EntitySpec } from '../lib/validation';

export const categoryStatuses = ['Active', 'Inactive'] as const;
export type CategoryStatus = (typeof categoryStatuses)[number];

export interface Category {
  id: number;
  category: string;
  code: string;
  products: number;
  status: CategoryStatus;
  created: string;
}

export const categorySpec = {
  category: { label: 'Category Name', required: true, type: 'string' },
  code: { label: 'Code', required: true, type: 'string' },
  products: { label: 'Products Count', type: 'number', min: 0 },
  status: { label: 'Status', required: true, enum: categoryStatuses },
  created: { label: 'Created', required: true, type: 'date' },
} satisfies EntitySpec;

export function validateCategory(category: Category): string[] {
  return Object.values(validateRecord({ ...category }, categorySpec));
}

export function isCategory(value: unknown): value is Category {
  if (typeof value !== 'object' || value === null) return false;
  const row = value as Record<string, unknown>;
  return typeof row.id === 'number' && Number.isSafeInteger(row.id) &&
    typeof row.category === 'string' && typeof row.code === 'string' &&
    typeof row.products === 'number' && typeof row.created === 'string' &&
    categoryStatuses.some(status => status === row.status) &&
    Object.keys(validateRecord(row, categorySpec)).length === 0;
}

export const categories: readonly Category[] = [
  { id: 1, category: "Electronics", code: "ELE-001", products: 245, status: "Active", created: "2024-01-15" },
  { id: 2, category: "Fashion", code: "FAS-002", products: 189, status: "Active", created: "2024-02-20" },
  { id: 3, category: "Home & Garden", code: "HOM-003", products: 98, status: "Active", created: "2024-03-10" },
  { id: 4, category: "Sports", code: "SPO-004", products: 67, status: "Active", created: "2024-04-05" },
  { id: 5, category: "Beauty", code: "BEA-005", products: 134, status: "Active", created: "2024-05-12" },
  { id: 6, category: "Books", code: "BOK-006", products: 312, status: "Inactive", created: "2024-06-18" },
  { id: 7, category: "Chargerss & Games", code: "CHG-007", products: 156, status: "Active", created: "2024-07-22" },
  { id: 8, category: "Automotive", code: "AUT-008", products: 78, status: "Active", created: "2024-08-30" },
  { id: 9, category: "Health", code: "HEA-009", products: 203, status: "Active", created: "2024-09-14" },
  { id: 10, category: "Jewelry", code: "JEW-010", products: 89, status: "Active", created: "2024-10-01" },
  { id: 11, category: "Food & Grocery", code: "FOD-011", products: 420, status: "Active", created: "2024-10-15" },
  { id: 12, category: "Furniture", code: "FUR-012", products: 54, status: "Active", created: "2024-11-03" },
  { id: 13, category: "Pet Supplies", code: "PET-013", products: 112, status: "Inactive", created: "2024-11-20" },
  { id: 14, category: "Office Supplies", code: "OFF-014", products: 95, status: "Active", created: "2024-12-01" },
  { id: 15, category: "Baby Products", code: "BAB-015", products: 76, status: "Active", created: "2024-12-10" },
];
