import RecentRooms from "../components/RecentRooms";
import { Icon } from "@iconify/react";

export default function RoomsPage() {
    return (
        <div className='flex h-full min-h-0 w-full flex-col gap-3 overflow-hidden p-4 sm:p-6 lg:flex-row'>
            <RecentRooms />
            <div className='flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-sm'>
                <div className='mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-2xl text-violet-500'><Icon icon="lucide:panels-top-left" /></div>
                <div className='text-base font-semibold text-slate-800'>Choose a room</div>
                <div className='mt-1 max-w-xs text-sm text-slate-500'>Select one from your rooms to see its details and members.</div>
            </div>
        </div>
    )
}
