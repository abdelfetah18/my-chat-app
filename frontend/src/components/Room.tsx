import SubmitButton, { SubmitButtonSkeleton, type SubmitButtonResult } from "./SubmitButton";
import { Icon } from "@iconify/react";

interface RoomProps {
    room: Room;
    onClick: () => Promise<SubmitButtonResult>;
};

export default function Room({ room, onClick }: RoomProps) {
    return (
        <div className="h-full flex flex-col items-center">
            <div className="h-full flex flex-col w-full items-center rounded-lg">
                <div className="w-full">
                    <img alt="profile_image" className="object-cover w-full rounded-lg" src={room.profile_image != null ? room.profile_image.url + "?h=400&w=400&fit=crop&crop=center" : "/profile.png"} />
                </div>
                <div className="font-medium text-black text-base w-full mt-1">{room.name}</div>
                <div className="text-gray-400 text-xs w-full">{room.bio}</div>
                <div className="w-full flex items-center justify-between mt-3">
                    <div className="text-black text-sm flex items-center gap-1">
                        {room.is_public ? (<Icon icon={'lucide:globe'} />) : (<Icon icon={'lucide:globe-lock'} />)}
                        {room.is_public ? "Public" : "Private"}
                    </div>
                    <div className="text-black text-sm flex items-center gap-1">
                        <Icon icon={'lucide:users'} />{room.total_members} Members
                    </div>
                </div>
                <div className="grow"></div>
                <div className="w-full mt-6">
                    <SubmitButton key={crypto.randomUUID()} onClick={onClick} text={"JOIN"} className="bg-secondaryColor text-blue-50 text-sm w-full justify-center py-1 rounded-full text-center font-bold cursor-pointer active:scale-105 duration-300 hover:bg-primaryColor" />
                </div>
            </div>
        </div>
    );
}

export function RoomCardSkeleton() {
    return (
        <div className="h-full flex flex-col items-center">
            <div className="h-full flex flex-col gap-2 w-full items-center rounded-lg">
                <div className="w-full bg-gray-200 rounded-lg animate-pulse h-40"></div>
                <div className="font-medium text-gray-300 bg-gray-300 h-5 rounded-lg animate-pulse w-full mt-1">Room Name</div>
                <div className="text-gray-200 text-xs w-full bg-gray-200 h-4 rounded-lg animate-pulse">Room Bio</div>
                <div className="w-full flex items-center justify-between mt-3">
                    <div className="bg-gray-200 text-gray-200 rounded-lg animate-pulse text-sm flex items-center gap-1 h-4 w-12"></div>
                    <div className="bg-gray-200 text-gray-200 rounded-lg animate-pulse text-sm flex items-center gap-1 h-4 w-12"></div>
                </div>
                <div className="grow"></div>
                <div className="w-full mt-6">
                    <SubmitButtonSkeleton />
                </div>
            </div>
        </div>
    );
}