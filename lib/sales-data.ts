export type SalesPoint = {
  month: string;
  sales2022: number;
  sales2023: number;
  sales2024: number;
};

// Dashboard demo data modeled around the transaction/sales fields commonly found
// in Kaggle retail sales datasets. Values are intentionally mocked for this assignment.
export const salesData: SalesPoint[] = [
  { month: "Jan", sales2022: 42000, sales2023: 51000, sales2024: 62000 },
  { month: "Feb", sales2022: 39000, sales2023: 48000, sales2024: 58000 },
  { month: "Mar", sales2022: 47000, sales2023: 56000, sales2024: 69000 },
  { month: "Apr", sales2022: 52000, sales2023: 61000, sales2024: 74000 },
  { month: "May", sales2022: 58000, sales2023: 67000, sales2024: 81000 },
  { month: "Jun", sales2022: 55000, sales2023: 64000, sales2024: 79000 },
  { month: "Jul", sales2022: 61000, sales2023: 71000, sales2024: 86000 },
  { month: "Aug", sales2022: 64000, sales2023: 75000, sales2024: 91000 },
  { month: "Sep", sales2022: 60000, sales2023: 73000, sales2024: 88000 },
  { month: "Oct", sales2022: 68000, sales2023: 80000, sales2024: 96000 },
  { month: "Nov", sales2022: 76000, sales2023: 89000, sales2024: 108000 },
  { month: "Dec", sales2022: 82000, sales2023: 97000, sales2024: 119000 },
];

export const yearlySales = [
  { year: "2022", sales: salesData.reduce((sum, item) => sum + item.sales2022, 0) },
  { year: "2023", sales: salesData.reduce((sum, item) => sum + item.sales2023, 0) },
  { year: "2024", sales: salesData.reduce((sum, item) => sum + item.sales2024, 0) },
];

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
