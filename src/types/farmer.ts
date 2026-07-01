export type FarmerStatus = "aktif" | "nonaktif";

export interface Farmer {
  id: number;
  name: string;
  phone: string;
  address: string;
  coffeeType: string;
  totalTx: number;
  status: FarmerStatus;
}

export interface CreateFarmerInput {
  name: string;
  phone: string;
  address: string;
  coffeeType: string;
}

export interface UpdateFarmerInput extends Partial<CreateFarmerInput> {
  status?: FarmerStatus;
}
