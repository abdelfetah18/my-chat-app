import { useEffect, useState } from "react";
import { getCurrentUser } from "../rest_api/UserRest";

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

    return { user, isLoading };
}