import { useState } from "react";
import type { Toast, ToastType } from "@/types";

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [toastId, setToastId] = useState(0);

  const addToast = (message: string, type: ToastType = "success") => {
    const id = toastId + 1;
    setToastId(id);
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  };

  const removeToast = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));

  return { toasts, addToast, removeToast };
}
