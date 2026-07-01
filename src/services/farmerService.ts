import type { CreateFarmerInput, Farmer, UpdateFarmerInput } from "@/types/farmer";
import { mockFarmers } from "./_mocks/data";
import { mockDelay, mockResolve } from "./_internal/mockDelay";

// In-memory store — replace with Supabase queries when integrating backend
let farmersStore: Farmer[] = [...mockFarmers];

export async function getFarmers(): Promise<Farmer[]> {
  // TODO: const { data, error } = await getSupabase().from("farmers").select("*");
  return mockResolve(farmersStore);
}

export async function getFarmer(id: number): Promise<Farmer | null> {
  await mockDelay();
  return farmersStore.find((f) => f.id === id) ?? null;
}

export async function createFarmer(input: CreateFarmerInput): Promise<Farmer> {
  await mockDelay();
  const farmer: Farmer = {
    id: Math.max(0, ...farmersStore.map((f) => f.id)) + 1,
    ...input,
    totalTx: 0,
    status: "aktif",
  };
  farmersStore = [...farmersStore, farmer];
  return farmer;
}

export async function updateFarmer(id: number, input: UpdateFarmerInput): Promise<Farmer> {
  await mockDelay();
  const index = farmersStore.findIndex((f) => f.id === id);
  if (index === -1) throw new Error(`Farmer ${id} not found`);
  const updated = { ...farmersStore[index], ...input };
  farmersStore = farmersStore.map((f) => (f.id === id ? updated : f));
  return updated;
}

export async function deleteFarmer(id: number): Promise<void> {
  await mockDelay();
  farmersStore = farmersStore.filter((f) => f.id !== id);
}
