import type { CreatePurchaseInput, Payable, Purchase } from "@/types/purchase";
import { mockPayables, mockPurchases } from "./_mocks/data";
import { mockDelay, mockResolve } from "./_internal/mockDelay";

let purchasesStore: Purchase[] = [...mockPurchases];
let payablesStore: Payable[] = [...mockPayables];

export async function getPurchases(): Promise<Purchase[]> {
  // TODO: const { data, error } = await getSupabase().from("purchases").select("*");
  return mockResolve(purchasesStore);
}

export async function getPurchase(id: string): Promise<Purchase | null> {
  await mockDelay();
  return purchasesStore.find((p) => p.id === id) ?? null;
}

export async function createPurchase(input: CreatePurchaseInput): Promise<Purchase> {
  await mockDelay();
  const total = input.weight * input.pricePerKg;
  const purchase: Purchase = {
    id: `PB-${String(purchasesStore.length + 1).padStart(3, "0")}`,
    ...input,
    total,
  };
  purchasesStore = [...purchasesStore, purchase];
  return purchase;
}

export async function updatePurchase(id: string, input: Partial<CreatePurchaseInput>): Promise<Purchase> {
  await mockDelay();
  const index = purchasesStore.findIndex((p) => p.id === id);
  if (index === -1) throw new Error(`Purchase ${id} not found`);
  const weight = input.weight ?? purchasesStore[index].weight;
  const pricePerKg = input.pricePerKg ?? purchasesStore[index].pricePerKg;
  const updated: Purchase = {
    ...purchasesStore[index],
    ...input,
    total: weight * pricePerKg,
  };
  purchasesStore = purchasesStore.map((p) => (p.id === id ? updated : p));
  return updated;
}

export async function deletePurchase(id: string): Promise<void> {
  await mockDelay();
  purchasesStore = purchasesStore.filter((p) => p.id !== id);
}

export async function getPayables(): Promise<Payable[]> {
  // TODO: const { data, error } = await getSupabase().from("payables").select("*");
  return mockResolve(payablesStore);
}
