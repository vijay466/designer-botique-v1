import { cn } from "@/lib/utils";

export function AdminPageHeader({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-[28px] font-medium">{title}</h1>
        {description && <p className="mt-1 text-[13.5px] text-ink-soft">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="border border-ink/10 p-6">
      <div className="eyebrow">{label}</div>
      <div className="mt-3 font-display text-[34px]">{value}</div>
      {hint && <div className="mt-1 text-[12px] text-ink-soft">{hint}</div>}
    </div>
  );
}

export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto border border-ink/10">
      <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">{children}</table>
    </div>
  );
}

export function Th({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={cn("border-b border-ink/10 bg-blush/40 px-4 py-3 font-eyebrow text-[10px] uppercase tracking-[0.1em] text-ink-soft", className)}>
      {children}
    </th>
  );
}

export function Td({ children, className, ...rest }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("border-b border-ink/10 px-4 py-3.5 align-middle", className)} {...rest}>{children}</td>;
}
