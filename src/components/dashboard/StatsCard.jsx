    import { Card } from "@heroui/react";

    const numberFormatter = new Intl.NumberFormat("en-US");

    export function StatsCard({ icon: Icon, label, value, className = "" }) {
    const displayValue =
        typeof value === "number" ? numberFormatter.format(value) : value;

    return (
        <Card
        className={`gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 shadow-none ${className}`}
        >
        {Icon && (
            <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <Icon className="size-5 text-slate-300" />
            </div>
        )}

        <div className="flex flex-col gap-1">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-3xl font-semibold tracking-tight text-slate-100">
            {displayValue}
            </p>
        </div>
        </Card>
    );
    }

    export function StatsGrid({ stats = [] }) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
            <StatsCard
            key={stat.label}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            />
        ))}
        </div>
    );
    }