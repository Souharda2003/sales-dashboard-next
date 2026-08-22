import type { ReactNode } from "react";

export function DashboardShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen"><div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</div></main>;
}
