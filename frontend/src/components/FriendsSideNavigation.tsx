import { Icon } from "@iconify/react";
import useTabs from "../hooks/useTabs";
import { friendsPageTabs } from "../consts";

export default function FriendsSideNavigation() {
    const { activeTab, goTo } = useTabs();

    return (
        <nav aria-label="Friends sections" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {friendsPageTabs.map((tab, index) => {
                const selected = activeTab === tab.id;

                return (
                    <button
                        key={index}
                        type="button"
                        aria-current={selected ? "page" : undefined}
                        onClick={() => goTo(tab.id)}
                        className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-primaryColor/30 lg:w-full ${selected ? "bg-white text-primaryColor shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70"}`}
                    >
                        <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg ${selected ? "bg-primaryColor/10" : "bg-slate-100 text-slate-500"}`}><Icon icon={tab.icon} /></span>
                        <span className="min-w-0">
                            <span className="block whitespace-nowrap text-sm font-semibold">{tab.label}</span>
                            <span className="hidden text-xs text-slate-500 lg:block">{tab.description}</span>
                        </span>
                    </button>
                );
            })}
        </nav>
    )
}