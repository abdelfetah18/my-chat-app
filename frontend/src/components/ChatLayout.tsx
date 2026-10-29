import { Outlet } from "react-router";
import RecentChats from "./RecentChats";

export default function ChatLayout() {
    return (
        <div className='flex h-full min-h-0 w-full flex-col gap-3 overflow-hidden p-3 lg:flex-row'>
            <RecentChats />
            <Outlet />
        </div>
    )
}
