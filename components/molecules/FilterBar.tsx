"use client";

import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";

export type ChartType = "bar" | "line" | "pie";

export function FilterBar({ threshold, setThreshold, chartType, setChartType }: {
  threshold: number;
  setThreshold: (value: number) => void;
  chartType: ChartType;
  setChartType: (value: ChartType) => void;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full max-w-xs">
        <label htmlFor="threshold" className="mb-1.5 block text-sm font-medium text-slate-700">Sales threshold</label>
        <Input id="threshold" type="number" min="0" value={threshold} onChange={(e) => setThreshold(Number(e.target.value) || 0)} placeholder="e.g. 70000" />
      </div>
      <div>
        <p className="mb-1.5 text-sm font-medium text-slate-700">Chart type</p>
        <div className="flex gap-2">
          {(["bar", "line", "pie"] as ChartType[]).map((type) => (
            <Button key={type} active={chartType === type} onClick={() => setChartType(type)}>{type[0].toUpperCase() + type.slice(1)}</Button>
          ))}
        </div>
      </div>
    </div>
  );
}
