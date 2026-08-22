import { Card } from "@/components/atoms/Card";

export function KpiCard({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className="text-2xl font-bold tracking-tight text-slate-900">{value}</p>
        <span className="text-sm font-semibold text-emerald-600">{change}</span>
      </div>
    </Card>
  );
}
