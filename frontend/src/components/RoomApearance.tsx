import { Icon } from "@iconify/react";
import type { ChangeEvent } from "react";

interface RoomApearanceProps {
    useRoom: [Room, React.Dispatch<React.SetStateAction<Room>>];
    profileImageInputRef: React.RefObject<HTMLInputElement | null>;
};

export function RoomApearance({ useRoom, profileImageInputRef }: RoomApearanceProps) {
    const [room, setRoom] = useRoom;

    function readProfileImageURL(input: HTMLInputElement): void {
        if (input.files && input.files[0]) {
            var reader = new FileReader();

            reader.onload = function (e) {
                setRoom(state => ({ ...state, profile_image: { _id: "preview", url: e.target!.result!.toString() } }));
            }

            reader.readAsDataURL(input.files[0]);
        }
    }

    function onSelectProfileImage(ev: ChangeEvent<HTMLInputElement>): void {
        readProfileImageURL(ev.target);
    }

    return (
        <div className='w-full grid grid-cols-3 gap-2 gap-y-8'>
            <input ref={profileImageInputRef} onChange={onSelectProfileImage} accept='image/*' type='file' hidden />

            <div className='w-full flex flex-col'>
                <div>Profile Image</div>
                <div className='text-sm text-zinc-500'>Upload a picture to represent this room.</div>
            </div>
            <div className='col-span-2 w-full'>
                <div className='w-full'>
                    <div className='w-full flex flex-row items-center gap-4'>
                        <img src={(room.profile_image ? room.profile_image.url : '/profile.png')} className='w-28 h-28 rounded-full object-cover' />
                        <div onClick={() => profileImageInputRef.current?.click()} className='bg-secondaryColor text-white p-2 text-sm rounded-full flex items-center gap-2 cursor-pointer active:scale-105 duration-300 select-none hover:bg-primaryColor'>
                            <Icon icon={'lucide:image'} />
                            <div>Upload profile image</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}