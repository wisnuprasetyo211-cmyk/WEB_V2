import type { InventoryItem } from "@/types/inventory";
import { mockInventory } from "./_mocks/data";
import { mockDelay, mockResolve } from "./_internal/mockDelay";

let inventoryStore: InventoryItem[] = [...mockInventory];

export async function getInventory(): Promise<InventoryItem[]> {
  // TODO: const { data, error } = await getSupabase().from("inventory").select("*");
  return mockResolve(inventoryStore);
}

export async function getInventoryItem(id: number): Promise<InventoryItem | null> {
  await mockDelay();
  return inventoryStore.find((item) => item.id === id) ?? null;
}

export async function updateInventoryItem(
  id: number,
  input: Partial<Omit<InventoryItem, "id">>,
): Promise<InventoryItem> {
  await mockDelay();
  const index = inventoryStore.findIndex((item) => item.id === id);
  if (index === -1) throw new Error(`Inventory item ${id} not found`);
  const updated = { ...inventoryStore[index], ...input };
  inventoryStore = inventoryStore.map((item) => (item.id === id ? updated : item));
  return updated;
}
