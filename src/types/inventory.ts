export interface InventoryItem {
  id: number;
  type: string;
  incoming: number;
  outgoing: number;
  current: number;
  unit: string;
  minStock: number;
}

export const COFFEE_TYPES = [
  "Arabika",
  "Gayo",
  "Toraja",
  "Robusta",
  "Mandailing",
  "Flores",
] as const;

export type CoffeeType = (typeof COFFEE_TYPES)[number];
