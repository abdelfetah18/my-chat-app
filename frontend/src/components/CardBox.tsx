import { Icon } from "@iconify/react";

interface CardBoxProps {
    title: string;
    value: string;
    icon?: string;
}

export default function CardBox({ title, value, icon }: CardBoxProps) {
    return (
        <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4">
            {icon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-lg text-primaryColor"><Icon icon={icon} /></span>}
            <div className="min-w-0">
                <div className="text-xs font-medium text-slate-500">{title}</div>
                <div className="mt-0.5 truncate text-lg font-semibold text-slate-900">{value}</div>
            </div>
        </div>
    );
}
