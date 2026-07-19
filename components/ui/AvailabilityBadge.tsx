import { cn } from "@/lib/utils";
import { Availability } from "@/types/product";

const styles: Record<Availability, string> = {
  "Disponible": "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  "Stock limité": "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  "Bientôt disponible": "bg-rose-50 text-rose-500 ring-1 ring-rose-200",
};

export function AvailabilityBadge({ status }: { status: Availability }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        styles[status]
      )}
    >
      {status}
    </span>
  );
}
