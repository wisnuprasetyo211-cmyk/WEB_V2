import type { PaymentStatus } from "./purchase";

export interface Sale {
  id: string;
  date: string;
  customer: string;
  coffeeType: string;
  weight: number;
  pricePerKg: number;
  total: number;
  status: PaymentStatus;
}

export interface CreateSaleInput {
  date: string;
  customer: string;
  coffeeType: string;
  weight: number;
  pricePerKg: number;
  status: PaymentStatus;
}

export interface Receivable {
  id: string;
  customer: string;
  amount: number;
  due: string;
  remaining: number;
  status: PaymentStatus;
}
