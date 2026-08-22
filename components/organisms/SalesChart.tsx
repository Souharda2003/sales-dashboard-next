"use client";

import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/atoms/Card";
import { salesData } from "@/lib/sales-data";
import type { ChartType } from "@/components/molecules/FilterBar";

const money = (value: number) => `₹${new Intl.NumberFormat("en-IN").format(value)}`;

export function SalesChart({ chartType, threshold }: { chartType: ChartType; threshold: number }) {
  const filtered = salesData.map((row) => ({ ...row, sales2024: row.sales2024 >= threshold ? row.sales2024 : 0 }));
  const pieData = [
    { name: "2022", value: salesData.reduce((s, x) => s + x.sales2022, 0) },
    { name: "2023", value: salesData.reduce((s, x) => s + x.sales2023, 0) },
    { name: "2024", value: salesData.reduce((s, x) => s + x.sales2024, 0) },
  ];

  return (
    <Card className="p-5">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-900">Sales performance</h2>
        <p className="text-sm text-slate-500">2022–2024 monthly sales. Threshold applies to 2024.</p>
      </div>
      <div className="h-[380px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart data={filtered} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(v) => money(Number(v))} />
              <Legend />
              <Bar dataKey="sales2022" name="2022" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sales2023" name="2023" fill="#60a5fa" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sales2024" name="2024" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : chartType === "line" ? (
            <LineChart data={filtered} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(v) => money(Number(v))} />
              <Legend />
              <Line type="monotone" dataKey="sales2022" name="2022" stroke="#64748b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="sales2023" name="2023" stroke="#60a5fa" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="sales2024" name="2024" stroke="#2563eb" strokeWidth={3} dot={false} />
            </LineChart>
          ) : (
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={125} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((entry, index) => <Cell key={entry.name} fill={["#94a3b8", "#60a5fa", "#2563eb"][index]} />)}
              </Pie>
              <Tooltip formatter={(v) => money(Number(v))} />
              <Legend />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
