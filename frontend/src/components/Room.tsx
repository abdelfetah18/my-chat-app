import SubmitButton, { SubmitButtonSkeleton, type SubmitButtonResult } from "./SubmitButton";
import { Icon } from "@iconify/react";

interface RoomProps {
    room: Room;
    onClick: () => Promise<SubmitButtonResult>;
};

export default function Room({ room, onClick }: RoomProps) {
    return (
        <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
            <div className="h-24 bg-gradient-to-r from-violet-100 to-sky-100 sm:h-28">
                <img alt="" className="h-full w-full object-cover" src={room.cover_image?.url || "/cover.png"} />
            </div>
            <div className="flex flex-1 flex-col px-4 pb-4">
                <img alt={`${room.name} profile`} className="relative z-10 -mt-8 h-16 w-16 rounded-2xl border-4 border-white bg-white object-cover shadow-sm" src={room.profile_image?.url ? `${room.profile_image.url}?h=400&w=400&fit=crop&crop=center` : "/profile.png"} />
                <h2 className="mt-2 truncate text-base font-semibold text-slate-900" title={room.name}>{room.name}</h2>
                <p className="mt-1 min-h-10 line-clamp-2 text-sm leading-5 text-slate-500">{room.bio || "No description"}</p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                        <Icon icon={room.is_public ? "lucide:globe-2" : "lucide:lock-keyhole"} className="text-sm" />
                        {room.is_public ? "Public" : "Private"}
                    </span>
                    <span className="inline-flex items-center gap-1.5"><Icon icon="lucide:users-round" className="text-sm" />{room.total_members ?? 0} members</span>
                </div>
                <div className="mt-4">
                    <SubmitButton onClick={onClick} text="Join room" className="flex w-full items-center justify-center rounded-xl bg-primaryColor px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90" />
                </div>
            </div>
        </article>
    );
}

export function RoomCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="h-24 animate-pulse bg-slate-200 sm:h-28" />
            <div className="px-4 pb-4">
                <div className="-mt-8 h-16 w-16 animate-pulse rounded-2xl border-4 border-white bg-slate-300" />
                <div className="mt-3 h-5 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-10 animate-pulse rounded bg-slate-100" />
                <div className="mt-4 flex justify-between border-t border-slate-100 pt-3">
                    <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
                    <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
                </div>
                <div className="mt-4"><SubmitButtonSkeleton /></div>
            </div>
        </div>
    );
}
