import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Icon } from "@iconify/react";
import CardBox from "../components/CardBox";
import ToastContext from "../contexts/ToastContext";
import { getUserProfile, type UserProfileResponse } from "../rest_api/UserRest";
import { acceptFriendRequest, inviteFriend, rejectFriendRequest, removeFriend } from "../rest_api/FriendsRest";

export default function UserProfilePage() {
    const { user_id = "" } = useParams();
    const navigate = useNavigate();
    const toast = useContext(ToastContext);
    const [profile, setProfile] = useState<UserProfileResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [relationshipBusy, setRelationshipBusy] = useState(false);

    useEffect(() => {
        let active = true;
        setLoading(true);
        getUserProfile(user_id).then(response => {
            if (active) setProfile(response.data);
        }).catch(() => {
            if (active) setProfile(null);
        }).finally(() => {
            if (active) setLoading(false);
        });
        return () => { active = false; };
    }, [user_id]);

    async function addFriend() {
        if (!profile || profile.relationshipStatus !== "none" || relationshipBusy) return;
        setRelationshipBusy(true);
        try {
            await inviteFriend(profile.user._id);
            setProfile(current => current ? { ...current, relationshipStatus: "sent" } : current);
            toast.alertSuccess("Friend request sent.");
        } catch {
            toast.alertError("Could not send friend request. Please try again.");
        } finally {
            setRelationshipBusy(false);
        }
    }

    async function respondToRequest(accept: boolean) {
        if (!profile?.relationshipId || relationshipBusy) return;
        setRelationshipBusy(true);
        try {
            if (accept) {
                await acceptFriendRequest(profile.relationshipId);
                setProfile(current => current ? { ...current, isFriend: true, relationshipStatus: "friend" } : current);
                toast.alertSuccess("Friend request accepted.");
            } else {
                await rejectFriendRequest(profile.relationshipId);
                setProfile(current => current ? { ...current, isFriend: false, relationshipStatus: "none", relationshipId: undefined } : current);
                toast.alertSuccess("Friend request declined.");
            }
        } catch {
            toast.alertError("Could not update the friend request. Please try again.");
        } finally {
            setRelationshipBusy(false);
        }
    }

    async function removeCurrentFriend() {
        if (!profile || profile.relationshipStatus !== "friend" || relationshipBusy) return;
        setRelationshipBusy(true);
        try {
            await removeFriend(profile.user._id);
            setProfile(current => current ? {
                ...current,
                isFriend: false,
                relationshipStatus: "none",
                user: { ...current.user, friends: Math.max(0, (current.user.friends ?? 1) - 1) },
            } : current);
            toast.alertSuccess("Friend removed.");
        } catch {
            toast.alertError("Could not remove friend. Please try again.");
        } finally {
            setRelationshipBusy(false);
        }
    }

    if (loading) return <main className="h-full w-full overflow-auto p-4 sm:p-6"><div className="mx-auto max-w-6xl animate-pulse overflow-hidden rounded-3xl border border-slate-200 bg-white"><div className="h-36 bg-slate-100 sm:h-48" /><div className="p-6"><div className="h-8 w-48 rounded bg-slate-100" /><div className="mt-3 h-4 w-2/3 rounded bg-slate-100" /></div></div></main>;
    if (!profile) return <main className="flex h-full items-center justify-center p-6"><section className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm"><Icon icon="lucide:user-round-x" className="mx-auto text-3xl text-slate-400" /><h1 className="mt-3 text-lg font-semibold text-slate-900">Profile not found</h1><button onClick={() => navigate(-1)} className="mt-4 text-sm font-semibold text-violet-600">Go back</button></section></main>;

    const { user } = profile;
    return <main className="h-full w-full overflow-auto p-4 sm:p-6">
        <div className="mx-auto w-full max-w-6xl space-y-5">
            <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                <div className="relative h-36 bg-gradient-to-r from-violet-200 via-indigo-100 to-sky-100 sm:h-48 lg:h-56"><img alt="" className="absolute inset-0 h-full w-full object-cover" src={user.cover_image?.url || "/cover.png"} /></div>
                <div className="px-5 pb-6 sm:px-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <img alt={`${user.username}'s profile`} className="relative z-10 -mt-12 h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-md sm:-mt-14 sm:h-28 sm:w-28 sm:rounded-3xl" src={user.profile_image?.url || "/profile.png"} />
                        <div className="min-w-0 flex-1 sm:pb-1"><h1 className="truncate text-2xl font-semibold text-slate-900">{user.username}</h1><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-500">{user.bio || "No bio added yet."}</p></div>
                        {profile.relationshipStatus === "none" && <button onClick={() => void addFriend()} disabled={relationshipBusy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primaryColor px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60"><Icon icon="lucide:user-round-plus" />Add Friend</button>}
                        {profile.relationshipStatus === "sent" && <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-600"><Icon icon="lucide:clock-3" />Request sent</span>}
                        {profile.relationshipStatus === "received" && <div className="flex flex-wrap gap-2"><button onClick={() => void respondToRequest(true)} disabled={relationshipBusy} className="inline-flex items-center gap-2 rounded-xl bg-primaryColor px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"><Icon icon="lucide:user-round-check" />Accept</button><button onClick={() => void respondToRequest(false)} disabled={relationshipBusy} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"><Icon icon="lucide:user-round-x" />Decline</button></div>}
                        {profile.relationshipStatus === "friend" && <button onClick={() => void removeCurrentFriend()} disabled={relationshipBusy} className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-wait disabled:opacity-60"><Icon icon="lucide:user-round-minus" />Remove Friend</button>}
                    </div>
                    <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
                        <CardBox icon="lucide:messages-square" title="Rooms" value={(user.rooms ?? 0).toString()} />
                        <CardBox icon="lucide:users" title="Friends" value={(user.friends ?? 0).toString()} />
                        <CardBox icon="lucide:users-round" title="Mutual friends" value={profile.mutualFriends.length.toString()} />
                    </div>
                </div>
            </section>

            <div className="grid gap-5 lg:grid-cols-2">
                <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-lg font-semibold text-slate-900">Mutual rooms</h2><p className="mt-1 text-sm text-slate-500">Rooms you both belong to.</p>
                    {profile.mutualRooms.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{profile.mutualRooms.map(room => <Link key={room._id} to={`/rooms/${room._id}`} className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 p-3 transition hover:border-violet-200 hover:shadow-sm"><img alt="" src={room.profile_image?.url || "/profile.png"} className="h-11 w-11 rounded-xl object-cover" /><span className="truncate text-sm font-semibold text-slate-800">{room.name}</span></Link>)}</div> : <EmptyState text="No mutual rooms yet." />}
                </section>
                <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-lg font-semibold text-slate-900">Mutual friends</h2><p className="mt-1 text-sm text-slate-500">Friends you have in common.</p>
                    {profile.mutualFriends.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{profile.mutualFriends.map(friend => <Link key={friend._id} to={`/user/${friend._id}`} className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 p-3 transition hover:border-violet-200 hover:shadow-sm"><img alt="" src={friend.profile_image?.url || "/profile.png"} className="h-11 w-11 rounded-full object-cover" /><span className="truncate text-sm font-semibold text-slate-800">{friend.username}</span></Link>)}</div> : <EmptyState text="No mutual friends yet." />}
                </section>
            </div>
        </div>
    </main>;
}

function EmptyState({ text }: { text: string }) { return <div className="mt-4 rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center text-sm text-slate-400">{text}</div>; }
