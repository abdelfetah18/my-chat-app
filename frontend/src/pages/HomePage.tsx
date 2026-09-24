import { useContext, useState } from "react";
import CardBox from '../components/CardBox';
import { Icon } from "@iconify/react";
import Modal from "../components/Modal";
import useModal from "../hooks/useModal";
import UpdateCoverPhotoModal from "../components/UpdateCoverPhotoModal";
import Loading from "../components/Loading";
import { Link } from "react-router";
import UserContext from "../contexts/UserContext";
import HomePageSkeleton from "../components/HomePageSkeleton";

export default function HomePage() {
    const [isLoading, setIsLoading] = useState(false);
    const { user, isLoading: userIsLoading, uploadCoverImage } = useContext(UserContext);
    const useModalValue = useModal();

    if (userIsLoading) {
        return <HomePageSkeleton />;
    }

    return (
        <div className='w-full flex flex-col items-center overflow-auto p-4'>
            <div className="w-full flex flex-col items-center grow overflow-auto">
                <div className="bg-gray-50 rounded-3xl w-full flex flex-col items-center">
                    <div className="relative w-full rounded-t-3xl bg-gray-200">
                        <div className="relative w-full aspect-4/1 object-cover rounded-t-3xl from-zinc-900 to-zinc-400 bg-linear-to-t">
                            {user.cover_image && (<img alt="cover_image" className="w-full aspect-4/1 object-cover rounded-t-3xl" src={user.cover_image?.url || "/cover.png"} />)}
                            <div onClick={() => useModalValue.open()} className="absolute right-2 bottom-2 w-fit justify-center flex items-center px-8 py-2 rounded-lg font-medium bg-gray-200 text-gray-600 hover:bg-primaryColor hover:text-white cursor-pointer duration-300 z-50"><Icon icon='lucide:camera' className="mr-2" />{user.cover_image ? "Update cover image" : "Add cover image"}</div>
                        </div>
                    </div>
                    <div className="-mt-28 z-1 w-full flex flex-col items-center">
                        <div className="relative h-40 w-40 rounded-full bg-gray-100 border-gray-50 border-4">
                            <img alt="profile_image" className="object-cover w-full h-full rounded-full" src={user.profile_image?.url || '/profile.png'} />
                        </div>
                        <div className="text-xl text-black font-semibold my-2">{user.username}</div>
                        <div className="text-sm text-gray-400">{user.bio}</div>
                    </div>
                    <div className="w-full flex flex-row gap-2 items-center justify-center my-4">
                        <Link to={"/chat"} className="w-fit justify-center flex items-center px-8 py-2 rounded-lg font-medium bg-gray-200 text-gray-600 hover:bg-primaryColor hover:text-white cursor-pointer duration-300"><Icon icon='lucide:message-circle-more' className="mr-2" /> Chat</Link>
                        <Link to={"/settings"} className="w-fit justify-center flex items-center px-8 py-2 rounded-lg font-medium bg-gray-200 text-gray-600 hover:bg-primaryColor hover:text-white cursor-pointer duration-300"><Icon icon='lucide:user-pen' className="mr-2" /> Edit Profile</Link>
                    </div>

                    <div className='w-full flex flex-row items-center my-8'>
                        <CardBox icon={'lucide:messages-square'} title={"Rooms"} value={user.rooms!.toString()} textColor='#999' iconColor='#999' />
                        <CardBox icon={'lucide:users'} title={"Friends"} value={user.friends!.toString()} textColor='#999' iconColor='#999' />
                        <CardBox icon={'lucide:calendar'} title={"Joined at"} value={(new Date(user._createdAt!)).toLocaleDateString('en-us')} textColor='#999' iconColor='#999' />
                    </div>
                </div>
            </div>

            <Modal
                animationName="FadeIn"
                useModal={useModalValue}
                title="Update Cover Photo"
                description="Upload and adjust your profile cover image."
            >
                <UpdateCoverPhotoModal
                    onClose={() => useModalValue.close()}
                    onSave={async (file: File) => {
                        setIsLoading(true);
                        await uploadCoverImage(file);
                        setIsLoading(false);
                    }} />
            </Modal>

            {isLoading && <Loading />}
        </div >
    )
}
