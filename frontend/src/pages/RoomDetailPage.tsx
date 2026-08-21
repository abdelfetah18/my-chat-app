import RecentRooms from "../components/RecentRooms";
import RoomChatBox from "../components/RoomChatBox";

export default function RoomDetailPage() {
    return (
        <div className='flex flex-row w-full h-full overflow-hidden'>
            <RecentRooms />
            <RoomChatBox />
        </div>
    )
}
