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
        if (!username.trim()) {
            toastManager.alertError("Username must not be empty");
            return;
        }
        setIsLoading(true);
        try {
            await updateUser({ username: username.trim(), bio, profileImageId, coverImageId });
            toastManager.alertSuccess("User updated successfully");
        } catch {
            toastManager.alertError("Could not update your profile. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }

    const onCancel = () => {
        setUsername(user.username);
        setBio(user.bio);
        setProfileImageId(user.profile_image?._id);
        setCoverImageId(user.cover_image?._id);
        setProfileImageURL(user.profile_image?.url || "/profile.png");
        setCoverImageURL(user.cover_image?.url || "/cover.png");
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
        <div className="w-full flex flex-col gap-6">
            <div className="w-full flex flex-col border-b border-slate-100 pb-5">
                <h2 className="w-full text-lg font-semibold text-slate-900">Personal info</h2>
                <p className="mt-1 text-sm text-slate-500">Manage your profile photo and the details people see about you.</p>
            </div>

            <div className="flex flex-col gap-6">
                <section className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:p-5">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                        <img alt="Profile preview" className="h-16 w-16 shrink-0 rounded-full border border-slate-200 object-cover" src={profileImageURL || "/profile.png"} />
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800">Profile image</h3>
                            <p className="mt-1 text-sm text-slate-500">Upload a photo for your profile.</p>
                        </div>
                    </div>
                    <UploadImage onUploadImage={onUploadProfileImage} onRemoveImage={onRemoveProfileImage} />
                </section>

                <section className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 sm:p-5">
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800">Cover image</h3>
                        <p className="mt-1 text-sm text-slate-500">Upload a photo for your cover.</p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <img alt="Cover preview" className="aspect-[4/1] w-full rounded-lg border border-slate-200 object-cover sm:max-w-md" src={coverImageURL || "/cover.png"} />
                        <UploadImage onUploadImage={onUploadCoverImage} onRemoveImage={onRemoveCoverImage} />
                    </div>
                </section>

                <section className="grid gap-5 rounded-xl border border-slate-200 p-4 sm:p-5">
                    <label className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-slate-800">Username</span>
                        <span className="text-sm text-slate-500">Choose a unique username.</span>
                        <input
                            value={username}
                            onChange={(ev) => setUsername(ev.target.value)}
                            type="text"
                            autoComplete="username"
                            placeholder="Enter a username"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primaryColor focus:bg-white focus:ring-4 focus:ring-primaryColor/10" />
                    </label>

                    <label className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-slate-800">Bio</span>
                        <span className="text-sm text-slate-500">Write a short introduction about yourself.</span>
                        <textarea
                            value={bio}
                            onChange={(ev) => setBio(ev.target.value)}
                            rows={4}
                            placeholder="Enter a bio"
                            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primaryColor focus:bg-white focus:ring-4 focus:ring-primaryColor/10" />
                    </label>
                </section>
            </div>

            <div className="sticky bottom-0 -mx-4 flex items-center justify-end gap-2 border-t border-slate-100 bg-white/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                <button type="button" disabled={!isDraft || isLoading} onClick={onCancel} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">Cancel</button>
                <button type="button" disabled={!isDraft || isLoading} onClick={onSave} className="rounded-full bg-primaryColor px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primaryColor/30 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400">
                    {isLoading ? "Saving…" : "Save changes"}
                </button>
            </div>
        </div >
    )
}
