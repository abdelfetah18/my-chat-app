import type { ReactNode } from "react";

interface SliderWrapperProps { children: ReactNode; selected: boolean; };
export default function SliderWrapper({ children, selected }: SliderWrapperProps) {
    return (
        <div className="min-w-full duration-300" style={{ opacity: selected ? 1 : 0 }}>
            {children}
        </div>
    )
}