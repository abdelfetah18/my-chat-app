import ExplorePeople from "../components/ExplorePeople";
import ExploreFriendRequests from "../components/ExploreFriendRequests";
import AllFriends from "../components/AllFriends";
import TabView from "../components/TabView";
import FriendsSideNavigation from "../components/FriendsSideNavigation";
import FriendsHeader from "../components/FriendsHeader";
import { TabsManager } from "../components/TabsManager";

export default function FriendsPage() {
    return (
        <TabsManager defaultTab="suggestions">
            <main className="w-full h-full min-h-0 overflow-auto px-4 py-5 sm:px-6 sm:py-7">
                <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">
                    <header className="lg:w-64 lg:shrink-0">
                        <div className="mb-4 px-1">
                            <h1 className="text-2xl font-semibold text-slate-900">Friends</h1>
                            <p className="mt-1 text-sm text-slate-500">Meet people and keep up with your connections.</p>
                        </div>
                        <FriendsSideNavigation />
                    </header>

                    <section className="min-h-80 min-w-0 flex-1 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6" aria-labelledby="friends-section-title">
                        <FriendsHeader />
                        <TabView id="suggestions"><ExplorePeople /></TabView>
                        <TabView id="friend requests"><ExploreFriendRequests /></TabView>
                        <TabView id="all friends"><AllFriends /></TabView>
                    </section>
                </div>
            </main>
        </TabsManager>
    );
}
