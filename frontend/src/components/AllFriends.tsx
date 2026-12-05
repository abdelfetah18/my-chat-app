import useAllFriends from "../hooks/useAllFriends";
import { useContext } from "react";
import UserSessionContext from "../contexts/UserSessionContext";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router";

export default function AllFriends() {
    const { friends } = useAllFriends();

    if (friends.length == 0)
        return <EmptyFriendsState />

    return (
        <div className="w-full grid grid-cols-1 gap-4 sm:grid-cols-2">
            {
                friends.map((friend: Friend) => <FriendCard key={friend._id} friend={friend} />)
            }
        </div>
    )
}

const FriendCard = function ({ friend }: { friend: Friend }) {
    const userSession = useContext(UserSessionContext);
    const navigate = useNavigate();
    const inviter = friend.inviter as User;
    const user = friend.user as User;
    const otherUser = userSession.user._id == user._id ? inviter : user;
    const username = otherUser.username;
    const profileImageURL = otherUser.profile_image != null ? (
        otherUser.profile_image.url + "?h=400&w=400&fit=crop&crop=center"
    ) : (
        "/profile.png"
    )

    return (
        <article role="link" tabIndex={0} onClick={() => navigate(`/user/${otherUser._id}`)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate(`/user/${otherUser._id}`); } }} className="flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-slate-300 hover:shadow-sm">
            <img alt={`${username}'s profile`} className="h-12 w-12 shrink-0 rounded-full object-cover" src={profileImageURL} />
            <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-slate-900">{username}</div>
                <div className="mt-0.5 text-xs text-slate-500">Friend</div>
            </div>
            <Link onClick={event => event.stopPropagation()} aria-label={`Open chat with ${username}`} to={`/chat/${friend.chat!._id}`} className='inline-flex shrink-0 items-center gap-2 rounded-full bg-primaryColor px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primaryColor/30'>
                <Icon icon={'lucide:message-circle-more'} /> <span className="hidden sm:inline">Message</span>
            </Link>
        </article>
    )
}

function EmptyFriendsState() {
    return (
        <div className="flex min-h-56 flex-col items-center justify-center px-4 py-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-500"><Icon icon="lucide:users-round" /></span>
            <h3 className="mt-4 text-sm font-semibold text-slate-800">No friends yet</h3>
            <p className="mt-1 max-w-xs text-sm text-slate-500">Explore suggestions to find people and start a conversation.</p>
        </div>
    );
}
