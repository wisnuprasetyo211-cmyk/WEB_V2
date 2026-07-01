export type Page =
  | "login"
  | "dashboard"
  | "farmers"
  | "purchases"
  | "sales"
  | "inventory"
  | "accounts"
  | "reports"
  | "settings";

export type ToastType = "success" | "error" | "info";

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

export interface Modal {
  type: "confirm" | "form";
  title: string;
  message?: string;
  onConfirm?: () => void;
}

export type AddToastFn = (message: string, type?: ToastType) => void;
