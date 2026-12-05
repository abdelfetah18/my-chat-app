import { Icon } from "@iconify/react";
import RecentChats from "../components/RecentChats";

export default function ChatPage() {
    return (
        <div className='flex h-full min-h-0 w-full flex-col gap-3 overflow-hidden p-4 sm:p-6 lg:flex-row'>
            <RecentChats />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-2xl text-violet-500"><Icon icon="lucide:messages-square" /></div>
                <h2 className="mt-4 text-base font-semibold text-slate-800">Select a conversation</h2>
                <p className="mt-1 max-w-xs text-sm text-slate-500">Choose a chat from your messages to continue the conversation.</p>
            </div>
        </div>
    )
}
