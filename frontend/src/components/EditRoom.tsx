import { type ChangeEvent, useContext, useRef, useState } from "react";
import ToastContext from "../contexts/ToastContext";
import useRoom from "../hooks/useRoom";
import { ModalContext } from "../contexts/ModalContext";
import { Icon } from "@iconify/react";

interface EditRoomProps {
    roomId: string;
}

export default function EditRoom({ roomId }: EditRoomProps) {
    const [isLoading, setIsLoading] = useState(false);
    const toastManager = useContext(ToastContext);
    const useModal = useContext(ModalContext);
    const {
        room,
        setRoom,
        resetRoom,
        updateRoom,
        upload_profile_image,
        upload_cover_image,
    } = useRoom(roomId);

    const profileImageInputRef = useRef<HTMLInputElement>(null);
    const coverImageInputRef = useRef<HTMLInputElement>(null);

    function readProfileImageURL(input: HTMLInputElement): void {
        if (input.files && input.files[0]) {
            var reader = new FileReader();

            reader.onload = function (e) {
                setRoom(state => ({ ...state, profile_image: { _id: 'preview', url: e.target!.result!.toString() } }));
            }

            reader.readAsDataURL(input.files[0]);
        }
    }

    function readCoverImageURL(input: HTMLInputElement): void {
        if (input.files && input.files[0]) {
            var reader = new FileReader();

            reader.onload = function (e) {
                setRoom(state => ({ ...state, cover_image: { _id: 'preview', url: e.target!.result!.toString() } }));
            }

            reader.readAsDataURL(input.files[0]);
        }
    }

    function onSelectProfileImage(ev: ChangeEvent<HTMLInputElement>): void {
        readProfileImageURL(ev.target);
    }

    function onSelectCoverImage(ev: ChangeEvent<HTMLInputElement>): void {
        readCoverImageURL(ev.target);
    }

    async function updateRoomHandler(): Promise<void> {
        setIsLoading(true);
        try {
            if (profileImageInputRef.current?.files?.[0]) {
                await upload_profile_image(room?._id || "", profileImageInputRef.current.files[0]);
            }
            if (coverImageInputRef.current?.files?.[0]) {
                await upload_cover_image(room?._id || "", coverImageInputRef.current.files[0]);
            }

            const updatedRoom = await updateRoom();
            if (!updatedRoom) throw new Error('Update failed');
            toastManager.alertSuccess("Room updated successfully.");
            useModal.close();
        } catch {
            toastManager.alertError("Could not update the room. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    function cancelChanges(): void {
        void resetRoom();
        useModal.close();
    }

    return (
        <div className='relative flex w-full flex-col gap-6 rounded-2xl bg-white'>
            <div className='flex w-full flex-col'>
                <input ref={profileImageInputRef} onChange={onSelectProfileImage} accept='image/*' type='file' hidden />
                <input ref={coverImageInputRef} onChange={onSelectCoverImage} accept='image/*' type='file' hidden />
                <div className='relative h-36 overflow-hidden rounded-2xl bg-slate-100 sm:h-44'>
                    <img alt="Room cover preview" src={(room.cover_image ? room.cover_image.url : '/cover.png')} className='h-full w-full object-cover' />
                    <button type="button" onClick={() => coverImageInputRef.current?.click()} className='absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-white'>
                        <Icon icon='lucide:image' />Change cover
                    </button>
                </div>
                <div className='relative z-10 -mt-8 ml-5 flex items-end gap-3'>
                    <div className='relative h-20 w-20 rounded-2xl border-4 border-white bg-white shadow-md'>
                        <img alt="Room profile preview" src={(room.profile_image ? room.profile_image.url : '/profile.png')} className='h-full w-full rounded-xl object-cover' />
                        <button type="button" aria-label="Change room profile image" onClick={() => profileImageInputRef.current?.click()} className='absolute -bottom-2 -right-2 rounded-full border-2 border-white bg-violet-600 p-2 text-white shadow-sm transition hover:bg-violet-700'>
                            <Icon icon='lucide:camera' />
                        </button>
                    </div>
                    <span className='pb-2 text-xs text-slate-500'>Room profile image</span>
                </div>
            </div>

            <div className='grid w-full gap-5 sm:grid-cols-2'>
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Room name
                    <input value={room.name} onChange={(ev) => setRoom(state => ({ ...state, name: ev.target.value }))} className='rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100' type='text' placeholder='Enter room name' />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Visibility
                    <select value={room.is_public ? "public" : "private"} onChange={(ev) => setRoom(state => ({ ...state, is_public: ev.target.value == "public" }))} className='rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100'>
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                    </select>
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
                    Description
                    <textarea value={room.bio} onChange={(ev) => setRoom(state => ({ ...state, bio: ev.target.value }))} className='min-h-32 resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100' placeholder='Describe what this room is for' rows={4} />
                    <span className="font-normal text-slate-400">{!room.is_public ? 'Private rooms can only be joined through an invite link.' : 'This description is shown to people exploring the room.'}</span>
                </label>
            </div>

            <div className='sticky bottom-0 flex items-center justify-end gap-2 border-t border-slate-100 bg-white/95 py-3 backdrop-blur'>
                <button type="button" onClick={cancelChanges} className='rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100'>Cancel</button>
                <button type="button" onClick={updateRoomHandler} disabled={isLoading} className='inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-wait disabled:opacity-60'>
                    {isLoading ? <><Icon icon="lucide:loader-circle" className="animate-spin" />Saving…</> : <><Icon icon="lucide:check" />Save changes</>}
                </button>
            </div>
        </div>
    )
}
