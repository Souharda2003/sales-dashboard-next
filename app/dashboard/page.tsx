"use client";

import { useMemo, useState } from "react";
import { DashboardShell } from "@/components/templates/DashboardShell";
import { KpiCard } from "@/components/molecules/KpiCard";
import { FilterBar, type ChartType } from "@/components/molecules/FilterBar";
import { SalesChart } from "@/components/organisms/SalesChart";
import { SalesTable } from "@/components/organisms/SalesTable";
import { formatCurrency, yearlySales } from "@/lib/sales-data";

export default function DashboardPage() {
  const [threshold, setThreshold] = useState(0);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const total2024 = yearlySales.find((x) => x.year === "2024")!.sales;
  const total2023 = yearlySales.find((x) => x.year === "2023")!.sales;
  const growth = useMemo(() => ((total2024 - total2023) / total2023) * 100, [total2024, total2023]);

  return (
    <DashboardShell>
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">Sales Analytics</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Sales Dashboard</h1>
        <p className="mt-2 max-w-2xl text-slate-500">A simple Next.js 15 + TypeScript dashboard using atomic components and Recharts.</p>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard label="2024 Sales" value={formatCurrency(total2024)} change={`+${growth.toFixed(1)}% YoY`} />
        <KpiCard label="2023 Sales" value={formatCurrency(total2023)} change="Reference year" />
        <KpiCard label="2022 Sales" value={formatCurrency(yearlySales[0].sales)} change="Baseline" />
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <FilterBar threshold={threshold} setThreshold={setThreshold} chartType={chartType} setChartType={setChartType} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <SalesChart chartType={chartType} threshold={threshold} />
        <SalesTable />
      </div>

      <footer className="mt-8 text-xs text-slate-400">Demo data is mocked for educational use and inspired by Kaggle retail sales dataset structures.</footer>
    </DashboardShell>
  );
}
