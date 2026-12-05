import { useEffect, useState } from "react";
import { getCurrentUser, updateUserProfile } from "../rest_api/UserRest";
import { uploadAsset } from "../rest_api/AssetRest";

const initUser: User = {
    _id: crypto.randomUUID(),
    username: "user",
    bio: "",
    _createdAt: "",
};

export type UseUserReturnValue = {
    user: User;
    isLoading: boolean;
    updateUser: (updateUserForm: UpdateUserForm) => void;
    uploadCoverImage: (file: File, onUploadProgress: (percent: number) => void) => Promise<Asset | undefined>;
    uploadProfileImage: (file: File, onUploadProgress: (percent: number) => void) => Promise<Asset | undefined>;
}

export default function useUser(): UseUserReturnValue {
    const [user, setUser] = useState<User>(initUser);
    const [isLoading, setIsLoading] = useState(true);

    const loadCurrentUser = async () => {
        const result = await getCurrentUser();
        if (result.data) {
            setUser(result.data);
        }
        setIsLoading(false);
    }

    useEffect(() => {
        loadCurrentUser();
    }, []);

    const uploadProfileImage = async (file: File, onUploadProgress: (percent: number) => void): Promise<Asset | undefined> => {
        const result = await uploadAsset(file, onUploadProgress);
        return result.data;
    }

    const uploadCoverImage = async (file: File, onUploadProgress: (percent: number) => void): Promise<Asset | undefined> => {
        const result = await uploadAsset(file, onUploadProgress);
        return result.data;
    }

    const updateUser = async (updateUserForm: UpdateUserForm) => {
        const result = await updateUserProfile(updateUserForm);
        if (result.data) {
            setUser(result.data);
        }
    }

    return { user, isLoading, uploadCoverImage, uploadProfileImage, updateUser };
}