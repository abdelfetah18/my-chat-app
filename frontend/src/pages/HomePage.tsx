import { useContext } from "react";
import CardBox from "../components/CardBox";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import UserContext from "../contexts/UserContext";
import HomePageSkeleton from "../components/HomePageSkeleton";

export default function HomePage() {
    const { user, isLoading } = useContext(UserContext);

    if (isLoading) {
        return <HomePageSkeleton />;
    }

    const joinedDate = user._createdAt
        ? new Date(user._createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" })
        : "—";

    return (
        <main className="h-full w-full overflow-auto p-4 sm:p-6">
            <section className="mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                <div className="relative h-36 bg-gradient-to-r from-violet-200 via-indigo-100 to-sky-100 sm:h-48 lg:h-56">
                    <img alt="" className="absolute inset-0 h-full w-full object-cover" src={user.cover_image?.url || "/cover.png"} />
                </div>

                <div className="px-5 pb-6 sm:px-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <img
                            alt={`${user.username}'s profile`}
                            className="relative z-10 -mt-12 h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-md sm:-mt-14 sm:h-28 sm:w-28 sm:rounded-3xl"
                            src={user.profile_image?.url || "/profile.png"}
                        />
                        <div className="min-w-0 flex-1 sm:pb-1">
                            <h1 className="truncate text-2xl font-semibold text-slate-900">{user.username}</h1>
                            <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-500">{user.bio || "No bio added yet."}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 sm:pb-1">
                            <Link to="/chat" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primaryColor px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primaryColor/30">
                                <Icon icon="lucide:message-circle-more" /> Chat
                            </Link>
                            <Link to="/settings" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primaryColor/30">
                                <Icon icon="lucide:user-pen" /> Edit profile
                            </Link>
                        </div>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
                        <CardBox icon="lucide:messages-square" title="Rooms" value={(user.rooms ?? 0).toString()} />
                        <CardBox icon="lucide:users" title="Friends" value={(user.friends ?? 0).toString()} />
                        <CardBox icon="lucide:calendar-days" title="Joined" value={joinedDate} />
                    </div>
                </div>
            </section>
        </main>
    );
}
