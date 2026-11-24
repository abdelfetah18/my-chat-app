import SubmitButton, { type SubmitButtonResult } from "./SubmitButton";
import useFriendRequests from "../hooks/useFriendRequests";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router";

export default function ExploreFriendRequests() {
    const { friendRequests, acceptFriend, rejectFriend } = useFriendRequests();

    if (friendRequests.length == 0)
        return (
            <div className="flex min-h-56 flex-col items-center justify-center px-4 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-xl text-primaryColor"><Icon icon="lucide:user-round-check" /></span>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">You’re all caught up</h3>
                <p className="mt-1 max-w-xs text-sm text-slate-500">New friend requests will show up here.</p>
            </div>
        );

    return (
        <div className="w-full grid grid-cols-1 gap-4 sm:grid-cols-2">
            {
                friendRequests.map((friendRequest: Friend) => <FriendRequest key={friendRequest._id} acceptFriend={acceptFriend} rejectFriend={rejectFriend} friend_request={friendRequest} />)
            }
        </div>
    )
}

interface FriendRequestProps {
    friend_request: Friend;
    acceptFriend: (friend_id: string) => Promise<Friend>;
    rejectFriend: (friend_id: string) => Promise<Friend>;
}

const FriendRequest = function ({ friend_request, acceptFriend, rejectFriend }: FriendRequestProps) {
    const navigate = useNavigate();
    const requester = friend_request.inviter as User;
    async function accept(): Promise<SubmitButtonResult> {
        await acceptFriend(friend_request._id!);
        return { status: 'success' };
    }

    async function reject(): Promise<SubmitButtonResult> {
        await rejectFriend(friend_request._id!);
        return { status: 'success' };
    }

    return (
        <article role="link" tabIndex={0} onClick={() => navigate(`/user/${requester._id}`)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate(`/user/${requester._id}`); } }} className="flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-slate-300 hover:shadow-sm">
            {/* @ts-ignore */}
            <img alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" src={friend_request.inviter?.profile_image ? friend_request.inviter.profile_image.url + "?h=400&w=400&fit=crop&crop=center" : "/profile.png"} />
            <div className="min-w-0 flex-1">
                {/* @ts-ignore */}
                <div className="truncate text-sm font-semibold text-slate-900">{friend_request.inviter?.username}</div>
                <div className="mt-0.5 text-xs text-slate-500">Sent you a friend request</div>
                <div onClick={event => event.stopPropagation()} className="mt-3 flex gap-2">
                    <SubmitButton onClick={accept} text={"Accept"} className="flex items-center rounded-full border border-primaryColor bg-primaryColor px-4 py-1.5 text-sm font-medium text-white justify-center cursor-pointer transition hover:opacity-90" />
                    <SubmitButton onClick={reject} text={"Decline"} className="flex items-center rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-600 justify-center cursor-pointer transition hover:bg-slate-50" />
                </div>
            </div>
        </article>
    )
}
