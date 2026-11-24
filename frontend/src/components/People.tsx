import type { SubmitButtonResult } from "./SubmitButton";
import SubmitButton from "./SubmitButton";
import { useNavigate } from "react-router";

interface PeopleProps {
    user: User;
    inviteFriend: (user_id: string) => Promise<Friend>;
}

export default function People({ user, inviteFriend }: PeopleProps) {
    const navigate = useNavigate();
    async function invite(): Promise<SubmitButtonResult> {
        await inviteFriend(user._id!);
        return { status: "success" };
    }

    return (
        <article role="link" tabIndex={0} onClick={() => navigate(`/user/${user._id}`)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); navigate(`/user/${user._id}`); } }} className="flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-slate-300 hover:shadow-sm">
            <img alt={`${user.username}'s profile`} className="h-12 w-12 shrink-0 rounded-full object-cover" src={user.profile_image != null ? user.profile_image.url + "?h=400&w=400&fit=crop&crop=center" : "/profile.png"} />
            <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-slate-900">{user.username}</div>
                <div className="mt-0.5 text-xs text-slate-500">Suggested for you</div>
            </div>
            <div onClick={event => event.stopPropagation()} className="shrink-0">
                <SubmitButton onClick={invite} text={"Add friend"} className="flex items-center rounded-full bg-primaryColor px-4 py-2 text-sm font-medium text-white justify-center cursor-pointer transition hover:opacity-90" />
                </div>
        </article>
    );
}
