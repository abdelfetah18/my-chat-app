import { Icon } from "@iconify/react";

interface RoomReviewProps {
    room: Room;
};

export default function RoomReview({ room }: RoomReviewProps) {
    return (
        <div className='w-full flex flex-col items-center'>
            <div className='w-full flex flex-col items-center'>
                <div className='w-full flex flex-col relative'>
                    <div className='w-full aspect-4/1 bg-gray-200 rounded-xl relative'>
                        <img src={(room.cover_image ? room.cover_image.url : '/cover.png')} className='absolute top-0 left-0 w-full h-full object-cover rounded-xl' />
                    </div>
                    <div className='absolute left-1/2 -translate-x-1/2 bottom-0 h-28 w-28 bg-gray-300 rounded-full'>
                        <div className='w-full h-full relative'>
                            <img src={(room.profile_image ? room.profile_image.url : '/profile.png')} className='absolute top-0 left-0 w-full h-full rounded-full object-cover' />
                        </div>
                    </div>
                    <div className='h-8 w-full'></div>
                </div>
                <div className="font-medium text-black text-base mt-1">{room.name}</div>
                <div className="text-gray-400 text-xs">{room.bio}</div>
                <div className="text-black text-xs flex items-center gap-1 my-2">
                    {room.is_public ? (<Icon icon={'lucide:globe'} />) : (<Icon icon={'lucide:globe-lock'} />)}
                    {room.is_public ? "Public" : "Private"}
                </div>
                <div className='flex flex-col'>
                </div>
            </div>
        </div>
    )
}