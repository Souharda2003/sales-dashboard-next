import { Card } from "@/components/atoms/Card";
import { Badge } from "@/components/atoms/Badge";
import { formatCurrency, yearlySales } from "@/lib/sales-data";

export function SalesTable() {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-lg font-bold text-slate-900">Yearly summary</h2>
        <p className="text-sm text-slate-500">Aggregated demo sales by year.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">Year</th><th className="px-5 py-3">Sales</th><th className="px-5 py-3">Status</th></tr></thead>
          <tbody>{yearlySales.map((row) => <tr key={row.year} className="border-t border-slate-100"><td className="px-5 py-3 font-semibold">{row.year}</td><td className="px-5 py-3">{formatCurrency(row.sales)}</td><td className="px-5 py-3"><Badge>Active</Badge></td></tr>)}</tbody>
        </table>
      </div>
    </Card>
  );
}
