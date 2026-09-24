import { useEffect, useState } from "react";
import { getCurrentUser, uploadUserCoverImage } from "../rest_api/UserRest";

const initUser: User = {
    _id: crypto.randomUUID(),
    username: "user",
    bio: "",
};

export default function useUser() {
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

    const uploadCoverImage = async (file: File) => {
        const result = await uploadUserCoverImage(file);
        if (result.data) {
            setUser(state => ({ ...state, cover_image: { url: result.data.url } }));
        }
        setIsLoading(false);
    }

    return { user, isLoading, uploadCoverImage };
}