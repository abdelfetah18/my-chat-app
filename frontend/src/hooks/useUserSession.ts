import { useEffect, useState } from "react";
import { signIn, signUp } from "../rest_api/UserSessionRest";
import axios from "axios";

export default function useUserSession() {
    const [userSession, setUserSession] = useState<UserSession>({ access_token: '', user_id: "" });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const accessToken = localStorage.getItem("access_token");
        const userId = localStorage.getItem("user_id");
        if (accessToken && userId) {
            // FIXME: Use Bearer format.
            axios.defaults.headers.common.Authorization = accessToken;
            setUserSession({
                access_token: accessToken,
                user_id: userId,
            });
        }
        setIsLoading(false);
    }, []);

    const signInHandler = async (userCredentials: UserCredentials): Promise<UserSession> => {
        try {
            const response = await signIn(userCredentials);
            localStorage.setItem("access_token", response.data.access_token);
            localStorage.setItem("user_id", response.data.user_id);
            return response.data;
        } catch (error) {
            throw error;
        }
    }

    const signUpHandler = async (createUserForm: CreateUserForm): Promise<User> => {
        try {
            const response = await signUp(createUserForm);
            return response.data;
        } catch (error) {
            throw error;
        }
    }

    return { userSession, setUserSession, isLoading, signInHandler, signUpHandler };
}
