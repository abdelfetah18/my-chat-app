import ChatBox from "../components/ChatBox";
import RecentChats from "../components/RecentChats";

export default function ChatDetailPage() {
    return (
        <div className='flex h-full min-h-0 w-full flex-col gap-3 overflow-hidden p-3 lg:flex-row'>
            <RecentChats />
            <ChatBox />
        </div>
    )
}
