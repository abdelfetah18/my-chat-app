import { useState } from "react";
import { Icon } from "@iconify/react";
import ExplorePeople from "../components/ExplorePeople";
import ExploreFriendRequests from "../components/ExploreFriendRequests";
import AllFriends from "../components/AllFriends";

type Tab = "suggestions" | "friend requests" | "all friends";
const tabs: { id: Tab; label: string; icon: string; description: string }[] = [
    { id: "suggestions", label: "Suggestions", icon: "lucide:user-plus", description: "People you may know" },
    { id: "friend requests", label: "Requests", icon: "lucide:user-round-check", description: "Review incoming requests" },
    { id: "all friends", label: "All friends", icon: "lucide:users-round", description: "Your friends and conversations" },
];

export default function FriendsPage() {
    const [selectedTab, setSelectedTab] = useState<Tab>("suggestions");
    const activeTab = tabs.find(tab => tab.id === selectedTab)!;

    return (
        <main className="w-full h-full min-h-0 overflow-auto px-4 py-5 sm:px-6 sm:py-7">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">
                <header className="lg:w-64 lg:shrink-0">
                    <div className="mb-4 px-1">
                        <h1 className="text-2xl font-semibold text-slate-900">Friends</h1>
                        <p className="mt-1 text-sm text-slate-500">Meet people and keep up with your connections.</p>
                    </div>
                    <nav aria-label="Friends sections" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                        {tabs.map(tab => {
                            const selected = selectedTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    aria-current={selected ? "page" : undefined}
                                    onClick={() => setSelectedTab(tab.id)}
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
                </header>

                <section className="min-h-80 min-w-0 flex-1 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6" aria-labelledby="friends-section-title">
                    <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-lg text-primaryColor"><Icon icon={activeTab.icon} /></div>
                        <div>
                            <h2 id="friends-section-title" className="font-semibold capitalize text-slate-900">{activeTab.label}</h2>
                            <p className="text-sm text-slate-500">{activeTab.description}</p>
                        </div>
                    </div>
                    {selectedTab === "suggestions" && <ExplorePeople />}
                    {selectedTab === "friend requests" && <ExploreFriendRequests />}
                    {selectedTab === "all friends" && <AllFriends />}
                </section>
            </div>
        </main>
    );
}
