import { Bell, LogOut, Search } from "lucide-react";
import type { AddToastFn, Page, ToastType } from "@/types";

interface TopbarProps {
  page: Page;
  onLogout: () => void;
  addToast: AddToastFn;
}

export function Topbar({ page, onLogout, addToast }: TopbarProps) {
  const titles: Record<Page, string> = {
    login: "", dashboard: "Dashboard", farmers: "Data Petani",
    purchases: "Pembelian", sales: "Penjualan", inventory: "Stok",
    accounts: "Piutang & Hutang", reports: "Laporan", settings: "Pengaturan",
  };
  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-base font-semibold text-foreground">{titles[page]}</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Cari..."
            className="pl-9 pr-4 py-1.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 w-48"
          />
        </div>
        <button onClick={() => addToast("Tidak ada notifikasi baru", "info" as ToastType)}
          className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-colors">
          <Bell className="w-4 h-4 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-border">
          <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">AK</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-foreground leading-none">Ahmad Kurniawan</p>
            <p className="text-[11px] text-muted-foreground leading-none mt-0.5">Admin</p>
          </div>
          <button onClick={onLogout} className="ml-1 p-1.5 rounded-lg hover:bg-muted transition-colors">
            <LogOut className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
