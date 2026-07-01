export type PaymentStatus = "Lunas" | "Belum Lunas" | "Cicilan" | "Jatuh Tempo";

export interface Purchase {
  id: string;
  date: string;
  farmer: string;
  coffeeType: string;
  weight: number;
  moisture: number;
  pricePerKg: number;
  total: number;
  status: PaymentStatus;
}

export interface CreatePurchaseInput {
  date: string;
  farmer: string;
  coffeeType: string;
  weight: number;
  moisture: number;
  pricePerKg: number;
  status: PaymentStatus;
}

export interface Payable {
  id: string;
  farmer: string;
  amount: number;
  due: string;
  remaining: number;
  status: PaymentStatus;
}
