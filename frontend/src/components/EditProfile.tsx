import { useContext, useEffect, useState } from "react";
import ToastContext from "../contexts/ToastContext";
import Loading from "./Loading";
import UserContext from "../contexts/UserContext";
import UploadImage from "./UploadImage";

export default function EditProfile() {
    const toastManager = useContext(ToastContext);
    const { user, isLoading: isUserLoading, updateUser, uploadProfileImage, uploadCoverImage } = useContext(UserContext);
    const [isLoading, setIsLoading] = useState(false);

    const [username, setUsername] = useState(user.username);
    const [bio, setBio] = useState(user.bio);
    const [profileImageId, setProfileImageId] = useState(user.profile_image?._id);
    const [coverImageId, setCoverImageId] = useState(user.cover_image?._id);
    const isDraft = username != user.username ||
        bio != user.bio ||
        profileImageId != user.profile_image?._id ||
        coverImageId != user.cover_image?._id;

    const [profileImageURL, setProfileImageURL] = useState(user.profile_image?.url || "/profile.png");
    const [coverImageURL, setCoverImageURL] = useState(user.cover_image?.url || "/cover.png");

    const onUploadProfileImage = async (file: File, onUploadProgress: (percent: number) => void) => {
        setProfileImageURL(URL.createObjectURL(file));
        const asset = await uploadProfileImage(file, onUploadProgress);
        setProfileImageId(asset?._id);
        toastManager.alertSuccess("Profile Image Uploaded Successfully");
    }

    const onRemoveProfileImage = () => {
        setProfileImageURL("/profile.png");
        setProfileImageId(undefined);
    }

    const onUploadCoverImage = async (file: File, onUploadProgress: (percent: number) => void) => {
        setCoverImageURL(URL.createObjectURL(file));
        const asset = await uploadCoverImage(file, onUploadProgress);
        setCoverImageId(asset?._id);
        toastManager.alertSuccess("Cover Image Uploaded Successfully");
    }

    const onRemoveCoverImage = () => {
        setCoverImageURL("/cover.png");
        setCoverImageId(undefined);
    }

    const onSave = async () => {
        setIsLoading(true);
        updateUser({ username, bio, profileImageId, coverImageId });
        toastManager.alertSuccess("User Updated Successfully");
        setIsLoading(false);
    }

    const onCancel = () => {
        setUsername(user.username);
        setBio(user.bio);
        setProfileImageId(user.profile_image?._id);
        setCoverImageId(user.cover_image?._id);
        setProfileImageURL(user.profile_image?.url || "/profile.png");
    }

    useEffect(() => {
        setUsername(user.username);
        setBio(user.bio);
        setProfileImageId(user.profile_image?._id);
        setCoverImageId(user.cover_image?._id);
        setProfileImageURL(user.profile_image?.url || "/profile.png");
        setCoverImageURL(user.cover_image?.url || "/cover.png");
    }, [isUserLoading]);

    if (isLoading || isUserLoading) {
        return <Loading />;
    }

    return (
        <div className="w-full h-full flex flex-col gap-8">
            <div className="w-full flex flex-col">
                <div className="w-full text-lg font-medium text-gray-900">Personal Info</div>
                <div className="text-gray-500 text-sm">Manage your personal information and profile details.</div>
            </div>

            <div className="w-full h-px bg-zinc-300"></div>

            <div className="w-full grow grid grid-cols-3 gap-y-8 gap-x-4">
                <div className='w-full flex flex-col'>
                    <div>Profile Image</div>
                    <div className='text-sm text-zinc-500'>Upload a photo for your profile.</div>
                </div>

                <div className="w-full col-span-2 flex flex-row gap-8">
                    <div className="w-16 h-16 object-cover rounded-full border border-zinc-300">
                        <img className="h-full w-full rounded-full object-cover" src={profileImageURL || "/profile.png"} />
                    </div>
                    <UploadImage onUploadImage={onUploadProfileImage} onRemoveImage={onRemoveProfileImage} />
                </div>

                <div className='w-full flex flex-col'>
                    <div>Cover Image</div>
                    <div className='text-sm text-zinc-500'>Upload a photo for your cover.</div>
                </div>

                <div className="w-full col-span-2 flex flex-col gap-2">
                    <div className="w-full aspect-4/1 object-cover rounded-lg overflow-hidden border border-zinc-300">
                        <img className="h-full w-full object-cover" src={coverImageURL || "/cover.png"} />
                    </div>
                    <UploadImage onUploadImage={onUploadCoverImage} onRemoveImage={onRemoveCoverImage} />
                </div>

                <div className='w-full flex flex-col'>
                    <div>Username</div>
                    <div className='text-sm text-zinc-500'>Choose a unique username.</div>
                </div>

                <input
                    value={username}
                    onChange={(ev) => setUsername(ev.target.value)}
                    type="text"
                    placeholder="Enter a username"
                    className="w-full h-fit col-span-2 px-4 py-2 rounded-xl border border-zinc-300" />

                <div className='w-full flex flex-col'>
                    <div>Bio</div>
                    <div className='text-sm text-zinc-500'>Write a short introduction about yourself.</div>
                </div>

                <textarea
                    value={bio}
                    onChange={(ev) => setBio(ev.target.value)}
                    rows={3}
                    placeholder="Enter a bio"
                    className="w-full h-fit col-span-2 px-4 py-2 rounded-xl border border-zinc-300" />
            </div >

            <div className="w-full h-px bg-zinc-300"></div>

            <div className="w-full flex items-center justify-end gap-2">
                <div
                    onClick={onCancel}
                    className="text-sm rounded-full w-40 text-center py-2 font-semibold select-none cursor-pointer active:scale-105 duration-300 border"
                    style={{
                        borderColor: !isDraft ? "#eee" : "var(--color-primaryColor)",
                        color: !isDraft ? "#ccc" : "var(--color-primaryColor)",
                    }}
                >Cancel</div>
                <div
                    onClick={isDraft ? onSave : undefined}
                    className="text-sm rounded-full w-40 text-center py-2 border border-primaryColor text-white font-semibold select-none cursor-pointer active:scale-105 duration-300 hover:bg-secondaryColor"
                    style={{
                        backgroundColor: !isDraft ? "#eee" : "var(--color-primaryColor)",
                        borderColor: !isDraft ? "#eee" : "var(--color-primaryColor)",
                        color: !isDraft ? "#ccc" : "#fff",
                    }}
                >Save changes</div>
            </div>
        </div >
    )
}