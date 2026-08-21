import { Outlet } from "react-router";
import RecentChats from "./RecentChats";

export default function ChatLayout() {
    return (
        <div className='flex flex-row w-full flex-grow overflow-auto'>
            <RecentChats />
            <Outlet />
        </div>
    )
}