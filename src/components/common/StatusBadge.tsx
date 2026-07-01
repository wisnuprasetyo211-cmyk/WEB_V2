import { Badge } from "./Badge";

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const map: Record<string, "success" | "warning" | "danger" | "info"> = {
    "Lunas": "success", "aktif": "success",
    "Cicilan": "warning", "Belum Lunas": "warning",
    "Jatuh Tempo": "danger", "nonaktif": "danger",
  };
  return <Badge variant={map[status] || "default"}>{status}</Badge>;
}
