import { useState } from "react";
import { Cookies } from "react-cookie";
import { Icon } from "@iconify/react";
import EditProfile from "../components/EditProfile";

export default function SettingsPage() {
    const [selectedTab, setSelectedTab] = useState("edit profile");
    const [theme, setTheme] = useState(() => localStorage.getItem("app-theme") === "dark" ? "dark" : "light");
    const cookies = new Cookies();

    function LogoutHandler() {
        localStorage.clear();
        cookies.remove('access_token');
        window.location.href = "/sign_in";
    }

    function setAppearanceTheme(nextTheme: "dark" | "light") {
        setTheme(nextTheme);
        localStorage.setItem("app-theme", nextTheme);
        document.documentElement.dataset.theme = nextTheme;
    }

    return (
        <main className="w-full h-full min-h-0 overflow-auto px-4 py-5 sm:px-6 sm:py-7">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">
                <header className="lg:w-64 lg:shrink-0">
                    <div className="mb-4 px-1">
                        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
                        <p className="mt-1 text-sm text-slate-500">Manage your account details.</p>
                    </div>
                    <nav aria-label="Settings sections" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                        <button
                            type="button"
                            aria-current={selectedTab === "edit profile" ? "page" : undefined}
                            onClick={() => setSelectedTab("edit profile")}
                            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-primaryColor/30 lg:w-full ${selectedTab === "edit profile" ? "bg-white text-primaryColor shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70"}`}
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primaryColor/10 text-lg"><Icon icon="lucide:user-pen" /></span>
                            <span>
                                <span className="block whitespace-nowrap text-sm font-semibold">Edit profile</span>
                                <span className="hidden text-xs text-slate-500 lg:block">Profile photo and details</span>
                            </span>
                        </button>
                        <button
                            type="button"
                            aria-current={selectedTab === "appearance" ? "page" : undefined}
                            onClick={() => setSelectedTab("appearance")}
                            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-primaryColor/30 lg:w-full ${selectedTab === "appearance" ? "bg-white text-primaryColor shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70"}`}
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primaryColor/10 text-lg"><Icon icon="lucide:moon" /></span>
                            <span>
                                <span className="block whitespace-nowrap text-sm font-semibold">Appearance</span>
                                <span className="hidden text-xs text-slate-500 lg:block">Theme preferences</span>
                            </span>
                        </button>
                        <button type="button" onClick={LogoutHandler} className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-red-600 transition-colors hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200 lg:mt-2 lg:w-full">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-lg"><Icon icon="lucide:log-out" /></span>
                            <span className="text-sm font-semibold">Log out</span>
                        </button>
                    </nav>
                </header>

                <section className="min-h-80 min-w-0 flex-1 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 lg:p-8" aria-label={`${selectedTab} settings`}>
                    {selectedTab === "edit profile" && <EditProfile />}
                    {selectedTab === "appearance" && (
                        <div className="max-w-2xl">
                            <h2 className="text-xl font-semibold text-slate-900">Appearance</h2>
                            <p className="mt-1 text-sm text-slate-500">Choose how My Chat looks on this device.</p>
                            <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4">
                                <div>
                                    <p className="font-medium text-slate-800">Dark theme</p>
                                    <p className="mt-1 text-sm text-slate-500">Use a darker color scheme throughout the app.</p>
                                </div>
                                <button type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark theme" onClick={() => setAppearanceTheme(theme === "dark" ? "light" : "dark")} className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primaryColor/40 ${theme === "dark" ? "bg-primaryColor" : "bg-slate-300"}`}>
                                    <span className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${theme === "dark" ? "translate-x-5" : "translate-x-0"}`} />
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
