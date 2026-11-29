import { useState } from 'react';
import useRooms from '../hooks/useRooms';
import { Icon } from '@iconify/react';
import { Link, useParams } from 'react-router';

export default function RecentRooms() {
    const { rooms } = useRooms();
    const [query, setQuery] = useState("");
    const filteredRooms = rooms.filter(room => room.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));

    return (
        <aside className="flex h-40 w-full shrink-0 flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-sm lg:h-full lg:w-64 lg:p-4">
            <div className="mb-3 flex shrink-0 items-center justify-between px-1">
                <div>
                    <div className="text-sm font-semibold text-slate-900">Your rooms</div>
                    <div className="text-xs text-slate-400">Switch between rooms</div>
                </div>
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">{rooms.length}</span>
            </div>
            <label className="mb-2 flex shrink-0 items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-slate-400">
                <Icon icon="lucide:search" />
                <input aria-label="Search rooms" className="room-search-input min-w-0 flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none" value={query} onChange={(evt) => setQuery(evt.target.value)} placeholder="Search rooms" />
            </label>
            <div className="-mr-3 flex min-h-0 flex-1 flex-row gap-2 overflow-x-auto overflow-y-hidden pr-3 lg:-mr-4 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pr-4">
                {filteredRooms.map((room) => <Room key={room._id} room={room} />)}
                {filteredRooms.length === 0 && <div className="flex items-center px-3 text-xs text-slate-400">{rooms.length ? 'No rooms match your search.' : 'You have not joined any rooms yet.'}</div>}
            </div>
        </aside>
    )
}

interface RoomProps {
    room: Room;
}

const Room = ({ room }: RoomProps) => {
    const params = useParams();

    const maxBioSize = 40;
    const roomBio = room.bio && room.bio.length > maxBioSize ? `${room.bio.slice(0, maxBioSize)}...` : room.bio;

    return (
        <Link to={`/rooms/${room._id}`} className={'flex w-56 shrink-0 items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 transition hover:bg-slate-50 lg:w-full ' + (params.room_id == room._id ? "border-violet-100 bg-violet-50" : "")}>
            <div className='h-11 w-11 shrink-0'>
                <img alt="" className='h-11 w-11 rounded-xl object-cover' src={(room.profile_image?.url || '/profile.png')} />
            </div>
            <div className='min-w-0 flex-1'>
                <div className='truncate text-sm font-semibold text-slate-800'>{room.name}</div>
                <div className='mt-0.5 truncate text-xs text-slate-400'>{roomBio || 'Room'}</div>
                </div>
            {params.room_id == room._id && <Icon icon="lucide:chevron-right" className="shrink-0 text-violet-500" />}
        </Link>
    )
}
