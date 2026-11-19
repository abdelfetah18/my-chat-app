interface RoomVisibilityProps {
    useRoom: [Room, React.Dispatch<React.SetStateAction<Room>>];
};

export default function RoomVisibility({ useRoom }: RoomVisibilityProps) {
    const [room, setRoom] = useRoom;

    return (
        <div className='w-full grid grid-cols-3 gap-2 gap-y-8'>
            <div className='w-full flex flex-col'>
                <div>Visibility</div>
                <div className='text-sm text-zinc-500'>Controls who can find and join this room.</div>
            </div>
            <select value={room.is_public ? "public" : "private"} onChange={(ev) => setRoom(state => ({ ...state, is_public: ev.target.value == "public" }))} className='col-span-2 bg-gray-100 rounded-full py-2 px-4 text-sm border-r-8 border-r-gray-100 outline-none'>
                <option disabled>Select Visibility</option>
                <option value="public">Public</option>
                <option value="private">Private</option>
            </select>
        </div>
    )
}