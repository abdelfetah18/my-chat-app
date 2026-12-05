import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import Room, { RoomCardSkeleton } from "../components/Room";
import type { SubmitButtonResult } from "../components/SubmitButton";
import useExploreRooms from "../hooks/useExploreRooms";

export default function ExplorePage() {
    const { rooms, joinRoom, isLoading } = useExploreRooms();
    const [query, setQuery] = useState("");
    const filteredRooms = useMemo(() => {
        const normalizedQuery = query.trim().toLocaleLowerCase();
        if (!normalizedQuery) return rooms;
        return rooms.filter(room => `${room.name} ${room.bio || ""}`.toLocaleLowerCase().includes(normalizedQuery));
    }, [rooms, query]);

    return (
        <main className="h-full w-full overflow-auto px-4 py-5 sm:px-6 sm:py-7">
            <div className="mx-auto w-full max-w-7xl">
                <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-primaryColor"><Icon icon="lucide:compass" /> Discover</div>
                        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Explore rooms</h1>
                        <p className="mt-1 text-sm text-slate-500">Find a room to join and start a conversation.</p>
                    </div>
                    <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-400 shadow-sm transition focus-within:border-primaryColor focus-within:ring-4 focus-within:ring-primaryColor/10 sm:max-w-sm">
                        <Icon icon="lucide:search" />
                        <input aria-label="Search rooms" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search rooms" className="room-search-input min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400" />
                        {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><Icon icon="lucide:x" /></button>}
                    </label>
                </header>

                {!isLoading && rooms.length > 0 && (
                    <div className="mb-4 flex items-center justify-between text-sm">
                        <h2 className="font-semibold text-slate-800">Rooms to explore</h2>
                        <span className="text-slate-500">{filteredRooms.length} {filteredRooms.length === 1 ? "room" : "rooms"}</span>
                    </div>
                )}

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => <RoomCardSkeleton key={index} />)}
                    </div>
                ) : filteredRooms.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredRooms.map(room => {
                            async function onClick(): Promise<SubmitButtonResult> {
                                await joinRoom(room._id!);
                                return { status: "success" };
                            }

                            return <Room key={room._id} room={room} onClick={onClick} />;
                        })}
                    </div>
                ) : (
                    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-500"><Icon icon={rooms.length ? "lucide:search-x" : "lucide:compass"} /></span>
                        <h2 className="mt-4 text-base font-semibold text-slate-800">{rooms.length ? "No matching rooms" : "No rooms to explore yet"}</h2>
                        <p className="mt-1 max-w-sm text-sm text-slate-500">{rooms.length ? "Try a different search to find a room." : "New public rooms will appear here when they’re available."}</p>
                        {rooms.length > 0 && <button type="button" onClick={() => setQuery("")} className="mt-4 text-sm font-semibold text-primaryColor hover:underline">Clear search</button>}
                    </div>
                )}
            </div>
        </main>
    );
}
