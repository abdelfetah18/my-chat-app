import { Icon } from "@iconify/react";
import { friendsPageTabs } from "../consts";
import useTabs from "../hooks/useTabs";

export default function FriendsHeader() {
    const { activeTab } = useTabs();
    const tab = friendsPageTabs.find(t => t.id == activeTab);

    return (
        <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-lg text-primaryColor">{tab?.icon && <Icon icon={tab.icon} />}</div>
            <div>
                <h2 id="friends-section-title" className="font-semibold capitalize text-slate-900">{tab?.label}</h2>
                <p className="text-sm text-slate-500">{tab?.description}</p>
            </div>
        </div>
    )
}