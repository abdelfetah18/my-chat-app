import RecentRooms from "../components/RecentRooms";
import RoomChatBox from "../components/RoomChatBox";

export default function RoomDetailPage() {
    return (
        <div className='flex h-full min-h-0 w-full flex-col gap-3 overflow-hidden p-3 lg:flex-row'>
            <RecentRooms />
            <RoomChatBox />
        </div>
    )
}
