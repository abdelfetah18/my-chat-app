import { useContext } from "react";
import UserSessionContext from "../contexts/UserSessionContext";
import moment from "moment";
import { Link, useParams } from "react-router";

interface ChatCardProps { chat: Chat; }

export default function ChatCard({ chat }: ChatCardProps) {
    const params = useParams();
    const userSession = useContext(UserSessionContext);
    const target = chat.target;
    let lastMessage = 'No messages yet';

    if (chat.last_message) {
        const message = chat.last_message;
        const senderId = '_id' in message.user ? message.user._id : message.user._ref;
        const sender = message.user as User;
        const preview = message.message_type === 'text' ? message.message_content : 'Photo';
        lastMessage = `${senderId === userSession.user_id ? 'You' : sender.username || target.username || target.name}: ${preview}`;
    }

    const timestamp = chat.last_message?._createdAt || chat._createdAt;
    const targetName = target.username || target.name || 'Conversation';

    return (
        <Link to={`/chat/${chat._id}`} aria-current={params.chat_id === chat._id ? 'page' : undefined} className={`flex w-60 shrink-0 items-center gap-3 rounded-2xl border px-3 py-3 transition lg:w-full ${params.chat_id === chat._id ? 'border-violet-100 bg-violet-50' : 'border-transparent hover:bg-slate-50'}`}>
            <div className="relative shrink-0">
                <img alt="" className="h-12 w-12 rounded-full object-cover" src={target.profile_image?.url || '/profile.png'} />
                {params.chat_id === chat._id && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-violet-500" />}
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex min-w-0 items-center justify-between gap-2">
                    <div className="truncate text-sm font-semibold text-slate-800">{targetName}</div>
                    {timestamp && <time className="shrink-0 text-[10px] text-slate-400" dateTime={timestamp}>{moment(timestamp).fromNow(true)}</time>}
                </div>
                <div className="mt-1 truncate text-xs text-slate-500">{lastMessage}</div>
            </div>
        </Link>
    );
}
