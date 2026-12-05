interface RoomDetailsProps {
    useRoom: [Room, React.Dispatch<React.SetStateAction<Room>>];
};

export default function RoomDetails({ useRoom }: RoomDetailsProps) {
    const [room, setRoom] = useRoom;

    return (
        <div className='w-full grid grid-cols-3 gap-2 gap-y-8'>
            <div className='w-full flex flex-col'>
                <div>Name</div>
                <div className='text-sm text-zinc-500'>A unique name that tells users what the room is about.</div>
            </div>
            <input value={room.name} onChange={(ev) => setRoom(state => ({ ...state, name: ev.target.value }))} className='h-fit col-span-2 bg-gray-100 rounded-full py-3 px-4 text-sm outline-none' type='text' placeholder='Enter Name' />
            <div className='w-full flex flex-col'>
                <div>Description</div>
                <div className='text-sm text-zinc-500'>A short summary that explains what the room is about.</div>
            </div>
            <textarea value={room.bio} onChange={(ev) => setRoom(state => ({ ...state, bio: ev.target.value }))} className='col-span-2 bg-gray-100 rounded-3xl rounded-br-none py-3 px-4 text-sm outline-none' placeholder='Enter Description or bio' rows={6} />
        </div>
    )
}