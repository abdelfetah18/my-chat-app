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
        <div className="w-full h-full flex flex-col items-center py-6 overflow-auto">
            <div className='w-11/12 px-10 py-6 flex flex-col gap-16 bg-white rounded-xl'>
                <div className='text-2xl font-semibold'>Create Room</div>
                <div className='w-full flex flex-col gap-4'>
                    <div className='w-full flex items-center gap-4'>
                        {
                            steps.map((step, index) => {
                                const selected = index == currentStepIndex;

                                return (
                                    <div key={index} className='flex items-center gap-2'>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-base ${selected ? "bg-primaryColor text-white" : "bg-transparent text-gray-300"}`}>
                                            {step.slug == "Room Details" && <Icon icon={'lucide:info'} />}
                                            {step.slug == "Room Appearance" && <Icon icon={'lucide:images'} />}
                                            {step.slug == "Room Visibility" && <Icon icon={'lucide:globe'} />}
                                            {step.slug == "Review and Create" && <Icon icon={'lucide:check'} />}
                                        </div>
                                        {
                                            selected && (
                                                <div className='flex flex-col duration-300'>
                                                    <div className='text-xs duration-300'>
                                                        {`Step ${index + 1}/${steps.length}`}
                                                    </div>
                                                    <div className='text-sm text-primaryColor font-semibold duration-300'>{step.slug}</div>
                                                </div>
                                            )
                                        }
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className='w-full flex flex-col gap-2'>
                        <div className='text-xl font-bold text-black'>{selectedStep.title}</div>
                        <div className='text-xs text-gray-400 max-w-sm'>{selectedStep.description}</div>
                    </div>
                </div>
                <div className='w-full grow flex flex-col'>
                    <div ref={sliderContainerRef} className='w-full grow flex overflow-hidden'>
                        <SliderWrapper selected={selectedStep.slug == "Room Details"}><RoomDetails useRoom={[room, setRoom]} /></SliderWrapper>
                        <SliderWrapper selected={selectedStep.slug == "Room Appearance"}><RoomApearance useRoom={[room, setRoom]} profileImageInputRef={profileImageInputRef} /></SliderWrapper>
                        <SliderWrapper selected={selectedStep.slug == "Room Visibility"}><RoomVisibility useRoom={[room, setRoom]} /></SliderWrapper>
                        <SliderWrapper selected={selectedStep.slug == "Review and Create"}><RoomReview room={room} /></SliderWrapper>
                    </div>

                    <div className='w-full flex items-center justify-end mb-4'>
                        <div className='flex items-center gap-2'>
                            {
                                currentStepIndex > 0 && (
                                    <div onClick={() => { setCurrentStepIndex(state => state - 1); }} className='cursor-pointer duration-300 active:scale-105 px-16 py-1 rounded-full bg-gray-200 text-black'>Prev</div>
                                )
                            }
                            {
                                currentStepIndex < (steps.length - 1) && (
                                    <div onClick={() => { if (validateStep()) { setCurrentStepIndex(state => state + 1); } }} className='cursor-pointer duration-300 active:scale-105 px-16 py-1 rounded-full bg-primaryColor text-white'>Next</div>
                                )
                            }

                            {
                                currentStepIndex == (steps.length - 1) && (
                                    <div onClick={createRoomHandler} className='cursor-pointer duration-300 active:scale-105 px-16 py-1 rounded-full bg-primaryColor text-white'>Create</div>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>

            {
                isLoading && (
                    <Loading />
                )
            }
        </div >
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
