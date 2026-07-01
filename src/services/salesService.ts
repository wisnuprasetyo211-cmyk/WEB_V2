import type { CreateSaleInput, Receivable, Sale } from "@/types/sale";
import { mockReceivables, mockSales } from "./_mocks/data";
import { mockDelay, mockResolve } from "./_internal/mockDelay";

let salesStore: Sale[] = [...mockSales];
let receivablesStore: Receivable[] = [...mockReceivables];

export async function getSales(): Promise<Sale[]> {
  // TODO: const { data, error } = await getSupabase().from("sales").select("*");
  return mockResolve(salesStore);
}

export async function getSale(id: string): Promise<Sale | null> {
  await mockDelay();
  return salesStore.find((s) => s.id === id) ?? null;
}

export async function createSale(input: CreateSaleInput): Promise<Sale> {
  await mockDelay();
  const total = input.weight * input.pricePerKg;
  const sale: Sale = {
    id: `PJ-${String(salesStore.length + 1).padStart(3, "0")}`,
    ...input,
    total,
  };
  salesStore = [...salesStore, sale];
  return sale;
}

export async function updateSale(id: string, input: Partial<CreateSaleInput>): Promise<Sale> {
  await mockDelay();
  const index = salesStore.findIndex((s) => s.id === id);
  if (index === -1) throw new Error(`Sale ${id} not found`);
  const weight = input.weight ?? salesStore[index].weight;
  const pricePerKg = input.pricePerKg ?? salesStore[index].pricePerKg;
  const updated: Sale = {
    ...salesStore[index],
    ...input,
    total: weight * pricePerKg,
  };
  salesStore = salesStore.map((s) => (s.id === id ? updated : s));
  return updated;
}

export async function deleteSale(id: string): Promise<void> {
  await mockDelay();
  salesStore = salesStore.filter((s) => s.id !== id);
}

export async function getReceivables(): Promise<Receivable[]> {
  // TODO: const { data, error } = await getSupabase().from("receivables").select("*");
  return mockResolve(receivablesStore);
}
