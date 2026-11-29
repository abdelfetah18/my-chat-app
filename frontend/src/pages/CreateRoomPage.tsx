import { useContext, useEffect, useRef, useState } from "react";
import useRoom from "../hooks/useRoom";
import ToastContext from '../contexts/ToastContext';
import Loading from '../components/Loading';
import { Icon } from '@iconify/react';
import { useNavigate } from "react-router";
import SliderWrapper from "../components/SliderWrapper";
import RoomDetails from "../components/RoomDetails";
import { RoomApearance } from "../components/RoomApearance";
import RoomVisibility from "../components/RoomVisibility";
import RoomReview from "../components/RoomReview";

export default function CreateRoomPage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const selectedStep = steps[currentStepIndex];
    const sliderContainerRef = useRef<HTMLDivElement>(null);
    const toastManager = useContext(ToastContext);
    let { room, setRoom, createRoom, upload_profile_image } = useRoom();

    const profileImageInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (sliderContainerRef.current) {
            const fullWidth = sliderContainerRef.current.scrollWidth;
            const singleItemWidth = fullWidth / steps.length;
            sliderContainerRef.current.scrollTo({ behavior: "smooth", left: singleItemWidth * currentStepIndex });
        }
    }, [currentStepIndex]);

    function validateStep(): boolean {
        if (currentStepIndex == 0) {
            if (room.name.length == 0) {
                toastManager.alertError("Room name input must not be empty");
                return false;
            }
            if (room.bio.length == 0) {
                toastManager.alertError("Room description input must not be empty");
                return false;
            }
        }

        return true;
    }

    async function createRoomHandler(): Promise<void> {
        setIsLoading(true);
        let room = await createRoom();
        if (profileImageInputRef.current?.value) {
            await upload_profile_image(room._id!, profileImageInputRef.current.files![0]);
        }
        setIsLoading(false);
        toastManager.alertSuccess("Room created successfully.");
        setTimeout(() => { navigate(`/rooms/${room._id}`); }, 500);
    }

    return (
        <main className="h-full min-h-0 w-full overflow-auto px-4 py-5 sm:px-6 sm:py-7">
            <div className="mx-auto w-full max-w-7xl">
                <header className="mb-6">
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-primaryColor"><Icon icon="lucide:plus" /> New room</div>
                    <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Create a room</h1>
                    <p className="mt-1 text-sm text-slate-500">Set up a space for people to connect and chat.</p>
                </header>

                <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
                    <div className='mb-6 flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between'>
                    <div className='w-full flex flex-col gap-4'>
                    <div className='w-full flex items-center justify-between gap-2 sm:justify-start sm:gap-4'>
                        {
                            steps.map((step, index) => {
                                const selected = index == currentStepIndex;

                                return (
                                    <div key={index} className='flex items-center gap-2'>
                                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm transition-colors sm:h-10 sm:w-10 ${selected ? "bg-primaryColor text-white shadow-sm" : "bg-slate-100 text-slate-400"}`}>
                                            {step.slug == "Room Details" && <Icon icon={'lucide:info'} />}
                                            {step.slug == "Room Appearance" && <Icon icon={'lucide:images'} />}
                                            {step.slug == "Room Visibility" && <Icon icon={'lucide:globe'} />}
                                            {step.slug == "Review and Create" && <Icon icon={'lucide:check'} />}
                                        </div>
                                        {
                                            selected && (
                                                <div className='hidden flex-col duration-300 sm:flex'>
                                                    <div className='text-xs text-slate-500 duration-300'>
                                                        {`Step ${index + 1}/${steps.length}`}
                                                    </div>
                                                    <div className='text-sm font-semibold text-primaryColor duration-300'>{step.slug}</div>
                                                </div>
                                            )
                                        }
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className='min-w-0 flex-1 sm:pt-1'>
                        <div className='text-xs font-semibold uppercase tracking-wide text-primaryColor sm:hidden'>{`Step ${currentStepIndex + 1} of ${steps.length}`}</div>
                        <div className='text-lg font-semibold text-slate-900 sm:text-xl'>{selectedStep.title}</div>
                        <div className='mt-1 max-w-xl text-sm text-slate-500'>{selectedStep.description}</div>
                    </div>
                    </div>
                </div>
                <div className='w-full flex flex-col'>
                    <div ref={sliderContainerRef} className='flex w-full overflow-hidden py-2'>
                        <SliderWrapper selected={selectedStep.slug == "Room Details"}><RoomDetails useRoom={[room, setRoom]} /></SliderWrapper>
                        <SliderWrapper selected={selectedStep.slug == "Room Appearance"}><RoomApearance useRoom={[room, setRoom]} profileImageInputRef={profileImageInputRef} /></SliderWrapper>
                        <SliderWrapper selected={selectedStep.slug == "Room Visibility"}><RoomVisibility useRoom={[room, setRoom]} /></SliderWrapper>
                        <SliderWrapper selected={selectedStep.slug == "Review and Create"}><RoomReview room={room} /></SliderWrapper>
                    </div>

                    <div className='mt-6 flex w-full items-center justify-between border-t border-slate-100 pt-5'>
                        <div className="text-xs font-medium text-slate-400">{`Step ${currentStepIndex + 1} of ${steps.length}`}</div>
                        <div className='flex items-center gap-2'>
                            {
                                currentStepIndex > 0 && (
                                    <button type="button" onClick={() => { setCurrentStepIndex(state => state - 1); }} className='rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-primaryColor/30'>Back</button>
                                )
                            }
                            {
                                currentStepIndex < (steps.length - 1) && (
                                    <button type="button" onClick={() => { if (validateStep()) { setCurrentStepIndex(state => state + 1); } }} className='inline-flex items-center gap-2 rounded-xl bg-primaryColor px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-secondaryColor focus:outline-none focus:ring-2 focus:ring-primaryColor/40 focus:ring-offset-2'>Continue <Icon icon="lucide:arrow-right" /></button>
                                )
                            }

                            {
                                currentStepIndex == (steps.length - 1) && (
                                    <button type="button" onClick={createRoomHandler} disabled={isLoading} className='inline-flex items-center gap-2 rounded-xl bg-primaryColor px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-secondaryColor focus:outline-none focus:ring-2 focus:ring-primaryColor/40 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60'>Create room <Icon icon="lucide:check" /></button>
                                )
                            }
                        </div>
                    </div>
                </div>
                </section>
            </div>

            {
                isLoading && (
                    <Loading />
                )
            }
        </main>
    )
}

type Slug = "Room Details" | "Room Appearance" | "Room Visibility" | "Review and Create";
interface Step {
    slug: Slug;
    title: string;
    description: string;
};

const steps: Step[] = [
    { title: "Enter Room Details", description: "Provide the name and a short description for your room to help others understand its purpose.", slug: "Room Details" },
    { title: "Customize Room Appearance", description: "Upload a profile image and a cover image to give your room a unique look and feel.", slug: "Room Appearance" },
    { title: "Set Room Visibility", description: "Choose whether your room is public or private. Admins can create invite links in room settings.", slug: "Room Visibility" },
    { title: "Review and Create Room", description: "Review all the information you've entered. When you're ready, click 'Create Room' to finalize the setup.", slug: "Review and Create" },
];
