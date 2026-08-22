"use client";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean };

export function Button({ active = false, className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`rounded-lg border px-3 py-2 text-sm font-medium transition hover:-translate-y-px hover:shadow-sm ${
        active ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
      } ${className}`}
    />
  );
}
